import { getCollaborationPlan, getCollaboratorDirectory } from "./agents/collaboration-engine.js";
import { listResources, evaluateResource, BIONIC_ROADMAP } from "./agents/resource-engine.js";
import { handleGabriel } from "./agents/gabriel.js";
import { answerAsShimon } from "./agents/shimon.js";
import { listEntities } from "./agents/registry.js";
import { ENTITY_PROFILES, listEntityProfiles } from "./agents/profiles.js";
import { getColoringStoryPlan, createColoringStoryPrompt } from "./agents/story-forge.js";
import { listPersonalities } from "./agents/personalities.js";
import { buildCouncilPrompt } from "./agents/council-engine.js";
import { generateImage, IMAGE_MODELS } from "./agents/image-engine.js";

const PAGE = `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#111827">
<title>RICCE — Rede de 12 Entidades</title>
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
<header><div class="kicker">RICCE · 12 ENTIDADES</div><h1>Rede de Inteligência, Conhecimento, Consciência e Evolução</h1><p>Doze identidades operacionais, doze perspectivas distintas e um motor partilhado para reduzir custos.</p></header>
<main>
<section class="panel">
<h2>Iniciar conversa</h2>
<label for="message">A tua mensagem</label>
<textarea id="message" maxlength="3000" placeholder="Escreve aqui o que queres explorar com Gabriel…"></textarea>
<button id="send" type="button">Enviar mensagem</button>
<div class="status" id="status" role="status" aria-live="polite"></div>
</section>
<section class="panel"><h2>As 12 entidades</h2><p>O RICCE reconhece as doze identidades. As doze entidades estão activas no diálogo partilhado; cada uma mantém domínio, missão e regras próprias.</p><div id="roster">A carregar registo…</div></section>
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
 status.textContent="As 12 entidades estão a preparar as suas perspectivas…";
 try{
  const response=await fetch("/api/dialogue",{
   method:"POST",
   headers:{"content-type":"application/json"},
   body:JSON.stringify({session_id:sessionId,message:prompt,history})
  });
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"Não foi possível obter resposta.");
  addMessage("Tu",prompt);
  data.responses.forEach(entity=>addMessage(entity.name+" · "+entity.id,entity.response));
  history.push({role:"user",content:prompt},{role:"assistant",content:data.responses.map(entity=>entity.name+": "+entity.response).join("\\n")});
  history.splice(0,Math.max(0,history.length-10));
  message.value="";
  status.textContent=data.responses.length===12?"Doze perspectivas recebidas · "+(data.memory==="persistent-kv"?"memória guardada.":"contexto mantido nesta sessão."):(data.warning||"Gabriel respondeu; Shimon está indisponível.");
 }catch(error){status.textContent="Erro: "+error.message}
 finally{send.disabled=false}
});
})();
</script>
</body>
</html>`;

