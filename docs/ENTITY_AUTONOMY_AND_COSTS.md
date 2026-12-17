# RICCE — 12 entidades, autonomia e custos

## O que existe nesta versão
- As 12 entidades têm perfis próprios em `cloudflare/agents/profiles.js`: domínio, missão e regra de rigor.
- O registo `cloudflare/agents/registry.js` expõe as 12 como disponíveis no diálogo.
- O Worker gera as 12 perspectivas numa única chamada ao modelo IBM Granite 4.0 H Micro.
- Cada resposta é separada por ID ENT-001 a ENT-012 e apresentada individualmente.
- A sessão conserva contexto no browser; não existe memória persistente garantida.

## Independência: significado exacto
As entidades são identidades operacionais distintas, com instruções e perspectivas próprias. Nesta fase partilham o mesmo modelo e a mesma chamada de inferência para reduzir consumo. Não são 12 processos autónomos em execução permanente, não têm consciência própria e não trabalham em segundo plano.

## Internet e recursos
Esta versão não concede acesso geral à Internet, contas, credenciais, carteiras, pagamentos ou execução de código. Não cria rendimento automático nem procura explorar recursos de terceiros.
Uma fase posterior pode acrescentar pesquisa em fontes públicas autorizadas, cache de resultados e tarefas de investigação aprovadas, com lista de domínios permitidos, limites de pedidos, registo de actividade e revisão humana.

## Custos e limites
- Modelo: `@cf/ibm-granite/granite-4.0-h-micro`.
- Uma chamada de inferência por pergunta para as 12 perspectivas.
- O modelo tem preço por tokens/Neurons; não é universalmente gratuito.
- Workers AI tem uma alocação diária gratuita de 10.000 Neurons no Workers Free. Ao atingir limites, pedidos podem falhar. No Workers Paid, consumo acima da alocação gratuita é facturado.
- Não existem tarefas agendadas ou chamadas autónomas em segundo plano nesta versão.
- Antes de uso regular, confirmar que a conta está no plano Workers Free e monitorizar AI > Usage. Não activar Workers Paid nem métodos de pagamento com a expectativa de custo zero.

## Segurança
Nenhuma entidade pode autonomamente criar contas, enviar spam, minerar criptomoeda, contornar limites, aceder a sistemas sem autorização, publicar, enviar mensagens, gastar dinheiro ou celebrar contratos.
Qualquer acção externa futura exige aprovação humana explícita, permissões mínimas, orçamento máximo, logs e mecanismo de paragem.
