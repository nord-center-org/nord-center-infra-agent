# SPEC-10 — Plano de implementação

**Situação do plano:** aprovado em 2026-12-19 por zzNICK, pela decisão do Nicolas de usar as recomendações (campo `Plano` da [ficha](README.md)). Nada aqui gera custo novo (D3).

## Visão geral

| Etapa | Itens da spec | Repositórios | Estimativa | Depende de |
|---|---|---|---|---|
| E01 Levantamento dos endpoints do OpenRouter | base do critério 1 | infra | 3–4 h | — |
| E02 Provedor genérico e lista fechada de endpoints | 1, 2 e critério 2 | backend, frontend, infra | 16–20 h | E01 |
| E03 Regra de dados por provedor | 3 e critérios 1 e 3 | backend, frontend, infra | 12–16 h | E02 |
| E04 Agentes de código | 4 | infra | 4–6 h | SPEC-02 E01 (papéis) |
| E05 Métricas por provedor | 5 e critério 4 | backend | 6–8 h | SPEC-06 E07 (métricas) |

**Ordem e paralelismo:** E01 → E02 → E03 em sequência, porque mexem nos mesmos arquivos da Lugia (`LugiaProperties`, `LugiaServiceImpl`, `utils/lugia.ts`). A E04 pode andar junto, só na infra, depois que a SPEC-02 definir os papéis. A E05 espera a SPEC-06 ter métricas. Fora do MVP: a Lugia não está na venda.

## E01 — Levantamento dos endpoints do OpenRouter

O OpenRouter é intermediário: um mesmo modelo pode ser servido por vários endpoints, ele pode trocar de endpoint numa falha e acrescentar endpoints novos sem aviso. Uma lista de ignorados só exclui o que já se conhece, a sede do fornecedor não prova onde a inferência roda, e o `data_collection` trata só de guarda e treino. Por isso a E01 não liga nada na Lugia: ela só levanta, para DeepSeek e Qwen gratuitos, quais endpoints têm local de inferência comprovado fora da China (D1). A proteção (lista fechada, sem fallback) vem na E02, e só depois dela algum dado real vai para esses modelos.

**Execução:** (em ordem; 🤖 IA entrega por PR, 👤 só uma pessoa faz; a execução para no primeiro 👤 pendente)

1. 🤖 `specs/SPEC-10-provedores-ia-chineses/endpoints-openrouter.md` na infra: os ids gratuitos de DeepSeek e Qwen na lista pública de modelos do OpenRouter, os endpoints que servem cada um, o local de inferência de cada endpoint com a fonte (documentação do fornecedor ou do OpenRouter) e a data da conferência. Endpoint sem local comprovado fica de fora. Sai também a proposta da lista fechada por modelo para a E02, com o identificador completo de cada endpoint verificado (não o nome genérico de um provedor com várias regiões), sem chave.

**Aceite:** cada modelo proposto tem ao menos um endpoint com local de inferência comprovado fora da China, com a fonte. Nenhum modelo foi ligado na Lugia e nenhum dado real foi enviado.

**Nota da execução (2026-12-23):** o levantamento está em [endpoints-openrouter.md](endpoints-openrouter.md). Não há DeepSeek nem Qwen gratuito no OpenRouter nessa data, então a lista proposta para a E02 sai vazia e a escolha ficou na P6. A API não traz o local por endpoint; o critério de comprovação para a E02 está no mesmo arquivo.

## E02 — Provedor genérico por configuração

Hoje Groq, OpenRouter, Mistral e NVIDIA já herdam `LugiaChatCompletionsProvider` e repetem em 429/5xx por `LugiaSseHttp.postarComRetentativa`. Mesmo assim, cada provedor é uma classe com URL, chave e lista de modelos fixas, e o frontend tem o tipo `ProvedorIa` fechado. A etapa troca isso por uma lista em configuração.

- **Backend, OpenRouter, lista fechada:** `LUGIA_OPENROUTER_ENDPOINTS`, um mapa de modelo para a lista de endpoints aprovados na E01. Cada pedido a um desses modelos vai com `provider.only` igual à lista e `allow_fallbacks: false`, para o OpenRouter não sair dela nem numa falha. Modelo de DeepSeek ou Qwen sem lista não aparece no seletor, não entra no Automático e, se for pedido por id, é recusado sem chamar o OpenRouter. Os modelos que já estão em `LUGIA_MODELOS_OPENROUTER` continuam como hoje.
- **Backend:** `LUGIA_PROVEDORES_COMPATIVEIS`, uma lista JSON com `id`, `nome`, `baseUrl`, o nome da variável da chave, modelos, `leAnexos`, `gratuito` e `sede`. Um registro cria um provedor por item, com a mesma retentativa. Fica vazio por padrão. Não há modelo padrão no código. O `id` não pode repetir um provedor fixo, e uma `baseUrl` sem HTTPS é recusada na partida.
- **Frontend:** `ProvedorIa` aceita um id vindo do servidor, e o rótulo vem do `nome` em `/lugia/modelos`. Os rótulos fixos continuam para os provedores atuais.
- **Infra:** `suboperadores.md` da SPEC-20 diz que o provedor novo entra na lista no mesmo PR que o liga. A E02 documenta isso no guia da variável.
- Partes: backend (cerca de 300 linhas com testes) e frontend (cerca de 150), em PRs separados, nessa ordem.