const MANDALA_PAGE = `<!doctype html>
<html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RICCE · Atelier de Mandalas</title>
<style>body{margin:0;background:#101722;color:#edf2f7;font:16px system-ui}main{max-width:760px;margin:auto;padding:22px}section{background:#1b2735;padding:18px;border-radius:14px;margin:14px 0}label{display:block;margin:10px 0}select,button{padding:12px;border-radius:9px;font:inherit}button{background:#9bd8c3;border:0;margin:8px 8px 8px 0;font-weight:700}.paper{background:white;border-radius:12px;padding:8px}.paper svg{width:100%;height:auto;display:block}small{color:#aab8c7}</style></head>
<body><main><h1>RICCE · Atelier de Mandalas</h1><p>Criação geométrica local, sem chave de API e sem custos de geração por IA.</p>
<section><label>Entidade <select id="who"><option>Gabriel</option><option>Shimon</option><option>Ananda</option><option>Enki</option><option>Karim</option><option>Zephyros</option><option>Kaelar</option><option>Nyrix</option><option>NOVA</option><option>Eidos</option><option>Sophia</option><option>Aurius</option></select></label>
<label>Sectores <select id="sectors"><option>8</option><option>12</option><option>16</option><option>20</option></select></label><label>Detalhe <select id="detail"><option>3</option><option selected>5</option><option>7</option></select></label>
<button id="make">Criar mandala</button><button id="save">Descarregar SVG</button><p id="status">Pronto para criar.</p></section>
<section><h2 id="title">Mandala · Gabriel</h2><div class="paper" id="preview"></div></section><small>Protótipo local. Não utiliza FLUX, não guarda imagens no servidor e não publica automaticamente. Rever qualidade e dimensões antes de uso comercial.</small><p><a href="/" style="color:#9bd8c3">Voltar ao RICCE</a></p></main>
<script>(()=>{const el=id=>document.getElementById(id);let svg='';function create(){const n=+el('sectors').value,d=+el('detail').value,name=el('who').value;let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="white"/><g transform="translate(500 500)" fill="none" stroke="#111" stroke-width="3">';for(let r=0;r<d;r++){const radius=390-r*58;s+='<circle r="'+radius+'"/>';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,x=Math.cos(a),y=Math.sin(a);s+='<path d="M '+(x*(radius-25))+' '+(y*(radius-25))+' Q '+(x*(radius+45))+' '+(y*(radius+45))+' '+(Math.cos(a+Math.PI/n)*(radius-25))+' '+(Math.sin(a+Math.PI/n)*(radius-25))+'"/><circle cx="'+(x*radius)+'" cy="'+(y*radius)+'" r="'+(8+r*2)+'"/>';}}s+='<circle r="35"/><circle r="14"/></g></svg>';svg=s;el('preview').innerHTML=s;el('title').textContent='Mandala · '+name;el('status').textContent='Mandala criada no navegador.'}el('make').onclick=create;el('save').onclick=()=>{if(!svg)create();const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const a=document.createElement('a');a.href=u;a.download='RICCE-Mandala-'+el('who').value+'.svg';a.click();URL.revokeObjectURL(u)};create()})();</script></body></html>`; 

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
      const rosterPrompt = ENTITY_PROFILES.map(entity =>
        `[${entity.id}] ${entity.name} — ${entity.domain}\nIdentidade: ${entity.identity}\nMissão: ${entity.mission}\nMétodo: ${entity.method}\nResponsabilidades: ${entity.duties.join("; ")}\nVoz: ${entity.voice}\nLimites: ${entity.guardrail}`
      ).join("\\n\\n");
      const formatPrompt = ENTITY_PROFILES.map(entity =>
        `[${entity.id}] ${entity.name}\nResponde em 35 a 55 palavras. Inclui uma perspectiva própria, uma proposta concreta e uma dúvida ou risco.\n`
      ).join("\\n");
      const prompt = `És o motor partilhado do RICCE. Responde em português europeu.
TEMA: ${message}

As doze entidades têm identidades, métodos, responsabilidades, vozes e limites próprios:
${rosterPrompt}

Produz exactamente doze contribuições distintas e concisas, uma por entidade. Respeita rigorosamente cada marcador [ENT-001] a [ENT-012], escreve o marcador numa linha isolada e nunca omitas ou combines entidades. Cada resposta deve ter 35 a 55 palavras. Não inventes investigação externa nem afirmes que consultaste fontes. Distingue factos fornecidos, conhecimento geral, hipóteses e propostas.
As entidades são agentes funcionais de IA, não consciências independentes. Cooperam através desta ronda partilhada; não afirmes que executaram tarefas em segundo plano.
Não recomendes actividades ilegais, spam, exploração de serviços, mineração não autorizada, transacções ou despesas sem aprovação humana.
Devolve exactamente estas doze secções, pela ordem indicada, sem introdução nem conclusão:
${formatPrompt}`;
      try {
        const result = await env.AI.run("@cf/ibm-granite/granite-4.0-h-micro", {
          messages: [
            { role: "system", content: "És o motor partilhado das doze entidades do RICCE. Cumpre rigorosamente o formato pedido." },
            ...safeHistory,
            { role: "user", content: prompt }
          ],
          max_tokens: 3000,
          temperature: 0.35
        });
        const raw = typeof result?.response === "string" ? result.response.trim()
          : typeof result?.choices?.[0]?.message?.content === "string" ? result.choices[0].message.content.trim()
          : "";
        if (!raw) return json({ error: "O modelo gratuito não devolveu texto utilizável." }, 502);
        const positions = ENTITY_PROFILES.map(entity => {
          const bracketed = "[" + entity.id + "]";
          let index = raw.indexOf(bracketed);
          if (index < 0) index = raw.indexOf(entity.id);
          return { entity, index, markerLength: index < 0 ? 0 : (raw.startsWith(bracketed,index) ? bracketed.length : entity.id.length) };
        });
        const found = positions.filter(item => item.index >= 0).sort((a,b) => a.index-b.index);
        const responses = found.map((item, i) => {
          const contentStart = item.index + item.markerLength;
          const nextStart = i + 1 < found.length ? found[i+1].index : raw.length;
          return { id:item.entity.id, name:item.entity.name, response:raw.slice(contentStart,nextStart).replace(/^\\s*[-—:|]?\\s*/,"").trim() };
        });
        const byId = new Map(responses.map(item => [item.id,item]));
        const ordered = ENTITY_PROFILES.map(entity => byId.get(entity.id) || {id:entity.id,name:entity.name,response:""});
        const missing = ordered.filter(item => !item.response);
        if (missing.length) return json({ error:"Resposta incompleta do modelo; nenhuma perspectiva foi inventada.", missing:missing.map(item=>item.id), partialResponses:ordered.filter(item=>item.response), rawPreview:raw.slice(0,1200) }, 502);
        return json({ responses:ordered, memory:"session", entities:ENTITY_PROFILES.map(entity=>entity.id), model:"@cf/ibm-granite/granite-4.0-h-micro", inferenceCalls:1 });
      } catch (error) {
        return json({ error: "A inferência gratuita falhou ou atingiu o limite diário.", detail: String(error?.message || error).slice(0, 250) }, 503);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/images/catalog") {
      return json({
        enabled: env.RICCE_IMAGE_GENERATION_ENABLED === "true",
        provider: "Cloudflare Workers AI",
        models: Object.entries(IMAGE_MODELS).map(([key, value]) => ({ key, id: value.id, label: value.label, purpose: value.purpose })),
        output: "image/jpeg",
        storage: Boolean(env.RICCE_ASSETS_KV),
        storageProvider: "Cloudflare Workers KV",
        protected: true
      });
    }

    const imageApiAuthorized = () => {
      const expected = env.RICCE_IMAGE_API_KEY;
      const supplied = request.headers.get("authorization") || "";
      return typeof expected === "string" && expected.length >= 24 && supplied === "Bearer " + expected;
    };

    if (url.pathname.startsWith("/api/images/") && url.pathname !== "/api/images/catalog") {
      if (!imageApiAuthorized()) return json({ error: "Acesso protegido. A chave de acesso ao Image Engine não está configurada ou não corresponde." }, 401);
      if (!env.RICCE_ASSETS_KV) return json({ error: "O namespace Workers KV RICCE_ASSETS_KV ainda não está ligado ao Worker." }, 503);
    }

    if (request.method === "POST" && url.pathname === "/api/images/generate") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "Pedido JSON inválido." }, 400); }
      const result = await generateImage(env, body || {});
      if (!result.ok) return json({ error: result.error, detail: result.detail || undefined }, result.status);
      const id = crypto.randomUUID();
      const imageKey = "images/" + id + ".jpg";
      const recordKey = "records/" + id + ".json";
      const record = {
        id,
        imageKey,
        entity: result.entity,
        model: result.model,
        prompt: result.prompt,
        status: "pending-review",
        approved: false,
        createdAt: new Date().toISOString()
      };
      await env.RICCE_ASSETS_KV.put(imageKey, result.bytes.buffer.slice(result.bytes.byteOffset, result.bytes.byteOffset + result.bytes.byteLength));
      await env.RICCE_ASSETS_KV.put(recordKey, JSON.stringify(record));
      return json({ status: "pending-review", record, imageUrl: "/api/images/" + id });
    }

    if (request.method === "GET" && url.pathname === "/api/images/gallery") {
      const listed = await env.RICCE_ASSETS_KV.list({ prefix: "records/", limit: 100 });
      const records = [];
      for (const object of listed.keys) {
        const stored = await env.RICCE_ASSETS_KV.get(object.name);
        if (stored) {
          try { records.push(JSON.parse(stored)); } catch { /* ignore malformed metadata */ }
        }
      }
      return json({ count: records.length, records });
    }

    if (request.method === "GET" && /^\/api\/images\/[a-f0-9-]+$/.test(url.pathname)) {
      const id = url.pathname.split("/").pop();
      const object = await env.RICCE_ASSETS_KV.get("images/" + id + ".jpg", "arrayBuffer");
      if (!object) return json({ error: "Imagem não encontrada." }, 404);
      return new Response(object, { headers: { "content-type": "image/jpeg", "cache-control": "private, no-store", "x-content-type-options": "nosniff" } });
    }

    if (request.method === "POST" && /^\/api\/images\/[a-f0-9-]+\/approval$/.test(url.pathname)) {
      let body;
      try { body = await request.json(); } catch { return json({ error: "Pedido JSON inválido." }, 400); }
      if (typeof body.approved !== "boolean") return json({ error: "Indica approved como true ou false." }, 400);
      const id = url.pathname.split("/")[3];
      const key = "records/" + id + ".json";
      const stored = await env.RICCE_ASSETS_KV.get(key);
      if (!stored) return json({ error: "Registo não encontrado." }, 404);
      const record = JSON.parse(stored);
      record.approved = body.approved;
      record.status = body.approved ? "approved-for-layout" : "rejected";
      record.reviewedAt = new Date().toISOString();
      await env.RICCE_ASSETS_KV.put(key, JSON.stringify(record));
      return json({ record });
    }

    if (request.method === "GET" && url.pathname === "/api/stories/coloring/plan") {
      return json(getColoringStoryPlan());
    }

    if (request.method === "POST" && url.pathname === "/api/stories/coloring/create") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "Pedido JSON inválido." }, 400); }
      if (!env.AI) return json({ error: "Workers AI não está configurado." }, 503);
      const built = createColoringStoryPrompt(body || {});
      try {
        const result = await env.AI.run("@cf/ibm-granite/granite-4.0-h-micro", {
          messages: [
            { role: "system", content: "És a oficina editorial colaborativa do RICCE. Segue o formato pedido, escreve em português europeu e mantém originalidade." },
            { role: "user", content: built.prompt }
          ],
          max_tokens: 2400,
          temperature: 0.55
        });
        const story = typeof result?.response === "string" ? result.response.trim()
          : typeof result?.choices?.[0]?.message?.content === "string" ? result.choices[0].message.content.trim()
          : "";
        if (!story) return json({ error: "O modelo não devolveu uma história utilizável." }, 502);
        return json({
          status: "draft",
          approvedForPublication: false,
          series: built.series,
          contributors: 12,
          model: "@cf/ibm-granite/granite-4.0-h-micro",
          story
        });
      } catch (error) {
        return json({ error: "Não foi possível gerar a história nesta tentativa.", detail: String(error?.message || error).slice(0, 250) }, 503);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/agents/profiles") {
      return json({ count: 12, runtime: "shared-inference", profiles: listEntityProfiles() });
    }

    if (request.method === "GET" && url.pathname === "/api/personalities") {
      return json({ count: 12, archetypes: listPersonalities(), source: "RICCE Livro Mestre v1.0" });
    }

    if (request.method === "POST" && url.pathname === "/api/council/meeting") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "Pedido JSON inválido." }, 400); }
      const built = buildCouncilPrompt(body || {});
      if (!built.topic) return json({ error: "Indica o tema da reunião." }, 400);
      if (!env.AI) return json({ error: "Workers AI não está configurado." }, 503);
      try {
        const result = await env.AI.run("@cf/ibm-granite/granite-4.0-h-micro", {
          messages: [
            { role: "system", content: "És o moderador do Conselho das 12 Personalidades do RICCE. Cumpre a ordem e o formato." },
            { role: "user", content: built.prompt }
          ],
          max_tokens: 3000,
          temperature: 0.4
        });
        const transcript = typeof result?.response === "string" ? result.response.trim()
          : typeof result?.choices?.[0]?.message?.content === "string" ? result.choices[0].message.content.trim()
          : "";
        if (!transcript) return json({ error: "O modelo não devolveu a acta da reunião." }, 502);
        return json({
          status: "draft-for-human-review",
          approved: false,
          topic: built.topic,
          personalities: built.personalities,
          sequence: "PER-001 a PER-012; cada intervenção deve considerar as anteriores",
          inferenceCalls: 1,
          transcript
        });
      } catch (error) {
        return json({ error: "Falha na reunião do conselho.", detail: String(error?.message || error).slice(0, 250) }, 503);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/collaboration/directory") {
      return json(getCollaboratorDirectory());
    }

    if (request.method === "GET" && url.pathname === "/api/collaboration/plan") {
      return json(getCollaborationPlan());
    }

    if (request.method === "GET" && url.pathname === "/api/resources/catalog") {
      return json({count:listResources().length,mode:"planning-only",resources:listResources()});
    }
    if (request.method === "POST" && url.pathname === "/api/resources/evaluate") {
      let body;
      try { body = await request.json(); } catch { return json({error:"Pedido JSON inválido."},400); }
      return json(evaluateResource(body), evaluateResource(body).valid ? 200 : 400);
    }
    if (request.method === "GET" && url.pathname === "/api/bionics/roadmap") {
      return json({status:"research-roadmap",autonomousHardwareControl:false,stages:BIONIC_ROADMAP});
    }

    if (request.method === "GET" && url.pathname === "/mandalas") {
      return new Response(MANDALA_PAGE, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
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
      return json({count:12,active:12,entities:listEntities()});
    }

    if (request.method === "GET" && url.pathname === "/api/status") {
      return json({
        service: "RICCE Habitat",
        status: "online",
        agent: "RICCE-12",
        provider: "Cloudflare Workers AI",
        access: "public",
        activeEntities: 12,
        memory: Boolean(env.GABRIEL_MEMORY)
      });
    }

    return json({ error: "Not found" }, 404);
  }
};
