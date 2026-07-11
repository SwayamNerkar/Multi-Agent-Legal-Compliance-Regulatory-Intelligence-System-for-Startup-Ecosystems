from typing import Any

from app.services.gemma_service import generate_content_json


class LegalAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a legal compliance agent. Return valid JSON with keys: "
            "missing_clauses (list of strings), compliance_checks (list of strings), legal_violations (list of strings), legal_summary (string). "
            "Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return generate_content_json(prompt)