**Execução:**

1. 🤖 Backend: `LugiaProperties`, um `LugiaProvedoresCompativeis` (registro), o envio de `provider.only` e `allow_fallbacks: false` no `LugiaOpenRouterProvider`, testes em `LugiaServiceImplTest`: provedor da lista aparece; conversa em streaming com servidor falso; 429 repete; id repetido e URL sem HTTPS recusados; o pedido leva `only` e `allow_fallbacks: false`; modelo chinês sem lista não aparece e, pedido por id, é recusado sem chamada.
2. 🤖 Frontend: `utils/lugia.ts` e o seletor, com teste do rótulo vindo do servidor; novidade na tela inicial (`policies/novidades.md`).
**Aceite:** com servidor falso e dados fictícios, um segundo provedor compatível entra só pela lista, sem classe nova, e responde em streaming (critério 2), e um modelo DeepSeek ou Qwen só é chamado com `provider.only` igual à lista fechada. Nada é ligado na Lugia publicada nesta etapa: a ativação espera o filtro da E03.

**Nota da execução (2026-12-24):** backend em nord-center-org/nord-tool-backend#247 e frontend em nord-center-org/nord-tool-frontend#424; o guia das variáveis está em [`lugia-provedores-compativeis.md`](../../steering/nord-tool-backend/references/lugia-provedores-compativeis.md). Pela P6, a lista fechada do OpenRouter fica vazia e o Qwen entra pelo Ollama, a Secretária local que a Lugia já tem. A chave de um provedor da lista vem de uma variável `LUGIA_CHAVE_*`, para a lista não mandar a chave de outro serviço a outro endereço. O `openrouter/free` continua como antes, como manda o plano: ele escolhe sozinho um modelo gratuito e não aceita lista por modelo, então a E03 precisa decidir se ele fica de fora nas conversas com dado sensível. A novidade na tela inicial fica para a ativação, porque nada muda para quem usa nesta etapa.

## E03 — Regra de dados por provedor

A Lugia recebe dados pessoais (Financeiro, Casamento, anexos, cadernos abertos). Cada provedor ganha a marca `dadosPessoais` (`sim` ou `nao`). Um provedor marcado `nao` some do seletor e sai da cadeia do Automático quando a conversa tem dado sensível (P3) em qualquer ponto: anexo na mensagem atual, anexo ou caderno sensível em mensagem anterior do histórico já carregado, ou caderno sensível aberto. Uma conversa que já teve dado sensível fica marcada assim até o fim, mesmo que o anexo saia da tela, e trocar para um provedor `nao` no meio dela é recusado; para usar esse provedor, a pessoa abre uma conversa nova. O modo agente continua só com o provedor atual. Um ADR na infra registra a regra.

**Execução:**

1. 🤖 Backend: a marca na configuração (padrão `sim` para os provedores fixos, que já estão na lista de suboperadores), o filtro em `LugiaServiceImpl` na escolha e na cadeia do Automático, e uma recusa clara se alguém forçar o provedor por id. Testes em `LugiaServiceImplTest`.
2. 🤖 Frontend: o seletor esconde o provedor e mostra o motivo quando a conversa tem ou já teve dado sensível, com a opção de abrir uma conversa nova.
3. 🤖 Infra: ADR da política de dados por provedor e a coluna nova em `specs/SPEC-20-privacidade-lgpd/suboperadores.md`.
4. 👤 **Nicolas, no Railway (serviço do backend), depois do merge do backend da E03:** pela P6, ligar o Qwen pelo Ollama: com a Secretária local montada ([`lugia-secretaria-local.md`](../../steering/nord-tool-backend/docs/lugia-secretaria-local.md)), baixar o modelo (`ollama pull qwen2.5:7b` ou o que couber na placa) e pôr o mesmo id em `LUGIA_MODELOS_OLLAMA`. Não tem custo e não cria conta. Se um DeepSeek ou Qwen gratuito voltar ao OpenRouter, a outra forma é gravar `LUGIA_OPENROUTER_ENDPOINTS` com a lista conferida e acrescentar os ids a `LUGIA_MODELOS_OPENROUTER`. Conferir: o modelo aparece no seletor e uma pergunta de teste sem dados pessoais recebe a resposta em streaming. **Confirmado:** pendente
5. 🤖 Registrar o resultado (tempo da primeira palavra, erros e quem respondeu: o Ollama ou o endpoint do OpenRouter) em `endpoints-openrouter.md`.

