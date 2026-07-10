import time
from pathlib import Path

try:
    from PIL import Image
except ImportError:  # pragma: no cover - environment dependent
    Image = None

try:
    import pytesseract
except ImportError:  # pragma: no cover - environment dependent
    pytesseract = None


class OcrService:
    def extract_text(self, file_path: str | Path) -> dict:
        start = time.perf_counter()
        try:
            if Image is None or pytesseract is None:
                raise RuntimeError("OCR runtime is not available in this environment")

            image = Image.open(file_path)
            text = pytesseract.image_to_string(image)
            elapsed = round((time.perf_counter() - start) * 1000, 2)
            return {
                "extracted_text": text.strip(),
                "page_count": 1,
                "detected_language": None,
                "processing_time": f"{elapsed}ms",
                "status": "success",
            }
        except Exception as exc:
            return {
                "extracted_text": f"OCR processing failed: {exc}",
                "page_count": 1,
                "detected_language": None,
                "processing_time": f"{round((time.perf_counter() - start) * 1000, 2)}ms",
                "status": "error",
            }
