# E108 — Space Run: efeitos e som

Reserva #555, squash fffd394. Candidato frontend 24ee4b98822d04b6f3f07cdf2cdafdd76cbf7b6f, branch test-spec-41-e108-espacial-efeitos-prep, sobre E107 92ee35b. Evidência parcial, não publicada.

## Alteração
- Seis efeitos próprios por evento de jogo: pulso de tiro, explosão, atordoamento, anel, fragmento de rocha e cristal. Reaproveita SistemaParticulas (memória fixa, 150–2500 partículas conforme perfil; máximo 24 halos), sem gravidade, fade, pausa e descarte de efeitos ao restaurar/reiniciar. Desenha antes dos nomes/HUD, sem alterar hitbox, câmera, regras, estado ou placar.
- SFX eletrônicos originais de pulso/impacto via sintetizador existente, barramento efeitos (não interface), proteção contra repetição simultânea por tipo/tick, mute respeitado. Sem amostra externa, música nova ou custo.
- 6 arquivos, 111 inserções/21 remoções.

## Validação
- 3/3 focais: seis presets, carga e redução de qualidade, limite de halos, descarte, pausa/fade, proteção sonora/reset. Suite 1803/1803 UTC, lint 0 erros/10 avisos anteriores, TSC/Vite build, Gitleaks0; Space Run 653/223 KiB gzip (limite 1200/300).
- Chromium motor real isolado 4/4, semente 93, hash Corrida 3D/2D 9f89f335429f5a979667c8ac1c578cf0756fdfdaa9e9cbd0e3a766d886d6a025 igual E107 e demais modos iguais; HUD preservado, nomes, bordas, sem erros ou canvas residual.
- Prova adicional 2/2 desktop/mobile: disparo real da partida produz evento tiro e duas fontes WebAudio; mudo encerra ambas e impede som novo; os cinco eventos de espelho aplicados em seguida produzem halos de cores próprias no mesmo quadro sem alterar estado. [Desktop após 8 quadros](provas-e108-efeitos/efeitos-desktop.png), [Mobile](provas-e108-efeitos/efeitos-mobile.png). Capturas conferidas; efeitos não cobrem HUD. Áudio validado pelo WebAudio, não por escuta física.
- [Corrida 3D](provas-e108-efeitos/desktop-corrida.png), [fallback](provas-e108-efeitos/desktop-corrida-2d.png), [Asteroides](provas-e108-efeitos/landscape-asteroides.png). Perfis 5/5: [Baixa](provas-e108-efeitos/perfil-baixa.png) 81.748/520.000, Média 507.300/850.000, Alta 1.129.349/1.130.000, [Ultra](provas-e108-efeitos/perfil-ultra.png) 2.397.465/2.400.000, automático baixa 93.203/520.000 pixels; hash igual e gl.getError=0. Não equivale ao benchmark físico.

Aceite depende de E104–E107, revisão/merge autorizado, Develop e validação física. Não contabilizar como concluída ou publicada.

## Recuperação controlada — 31/12 21h15 BRT

E108 candidato 24ee4b9 será promovido após E107. Sintetizador original `d6950aa1815553abb45c5e20df6360cd2219ca5f` idêntico ao Develop, E107 e candidato integral #556. Cena e motor precisam coincidir com blobs finais E107 antes promoção. Preservar a lista atual de testes e acrescentar apenas `efeitosSpaceRun.test.ts` junto de `movimentoSpaceRun.test.ts`, fora dos conflitos antigos do pin. Repetir comparação git merge-file e suíte atual. A música/efeitos são originais procedurais, sem copiar áudio externo. Manter E108 parcial até dependências e aceite físico.

## Publicação parcial — 31/12 21h38 BRT

FE #580 head `3ab821275d0ab80196658933a5e7491e57c029d4`, 3/3 focais e 1853/1853 suite UTC atual. `git merge-file` base 73c8d93/Develop d31e738/pin #556: os mesmos três conflitos preexistentes, nova entrada de teste fora de conflito. Pipeline 53061725074, Documentação 53061725032, Limite 53061725062 e Codex verdes. Squash `d0ebeb9f8c15c529e17cf6da92aa80b2a765c8dc`; push Pipeline 53062350837 completo verde, CD Railway. Efeitos e SFX originais publicados; E108 ainda em andamento por dependências e aceite físico. Não contabilizar oficialmente como concluída.
