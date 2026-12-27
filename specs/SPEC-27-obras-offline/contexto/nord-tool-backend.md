# SPEC-27 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `service/CaixinhaService.java`: envio idempotente pelo `cdRequisicao`.
- As rotas de vistoria, pendência, relatório e contagem gravam direto, sem chave.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | filtro de idempotência nas rotas de campo |
| E02 | rota de lote, versão por registro e guarda das duas versões |
| E04 | chave no envio de anexos |
