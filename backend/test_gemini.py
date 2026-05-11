import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY belum ditemukan di file .env")

client = genai.Client(api_key=api_key)

generation_model = os.getenv("GEMINI_GENERATION_MODEL", "gemini-2.5-flash")
embedding_model = os.getenv("GEMINI_EMBEDDING_MODEL", "gemini-embedding-001")

temperature = float(os.getenv("GEMINI_TEMPERATURE", "0.2"))
max_output_tokens = int(os.getenv("GEMINI_MAX_OUTPUT_TOKENS", "1200"))
top_p = float(os.getenv("GEMINI_TOP_P", "0.85"))
top_k = int(os.getenv("GEMINI_TOP_K", "40"))


def test_generation():
    print("Testing Gemini generation...")

    response = client.models.generate_content(
        model=generation_model,
        contents="Jelaskan secara singkat apa fungsi APBN dalam kebijakan publik Indonesia.",
        config=types.GenerateContentConfig(
            temperature=temperature,
            max_output_tokens=max_output_tokens,
            top_p=top_p,
            top_k=top_k,
        ),
    )

    print("\n=== GENERATION RESULT ===")
    print(response.text)


def test_embedding():
    print("\nTesting Gemini embedding...")

    response = client.models.embed_content(
        model=embedding_model,
        contents="Apa dampak subsidi energi terhadap APBN?",
    )

    embedding = response.embeddings[0].values

    print("\n=== EMBEDDING RESULT ===")
    print("Embedding dimension:", len(embedding))
    print("First 10 values:", embedding[:10])




if __name__ == "__main__":
    test_generation()
    test_embedding()
    
if __name__ == "__main__":
    try:
        test_generation()
    except Exception as error:
        print("\n=== GENERATION ERROR ===")
        print(error)

    try:
        test_embedding()
    except Exception as error:
        print("\n=== EMBEDDING ERROR ===")
        print(error)