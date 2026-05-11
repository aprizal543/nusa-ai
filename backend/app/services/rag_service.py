from google import genai
from google.genai import types

from app.core.config import settings
from rag.retrieval.retriever import PolicyRetriever


class RAGService:
    def __init__(self):
        if not settings.GEMINI_API_KEY:
            raise ValueError("GEMINI_API_KEY belum tersedia di .env")

        self.gemini_client = genai.Client(api_key=settings.GEMINI_API_KEY)
        self.retriever = PolicyRetriever()

    def build_context(self, retrieved_chunks: list[dict]) -> str:
        context_parts = []

        for index, chunk in enumerate(retrieved_chunks, start=1):
            context_parts.append(
                f"""
[Sumber {index}]
Judul: {chunk.get("title")}
Institusi: {chunk.get("institution")}
Tahun: {chunk.get("year")}
Halaman: {chunk.get("page")}
Skor Relevansi: {chunk.get("score")}

Isi:
{chunk.get("text")}
""".strip()
            )

        return "\n\n---\n\n".join(context_parts)

    def build_prompt(self, question: str, context: str) -> str:
        return f"""
Kamu adalah NusaPolicy AI, asisten analisis kebijakan publik Indonesia berbasis RAG.

Jawab pertanyaan pengguna hanya berdasarkan konteks dokumen yang diberikan.

Aturan:
- Gunakan bahasa Indonesia yang jelas, netral, dan profesional.
- Jawab secara ringkas jika pertanyaan pengguna pendek.
- Jangan membuat klaim di luar konteks dokumen.
- Jika informasi tidak tersedia dalam konteks, katakan bahwa informasi belum ditemukan dalam dokumen yang tersedia.
- Jangan membuat opini politik.
- Sertakan rujukan halaman jika tersedia.
- Hindari jawaban terlalu panjang kecuali pengguna meminta analisis mendalam.

Konteks dokumen:
{context}

Pertanyaan pengguna:
{question}

Format jawaban:
- Jawab dalam 2 sampai 4 paragraf singkat.
- Jika relevan, gunakan bullet point maksimal 3 poin.
- Akhiri dengan "Sumber utama" berisi maksimal 2 rujukan halaman.
""".strip()

    def generate_answer(self, question: str, top_k: int = 5) -> dict:
        retrieved_chunks = self.retriever.retrieve(question, top_k=top_k)

        if not retrieved_chunks:
            return {
                "answer": "Informasi tersebut belum ditemukan dalam dokumen yang tersedia.",
                "sources": [],
            }

        context = self.build_context(retrieved_chunks)
        prompt = self.build_prompt(question, context)

        response = self.gemini_client.models.generate_content(
            model=settings.GEMINI_GENERATION_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=settings.GEMINI_TEMPERATURE,
                max_output_tokens=settings.GEMINI_MAX_OUTPUT_TOKENS,
                top_p=settings.GEMINI_TOP_P,
                top_k=settings.GEMINI_TOP_K,
            ),
        )

        answer = response.text or "Maaf, model tidak menghasilkan jawaban."

        sources = []
        seen = set()

        for chunk in retrieved_chunks[:3]:
            source_key = (
                chunk.get("title"),
                chunk.get("page"),
                chunk.get("chunk_index"),
            )

            if source_key in seen:
                continue

            seen.add(source_key)

            sources.append(
                {
                    "title": chunk.get("title") or "Dokumen tidak diketahui",
                    "page": chunk.get("page"),
                    "institution": chunk.get("institution"),
                    "snippet": (chunk.get("text") or "")[:170],
                }
            )

        return {
            "answer": answer,
            "sources": sources,
        }