# SPEC-08 — Contexto: nord-tool-frontend

Conferido em `origin/develop` (`b616981`) em 2026-12-27.

## Hoje

- O canal de avisos da Lugia já reconecta quando cai (`utils/lugiaTempoReal`, com teste); o chat por SSE fica em `services/LugiaService.ts`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E03 | reconexão do chat no `LugiaService`, no mesmo padrão do canal de avisos |
