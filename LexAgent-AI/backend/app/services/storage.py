import shutil
from pathlib import Path
from typing import List
from uuid import uuid4

from app.config.settings import get_settings
from app.core.exceptions import UploadValidationError


class StorageService:
    def __init__(self) -> None:
        self.settings = get_settings()
        self.upload_dir = Path(self.settings.upload_dir)
        self.upload_dir.mkdir(parents=True, exist_ok=True)

    def validate_files(self, files: List[object]) -> None:
        allowed_types = {"application/pdf", "image/png", "image/jpeg", "image/jpg"}
        for file in files:
            if not getattr(file, "filename", None):
                raise UploadValidationError("Each upload must include a filename")
            if file.content_type not in allowed_types:
                raise UploadValidationError(
                    f"Unsupported file type: {file.content_type}. Allowed: PDF and image files."
                )

    def save_upload(self, file_obj: object) -> dict:
        original_name = Path(file_obj.filename).name
        suffix = Path(original_name).suffix or ""
        unique_name = f"{uuid4().hex}{suffix}"
        destination = self.upload_dir / unique_name
        with destination.open("wb") as buffer:
            shutil.copyfileobj(file_obj.file, buffer)
        return {
            "filename": original_name,
            "stored_filename": unique_name,
            "content_type": file_obj.content_type,
            "size_bytes": destination.stat().st_size,
            "saved_path": str(destination),
        }
