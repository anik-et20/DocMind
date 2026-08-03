from pydantic import BaseModel, Field
from typing import List, Optional

# Citation schemas
class SourceCitationSchema(BaseModel):
    document: str = Field(..., description="Source document file name")
    page: int = Field(..., description="Document page number")
    text: str = Field(..., description="Retrieved context chunk text")

# Chat Message structure for conversation log
class ChatMessageSchema(BaseModel):
    sender: str = Field(..., description="Role of the sender ('user' or 'ai')")
    text: str = Field(..., description="Message string content")

# Chat Request / Response Schema
class ChatRequestSchema(BaseModel):
    docId: str = Field(..., description="Active target document ID")
    query: str = Field(..., description="User question string")
    history: Optional[List[ChatMessageSchema]] = Field(default=[], description="List of previous conversation messages")

class ChatResponseSchema(BaseModel):
    answer: str = Field(..., description="Markdown response string from RAG model")
    sources: List[SourceCitationSchema] = Field(default=[], description="List of document citations")

# Document Metadata Schema
class DocumentResponseSchema(BaseModel):
    id: str = Field(..., description="Unique document ID")
    name: str = Field(..., description="Original filename")
    size: str = Field(..., description="Human readable file size (e.g. 2.1 MB)")
    pages: int = Field(..., description="Total pages processed")
    chunks: int = Field(..., description="Number of text chunks created")
    uploadedAt: str = Field(default="Just now", description="Date or upload timeframe text")
