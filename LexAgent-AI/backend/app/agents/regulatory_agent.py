from typing import Any

from app.services.gemma_service import analyze_document


class RegulatoryAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a regulatory intelligence agent. Return valid JSON with keys: "
            "regulations, obligations, frameworks. Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return analyze_document(prompt)
