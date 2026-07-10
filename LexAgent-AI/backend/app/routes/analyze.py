import logging

from fastapi import APIRouter, HTTPException

from app.schemas.upload import AnalysisRequest, AnalysisResponse
from app.services.gemma_service import GemmaConfigurationError, analyze_document

router = APIRouter(tags=["analysis"])
logger = logging.getLogger(__name__)


@router.post("/analyze", response_model=AnalysisResponse, summary="Analyze a document with Gemma", description="Analyze uploaded document text with the Google Gemma model")
def analyze_text(payload: AnalysisRequest) -> AnalysisResponse:
    try:
        result = analyze_document(payload.text)
        return AnalysisResponse(**result)
    except ValueError as exc:
        logger.warning("Invalid analysis input: %s", exc)
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except GemmaConfigurationError as exc:
        logger.error("Gemma configuration issue: %s", exc)
        raise HTTPException(status_code=500, detail="Gemma is not configured correctly") from exc
    except RuntimeError as exc:
        logger.exception("Gemma request failed: %s", exc)
        raise HTTPException(status_code=502, detail=str(exc)) from exc
