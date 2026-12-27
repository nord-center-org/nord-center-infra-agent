# SPEC-26 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `controller/read/ObraReadController.java` e `controller/write/ObraWriteController.java`: obras, fases, pessoas por fase e vínculo dos apartamentos à fase (`repository/impl/ObraRepositoryImpl.java`, consultas `SPS/SPI/SPU.FASE.*` e `SPU.OBRA.VINCULAR_APARTAMENTOS`).
- `controller/read/EscadinhaReadController.java` e `controller/write/EscadinhaWriteController.java`: torres, células, tipologias e o modelo de ciclos por obra (`service/impl/EscadinhaServiceImpl.java`).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E03 | cadastro de torre, pavimento e unidade em `/administracao`, Escadinha e Entrega lendo a hierarquia, testes |
| E05 | biblioteca de modelos de ciclos por conta e cópia por obra |
