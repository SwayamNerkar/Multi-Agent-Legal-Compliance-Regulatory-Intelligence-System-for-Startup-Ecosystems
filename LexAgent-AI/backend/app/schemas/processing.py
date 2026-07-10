from pydantic import BaseModel


class ProcessingResponse(BaseModel):
    extracted_text: str
    page_count: int | None = None
    detected_language: str | None = None
    processing_time: str
    status: str
