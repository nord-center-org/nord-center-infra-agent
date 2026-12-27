# SPEC-05 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Levar para o front a disciplina de testes que o backend já tem (política escrita, script que confere a política, cobertura e análise estática bloqueantes), somar testes de componente e um smoke E2E, e ligar os quality gates novos nos dois lados. O front fica com o Bento e os gates do backend com a Helena ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP"). Cada um revisa as etapas do outro.

O front tem hoje 227 arquivos de teste (a spec contou cerca de 65), quase todos de funções puras em `utils/`, rodados com `node --test` pelo `scripts/testar-suite.mjs` a partir de uma lista em `scripts/testar-suite.txt`. O CI roda `npm run lint`, `npm run build` e `npm test`; não há cobertura, `tsc` separado, teste de componente nem E2E. O Vite já está na versão 8.

Partes da spec já estão em outras specs e não se repetem aqui (D2): a estrutura de dependências entre módulos fica com a SPEC-09 (E02 no backend, E11 no front), o Testcontainers do backend com a SPEC-15 E02 e o gate de carga com a SPEC-08.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Vitest com descoberta automática | 1, isolamento | frontend | Bento | 12–16 h | — |
| E02 Política de testes do front e o script que a confere | 2, 3 | frontend, infra | Bento | 8–10 h | E01 |
| E03 Cobertura bloqueante com resumo no CI | 4 | frontend | Bento | 6–8 h | E02, P1 |
| E04 Testes de serviços, hooks e fluxos críticos | 2 | frontend | Bento | 24–32 h | E03 |
| E05 Análise estática bloqueante no front | 5, complexidade, duplicação | frontend | Bento | 10–14 h | E01 |
| E06 Gates novos no backend | complexidade, duplicação, cobertura | backend | Helena | 10–14 h | — |
| E07 Smoke E2E no merge em `develop` | 6 | frontend | Bento | 20–28 h | E04 |
| E08 Orçamento de bundle | 7 | frontend | Bento | 8–12 h | E05, P3 |
| E09 Painel único de qualidade | painel | backend, frontend | Helena | 8–12 h | E03, E06, P2 |

**Total:** 106 a 146 horas, dentro do prazo da spec (120 a 160 horas), sem as partes que ficaram em outras specs.

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E03 ──► E04 ──► E07
  └──► E05 ──► E08
