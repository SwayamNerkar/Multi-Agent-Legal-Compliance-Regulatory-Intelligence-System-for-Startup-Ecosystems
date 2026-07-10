from fastapi import HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse


class UploadValidationError(Exception):
    """Raised when uploaded files fail validation."""


async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
    return JSONResponse(status_code=exc.status_code, content={"detail": exc.detail})


async def validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(status_code=422, content={"detail": exc.errors()})


async def upload_validation_exception_handler(request: Request, exc: UploadValidationError) -> JSONResponse:
    return JSONResponse(status_code=400, content={"detail": str(exc)})
