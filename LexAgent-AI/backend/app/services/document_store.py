import json
from datetime import datetime
from pathlib import Path
from threading import Lock
from uuid import uuid4

from app.models.document import DocumentMetadata


class DocumentStore:
    def __init__(self, metadata_path: str = "./uploads/metadata.json") -> None:
        self.metadata_path = Path(metadata_path)
        self.metadata_path.parent.mkdir(parents=True, exist_ok=True)
        self._lock = Lock()
        self._documents: list[DocumentMetadata] = []
        self._load()

    def _load(self) -> None:
        if not self.metadata_path.exists():
            return
        with self.metadata_path.open("r", encoding="utf-8") as handle:
            raw_items = json.load(handle)
        self._documents = [DocumentMetadata(**item) for item in raw_items]

    def _save(self) -> None:
        payload = [document.model_dump() for document in self._documents]
        with self.metadata_path.open("w", encoding="utf-8") as handle:
            json.dump(payload, handle, indent=2, default=str)

    def add_document(self, document: DocumentMetadata) -> DocumentMetadata:
        with self._lock:
            self._documents.insert(0, document)
            self._save()
            return document

    def list_documents(self) -> list[DocumentMetadata]:
        with self._lock:
            return list(self._documents)

    def update_document(self, filename: str, processing_result: dict | None, analysis_result: dict | None) -> DocumentMetadata | None:
        with self._lock:
            for doc in self._documents:
                if doc.filename == filename:
                    if processing_result is not None:
                        doc.processing_result = processing_result
                    if analysis_result is not None:
                        doc.analysis_result = analysis_result
                    self._save()
                    return doc
            return None


def build_document_metadata(filename: str, stored_filename: str, content_type: str, size_bytes: int, saved_path: str) -> DocumentMetadata:
    return DocumentMetadata(
        id=str(uuid4()),
        filename=filename,
        stored_filename=stored_filename,
        content_type=content_type,
        size_bytes=size_bytes,
        saved_path=saved_path,
        uploaded_at=datetime.utcnow(),
    )
