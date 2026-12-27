# SPEC-29 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Esteira própria, sem depender do Sienge

- **Decisão:** solicitação, cotação, pedido e aprovação em etapas; depois, material (ordem de compra e recebimento) ou mão de obra (minuta, contrato e medições). No modo pessoal, sem aprovação em etapas. Não executa pagamento.
- **Por quê:** sistema autossuficiente (rodada 2, q13).
- **Alternativas descartadas:** integrar com o Sienge como obrigatório.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — O contrato vira a base das Medições que já existem

- **Decisão:** as Medições continuam a mesma tela e passam a apontar para o contrato gerado; as já lançadas ficam como estão.
- **Por quê:** a tela de Medições já tem contrato, valor, memorial, status e versão, lançados à mão.
- **Alternativas descartadas:** uma tela de medição nova só para os contratos da esteira.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — O fornecedor é uma das empresas que já estão no cadastro?

- **Contexto:** o cadastro de `empresas` guarda as empresas que trabalham nas obras, separado da conta do cliente (SPEC-21, D2).
- **Recomendação:** sim. O fornecedor é uma empresa do cadastro, com os dados de compra a mais. Assim a mesma empresa aparece na obra, no pedido e no contrato.
- **Decidir em:** antes da aprovação
- **Resposta:** sim. O fornecedor é uma empresa do cadastro, com os dados de compra a mais. Assim a mesma empresa aparece na obra, no pedido e no contrato. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Quais são as faixas de valor e quem aprova cada uma?

- **Contexto:** a spec pede aprovação por valor e papel, sem dizer as faixas.
- **Recomendação:** três faixas configuráveis por conta, com o padrão: até R$ 5 mil, o engenheiro da obra; até R$ 50 mil, o coordenador; acima, a diretoria.
- **Decidir em:** E03
- **Resposta:** pendente

### P3 — De onde vem o modelo de minuta de contrato?

- **Contexto:** a minuta é gerada por modelo, e o texto de um contrato é jurídico.
- **Recomendação:** cada conta envia o próprio modelo, com campos marcados; o NordTool não traz um texto de contrato pronto.
- **Decidir em:** E05
- **Resposta:** pendente

### P4 — Quais dados vão para o Sienge?

- **Contexto:** a exportação é opcional; o formato depende da versão do Sienge do cliente.
- **Recomendação:** pedidos, contratos e medições, num arquivo de planilha no layout de importação que a Cury usa hoje.
- **Decidir em:** E06
- **Resposta:** pendente
