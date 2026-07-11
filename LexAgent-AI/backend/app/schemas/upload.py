from datetime import datetime

from pydantic import BaseModel


class AnalysisResponse(BaseModel):
    summary: str
    document_type: str
    legal_risks: list[str]
    compliance_gaps: list[str]
    recommended_actions: list[str]


class AnalysisRequest(BaseModel):
    text: str


class UploadResponse(BaseModel):
    message: str
    filename: str
    stored_filename: str | None = None
    content_type: str
    size_bytes: int
    saved_path: str
    uploaded_at: datetime | None = None
    processing_result: dict | None = None
    analysis_result: dict | None = None


class UploadListResponse(BaseModel):
    documents: list[UploadResponse]
