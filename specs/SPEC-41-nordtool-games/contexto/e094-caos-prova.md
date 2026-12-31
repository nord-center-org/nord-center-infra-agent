# E094 - Caos: prova automatizável e capturas para aceite

Reserva infra #509, squash a6fc00df33fa82ce9fd2aad98b0965081b52fa54. Base runtime FE E093 95e93e433f6bf7c130359b23765b014a79d5093d. E094 acrescenta somente regressão do slot, sem alteração visual/simulação em relação à base. Dependências anteriores e fila de integração preservadas.

## Cinco capturas reais (arquivos originais)

Estas capturas são de Chromium/Edge local, motor real, dados fictícios de QA. Não são mockups nem publicação no Develop. As quatro primeiras foram produzidas na GPU Intel UHD Graphics por D3D11; a última é o espelho real do cliente no relay local simulado E093 (SwiftShader). O passo de aceite visual do Nicolas permanece pendente.

| Captura | Configuração | SHA256 original |
| --- | --- | --- |
| [Corrida - Centro](provas-e094/corrida-centro.png) | PC, 1280×800, Alta, 8 vagas | 4b9c0f527a08df4380603a5f2acf54e6cbd3cf366eb6f958da1ae55bdf1a1bf0 |
| [Entregas - Porto](provas-e094/entregas-porto.png) | Retrato 390×844 no PC, Baixa, 2 vagas | 8f3ba7ee93b06ab1fe5614c57fc8d2329f2cd1e0a03ab146011b81d9ab792736 |
| [Fuga - Noite](provas-e094/fuga-noite.png) | PC, 1280×800, Alta, 8 vagas | ae505788a29af288f7a3ecdea0e17afd59389a96330cf9f05a790f18e2c63d9 |
| [Derby - Centro](provas-e094/derby-centro.png) | Paisagem 844×390 no PC, Mídia, 8 vagas | e22ca45e2dc7a56fded2e66b8c0ec33629e25bcc4ffae28dc3a4b55195c1cb50 |
| [Corrida - espelho mobile](provas-e094/corrida-espelho-mobile.png) | Cliente guest E093, 390×844, 8 nomes + joystick | 45479e065e2cdccc2789c7b961c7ec383a4aaa3f725de38492c85f0180a57cb4 |

Total das cinco provas PNG: 1.960.383 bytes, no infra apenas para aceite, não distribuídas como mídia do jogo. Captura noturna preserva legibilidade e efeito de iluminação; estilo low-poly ainda precisa do aceite subjetivo do dono, não declarar qualidade final.

## Partidas e persistência

- Motor real executou partidas completas aceleradas (não FPS) com oito bots difíceis e seed48: Corrida 4.958 ticks (82,63 s simulados), vencedor vaga5/tempo individual 62s; Fuga 9.306 ticks (155,10 s), vencedor vaga6/1551 pontos; Entregas 10.800 ticks (180 s), vencedor vaga0/13 entregas/2814 pontos; Derby 1.853 ticks (30,88 s), todos destruídos, empate válido. Nenhum pageerror.
- Em cada modo, no Edge real, avançou 240 ticks, salvou slot, executou 780 ticks, restaurou e repetiu as mesmas entradas; quadro inicial e continuação iguais (4/4), sem pageerror. Regressão pura adicional inclui codificar/decodificar RNG e compara estado/seed após replay nos quatro modos, 15/15 Caos.
- 8 vagas sem invadir prédios e relay local 4/4 já provados na E093. Servidor Develop real, controle físico e Android real ainda não validados; não substituir por viewport do PC.

## Desempenho

- Edge em sessão headless isolada no PC Lugia, WebGL ANGLE Intel(R) UHD Graphics (0x00009A68) Direct3D11, software-rasterizer desabilitado; confirmado no próprio canvas. Medição de requestAnimationFrame com motor real, oito bots Fuga Noite, avanço aproximado 60 ticks/s, 1s aquecimento + 30s medidos. Não é medição da tela física/Android, nem sessão de 20 minutos.
- PC, 1280×800, perfil Alta: média 67,32 FPS (2020 frames), p50 15,5 ms/p95 23 ms, buffer adaptativo entre 493.060 e 814.528 pixels (final 890×554), sem pageerror. Média acima de 60, mas p95 não garante 60 FPS estáveis.
- Viewport retrato 390×844, perfil Baixa, na mesma GPU física do PC: 132,03 FPS médios (3962 frames), p50 7,4 ms/p95 8,2 ms, buffer 382×836 = 319.352 pixels estável. Isto NÃO é FPS celular/Android; falta aferição do aparelho real e do controle físico. O PC também foi medido em navegador headless, não no monitor interativo. Primeira rodada curta 5s confirmou tendência (64,95/131,74 FPS), sem substituir a medição de 30s.
- O terceiro número (artefato) seguirá o orçamento real do build; não confundir tamanho de screenshots do infra com download do jogo. Não ativar nada em produção, não pedir aceite até o fluxo de revisão. E094 permanece em andamento, passo humano de captura/Android deve ser aprovado pelo Nicolas; seguir E095 sem marcar E094 concluída.
- Tamanhos dos saves serializados em JSON no browser: Corrida 13.094 B, Entregas 9.691 B, Fuga 18.618 B e Derby 10.567 B. Todos restauraram seed/estado e continuação sem divergência. Nenhuma alteração de formato de save.
- Gate integral 1788/1788, lint 0 erros/10 avisos, build e orçamento JS/CSS Caos 663 KiB frio / 241 KiB quente gzip (limites 1200/300) verdes. Chunks específicos motorCaos 203.983 B e entrada CaosUrbano 1.250 B brutos. Runtime E020 opcional no perfil médio: WASM 1.403.622 B + JS 168.668 B brutos (gzip local 375.966 + 37.375 B; não é medida de tráfego). Artefatos separados do tamanho de prova. FE test-spec-41-e094-caos-prova-prep ef0349cff0141a42a2289a99bb7328faf86db235, diff 17 linhas teste, Gitleaks 0. Revisão independente conferiu hashes, 15/15 focais, quatro partidas/slots, números e ausência de aprovação falsa, sem P1/P2 na prova. Pendências: integração FE #496 e dependências, Android real/controles físicos, aceite visual Nicolas. E094 não concluída.
