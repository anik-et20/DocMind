import os
from pydantic import BaseModel, Field
from typing import List
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from app.config import settings
from app.db.vector_store import get_vector_store

# Pydantic Schemas for Structured QA Outputs
class SourceCitation(BaseModel):
    document: str = Field(description="Name of the source document file")
    page: int = Field(description="Page number where the text resides")
    text: str = Field(description="Exact retrieved text block used to answer the question")

class ChatResponseSchema(BaseModel):
    answer: str = Field(description="Detailed answer, formatted in markdown, grounded ONLY in the retrieved context. Supports bold text, code blocks, lists, and headers.")
    sources: List[SourceCitation] = Field(description="List of unique source citations from the context used to generate the answer")

# System instruction forcing factual grounding and citation mapping
SYSTEM_PROMPT = """
You are a helpful document intelligence assistant. Answer the user's question using ONLY the provided document context chunks.
For everything you state, you must cite the specific source file and page.
If the context does not contain the answer, state that you cannot find it in the document. Do not make up facts.

Document Context:
{context}
"""

def index_pdf_file(filepath: str, doc_id: str, filename: str) -> dict:
    """
    Loads PDF pages, chunks them, assigns RAG metadata, and indexes in ChromaDB.
    """
    # 1. Load PDF
    loader = PyPDFLoader(filepath)
    documents = loader.load()
    total_pages = len(documents)

    # 2. Split into chunks
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=150)
    chunks = text_splitter.split_documents(documents)

    # 3. Enrich metadata
    for chunk in chunks:
        chunk.metadata["document_id"] = doc_id
        chunk.metadata["source"] = filename
        # Ensure page numbers are 1-indexed for human readability
        chunk.metadata["page"] = chunk.metadata.get("page", 0) + 1

    # 4. Insert vectors
    vector_store = get_vector_store()
    vector_store.add_documents(chunks)

    return {
        "pages": total_pages,
        "chunks": len(chunks)
    }

async def query_rag_engine(doc_id: str, query: str) -> dict:
    """
    Searches the vector store for matching document chunks and calls Groq to get a cited answer.
    """
    vector_store = get_vector_store()
    
    # 1. Search vector database using metadata filter constraint
    retriever = vector_store.as_retriever(
        search_kwargs={
            "filter": {"document_id": doc_id},
            "k": 4
        }
    )
    retrieved_docs = retriever.invoke(query)

    # 2. Format Context Blocks
    context_blocks = []
    for doc in retrieved_docs:
        source_name = doc.metadata.get("source", "document.pdf")
        page_num = doc.metadata.get("page", 1)
        context_blocks.append(
            f"Source: {source_name} (Page {page_num})\nText: {doc.page_content}"
        )
    
    context_str = "\n\n---\n\n".join(context_blocks)

    # 3. Setup LangChain prompt
    prompt = ChatPromptTemplate.from_messages([
        ("system", SYSTEM_PROMPT),
        ("human", "{question}")
    ])

    # 4. Initialize Groq model and bind structured output schema
    # Use environment variable for groq key
    os.environ["GROQ_API_KEY"] = settings.GROQ_API_KEY
    llm = ChatGroq(
        model=settings.DEFAULT_LLM_MODEL,
        temperature=0.0
    )

    try:
        structured_llm = llm.with_structured_output(ChatResponseSchema)
        chain = prompt | structured_llm
        
        # Invoke LLM chain
        response = await chain.ainvoke({
            "context": context_str,
            "question": query
        })
        
        return response.dict()

    except Exception as e:
        # Fallback in case of structured formatting failures: call raw LLM and return structured format
        print("Structured chain failed, falling back to raw chat parse:", e)
        fallback_llm = ChatGroq(model=settings.DEFAULT_LLM_MODEL, temperature=0.0)
        fallback_prompt = ChatPromptTemplate.from_messages([
            ("system", SYSTEM_PROMPT + "\n\nReturn your response in standard Markdown format."),
            ("human", "{question}")
        ])
        
        chain = fallback_prompt | fallback_llm
        raw_response = await chain.ainvoke({
            "context": context_str,
            "question": query
        })
        
        # Generate citation metadata mapping from retrievals
        sources = []
        for doc in retrieved_docs:
            sources.append({
                "document": doc.metadata.get("source", "document.pdf"),
                "page": doc.metadata.get("page", 1),
                "text": doc.page_content[:200] + "..."
            })
            
        return {
            "answer": raw_response.content,
            "sources": sources
        }
