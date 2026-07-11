from typing import Any

from app.services.gemma_service import generate_content_json


class RiskAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a legal risk assessment agent. Return valid JSON with keys: "
            "risks (list of strings), severity (string: 'Low', 'Medium', or 'High'), explanation (string). "
            "Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return generate_content_json(prompt)
