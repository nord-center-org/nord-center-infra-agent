# SPEC-33 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Descontos não se somam sem aprovação nem passam do piso

- **Decisão:** nenhum desconto se soma a outro sem aprovação e nenhum leva o preço abaixo do piso.
- **Por quê:** a receita não pode cair por acidente, e a taxa do gateway já vai somada por dentro do preço.
- **Alternativas descartadas:** —
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — Um motor de descontos para todas as origens

- **Decisão:** cupom, indicação, campanha e desconto concedido viram linhas da mesma tabela `desconto`, e um só serviço calcula o preço do ciclo.
- **Por quê:** a regra de soma e de piso fica num lugar só; o trabalho social da SPEC-36 E03 já conta com isso.
- **Alternativas descartadas:** um cálculo por origem, que deixa a soma acidental passar entre eles.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Qual é o piso de preço de cada plano?

- **Contexto:** a regra de preço das rodadas soma a taxa do gateway por dentro (cerca de R$ 2 por Pix). Um desconto grande, como o de trabalho social (40%) somado a um cupom, pode deixar o líquido perto de zero.
- **Recomendação:** o piso é o valor que ainda cobre a taxa do gateway e a nota fiscal mais R$ 1, guardado no `plano`. A isenção de mensalidades da indicação é a única exceção, porque não gera cobrança.
- **Decidir em:** antes da aprovação
- **Resposta:** o piso é o valor que ainda cobre a taxa do gateway e a nota fiscal mais R$ 1, guardado no `plano`. A isenção de mensalidades da indicação é a única exceção, porque não gera cobrança. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Quando dois descontos valem ao mesmo tempo sem aprovação, qual fica?

- **Contexto:** a regra das rodadas proíbe a soma sem aprovação, mas não diz qual vale.
- **Recomendação:** o maior, mostrado na tela com o aviso de que o outro não somou.
- **Decidir em:** E01
- **Resposta:** pendente

### P3 — Qual é o prêmio da indicação e o teto por pessoa?

- **Contexto:** a spec fala em desconto e até isenção de mensalidades, sem valores.
- **Recomendação:** uma mensalidade isenta para quem indicou e 10% no primeiro ciclo para quem foi indicado, com teto de 12 mensalidades isentas por pessoa por ano.
- **Decidir em:** E03
- **Resposta:** pendente

### P4 — Combos, membros e assento ficam aqui, como a SPEC-22 propõe?

- **Contexto:** o plano da SPEC-22 (P5) propõe deixar lá só o anual e trazer para cá o combo de nichos, o desconto para membros de construtora e a empresa pagando nicho pessoal por assento.
- **Recomendação:** sim, como descontos concedidos (E04), para todos passarem pela mesma regra de soma e de piso.
- **Decidir em:** antes da aprovação
- **Resposta:** sim, como descontos concedidos (E04), para todos passarem pela mesma regra de soma e de piso. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)
