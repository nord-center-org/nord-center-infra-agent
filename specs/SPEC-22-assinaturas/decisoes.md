# SPEC-22 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Asaas como gateway inicial, Stripe como plano B, atrás de uma interface

- **Decisão:** o Asaas é a escolha inicial; o Stripe é o plano B. A integração fica atrás de `GatewayPagamentoProvider`, e o NordTool nunca toca em dado de cartão (checkout hospedado).
- **Por quê:** as menores taxas no Pix e no boleto, cadastro com CPF e CNPJ, assinatura com Pix e nota fiscal integrada (comparativo da spec, 26/11/2026).
- **Alternativas descartadas:** Iugu, Pagar.me e Mercado Pago (spec, "Comparativo").
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — Preços iniciais e anual do plano unificado

- **Decisão:** os planos nascem com os preços do plano unificado (Pessoal R$ 14,90, Fitness R$ 11,90, Músicos R$ 14,90, Obras Campo R$ 29,90, Obras Construtora R$ 239,90 com obra a mais R$ 99,90 e usuário a mais R$ 9,90, Eventos R$ 9,90), já com a regra da taxa somada por dentro, e o anual sai por dez mensalidades. Os valores ficam na tabela `plano` e mudam por versão, sem deploy.
- **Por quê:** são decisões das rodadas com os donos (plano unificado, "Comercial").
- **Alternativas descartadas:** preços fixos no código.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

### D3 — Gateway falso para testes e localhost

- **Decisão:** uma implementação falsa da interface responde como o gateway, para o desenvolvimento e os testes andarem sem conta e sem chave.
- **Por quê:** a conta de sandbox depende do dono (E05); o resto do módulo não precisa esperar por ela.
- **Alternativas descartadas:** usar o sandbox do Asaas em todos os testes, o que prende o CI a uma chave e à rede.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Quem é o titular da assinatura: a conta, o usuário ou os dois?

- **Contexto:** pelas respostas da P1 e da P2 da SPEC-21 (2026-12-18), a conta vale só para os módulos de empresa e os nichos pessoais seguem por usuário (`id_usuario_dono`). A spec fala só em "conta". Os planos Pessoal, Fitness, Músicos e Eventos são de uma pessoa.
- **Recomendação:** os dois. A assinatura tem um titular, que é uma conta (Obras) ou um usuário (nichos pessoais e Eventos), no mesmo modelo e com as mesmas regras de ciclo.
- **Decidir em:** antes da aprovação
- **Resposta:** os dois. A assinatura tem um titular, que é uma conta (Obras) ou um usuário (nichos pessoais e Eventos), no mesmo modelo e com as mesmas regras de ciclo. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Recebimento: Pix direto no CPF até haver volume, ou Asaas desde a primeira venda?

- **Contexto:** as rodadas decidiram receber por Pix direto no CPF até haver volume; a spec pede o Asaas com CNPJ antes de vender (plano unificado, "Diferenças em relação ao plano de specs"). Pix direto não tem webhook nem nota, então cada pagamento seria conferido à mão.
- **Recomendação:** Asaas desde a primeira venda. A conta pode abrir com CPF para o sandbox e para os planos pessoais, e o CNPJ entra antes da primeira venda a uma empresa, que vai exigir nota. Assim não há um fluxo manual para desmontar depois.
- **Decidir em:** antes da aprovação
- **Resposta:** Asaas desde a primeira venda. A conta pode abrir com CPF para o sandbox e para os planos pessoais, e o CNPJ entra antes da primeira venda a uma empresa, que vai exigir nota. Assim não há um fluxo manual para desmontar depois. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — Atraso: vale a regra das rodadas, com o acesso reduzido no primeiro mês?

- **Contexto:** as rodadas decidiram 7 dias normais, acesso reduzido até o fim do primeiro mês e depois só leitura e exportação. A spec pede 7 dias e depois só leitura.
- **Recomendação:** a regra das rodadas, com "acesso reduzido" querendo dizer que o uso do dia a dia continua, mas não se criam obras, usuários nem módulos novos.
- **Decidir em:** E07
- **Resposta:** pendente

### P4 — No anual, depois dos 7 dias, há reembolso proporcional?

- **Contexto:** a spec deixa a política para o jurídico. As rodadas decidiram devolução integral em 7 dias e, depois, cancelamento no fim do ciclo.
- **Recomendação:** sem reembolso proporcional: o acesso segue até o fim do período pago e não renova, como as rodadas decidiram. O advogado confirma o texto na E08.
- **Decidir em:** E08
- **Resposta:** pendente

### P5 — Combos e descontos entram aqui ou na SPEC-33?

- **Contexto:** as rodadas decidiram combo de 10% a 25%, desconto para membros de construtora, empresa pagando nicho pessoal por assento e trabalho social com 40% (este já planejado na SPEC-36). A SPEC-33 cuida de cupons, indicação e campanhas.
- **Recomendação:** aqui fica só o anual (D2). Combos, desconto para membros e o pagamento por assento entram na SPEC-33, como regras de desconto aplicadas sobre a tabela `plano`.
- **Decidir em:** antes da aprovação
- **Resposta:** aqui fica só o anual (D2). Combos, desconto para membros e o pagamento por assento entram na SPEC-33, como regras de desconto aplicadas sobre a tabela `plano`. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)
