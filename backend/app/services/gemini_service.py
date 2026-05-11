from google import genai
from google.genai import types

from app.core.config import settings


class GeminiService:
    def __init__(self):
        if not settings.GEMINI_API_KEY:
            raise ValueError("GEMINI_API_KEY belum diatur di file .env")

        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)
        self.embedding_model = settings.GEMINI_EMBEDDING_MODEL
        self.generation_model = settings.GEMINI_GENERATION_MODEL

    def embed_text(self, text: str) -> list[float]:
        result = self.client.models.embed_content(
            model=self.embedding_model,
            contents=text,
        )

        return result.embeddings[0].values

    def generate_answer(self, question: str, context: str) -> str:
        prompt = f"""
Kamu adalah NusaPolicy AI, asisten analisis kebijakan publik Indonesia.

Tugas:
Jawab pertanyaan pengguna hanya berdasarkan konteks dokumen yang diberikan.

Aturan:
- Gunakan bahasa Indonesia yang netral, jelas, dan tidak partisan.
- Jangan membuat klaim di luar konteks dokumen.
- Jika informasi tidak tersedia dalam konteks, katakan bahwa informasi belum ditemukan dalam dokumen yang tersedia.
- Jangan menyebut angka, pasal, halaman, atau institusi jika tidak ada dalam konteks.
- Hindari opini politik.
- Fokus pada penjelasan kebijakan, dampak, dan konteks fiskal/regulasi.

Konteks dokumen:
{context}

Pertanyaan pengguna:
{question}

Format jawaban:
1. Ringkasan singkat
2. Penjelasan utama
3. Catatan penting
4. Sumber rujukan berdasarkan konteks
""".strip()

        response = self.client.models.generate_content(
            model=self.generation_model,
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=settings.GEMINI_TEMPERATURE,
                max_output_tokens=settings.GEMINI_MAX_OUTPUT_TOKENS,
                top_p=settings.GEMINI_TOP_P,
                top_k=settings.GEMINI_TOP_K,
            ),
        )

        return response.text or "Maaf, model tidak menghasilkan jawaban."