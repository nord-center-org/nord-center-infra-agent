# SPEC-36 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `service/impl/RepertorioServiceImpl.java`: músicas e criações abertas a todos (v16), cota por quem criou, cifra compartilhada por cópia (v12) e limites de quantidade e tamanho.
- `controller/read/RepertorioReadController.java` e `controller/write/RepertorioWriteController.java`: `/repertorio/musicas`, `/projetos`, `/uso`, `/cifras-recebidas` e `/cifras-enviadas`.
- `application.yaml`: `nord-tool.repertorio.cota-mb` (`NORD_REPERTORIO_COTA_MB`, padrão 300).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | dono no repertório, leitura e edição pelo dono, testes |
| E02 | conta de banda e papel de integrante |
| E03 | pedido e aprovação do desconto de trabalho social |
| E04 | limites do repertório no serviço de limites da SPEC-21 E10 |
| E05 | faixas do VS por música |
