# NusaPolicy AI

**Platform Analisis Kebijakan Publik Indonesia berbasis RAG (Retrieval-Augmented Generation)**

NusaPolicy AI adalah asisten kecerdasan buatan yang membantu masyarakat memahami regulasi, APBN, undang-undang, dan kebijakan pemerintah Indonesia secara cepat, akurat, dan berbasis sumber dokumen terpercaya. Sistem bekerja dengan mengindeks dokumen kebijakan resmi ke dalam basis data vektor (Qdrant), lalu menjawab pertanyaan pengguna dengan **hanya mengandalkan konteks dokumen** yang terambil (retrieved), dilengkapi rujukan halaman dan institusi.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Arsitektur Sistem](#arsitektur-sistem)
- [Tech Stack](#tech-stack)
- [Struktur Proyek](#struktur-proyek)
- [Cara Kerja Pipeline RAG](#cara-kerja-pipeline-rag)
- [Prasyarat](#prasyarat)
- [Instalasi & Menjalankan](#instalasi--menjalankan)
  - [1. Qdrant (Vector DB)](#1-qdrant-vector-db)
  - [2. Backend (FastAPI)](#2-backend-fastapi)
  - [3. Frontend (React + Vite)](#3-frontend-react--vite)
- [Konfigurasi (.env)](#konfigurasi-env)
- [Endpoint API](#endpoint-api)
- [Mengindeks Dokumen Baru](#mengindeks-dokumen-baru)
- [Skrip Utilitas & Testing](#skrip-utilitas--testing)
- [Temuan & Catatan Analisis](#temuan--catatan-analisis)
- [Roadmap Pengembangan](#roadmap-pengembangan)
- [Keamanan & Disclaimer](#keamanan--disclaimer)

---

## Fitur Utama

| Fitur | Deskripsi |
|---|---|
| **Analisis Kebijakan** | Membaca arah kebijakan, tujuan, aktor terkait, dan dampaknya terhadap masyarakat. |
| **Ringkasan Regulasi** | Mengubah dokumen regulasi panjang menjadi ringkasan yang jelas, netral, dan mudah diverifikasi. |
| **Citation & Evidence** | Menampilkan rujukan dokumen (judul, halaman, institusi) agar jawaban tidak sekadar opini. |
| **Multi-Perspective Analysis** | Melihat kebijakan dari sisi fiskal, sosial, tata kelola, dan pemangku kepentingan. |
| **Landing Page & Chat UI** | Antarmuka modern dengan tema gelap "policy intelligence", riwayat chat, dan saran pertanyaan. |

Prinsip utama: jawaban **netral, non-partisan**, dan **tidak membuat klaim di luar konteks dokumen** yang tersedia.

---

## Arsitektur Sistem

```
┌────────────────────┐      POST /api/chat       ┌─────────────────────────┐
│  Frontend (React)  │ ─────────────────────────▶ │  Backend (FastAPI)      │
│  Vite + Tailwind   │ ◀───────────────────────── │  app/api/chat.py        │
└────────────────────┘    { answer, sources }     └───────────┬─────────────┘
                                                              │ RAGService
                                                              ▼
                                          ┌─────────────────────────────────┐
                                          │      PolicyRetriever             │
                                          │  1. embed query (Gemini)         │
                                          │  2. cosine search di Qdrant      │
                                          └───────────────┬─────────────────┘
                                                          │
                                          ┌───────────────▼─────────────────┐
                                          │   Qdrant (Vector Database)       │
                                          │   collection: policy_documents   │
                                          └──────────────────────────────────┘

  Pipeline Indexing (offline, build_index.py):
  PDF ──▶ PyMuPDF ──▶ text_cleaner ──▶ chunker ──▶ Gemini embedding ──▶ Qdrant
```

### Alur Jawab Pertanyaan (Runtime)

1. Pengguna mengirim pesan ke `POST /api/chat`.
2. `RAGService.generate_answer` memanggil `PolicyRetriever.retrieve(question, top_k)`.
3. Query di-embed dengan model Gemini (`task_type="RETRIEVAL_QUERY"`).
4. Dilakukan pencarian vektor kosinus di Qdrant → `top_k` chunk paling relevan.
5. Chunk disusun menjadi konteks beranotasi (judul, institusi, tahun, halaman, skor).
6. Konteks + pertanyaan dikirim ke model generasi Gemini dengan prompt RAG.
7. Jawaban + daftar sumber (`title`, `page`, `institution`, `snippet`) dikembalikan ke frontend.

---

## Tech Stack

**Backend**
- Python 3.x
- FastAPI + Uvicorn
- Pydantic (skema & validasi)
- PyMuPDF (pembacaan PDF)
- Qdrant Client (vector search)
- Google GenAI SDK (`google-genai`) — embedding `gemini-embedding-001` & generasi `gemini-2.5-flash-lite`
- python-dotenv (konfigurasi)

**Frontend**
- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- React Router 7
- Framer Motion (animasi)
- Lucide React (ikon)

**Infrastruktur**
- Qdrant (self-hosted / Docker) pada `http://localhost:6333`

---

## Struktur Proyek

```
nusa-policy-ai/
├── backend/                       # Backend FastAPI + pipeline RAG
│   ├── app/
│   │   ├── main.py                # Entry point FastAPI (CORS, router)
│   │   ├── api/
│   │   │   └── chat.py            # Router POST /api/chat
│   │   ├── core/
│   │   │   └── config.py          # Settings dari environment/.env
│   │   ├── schemas/
│   │   │   └── chat_schema.py     # ChatRequest, ChatResponse, Source
│   │   └── services/
│   │       ├── rag_service.py     # Orkestrasi RAG + penyusunan prompt
│   │       ├── gemini_service.py  # Klien Gemini (embedding & generasi)
│   │       ├── citation_service.py   # ⚠️ kosong (stub)
│   │       └── llm_service.py        # ⚠️ kosong (stub)
│   ├── rag/
│   │   ├── ingestion/
│   │   │   ├── pdf_loader.py      # Ekstraksi teks per halaman (PyMuPDF)
│   │   │   ├── text_cleaner.py    # Pembersihan teks (null, spasi, baris)
│   │   │   └── chunker.py         # Pemecahan teks jadi chunk (sliding window)
│   │   ├── indexing/
│   │   │   └── build_index.py     # Embedding + upload ke Qdrant
│   │   ├── retrieval/
│   │   │   └── retriever.py       # PolicyRetriever (embed query + search)
│   │   └── promts/
│   │       └── policy_promt.py    # ⚠️ kosong (stub), folder salah eja
│   ├── data/
│   │   ├── raw/                   # PDF sumber (Nota Keuangan APBN 2025)
│   │   └── processed/             # (kosong) output pemrosesan
│   ├── requirements.txt
│   ├── .env                       # Konfigurasi rahasia (tidak ter-commit)
│   ├── test_gemini.py             # Tes koneksi Gemini
│   └── test_retrieval.py          # Tes pipeline retrieval
│
├── frontend/                      # Frontend React + Vite
│   ├── src/
│   │   ├── main.tsx               # Entry point React
│   │   ├── App.tsx                # Routing (/, /chat)
│   │   ├── index.css              # Tailwind + utility (glass, gradient)
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx    # Landing page
│   │   │   └── ChatPage.tsx       # Halaman chat utama
│   │   ├── components/
│   │   │   ├── landing/           # Navbar, Hero, Feature, Trust, Footer, Background
│   │   │   ├── chatbot/           # ChatInput, ChatSidebar, ChatWelcome, MessageBubble
│   │   │   └── ui/                # (kosong)
│   │   ├── lib/
│   │   │   ├── api.ts             # Klien fetch ke backend
│   │   │   └── chatData.ts        # Prompt saran & riwayat contoh
│   │   └── types/chat.ts          # Tipe Message & ChatHistoryItem
│   ├── public/images/bgnusaAI.jpg # Background landing page
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js         # Tema warna "policy"
│   └── .env                       # VITE_API_BASE_URL
│
├── nusa_ai/                       # Virtual environment Python (tidak ter-commit)
├── .gitignore
└── README.md
```

---

## Cara Kerja Pipeline RAG

### 1. Ingestion (Offline)
- **`pdf_loader.py`** — membaca PDF dengan PyMuPDF, menghasilkan daftar `{page, text}`.
- **`text_cleaner.py`** — menghapus karakter null (`\x00`), menormalkan spasi, dan menggabungkan baris kosong berlebih.
- **`chunker.py`** — memecah teks menjadi chunk dengan ukuran 800 kata dan overlap 150 kata (`sliding window`). Setiap chunk diperkaya dengan metadata: judul dokumen, institusi, tahun, dan nomor halaman.

### 2. Indexing (Offline)
- **`build_index.py`** — meng-embed setiap chunk dengan `gemini-embedding-001` (task `RETRIEVAL_DOCUMENT`), lalu menyimpan vector + payload ke Qdrant.
- Collection `policy_documents` dibuat ulang (delete + create) dengan metrik **Cosine**.
- Dibatasi `INDEX_MAX_CHUNKS=80` (via `.env`) dan di-upload ber-batch (`INDEX_BATCH_SIZE=10`) dengan jeda antar embedding (`INDEX_SLEEP_SECONDS=5`).

### 3. Retrieval (Runtime)
- **`retriever.py`** — meng-embed query pengguna (`task_type="RETRIEVAL_QUERY"`), melakukan `query_points` di Qdrant, lalu mengembalikan `top_k` chunk beserta `score`, `title`, `institution`, `year`, `page`, `file_name`, `chunk_index`.

### 4. Generation (Runtime)
- **`rag_service.py`** — menyusun konteks beranotasi, membangun prompt RAG berbahasa Indonesia, memanggil model generasi (default `gemini-2.5-flash-lite`) dengan parameter `temperature=0.2`, `top_p=0.85`, `top_k=40`, `max_output_tokens=700`. Jawaban diharuskan:
  - hanya berdasarkan konteks dokumen,
  - netral & non-partisan,
  - menyebut "belum ditemukan" bila tidak ada di konteks,
  - diakhiri dengan "Sumber utama" (maks. 2 rujukan halaman).

---

## Prasyarat

- **Python 3.10+** (disarankan 3.11/3.12)
- **Node.js 18+** dan **npm**
- **Qdrant** berjalan di `localhost:6333` (jalankan via Docker atau binary)
- **API Key Google Gemini** dengan akses ke `gemini-embedding-001` dan model generasi

---

## Instalasi & Menjalankan

### 1. Qdrant (Vector DB)

Gunakan Docker:

```bash
docker run -p 6333:6333 -p 6334:6334 qdrant/qdrant
```

Atau jalankan binary Qdrant secara lokal sesuai platform. Pastikan dapat diakses di `http://localhost:6333`.

### 2. Backend (FastAPI)

```bash
cd backend

# Buat virtual environment (opsional)
python -m venv ../nusa_ai
..\nusa_ai\Scripts\activate        # Windows
# source ../nusa_ai/bin/activate   # Linux/macOS

pip install -r requirements.txt

# Siapkan konfigurasi
# Salin variabel di bagian "Konfigurasi (.env)" ke file backend/.env
```

Jalankan server:

```bash
uvicorn app.main:app --reload --port 8000
```

Backend tersedia di `http://127.0.0.1:8000`. Dokumentasi interaktif OpenAPI otomatis di `http://127.0.0.1:8000/docs`.

> **Sebelum bertanya**: indeks Qdrant harus diisi dulu (lihat [Mengindeks Dokumen Baru](#mengindeks-dokumen-baru)), jika tidak, jawaban akan berupa "Informasi tersebut belum ditemukan dalam dokumen yang tersedia."

### 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5174` (default Vite). Pastikan `frontend/.env` berisi:

```
VITE_API_BASE_URL=http://127.0.0.1:8000
```

---

## Konfigurasi (.env)

### Backend (`backend/.env`)

| Variabel | Default | Deskripsi |
|---|---|---|
| `APP_NAME` | `NusaPolicy AI Backend` | Nama aplikasi (tampil di root & health) |
| `APP_VERSION` | `0.1.0` | Versi aplikasi |
| `FRONTEND_URL` | `http://127.0.0.1:5174` | URL frontend |
| `GEMINI_API_KEY` | *(kosong)* | **Wajib diisi** — API key Google Gemini |
| `GEMINI_EMBEDDING_MODEL` | `gemini-embedding-001` | Model embedding |
| `GEMINI_GENERATION_MODEL` | `gemini-2.5-flash` | Model generasi jawaban |
| `GEMINI_TEMPERATURE` | `0.2` | Temperatur generasi |
| `GEMINI_MAX_OUTPUT_TOKENS` | `1200` | Maks token output |
| `GEMINI_TOP_P` | `0.85` | Nucleus sampling |
| `GEMINI_TOP_K` | `40` | Top-k sampling |
| `QDRANT_URL` | `http://localhost:6333` | URL server Qdrant |
| `QDRANT_API_KEY` | *(kosong)* | API key Qdrant (jika dipakai) |
| `QDRANT_COLLECTION` | `policy_documents` | Nama collection Qdrant |
| `INDEX_MAX_CHUNKS` | `80` | Batas jumlah chunk yang diindeks (0 = semua) |
| `INDEX_SLEEP_SECONDS` | `5` | Jeda antar embedding (rate limit) |
| `INDEX_BATCH_SIZE` | `10` | Jumlah point per batch upsert |

### Frontend (`frontend/.env`)

| Variabel | Default | Deskripsi |
|---|---|---|
| `VITE_API_BASE_URL` | `http://127.0.0.1:8000` | URL base backend |

> ⚠️ Jangan pernah memasukkan `GEMINI_API_KEY` atau kredensial lain ke kode/repository. File `.env` sudah di-ignore oleh `.gitignore`.

---

## Endpoint API

| Method | Path | Deskripsi |
|---|---|---|
| `GET` | `/` | Info backend: `{ message, version }` |
| `GET` | `/health` | Health check: `{ status: "ok", service }` |
| `POST` | `/api/chat` | Kirim pertanyaan, terima jawaban RAG + sumber |

**Contoh request `POST /api/chat`:**

```json
{
  "message": "Apa fungsi APBN dalam kebijakan fiskal Indonesia?",
  "chat_id": null
}
```

**Contoh response:**

```json
{
  "answer": "...",
  "sources": [
    {
      "title": "Nota Keuangan APBN 2025",
      "page": 15,
      "institution": "Kementerian Keuangan Republik Indonesia",
      "snippet": "..."
    }
  ]
}
```

**Skema Pydantic** (`backend/app/schemas/chat_schema.py`):

- `ChatRequest`: `message: str`, `chat_id: Optional[str]`
- `Source`: `title`, `page: Optional[int]`, `institution: Optional[str]`, `snippet: Optional[str]`
- `ChatResponse`: `answer: str`, `sources: List[Source]`

---

## Mengindeks Dokumen Baru

Saat ini index di-bangun dari **satu** dokumen: `backend/data/raw/NOTA_KEUANGAN_APBN_TA_2025.pdf`.

1. Letakkan PDF baru di `backend/data/raw/`.
2. Sesuaikan konstanta di `backend/rag/indexing/build_index.py`:
   - `PDF_PATH` — path PDF,
   - `DOCUMENT_TITLE`, `INSTITUTION`, `YEAR` — metadata dokumen.
3. Pastikan Qdrant berjalan dan `GEMINI_API_KEY` terisi.
4. Jalankan:

```bash
cd backend
python -m rag.indexing.build_index
```

Skrip akan: membaca PDF → membersihkan → memecah → membuat ulang collection → meng-embed → meng-upload → menampilkan total vector.

---

## Skrip Utilitas & Testing

| Skrip | Cara Menjalankan | Kegunaan |
|---|---|---|
| `backend/test_gemini.py` | `cd backend && python test_gemini.py` | Tes koneksi & model generasi/embedding Gemini |
| `backend/test_retrieval.py` | `cd backend && python test_retrieval.py` | Tes pipeline retrieval (query → hasil Qdrant) |
| `backend/rag/indexing/build_index.py` | `cd backend && python -m rag.indexing.build_index` | Bangun/mengulang index Qdrant |
| Frontend | `npm run dev` / `npm run build` / `npm run lint` / `npm run typecheck` | Develop, build, lint, dan type-check |

---

## Temuan & Catatan Analisis

Hasil tinjauan kode (status saat ini):

1. **Dokumen terindeks terbatas** — hanya Nota Keuangan APBN 2025 (Kemenkeu) yang diindeks. Pertanyaan saran di UI tentang **UU TNI**, **RPJMN 2025-2029**, dan **subsidi energi** belum didukung dokumen, sehingga jawaban akan "belum ditemukan".
2. **File kosong / placeholder:**
   - `backend/app/services/citation_service.py`
   - `backend/app/services/llm_service.py`
   - `backend/rag/promts/policy_promt.py` — selain kosong, nama folder salah eja: `promts` seharusnya `prompts`.
3. **Duplikasi logika prompt** — prompt generasi didefinisikan dua kali: `gemini_service.generate_answer` dan `rag_service.build_prompt` (satu sama lain tidak sinkron). Sebaiknya konsolidasi menjadi satu modul prompt (mis. `rag/promts/policy_promt.py` yang masih kosong).
4. **Path PDF hardcoded** — `build_index.py` memakai path tetap `data/raw/NOTA_KEUANGAN_APBN_TA_2025.pdf`, bukan dari konfigurasi.
5. **`top_k` tidak konsisten** — `app/api/chat.py` memanggil `generate_answer(..., top_k=2)` sementara default `RAGService` adalah `top_k=5`. Disarankan satu sumber kebenaran (config).
6. **Pembatasan index** — `INDEX_MAX_CHUNKS=80` berarti hanya 80 chunk pertama yang terindeks; dokumen besar tidak terindeks penuh.
7. **UI vs backend belum sinkron penuh:**
   - Riwayat chat di sidebar masih data contoh (belum ter-persist ke backend).
   - Snippet kutipan di `MessageBubble.tsx` dikomentari (tidak ditampilkan).
   - Statistik "10.000+ dokumen", "500+ kebijakan", "< 3 detik" di `TrustSection.tsx` bersifat aspirasional (target), bukan angka aktual.
8. **Belum ada**: streaming respons, autentikasi pengguna, multi-sesi chat persisten, manajemen/upload dokumen dari UI, dan pengujian otomatis (unit/integration).
9. **Keamanan**: `backend/.env` berisi API key asli — sudah di-ignore oleh `.gitignore` (aman), namun pastikan tidak pernah di-commit. Jika repositori dipublikasikan, rotasi key bila pernah ter-expose.
10. **Rapi/konsisten**: `test_gemini.py` memiliki dua blok `if __name__ == "__main__":` (duplikat); sebagian kecil dapat dirapikan.

---

## Roadmap Pengembangan

- [ ] Konsolidasi prompt RAG ke satu modul & perbaiki ejaan folder `promts` → `prompts`.
- [ ] Implementasikan `citation_service.py` & `llm_service.py` (abstraksi LLM).
- [ ] Multi-dokumen: konfigurasi daftar PDF + metadata dari config/env, bukan hardcode.
- [ ] Indexing dokumen penuh tanpa batas chunk yang terlalu kecil; dukung banyak tipe dokumen (UU, PP, RPJMN).
- [ ] UI upload & manajemen dokumen.
- [ ] Persistensi riwayat chat (DB) + autentikasi.
- [ ] Streaming jawaban (SSE/WebSocket).
- [ ] Tampilkan snippet sumber di UI (aktifkan kembali di `MessageBubble.tsx`).
- [ ] Daftar dokumen nyata & jumlah terindeks dari backend (gantikan angka statis).
- [ ] Test otomatis: unit test pipeline + integration test `/api/chat`.

---

## Keamanan & Disclaimer

- **Jangan commit `.env`** — file ini sudah dikecualikan di `.gitignore`.
- Jangan pernah menuliskan `GEMINI_API_KEY` pada kode, dokumen, atau README ini.
- Jawaban NusaPolicy AI **dapat mengandung kesalahan**. Verifikasi informasi penting dari sumber resmi (disclaimer juga ditampilkan di UI chat).
- Dokumen yang diindeks merupakan dokumen pemerintah yang tersedia publik; hak cipta tetap pada pemiliknya.
