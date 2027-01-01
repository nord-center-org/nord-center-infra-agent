# E154 — Bombardeio: luz e clima adaptativos (Somente Estética)

Reserva [#649](https://github.com/nord-center-org/nord-center-infra-agent/pull/649) integrada `483ae9332b52f21e3b69a3523803fb72f188472c`; E153 concluída #648. Candidato FE `1cfafcb42e6433e2da6ae47563dd39fcbcd7566c`, base `a3da3794131c64743afaaab2a6f9e0da9f422894`, árvore `3caef82c90b573b1909e3c0e581048a95e93ec57`. Quatro arquivos de render/teste; não altera motor de regras, modos, grade, hitboxes, nomes, câmera, saves/lista, nem dependências/mídia distribuída. Cena/motor/teste base iguais ao pin; a lógica bombas.ts diverge do pin e não foi tocada.

- Usina de âmbar, Câmara de geada e Fornalha de basalto: presets distintos de luz principal, ambiente e recorte, menor exposição para separar piso/pilar/caixa, fundo procedural original FastNoiseLite 96×96. Sombra estática de caixas/pilares no mapa, atualiza só quando muda grade/tema, mapa até1024; NordRender + ControleQualidade + pós adaptativo, resolução máx1,13 Mpx inclusive Ultra, 2D fallback cap2M px. 4 pontos de luz reaproveitados, evento real de explosão e envelope de 240 ms, intensidade até 7, desligados em baixa/reduzir, chamas lógicas e avisos intactos. Sem novas mídias.
- Recuperação do WebGL corrigida: perda cai no mesmo frame para Canvas, contexto restaurado retorna a 3D sem mudar estado ou jogo; flashs antigos não reaparecem. Descarte de texturas, pós, mapas e contexto explícito. E156 ainda precisa tratar a área ociosa em retrato e P1/nomes, E155 materiais/modelos, E157 efeitos adicionais. Não reivindicar prova de controles físicos ou rede.
- 39/39 focais, 1911/1911 suíte UTC, TSC -b e lint verdes no candidato final (alias não nulo no callback de clima; sem mudança em comportamento). Primeira bateria visual: seis pares 3 temas × desktop/mobile seed1945, 8 vagas, 240 ticks ativos, estados inicial/final exatamente iguais, 18 resizes e duas perdas/restaurações (na E153 retornava só 2D), zero pageerror e gl.getError0. Baixa/alta explicitamente: evento real de explosão com estado idêntico, zero/um foco ativo, limites de buffer. Repetição visual completa no código final também verde (6/6 pares, 18 resizes, 2 recuperações e 2/2 perfis, mesmo estado e gl.getError=0).
- [Fábrica](provas-e154-luz/fabrica-comparacao.jpg), [Gelo](provas-e154-luz/gelo-comparacao.jpg), [Vulcão](provas-e154-luz/vulcao-comparacao.jpg) (antes à esquerda, depois à direita; desktop acima/mobile abaixo) e [perfis](provas-e154-luz/perfis-comparacao.jpg). Montagens da bateria inicial, que reproduz a mesma renderização do alias final. Fotos inspecionadas, ainda há geometria simples e retrato ocioso. FPS nos três aparelhos físicos pendente; E154 é parcial.
```text
fabrica mobile 239842 4c3256253e702147f03c739c120ed01a32e1290d6fe25c7291a1d45bc6436ab1
fabrica desktop 200421 77977906c482c3c652e6d80cf2296fbddccd2b20897c01ce4cac048fb6e0ed00
gelo mobile 233048 d5e1f46c1f55847ca97d12f50f4719b823956857c85975af2409ee0c0b147357
gelo desktop 193486 7200553e9ecd62a04fd4e85eb16a09a689938a5aa0ff9092c485e7164a484cb7
vulcao mobile 239021 ac5f18ce4107534e5599ad1a3992206edc7c2acdd1424d85f5cd1d3c8b3e687f
vulcao desktop 200208 d70c9471b6d86ec191aac0dc60b3758923796ea47ccc8fce673161e926a6c944
fabrica mobile {'clima': 'Usina de âmbar', 'qualidade': 'media', 'pixels': 438720, 'flashes': 4, 'erro': 0} 433177 d962acc1b5c40cf8b68e011070ef9f6e5c842664e1158da212e9ead22fffff8a 240 ticks estado igual, 3 resizes, teardown
fabrica desktop {'clima': 'Usina de âmbar', 'qualidade': 'media', 'pixels': 849800, 'flashes': 4, 'erro': 0} 476224 b0d5bfa2537589514abd4182fc85f4e617b9e7b41a1f13e04666b9511350425a 240 ticks estado igual, 3 resizes, teardown
gelo mobile {'clima': 'Câmara de geada', 'qualidade': 'media', 'pixels': 438720, 'flashes': 4, 'erro': 0} 462117 01d80a6a42e292d89b81c8c88d112b5be1cfc7d55b1639d1fb7d4ffe08f7d7e7 240 ticks estado igual, 3 resizes, teardown
gelo desktop {'clima': 'Câmara de geada', 'qualidade': 'media', 'pixels': 849800, 'flashes': 4, 'erro': 0} 508620 cefa11f5b3ab23e48892d84e33d8c6ab24a5ea06d12d84586fe800de71378ae7 240 ticks estado igual, 3 resizes, teardown
vulcao mobile {'clima': 'Fornalha de basalto', 'qualidade': 'media', 'pixels': 438720, 'flashes': 4, 'erro': 0} 423409 8d104fc8d36cdf0fd5e2a3330a3f35ce1d3560fb54465863607488d6c0830a45 240 ticks estado igual, 3 resizes, teardown
vulcao desktop {'clima': 'Fornalha de basalto', 'qualidade': 'media', 'pixels': 849800, 'flashes': 4, 'erro': 0} 465341 05962e18f639c67ab3be462b55dd4a36653bde3dfc1601233da3d1257d1ffda8 240 ticks estado igual, 3 resizes, teardown
perfil baixa {'clima': 'Usina de âmbar', 'qualidade': 'baixa', 'pixels': 257480, 'flashes': 0, 'erro': 0} explosões reais 1
perfil alta {'clima': 'Usina de âmbar', 'qualidade': 'alta', 'pixels': 579330, 'flashes': 1, 'erro': 0} explosões reais 1
2/2 perfis, mesmo estado no evento; 2 perdas e recuperações
```
Repetição final:
```text
fabrica mobile {'clima': 'Usina de âmbar', 'qualidade': 'media', 'pixels': 438720, 'flashes': 4, 'erro': 0} 433602 ce56ead1f64f9b9ebddf62b50e1f0122c91b252c7d30a8a7443cdd7003cb8e5a 240 ticks estado igual, 3 resizes, teardown
fabrica desktop {'clima': 'Usina de âmbar', 'qualidade': 'media', 'pixels': 849800, 'flashes': 4, 'erro': 0} 476240 c069052bd4fda0f77ba500ba5af3c87c323fb231b5f1a2e725b18b223fe091b6 240 ticks estado igual, 3 resizes, teardown
gelo mobile {'clima': 'Câmara de geada', 'qualidade': 'media', 'pixels': 438720, 'flashes': 4, 'erro': 0} 461955 000abc25596610a15924a4104f59cd02fb742dcf38085bd8c185d6fb85619434 240 ticks estado igual, 3 resizes, teardown
gelo desktop {'clima': 'Câmara de geada', 'qualidade': 'media', 'pixels': 849800, 'flashes': 4, 'erro': 0} 508179 a8cc693b8621e001b52c3d26db5df3b0c72158893416ee04e4e0ff67e6bf90ab 240 ticks estado igual, 3 resizes, teardown
vulcao mobile {'clima': 'Fornalha de basalto', 'qualidade': 'media', 'pixels': 438720, 'flashes': 4, 'erro': 0} 422924 1269475943fbc3ab26d60136f8dcb6ca4d6204e3e585e5f17134b2150f1263ff 240 ticks estado igual, 3 resizes, teardown
vulcao desktop {'clima': 'Fornalha de basalto', 'qualidade': 'media', 'pixels': 849800, 'flashes': 4, 'erro': 0} 464833 5a0b422c5fad9780a355447df8e5873292e6c929f1353c5d85cd4611681d0845 240 ticks estado igual, 3 resizes, teardown
perfil baixa {'clima': 'Usina de âmbar', 'qualidade': 'baixa', 'pixels': 257480, 'flashes': 0, 'erro': 0} explosões reais 1
perfil alta {'clima': 'Usina de âmbar', 'qualidade': 'alta', 'pixels': 579330, 'flashes': 1, 'erro': 0} explosões reais 1
2/2 perfis, mesmo estado no evento; 2 perdas e recuperações
```
FE [#605](https://github.com/nord-center-org/nord-tool-frontend/pull/605) integrado `9cb3ca7a74bbc5888543ab1199c80295c6b736aa`, CI/revisão Codex exata sem apontamentos; [CD Railway 53090622179](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53090622179) seis jobs verdes, quatro blobs no squash idênticos aos validados: cenaBombas3d `62ba9ef443c692b6bd19450ab91ab217ac80a34a`, motorBombas `080c2d4dbfb8be2c725f811ed460e06152c51586`, bombas.test `6f963f35d61341b06199f83a80c74e55c8b8020f`, luzBombardeio `273a4360843b201ca6afa596f3d1f09033ded063`. E154 parcial, FPS físico pendente. Rollback isolado, preservando dados.
