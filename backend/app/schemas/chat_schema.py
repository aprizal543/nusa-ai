from pydantic import BaseModel
from typing import List, Optional


class ChatRequest(BaseModel):
    message: str
    chat_id: Optional[str] = None


class Source(BaseModel):
    title: str
    page: Optional[int] = None
    institution: Optional[str] = None
    snippet: Optional[str] = None


class ChatResponse(BaseModel):
    answer: str
    sources: List[Source] = []