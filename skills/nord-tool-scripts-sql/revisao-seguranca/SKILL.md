# SQL: revisão de segurança

Antes de abrir ou aprovar um PR, siga o checklist de `policies/references/revisao-seguranca.md` (via `get_project_document`). No SQL, confira também se não há credencial nem dado pessoal real em `DML/`, se não há `GRANT` amplo e se uma operação destrutiva tem backup recente (`docs/RESTAURACAO.md`).
