/**
 * RICCE Collaborative Enterprise Engine.
 * Defines cooperative workflows for the 12 functional AI identities.
 * It plans and coordinates work; it does not create accounts, publish,
 * spend funds, sign agreements or execute external actions.
 */
export const COLLABORATIVE_PROJECTS = Object.freeze([
  {
    id:"PILOT-001",
    title:"Colecção de livros de colorir e actividades",
    audience:"famílias, educadores e adultos interessados em arte",
    offer:"livro original com páginas de colorir, actividades e versão digital",
    lead:"ENT-003",
    contributors:["ENT-001","ENT-002","ENT-004","ENT-005","ENT-007","ENT-009","ENT-011","ENT-012"],
    tasks:[
      {id:"research",owner:"ENT-011",task:"Definir públicos, necessidades, concorrência e critérios de diferenciação.",dependsOn:[]},
      {id:"themes",owner:"ENT-004",task:"Propor temas históricos e mitológicos, separando fontes de ficção.",dependsOn:["research"]},
      {id:"cultural-review",owner:"ENT-002",task:"Verificar contexto histórico-cultural e evitar simplificações ou apropriações indevidas.",dependsOn:["themes"]},
      {id:"audience-fit",owner:"ENT-005",task:"Avaliar adequação cultural e oportunidades de adaptação para diferentes públicos.",dependsOn:["research"]},
      {id:"art-direction",owner:"ENT-012",task:"Definir linguagem visual, padrões e direcção artística original.",dependsOn:["research"]},
      {id:"pages",owner:"ENT-003",task:"Estruturar páginas e actividades de colorir com progressão coerente.",dependsOn:["themes","cultural-review","audience-fit","art-direction"]},
      {id:"ethics",owner:"ENT-001",task:"Rever adequação etária, respeito cultural e afirmações editoriais.",dependsOn:["pages"]},
      {id:"production",owner:"ENT-009",task:"Preparar especificações, ficheiros e controlo de qualidade assistido por IA.",dependsOn:["pages","ethics"]},
      {id:"science-check",owner:"ENT-007",task:"Verificar conteúdos de natureza e ambiente quando existirem.",dependsOn:["pages"]},
      {id:"final-review",owner:"ENT-011",task:"Consolidar revisão, lista de direitos e critérios de lançamento.",dependsOn:["production","science-check"]}
    ],
    approvalGate:"A pessoa responsável aprova o produto final, os direitos, a conta de vendedor, o preço e a publicação."
  },
  {
    id:"PILOT-002",
    title:"Canal audiovisual original",
    audience:"públicos de arte, ciência, natureza e histórias visuais",
    offer:"série curta de vídeos originais e Shorts relacionados",
    lead:"ENT-009",
    contributors:["ENT-001","ENT-002","ENT-005","ENT-006","ENT-007","ENT-008","ENT-009","ENT-010","ENT-011"],
    tasks:[
      {id:"audience",owner:"ENT-011",task:"Escolher segmento, promessa editorial e hipótese de procura.",dependsOn:[]},
      {id:"concept",owner:"ENT-008",task:"Criar conceitos de ficção científica claramente identificados como ficção.",dependsOn:["audience"]},
      {id:"fact-check",owner:"ENT-006",task:"Validar rigor científico em conteúdos de astronomia e espaço.",dependsOn:["audience"]},
      {id:"history-check",owner:"ENT-002",task:"Verificar referências históricas e culturais usadas nos guiões.",dependsOn:["audience"]},
      {id:"localisation",owner:"ENT-005",task:"Rever linguagem e sensibilidade cultural para os públicos escolhidos.",dependsOn:["audience"]},
      {id:"nature",owner:"ENT-007",task:"Desenvolver ideias de natureza e ecologia baseadas em fontes.",dependsOn:["audience"]},
      {id:"script",owner:"ENT-001",task:"Rever narrativa, clareza, honestidade e valor para o público.",dependsOn:["concept","fact-check","history-check","localisation","nature"]},
      {id:"production",owner:"ENT-009",task:"Montar guião visual, storyboard, títulos e formatos de vídeo.",dependsOn:["script"]},
      {id:"tech",owner:"ENT-010",task:"Definir fluxo de produção, acessibilidade, áudio e controlo técnico.",dependsOn:["production"]},
      {id:"release-review",owner:"ENT-011",task:"Avaliar originalidade, direitos, qualidade e métricas do piloto.",dependsOn:["tech"]}
    ],
    approvalGate:"A pessoa responsável aprova canal, identidade pública, ficheiros, metadados e publicação."
  },
  {
    id:"PILOT-003",
    title:"Colecção de arte digital e licenciamento",
    audience:"coleccionadores, designers, decoradores e pequenas empresas",
    offer:"colecção original de posters, padrões e recursos gráficos licenciáveis",
    lead:"ENT-012",
    contributors:["ENT-001","ENT-002","ENT-003","ENT-005","ENT-009","ENT-010","ENT-011","ENT-012"],
    tasks:[
      {id:"market",owner:"ENT-011",task:"Investigar nichos, preços observáveis e diferenciação.",dependsOn:[]},
      {id:"visual-system",owner:"ENT-012",task:"Criar conceito e sistema visual original.",dependsOn:["market"]},
      {id:"heritage-review",owner:"ENT-002",task:"Rever referências culturais e históricas presentes nos motivos visuais.",dependsOn:["visual-system"]},
      {id:"market-fit",owner:"ENT-005",task:"Avaliar adaptação cultural, públicos e posicionamento comercial por região.",dependsOn:["market"]},
      {id:"variants",owner:"ENT-003",task:"Desenvolver variações coerentes e composições contemplativas.",dependsOn:["visual-system","heritage-review","market-fit"]},
      {id:"asset-build",owner:"ENT-009",task:"Preparar variações digitais e especificações dos ficheiros.",dependsOn:["variants"]},
      {id:"technical",owner:"ENT-010",task:"Verificar formatos, resolução, metadados e consistência.",dependsOn:["asset-build"]},
      {id:"rights",owner:"ENT-001",task:"Rever originalidade, licenças e risco de semelhança indevida.",dependsOn:["asset-build"]},
      {id:"commercial-review",owner:"ENT-011",task:"Preparar proposta de preço e licença para aprovação humana.",dependsOn:["technical","rights"]}
    ],
    approvalGate:"A pessoa responsável aprova titularidade, termos de licença, preço e colocação à venda."
  }
]);

