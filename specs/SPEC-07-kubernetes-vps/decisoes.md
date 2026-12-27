# SPEC-07 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — k3s em VPS como recomendação inicial

- **Decisão:** k3s em VPS, com um nó no começo e três com etcd embutido quando precisar de alta disponibilidade; DOKS como meio-termo e EKS só com motivo forte.
- **Por quê:** o L-66 pede VPS, e é o caminho mais barato.
- **Alternativas descartadas:** EKS, GKE e AKS para o tamanho atual (spec, "Opções de provedor").
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — Tudo pronto e ensaiado antes de gastar

- **Decisão:** as E01 a E07 são feitas e testadas em cluster e armazenamento locais; a contratação só acontece no passo 👤 da E08.
- **Por quê:** as rodadas decidiram custo zero até o primeiro cliente pagar.
- **Alternativas descartadas:** contratar as VPS logo no começo para testar nelas.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Quando o NordTool sai do Railway?

- **Contexto:** as rodadas decidiram custo zero até o primeiro cliente pagar e que o Railway atual vira a produção. A spec trata a saída do Railway como evolução depois do MVP.
- **Recomendação:** depois do primeiro cliente pagante, quando o custo mensal do Railway passar o da estimativa do ADR ou quando a SPEC-08 pedir réplicas. Até lá, o plano fica pronto e ensaiado no cluster local.
- **Decidir em:** antes da aprovação
- **Resposta:** depois do primeiro cliente pagante, quando o custo mensal do Railway passar o da estimativa do ADR ou quando a SPEC-08 pedir réplicas. Até lá, o plano fica pronto e ensaiado no cluster local. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Qual provedor e qual região?

- **Contexto:** a latência para o Brasil pesa, e o preço muda com o tempo.
- **Recomendação:** uma VPS com datacenter em São Paulo, escolhida no ADR com os preços da data entre os provedores que oferecem armazenamento compatível com S3 no mesmo lugar.
- **Decidir em:** E01
- **Resposta:** pendente

### P3 — O Postgres fica gerenciado ou numa VPS própria?

- **Contexto:** gerenciado custa mais e tira o risco de operar o banco; numa VPS própria, o backup da SPEC-11 e o PITR da E07 ficam com o time.
- **Recomendação:** gerenciado no mesmo provedor, se o preço couber na estimativa; senão, CloudNativePG no cluster, com o backup da SPEC-11.
- **Decidir em:** E01
- **Resposta:** pendente
