# SPEC-22 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- Sem módulo de cobrança.
- `storage/ArmazenamentoService` e `service/ProvedorEmailService` como modelos de interface com troca de provedor.
- `EmailFilaServiceImpl` como modelo de fila com novas tentativas.
- `AceiteDocumentoServiceImpl` com o aceite versionado da SPEC-20.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `GatewayPagamentoProvider` e o gateway falso |
| E02 | planos e ligação com o serviço de limites da SPEC-21 |
| E03 | serviço do ciclo de vida e histórico |
| E04 | rota de webhook, verificação, fila e reconsulta |
| E05 | `AsaasGatewayProvider` |
| E06 | troca de plano, arrependimento e cancelamento |
| E07 | jobs de atraso e de conciliação |
| E08 | tipo do documento dos termos e aceite no checkout |
| E10 | varredura de dados de cartão e configuração de produção |
