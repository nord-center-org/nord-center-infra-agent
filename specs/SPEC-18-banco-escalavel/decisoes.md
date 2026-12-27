# SPEC-18 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — CQRS sem event sourcing

- **Decisão:** leitura e escrita por caminhos separados, sem *event sourcing*.
- **Por quê:** permite mandar as leituras para a réplica sem reescrever o sistema; o *event sourcing* seria complexidade sem ganho.
- **Alternativas descartadas:** *event sourcing*.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — A verificação do CQRS vem antes da réplica

- **Decisão:** a E04 sai antes e independente das outras, com uma guarda que falha quando uma leitura grava.
- **Por quê:** a réplica só é segura se toda leitura for `readOnly`; a guarda garante isso antes de existir réplica.
- **Alternativas descartadas:** conferir à mão quando a réplica chegar.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — A partir de quanto tempo uma consulta é lenta?

- **Contexto:** a spec sugere 200 ms para o `auto_explain`.
- **Recomendação:** 200 ms, revisado depois da primeira semana de medição.
- **Decidir em:** E01
- **Resposta:** pendente

### P2 — Quando a réplica e o particionamento entram?

- **Contexto:** a spec diz "só quando os números pedirem". Sem gatilho escrito, a decisão fica solta.
- **Recomendação:** a réplica entra quando o primário passar de 70% de CPU no pico por uma semana, ou quando o p95 das leituras passar do SLO da SPEC-08 por causa do banco; o particionamento, quando uma tabela passar de 10 milhões de linhas ou de 5 GB.
- **Decidir em:** E05
- **Resposta:** pendente
