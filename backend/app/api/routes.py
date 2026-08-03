import os
import json
import time
from pathlib import Path
from typing import List
from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from app.config import settings
from app.api.schemas import ChatRequestSchema, ChatResponseSchema, DocumentResponseSchema
from app.core.rag import index_pdf_file, query_rag_engine
from app.db.vector_store import get_vector_store

router = APIRouter()

# Persistence helper path for indexed metadata
METADATA_FILE = Path(settings.VECTOR_DB_DIR).parent / "documents_meta.json"

def read_metadata() -> List[dict]:
    if not METADATA_FILE.exists():
        return []
    try:
        with open(METADATA_FILE, "r") as f:
            return json.load(f)
    except Exception as e:
        print("Error reading metadata JSON:", e)
        return []

def write_metadata(data: List[dict]):
    try:
        with open(METADATA_FILE, "w") as f:
            json.dump(data, f, indent=2)
    except Exception as e:
        print("Error writing metadata JSON:", e)

# 1. POST /api/documents - Process Uploaded PDF
@router.post("/api/documents", response_model=DocumentResponseSchema)
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    doc_id = f"doc-{int(time.time())}"
    save_path = Path(settings.UPLOAD_DIR) / f"{doc_id}_{file.filename}"

    # 1. Save uploaded file to local disk
    try:
        with open(save_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

    # Calculate human-readable size
    file_size_bytes = save_path.stat().st_size
    file_size_mb = f"{(file_size_bytes / (1024 * 1024)):.1f} MB"

    # 2. Trigger LangChain processing (Load, Split, Embed, Save vectors)
    try:
        stats = index_pdf_file(str(save_path), doc_id, file.filename)
    except Exception as e:
        # Cleanup uploaded file on parsing failure
        if save_path.exists():
            os.remove(save_path)
        raise HTTPException(status_code=500, detail=f"RAG processing pipeline failed: {str(e)}")

    # 3. Save metadata object persistently
    new_doc = {
        "id": doc_id,
        "name": file.filename,
        "size": file_size_mb,
        "pages": stats["pages"],
        "chunks": stats["chunks"],
        "uploadedAt": "Just now",
        "filepath": str(save_path)
    }

    metadata = read_metadata()
    metadata.insert(0, new_doc)
    write_metadata(metadata)

    return new_doc

# 2. GET /api/documents - Retrieve indexed files
@router.get("/api/documents", response_model=List[DocumentResponseSchema])
async def list_documents():
    metadata = read_metadata()
    # Strip internal filepath key from API responses
    cleaned_meta = []
    for doc in metadata:
        doc_copy = doc.copy()
        doc_copy.pop("filepath", None)
        cleaned_meta.append(doc_copy)
    return cleaned_meta

# 3. DELETE /api/documents/{doc_id} - Purge document vectors & file
@router.delete("/api/documents/{doc_id}")
async def delete_document(doc_id: str):
    metadata = read_metadata()
    target_doc = next((doc for doc in metadata if doc["id"] == doc_id), None)
    
    if not target_doc:
        raise HTTPException(status_code=404, detail="Document index metadata not found.")

    # 1. Delete source PDF file from disk
    filepath = target_doc.get("filepath")
    if filepath and os.path.exists(filepath):
        try:
            os.remove(filepath)
        except Exception as e:
            print(f"Warning: Failed to delete physical file {filepath}: {e}")

    # 2. Delete matching vector entries from ChromaDB
    try:
        vector_store = get_vector_store()
        # ChromaDB allows deleting items matching metadata filter queries
        # langchain-chroma's delete method supports using where metadata queries
        # If standard delete fails, we can delete via collection handle directly
        try:
            vector_store.delete(where={"document_id": doc_id})
        except Exception as vec_err:
            print("Standard delete failed, trying collection access deletion:", vec_err)
            if hasattr(vector_store, "_collection"):
                vector_store._collection.delete(where={"document_id": doc_id})
    except Exception as e:
        print(f"Error purging vector records for doc_id {doc_id}: {e}")
        # Note: We continue metadata removal even if vector database purge had warnings

    # 3. Update documents catalog database
    updated_meta = [doc for doc in metadata if doc["id"] != doc_id]
    write_metadata(updated_meta)

    return {"status": "success", "message": f"Successfully deleted document {target_doc['name']}"}

# 4. POST /api/chat - RAG Prompt Query
@router.post("/api/chat", response_model=ChatResponseSchema)
async def chat_query(payload: ChatRequestSchema):
    # Verify target document exists in our indexed database
    metadata = read_metadata()
    doc_exists = any(doc["id"] == payload.docId for doc in metadata)
    if not doc_exists:
        raise HTTPException(status_code=404, detail="Target document index not found.")

    try:
        history_list = [msg.dict() for msg in payload.history] if payload.history else []
        response = await query_rag_engine(payload.docId, payload.query, history_list)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"LLM generation failed: {str(e)}")
