import { handleGabriel } from "./agents/gabriel.js";
import { listEntities } from "./agents/registry.js";

const PAGE = `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#111827">
<title>RICCE — Gabriel</title>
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
<header><div class="kicker">RICCE · ENT-001</div><h1>Gabriel</h1><p>Agente de diálogo no domínio cristão — reflexão, ética, história e tradição, com rigor e respeito por outras perspectivas.</p></header>
<main>
<section class="panel">
<h2>Iniciar conversa</h2>
<p>O acesso está protegido. Introduz o token privado de Gabriel. Podes optar por guardá-lo apenas neste navegador para não o voltares a escrever.</p>
<label for="token">Token de acesso</label>
<input id="token" type="password" autocomplete="off" placeholder="Token privado de Gabriel">
<label class="remember"><input id="remember" type="checkbox" style="width:auto;margin-right:8px"> Manter acesso neste dispositivo</label>
<p class="note">Usa esta opção apenas num dispositivo pessoal e protegido. O token ficará guardado neste navegador; desmarca-a para o apagar.</p>
<label for="message">A tua mensagem</label>
<textarea id="message" maxlength="3000" placeholder="Escreve aqui o que queres explorar com Gabriel…"></textarea>
<button id="send" type="button">Enviar mensagem</button>
<div class="status" id="status" role="status" aria-live="polite"></div>
</section>
<section class="panel"><h2>As 12 entidades</h2><p>O RICCE reconhece as doze identidades. Nesta fase, apenas Gabriel está activo; as outras onze estão registadas e reservadas para desenvolvimento futuro.</p><div id="roster">A carregar registo…</div></section>
<section id="conversation" aria-live="polite"></section>
<p class="note">A memória persistente só funciona se o binding KV GABRIEL_MEMORY estiver configurado. As respostas são geradas por IA; Gabriel é uma identidade funcional, não uma consciência independente. A utilização de Workers AI pode ter custos.</p>
</main>
<script>
(function(){
const token=document.getElementById("token");
const remember=document.getElementById("remember");
const message=document.getElementById("message");
try {
 const savedToken=localStorage.getItem("ricce_gabriel_access_token");
 if(savedToken){token.value=savedToken;remember.checked=true;}
} catch {}
remember.addEventListener("change",function(){
 try {
  if(!remember.checked)localStorage.removeItem("ricce_gabriel_access_token");
  else if(token.value.trim())localStorage.setItem("ricce_gabriel_access_token",token.value.trim());
 } catch { status.textContent="Este navegador não permite guardar o acesso."; }
});
token.addEventListener("change",function(){
 if(remember.checked){
  try { localStorage.setItem("ricce_gabriel_access_token",token.value.trim()); } catch {}
 }
});
const send=document.getElementById("send");
const status=document.getElementById("status");
const conversation=document.getElementById("conversation");
const roster=document.getElementById("roster");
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
 const secret=token.value.trim();
 const prompt=message.value.trim();
 if(remember.checked && secret){try{localStorage.setItem("ricce_gabriel_access_token",secret);}catch{}}
 if(!secret){status.textContent="Introduz o token de acesso.";return}
 if(!prompt){status.textContent="Escreve primeiro uma mensagem.";return}
 send.disabled=true;
 status.textContent="Gabriel está a preparar a resposta…";
 try{
  const response=await fetch("/api/entities/gabriel/message",{
   method:"POST",
   headers:{"content-type":"application/json","authorization":"Bearer "+secret},
   body:JSON.stringify({session_id:sessionId,message:prompt})
  });
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"Não foi possível obter resposta.");
  addMessage("Tu",prompt);
  addMessage("Gabriel",data.response);
  message.value="";
  status.textContent=data.memory==="persistent-kv"?"Resposta recebida · memória guardada.":"Resposta recebida · memória persistente não configurada.";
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
    const gabrielResponse = await handleGabriel(request, env, url);
    if (gabrielResponse) return gabrielResponse;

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
      return json({count:12,active:1,entities:listEntities()});
    }

    if (request.method === "GET" && url.pathname === "/api/status") {
      return json({
        service: "RICCE Gabriel",
        status: "online",
        agent: "ENT-001",
        provider: "Cloudflare Workers AI",
        access: "token-protected",
        memory: Boolean(env.GABRIEL_MEMORY)
      });
    }

    return json({ error: "Not found" }, 404);
  }
};
