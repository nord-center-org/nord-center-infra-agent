# SPEC-21 — Contexto: nord-tool-scripts-sql

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- 107 arquivos em `DDL/` e cerca de 140 tabelas, nenhuma com a conta do cliente nem RLS.
- `DDL/06.empresas_ddl.sql`: empresas que trabalham nas obras (não é o cliente).
- `DDL/13.perfil_permissao_ddl.sql` e `DDL/14.usuario_ddl.sql`: permissões por usuário e perfil.
- Módulos pessoais por usuário: `id_usuario_dono` em `110.casamento_por_dono_ddl.sql`, `111.financeiro_por_dono_ddl.sql` e nas tabelas de treino, acadêmico, mapa mental, cronograma pessoal e caixinha individual, com o rollout em `docs/dados-por-dono-rollout.md` (expandir, backend, contrair).
- `DDL/78.marketing_ddl.sql` cria `marketing_conta`, e `marketing_fila_privada` usa `id_conta` apontando para ela.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | DDL e DML de `conta` e `usuario_conta`, `filelist.txt` |
| E02 | DDL de expansão por grupo de módulos, gatilho temporário, inventário neste arquivo |
| E05 | DDL de contração |
| E06 | DDL das políticas de RLS |
| E08 a E10 | DDL de papéis, acesso de suporte, convites, módulos, flags e limites |
