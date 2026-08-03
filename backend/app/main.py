import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router as api_router

app = FastAPI(
    title="DocuMind AI Backend API",
    description="LangChain-powered RAG backend for querying uploaded PDF documents using vector embeddings and ChatGroq.",
    version="1.0.0"
)

# CORS Policy configuration
# Allows front-end cross-origin fetches from Vite's local dev server (default: http://localhost:5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict to specific ports like ["http://localhost:5173"] in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Router
app.include_router(api_router)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "DocuMind AI Backend",
        "docs_url": "/docs"
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
