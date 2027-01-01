# SPEC-41 E113 — Tank war: iluminação e clima

Reserva #607 em Develop (673815c). Entrega parcial, sem encerramento da etapa.

Candidato frontend `6dc16560297a63571589284dd233f443d8892192`, base `423cd6d8ea67cf2061ea76dc04c0e78e0124ccc0`. Perfis determinísticos de iluminação deserto (sol/poeira), neve (aurora/frio) e fábrica (industrial); luz ambiente, principal e recorte, sombras suaves, exposição ACES/sRGB, neblina fora do tabuleiro. NordRender adaptativo com fallback 2D do estado real e recuperação de contexto. Sem novos ativos binários, mudanças de regras, colisões, RNG da simulação ou saves. Correção de descarte de material de partículas. Aviso conhecido do renderer comum: versão atual do Three substitui PCFSoftShadowMap por PCFShadowMap; não alegar algoritmo removido.

## Provas locais do candidato
- 11/11 focais (incluindo regras existentes), 1884/1884 suíte UTC, TypeScript e lint sem falhas.
- Chromium simulado desktop 1280×800 e retrato 390×844. Comparação antes/depois da mesma semente, 8 avatares de QA, 180 ticks: 6/6 estados serializados iguais, 6/6 imagens diferentes; fallback e recuperação mantêm estado, teardown sem pageerror.
- Capturas PNG locais (sha256, bytes), hashes abaixo; não são provas em aparelhos físicos. Capturas preservadas em [provas-e113-luz](provas-e113-luz/), com comparação antes/depois.

```text
deserto 1280 antes 59153 4be8212d96f40cd2caa263d2761cc05b27633f3ad6c71198261af39645635e14
deserto 1280 depois 240405 f98004b52683c35113a1c47d88d70909a1489ff4f86e47b507f6cc5b95e92825
neve 1280 antes 59523 625b4141609e46fe53eb79767768099da11fe2e42ae81461eaac29172dcb77b4
neve 1280 depois 235709 9f10d9e844dca154cc293758fa5a5a7a1022e0712308ef42b949856ed60d853c
fabrica 1280 antes 62148 d32e9cbe19bdbd9e5374b0bd31a98488277d61bd6338ae21be67171ce105e2a0
fabrica 1280 depois 230695 5b77ddf1426af1c0a956064c30e8180669e78e52d33aaadfced035bf82217306
1280 800 3/3 estados iguais, 3/3 frames diferentes, fallback/recuperação, teardown []
deserto 390 antes 19881 af27e0f51c1b4965965872e244ad385c0c7623e472fa6cb2dd99b8814fd75ddf
deserto 390 depois 55546 dd5bc24eb79afe5b4a0d079669c8ab72f59c527cc6e8ac29d1357fa6ac0c5c2d
neve 390 antes 19742 9dbe3c6e63de5256914f4860c7ea3bf5e0457892bb4f351ad11246080ddbb1f4
neve 390 depois 60333 75aa8c64b7b5ea5d34a3947e597395053589739b061f20d5f216652a25f98d6d
fabrica 390 antes 20473 5aeca012f58e5068f50d419750bcb937992d745aa763e9d76daac3309a01b5d1
fabrica 390 depois 61456 1a0ac7cce9e4f232fda99d7036522670f95616a81b2265e0a334fc67fd27803e
390 844 3/3 estados iguais, 3/3 frames diferentes, fallback/recuperação, teardown []
```

## Pendente
Revalidar sobre Develop atual depois de E099 e E005; revisão exata, CI e CD. Medir FPS e legibilidade em três dispositivos de referência físicos, sem confundir Chrome simulado com aceite físico. A etapa permanece em andamento.


## Integração verificada
Frontend #594 mesclado em Develop (`e928eb9cf51e21862736da43f82390f0e011cc34`), CI e Codex exatos verdes, pipeline de push [53076055119](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53076055119) com seis jobs concluídos, inclusive CD Railway. Árvore cumulativa pós E099, 1889/1889 suíte UTC, TSC, blobs idênticos, conflitos históricos do pin preservados. Entrega parcial: E113 não encerrada por FPS/legibilidade físicos pendentes.
