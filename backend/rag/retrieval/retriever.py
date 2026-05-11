from google import genai
from google.genai import types
from qdrant_client import QdrantClient

from app.core.config import settings


class PolicyRetriever:
    def __init__(self):
        if not settings.GEMINI_API_KEY:
            raise ValueError("GEMINI_API_KEY belum tersedia di .env")

        self.gemini_client = genai.Client(api_key=settings.GEMINI_API_KEY)

        self.qdrant_client = QdrantClient(
            url=settings.QDRANT_URL,
            api_key=settings.QDRANT_API_KEY or None,
        )

        self.collection_name = settings.QDRANT_COLLECTION

    def embed_query(self, query: str) -> list[float]:
        response = self.gemini_client.models.embed_content(
            model=settings.GEMINI_EMBEDDING_MODEL,
            contents=query,
            config=types.EmbedContentConfig(
                task_type="RETRIEVAL_QUERY",
            ),
        )

        return response.embeddings[0].values

    def retrieve(self, query: str, top_k: int = 5) -> list[dict]:
        query_vector = self.embed_query(query)

        search_result = self.qdrant_client.query_points(
            collection_name=self.collection_name,
            query=query_vector,
            limit=top_k,
            with_payload=True,
        )

        results = []

        for point in search_result.points:
            payload = point.payload or {}

            results.append(
                {
                    "score": point.score,
                    "text": payload.get("text", ""),
                    "title": payload.get("title"),
                    "institution": payload.get("institution"),
                    "year": payload.get("year"),
                    "page": payload.get("page"),
                    "file_name": payload.get("file_name"),
                    "chunk_index": payload.get("chunk_index"),
                }
            )

        return results