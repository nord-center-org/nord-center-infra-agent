# SPEC-09 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Monólito modular, um deploy só, migrado um contexto por vez

- **Decisão:** cada contexto vira um módulo com API pública e interior escondido, no mesmo deploy, migrado aos poucos e sem mudar rota nem contrato.
- **Por quê:** organizar por domínio sem o custo de vários serviços (L-29, L-33).
- **Alternativas descartadas:** separar em microsserviços; reescrever de uma vez.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — Lista de transição que só diminui

- **Decisão:** os pacotes de hoje ficam num módulo de transição com a lista fechada das dependências que já existem; cada contexto migrado sai da lista, e nenhuma entrada nova é aceita.
- **Por quê:** a verificação liga no primeiro dia e impede dependências novas, sem esperar a migração inteira.
- **Alternativas descartadas:** ligar a verificação só no fim, quando a arquitetura já poderia ter piorado.
- **Decidido por:** agente (Claude Code, Helena)

### D3 — As E01 e E02 vêm antes das SPEC-21 e 22

- **Decisão:** a arquitetura alvo e a verificação no build saem primeiro, para os módulos novos de conta, assinaturas e plano gratuito já nascerem no formato modular.
- **Por quê:** a spec pede que esses módulos nasçam modulares; sem a steering e a guarda, eles nasceriam no formato velho e teriam de ser migrados depois.
- **Alternativas descartadas:** escrever as SPEC-21 e 22 no formato velho e migrar na E06.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — O mapa de contextos segue os nichos?

- **Contexto:** a spec propôs nove contextos em 26/11/2026, antes da separação em nichos. Hoje há Obras, Pessoal, Fitness, Músicos e Games, mais o módulo Eventos, e as assinaturas são por nicho.
- **Recomendação:** sim. Contextos: Conta e acesso; Assinaturas (SPEC-22, 23 e 33); Obras, em quatro submódulos (cadastro, vistoria e entrega, planejamento, registro de campo); Pessoal; Eventos; Fitness; Músicos; Games; Assistente; e o núcleo compartilhado.
- **Decidir em:** antes da aprovação
- **Resposta:** sim. Contextos: Conta e acesso; Assinaturas (SPEC-22, 23 e 33); Obras, em quatro submódulos (cadastro, vistoria e entrega, planejamento, registro de campo); Pessoal; Eventos; Fitness; Músicos; Games; Assistente; e o núcleo compartilhado. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Qual é o contexto piloto?

- **Contexto:** a spec sugere Vida pessoal ou Caixinha. Depois da separação, a Vida pessoal virou Fitness e Eventos, e a Caixinha faz parte do Pessoal. A SPEC-35 vai mexer no Fitness logo depois.
- **Recomendação:** Fitness. É pequeno, é só por usuário e, migrado primeiro, a SPEC-35 já nasce no formato novo.
- **Decidir em:** antes da aprovação
- **Resposta:** Fitness. É pequeno, é só por usuário e, migrado primeiro, a SPEC-35 já nasce no formato novo. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — Spring Modulith ou ArchUnit para verificar as fronteiras?

- **Contexto:** o `develop` do backend já está no Spring Boot 4.2.1, que o Spring Modulith exige. O Modulith também traz o registro de publicação de eventos e a documentação dos módulos.
- **Recomendação:** Spring Modulith, com o `verify` numa guarda em `guard/`.
- **Decidir em:** E02
- **Resposta:** pendente

### P4 — "EDD" quer dizer Event-Driven Design?

- **Contexto:** a spec leu L-28 como Event-Driven Design e deixou a outra leitura (Eval-Driven Development, para os agentes de IA) para a SPEC-02.
- **Recomendação:** sim, Event-Driven Design aqui; a avaliação dos agentes fica na SPEC-02.
- **Decidir em:** E03
- **Resposta:** pendente

### P5 — O MapStruct entra com a reorganização?

- **Contexto:** o ADR-017 adiou o MapStruct para esta spec. Hoje a conversão é manual, explícita e testada.
- **Recomendação:** decidir no piloto, medindo quantas conversões há no Fitness. Se forem poucas, a conversão manual continua e um ADR novo registra isso.
- **Decidir em:** E04
- **Resposta:** pendente
