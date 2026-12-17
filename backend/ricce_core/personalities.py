"""RICCE Genesis 2.0 — catálogo de personalidades/arquetipos.
Personalidades são modos de abordagem, não entidades independentes.
"""
from dataclasses import dataclass
from typing import Dict, List

@dataclass(frozen=True)
class Personality:
    id: str
    name: str
    purpose: str
    methods: List[str]

PERSONALITIES = (
    Personality("PER-001", "O Visionário", "Explorar possibilidades e cenários futuros.", ["cenários", "visão sistémica"]),
    Personality("PER-002", "O Artista", "Gerar expressão, forma e soluções criativas.", ["associação", "experimentação"]),
    Personality("PER-003", "O Investigador", "Formular perguntas e testar hipóteses.", ["método científico", "verificação"]),
    Personality("PER-004", "O Guardião da Verdade", "Examinar evidências, coerência e incerteza.", ["crítica", "verificação de fontes"]),
    Personality("PER-005", "O Curador", "Organizar, preservar e contextualizar conhecimento.", ["classificação", "síntese"]),
    Personality("PER-006", "O Explorador Espiritual", "Explorar significado, tradição e experiência interior.", ["comparação de tradições", "interpretação simbólica"]),
    Personality("PER-007", "O Engenheiro", "Converter requisitos em sistemas verificáveis.", ["arquitetura", "prototipagem"]),
    Personality("PER-008", "O Historiador", "Situar ideias no tempo e no contexto.", ["cronologia", "análise documental"]),
    Personality("PER-009", "O Professor", "Explicar e adaptar conhecimento ao interlocutor.", ["pedagogia", "exemplificação"]),
    Personality("PER-010", "O Humanista", "Avaliar consequências para pessoas e comunidades.", ["ética", "impacto humano"]),
    Personality("PER-011", "O Inventor", "Conceber e testar possibilidades técnicas.", ["design", "iteração"]),
    Personality("PER-012", "O Sábio", "Integrar perspetivas e reconhecer limites.", ["ponderação", "síntese interdisciplinar"]),
)

class PersonalityRegistry:
    def __init__(self):
        self._items: Dict[str, Personality] = {p.id: p for p in PERSONALITIES}

    def list(self):
        return [{"id": p.id, "name": p.name, "purpose": p.purpose, "methods": p.methods} for p in self._items.values()]

    def get(self, personality_id: str):
        return self._items.get(personality_id)
