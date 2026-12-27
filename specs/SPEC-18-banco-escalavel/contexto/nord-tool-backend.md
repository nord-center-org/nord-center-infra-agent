# SPEC-18 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `controller/read` e `controller/write`.
- Consultas em `src/main/resources/query/*.properties` com `NamedParameterJdbcTemplate`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | script de leitura do `pg_stat_statements` |
| E03 | consultas e paginação por chave |
| E04 | guarda do CQRS e `readOnly` nas leituras |
| E05 | roteamento entre primário e réplica |
| E06 | consultas por data nas tabelas particionadas |
