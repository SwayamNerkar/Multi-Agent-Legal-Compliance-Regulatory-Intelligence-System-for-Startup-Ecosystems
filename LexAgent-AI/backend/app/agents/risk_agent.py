from typing import Any

from app.services.gemma_service import analyze_document


class RiskAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a legal risk assessment agent. Return valid JSON with keys: "
            "risks, severity, explanation. Severity should be Low, Medium, or High. "
            "Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return analyze_document(prompt)
