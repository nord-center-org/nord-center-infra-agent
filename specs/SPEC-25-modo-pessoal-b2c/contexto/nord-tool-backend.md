# SPEC-25 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `service/impl/CadastroServiceImpl.java`: cadastro pela própria pessoa, no perfil Básico, com limites por IP e por e-mail e respostas que não revelam se o e-mail existe.
- `security/EscopoDono.java`: o perfil Básico vê só os próprios dados pessoais (flag `nord.dados.por.dono.basico.habilitado`).
- Liberação e aprovação: cargos que podem liberar chaves (`controller/write/ControleChavesWriteController.java`), status das FVs (`controller/read/FvReadController.java`) e "Liberado para" nos projetos (`controller/read/ProjetoReadController.java`).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | tipo na conta ativa do token e no `ContaAtualProvider` (SPEC-21 E01) |
| E02 | serviço de limites da SPEC-21 E10, fluxos de chaves, FVs e projetos |
| E03 | `CadastroServiceImpl` e o cadastro da empresa da SPEC-21 E09 |
| E04 e E05 | troca de modo, auditoria e testes |
