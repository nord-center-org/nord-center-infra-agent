# SPEC-38 — Contexto: nord-tool-scripts-sql

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- **Tabelas de e-mail que existem:**
  - `email_confirmacao` (DDL 109), com o hash do token de confirmação;
  - a coluna `usuario.dh_email_confirmado`.
- Não há tabela de fila nem de descadastro.
- Os scripts seguem a numeração e a ordem do `filelist.txt`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `DDL/NNN.email_envio_ddl.sql` e `filelist.txt` |
| E06 | `DDL/NNN.email_descadastro_ddl.sql` e `filelist.txt` |
