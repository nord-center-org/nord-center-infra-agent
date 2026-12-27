# SPEC-31 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Pós-obra completo e obras do condomínio

- **Decisão:** assistência técnica com garantia e SLA, manutenção preventiva, condomínio, locação e venda, e uma versão simplificada do controle de obras para reformas do condomínio; plano Pós-obra vendável a administradoras.
- **Por quê:** rodada 2 do plano unificado (q14).
- **Alternativas descartadas:** parar o NordTool na entrega das chaves.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — Separar o motor do SAC antes da assistência

- **Decisão:** o que o SAC tem de genérico vira um motor com canais; o SAC interno vira um canal, sem mudança para quem usa.
- **Por quê:** a spec pede para reaproveitar o SAC, e misturar chamados de moradores com os pedidos internos ao NordTool exporia dados e confundiria a esteira.
- **Alternativas descartadas:** copiar o SAC para um módulo novo; usar o SAC como está, com um filtro.
- **Decidido por:** agente (Claude Code, Helena)

### D3 — Locação e venda ficam fora desta primeira versão

- **Decisão:** o plano cobre assistência, preventiva, condomínio e obras do condomínio; locação e venda ficam como pergunta para uma etapa futura.
- **Por quê:** os itens de "O que fazer" da spec não citam locação e venda, e eles pedem cadastro de imóveis e contratos próprios.
- **Alternativas descartadas:** incluir locação e venda agora.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — A assistência técnica pode usar o motor do SAC?

- **Contexto:** o SAC v6 é o canal interno para pedir mudanças no NordTool aos administradores, com tipo, conversa, prints, status, reabertura e notificações. A spec pede para a assistência reaproveitar esse motor.
- **Recomendação:** sim, separando o motor em canais (D2): o SAC interno continua igual, e cada conta ganha o próprio canal de assistência.
- **Decidir em:** antes da aprovação
- **Resposta:** sim, separando o motor em canais (D2): o SAC interno continua igual, e cada conta ganha o próprio canal de assistência. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Quais prazos de garantia e de atendimento valem por padrão?

- **Contexto:** a garantia muda por sistema do prédio, e a construtora pode ter prazos próprios de atendimento.
- **Recomendação:** os prazos de garantia por sistema da norma de desempenho como padrão, ajustáveis por conta; atendimento em 7 dias corridos para a primeira visita, ajustável.
- **Decidir em:** E02
- **Resposta:** pendente

### P3 — O que a construtora continua vendo depois da transição?

- **Contexto:** depois da transição, o condomínio é dono dos dados, mas a construtora ainda responde pela garantia.
- **Recomendação:** só os chamados de assistência dentro da garantia, com as fotos e a conversa deles; nada de manutenção preventiva nem de reformas do condomínio.
- **Decidir em:** E03
- **Resposta:** pendente

### P4 — De onde vem o modelo do plano preventivo?

- **Contexto:** o manual de uso e manutenção de cada prédio traz as manutenções e a periodicidade.
- **Recomendação:** um modelo pronto com os sistemas mais comuns, que a construtora preenche a partir do manual do prédio na transição, e o condomínio ajusta.
- **Decidir em:** E04
- **Resposta:** pendente
