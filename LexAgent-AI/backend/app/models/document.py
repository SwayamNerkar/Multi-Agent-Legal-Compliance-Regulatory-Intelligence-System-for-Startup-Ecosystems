from datetime import datetime
from pydantic import BaseModel


class DocumentMetadata(BaseModel):
    id: str
    filename: str
    stored_filename: str
    content_type: str
    size_bytes: int
    saved_path: str
    uploaded_at: datetime
    processing_result: dict | None = None
    analysis_result: dict | None = None