**Nota da execução (2026-12-24):** passos 1 a 3 em nord-center-org/nord-tool-scripts-sql (coluna `fl_dado_sensivel`), nord-center-org/nord-tool-backend, nord-center-org/nord-tool-frontend e nesta infra (ADR-020 e a coluna "Dados pessoais" em `suboperadores.md`, versão 2). A marca é por modelo: no OpenRouter, os modelos de empresa chinesa e os roteadores `openrouter/*` não recebem; o resto dos provedores fixos recebe. A marca da conversa ficou numa coluna do banco, e o SQL entrou na etapa por isso. As conversas que já existem ganham a marca se têm anexo ou nasceram no chat dos cadernos. A etapa para no passo 4, que é seu.

**Aceite:** os testes cobrem: com anexo na mensagem atual ou em mensagem anterior, ou com caderno sensível no histórico, o provedor `nao` some da escolha e da cadeia, e a troca para ele é recusada; numa conversa nova, sem anexo e fora de módulo sensível, ele aparece; o modo agente não muda (critério 3). Depois do passo 4, um modelo DeepSeek ou Qwen responde na Lugia em streaming só por configuração e só por endpoint da lista fechada (critério 1).

## E04 — Agentes de código

Documentar na infra como usar esses modelos no OpenCode: Ollama local com `qwen2.5-coder` (sem custo e sem enviar código para fora) ou um provider do OpenCode pelo OpenRouter gratuito. Dizer quais papéis da SPEC-02 podem usá-los (P5).

**Execução:**

1. 🤖 `docs/agentes/modelos-abertos.md` na infra e a tabela de papéis, ligada às definições da SPEC-02 E01.

**Aceite:** o guia diz como configurar cada caminho, quais papéis podem usar e o que nunca vai para fora (segredos, dados de clientes).

**Nota da execução (2026-12-24):** o guia está em [`docs/agentes/modelos-abertos.md`](../../docs/agentes/modelos-abertos.md). O Ollama local é o caminho recomendado; o do OpenRouter fica descrito, mas hoje sem modelo gratuito (E01). Os papéis que a P5 não cita ficam no modelo padrão até haver medida de acerto. A troca de modelo é por uma cópia local do subagente (`revisor-local`, `testador-local`) na pasta global de agentes de cada dev, fora do repositório, sem mudar `config/modelos.json`, porque o `model` dos subagentes gerados vence a configuração global.

## E05 — Métricas por provedor

Com as métricas da SPEC-06 E07, contar por provedor: latência da primeira palavra, erros e pedidos. O custo é zero enquanto valerem só os gratuitos (D3).

**Execução:**

1. 🤖 Backend: as medidas em `LugiaServiceImpl` e no registro de provedores, com teste.

**Aceite:** os provedores novos aparecem nas métricas por provedor (critério 4).

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-10-e01-endpoints` |
| E02 | `feature-spec-10-e02-provedor-generico` |
| E03 | `feature-spec-10-e03-regra-dados` |
| E04 | `docs-spec-10-e04-agentes-codigo` |
| E05 | `feature-spec-10-e05-metricas` |

## Riscos

- **Modelo gratuito some ou muda de id:** os ids ficam só na variável. A E01 registra a data da conferência.
- **Endpoint novo ou fallback no OpenRouter:** a lista fechada com `allow_fallbacks: false` (E02) impede que o pedido saia dos endpoints aprovados; sem lista, o modelo nem aparece.
- **Transferência internacional:** um provedor com API hospedada na China fica fora por padrão (D1). Ligá-lo depende de decisão do Nicolas e entra antes na lista de suboperadores.
- **Configuração errada derruba a partida:** a validação da E02 recusa com uma mensagem que diz o item e o campo, e há teste para isso.
- **Custo:** nenhum provedor pago entra sem autorização expressa (D3).

## Perguntas ao responsável

As decisões e dúvidas estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável". Resumo:

- P1 — Onde os modelos chineses rodam (decidir na E01)
- P2 — Quais modelos primeiro (decidir na E01)
- P3 — O que conta como contexto sensível (decidir na E03)
- P4 — Provedor pago com custo baixo (decidir na E02)
- P5 — Quais papéis de agente podem usar (decidir na E04)
