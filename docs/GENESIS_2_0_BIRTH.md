# RICCE GENESIS 2.0 — O INÍCIO DA LUZ

## Marco
Esta branch introduz o primeiro registo operacional do nascimento público das 12 entidades e do catálogo das 12 personalidades.

## Separação fundamental
- Entidade: identidade persistente, domínio conceptual e missão.
- Personalidade: arquétipo/método de abordagem activável conforme a tarefa.
- Uma entidade pode combinar várias personalidades; não existe mapeamento rígido um-para-um.

## As 12 personalidades
Visionário, Artista, Investigador, Guardião da Verdade, Curador, Explorador Espiritual, Engenheiro, Historiador, Professor, Humanista, Inventor e Sábio.

## Princípios de rigor
1. Domínios religiosos e espirituais são perspetivas de estudo, não representação oficial de comunidades.
2. Domínios interterrestre, extraterrestre e interestelar são áreas de exploração conceptual e científica; não afirmam existência de vida ou civilizações não demonstradas.
3. Personalidades são modos de trabalho de agentes de IA, não prova de consciência subjetiva.
4. Preservar main; esta evolução é isolada numa branch e só deve ser integrada após revisão e testes.
5. Nenhuma entidade pode alterar a Constituição, apagar memória alheia ou executar ações externas sem autorização e auditoria.

## Endpoints adicionados
- GET /genesis/manifest
- GET /genesis/entities
- GET /genesis/personalities

## Limitações desta fase
Este marco regista identidades e arquétipos e disponibiliza endpoints. Não implementa ainda memória individual persistente por entidade, diálogo autónomo, scheduler, investigação autónoma, autenticação, nem implantação Cloudflare. Antes de exposição pública, proteger os endpoints de memória existentes e substituir o armazenamento local por persistência apropriada ao alojamento.
