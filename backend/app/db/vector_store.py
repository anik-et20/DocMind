import os
from langchain_chroma import Chroma
from langchain_community.embeddings import JinaEmbeddings
from app.config import settings

_embeddings = None
_vector_store = None

def get_embeddings():
    global _embeddings
    if _embeddings is None:
        # Populate environment variable just in case LangChain internally expects JINA_API_KEY or JINA_AUTH_TOKEN
        os.environ["JINA_API_KEY"] = settings.JINA_API_KEY
        os.environ["JINA_AUTH_TOKEN"] = settings.JINA_API_KEY
        
        _embeddings = JinaEmbeddings(
            jina_api_key=settings.JINA_API_KEY,
            model_name=settings.DEFAULT_EMBEDDING_MODEL
        )
    return _embeddings

def get_vector_store() -> Chroma:
    global _vector_store
    if _vector_store is None:
        embeddings = get_embeddings()
        _vector_store = Chroma(
            persist_directory=settings.VECTOR_DB_DIR,
            embedding_function=embeddings
        )
    return _vector_store
