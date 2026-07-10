# LexAgent AI Backend

A clean FastAPI backend foundation for LexAgent AI with modular architecture and file upload support.

## Structure

- app/api/v1: versioned API router
- app/agents: future AI agent modules
- app/core: exceptions and logging
- app/models: domain models
- app/routes: endpoint routers
- app/schemas: request/response models
- app/services: business logic and storage
- app/utils: helper utilities
- app/config: environment configuration

## Run locally

1. Create and activate a virtual environment.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

## Endpoints

- GET /
- GET /api/v1/health
- POST /api/v1/upload

## Notes

- OCR, Firebase, and Gemma integration are intentionally not included yet.
- Uploads currently accept PDF and image files only.
