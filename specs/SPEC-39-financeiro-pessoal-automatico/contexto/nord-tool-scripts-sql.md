# SPEC-39 — Contexto: nord-tool-scripts-sql

Conferido pelo backend em `origin/develop` em 2026-12-27 (o repositório de SQL não foi clonado nesta rodada).

## Hoje

- Tabelas do financeiro usadas pelo backend (lançamento, categoria, pessoa, recorrência, mês, fatura, investimentos). Sem coluna de dono nem de importação.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | colunas `id_dono` onde a P1 pedir |
| E02 | `financeiro_importacao`; `id_importacao` e `cd_hash_linha` no lançamento, índice único por dono + hash |
| E05 | `DDL/126.financeiro_regra_categoria_ddl.sql`: `financeiro_regra_categoria` (padrão normalizado, tipo, categoria, por dono) |
| E10 | `financeiro_perfil_investidor` |