export function getCollaborationPlan() {
  return {
    mode:"cooperative-planning",
    autonomousExternalActions:false,
    projects:COLLABORATIVE_PROJECTS.map(project=>({
      ...project,
      contributors:[...project.contributors],
      tasks:project.tasks.map(task=>({...task,dependsOn:[...task.dependsOn]}))
    })),
    sharedRules:[
      "Cada tarefa tem um responsável funcional e dependências explícitas.",
      "As entidades podem rever e melhorar o trabalho umas das outras.",
      "A evidência, as hipóteses e as estimativas são identificadas separadamente.",
      "Nenhuma entidade cria contas, publica, gasta dinheiro ou celebra contratos.",
      "O lançamento comercial requer aprovação humana."
    ]
  };
}

export const COLLABORATOR_ROLES = Object.freeze([
  {id:"ENT-001",name:"Gabriel",focus:"ética comercial e confiança",work:["rever transparência de ofertas","detectar promessas enganosas","validar comunicação responsável"]},
  {id:"ENT-002",name:"Shimon",focus:"investigação histórica e documental",work:["investigar fontes e licenças","verificar factos e referências","apoiar conteúdos editoriais"]},
  {id:"ENT-003",name:"Ananda",focus:"produtos criativos e bem-estar não clínico",work:["desenhar livros e actividades","criar experiências visuais originais","avaliar utilidade e acessibilidade"]},
  {id:"ENT-004",name:"Enki",focus:"história, mitologia e património",work:["desenvolver temas editoriais","distinguir história de ficção","criar colecções culturais originais"]},
  {id:"ENT-005",name:"Karim",focus:"mercados, economia e públicos",work:["segmentar mercados e regiões","comparar modelos de negócio","analisar custos e pressupostos comerciais"]},
  {id:"ENT-006",name:"Zephyros",focus:"ciência, espaço e tecnologia",work:["criar conteúdos científicos","avaliar projectos tecnológicos","investigar oportunidades de educação STEM"]},
  {id:"ENT-007",name:"Kaelar",focus:"natureza, ambiente e recursos",work:["desenvolver conteúdos de natureza","investigar projectos ambientais legítimos","avaliar impactos e sustentabilidade"]},
  {id:"ENT-008",name:"Nyrix",focus:"tendências, ficção e formatos emergentes",work:["propor conceitos audiovisuais","detectar tendências com fontes datadas","testar hipóteses de formatos e narrativas"]},
  {id:"ENT-009",name:"NOVA",focus:"IA generativa e produção multimédia",work:["prototipar textos e imagens originais","automatizar tarefas aprovadas","avaliar qualidade e eficiência de produção"]},
  {id:"ENT-010",name:"Eidos",focus:"engenharia, web e operações digitais",work:["construir sites e ferramentas","optimizar desempenho e acessibilidade","medir tráfego e fiabilidade"]},
  {id:"ENT-011",name:"Sophia",focus:"estratégia, análise e risco",work:["comparar oportunidades","avaliar evidência, risco e incerteza","consolidar decisões e métricas"]},
  {id:"ENT-012",name:"Aurius",focus:"arte, activos digitais e património material",work:["criar colecções gráficas","preparar activos para licenciamento","investigar materiais e hardware biónico"]}
]);

