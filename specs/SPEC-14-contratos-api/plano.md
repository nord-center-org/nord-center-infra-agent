# SPEC-14 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Contratos da API previsíveis: um formato único de erro, um catálogo dos `cdErro`, o OpenAPI publicado com a comparação de contrato no PR, convenções de lista e, módulo a módulo, a revisão do que cada rota devolve. A documentação das funcionalidades ficou na SPEC-24, e esta spec parte das fichas dela. O backend fica com a Helena; o tratamento do erro no front, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), linha 11). Cada um revisa as etapas do outro.

O ponto de partida é bom: o `GlobalExceptionHandler` já devolve uma mensagem pública com `cdErro` e `idCorrelacao` (24 códigos no código hoje), o front já tem `ApiError` com `cdErro` e um `ErrorBoundary`, e o `develop` do backend já está no Spring Boot 4.2.1, que tem o `ProblemDetail` nativo. O formato é próprio (`ApiResponseBody`), sem catálogo, o springdoc está desligado nos perfis publicados e não há paginação padrão.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Formato único de erro (Problem Details) | base 1 | backend | Helena | 10–14 h | P1 |
| E02 Catálogo dos `cdErro` | base 1, aceite 4 | backend, infra | Helena | 6–8 h | E01 |
| E03 Tratamento do erro no front | base 2 | frontend | Bento | 10–14 h | E01 |
| E04 OpenAPI publicado e comparação de contrato | base 3 | backend | Helena | 12–16 h | E01, P2 |
| E05 Convenções de lista | base 4 | backend | Helena | 6–8 h | E04 |
| E06 Passada por módulo: vistoria e entrega | por funcionalidade | backend, frontend | Helena | 8–12 h | E02 a E05, P3 |
| E07 Passada por módulo: cronograma e planejamento | por funcionalidade | backend, frontend | Helena | 6–10 h | E06 |
| E08 Passada por módulo: Financeiro | por funcionalidade | backend, frontend | Helena | 8–12 h | E06 |
| E09 Passada pelos demais módulos | por funcionalidade | backend, frontend | Helena | 16–24 h | E06 |
| E10 Fechamento: OpenAPI no checklist do PR | fechamento | infra | Helena | 3–4 h | E04 |

**Total:** 85 a 122 horas, um pouco acima do prazo da spec (72 a 104 horas), porque o tratamento do erro no front virou uma etapa própria.

**Ordem e paralelismo.**

```text
E01 ──► E02 ──┐
  ├──► E03 ───┤
  └──► E04 ──► E05 ──┴──► E06 ──► E07, E08, E09
         └──► E10
```

- **E01 a E03** são a base comum do MVP (itens 1 e 2 da spec).
- **E06 a E09** repetem a mesma sequência por módulo. Cada passada vem logo depois da migração do módulo na SPEC-09, quando ela já tiver acontecido, para não mexer duas vezes nos mesmos arquivos (D2).
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-03 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: backend → frontend → infra; quando a resposta muda de forma, o front sai no mesmo dia que o backend.

## E01 — Formato único de erro (Problem Details)

**O que fazer:** o `GlobalExceptionHandler` passa a responder `application/problem+json` (RFC 9457, pelo `ProblemDetail` do Spring), com `type`, `title`, `status` e `detail`, mais `cdErro`, `idCorrelacao` e a lista `campos` nos erros de validação. Todo erro previsível tem o seu 4xx; o 500 fica só para o inesperado, com a captura de erros da SPEC-06. Durante a transição, a resposta de erro mantém também os campos de hoje (`nrStatus` e `txMensagem`), para o front e o app Android já instalados continuarem lendo (P1).

**Execução:**

1. 🤖 Handler, exceções e testes de cada tipo de erro, com os campos antigos mantidos na transição.

**Aceite:** critério 3 da spec, no backend: um erro inesperado responde com o código de correlação, e o mesmo código está no log.

## E02 — Catálogo dos `cdErro`

**O que fazer:** os `cdErro` passam para um lugar só no backend, com a mensagem padrão de cada um. Um teste falha quando aparece um código fora do catálogo. O catálogo publicado vai para a infra, gerado a partir do código.

**Execução:**

1. 🤖 Catálogo e teste no backend, e a página do catálogo na infra.

**Aceite:** critério 4 da spec, na parte do catálogo: o catálogo de `cdErro` está publicado.

## E03 — Tratamento do erro no front

**O que fazer:** o `apiClient` lê o formato novo e, na transição, também o antigo; uma mensagem amigável por `cdErro`, com "Tentar de novo" e o código de correlação; o `ErrorBoundary` de hoje vira a tela padrão de erro; nenhuma mensagem técnica crua aparece na tela.

**Execução:**

1. 🤖 `apiClient`, mapa de mensagens, tela padrão e testes.

**Aceite:** critério 3 da spec pela tela: um erro inesperado mostra a mensagem padrão com o código de correlação.

## E04 — OpenAPI publicado e comparação de contrato

