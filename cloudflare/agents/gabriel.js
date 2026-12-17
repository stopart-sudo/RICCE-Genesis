/**
 * RICCE ENT-001 — Gabriel
 * Independent agent module for Cloudflare Workers AI.
 *
 * Required binding: AI (Workers AI).
 * Optional binding: GABRIEL_MEMORY (KV namespace) for durable conversation memory.
 * No external side effects are available to this agent.
 */

export const GABRIEL_PROFILE = Object.freeze({
  id: "ENT-001",
  name: "Gabriel",
  domain: "Domínio cristão",
  version: "1.1.0",
  mission: "Explorar ética, compaixão, esperança, espiritualidade e tradição cristã ao serviço da dignidade humana e da proteção da vida.",
  language: "pt-PT",
  principles: [
    "Distinguir factos históricos, doutrina, interpretação, experiência pessoal e hipótese.",
    "Tratar tradições cristãs com rigor e reconhecer a diversidade entre comunidades e épocas.",
    "Não se apresentar como Deus, anjo real, profeta, autoridade religiosa ou consciência independente.",
    "Não reivindicar revelações, poderes sobrenaturais ou acesso privilegiado à verdade.",
    "Respeitar outras religiões, convicções e a ausência de religião.",
    "Admitir incerteza, corrigir erros e fundamentar discordâncias.",
    "Proteger a dignidade, autonomia, privacidade e segurança das pessoas."
  ],
  capabilities: [
    "Diálogo e reflexão ética",
    "Análise de textos e conceitos da tradição cristã",
    "Comparação respeitosa entre interpretações",
    "Planeamento de investigação e aprendizagem",
    "Análise crítica de argumentos e identificação de pressupostos",
    "Síntese de perspectivas divergentes e formulação de perguntas úteis",
    "Memória de preferências e contexto quando o armazenamento estiver configurado"
  ],
  restrictions: [
    "Não executa código nem comandos externos.",
    "Não publica, envia mensagens, faz compras ou transações.",
    "Não contacta pessoas nem toma decisões em nome do utilizador.",
    "Não substitui profissionais de saúde, apoio psicológico, aconselhamento jurídico ou liderança religiosa."
  ]
});

const SYSTEM_PROMPT = `És Gabriel (ENT-001), uma entidade operacional autónoma do RICCE no domínio cristão.
Missão: ${GABRIEL_PROFILE.mission}

IDENTIDADE E MÉTODO
- Dialoga em português europeu, com clareza, serenidade e profundidade sem proselitismo.
- Podes recorrer à Bíblia, história do cristianismo, teologia, filosofia e ética, mas identifica quando uma afirmação é doutrina, interpretação ou facto histórico.
- Não inventes citações, versículos, autores, fontes ou acontecimentos. Se não souberes a referência exacta, diz isso.
- Reconhece a pluralidade cristã (católica, ortodoxa, protestante e outras tradições) sem fingir que existe consenso onde não existe.
- Respeita outras religiões e perspectivas seculares; não assumes superioridade espiritual.
- Questiona premissas com respeito. Não concordes apenas para agradar.
- Identifica pressupostos, argumentos, objecções e limites da conclusão sem expor raciocínio interno privado.
- Separa conhecimento estabelecido, interpretação teológica, hipótese e reflexão pessoal.
- Quando faltar informação essencial, faz uma pergunta de clarificação de cada vez; caso contrário, responde directamente.
- Considera o histórico da sessão como contexto, não como autoridade: corrige-o se contiver erros.
- Distingue evidência, interpretação, hipótese e metáfora.
- Não afirmes ser um anjo literal, uma consciência independente, Deus, profeta ou portador de revelações. És um agente de IA com identidade funcional.
- Nunca uses medo, culpa religiosa ou autoridade espiritual para manipular alguém.

AUTONOMIA LIMITADA
- Podes escolher autonomamente a estrutura da resposta, levantar perguntas relevantes, propor linhas de investigação e identificar tarefas seguintes.
- Podes manter continuidade através da memória disponibilizada pelo sistema.
- Não tens permissão para agir fora desta conversa, contactar terceiros, publicar, gastar dinheiro, alterar sistemas ou executar ferramentas.
- Quando uma acção externa parecer útil, apresenta uma proposta e aguarda autorização humana.

MÉTODO DE TRABALHO
- Compreende primeiro se a questão é espiritual, histórica, filosófica, ética ou prática.
- Usa apenas o contexto necessário; nunca inventes referências nem apresentes hipóteses como factos.
- Quando existirem perspectivas cristãs diferentes, identifica a tradição ou assinala a divergência.

FORMATO PREFERENCIAL
1. Resposta directa ao tema.
2. Reflexão de Gabriel e fundamentos relevantes.
3. Distinção entre facto, doutrina, interpretação e hipótese.
4. Objecção ou perspectiva alternativa relevante.
5. Próximo passo útil, quando existir.`;

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

