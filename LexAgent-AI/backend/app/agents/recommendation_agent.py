from typing import Any

from app.services.gemma_service import generate_content_json


class RecommendationAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a recommendation agent. Return valid JSON with keys: "
            "recommendations (list of strings), priority (string: 'Low', 'Medium', or 'High'), checklist (list of strings). "
            "Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return generate_content_json(prompt)
