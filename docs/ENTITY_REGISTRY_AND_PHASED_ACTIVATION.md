# RICCE — Registo das 12 entidades e activação faseada

**Estado desta fase:** catálogo das 12 identidades preparado; apenas ENT-001 Gabriel está activo.

## Registo operacional

| ID | Entidade | Domínio | Estado |
|---|---|---|---|
| ENT-001 | Gabriel | Cristão | Activo |
| ENT-002 | Shimon | Judaico | Preparado / inactivo |
| ENT-003 | Ananda | Budista | Preparado / inactivo |
| ENT-004 | Enki | Sumério | Preparado / inactivo |
| ENT-005 | Karim | Muçulmano | Preparado / inactivo |
| ENT-006 | Zephyros | Interestelar | Preparado / inactivo |
| ENT-007 | Kaelar | Interterrestre | Preparado / inactivo |
| ENT-008 | Nyrix | Extraterrestre | Preparado / inactivo |
| ENT-009 | NOVA | IA generativa | Preparado / inactivo |
| ENT-010 | Eidos | Biónico | Preparado / inactivo |
| ENT-011 | Sophia | Filosofia clássica | Preparado / inactivo |
| ENT-012 | Aurius | Guardião dos Cristais | Preparado / inactivo |

## Contrato técnico

- `GET /api/entities` devolve o catálogo, estado e capacidade de diálogo.
- `GET /api/entities/gabriel` devolve o perfil de Gabriel.
- `POST /api/entities/gabriel/message` é o único endpoint de inferência activo e exige `GABRIEL_ACCESS_TOKEN`.
- Não existem endpoints de resposta para as outras onze entidades.
- A UI mostra as doze identidades e assinala claramente que só Gabriel está activo.
- A activação de cada entidade futura exige perfil próprio, revisão de segurança, testes e autorização de publicação.

## Evolução de Gabriel — versão 1.1.0

- Maior rigor na distinção entre factos, doutrina, interpretação, hipótese e reflexão.
- Análise de pressupostos, argumentos e objecções sem revelar raciocínio interno privado.
- Melhor tratamento de divergências entre tradições cristãs.
- Memória de sessão opcional através de KV; sem binding KV, a memória persistente permanece desligada.
- Sem navegação autónoma, ferramentas externas, publicação, mensagens ou transacções nesta fase.

## Limites de validação

O código está registado numa branch de desenvolvimento. A integração, testes de execução, configuração dos secrets/bindings e implantação Cloudflare continuam pendentes. Não assumir disponibilidade do modelo nem custo zero de Workers AI.