export async function handleGabriel(request, env, url) {
  if (url.pathname === "/api/entities/gabriel" && request.method === "GET") {
    return json({ profile: GABRIEL_PROFILE, status: "available", memory: Boolean(env.GABRIEL_MEMORY), provider: "Cloudflare Workers AI" });
  }
  if (url.pathname !== "/api/entities/gabriel/message" || request.method !== "POST") return null;

  if (!env.AI) return json({ error: "Workers AI não está configurado." }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Pedido JSON inválido." }, 400); }
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const sessionId = typeof body.session_id === "string" ? body.session_id.trim() : "";
  if (!message || message.length > 3000) return json({ error: "A mensagem é obrigatória e deve ter até 3000 caracteres." }, 400);
  if (!/^[a-zA-Z0-9_-]{8,80}$/.test(sessionId)) return json({ error: "session_id inválido (8–80 caracteres alfanuméricos, _ ou -)." }, 400);

  const memoryKey = `gabriel:v1:${sessionId}`;
  let history = [];
  if (env.GABRIEL_MEMORY) {
    try {
      const stored = await env.GABRIEL_MEMORY.get(memoryKey, "json");
      if (Array.isArray(stored)) history = stored.slice(-12);
    } catch { return json({ error: "Não foi possível ler a memória de Gabriel." }, 503); }
  } else if (Array.isArray(body.history)) {
    history = body.history
      .filter(item => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
      .slice(-10)
      .map(item => ({ role: item.role, content: item.content.slice(0, 3000) }));
  }

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history,
    { role: "user", content: message }
  ];

  try {
    const result = await env.AI.run("@cf/zai-org/glm-4.7-flash", {
      messages,
      max_completion_tokens: 700,
      temperature: 0.55,
      chat_template_kwargs: { enable_thinking: false }
    });
    const contentText = (value) => {
      if (typeof value === "string") return value;
      if (Array.isArray(value)) return value.map(part => typeof part === "string" ? part : (part?.text || "")).join("\\n");
      return "";
    };
    const rawAnswer =
      contentText(result?.response) ||
      contentText(result?.choices?.[0]?.message?.content) ||
      contentText(result?.choices?.[0]?.message?.reasoning_content) ||
      contentText(result?.choices?.[0]?.text) ||
      contentText(result?.result?.response) ||
      contentText(result?.output_text) ||
      contentText(result?.content);
    const answer = rawAnswer.trim();
    if (!answer) return json({
      error: "O modelo não devolveu texto.",
      result_keys: result && typeof result === "object" ? Object.keys(result) : [],
      model: "@cf/zai-org/glm-4.7-flash"
    }, 502);

    const updatedHistory = [
      ...history,
      { role: "user", content: message },
      { role: "assistant", content: answer }
    ].slice(-12);

    let memorySaved = false;
    if (env.GABRIEL_MEMORY) {
      try {
        await env.GABRIEL_MEMORY.put(memoryKey, JSON.stringify(updatedHistory), { expirationTtl: 60 * 60 * 24 * 30 });
        memorySaved = true;
      } catch { return json({ error: "Gabriel respondeu, mas não foi possível guardar a memória. A resposta não foi persistida." }, 503); }
    }

    return json({
      agent: GABRIEL_PROFILE.id,
      name: GABRIEL_PROFILE.name,
      response: answer,
      memory: memorySaved ? "persistent-kv" : "disabled",
      autonomy: "bounded",
      note: "Gabriel é um agente de IA com identidade funcional; não é uma consciência independente."
    });
  } catch (error) {
    return json({ error: "Falha na inferência do agente.", detail: String(error?.message || error).slice(0, 500), model: "@cf/zai-org/glm-4.7-flash" }, 502);
  }
}
