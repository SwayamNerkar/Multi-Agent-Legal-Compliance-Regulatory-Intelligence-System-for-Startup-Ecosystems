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


import time
from google.genai.errors import ClientError

def generate_content_json(prompt: str) -> dict[str, Any]:
    """Generates JSON content from the Gemini API using the given prompt with auto-retries and model fallback."""
    try:
        client = _get_client()
    except GemmaConfigurationError as exc:
        logger.error("Gemma configuration error: %s", exc)
        raise

    # Active models to try (avoiding deprecated ones)
    models_to_try = [
        "gemini-3.5-flash",
        "gemini-2.0-flash",
        "gemini-3.1-flash-lite",
        "gemini-2.0-flash-lite"
    ]

    for model_name in models_to_try:
        max_retries = 3
        for attempt in range(max_retries):
            try:
                logger.info("Attempting analysis with model: %s", model_name)
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        response_mime_type="application/json",
                    ),
                )
                output_text = response.text
                logger.info("Gemma analysis completed successfully with %s", model_name)
                return parse_model_output(output_text)
            except ClientError as exc:
                exc_str = str(exc)
                logger.warning("ClientError on model %s: %s", model_name, exc_str)
                # If it's a rate limit or resource exhaustion, we retry
                if ("429" in exc_str or "RESOURCE_EXHAUSTED" in exc_str) and attempt < max_retries - 1:
                    wait_time = 2 + attempt * 2
                    logger.warning("Gemini Rate limit (429) hit for %s. Retrying in %d seconds...", model_name, wait_time)
                    time.sleep(wait_time)
                    continue
                else:
                    # If it's a 404, 403 or we ran out of retries, fall back to the next model
                    logger.warning("Model %s failed. Falling back to the next model...", model_name)
                    break
            except Exception as exc:
                logger.warning("Unexpected error on model %s: %s. Falling back...", model_name, exc)
                break

    raise RuntimeError("Gemma analysis failed: All fallback models failed to respond.")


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
