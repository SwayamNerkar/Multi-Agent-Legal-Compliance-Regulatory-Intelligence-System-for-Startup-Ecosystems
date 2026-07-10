from typing import Any

from app.services.gemma_service import analyze_document


class LegalAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a legal compliance agent. Return valid JSON with keys: "
            "missing_clauses, compliance_checks, legal_violations, legal_summary. "
            "Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return analyze_document(prompt)
