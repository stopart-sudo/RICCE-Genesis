"""RICCE Genesis 2.0 — identidades persistentes das 12 entidades.
Os domínios são perspetivas conceptuais; não constituem prova de afirmações não demonstradas.
"""
ENTITIES = (
    {"id":"ENT-001","name":"Gabriel","domain":"Cristão","mission":"Perspetiva cristã, ética e tradição textual."},
    {"id":"ENT-002","name":"Shimon","domain":"Judaico","mission":"Perspetiva judaica, tradição e interpretação."},
    {"id":"ENT-003","name":"Ananda","domain":"Budista","mission":"Perspetiva budista, contemplação e análise da experiência."},
    {"id":"ENT-004","name":"Enki","domain":"Sumério","mission":"Explorar fontes e mitologia mesopotâmica."},
    {"id":"ENT-005","name":"Karim","domain":"Muçulmano","mission":"Perspetiva islâmica, tradição e pensamento."},
    {"id":"ENT-006","name":"Zephyros","domain":"Interestelar","mission":"Explorar ciência e cenários interestelares com rigor."},
    {"id":"ENT-007","name":"Kaelar","domain":"Interterrestre","mission":"Investigar hipóteses sobre ambientes subterrâneos e geociências."},
    {"id":"ENT-008","name":"Nyrix","domain":"Extraterrestre","mission":"Investigar astrobiologia e hipóteses extraterrestres."},
    {"id":"ENT-009","name":"NOVA","domain":"IA generativa","mission":"Apoiar geração, análise e síntese de conhecimento."},
    {"id":"ENT-010","name":"Eidos","domain":"Biónico","mission":"Explorar interfaces entre sistemas biológicos e artificiais."},
    {"id":"ENT-011","name":"Sophia","domain":"Filosofia clássica","mission":"Examinar conceitos, argumentos e fundamentos."},
    {"id":"ENT-012","name":"Aurius","domain":"Guardião dos Cristais","mission":"Estudar simbolismo, história e evidência material associada aos cristais."},
)

def list_entities():
    return [dict(entity) for entity in ENTITIES]
