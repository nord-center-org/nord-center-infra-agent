# Caixinha

| | |
|---|---|
| Slug | `caixinha` |
| Status | ativa |
| Versão atual | [v2](v2.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Gestão Individual > Caixinha (`/gestao/caixinha`) |

## O que faz

Controle das despesas pagas pela caixinha: lançamentos com responsável, valor e comprovantes em PDF, resumo do que foi pago e do que falta, e a prestação de contas em PDF único e na planilha modelo da empresa, já preenchida.

## Regras de negócio vigentes

- **RN-01** Cada pessoa vê só os próprios lançamentos e responsáveis; comprovantes em PDF de até 5 MB (foto vira PDF). _(v1)_
- **RN-02** "Exportar" baixa a lista em .xlsx simples; "PDF único" junta a capa com o resumo e todos os comprovantes da lista. _(v1)_
- **RN-03** "Planilha modelo" cadastra o Excel da empresa (aba, linhas, coluna de cada dado e células do cabeçalho), com sugestão pelo cabeçalho e prévia. _(v2)_
- **RN-04** "Planilha modelo + PDF" baixa juntos o Excel preenchido com os lançamentos da lista, em ordem de data, e o PDF único. _(v2)_
- **RN-05** O preenchimento mantém formatação, mesclas, outras abas e fórmulas do modelo; célula com fórmula nunca é sobrescrita; o Excel recalcula ao abrir. Lançamentos além da última linha reservada ficam fora da planilha, com aviso. _(v2)_
- **RN-06** O modelo fica no aparelho (um por conta), sem passar pelo servidor. _(v2)_

## Onde está no código

- **SQL:** `caixinha_lancamento`, `caixinha_responsavel`, `caixinha_comprovante`.
- **Backend:** API da Caixinha (lançamentos, responsáveis, resumo e comprovantes).
- **Frontend:** `pages/Caixinha.tsx`, `components/caixinha/` (`LancamentoModal`, `ResponsaveisModal`, `ComprovantesModal`, `ModeloPlanilhaModal`), `utils/caixinha.ts`, `utils/pdfCaixinha.ts`, `utils/planilhaModelo.ts` e `utils/caixinhaModeloLocal.ts`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | antes de 2026-10-30 | Estado legado (retroativo) | — | — |
| [v2](v2.md) | 2026-12-03 | Planilha modelo da empresa preenchida na exportação, junto com o PDF único | `feature-caixinha-v2` | [frontend#286](https://github.com/nord-center-org/nord-tool-frontend/pull/286) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

Nenhuma dependência nova (JSZip e SheetJS já estavam no frontend).
