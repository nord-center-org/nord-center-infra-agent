# SPEC-11 — Contexto: nord-tool-backend

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- **Banco:** Postgres do Railway, pelo perfil `src/main/resources/application-railway.yaml` (`PGHOST`, `PGPORT`, `PGDATABASE`).
- **Arquivos no banco:** `ArquivoArmazenadoRepositoryImpl` grava e lê os bytes em `arquivo_armazenado`; as entidades de comprovante, anexo e termo fazem join sem os bytes.
- **Nenhum backup** nem exportação por conta no código.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 a E04 | nada (o backup não toca o backend) |
| E05 | exportação e restauração de uma conta (depois da SPEC-21) |
