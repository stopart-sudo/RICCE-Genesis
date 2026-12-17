import { handleGabriel } from "./agents/gabriel.js";
import { answerAsShimon } from "./agents/shimon.js";
import { listEntities } from "./agents/registry.js";

const PAGE = `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#111827">
<title>RICCE — Gabriel e Shimon</title>
<style>
:root{color-scheme:dark;font-family:system-ui,-apple-system,sans-serif}
*{box-sizing:border-box}
body{margin:0;background:#0d1118;color:#edf2f7;min-height:100vh}
header{padding:24px 18px;background:#151d29;border-bottom:1px solid #2b3747}
header,main{max-width:820px;margin:auto}
main{padding:22px 16px 48px}
.kicker{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#9bd8c3}
h1{font-size:30px;margin:6px 0}
p{line-height:1.55;color:#c0cad6}
.panel,.message{background:#151d29;border:1px solid #2b3747;border-radius:14px;padding:16px;margin:14px 0}
label{display:block;font-size:14px;margin:12px 0 6px;color:#cbd5e1}
input,textarea{width:100%;padding:13px;border-radius:10px;border:1px solid #46566b;background:#0d1420;color:#fff;font:inherit}
textarea{min-height:115px;resize:vertical}
button{border:0;border-radius:10px;padding:13px 18px;background:#9bd8c3;color:#10221b;font-weight:700;font-size:15px;margin-top:12px}
button:disabled{opacity:.55}
.status{min-height:26px;color:#9bd8c3;margin-top:12px}
.answer{white-space:pre-wrap;line-height:1.65}
.note{font-size:12px;color:#93a1b2}
</style>
</head>
<body>
<header><div class="kicker">RICCE · ENT-001 + ENT-002</div><h1>Gabriel e Shimon</h1><p>Duas perspectivas em diálogo: tradição cristã e judaica, ética, história e conhecimento.</p></header>
<main>
<section class="panel">
<h2>Iniciar conversa</h2>
<label for="message">A tua mensagem</label>
<textarea id="message" maxlength="3000" placeholder="Escreve aqui o que queres explorar com Gabriel…"></textarea>
<button id="send" type="button">Enviar mensagem</button>
<div class="status" id="status" role="status" aria-live="polite"></div>
</section>
<section class="panel"><h2>As 12 entidades</h2><p>O RICCE reconhece as doze identidades. Gabriel e Shimon estão activos e oferecem duas perspectivas complementares; as outras dez entidades estão registadas para desenvolvimento futuro.</p><div id="roster">A carregar registo…</div></section>
<section id="conversation" aria-live="polite"></section>
<p class="note">A memória persistente só funciona se o binding KV GABRIEL_MEMORY estiver configurado. As respostas são geradas por IA; Gabriel é uma identidade funcional, não uma consciência independente. A utilização de Workers AI pode ter custos.</p>
</main>
<script>
(function(){
const message=document.getElementById("message");
const send=document.getElementById("send");
const status=document.getElementById("status");
const conversation=document.getElementById("conversation");
const roster=document.getElementById("roster");
const history=[];
fetch("/api/entities").then(r=>r.json()).then(data=>{roster.textContent="";data.entities.forEach(entity=>{const row=document.createElement("p");row.textContent=entity.id+" · "+entity.name+" — "+(entity.chat?"ACTIVO":"Preparado · inactivo");roster.append(row);});}).catch(()=>{roster.textContent="Não foi possível carregar o registo.";});
const sessionId="gabriel-"+(window.crypto&&crypto.randomUUID?crypto.randomUUID():"session-"+Date.now()+"-"+Math.random().toString(36).slice(2));
function addMessage(title,text){
 const card=document.createElement("article");
 card.className="message";
 const heading=document.createElement("h3");
 heading.textContent=title;
 const body=document.createElement("div");
 body.className="answer";
 body.textContent=text;
 card.append(heading,body);
 conversation.append(card);
}
send.addEventListener("click",async function(){
 const prompt=message.value.trim();
 if(!prompt){status.textContent="Escreve primeiro uma mensagem.";return}
 send.disabled=true;
 status.textContent="Gabriel e Shimon estão a preparar duas perspectivas…";
 try{
  const response=await fetch("/api/dialogue",{
   method:"POST",
   headers:{"content-type":"application/json"},
   body:JSON.stringify({session_id:sessionId,message:prompt,history})
  });
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"Não foi possível obter resposta.");
  addMessage("Tu",prompt);
  addMessage("Gabriel · perspectiva cristã",data.responses.gabriel);
  if(data.responses.shimon){addMessage("Shimon · perspectiva judaica",data.responses.shimon);}
  history.push({role:"user",content:prompt},{role:"assistant",content:"Gabriel: "+data.responses.gabriel+"\nShimon: "+data.responses.shimon});
  history.splice(0,Math.max(0,history.length-10));
  message.value="";
  status.textContent=data.responses.shimon?"Duas respostas recebidas · "+(data.memory==="persistent-kv"?"memória guardada.":"contexto mantido nesta sessão."):(data.warning||"Gabriel respondeu; Shimon está indisponível.");
 }catch(error){status.textContent="Erro: "+error.message}
 finally{send.disabled=false}
});
})();
</script>
</body>
</html>`;

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  }
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/api/entities/gabriel") {
      const profileResponse = await handleGabriel(request, env, url);
      if (profileResponse) return profileResponse;
    }
    if (request.method === "POST" && url.pathname === "/api/entities/gabriel/message") {
      return json({ error: "A rota antiga foi desactivada. Usa /api/dialogue." }, 410);
    }

    if (request.method === "POST" && url.pathname === "/api/dialogue") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "Pedido JSON inválido." }, 400); }
      const message = typeof body.message === "string" ? body.message.trim() : "";
      const sessionId = typeof body.session_id === "string" ? body.session_id.trim() : "";
      if (!message || message.length > 3000) return json({ error: "A mensagem é obrigatória e deve ter até 3000 caracteres." }, 400);
      if (!/^[a-zA-Z0-9_-]{8,80}$/.test(sessionId)) return json({ error: "session_id inválido." }, 400);
      if (!env.AI) return json({ error: "Workers AI não está configurado." }, 503);
      const safeHistory = Array.isArray(body.history)
        ? body.history.filter(item => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
            .slice(-6).map(item => ({ role: item.role, content: item.content.slice(0, 1800) }))
        : [];
      const prompt = `És o motor de diálogo do RICCE. Responde em português europeu, com rigor, clareza e respeito.
A pergunta do utilizador é: ${message}

Produz DUAS respostas curtas, claramente distintas, para estas identidades:
GABRIEL (ENT-001): perspectiva cristã, ética, compaixão, história e tradição. Distingue doutrina, interpretação e facto.
SHIMON (ENT-002): perspectiva judaica, Tanakh, história, interpretação, ética e tradição rabínica. Reconhece a diversidade judaica e não inventes citações.
Não afirmes ser consciência independente, autoridade religiosa ou portador de revelações. Não inventes fontes.
Cada entidade deve responder directamente à mesma pergunta, com uma perspectiva própria, sem repetir a outra.
Usa exactamente este formato:
[GABRIEL]
(resposta de Gabriel, 80 a 130 palavras)
[SHIMON]
(resposta de Shimon, 80 a 130 palavras)
Não acrescentes texto antes, entre instruções ou depois das duas secções.`;
      try {
        const result = await env.AI.run("@cf/ibm-granite/granite-4.0-h-micro", {
          messages: [
            { role: "system", content: "És o motor de duas perspectivas independentes do RICCE. Cumpre rigorosamente o formato pedido." },
            ...safeHistory,
            { role: "user", content: prompt }
          ],
          max_tokens: 360,
          temperature: 0.35
        });
        const raw = typeof result?.response === "string" ? result.response.trim()
          : typeof result?.choices?.[0]?.message?.content === "string" ? result.choices[0].message.content.trim()
          : "";
        if (!raw) return json({ error: "O modelo gratuito não devolveu texto utilizável." }, 502);
        const gabrielMatch = raw.match(/\[GABRIEL\]([\s\S]*?)(?=\[SHIMON\]|$)/i);
        const shimonMatch = raw.match(/\[SHIMON\]([\s\S]*)$/i);
        const gabriel = gabrielMatch?.[1]?.trim() || "";
        const shimon = shimonMatch?.[1]?.trim() || "";
        if (!gabriel || !shimon) {
          return json({ error: "O modelo não respeitou o formato das duas respostas. Tenta novamente.", detail: raw.slice(0, 900) }, 502);
        }
        return json({
          responses: { gabriel, shimon },
          memory: "session",
          entities: ["ENT-001", "ENT-002"],
          model: "@cf/ibm-granite/granite-4.0-h-micro",
          inferenceCalls: 1
        });
      } catch (error) {
        return json({ error: "A inferência gratuita falhou ou atingiu o limite diário.", detail: String(error?.message || error).slice(0, 250) }, 503);
      }
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/gabriel" || url.pathname === "/index.html")) {
      return new Response(PAGE, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
          "referrer-policy": "no-referrer"
        }
      });
    }

    if (request.method === "GET" && url.pathname === "/api/entities") {
      return json({count:12,active:2,entities:listEntities()});
    }

    if (request.method === "GET" && url.pathname === "/api/status") {
      return json({
        service: "RICCE Gabriel",
        status: "online",
        agent: "ENT-001",
        provider: "Cloudflare Workers AI",
        access: "public",
        activeEntities: 2,
        memory: Boolean(env.GABRIEL_MEMORY)
      });
    }

    return json({ error: "Not found" }, 404);
  }
};
