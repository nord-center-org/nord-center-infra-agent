# SPEC-35 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `controller/read/TreinoReadController.java` e `controller/write/TreinoWriteController.java`: fichas e sessões de cada pessoa.
- `controller/read/TreinoSaudeReadController.java` e `controller/write/TreinoSaudeWriteController.java`: dieta (perfil, pratos, receitas) e medidas, por dono (`repository/impl/TreinoSaudeRepositoryImpl.java`).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | papel `ALUNO`, vínculo personal–aluno, regras de acesso e testes |
| E02 | ficha do personal, envio ao aluno, sessão feita |
| E03 | faixas no serviço de limites da SPEC-21 E10 |
| E04 | autorização de saúde por item e leitura do personal |
| E07 | vitrine do Fitness, depois da SPEC-32 |
