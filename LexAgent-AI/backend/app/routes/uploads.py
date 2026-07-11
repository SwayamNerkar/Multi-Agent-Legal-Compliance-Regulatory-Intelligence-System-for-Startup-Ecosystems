import logging
from typing import List

from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.core.exceptions import UploadValidationError
from app.schemas.upload import UploadListResponse, UploadResponse
from app.services.document_store import build_document_metadata, DocumentStore
from app.services.storage import StorageService

router = APIRouter(tags=["uploads"])
logger = logging.getLogger(__name__)

document_store = DocumentStore()


@router.post("/upload", response_model=UploadResponse, status_code=status.HTTP_201_CREATED)
async def upload_documents(files: List[UploadFile] = File(...)) -> UploadResponse:
    storage_service = StorageService()
    try:
        storage_service.validate_files(files)
        if not files:
            raise HTTPException(status_code=400, detail="No files were uploaded")

        saved_files = []
        for file in files:
            payload = storage_service.save_upload(file)
            metadata = build_document_metadata(
                filename=payload["filename"],
                stored_filename=payload["stored_filename"],
                content_type=payload["content_type"],
                size_bytes=payload["size_bytes"],
                saved_path=payload["saved_path"],
            )
            document_store.add_document(metadata)
            saved_files.append(payload | {"uploaded_at": metadata.uploaded_at.isoformat()})
            logger.info("Uploaded document %s", payload["filename"])

        first_file = saved_files[0]
        return UploadResponse(
            message="Files uploaded successfully",
            filename=first_file["filename"],
            stored_filename=first_file.get("stored_filename"),
            content_type=first_file["content_type"],
            size_bytes=first_file["size_bytes"],
            saved_path=first_file["saved_path"],
            uploaded_at=first_file["uploaded_at"],
        )
    except UploadValidationError as exc:
        logger.warning("Upload validation error: %s", exc)
        raise HTTPException(status_code=400, detail=str(exc)) from exc


from pydantic import BaseModel

class UpdateDocumentPayload(BaseModel):
    processing_result: dict | None = None
    analysis_result: dict | None = None


@router.put("/documents/{filename}", response_model=UploadResponse)
async def update_document_route(filename: str, payload: UpdateDocumentPayload) -> UploadResponse:
    doc = document_store.update_document(
        filename=filename,
        processing_result=payload.processing_result,
        analysis_result=payload.analysis_result
    )
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return UploadResponse(
        message="Document updated successfully",
        filename=doc.filename,
        stored_filename=doc.stored_filename,
        content_type=doc.content_type,
        size_bytes=doc.size_bytes,
        saved_path=doc.saved_path,
        uploaded_at=doc.uploaded_at.isoformat(),
        processing_result=doc.processing_result,
        analysis_result=doc.analysis_result,
    )


@router.get("/documents", response_model=UploadListResponse)
async def list_documents() -> UploadListResponse:
    documents = []
    for item in document_store.list_documents():
        documents.append(
            UploadResponse(
                message="Document stored",
                filename=item.filename,
                stored_filename=item.stored_filename,
                content_type=item.content_type,
                size_bytes=item.size_bytes,
                saved_path=item.saved_path,
                uploaded_at=item.uploaded_at.isoformat(),
                processing_result=item.processing_result,
                analysis_result=item.analysis_result,
            )
        )
    return UploadListResponse(documents=documents)
