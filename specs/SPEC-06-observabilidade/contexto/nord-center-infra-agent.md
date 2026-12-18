# SPEC-06 — Contexto: nord-center-infra-agent

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- `decisions.md`: ADRs até o ADR-013, e nenhum sobre observabilidade.
- Não há `docs/observabilidade/` nem dashboards versionados.
- **Outras specs que dependem desta:**
  - SPEC-20 E08 e E09 (retenção e plano de incidente);
  - SPEC-38 (alerta de fila parada);
  - SPEC-02 (subagente de diagnóstico).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E02 | `decisions.md`: ADR da ferramenta |
| E04 | `docs/observabilidade/alertas.md` |
| E05 | `steering/nord-tool-backend/logs.md`: guia de logs |
| E06 | `docs/observabilidade/dashboards/*.json` |
