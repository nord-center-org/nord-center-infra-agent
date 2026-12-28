# Gestão financeira

<!-- Ficha da feature: o retrato de como ela funciona HOJE. Reescreva a cada versão. Regras em policies/features.md. -->

| | |
|---|---|
| Slug | `gestao-financeira` |
| Status | ativa (v2 em entrega pela SPEC-39) |
| Versão atual | [v2](v2.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Pessoal > Gestão financeira (`/gestao/financeiro`) |

## O que faz

Controle de entradas e saídas da pessoa ou da equipe: lançamentos por categoria e por pessoa, resumo do mês, painel de fechamento com projeção pelas recorrências e pelo ritmo da fatura, e carteira de investimentos com cotação. Na v2, anexar o extrato do banco basta: as movimentações viram lançamentos sozinhas, já na categoria quando der, e o que se repete vira sugestão de lançamento fixo.

## Regras de negócio vigentes

- **RN-01** Os dados seguem o dono: conta Básica vê só os seus; os outros perfis veem o financeiro da equipe. _(v1)_
- **RN-02** Lançamento tem categoria (entrada ou saída), pessoa, valor positivo e competência; reenviar o mesmo `cdRequisicao` não duplica. _(v1)_
- **RN-03** Mês fechado trava os lançamentos dele; fechar grava o saldo real e gera os fixos do mês seguinte. _(v1)_
- **RN-04** O extrato (OFX, CSV ou XLSX, até 5 MB) é lido em memória e descartado; cada movimentação vira lançamento realizado, sem duplicar o que já entrou e sem tocar mês fechado. _(v2)_
- **RN-05** A importação pode ser desfeita inteira enquanto os meses dela estiverem abertos. _(v2)_
- **RN-06** A categoria vem, nesta ordem, da regra que a pessoa ensinou, de palavras comuns de extrato para as categorias que ela já tem, ou de "A classificar". _(v2)_
- **RN-07** O que se repete em 3 dos últimos 6 meses, com valor a até 10% da mediana, aparece como recorrente sugerido; confirmar cria o fixo a partir do mês seguinte. _(v2)_

## Onde está no código

- **SQL:** `financeiro_*` (DDL 29, 30, 111), `financeiro_importacao` (125), `financeiro_regra_categoria` (126).
- **Backend:** `/api/v1/nord-tool/financeiro` (`Financeiro*Controller`, `Financeiro*ServiceImpl`, `JdbcComDono`), importação em `/financeiro/importacoes`, recorrentes em `/financeiro/recorrencias/sugeridas`.
- **Frontend:** `pages/Financeiro.tsx` (abas Resumo, Anexar extrato, Fechamento, Extrato, Investimentos), `components/financeiro/`, `services/FinanceiroService.ts`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | antes de 2026-12-27 | Estado legado (retroativo) | — | — |
| [v2](v2.md) | 2026-12-27 | Extrato anexado vira lançamento, categoria e recorrente (SPEC-39) | `feature-spec-39-*` | ver [SPEC-39](../../specs/SPEC-39-financeiro-pessoal-automatico/README.md) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
