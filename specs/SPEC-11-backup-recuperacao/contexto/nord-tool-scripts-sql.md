# SPEC-11 — Contexto: nord-tool-scripts-sql

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- **Repositório privado**, com `DDL/`, `DML/`, `MIGRACAO/`, `filelist.txt`, `executa-sql.sh`, `dockerfile` (`postgres:17`) e `docs/`.
- **Pipeline** (`.github/workflows/pipeline.yml`): valida os PRs e, no merge em `develop`, aplica o `filelist.txt` no banco do Railway pelo secret `DATABASE_URL` do environment `dev`.
- **Nenhum backup:** nada de `pg_dump`, retenção ou teste de restauração no repositório.
- **Arquivos dentro do banco:** `bin_conteudo BYTEA` em `DDL/15.arquivo_armazenado_ddl.sql`, cartuchos e capas em `DDL/106.game_cartucho_catalogo_ddl.sql`, áudio em `DDL/112.estudio_gravacao_ddl.sql` e mídia em `DDL/93.marketing_fila_privada_ddl.sql`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `backup/backup.sh`, `.github/workflows/backup.yml`, seção "Backup" do `README.md` |
| E02 | `.github/workflows/restauracao.yml`, `backup/conferir.sql` |
| E03 | `backup.yml` e `restauracao.yml` (passo de falha), `.github/workflows/backup-vigia.yml`, `backup/backup.sh` (tamanho) |
| E04 | `docs/RESTAURACAO.md` |
| E05 | scripts de exportação e restauração por conta (depois da SPEC-21) |
