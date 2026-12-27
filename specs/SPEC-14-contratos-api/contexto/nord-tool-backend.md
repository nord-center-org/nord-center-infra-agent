# SPEC-14 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `handler/GlobalExceptionHandler` e `controller/response/ApiResponseBody`.
- springdoc no `pom.xml`, desligado em `application-railway.yaml` e `application-docker.yaml`.
- CI em `.github/workflows/pipeline-dev.yml`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | handler e exceções no formato do RFC 9457 |
| E02 | catálogo dos `cdErro` e teste |
| E04 | geração do `openapi.json`, rota para ADM e comparação no CI |
| E05 | tipo de página, ordenação por enum e compressão |
| E06 a E09 | controllers, DTOs e listagens de cada módulo |
