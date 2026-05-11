from pathlib import Path
import fitz


def load_pdf_pages(pdf_path: str | Path) -> list[dict]:
    pdf_path = Path(pdf_path)

    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF tidak ditemukan: {pdf_path}")

    document = fitz.open(pdf_path)
    pages = []

    for page_index, page in enumerate(document):
        text = page.get_text("text")

        pages.append(
            {
                "page": page_index + 1,
                "text": text,
            }
        )

    document.close()
    return pages