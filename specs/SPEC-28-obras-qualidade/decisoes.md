# SPEC-28 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Qualidade no padrão da Cury

- **Decisão:** RTE com programação, notas e corpos de prova aos 7 e 28 dias; RDO com fechamento por aceite; FVS com versão, critério e reinspeção; aceite do morador por link com código de uso único.
- **Por quê:** rodada 2 do plano unificado (q08, q09 e q10).
- **Alternativas descartadas:** depender de sistema externo para a qualidade.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — Partir do Diário v2 e das FVs v2

- **Decisão:** as mudanças entram como versões novas das features `diario-obra` e `controle-fvs`, sem refazer o que já existe (fechamento com PDF, histórico, reabertura com motivo e reinspeção).
- **Por quê:** a spec pede para conferir essas features, que já cobrem parte do pedido.
- **Alternativas descartadas:** telas novas no lugar das atuais.
- **Decidido por:** agente (Claude Code, Helena)

### D3 — Um registro único de documentos fechados

- **Decisão:** PDF do diário, aceite do morador e outros documentos fechados entram num só registro, com versão e hash.
- **Por quê:** a regra "não muda, corrige com versão nova" vale para todos; um lugar só evita três jeitos de fazer.
- **Alternativas descartadas:** hash e versão em cada módulo.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Que campos do RDO completo faltam no diário de hoje?

- **Contexto:** o diário de hoje tem resumo e fotos com legenda por dia. Um RDO costuma ter também clima, efetivo por função, equipamentos, serviços executados e ocorrências.
- **Recomendação:** acrescentar clima (manhã e tarde), efetivo por função, serviços executados por local e ocorrências, no modelo de RDO que a Cury usa hoje.
- **Decidir em:** E02
- **Resposta:** pendente

### P2 — A pendência da FV reprovada vai para o Mapeamento de pendências?

- **Contexto:** a reinspeção já existe nas FVs; a spec pede que a reprova gere pendência. O Mapeamento de pendências já tem foto e revisão diária.
- **Recomendação:** sim. A reprova abre uma pendência no Mapeamento, ligada à FV, e ela fecha quando a reinspeção é aprovada.
- **Decidir em:** E03
- **Resposta:** pendente

### P3 — De onde vem o padrão da Cury para o RTE?

- **Contexto:** a spec pede o RTE no padrão da Cury, com cabeçalho editável. O padrão não está no repositório.
- **Recomendação:** você envia um RTE preenchido da Cury, sem dados de pessoas, e eu monto o modelo e o cabeçalho a partir dele.
- **Decidir em:** E04
- **Resposta:** pendente

### P4 — O aceite por link com código basta como registro da entrega?

- **Contexto:** o aceite do morador registra nome, data, hora, o código de uso único e o hash do documento, mas não é uma assinatura digital certificada.
- **Recomendação:** sim para a primeira versão, como registro da entrega das chaves. Se a construtora precisar de valor de assinatura, ela continua usando a assinatura que já usa e anexa ao registro.
- **Decidir em:** antes da aprovação
- **Resposta:** sim para a primeira versão, como registro da entrega das chaves. Se a construtora precisar de valor de assinatura, ela continua usando a assinatura que já usa e anexa ao registro. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)
