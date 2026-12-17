/**
 * RICCE Story Forge — cooperative narrative engine for illustrated colouring books.
 * The 12 existing entities contribute distinct perspectives to one editorial workflow.
 * This module prepares prompts and production plans; it does not publish or spend.
 */
export const COLORING_STORY_ROLES = Object.freeze([
  {id:"ENT-001",name:"Gabriel",storyRole:"Guardião da compaixão",contribution:"arco moral, esperança, coragem e escolhas compassivas"},
  {id:"ENT-002",name:"Shimon",storyRole:"Guardião da memória",contribution:"tradições, memória colectiva, continuidade e contexto cultural"},
  {id:"ENT-003",name:"Ananda",storyRole:"Guardião da serenidade",contribution:"ritmo contemplativo, atenção, gentileza e momentos de pausa"},
  {id:"ENT-004",name:"Enki",storyRole:"Tecelão dos mitos antigos",contribution:"mitologia mesopotâmica como inspiração ficcional, sem inventar factos históricos"},
  {id:"ENT-005",name:"Karim",storyRole:"Guardião da hospitalidade",contribution:"encontros entre culturas, generosidade, hospitalidade e justiça"},
  {id:"ENT-006",name:"Zephyros",storyRole:"Cartógrafo das estrelas",contribution:"céus, constelações e maravilhas cósmicas com rigor científico quando aplicável"},
  {id:"ENT-007",name:"Kaelar",storyRole:"Guardião da vida terrestre",contribution:"animais, plantas, ecossistemas e habitats subterrâneos imaginados"},
  {id:"ENT-008",name:"Nyrix",storyRole:"Explorador do desconhecido",contribution:"mistério, criaturas imaginárias e mundos possíveis, claramente ficcionais"},
  {id:"ENT-009",name:"NOVA",storyRole:"Construtor de mundos",contribution:"estrutura narrativa, continuidade, diálogos e prompts visuais originais"},
  {id:"ENT-010",name:"Eidos",storyRole:"Arquiteto das formas",contribution:"cenários, máquinas fantásticas, objectos e coerência visual das páginas"},
  {id:"ENT-011",name:"Sophia",storyRole:"Editora crítica",contribution:"lógica da história, dilemas, coerência, clareza e revisão crítica"},
  {id:"ENT-012",name:"Aurius",storyRole:"Guardião dos símbolos",contribution:"cristais, padrões ornamentais e símbolos; separar mineralogia de simbolismo"}
]);

export const COLORING_BOOK_SERIES = Object.freeze([
  {
    id:"CB-001",
    title:"O Natal Encantado da Floresta",
    audience:"crianças e famílias",
    theme:"uma viagem de inverno em que animais da floresta ajudam a preparar uma festa comunitária",
    pages:24,
    tone:"acolhedor, divertido, inclusivo e mágico",
    illustrationStyle:"line art preto e branco, contornos limpos, formas grandes, detalhes moderados, fundos pouco carregados",
    safety:"sem sustos intensos; sem texto pequeno dentro das ilustrações; composição adequada a colorir"
  },
  {
    id:"CB-002",
    title:"A Viagem dos Animais às Doze Estações",
    audience:"famílias, crianças mais velhas e adultos",
    theme:"doze habitats e animais que cooperam para restaurar o equilíbrio de uma floresta fantástica",
    pages:30,
    tone:"aventura, amizade, natureza e descoberta",
    illustrationStyle:"line art preto e branco, uma cena principal por página, níveis de detalhe progressivos",
    safety:"representação respeitosa da fauna; habitats ficcionais identificados como fantasia"
  },
  {
    id:"CB-003",
    title:"Mandalas da Serenidade",
    audience:"adolescentes e adultos",
    theme:"uma jornada visual por padrões florais, botânicos, celestes e geométricos",
    pages:30,
    tone:"contemplativo e tranquilo, sem promessas terapêuticas",
    illustrationStyle:"mandalas originais simétricas, linhas nítidas, três níveis de complexidade",
    safety:"não apresentar colorir como tratamento médico ou psicológico"
  }
]);

