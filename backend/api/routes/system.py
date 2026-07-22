from fastapi import APIRouter
from ricce_core.core import core

router = APIRouter()

@router.get("/system/status")
def system_status():
    return core.status()