# SPEC-10 — Plano de implementação

**Situação do plano:** aprovado em 2026-12-19 por zzNICK, pela decisão do Nicolas de usar as recomendações (campo `Plano` da [ficha](README.md)). Nada aqui gera custo novo (D3).

## Visão geral

| Etapa | Itens da spec | Repositórios | Estimativa | Depende de |
|---|---|---|---|---|
| E01 Teste pelo OpenRouter, só configuração | critério 1 | infra | 3–4 h | — |
| E02 Provedor genérico por configuração | 1, 2 e critério 2 | backend, frontend, infra | 14–18 h | E01 |
| E03 Regra de dados por provedor | 3 e critério 3 | backend, frontend, infra | 12–16 h | E02 |
| E04 Agentes de código | 4 | infra | 4–6 h | SPEC-02 E01 (papéis) |
| E05 Métricas por provedor | 5 e critério 4 | backend | 6–8 h | SPEC-06 E07 (métricas) |

**Ordem e paralelismo:** E01 → E02 → E03 em sequência, porque mexem nos mesmos arquivos da Lugia (`LugiaProperties`, `LugiaServiceImpl`, `utils/lugia.ts`). A E04 pode andar junto, só na infra, depois que a SPEC-02 definir os papéis. A E05 espera a SPEC-06 ter métricas. Fora do MVP: a Lugia não está na venda.

## E01 — Teste pelo OpenRouter, só configuração

O OpenRouter já serve DeepSeek e Qwen, e cada pedido da Lugia já vai com `provider.data_collection: "deny"`. Escolher modelos gratuitos (`:free`) desses dois e ligá-los só por `LUGIA_MODELOS_OPENROUTER`, sem código. O OpenRouter é intermediário: um mesmo modelo pode ser servido por vários provedores, e o `data_collection` só trata de guarda e treino, não de onde roda. Por isso, antes de ligar, a conta do OpenRouter passa a ignorar os provedores com inferência na China, e o roteiro confere qual provedor respondeu (D1).

**Execução:** (em ordem; 🤖 IA entrega por PR, 👤 só uma pessoa faz; a execução para no primeiro 👤 pendente)

1. 🤖 `specs/SPEC-10-provedores-ia-chineses/teste-openrouter.md` na infra: os ids gratuitos de DeepSeek e Qwen conferidos na lista pública de modelos do OpenRouter, com os provedores que servem cada um e a sede deles; a lista de provedores a ignorar (os com inferência na China); o valor sugerido para a variável (nomes, sem chave); e o roteiro de teste (streaming, modo Automático, anexo recusado por quem não lê anexos, provedor que respondeu no registro de atividade da conta).
2. 👤 **Nicolas, no OpenRouter (configurações da conta):** incluir em provedores ignorados os da lista do passo 1. Não tem custo. Conferir: os provedores aparecem como ignorados, e na página de cada modelo escolhido resta ao menos um provedor fora da China. **Confirmado:** pendente
3. 👤 **Nicolas, no Railway (serviço do backend):** acrescentar os ids do passo 1 a `LUGIA_MODELOS_OPENROUTER`. Conferir: os modelos aparecem no seletor da Lugia, e uma pergunta recebe a resposta em streaming. **Confirmado:** pendente
4. 🤖 Registrar o resultado do roteiro (tempo da primeira palavra, erros e o provedor que respondeu) no mesmo arquivo.

**Aceite:** um modelo DeepSeek ou Qwen responde na Lugia em streaming, só por configuração (critério 1), e o registro de atividade mostra que respondeu um provedor fora da China.

## E02 — Provedor genérico por configuração

Hoje Groq, OpenRouter, Mistral e NVIDIA já herdam `LugiaChatCompletionsProvider` e repetem em 429/5xx por `LugiaSseHttp.postarComRetentativa`. Mesmo assim, cada provedor é uma classe com URL, chave e lista de modelos fixas, e o frontend tem o tipo `ProvedorIa` fechado. A etapa troca isso por uma lista em configuração.

