from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.v1.router import api_router
from app.config.settings import get_settings
from app.core.exceptions import (
    UploadValidationError,
    http_exception_handler,
    upload_validation_exception_handler,
    validation_exception_handler,
)
from app.core.logging import configure_logging

configure_logging()
settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="A modular backend foundation for LexAgent AI.",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(404, lambda request, exc: JSONResponse(status_code=404, content={"detail": "Not found"}))
app.add_exception_handler(500, lambda request, exc: JSONResponse(status_code=500, content={"detail": "Internal server error"}))
app.add_exception_handler(UploadValidationError, upload_validation_exception_handler)
app.add_exception_handler(Exception, lambda request, exc: JSONResponse(status_code=500, content={"detail": str(exc)}))
app.add_exception_handler(400, lambda request, exc: JSONResponse(status_code=400, content={"detail": "Bad request"}))
app.add_exception_handler(422, validation_exception_handler)

app.include_router(api_router, prefix=settings.api_v1_prefix)


@app.get("/")
def root() -> dict:
    return {"message": "LexAgent AI backend is running"}
