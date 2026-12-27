# SPEC-34 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `security/Modulo.java`: módulos sob controle de acesso (`CASAMENTO`, `TREINOS`, `REPERTORIO`, `GAMES`, `BLOCO_NOTAS`, `FINANCEIRO`, `CAIXINHA`, `ACADEMICO` e os de Obras), gravados em `perfil_permissao` e `usuario_permissao`.
- `security/SecurityConfig.java`: só login, cadastro, senha, aparelho do app, health e rotas `/publico/*` de leitura abrem sem token. Nenhuma rota cria dados para visitante.
- `controller/write/AuthWriteController.java`: `/auth/aparelho`, `/auth/aparelho/entrar` e `/auth/aparelho/sair`, do app Android, para quem já tem conta.
- `security/EscopoDono.java`: Gestão financeira e Casamento são da equipe (dono nulo) para todos os perfis menos o Básico, que vê só os próprios dados, atrás da flag `nord.dados.por.dono.basico.habilitado`.
- `repository/impl/CasamentoRepositoryImpl.java` e `CasamentoArteRepositoryImpl.java`: configuração, convidados, fornecedores, marcos, artes, anexos e painel.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E04 | endpoint `GET /nichos`, mapa de `Modulo` por nicho, testes |
| E05 | endpoint público da demonstração, token de 2 horas por nicho, testes |
| E06 | job de expurgo das demonstrações, testes |
| E07 | conversão da demonstração em conta, testes |
| E09 | serviço e rotas do Eventos, com as rotas do Casamento ainda respondendo |