- **Backend, OpenRouter:** `LUGIA_OPENROUTER_PROVEDORES_IGNORADOS` vai em `provider.ignore` de cada pedido, a mesma lista da E01. Assim a restrição não depende só da conta.
- **Backend:** `LUGIA_PROVEDORES_COMPATIVEIS`, uma lista JSON com `id`, `nome`, `baseUrl`, o nome da variável da chave, modelos, `leAnexos`, `gratuito` e `sede`. Um registro cria um provedor por item, com a mesma retentativa. Fica vazio por padrão. Não há modelo padrão no código. O `id` não pode repetir um provedor fixo, e uma `baseUrl` sem HTTPS é recusada na partida.
- **Frontend:** `ProvedorIa` aceita um id vindo do servidor, e o rótulo vem do `nome` em `/lugia/modelos`. Os rótulos fixos continuam para os provedores atuais.
- **Infra:** `suboperadores.md` da SPEC-20 diz que o provedor novo entra na lista no mesmo PR que o liga. A E02 documenta isso no guia da variável.
- Partes: backend (cerca de 300 linhas com testes) e frontend (cerca de 150), em PRs separados, nessa ordem.

**Execução:**

1. 🤖 Backend: `LugiaProperties`, um `LugiaProvedoresCompativeis` (registro), testes em `LugiaServiceImplTest` (provedor da lista aparece, conversa em streaming com servidor falso, 429 repete, id repetido e URL sem HTTPS recusados).
2. 🤖 Frontend: `utils/lugia.ts` e o seletor, com teste do rótulo vindo do servidor; novidade na tela inicial (`policies/novidades.md`).

**Aceite:** num teste, um segundo provedor compatível entra só pela lista, sem classe nova, e responde em streaming (critério 2).

## E03 — Regra de dados por provedor

A Lugia recebe dados pessoais (Financeiro, Casamento, anexos, cadernos abertos). Cada provedor ganha a marca `dadosPessoais` (`sim` ou `nao`). Um provedor marcado `nao` some do seletor e sai da cadeia do Automático quando a conversa tem anexo ou contexto de módulo sensível (P3). O modo agente continua só com o provedor atual. Um ADR na infra registra a regra.

**Execução:**

1. 🤖 Backend: a marca na configuração (padrão `sim` para os provedores fixos, que já estão na lista de suboperadores), o filtro em `LugiaServiceImpl` na escolha e na cadeia do Automático, e uma recusa clara se alguém forçar o provedor por id. Testes em `LugiaServiceImplTest`.
2. 🤖 Frontend: o seletor esconde o provedor e mostra o motivo quando a conversa tem anexo.
3. 🤖 Infra: ADR da política de dados por provedor e a coluna nova em `specs/SPEC-20-privacidade-lgpd/suboperadores.md`.

**Aceite:** os testes cobrem: com anexo, o provedor `nao` some da escolha e da cadeia; sem anexo e fora de módulo sensível, ele aparece; o modo agente não muda (critério 3).

## E04 — Agentes de código

Documentar na infra como usar esses modelos no OpenCode: Ollama local com `qwen2.5-coder` (sem custo e sem enviar código para fora) ou um provider do OpenCode pelo OpenRouter gratuito. Dizer quais papéis da SPEC-02 podem usá-los (P5).

**Execução:**

1. 🤖 `docs/agentes/modelos-abertos.md` na infra e a tabela de papéis, ligada às definições da SPEC-02 E01.

**Aceite:** o guia diz como configurar cada caminho, quais papéis podem usar e o que nunca vai para fora (segredos, dados de clientes).

## E05 — Métricas por provedor

Com as métricas da SPEC-06 E07, contar por provedor: latência da primeira palavra, erros e pedidos. O custo é zero enquanto valerem só os gratuitos (D3).

**Execução:**

1. 🤖 Backend: as medidas em `LugiaServiceImpl` e no registro de provedores, com teste.

**Aceite:** os provedores novos aparecem nas métricas por provedor (critério 4).

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-10-e01-openrouter` |
| E02 | `feature-spec-10-e02-provedor-generico` |
| E03 | `feature-spec-10-e03-regra-dados` |
| E04 | `docs-spec-10-e04-agentes-codigo` |
| E05 | `feature-spec-10-e05-metricas` |

## Riscos

- **Modelo gratuito some ou muda de id:** os ids ficam só na variável. A E01 registra a data da conferência.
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
