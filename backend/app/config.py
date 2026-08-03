import os
from pathlib import Path
from dotenv import load_dotenv

# Find .env at root of backend project
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(dotenv_path=BASE_DIR / ".env")

class Settings:
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    JINA_API_KEY: str = os.getenv("JINA_API_KEY", "")
    
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR", str(BASE_DIR / "uploads"))
    VECTOR_DB_DIR: str = os.getenv("VECTOR_DB_DIR", str(BASE_DIR / "chroma_db"))
    
    DEFAULT_LLM_MODEL: str = "llama-3.1-8b-instant"
    DEFAULT_EMBEDDING_MODEL: str = "jina-embeddings-v2-base-en"

settings = Settings()

# Bootstrap directory paths
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
os.makedirs(settings.VECTOR_DB_DIR, exist_ok=True)
