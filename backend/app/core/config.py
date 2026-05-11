import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    APP_NAME: str = os.getenv("APP_NAME", "NusaPolicy AI Backend")
    APP_VERSION: str = os.getenv("APP_VERSION", "0.1.0")

    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://127.0.0.1:5174")

    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    GEMINI_EMBEDDING_MODEL: str = os.getenv(
        "GEMINI_EMBEDDING_MODEL",
        "gemini-embedding-001"
    )
    GEMINI_GENERATION_MODEL: str = os.getenv(
        "GEMINI_GENERATION_MODEL",
        "gemini-2.5-flash"
    )

    GEMINI_TEMPERATURE: float = float(os.getenv("GEMINI_TEMPERATURE", "0.2"))
    GEMINI_MAX_OUTPUT_TOKENS: int = int(os.getenv("GEMINI_MAX_OUTPUT_TOKENS", "1200"))
    GEMINI_TOP_P: float = float(os.getenv("GEMINI_TOP_P", "0.85"))
    GEMINI_TOP_K: int = int(os.getenv("GEMINI_TOP_K", "40"))

    QDRANT_URL: str = os.getenv("QDRANT_URL", "http://localhost:6333")
    QDRANT_API_KEY: str = os.getenv("QDRANT_API_KEY", "")
    QDRANT_COLLECTION: str = os.getenv("QDRANT_COLLECTION", "policy_documents")

    INDEX_MAX_CHUNKS: int = int(os.getenv("INDEX_MAX_CHUNKS", "80"))
    INDEX_SLEEP_SECONDS: float = float(os.getenv("INDEX_SLEEP_SECONDS", "5"))
    INDEX_BATCH_SIZE: int = int(os.getenv("INDEX_BATCH_SIZE", "10"))

settings = Settings()