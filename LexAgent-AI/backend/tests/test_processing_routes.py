from unittest.mock import patch

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_pdf_processing_route_returns_processed_result() -> None:
    with patch("app.routes.processing.PdfService.extract_text", return_value={
        "extracted_text": "sample text",
        "page_count": 2,
        "detected_language": "en",
        "processing_time": "120ms",
        "status": "success",
    }):
        response = client.post(
            "/api/v1/process/pdf",
            files={"file": ("sample.pdf", b"%PDF-1.4", "application/pdf")},
        )

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "success"
    assert payload["page_count"] == 2
    assert payload["extracted_text"] == "sample text"


def test_image_processing_route_returns_processed_result() -> None:
    with patch("app.routes.processing.OcrService.extract_text", return_value={
        "extracted_text": "ocr text",
        "page_count": 1,
        "detected_language": "en",
        "processing_time": "330ms",
        "status": "success",
    }):
        response = client.post(
            "/api/v1/process/image",
            files={"file": ("sample.png", b"fake-image", "image/png")},
        )

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "success"
    assert payload["extracted_text"] == "ocr text"
