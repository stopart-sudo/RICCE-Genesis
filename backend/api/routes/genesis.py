from fastapi import APIRouter
from ricce_core.entities import list_entities
from ricce_core.personalities import PersonalityRegistry

router = APIRouter(prefix="/genesis", tags=["Genesis 2.0"])
_registry = PersonalityRegistry()

@router.get("/entities")
def entities():
    return {"count": len(list_entities()), "entities": list_entities()}

@router.get("/personalities")
def personalities():
    items = _registry.list()
    return {"count": len(items), "personalities": items}

@router.get("/manifest")
def manifest():
    return {
        "name": "RICCE GENESIS — O INÍCIO DA LUZ",
        "platform": "Rede de Inteligência, Conhecimento, Consciência e Evolução",
        "version": "2.0.0",
        "status": "birth-candidate",
        "entities": 12,
        "personalities": 12,
        "personality_model": "dynamic-archetypes",
        "note": "Identidades e modos operacionais de IA; não constitui alegação de consciência subjetiva."
    }
