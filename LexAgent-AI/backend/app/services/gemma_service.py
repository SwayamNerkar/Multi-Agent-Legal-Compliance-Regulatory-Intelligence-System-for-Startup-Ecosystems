import json
import logging
import os
import re
from typing import Any

import google.generativeai as genai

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
        payload = json.loads(text)
    except json.JSONDecodeError:
        fallback = {
            "summary": text[:400] if text else "No summary available",
            "document_type": "Unknown",
            "legal_risks": [],
            "compliance_gaps": [],
            "recommended_actions": [],
        }
        return fallback

    return {
        "summary": str(payload.get("summary", "No summary available")),
        "document_type": str(payload.get("document_type", "Unknown")),
        "legal_risks": [str(item) for item in payload.get("legal_risks", [])],
        "compliance_gaps": [str(item) for item in payload.get("compliance_gaps", [])],
        "recommended_actions": [str(item) for item in payload.get("recommended_actions", [])],
    }


def _get_client() -> Any:
    settings = get_settings()
    api_key = settings.google_api_key or os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise GemmaConfigurationError("GOOGLE_API_KEY is not configured")

    genai.configure(api_key=api_key)

    try:
        available_models = list(genai.list_models())
        
    except Exception as exc:
        logger.warning("Unable to list Gemini models: %s", exc)
        available_models = []

    supported_model_names: list[str] = []

    for model in available_models:
        logger.info(
            "Available: %s | Methods: %s",
            model.name,
            getattr(model, "supported_generation_methods", []),
        )
        model_name = getattr(model, "name", "")
        if not model_name:
            continue

        model_name = model_name.split("/")[-1]
        supported_generation_methods = getattr(model, "supported_generation_methods", []) or []
        logger.info("Discovered model: %s | supported_generation_methods=%s", model_name, supported_generation_methods)

        if "generateContent" in supported_generation_methods:
            supported_model_names.append(model_name)

    if supported_model_names:
        selected_model_name = supported_model_names[0]
        logger.info("Selected model: %s", selected_model_name)
        return genai.GenerativeModel(selected_model_name)

    raise GemmaConfigurationError("No supported Gemini models were found")


def analyze_document(text: str) -> dict[str, Any]:
    if not text or not text.strip():
        raise ValueError("Document text cannot be empty")

    try:
        model = _get_client()
    except GemmaConfigurationError as exc:
        logger.error("Gemma configuration error: %s", exc)
        raise

    prompt = (
        "You are a legal document analysis assistant. Return valid JSON only. "
        "Structure your answer with keys: summary, document_type, legal_risks, compliance_gaps, recommended_actions. "
        "Keep the summary concise and factual. "
        f"Analyze the following document text:\n\n{text}"
    )

    try:
        response = model.generate_content(prompt)
        output_text = getattr(response, "text", "") or ""
        logger.info("Gemma analysis completed successfully")
        return parse_model_output(output_text)
    except Exception as exc:
        logger.exception("Gemma analysis failed: %s", exc)
        raise RuntimeError(f"Gemma analysis failed: {exc}") from exc
