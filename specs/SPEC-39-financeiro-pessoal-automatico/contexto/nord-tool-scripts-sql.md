# SPEC-39 — Contexto: nord-tool-scripts-sql

Conferido pelo backend em `origin/develop` em 2026-12-27 (o repositório de SQL não foi clonado nesta rodada).

## Hoje

- Tabelas do financeiro usadas pelo backend (lançamento, categoria, pessoa, recorrência, mês, fatura, investimentos). Sem coluna de dono nem de importação.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | colunas `id_dono` onde a P1 pedir |
| E02 | `DDL/125.financeiro_importacao_ddl.sql`: `financeiro_importacao` e `id_importacao` no lançamento. Sem `cd_hash_linha`: o `cd_requisicao` estável de cada movimentação (único) já impede a duplicação |
| E05 | `DDL/126.financeiro_regra_categoria_ddl.sql`: `financeiro_regra_categoria` (padrão normalizado, tipo, categoria, por dono) |
| E10 | `DDL/127.financeiro_perfil_investidor_ddl.sql`: `financeiro_perfil_investidor` (uma linha por dono, códigos das respostas em JSONB) |
| E13 | `DDL/128.financeiro_conferencia_extrato_ddl.sql`: conta e contagens na importação; conta, revisar e par de transferência no lançamento (as colunas da E14 entram aqui para uma migração só) |
