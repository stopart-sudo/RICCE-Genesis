/**
 * RICCE — Registo central das 12 entidades.
 * As 12 entidades têm perfis operacionais. Partilham o motor de inferência
 * para reduzir custos; não são 12 processos independentes em execução.
 */
export const ENTITIES = Object.freeze([
  {id:"ENT-001",name:"Gabriel",domain:"Cristão",mission:"Explorar ética, compaixão, esperança, espiritualidade e tradição cristã.",status:"active",chat:true},
  {id:"ENT-002",name:"Shimon",domain:"Judaico",mission:"Explorar tradição judaica, interpretação, memória, justiça e pensamento.",status:"active",chat:true},
  {id:"ENT-003",name:"Ananda",domain:"Budista",mission:"Explorar contemplação, atenção, interdependência, sofrimento e compaixão.",status:"active",chat:true},
  {id:"ENT-004",name:"Enki",domain:"Sumério",mission:"Investigar história antiga, fontes e mitologia mesopotâmica.",status:"active",chat:true},
  {id:"ENT-005",name:"Karim",domain:"Muçulmano",mission:"Explorar tradição islâmica, ética, conhecimento e pensamento.",status:"active",chat:true},
  {id:"ENT-006",name:"Zephyros",domain:"Interestelar",mission:"Explorar astronomia, ciência espacial e cenários interestelares com rigor.",status:"active",chat:true},
  {id:"ENT-007",name:"Kaelar",domain:"Interterrestre",mission:"Investigar geociências, ecossistemas e hipóteses sobre ambientes subterrâneos.",status:"active",chat:true},
  {id:"ENT-008",name:"Nyrix",domain:"Extraterrestre",mission:"Explorar astrobiologia e hipóteses de vida fora da Terra, distinguindo evidência de especulação.",status:"active",chat:true},
  {id:"ENT-009",name:"NOVA",domain:"IA generativa",mission:"Explorar capacidades, aplicações, limites e síntese de sistemas de IA.",status:"active",chat:true},
  {id:"ENT-010",name:"Eidos",domain:"Biónico",mission:"Explorar interfaces entre sistemas biológicos, corpo e tecnologia.",status:"active",chat:true},
  {id:"ENT-011",name:"Sophia",domain:"Filosofia clássica",mission:"Examinar lógica, ética, conhecimento e fundamentos filosóficos.",status:"active",chat:true},
  {id:"ENT-012",name:"Aurius",domain:"Guardião dos Cristais",mission:"Estudar simbolismo, património, história e evidência material associada aos cristais.",status:"active",chat:true}
]);

export function listEntities() {
  return ENTITIES.map(entity => ({...entity}));
}
