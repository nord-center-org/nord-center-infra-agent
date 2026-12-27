# SPEC-26 — Contexto: nord-tool-scripts-sql

Conferido em 2026-12-27, pelas consultas do backend e pelo contexto da SPEC-21 (o repositório não foi clonado neste planejamento).

## Hoje

- Tabelas de obra, fase e apartamento, com o apartamento vinculado à fase; torres e modelo de ciclos da Escadinha por obra.
- Nenhuma tabela tem a conta do cliente (chega com a SPEC-21 E01 e E02).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | DDL de torre, pavimento e unidade com a conta, entrada no `filelist.txt` |
| E02 | DML da migração pelo código do apartamento e consulta de conferência |
| E05 | DDL da biblioteca de modelos de ciclos por conta e a semente do padrão atual |
