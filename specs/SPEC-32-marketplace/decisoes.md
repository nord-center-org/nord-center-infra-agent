# SPEC-32 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Split pelo gateway; o NordTool nunca segura dinheiro de terceiros

- **Decisão:** o comprador paga dentro do app, o gateway divide o valor entre o vendedor e o NordTool, com comissão de cerca de 10%, e o NordTool nunca segura o dinheiro do vendedor.
- **Por quê:** decisão das rodadas 4 e 5 (plano unificado, "Comercial").
- **Alternativas descartadas:** receber tudo e repassar depois.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — A verificação do vendedor é do gateway

- **Decisão:** os documentos vão do vendedor direto ao gateway, e o NordTool guarda só o id da subconta e a situação da verificação.
- **Por quê:** o NordTool não precisa guardar documento de identidade, o que tira um dado sensível do banco.
- **Alternativas descartadas:** receber e conferir os documentos no NordTool.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Quem responde pelo produto, pela entrega e pela devolução?

- **Contexto:** no marketplace, o NordTool intermedeia a venda e o vendedor entrega. A devolução em 7 dias vale nas compras pela internet.
- **Recomendação:** o vendedor responde pelo produto e pela entrega; o NordTool é o intermediador, garante a devolução em 7 dias pelo estorno com a divisão desfeita e tira do ar o vendedor que não cumpre. O advogado confirma o texto na E07.
- **Decidir em:** antes da aprovação
- **Resposta:** o vendedor responde pelo produto e pela entrega; o NordTool é o intermediador, garante a devolução em 7 dias pelo estorno com a divisão desfeita e tira do ar o vendedor que não cumpre. O advogado confirma o texto na E07. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — A comissão é de 10% em todos os nichos?

- **Contexto:** as rodadas falam em "cerca de 10%". A taxa do gateway também incide sobre a venda.
- **Recomendação:** 10% em todos os nichos, guardados numa tabela para mudar sem deploy, com a taxa do gateway paga pelo vendedor e mostrada a ele antes de publicar.
- **Decidir em:** antes da aprovação
- **Resposta:** 10% em todos os nichos, guardados numa tabela para mudar sem deploy, com a taxa do gateway paga pelo vendedor e mostrada a ele antes de publicar. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — Que tipos de oferta entram no começo: produto físico, serviço ou produto digital?

- **Contexto:** os nichos têm ofertas diferentes: equipamento e roupa (Fitness), instrumento e acessório (Músicos), aula e treino (serviços), arquivo de VS ou de treino (digitais).
- **Recomendação:** produto físico e serviço com o combinado fora do app no começo; o produto digital entregue dentro do app fica para uma etapa seguinte.
- **Decidir em:** E03
- **Resposta:** pendente

### P4 — Qual é a lista inicial de itens proibidos?

- **Contexto:** o gateway já tem a própria lista; o NordTool pode somar itens.
- **Recomendação:** a lista do gateway mais armas e munição, medicamentos e substâncias controladas, suplementos sem registro na Anvisa, conteúdo adulto, produtos falsificados e dados pessoais. O ADM pode ampliar a lista sem deploy.
- **Decidir em:** E03
- **Resposta:** pendente
