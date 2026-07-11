import logging
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.document_store import DocumentStore
from app.services.gemma_service import generate_content_json

router = APIRouter(tags=["assistant"])
logger = logging.getLogger(__name__)

document_store = DocumentStore()


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str


@router.post("/assistant/chat", response_model=ChatResponse)
async def chat_with_assistant(payload: ChatRequest) -> ChatResponse:
    query = payload.message.strip()
    if not query:
        raise HTTPException(status_code=400, detail="Message query cannot be empty")

    # Build context from all processed documents in store
    context = ""
    documents = document_store.list_documents()
    
    for doc in documents:
        # Check if we have extracted text for the document
        if doc.processing_result and isinstance(doc.processing_result, dict):
            extracted = doc.processing_result.get("extracted_text", "")
            if extracted:
                context += f"--- DOCUMENT START: {doc.filename} ---\n{extracted}\n--- DOCUMENT END ---\n\n"

    # Default prompt if no documents exist yet
    if not context:
        prompt = (
            "You are LexAgent, a helpful legal compliance AI assistant. "
            "The user hasn't uploaded any documents yet. "
            f"Answer the user's question professionally: '{query}'. "
            "Format your answer as a JSON object with a single key 'response' containing your response text."
        )
    else:
        prompt = (
            "You are LexAgent, a helpful legal compliance AI assistant. "
            "You have access to the user's uploaded documents. Use the document context below to answer their question. "
            "If the answer cannot be found in the documents, answer generally based on legal best practices but mention that it is not in the uploaded documents.\n\n"
            f"Uploaded Documents Context:\n{context}\n"
            f"User's Question: '{query}'\n\n"
            "Format your response as a JSON object with a single key 'response' containing your response text (which can include markdown formatting)."
        )

    try:
        result = generate_content_json(prompt)
        ai_response = result.get("response", "I'm sorry, I couldn't formulate a response.")
        return ChatResponse(response=ai_response)
    except Exception as exc:
        logger.exception("AI assistant chat failed: %s", exc)
        raise HTTPException(status_code=502, detail=f"AI Copilot failed to respond: {exc}") from exc
