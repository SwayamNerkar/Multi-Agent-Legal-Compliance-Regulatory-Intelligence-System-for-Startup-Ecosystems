import time
from pathlib import Path

from pypdf import PdfReader


class PdfService:
    def extract_text(self, file_path: str | Path) -> dict:
        start = time.perf_counter()
        try:
            reader = PdfReader(str(file_path))
            text_chunks = [page.extract_text() or "" for page in reader.pages]
            extracted_text = "\n\n".join(chunk.strip() for chunk in text_chunks if chunk.strip())
            elapsed = round((time.perf_counter() - start) * 1000, 2)
            return {
                "extracted_text": extracted_text,
                "page_count": len(reader.pages),
                "detected_language": None,
                "processing_time": f"{elapsed}ms",
                "status": "success",
            }
        except Exception as exc:
            return {
                "extracted_text": f"PDF processing failed: {exc}",
                "page_count": None,
                "detected_language": None,
                "processing_time": f"{round((time.perf_counter() - start) * 1000, 2)}ms",
                "status": "error",
            }
