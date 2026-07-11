from fastapi import APIRouter

from app.routes.analyze import router as analyze_router
from app.routes.health import router as health_router
from app.routes.multi_agent import router as multi_agent_router
from app.routes.processing import router as processing_router
from app.routes.uploads import router as upload_router
from app.routes.assistant import router as assistant_router

api_router = APIRouter()
api_router.include_router(health_router, prefix="", tags=["health"])
api_router.include_router(upload_router, prefix="", tags=["uploads"])
api_router.include_router(processing_router, prefix="", tags=["processing"])
api_router.include_router(analyze_router, prefix="", tags=["analysis"])
api_router.include_router(multi_agent_router, prefix="", tags=["multi-agent"])
api_router.include_router(assistant_router, prefix="", tags=["assistant"])
