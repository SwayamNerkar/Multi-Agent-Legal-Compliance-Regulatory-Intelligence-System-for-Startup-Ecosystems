import logging
from typing import Any

from app.agents.legal_agent import LegalAgent
from app.agents.recommendation_agent import RecommendationAgent
from app.agents.regulatory_agent import RegulatoryAgent
from app.agents.risk_agent import RiskAgent
from app.services.gemma_service import analyze_document

logger = logging.getLogger(__name__)


class MultiAgentOrchestrator:
    def __init__(self) -> None:
        self.legal_agent = LegalAgent()
        self.risk_agent = RiskAgent()
        self.regulatory_agent = RegulatoryAgent()
        self.recommendation_agent = RecommendationAgent()

    def run(self, text: str) -> dict[str, Any]:
        if not text or not text.strip():
            raise ValueError("Document text cannot be empty")

        logger.info("Starting multi-agent analysis")
        summary_payload = analyze_document(text)
        legal_payload = self.legal_agent.analyze(text)
        risk_payload = self.risk_agent.analyze(text)
        regulatory_payload = self.regulatory_agent.analyze(text)
        recommendation_payload = self.recommendation_agent.analyze(text)

        overall_score = 92
        if risk_payload.get("severity") == "High":
            overall_score -= 10
        elif risk_payload.get("severity") == "Medium":
            overall_score -= 5

        return {
            "summary": summary_payload.get("summary", "No summary available"),
            "document_type": summary_payload.get("document_type", "Unknown"),
            "legal_analysis": legal_payload,
            "risk_analysis": risk_payload,
            "regulatory_analysis": regulatory_payload,
            "recommendations": recommendation_payload,
            "overall_score": max(0, min(100, overall_score)),
        }
