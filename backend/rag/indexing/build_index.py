from pathlib import Path
from uuid import uuid4

from google import genai
from google.genai import types
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct

from app.core.config import settings
from rag.ingestion.pdf_loader import load_pdf_pages
from rag.ingestion.text_cleaner import clean_text
from rag.ingestion.chunker import chunk_text
import time

PDF_PATH = Path("data/raw/NOTA_KEUANGAN_APBN_TA_2025.pdf")

DOCUMENT_TITLE = "Nota Keuangan APBN 2025"
INSTITUTION = "Kementerian Keuangan Republik Indonesia"
YEAR = 2025


def create_gemini_client():
    if not settings.GEMINI_API_KEY:
        raise ValueError("GEMINI_API_KEY belum tersedia di .env")

    return genai.Client(api_key=settings.GEMINI_API_KEY)


def embed_document(client: genai.Client, text: str) -> list[float]:
    response = client.models.embed_content(
        model=settings.GEMINI_EMBEDDING_MODEL,
        contents=text,
        config=types.EmbedContentConfig(
            task_type="RETRIEVAL_DOCUMENT",
        ),
    )

    return response.embeddings[0].values


def build_chunks() -> list[dict]:
    pages = load_pdf_pages(PDF_PATH)
    all_chunks = []

    for page in pages:
        page_number = page["page"]
        cleaned_text = clean_text(page["text"])

        if not cleaned_text:
            continue

        chunks = chunk_text(
            cleaned_text,
            chunk_size=800,
            chunk_overlap=150,
        )

        for chunk_index, chunk in enumerate(chunks):
            enriched_text = f"""
Judul Dokumen: {DOCUMENT_TITLE}
Institusi: {INSTITUTION}
Tahun: {YEAR}
Halaman: {page_number}

Isi:
{chunk}
""".strip()

            all_chunks.append(
                {
                    "text": enriched_text,
                    "metadata": {
                        "title": DOCUMENT_TITLE,
                        "institution": INSTITUTION,
                        "year": YEAR,
                        "page": page_number,
                        "chunk_index": chunk_index,
                        "source_type": "official_government_document",
                        "file_name": PDF_PATH.name,
                    },
                }
            )

    return all_chunks


def recreate_collection(qdrant: QdrantClient, vector_size: int):
    collection_name = settings.QDRANT_COLLECTION

    if qdrant.collection_exists(collection_name):
        qdrant.delete_collection(collection_name)

    qdrant.create_collection(
        collection_name=collection_name,
        vectors_config=VectorParams(
            size=vector_size,
            distance=Distance.COSINE,
        ),
    )


def index_documents():
    print("Membaca dan memecah PDF...")
    chunks = build_chunks()
    
    if settings.INDEX_MAX_CHUNKS > 0:
            chunks = chunks[:settings.INDEX_MAX_CHUNKS]
    
    if not chunks:
        raise ValueError("Tidak ada chunk yang berhasil dibuat dari PDF.")

    print(f"Total chunk: {len(chunks)}")

    gemini_client = create_gemini_client()

    print("Membuat embedding pertama untuk menentukan dimensi vector...")
    first_vector = embed_document(gemini_client, chunks[0]["text"])
    vector_size = len(first_vector)

    print(f"Embedding dimension: {vector_size}")

    qdrant = QdrantClient(
        url=settings.QDRANT_URL,
        api_key=settings.QDRANT_API_KEY or None,
    )

    print("Membuat ulang collection Qdrant...")
    recreate_collection(qdrant, vector_size)

    points = []

    for index, chunk in enumerate(chunks):
        print(f"Embedding chunk {index + 1}/{len(chunks)}")
        
        if index > 0:
            time.sleep(settings.INDEX_SLEEP_SECONDS)
        if index == 0:
            vector = first_vector
        else:
            vector = embed_document(gemini_client, chunk["text"])

        point = PointStruct(
            id=str(uuid4()),
            vector=vector,
            payload={
                "text": chunk["text"],
                **chunk["metadata"],
            },
        )

        points.append(point)

        if len(points) >= settings.INDEX_BATCH_SIZE:
            qdrant.upsert(
                collection_name=settings.QDRANT_COLLECTION,
                points=points,
            )
            points = []

    if points:
        qdrant.upsert(
            collection_name=settings.QDRANT_COLLECTION,
            points=points,
        )

    count = qdrant.count(
        collection_name=settings.QDRANT_COLLECTION,
        exact=True,
    )

    print("Indexing selesai.")
    print(f"Total vector tersimpan di Qdrant: {count.count}")


if __name__ == "__main__":
    index_documents()