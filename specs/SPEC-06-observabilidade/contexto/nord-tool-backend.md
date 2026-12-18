# SPEC-06 — Contexto: nord-tool-backend

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- **Spring Boot 2.7.18** (`pom.xml`). A troca é da SPEC-03.
- **No `pom.xml` não há:** Actuator, Micrometer, OpenTelemetry nem SDK de captura de erros.
- **Health:** `controller/read/HealthReadController.java` expõe `GET /nord-tool/health`, que devolve sempre "Retornando com sucesso", sem olhar o banco. A rota é pública e testada em `guard/ContratoSegurancaGuardTest.java` e `guard/RotasProtegidasGuardTest.java`.
- **Correlação:** `config/CorrelacaoFilter.java` põe o `X-Request-Id` (ou um UUID) no MDC e no cabeçalho da resposta.
- **Logs:** `application.yaml` (linha 35) mostra o `idCorrelacao` no padrão do log, em texto, e não em JSON.
- **Erros:** em `handler/GlobalExceptionHandler.java`, o 500 vira `log.error` (linha 47), e os 4xx previsíveis viram `log.warn`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `pom.xml` (Actuator), `application.yaml`, `HealthReadController.java` e testes |
| E03 | `pom.xml` (SDK), `config/ErrosConfig.java`, `GlobalExceptionHandler.java` e testes |
| E06 | `application.yaml` (logging estruturado e envio) e revisão dos `log.*` por módulo |
| E07 | `pom.xml` (Micrometer e OpenTelemetry), métricas de negócio |
