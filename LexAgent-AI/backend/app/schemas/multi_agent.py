from pydantic import BaseModel


class MultiAgentAnalysisResponse(BaseModel):
    summary: str
    document_type: str
    legal_analysis: dict
    risk_analysis: dict
    regulatory_analysis: dict
    recommendations: dict
    overall_score: int
