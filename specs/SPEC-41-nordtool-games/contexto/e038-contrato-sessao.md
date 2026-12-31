# E038 — contrato de sessão versionado

Situação: candidato backend [#279](https://github.com/nord-center-org/nord-tool-backend/pull/279), head `a47b917d2211d883bcba4b6ebdd4d77ae08047d6`; ainda sem publicação. Frontend aguarda sua fila. Este documento descreve o contrato proposto; não encerra E038.

## Contrato de transporte

O ingresso REST (`GameSalaDto`) e a primeira saudação WebSocket `t=sala` incluem `contrato`, aditivo ao código, jogo, vaga, anfitrião, espectador e bilhete. Não altera o protocolo de quadro de cada motor ou os saves.

| Campo | Nativos | SNES |
|---|---|---|
| `versao` | 1 | 1 |
| `protocolo` | `nativo` | `snes` |
| `autoridade` | `anfitriao` (simula a partida) | `servidor-entradas` (coordena/valida entradas; o emulador segue no cliente, inclusive negociação de relógio legado) |
| `vagas` | 8 | 5 |
| `espectadores` | 12 | 12 |

O serviço existente mantém a trava de uma sala nativa por anfitrião (nova sala fecha a anterior), reaproveita SNES permitido pela mesma conta/aparelho e mantém códigos ativos únicos. Contas diferentes podem hospedar o mesmo jogo. Espectador não envia entrada. Não confundir regras de transporte com servidor autoritativo para ranking/economia.

Cliente atual: ausência de contrato mantém legado; valores explícitos incompatíveis não avançam. Identidade código/jogo/vaga é validada inclusive no legado; envio de entrada só depois da saudação válida. Contrato negociado v1 não regride silenciosamente na reconexão. Adaptadores nativo e SNES conservam suas regras e capacidades existentes. Lobby/convites/estado persistente são etapas posteriores.

## Aceite e rollback

Backend: 57 focais serviço/handler/Tomcat local, Maven verify 1.421/1.421, JaCoCo e PMD/SpotBugs verdes, sem DDL ou banco de produção. Frontend: 2 focais e oito cenários Chromium com relay simulado (incluindo legado, versão incompatível, vaga errada e reconexão downgrade); integração real WebRTC loopback com 90 ms injetados, sem TURN. Não é prova de rede física. Promover backend antes de frontend, após CI/revisão e nível de merge aplicável. Em reversão, retirar frontend primeiro para preservar a negociação legada; reverter backend sem tocar slots/dados. Guardar P7 e backup/restore para persistência de salas.
