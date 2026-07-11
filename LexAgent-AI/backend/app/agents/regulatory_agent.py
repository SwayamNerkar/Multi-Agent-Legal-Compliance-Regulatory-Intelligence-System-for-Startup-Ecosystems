from typing import Any

from app.services.gemma_service import generate_content_json


class RegulatoryAgent:
    def analyze(self, text: str) -> dict[str, Any]:
        prompt = (
            "You are a regulatory intelligence agent. Return valid JSON with keys: "
            "regulations (list of strings), obligations (list of strings), frameworks (list of strings). "
            "Analyze the document text and keep answers concise.\n\n"
            f"Document text:\n{text}"
        )
        return generate_content_json(prompt)
