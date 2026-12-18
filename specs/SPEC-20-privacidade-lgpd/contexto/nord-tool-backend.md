# SPEC-20 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`9bf53c4`) em 2026-12-18.

## Hoje

- Chama provedores de IA: `anthropic-java` (pom.xml) e as APIs da OpenAI, Google (`generativelanguage.googleapis.com`), Groq e OpenRouter.
- Já há jobs `@Scheduled` em vários serviços (ex.: `DiarioObraServiceImpl`, `ControleChavesServiceImpl`), modelo para o job de exclusão e o de retenção.
- Cadastro público e "Meus dados" (`features/meus-dados`) existem; o cadastro não grava aceite.
- Regra `ULTIMO_ADMIN` em Acessos impede desativar o último administrador.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E02 | controller, service e repository de aceite; cadastro grava o aceite; testes |
| E04 | serviço de exportação por módulo, endpoint, testes |
| E05 | serviço e job de exclusão, anonimização por módulo, testes |
| E07 | opções de não treinar e retenção mínima nas chamadas aos provedores |
| E08 | job de retenção e testes |
