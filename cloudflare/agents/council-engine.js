import { PERSONALITIES } from "./personalities.js";

/**
 * Builds a sequential council prompt.
 * One model call produces twelve individually labelled interventions.
 * The model is instructed to read and build on the preceding interventions.
 */
export function buildCouncilPrompt({topic,context=""}={}){
 const safeTopic=typeof topic==="string"?topic.trim().slice(0,2400):"";
 const safeContext=typeof context==="string"?context.trim().slice(0,1800):"";
 const seats=PERSONALITIES.map((p,i)=>`${i+1}. [${p.id}] ${p.name} — ${p.principle}
Método: ${p.method}
Perguntas orientadoras: ${p.questions.join(" | ")}.`).join("\n\n");
 return {
  topic:safeTopic,
  personalities:PERSONALITIES.map(p=>({id:p.id,name:p.name,principle:p.principle})),
  prompt:`És o moderador do Conselho das 12 Personalidades do RICCE. Escreve em português europeu.
TEMA DA REUNIÃO: ${safeTopic || "Reunião estratégica geral do RICCE"}
CONTEXTO DISPONÍVEL: ${safeContext || "Não foi fornecido contexto adicional."}

As doze personalidades são arquétipos mentais do Livro Mestre v1.0. São lentes de pensamento que podem ser activadas pelas entidades; não são as 12 entidades oficiais e não lhes correspondem numa relação fixa. Mantém as doze vozes distintas.

ORDEM E MÉTODO SEQUENCIAL:
${seats}

Cada personalidade deve ler conceptualmente o tema e construir a sua intervenção considerando o que as anteriores já disseram. Não repitas opiniões; acrescenta, questiona ou discorda com fundamento. A última personalidade, O Sábio, integra as contribuições e explicita desacordos ainda não resolvidos.

FORMATO:
Para cada personalidade, exactamente um bloco:
[PER-xxx] Nome
Perspectiva: ...
Proposta: ...
Risco ou objecção: ...
Pergunta para a reunião: ...

Cada bloco entre 70 e 110 palavras. Depois dos doze blocos, acrescenta:
[SECRETARIADO]
Pontos de consenso
Divergências por resolver
Decisões que exigem aprovação humana
Plano de trabalho sugerido (tarefas, responsáveis funcionais, dependências e critérios de conclusão)
Nunca afirmes que os agentes trabalharam realmente em segundo plano. Distingue factos, hipóteses e propostas. Não aproves por iniciativa própria despesas, publicação, alterações estruturais, transacções ou compromissos externos.`
 };
}
