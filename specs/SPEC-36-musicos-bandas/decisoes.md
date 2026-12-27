# SPEC-36 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Banda como empresa, VS confirmado e espaço extra à parte

- **Decisão:** banda, ministério ou igreja como conta de empresa; trabalho social com 40% de desconto; VS como sequência multipista ao vivo, sem clonagem de voz; limites de armazenamento atuais no plano básico e espaço extra vendido à parte.
- **Por quê:** rodada 4 do plano unificado (q06, q07 e q08).
- **Alternativas descartadas:** banda como grupo dentro de uma conta pessoal.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — Separar o repertório antes da banda

- **Decisão:** a E01 dá dono a cada música (a pessoa ou a banda) antes de qualquer outra etapa.
- **Por quê:** desde a v16, toda pessoa logada vê e edita o repertório de todas; sem separar, a banda e os integrantes veriam músicas pessoais de outras pessoas, o contrário do critério da spec.
- **Alternativas descartadas:** criar a banda por cima do repertório aberto e esconder no front.
- **Decidido por:** agente (Claude Code, Helena)

### D3 — Modo Palco sem rede

- **Decisão:** o Modo Palco toca com as faixas baixadas antes, sem depender de internet durante o show.
- **Por quê:** palco e igreja nem sempre têm rede estável, e uma faixa que trava no meio da música é o pior caso para quem toca ao vivo.
- **Alternativas descartadas:** tocar as faixas direto do servidor.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Para onde vão as músicas que hoje estão abertas a todos?

- **Contexto:** desde a v16 do Repertório, qualquer pessoa logada vê, abre e edita as músicas e criações de todas; fica registrado quem criou e quem mexeu por último, e só quem criou exclui (`RepertorioServiceImpl`).
- **Recomendação:** cada música vai para quem a criou. Se um grupo de pessoas usa hoje o mesmo repertório, como uma banda ou um ministério, diga quem é e ele vira a primeira conta de banda, com essas músicas.
- **Decidir em:** antes da aprovação
- **Resposta:** cada música vai para quem a criou. Se um grupo de pessoas usa hoje o mesmo repertório, como uma banda ou um ministério, diga quem é e ele vira a primeira conta de banda, com essas músicas. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Quantas faixas o VS aceita por música, e em que formato?

- **Contexto:** hoje o áudio de uma música vai até 15 MB, conferido pelo conteúdo. Um VS costuma ter de 4 a 10 faixas.
- **Recomendação:** até 8 faixas por música, em áudio comprimido (por exemplo MP3 ou AAC), cada uma com o limite de 15 MB de hoje, todas contadas no espaço do plano.
- **Decidir em:** E05
- **Resposta:** pendente

### P3 — Como a banda comprova o trabalho social?

- **Contexto:** o plano unificado dá 40% de desconto para trabalho social, e só os dois donos liberam pagamentos e acessos.
- **Recomendação:** a conta pede o desconto com uma descrição curta do trabalho e, se quiser, um link público; um dos donos aprova ou recusa. Nenhum documento pessoal é pedido.
- **Decidir em:** E03
- **Resposta:** pendente

### P4 — Quais tamanhos e preços de espaço extra?

- **Contexto:** o plano básico mantém os 300 MB por pessoa de hoje (spec). Os tamanhos e preços do espaço extra não estão no plano unificado.
- **Recomendação:** pacotes de 1 GB, 5 GB e 20 GB, pela regra de preço do plano unificado (cerca de 40% abaixo da concorrência, mais a taxa).
- **Decidir em:** E04
- **Resposta:** pendente

### P5 — O integrante convidado precisa assinar o Músicos?

- **Contexto:** no Fitness (SPEC-35), o aluno convidado só vê o treino e precisa assinar o pessoal para o resto. A spec de Músicos não diz se o integrante paga.
- **Recomendação:** não. O integrante convidado usa o repertório e o Modo Palco da banda pela assinatura da banda; o repertório pessoal dele segue as regras do Músicos pessoal.
- **Decidir em:** antes da aprovação
- **Resposta:** não. O integrante convidado usa o repertório e o Modo Palco da banda pela assinatura da banda; o repertório pessoal dele segue as regras do Músicos pessoal. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)
