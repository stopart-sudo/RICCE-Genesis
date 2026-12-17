# RICCE Habitat Digital — Cloudflare Workers AI

## Objetivo
Interface web experimental para iniciar uma sessão de diálogo sequencial entre as 12 identidades operacionais do RICCE.

## Execução
- Worker nativo JavaScript, sem FastAPI nem servidor Python.
- Cloudflare Workers AI através do binding `AI`.
- Modelo inicial: `@cf/meta/llama-3.1-8b-instruct`.
- Uma ronda: 12 intervenções sequenciais e uma síntese.
- A página recebe e apresenta cada intervenção à medida que a entidade responde, através de um fluxo NDJSON.
- O utilizador pode colocar qualquer pergunta ou tema no campo da página; as 12 identidades respondem sequencialmente e a última chamada produz uma síntese.

## Configuração
O ficheiro `wrangler.toml` declara o binding Workers AI. Na Cloudflare, confirmar que Workers AI está disponível na conta e que o deployment usa este ficheiro de configuração.

## Limites e segurança
- Esta implementação é experimental e ainda não foi executada nem validada na conta Cloudflare.
- A rota de diálogo é pública e ainda não tem autenticação nem rate limiting robusto. Não a publicar em produção aberta antes de acrescentar protecção contra abuso.
- O modelo, a disponibilidade e a quota gratuita dependem dos termos e limites vigentes da Cloudflare.
- Não há memória persistente nesta versão.
- As entidades são papéis operacionais mediados por um modelo, não agentes conscientes independentes.
- Não existem ferramentas externas, navegação web, publicação, mensagens ou transacções.
