# SPEC-15 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Sem Redis por enquanto

- **Decisão:** cache Caffeine em cada instância, com a invalidação entre réplicas pelo `LISTEN/NOTIFY` do Postgres.
- **Por quê:** um serviço a menos para manter, com custo zero até o primeiro cliente pagar.
- **Alternativas descartadas:** Redis.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — Os arquivos no bucket ficam com a SPEC-07

- **Decisão:** o dual-write entre arquivo e banco só é resolvido quando os arquivos saírem do Postgres, na SPEC-07.
- **Por quê:** hoje os arquivos ficam no próprio Postgres (`ArmazenamentoPostgresServiceImpl`), na mesma transação do dado, então não há dual-write.
- **Alternativas descartadas:** fazer agora o fluxo de arquivo pendente num bucket que ainda não existe.
- **Decidido por:** agente (Claude Code, Helena)

### D3 — A fila de e-mail já é a outbox do e-mail

- **Decisão:** a fila de e-mail continua como está; os outros efeitos externos passam a sair depois do commit pelo registro de eventos da SPEC-09.
- **Por quê:** o cadastro grava o e-mail na fila dentro da transação e o envio sai depois, com nova tentativa; isso já resolve o dual-write do e-mail.
- **Alternativas descartadas:** uma tabela `outbox` separada só para o e-mail.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Um `POST` sem a chave de idempotência continua aceito na transição?

- **Contexto:** o app Android instalado e as versões antigas do front não mandam a chave. Exigir a chave de uma vez quebra essas versões.
- **Recomendação:** sim. Sem chave, o pedido é aceito sem a proteção e fica registrado no log; a chave passa a ser obrigatória quando a versão do app com o front novo for a mínima aceita.
- **Decidir em:** antes da aprovação
- **Resposta:** sim. Sem chave, o pedido é aceito sem a proteção e fica registrado no log; a chave passa a ser obrigatória quando a versão do app com o front novo for a mínima aceita. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Quais limites de tempo valem para a requisição, o banco e o pool?

- **Contexto:** hoje só o perfil `docker` define `connection-timeout` (30 s); não há `statement_timeout`. As chamadas à IA da Lugia podem levar minutos e precisam sair de dentro das transações.
- **Recomendação:** 25 s para a requisição comum, 15 s de `statement_timeout`, 5 s de `connectionTimeout` no Hikari, e a IA fora de transação, com o próprio limite.
- **Decidir em:** E06
- **Resposta:** pendente
