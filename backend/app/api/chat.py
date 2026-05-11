from fastapi import APIRouter, HTTPException

from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.rag_service import RAGService

router = APIRouter(prefix="/api", tags=["Chat"])

rag_service = RAGService()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    user_message = request.message.strip()

    if not user_message:
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    result = rag_service.generate_answer(
        question=user_message,
        top_k=2,
    )

    return ChatResponse(
        answer=result["answer"],
        sources=result["sources"],
    )