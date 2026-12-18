# Backend: revisão de segurança

Antes de abrir ou aprovar um PR, siga o checklist de `policies/references/revisao-seguranca.md` (via `get_project_document`). No backend, confira também se as queries de `src/main/resources/query/` usam parâmetros nomeados, se as guardas de `guard/` continuam passando e se rota pública nova entrou na allowlist de `RotasProtegidasGuardTest`.
