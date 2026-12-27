# SPEC-23 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- Sem medição de uso.
- `handler/GlobalExceptionHandler` com o `cdErro` estável.
- `service/CadastroService` com a confirmação de e-mail.
- `service/impl/LimiteTentativasServiceImpl` com o limite por IP.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | conferência de usuários, obras e armazenamento pelo serviço de limites |
| E02 | filtro e serviço de medição |
| E03 | guarda das rotas, rotas liberadas e tolerância |
| E04 | documento único, e-mails descartáveis, limite por IP e alerta |
| E06 | convite para assinar e métricas |
