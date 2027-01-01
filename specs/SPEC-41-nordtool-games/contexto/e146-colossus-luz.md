# E146 — Great Colossus: luz e clima adaptativos

Reserva [#644](https://github.com/nord-center-org/nord-center-infra-agent/pull/644) integrada `0021732e8968a610284c7420e6a776c362b6cccd`; E145 concluída #643. Candidato FE `84a40efe9c08067427255c6dc34e830fa49bbf18`, base `1d68360f81b2a4b622398fcc73bca2ce7d76901c`, árvore `1427ea95b64fdd9bcfae6c665821904edd71dc10`. Quatro arquivos, somente render/teste, nenhuma mídia distribuída/dependência nova, nenhuma alteração de regra/estado/saves/lista. ArenaBigBoss igual aos blobs do pin e da base histórica; motorChefao e teste divergem apenas pelas mudanças integradas E145, preservadas.

## Luz e perfil
- Fornalha ancestral: iluminação âmbar de seis focos laterais, recorte frio; Pântano bioluminescente: reflexos orgânicos verde/azul e ondas; Núcleo arcano: halo violeta e bordas ciano. Lightmap original FastNoiseLite 128×80 por tema (alpha máx 92/255); três texturas sob o HUD, carregamento sob demanda e descarte explícito. Luz ambiente, principal e contorno por tema, intensidade de recorte moderada somente enquanto há aviso de golpe. Sem copiar referências externas.
- NordRender comum + ControleQualidade + pós: cap 1,13Mpx inclusive Ultra, HUD cap2M, sombra dos atores opacos no piso com mapa até 1024 e atualização até 30 Hz. Baixa preserva iluminação e sombra geométrica original, desliga lightmap, mapa de sombra e pós; média e alta acrescentam efeitos moderados; bloom leve na alta. HUD não passa pelo pós, warn zones/pilares/nomes permanecem legíveis e a câmera, colisões e pontuação não mudam. Fallback Canvas, recuperação de contexto e descarte do renderer mantidos.
- O encaixe em retrato preserva arena inteira, embora o espaço superior/inferior continue grande (E148). Modelagem/materiais ainda são E147, não declarar arte final. FPS físico nos três aparelhos não aferido; E146 é **parcial**.

## Provas
12/12 focais (novos mapas determinísticos, distintos, alpha limitado), 1910/1910 suíte UTC, TSC -b/lint verdes no código final. 3 chefes × desktop/mobile, 8 vagas, mesma seed 1945, 180 ticks ativos: 6/6 estados iniciais/finais idênticos antes/depois, imagens distintas, 18 resizes, duas perdas/restaurações, `gl.getError()=0` e zero pageerror. Baixa/alta explícitas em paisagem, estado igual; testamos ainda Rush natural seed7 com oito bots difíceis: derrotou os três chefes e as duas mudanças de clima acompanharam o tipo. A tentativa de avançar simulação a partir de um snapshot de espelho (fixture, sem função de sorteio serializada) não é o fluxo validado de rede; E150/E151 devem conferir retomada autoritativa, sem inferir rede por esta prova.

[Comparação Golem](provas-e146-luz/golem-comparacao.jpg), [Hidra](provas-e146-luz/hidra-comparacao.jpg), [Máquina](provas-e146-luz/maquina-comparacao.jpg) (antes à esquerda, depois à direita, desktop acima e mobile abaixo); [perfis baixa/alta](provas-e146-luz/perfis-comparacao.jpg). Hashes das capturas originais e métricas:

```text
golem mobile 119467 18506d1a188ce5326377829d92f4dd81be8ec7fc4c892e100bb38f29724d825d
golem desktop 159906 7a14c67ab78c8ee24af8c4d84c024269fe6dd6e6f896393c4d406dfc85ff6b8e
hidra mobile 111938 398f3cf944631d02b57c2880101ef56635c18bcf2cb38ea458ce64d90316b6b3
hidra desktop 149244 488d73c0321c04d4ee605aae34f565f2ba8fd7dee9b1fb425d951e9b096275bb
maquina mobile 116707 f5c2f35b0dd62196922cbbc9fde773b18cc33a723e14be68dc032f46d1248f11
maquina desktop 151544 4e03b2079217bde99ee128099ddfe3ab479c2a354153fb099c6ed20a685e9c17
golem mobile {'clima': 'Fornalha ancestral', 'qualidade': 'media', 'pixels': 142146, 'hud': 1277408, 'erro': 0} 223900 f12c1c68cc4342c8c208e20ffa74df71d13613950ca7dd3fcd2aa181c6829596 estado igual 180 ticks, 3 resizes, teardown
golem desktop {'clima': 'Fornalha ancestral', 'qualidade': 'media', 'pixels': 850014, 'hud': 1007424, 'erro': 0} 373847 dec80d382a55b73d999ea53bcadf67b2f7f024cb36f275b2ccd78e415313a4e8 estado igual 180 ticks, 3 resizes, teardown
hidra mobile {'clima': 'Pântano bioluminescente', 'qualidade': 'media', 'pixels': 142146, 'hud': 1277408, 'erro': 0} 264456 d2faef4bf9608552484ccf682b464b92439f6506134fce7125949ab855f68a48 estado igual 180 ticks, 3 resizes, teardown
hidra desktop {'clima': 'Pântano bioluminescente', 'qualidade': 'media', 'pixels': 850014, 'hud': 1007424, 'erro': 0} 508518 fc0bd04fd4f6f15bd1261ffb7bc56e871739418a9677560ce24cb5eeeec10d4a estado igual 180 ticks, 3 resizes, teardown
maquina mobile {'clima': 'Núcleo arcano', 'qualidade': 'media', 'pixels': 142146, 'hud': 1277408, 'erro': 0} 292508 86867c83f8e771d4eeb74ba010fa5206532b64acac3dbb50a2808f1da94b5e98 estado igual 180 ticks, 3 resizes, teardown
maquina desktop {'clima': 'Núcleo arcano', 'qualidade': 'media', 'pixels': 850014, 'hud': 1007424, 'erro': 0} 554105 c5694c5eac62296d82e9b8ca6f568ab73ce745c19d3e111495419d503a5800ae estado igual 180 ticks, 3 resizes, teardown
perfil baixa {'clima': 'Fornalha ancestral', 'qualidade': 'baixa', 'pixels': 198176, 'hud': 1277408, 'erro': 0}
perfil alta {'clima': 'Fornalha ancestral', 'qualidade': 'alta', 'pixels': 445632, 'hud': 1277408, 'erro': 0}
2/2 perfis explícitos estado igual; 2 perdas/restaurações sem estado alterado
Rush natural 8 bots difíceis seed7: {'transicoes': [{'tipo': 'golem', 'clima': 'Fornalha ancestral', 'passo': 1}, {'tipo': 'hidra', 'clima': 'Pântano bioluminescente', 'passo': 2471}, {'tipo': 'maquina', 'clima': 'Núcleo arcano', 'passo': 5383}], 'derrotados': 3, 'venceram': True}
2/2 mudanças naturais de tipo e clima, zero pageerror
```

FE [#604](https://github.com/nord-center-org/nord-tool-frontend/pull/604) integrado em `a3da3794131c64743afaaab2a6f9e0da9f422894`, CI/revisão Codex exatas verdes. [CD Railway 53088931384](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53088931384) seis jobs verdes; quatro blobs integrados conferidos idênticos: ArenaBigBoss `b46b141310c4bee81c0b862eab7b17c23a6da6c2`, motorChefao `981a27a3ef4108526ffe9d8b165ead90e3a8da34`, luzColossus `153de525da218eef4f712fdd4d2904221cc65e2a`, chefao.test `b567f26a7baf335d16457abf12dc550c11b5836e`. E146 continua parcial, FPS físico pendente. Rollback isolado do PR; não alterar saves/dados. Sem prova física.
