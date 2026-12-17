from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from ricce_core.dialogue import DialogueError, run_dialogue

router = APIRouter(prefix="/dialogue", tags=["Autonomous Dialogue"])


class DialogueRequest(BaseModel):
    topic: str = Field(min_length=1, max_length=1200)
    rounds: int = Field(default=1, ge=1, le=2)


@router.post("/run")
def start_dialogue(item: DialogueRequest):
    try:
        return run_dialogue(item.topic, item.rounds)
    except DialogueError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