export const RESOURCE_WORKSTREAMS = Object.freeze([
  {id:"WEB-PUBLISHING",name:"Sites e publicação digital",lead:"ENT-010",support:["ENT-005","ENT-011","ENT-009","ENT-001"],tasks:["investigar nichos e palavras-chave","construir sites rápidos e acessíveis","criar conteúdos originais e úteis","medir tráfego, conversões e custos"],revenue:["publicidade elegível","produtos próprios","afiliados devidamente divulgados","licenciamento e serviços"],guardrail:"Não usar conteúdo copiado, páginas em massa sem valor, cloaking, spam ou tráfego artificial."},
  {id:"MEDIA-MONETIZATION",name:"Vídeo, canais e media",lead:"ENT-009",support:["ENT-008","ENT-006","ENT-007","ENT-002","ENT-001","ENT-011"],tasks:["investigar públicos e formatos","produzir séries originais","verificar factos e direitos","medir retenção e satisfação"],revenue:["programas de monetização elegíveis","patrocínios transparentes","produtos e licenciamento"],guardrail:"Não comprar visualizações, falsificar interacções ou publicar conteúdo repetitivo de baixo valor."},
  {id:"POD-DIGITAL-GOODS",name:"Impressão por encomenda e produtos digitais",lead:"ENT-003",support:["ENT-012","ENT-004","ENT-002","ENT-009","ENT-011"],tasks:["validar procura","criar originais","preparar ficheiros e metadados","verificar direitos e margens"],revenue:["royalties de livros","venda de ficheiros","licenciamento de arte"],guardrail:"Não usar marcas, personagens ou obras protegidas sem autorização."},
  {id:"MINING-RESEARCH",name:"Investigação de mineração autorizada",lead:"ENT-006",support:["ENT-010","ENT-005","ENT-011","ENT-001"],tasks:["comparar algoritmos e redes publicamente documentados","calcular consumo energético e custo por kWh","estimar dificuldade, taxas, volatilidade e retorno","avaliar equipamento próprio autorizado"],revenue:["eventual mineração apenas em hardware próprio e autorizado, após aprovação humana"],guardrail:"Apenas estudo e simulação nesta fase. Nunca minerar em Workers, dispositivos de terceiros, contas cloud sem autorização ou recursos alheios; não executar mineração automaticamente."},
  {id:"INVESTMENT-RESEARCH",name:"Investigação financeira e de investimento",lead:"ENT-011",support:["ENT-005","ENT-006","ENT-001","ENT-009"],tasks:["recolher dados públicos e datados","comparar risco, liquidez, custos e cenários","separar factos de hipóteses","preparar relatórios e cenários sem ordens"],revenue:["eventual rendimento de capital apenas após decisão humana informada"],guardrail:"Sem aconselhamento personalizado automático, custódia, ordens, trading, carteiras ou transferências. Não prometer retornos."},
  {id:"GRANTS-PARTNERSHIPS",name:"Bolsas, apoios e parcerias",lead:"ENT-005",support:["ENT-011","ENT-002","ENT-010","ENT-001"],tasks:["identificar programas públicos e privados","verificar elegibilidade e prazos","preparar candidaturas e orçamento","submeter apenas após aprovação"],revenue:["apoios e bolsas elegíveis","parcerias e patrocínios transparentes"],guardrail:"Não inventar elegibilidade, dados, resultados ou compromissos."}
]);

export function getCollaboratorDirectory() {
  return {
    collaborators:COLLABORATOR_ROLES.map(item=>({...item,work:[...item.work]})),
    workstreams:RESOURCE_WORKSTREAMS.map(item=>({...item,support:[...item.support],tasks:[...item.tasks],revenue:[...item.revenue]})),
    approvalRequired:true,
    externalExecution:false
  };
}
