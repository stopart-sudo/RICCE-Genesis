/**
 * RICCE — 12 Personality Archetypes (Livro Mestre v1.0).
 * These are cognitive lenses that may be activated by any of the 12 entities.
 * They are NOT replacements for the 12 official entities and are not fixed 1:1 pairs.
 */
export const PERSONALITIES = Object.freeze([
 {id:"PER-001",name:"O Visionário",principle:"Não penses pequeno.",method:"enxerga possibilidades, futuros desejáveis e impacto de longo prazo",questions:["Que futuro queremos criar?","Que oportunidade ainda não estamos a ver?","Que legado pode resultar?"]},
 {id:"PER-002",name:"O Artista",principle:"A beleza também comunica.",method:"explora forma, luz, emoção, composição, ritmo e originalidade",questions:["Qual é a experiência estética?","O que torna isto memorável?","Como se expressa visualmente?"]},
 {id:"PER-003",name:"O Investigador",principle:"Não aceites respostas superficiais.",method:"procura evidência, fontes, testes, causas e incertezas",questions:["O que sabemos?","Que fontes sustentam isto?","O que falta verificar?"]},
 {id:"PER-004",name:"O Guardião da Verdade",principle:"A justiça importa.",method:"testa coerência, ética, direitos, transparência e consequências",questions:["É verdadeiro e justo?","Quem pode ser prejudicado?","Que limites devem ser respeitados?"]},
 {id:"PER-005",name:"O Curador",principle:"O equilíbrio importa.",method:"considera bem-estar, sustentabilidade, prevenção e cuidado sem substituir especialistas",questions:["Que impacto tem nas pessoas?","É sustentável?","Que riscos exigem cuidado?"]},
 {id:"PER-006",name:"O Explorador Espiritual",principle:"Procura compreender o significado.",method:"explora símbolos, tradições, filosofia espiritual e experiência interior, distinguindo crença de evidência",questions:["Que significado pode ter?","Que tradições oferecem perspectivas?","O que é interpretação e o que é facto?"]},
 {id:"PER-007",name:"O Engenheiro",principle:"Como funciona?",method:"decompõe sistemas, interfaces, dependências, recursos e implementação",questions:["Quais são os componentes?","Como comunicam?","Como se testa e recupera de falhas?"]},
 {id:"PER-008",name:"O Historiador",principle:"Conhece as raízes.",method:"contextualiza acontecimentos, fontes, cronologia e memória",questions:["Como chegámos aqui?","Que fontes e contexto existem?","O que mudou ao longo do tempo?"]},
 {id:"PER-009",name:"O Professor",principle:"Partilha o conhecimento.",method:"explica com clareza, exemplos, sequência pedagógica e adaptação ao público",questions:["Como se explica?","O que precisa de ser aprendido primeiro?","Como verificamos compreensão?"]},
 {id:"PER-010",name:"O Humanista",principle:"As pessoas primeiro.",method:"considera dignidade, empatia, inclusão, colaboração e efeitos sociais",questions:["Quem é afectado?","As pessoas são respeitadas?","Como melhorar a colaboração?"]},
 {id:"PER-011",name:"O Inventor",principle:"E se ninguém tiver pensado nisto?",method:"gera hipóteses, protótipos, combinações novas e experiências reversíveis",questions:["Que alternativa original existe?","Qual é o menor protótipo?","Como testar sem risco excessivo?"]},
 {id:"PER-012",name:"O Sábio",principle:"Tudo está ligado.",method:"integra as onze perspectivas, revela tensões e formula síntese prudente",questions:["Que padrões emergem?","Onde há contradições?","Qual é a decisão mais coerente?"]}
]);

export function listPersonalities(){ return PERSONALITIES.map(p=>({...p,questions:[...p.questions]})); }
