from typing import Any

from app.services.gemma_service import analyze_document


class RecommendationAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a recommendation agent. Return valid JSON with keys: "
            "recommendations, priority, checklist. Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return analyze_document(prompt)
