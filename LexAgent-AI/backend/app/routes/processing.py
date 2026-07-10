from fastapi import APIRouter, File, UploadFile

from app.schemas.processing import ProcessingResponse
from app.services.ocr_service import OcrService
from app.services.pdf_service import PdfService

router = APIRouter(tags=["processing"])


@router.post("/process/pdf", response_model=ProcessingResponse)
async def process_pdf(file: UploadFile = File(...)) -> ProcessingResponse:
    service = PdfService()
    import tempfile

    with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as temp_file:
        temp_file.write(await file.read())
        temp_path = temp_file.name

    try:
        return service.extract_text(temp_path)
    finally:
        import os

        if os.path.exists(temp_path):
            os.remove(temp_path)


@router.post("/process/image", response_model=ProcessingResponse)
async def process_image(file: UploadFile = File(...)) -> ProcessingResponse:
    service = OcrService()
    import tempfile

    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as temp_file:
        temp_file.write(await file.read())
        temp_path = temp_file.name

    try:
        return service.extract_text(temp_path)
    finally:
        import os

        if os.path.exists(temp_path):
            os.remove(temp_path)
