# E128 — Last Horde: base, diagnóstico e direção de arte

Reserva #618 integrada em `f14c2a6ee6e365a8e912fe96910de069e5cb621a`. Frontend Develop congelado em `b4e7803609d6fcbc9f3e728f0449a0d90e3a0787`; nenhum executável/arte do jogo alterado. E127 exige amostra aprovada pelo Nicolas e lote completo: não declarado entregue.

## Contrato preservado (P2)
- ID `horda`, FPS local com mapa tático, 1–8 vagas, três cenários Bairro à noite, Fazenda e Hospital. Ondas (meta 5 solo/10 grupo), Resgate (três sobreviventes), Chefão (colosso na quarta onda), Infinito (colosso a cada quinta). Derrota se equipe inteira cai; vitória conjunta e destaque por pontos. Não substituir pelo núcleo isométrico da ficha.
- Barricadas com cinco tábuas por quatro portas, interação B/X recupera, compra melhorias nas bancadas, revive aliado; retorno de caídos na onda seguinte. Preservar economia, progressão, pausas, save nativo, bots, mira assistida e entradas atuais. A versão FPS tem reservas/suprimentos e HUD próprio; modo tático usa o mesmo estado quando alternado durante a partida. Lacuna entre inicializações com/sem WebGL abaixo.
- Direção E130–E133: preservar identidade de cada cenário; noite com lanterna, neblina em profundidade que não esconde caminhos e ameaças, luz de contato e contraste dos corredores. Modelos originais, personagens e criaturas com silhueta e movimento distintos, material de pedra/metal/madeira procedural, sem webcam. Melhorar animação e escala dos personagens, reduzir oclusão perto da câmera, parallax/efeitos adaptativos sem mudar estado. Perfis de qualidade, LOD/instancing, descarte e fallback funcional. Ferramentas indicadas na skill: Material Maker/ruído procedural, meshoptimizer quando houver malhas grandes, rig Three e referência ozz, Effekseer para efeitos após E005; nada de ativos externos, RN-01. Nesta etapa de diagnóstico não há mudança executável, novo shader, malha, GLB ou mídia distribuída; ferramentas de modelagem/efeitos não acionadas antes da unidade própria.

## Evidência
- 11/11 testes existentes, incluindo barricadas/economia, coop/revive, chefe/resgate/infinito, entradas e comportamento FPS/tático.
- Matriz pura determinística 4 modos × 1/4/8 bots difíceis × seeds 7/93/2026, limite 18.000 ticks por ensaio: 36/36 estados finitos e tábuas nos limites, 22 encerrados (13 vitórias/9 derrotas), 14 ao limite (não chamados completos), onda máxima 12, pico de 20 criaturas, chefe observado em 18 ensaios. Replay de 3600 ticks seed93 idêntico. [Matriz de resultados](provas-e128-base/matriz.txt).
- Motor real Chromium GPU software simulado, oito vagas QA (uma humana/7 bots, sem usuário real), seed fixa, 480 ticks, 3/3 perfis: desktop Bairro, retrato Fazenda, paisagem Hospital. Alternar FPS→mapa→FPS e 3 resizes em cada um manteve estado serializado idêntico, 9/9 resizes, placar 8 vagas, desmontagem com zero canvas e zero pageerror. Sem API/rede e sem medição física. [Seis capturas](provas-e128-base/).
```text
bairro-1280x800-fps.png 222293 84df6a362bc7ba65d034027304e9a396268bd47f4e423ae2dd5bd11995349348
bairro-1280x800-tatico.png 123868 ff03dca0a201920935776b68f37c3355ea26564f0ad37a485e391ad145fbadfc
bairro FPS/mapa/FPS, 3 resizes estado idêntico, 8 vagas, teardown zero pageerror
fazenda-390x844-fps.png 104086 dd20920b4ce7e0d5d7e26f8b2ba8df9c889fc16d4276dc6835007cc4bc5e1cb1
fazenda-390x844-tatico.png 37555 d699c4fb75931cee7797b5e809c1843b4532519c2dc49c36e85d94a8eafc1794
fazenda FPS/mapa/FPS, 3 resizes estado idêntico, 8 vagas, teardown zero pageerror
hospital-844x390-fps.png 116843 52c7e01ac6c413c886ec58be3dd019db84251fc01322aafbd805ff2fa89550f8
hospital-844x390-tatico.png 60030 7ba24c19bc3eaaa71d3ade31bb99c08ba1d5bb4802aece8e22df7570e5cfd6df
hospital FPS/mapa/FPS, 3 resizes estado idêntico, 8 vagas, teardown zero pageerror
```

## Lacunas observadas
1. **Reproduzida**, inicialização com GPU usa `suprimentos=[]`, sem GPU não tem esse campo (`if(cena)` em motorHorda); ensaio Chromium forçando indisponibilidade WebGL retornou FPS/tático e mesmo estado nos demais campos. Alternar durante jogo não diverge, mas a disponibilidade do renderer não deve mudar regras. Investigar e propor correção de compatibilidade em E129/E130 conforme P2; não alegar paridade integral.
2. **Reproduzida visualmente**, personagens geométricos muito próximos ocupam grande porção da câmera; cenário e piso chapados, HUD de retrato ocupa cantos. Melhorar enquadramento, materiais e legibilidade em E130–E132, sem mudar colisões. 
3. **Conferida no código**, espectador usa "vaga P" + índice em vez do nome real; faixas usam nome bruto. Aplicar helper de nome sanitizado com limite de largura na unidade de jogabilidade.
4. **Conferida no código**, inicialização de espelho desserializa e valida só array de jogadores; confirmar isolamento, validação de rede e recuperação sem estado incompleto em E134. Não foi teste de servidor/multitap real.
5. Densidade, FPS, jogo completo e revive com 8 dispositivos/controles reais permanecem E134/E135. Nesta unidade não existe mídia protegida adicionada nem mudança na Copa, só base e diagnóstico.