export function getColoringStoryPlan() {
  return {
    mode:"one-shared-story-room",
    contributors:COLORING_STORY_ROLES.map(item=>({...item})),
    series:COLORING_BOOK_SERIES.map(item=>({...item})),
    workflow:[
      {step:1,name:"Conceito",description:"Cada entidade propõe uma contribuição dentro do seu domínio."},
      {step:2,name:"Mesa narrativa",description:"NOVA integra as propostas; Sophia verifica coerência; as restantes entidades revêm."},
      {step:3,name:"História",description:"Criar título, personagens, resumo, sequência de cenas e texto curto por página."},
      {step:4,name:"Caderno visual",description:"Criar um prompt de ilustração original por página, sem texto incorporado na imagem."},
      {step:5,name:"Revisão",description:"Verificar continuidade, adequação etária, direitos, qualidade de impressão e diversidade."},
      {step:6,name:"Aprovação",description:"O responsável humano aprova o livro antes da montagem final e publicação."}
    ],
    constraints:[
      "As doze entidades são perspectivas funcionais de IA e partilham o motor de inferência; não são doze processos independentes.",
      "Não copiar histórias, personagens, ilustrações, marcas ou estilos distintivos de terceiros.",
      "Separar factos históricos e científicos de fantasia e simbolismo.",
      "Não afirmar que um livro está publicado ou à venda sem confirmação da plataforma.",
      "Não gastar dinheiro, criar contas ou publicar sem aprovação humana."
    ]
  };
}

export function createColoringStoryPrompt(input={}) {
  const requested = typeof input.seriesId==="string" ? input.seriesId : "CB-001";
  const series = COLORING_BOOK_SERIES.find(item=>item.id===requested) || COLORING_BOOK_SERIES[0];
  const roles = COLORING_STORY_ROLES.map(item=>`[${item.id}] ${item.name} — ${item.storyRole}: ${item.contribution}.`).join("\n");
  const extra = typeof input.idea==="string" ? input.idea.trim().slice(0,1200) : "";
  return {
    series,
    prompt:`És a sala editorial partilhada do RICCE. Escreve em português europeu. Cria uma história ORIGINAL para um livro de colorir. As doze entidades contribuem com perspectivas distintas, mas entregam uma história unificada, coerente e adequada ao público.

SÉRIE: ${series.title}
PÚBLICO: ${series.audience}
PREMISSA: ${series.theme}
TOM: ${series.tone}
PÁGINAS: ${series.pages}
DIRECÇÃO VISUAL: ${series.illustrationStyle}
LIMITES: ${series.safety}

CONTRIBUTOS DAS 12 ENTIDADES:
${roles}

IDEIA ADICIONAL DO AUTOR: ${extra || "Desenvolver livremente a premissa da série."}

FORMATO OBRIGATÓRIO:
1. Conceito e mensagem central (máximo 100 palavras).
2. Personagens principais (nome, aparência visual consistente, personalidade e função).
3. Sinopse completa com início, desenvolvimento e conclusão.
4. Plano página a página: número, pequeno texto narrativo (máximo 35 palavras) e descrição visual.
5. Para cada página, um prompt de ilustração independente: página vertical, preto e branco, line art limpo, contornos fechados e legíveis, fundo branco, sem cinzentos, sem sombras, sem letras, sem marcas de água, sem moldura cortada; composição adequada a livro de colorir.
6. Notas de continuidade para manter as personagens iguais em todas as páginas.
7. Revisão final de originalidade, adequação etária e possíveis riscos.

Não afirmes que a história é criada por doze consciências independentes. Não prometas efeitos terapêuticos. Não incluas instruções para imitar artistas vivos ou obras existentes.`
  };
}
