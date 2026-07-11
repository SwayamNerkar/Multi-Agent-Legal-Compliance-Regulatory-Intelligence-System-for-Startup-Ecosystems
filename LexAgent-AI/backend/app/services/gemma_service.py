import json
import logging
import os
import re
from typing import Any
from google import genai

from app.config.settings import get_settings

logger = logging.getLogger(__name__)


class GemmaConfigurationError(RuntimeError):
    """Raised when the Gemma service is not configured correctly."""


def parse_model_output(raw_output: str) -> dict[str, Any]:
    text = raw_output.strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)

    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return {}


from google.genai import types

def _get_client():
    settings = get_settings()

    api_key = settings.google_api_key or os.getenv("GOOGLE_API_KEY")

    if not api_key:
        raise GemmaConfigurationError("GOOGLE_API_KEY is not configured")

    return genai.Client(api_key=api_key)


def generate_content_json(prompt: str) -> dict[str, Any]:
    """Generates JSON content from the Gemini API using the given prompt."""
    try:
        client = _get_client()
    except GemmaConfigurationError as exc:
        logger.error("Gemma configuration error: %s", exc)
        raise

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
            ),
        )
        output_text = response.text
        logger.info("Gemma analysis completed successfully")
        return parse_model_output(output_text)
    except Exception as exc:
        logger.exception("Gemma analysis failed: %s", exc)
        raise RuntimeError(f"Gemma analysis failed: {exc}") from exc


def analyze_document(text: str) -> dict[str, Any]:
    """Fallback document analysis that extracts top-level document structure."""
    if not text or not text.strip():
        raise ValueError("Document text cannot be empty")

    prompt = (
        "You are a legal document analysis assistant. Return valid JSON only. "
        "Structure your answer with keys: summary, document_type, legal_risks, compliance_gaps, recommended_actions. "
        "Keep the summary concise and factual. "
        f"Analyze the following document text:\n\n{text}"
    )

    payload = generate_content_json(prompt)
    
    return {
        "summary": str(payload.get("summary", "No summary available")),
        "document_type": str(payload.get("document_type", "Unknown")),
        "legal_risks": [str(item) for item in payload.get("legal_risks", [])],
        "compliance_gaps": [str(item) for item in payload.get("compliance_gaps", [])],
        "recommended_actions": [str(item) for item in payload.get("recommended_actions", [])],
    }