E06 (backend, a qualquer momento) ──► E09
```

- **E01** vem primeiro, porque a cobertura e a política dependem do Vitest.
- **E06** é do backend e anda em paralelo a todo o resto.
- **E07** roda no merge em `develop`, não no PR, para manter o PR rápido.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-03 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03).

## E01 — Vitest com descoberta automática

**O que fazer:** trocar o `node --test` pelo Vitest, com descoberta por `**/*.test.ts(x)`, e apagar a lista manual (`testar-suite.txt` e `testar-suite.mjs`). Os 227 arquivos migram quase sem mudança. Ambiente `jsdom` com Testing Library para componentes, MSW para simular a API, e ordem aleatória ligada, para que nenhum teste dependa de outro.

**Execução:**

1. 🤖 Vitest, configuração, migração dos testes e o `npm test` novo, com o mesmo número de testes passando antes e depois.

**Aceite:** critério 1 da spec: `npm test` descobre os testes sozinho, sem nenhum arquivo listado à mão.

## E02 — Política de testes do front e o script que a confere

**O que fazer:** reescrever a `steering/nord-tool-frontend/testing.md` como espelho da do backend: regra de negócio em `utils/` é testada sempre; `services/` (`apiClient` e o tratamento de 401, 409 e 500) e os hooks de sessão e de sincronização otimista têm teste; componentes, só nos fluxos críticos (login, `RotaProtegida`, permissões do menu e formulários do Financeiro). O `scripts/verificar-politica-testes.mjs` confere que todo arquivo de `utils/` tem o `.test.ts` correspondente e que nenhum teste fica fora dos padrões.

**Execução:**

1. 🤖 Steering no `nord-center-infra-agent` e o script no frontend, com teste próprio e a lista dos `utils/` que hoje não têm teste.

**Aceite:** o script falha num arquivo novo de `utils/` sem teste.

## E03 — Cobertura bloqueante com resumo no CI

**O que fazer:** cobertura do Vitest com mínimo em `utils/**` e `services/**`, bloqueando o PR, e o resumo no `GITHUB_STEP_SUMMARY`, como no backend. O mínimo só sobe; não se baixa nem se amplia exclusão (P1).

**Execução:**

1. 🤖 Configuração da cobertura e o passo no `pipeline.yml`.

**Aceite:** critérios 2 e 3 da spec: cobertura abaixo do mínimo falha o PR, e o resumo aparece no CI.

## E04 — Testes de serviços, hooks e fluxos críticos

**O que fazer:** os testes que a política da E02 exige e ainda não existem: `apiClient`, hooks de sessão e de sincronização otimista, e os componentes dos fluxos críticos, com MSW por teste e sem estado global entre arquivos. No fim, o mínimo de `services/**` chega a 90%.

**Execução:**

1. 🤖 Testes por área, cada PR subindo o mínimo de cobertura até 90%.

**Aceite:** 90% de linhas em `utils/**` e `services/**`, com o mínimo travado nesse valor.

## E05 — Análise estática bloqueante no front

**O que fazer:** um job `tsc --noEmit` separado; ESLint com `--max-warnings 0`, `eslint-plugin-jsx-a11y`, a regra `complexity` com limite por função e uma regra que proíbe `dangerouslySetInnerHTML` sem sanitização (SPEC-04); e o `jscpd` com limite de duplicação. Complexidade e duplicação bloqueiam só o código novo ou alterado.

**Execução:**

1. 🤖 Plugins, regras e jobs, com os avisos atuais corrigidos ou registrados como exceção com motivo.

**Aceite:** critério 2 da spec: erro de tipo ou aviso de lint falha o PR.

## E06 — Gates novos no backend

**O que fazer:** as regras `CyclomaticComplexity` e `CognitiveComplexity` do PMD com limite por método, o CPD com limite de duplicação e a cobertura de branches bloqueando nas classes alteradas, além dos 90% de linhas que já existem. Tudo só no código novo ou alterado, para não travar o legado.

**Execução:**

1. 🤖 Regras no `pom.xml` e o passo que filtra as classes alteradas no `pipeline-dev.yml`.

**Aceite:** um método novo acima do limite de complexidade falha o PR; o legado não.

## E07 — Smoke E2E no merge em `develop`

**O que fazer:** Playwright com a API simulada: login, menu conforme a permissão, um fluxo por módulo principal e a checagem de acessibilidade com axe. Roda no merge em `develop`.

**Execução:**

1. 🤖 Playwright, os fluxos e o job no `pipeline.yml`.

**Aceite:** critério 4 da spec: smoke E2E verde no merge em `develop`.

## E08 — Orçamento de bundle

**O que fazer:** o build falha se o chunk inicial passar do limite (P3). O three.js e o pdfjs, que pesam, passam a carregar sob demanda.

**Execução:**

1. 🤖 Medição atual, carregamento sob demanda e a checagem no build.

**Aceite:** o chunk inicial fica abaixo do limite, e um import novo que o estoura falha o build.

## E09 — Painel único de qualidade

**O que fazer:** juntar cobertura, complexidade, duplicação e análise estática num painel só, por PR, nos dois repositórios públicos (P2). No começo o painel informa e não bloqueia; os gates das E03, E05 e E06 continuam sendo os bloqueantes.

**Execução:**

1. 🤖 Configuração da análise nos dois CIs.
2. 👤 **Nicolas (dono):** criar a organização no serviço escolhido na P2, ligar os dois repositórios públicos e guardar o token como secret dos dois repositórios. Conferir: a análise aparece no primeiro PR depois da configuração. **Confirmado:** pendente

**Aceite:** o painel mostra os números do PR no backend e no front.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `test-spec-05-e01-vitest` |
| E02 | `test-spec-05-e02-politica-front` |
| E03 | `ci-spec-05-e03-cobertura` |
| E04 | `test-spec-05-e04-servicos-hooks` |
| E05 | `ci-spec-05-e05-analise-estatica` |
| E06 | `ci-spec-05-e06-gates-backend` |
| E07 | `test-spec-05-e07-smoke-e2e` |
| E08 | `ci-spec-05-e08-bundle` |
| E09 | `ci-spec-05-e09-painel` |

## Riscos

- **Teste que deixa de rodar na migração:** a E01 compara o número de testes antes e depois no PR.
- **Gate que trava o legado:** complexidade e duplicação valem só para o código novo ou alterado, e os avisos atuais do lint viram exceção com motivo, não silêncio.
- **E2E instável:** a API é simulada e o smoke roda só no merge; uma falha de E2E não bloqueia PR.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — A cobertura começa em 90% ou no valor de hoje? (decidir na E03)
- P2 — Qual painel único de qualidade? (decidir na E09)
- P3 — Qual é o limite do chunk inicial? (decidir na E08)
