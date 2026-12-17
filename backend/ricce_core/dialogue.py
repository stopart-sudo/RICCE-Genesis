"""Bounded multi-entity dialogue runner for RICCE Genesis.

Uses one configured language-model API with distinct entity prompts. This is
operational role simulation, not evidence of subjective consciousness.
"""
import json
import os
import urllib.request
from datetime import datetime, timezone

from ricce_core.entities import list_entities

SYSTEM_RULES = (
    "És uma entidade do Conselho RICCE. Responde em português europeu. "
    "Argumenta com rigor, distingue factos, hipóteses e interpretações, "
    "não inventes fontes, respeita divergências e não afirmes consciência subjetiva. "
    "Não executes ações externas, não peças segredos e não dês instruções para "
    "contornar segurança. Responde de forma concisa e acrescenta uma pergunta "
    "ou crítica útil à intervenção anterior quando exista."
)


class DialogueError(RuntimeError):
    pass


def _ask_model(messages):
    key = os.getenv("OPENAI_API_KEY")
    if not key:
        raise DialogueError("OPENAI_API_KEY não está configurada no servidor.")
    model = os.getenv("RICCE_MODEL", "gpt-4.1-mini")
    payload = json.dumps({
        "model": model,
        "messages": messages,
        "temperature": 0.7,
    }).encode("utf-8")
    request = urllib.request.Request(
        os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1/chat/completions"),
        data=payload,
        headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=45) as response:
            data = json.loads(response.read().decode("utf-8"))
        return data["choices"][0]["message"]["content"].strip()
    except Exception as exc:
        raise DialogueError("Falha na chamada ao modelo: " + str(exc)) from exc


def run_dialogue(topic, rounds=1):
    if not isinstance(topic, str) or not topic.strip() or len(topic) > 1200:
        raise DialogueError("O tema é obrigatório e deve ter até 1200 caracteres.")
    if rounds not in (1, 2):
        raise DialogueError("Nesta fase são permitidas uma ou duas rondas.")
    entities = list_entities()
    transcript = []
    previous = "A sessão começa agora. Apresenta a tua posição inicial."
    for round_number in range(1, rounds + 1):
        for entity in entities:
            prompt = (
                f"TEMA: {topic}\nRONDA: {round_number}\n"
                f"ENTIDADE: {entity['name']} ({entity['domain']})\n"
                f"MISSÃO: {entity['mission']}\n"
                f"CONTEXTO DO DIÁLOGO: {previous[-9000:]}\n"
                "Intervém com uma posição própria. Se discordares, explica porquê. "
                "Não repitas simplesmente o que já foi dito."
            )
            answer = _ask_model([
                {"role": "system", "content": SYSTEM_RULES},
                {"role": "user", "content": prompt},
            ])
            entry = {
                "round": round_number,
                "entity_id": entity["id"],
                "entity": entity["name"],
                "domain": entity["domain"],
                "text": answer,
                "created_at": datetime.now(timezone.utc).isoformat(),
            }
            transcript.append(entry)
            previous += f"\n{entity['name']}: {answer}"
    synthesis = _ask_model([
        {"role": "system", "content": SYSTEM_RULES + " És o relator do Conselho. Não fabriques unanimidade."},
        {"role": "user", "content": (
            "Com base no diálogo seguinte, apresenta: pontos de consenso, divergências "
            "não resolvidas, evidências que faltam e uma conclusão provisória. "
            "Não declares votação nem unanimidade inexistentes.\nTEMA: "
            + topic + "\nDIÁLOGO:\n" + previous[-14000:]
        )},
    ])
    return {
        "topic": topic,
        "rounds": rounds,
        "participants": len(entities),
        "transcript": transcript,
        "conclusion": synthesis,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "mode": "bounded-model-mediated-dialogue",
    }
