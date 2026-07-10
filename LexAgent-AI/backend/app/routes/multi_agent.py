import logging

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.agents.orchestrator import MultiAgentOrchestrator
from app.schemas.multi_agent import MultiAgentAnalysisResponse

router = APIRouter(tags=["multi-agent"])
logger = logging.getLogger(__name__)


class MultiAgentRequest(BaseModel):
    text: str


@router.post("/multi-agent/analyze", response_model=MultiAgentAnalysisResponse, summary="Run the full multi-agent analysis pipeline", description="Run the legal, risk, regulatory, and recommendation agents")
def analyze_with_multi_agents(payload: MultiAgentRequest) -> MultiAgentAnalysisResponse:
    try:
        orchestrator = MultiAgentOrchestrator()
        result = orchestrator.run(payload.text)
        return MultiAgentAnalysisResponse(**result)
    except ValueError as exc:
        logger.warning("Invalid input for multi-agent analysis: %s", exc)
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        logger.exception("Multi-agent analysis failed: %s", exc)
        raise HTTPException(status_code=502, detail=str(exc)) from exc
