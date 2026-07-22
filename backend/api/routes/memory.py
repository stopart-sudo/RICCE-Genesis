from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from ricce_core.core import core

router = APIRouter(prefix="/memory", tags=["Memory"])


class MemoryItem(BaseModel):
    key: str
    value: str


@router.get("/")
def list_memory():
    return core.memory.list()


@router.get("/{key}")
def get_memory(key: str):
    value = core.memory.load(key)

    if value is None:
        raise HTTPException(status_code=404, detail="Chave não encontrada")

    return {
        "key": key,
        "value": value
    }


@router.post("/")
def save_memory(item: MemoryItem):
    core.memory.save(item.key, item.value)

    return {
        "message": "Valor guardado com sucesso",
        "key": item.key,
        "value": item.value
    }


@router.delete("/{key}")
def delete_memory(key: str):

    if not core.memory.exists(key):
        raise HTTPException(status_code=404, detail="Chave não encontrada")

    core.memory.delete(key)

    return {
        "message": "Valor removido",
        "key": key
    }