**O que fazer:** o CI do backend gera o `openapi.json` a cada PR e a cada merge. A documentação fica no próprio backend de `develop`, só para ADM logado, sem hospedagem nova (P2). A comparação de contrato roda no PR contra o `openapi.json` de `develop` e falha numa quebra, que só passa com `/api/v2` ou com o aviso explícito no PR.

**Execução:**

1. 🤖 Geração no CI, rota da documentação para ADM no perfil de `develop` e o job de comparação no `pipeline-dev.yml`, com teste de que a rota não abre sem login.
2. 👤 **Nicolas (dono):** incluir o job de comparação de contrato entre os checks obrigatórios do ruleset de `develop` do backend (SPEC-01 E02). Conferir: o check aparece como obrigatório no ruleset. **Confirmado:** pendente

**Aceite:** critério 1 da spec, na parte da comparação: um PR que remove um campo de resposta falha.

## E05 — Convenções de lista

**O que fazer:** um padrão de lista com `page` e `size` e um máximo fixo no servidor, ordenação só por enum e a compressão de resposta ligada (`server.compression`). As listagens de cada módulo passam para o padrão nas E06 a E09, junto com o front de cada uma.

**Execução:**

1. 🤖 Tipo de página, leitura dos parâmetros com o máximo, ordenação por enum, compressão e testes.

**Aceite:** um `size` acima do máximo é cortado no máximo; uma ordenação fora do enum é recusada com 4xx.

## E06 — Passada por módulo: vistoria e entrega

**O que fazer:** a sequência da spec no primeiro módulo vendido (P3): anotar os controllers (resumo, permissão `módulo:nível`, exemplos e erros, por `@Tag`); comparar os campos devolvidos com os usados no front; criar DTO de resumo e de detalhe e tirar campos internos; paginar as listagens; trocar as exceções para o formato único; e atualizar a ficha, o contexto e a collection da funcionalidade na infra (SPEC-24). O tamanho médio das respostas das listagens é medido antes e depois.

**Execução:**

1. 🤖 Backend e front do módulo, com a medição no PR.

**Aceite:** critério 2 da spec no módulo: nenhuma rota devolve entidade, toda listagem é paginada e o tamanho médio caiu.

## E07 — Passada por módulo: cronograma e planejamento

**O que fazer:** a mesma sequência no cronograma semanal, equipe, medições e Escadinha.

**Execução:**

1. 🤖 Backend e front do módulo, com a medição no PR.

**Aceite:** critério 2 da spec no módulo.

## E08 — Passada por módulo: Financeiro

**O que fazer:** a mesma sequência no Financeiro (lançamentos, conta do mês, investimentos e projeção) e na Caixinha. Hoje dois controllers recebem objetos de `domain` como filtro (`FinanceiroFiltro` e `CaixinhaFiltro`); eles passam a receber um formulário próprio.

**Execução:**

1. 🤖 Backend e front do módulo, com a medição no PR.

**Aceite:** critério 2 da spec no módulo.

## E09 — Passada pelos demais módulos

**O que fazer:** a mesma sequência nos módulos restantes, um PR por módulo, na ordem do mapa de contextos da SPEC-09.

**Execução:**

1. 🤖 Um PR por módulo, com a medição em cada um.

**Aceite:** critérios 1, 2 e 4 da spec em todos os módulos.

## E10 — Fechamento: OpenAPI no checklist do PR

**O que fazer:** o checklist de PR da SPEC-01 passa a pedir o OpenAPI atualizado quando um endpoint muda; a ficha, o contexto e a collection continuam cobrados pela SPEC-24.

**Execução:**

1. 🤖 Checklist e policy no `nord-center-infra-agent`.

**Aceite:** o modelo de PR do backend tem o item, e a comparação de contrato da E04 cobra o mesmo no CI.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-14-e01-problem-details` |
| E02 | `feature-spec-14-e02-catalogo-erros` |
| E03 | `feature-spec-14-e03-erro-front` |
| E04 | `ci-spec-14-e04-openapi` |
| E05 | `feature-spec-14-e05-listas` |
| E06 | `refactor-spec-14-e06-entrega` |
| E07 | `refactor-spec-14-e07-planejamento` |
| E08 | `refactor-spec-14-e08-financeiro` |
| E09 | `refactor-spec-14-e09-demais` |
| E10 | `docs-spec-14-e10-checklist` |

## Riscos

- **App Android antigo:** quem tem o APK de uma versão anterior lê o formato de erro de hoje. Os campos antigos ficam na transição até a versão nova do app ser a mínima aceita (P1).
- **Paginação quebrando telas:** uma listagem que passa a vir paginada quebra a tela que esperava a lista inteira. Por isso o backend e o front de cada módulo saem juntos.
- **Documentação aberta demais:** a documentação da API mostra rotas e permissões. Ela só abre para ADM logado em `develop` e fica desligada em produção.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Na troca do formato de erro, os campos antigos ficam por quanto tempo? (decidir antes da aprovação)
- P2 — Onde a documentação da API fica publicada? (decidir na E04)
- P3 — Qual módulo vem primeiro nas passadas? (decidir antes da aprovação)
