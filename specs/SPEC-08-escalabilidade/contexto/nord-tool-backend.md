# SPEC-08 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `service/impl/LimiteTentativasServiceImpl` com Caffeine.
- Dez serviços com `@Scheduled`.
- `service/impl/LugiaTempoRealServiceImpl` com SSE.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | contador no Postgres |
| E02 | ShedLock e a constraint do bootstrap |
| E03 | limite de leitura e aviso de reconexão no SSE |
| E04 | `server.shutdown=graceful` |
| E06 | cenários k6 |
| E07 | profile `jmh` e benchmarks |
