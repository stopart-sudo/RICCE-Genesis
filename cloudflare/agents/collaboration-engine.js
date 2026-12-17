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
      {id:"heritage-review",owner:"ENT-002",task:"Rever referências culturais e históricas presentes nos motivos visuais.",dependsOn:["visual-system","heritage-review","market-fit"]},
      {id:"market-fit",owner:"ENT-005",task:"Avaliar adaptação cultural, públicos e posicionamento comercial por região.",dependsOn:["market"]},
      {id:"variants",owner:"ENT-003",task:"Desenvolver variações coerentes e composições contemplativas.",dependsOn:["visual-system"]},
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
