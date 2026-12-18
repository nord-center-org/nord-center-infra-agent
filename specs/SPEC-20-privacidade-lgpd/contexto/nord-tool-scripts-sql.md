# SPEC-20 — Contexto: nord-tool-scripts-sql

Conferido em `origin/develop` (`bbe8566`) em 2026-12-18.

## Hoje

- 107 arquivos em `DDL/`; 66 têm coluna `id_usuario`. Arquivos guardados em `BYTEA` (`15.arquivo_armazenado_ddl.sql`).
- Não há tabela de aceite, de versão de documento nem de solicitação de exclusão.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E02 | `DDL/NNN.aceite_documento_ddl.sql`, `DDL/NNN.documento_legal_versao_ddl.sql`, `DML/` (versão 1), `filelist.txt` |
| E05 | `DDL/NNN.solicitacao_exclusao_ddl.sql`, `filelist.txt` |
| E08 | prazos de retenção (configuração), `filelist.txt` |
