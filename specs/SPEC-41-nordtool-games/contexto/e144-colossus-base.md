# E144 — Great Colossus: base, diagnóstico e direção

Reserva #634 integrada em `e435f2e477ce5fec3388e2bd4a4e1bfc58e84852`. Base frontend Develop `2befd4344029f69c4b229e6f42297e8fb51c73e4`; nenhuma alteração executável, de arte, Copa, save ou pin.

## Contrato preservado P2
ID `chefao`, 1–8 vagas, 60 passos/s, arena vista de cima 32×20, três chefes Golem de Pedra, Hidra do Pântano, Máquina de Guerra. Cooperativo, competitivo (solo vira coop), Boss Rush em sequência circular a partir do selecionado. A/B atira com mira automática e esquiva invulnerável, quatro corações, reviver em 2s, solo três vidas, competitivo revive após 5s e perde 25 pontos. Escudo de três pilares por fase, três fases por vida, ataques avisados (martelo, raio, anel com brecha, investida; rajada de balas), lacaios na fase 3, limite de seis minutos. Regras atuais preservadas; escalada, classes/cordas, núcleo ou vila e modos não existentes ficam propostas P2, não implementar aqui.

## Evidência
- 7/7 focais existentes. Matriz 36/36 partidas encerradas: 3 chefes × 3 modos × 1/2/4/8 bots difíceis, seeds 94/95/97/101, 16 vitórias e 20 derrotas, 12/12 Rush perderam (dois chegaram ao terceiro chefe); todos pontuaram dano, três fases observadas, pico 8 avisos, 63 projéteis, 3 lacaios, 127 revive, replay 3600 idêntico. Sem afirmar que as 36 venceram; [matriz](provas-e144-base/matriz.txt).
- Fixture distinta força vida zero dos três chefes para verificar transições: 12/12 combinações chefe inicial × 1/2/4/8 vagas, ninguém repetido, fim de vitória após terceiro. Isso prova a máquina de transição, não uma vitória natural no Rush. 
- Motor real Chromium GPU software, 3 chefes/modos, desktop, retrato e paisagem; 8 vagas QA, seed1945 e 180 ticks ativos. 3/3 pares GPU/fallback estado exatamente igual, 18/18 resizes, 3/3 perdas/restaurações preservam estado, teardown zero canvas e zero pageerror. Seis capturas de baseline [provas](provas-e144-base/), não aceite visual/hardware definitivo.
```text
golem coop True 8 vagas, 3 resizes, teardown zero pageerror 138849 2f9b9a23b450b395b9e684c7e6e9abdd83e7b694671456d1924f9c66ba53f16b
golem coop False 8 vagas, 3 resizes, teardown zero pageerror 59566 c65801aa33e24c56105612318ec53faf4316972f989781095fd5c06d2b12c6b7
golem estado igual com/sem GPU e recuperação
hidra competitivo True 8 vagas, 3 resizes, teardown zero pageerror 95004 7c9e40e2dfdbdab72655725a62f09075b790e8ff6173a26cbbc1b5b219e8a636
hidra competitivo False 8 vagas, 3 resizes, teardown zero pageerror 46967 06cc035b3d9ba64afae5fbdaf44f9f282b636183846502ca634bf33eec5dbae3
hidra estado igual com/sem GPU e recuperação
maquina rush True 8 vagas, 3 resizes, teardown zero pageerror 152713 fa95e9a478656703f760ad65b95c39cbce8e6f895960c4815c16cc7f3c39fa07
maquina rush False 8 vagas, 3 resizes, teardown zero pageerror 62203 14d91fb7ce2476cddde786dfed375d97e5e06fa16160f28f7953db658ebc3b36
maquina estado igual com/sem GPU e recuperação
c65801aa33e24c56105612318ec53faf4316972f989781095fd5c06d2b12c6b7  nordgames-cloud/e144-capturas/golem-2d.png
2f9b9a23b450b395b9e684c7e6e9abdd83e7b694671456d1924f9c66ba53f16b  nordgames-cloud/e144-capturas/golem-3d.png
06cc035b3d9ba64afae5fbdaf44f9f282b636183846502ca634bf33eec5dbae3  nordgames-cloud/e144-capturas/hidra-2d.png
7c9e40e2dfdbdab72655725a62f09075b790e8ff6173a26cbbc1b5b219e8a636  nordgames-cloud/e144-capturas/hidra-3d.png
14d91fb7ce2476cddde786dfed375d97e5e06fa16160f28f7953db658ebc3b36  nordgames-cloud/e144-capturas/maquina-2d.png
fa95e9a478656703f760ad65b95c39cbce8e6f895960c4815c16cc7f3c39fa07  nordgames-cloud/e144-capturas/maquina-3d.png
```

## Lacunas concretas (E145 e seguintes)
1. **Reproduzida:** lacaio exatamente na posição do herói: `dist=0`, normalização divide por zero => `x/y NaN`, dano ainda aplicado. Corrigir finitude sem alterar velocidade ou contato.
2. **Reproduzida:** chefe com 1 vida e dois acertos no mesmo passo: vida -1, dois danos contabilizados. Limitar dano efetivo ao HP restante sem mudar as regras de escudo.
3. **Reproduzida:** competitivo anuncia "mais dano vence", mas vencedor ordena pontos (pilar/lacaio e penalidade de queda também contam). Fixture dano 12×4, pontos 12×44 => vence vaga 2. P2 preservar pontuação ativa; alinhar texto/placar à regra real em E145, não alterar ranking sem decisão.
4. **Observação:** Boss Rush 0/12 vitórias naturais na matriz; nenhum teste humano ou prova impossível, transições forçadas corretas. Investigar equilíbrio sem alterar regra de progressão P2; base inclui limite de tempo, três chefes e boss mais forte. Novo chefe usa `proximoAtaque=150` absoluto, portanto inicia aviso logo na transição tardia; manter aviso legível e documentar tempo, sem inventar pausa.
5. **Visual:** arena cabe inteira, mas retrato concentra campo pequeno com espaço ocioso; personagens/luz e grades geométricas, homônimos não têm nomes no campo, heróis podem sobrepor. Melhorar contraste/silhueta e HUD, avisos em chão/escudo claros nos mesmos ticks, materiais próprios de pedra/pântano/metal e armadura que quebra por fase (E146/E147); animação ligada a eventos e câmera sem oclusão E148. Manter hitbox, sem mídia externa ou cópia de IP; RN-01/E005 gate antes de arquivo distribuído. Validar NordRender adaptativo, retorno e orçamento físico nas etapas respectivas.
6. Rede/multitap, 1/2/4/8 partida real até o fim e aparelho físico E150–151; `aplicar` só confirma arrays/chefe, não valida servidor. Nada de declaração de ranking/rede por teste local. Não tocar Copa nesta etapa; nenhum código alterado.
