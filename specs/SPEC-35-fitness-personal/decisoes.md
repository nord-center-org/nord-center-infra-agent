# SPEC-35 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Personal no modo empresa, aluno convidado com o mínimo

- **Decisão:** o personal assina o Fitness no modo empresa e cadastra os alunos; o aluno convidado vê só o treino passado. Para usar dieta, registro de carga e o resto, o aluno assina o Fitness pessoal.
- **Por quê:** rodada 4 do plano unificado (q04 e q05).
- **Alternativas descartadas:** o personal usar o Fitness pessoal com acesso aos dados dos alunos.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — Os dados pessoais do aluno continuam dele

- **Decisão:** só o vínculo personal–aluno e as fichas passadas pelo personal nascem na conta do personal. Os treinos próprios, a dieta e as medidas do aluno continuam por usuário.
- **Por quê:** os nichos pessoais são por usuário (SPEC-21, respostas da P1 e da P2), e dado de saúde não pode passar para a conta de outra pessoa sem autorização.
- **Alternativas descartadas:** mover o aluno inteiro para a conta do personal.
- **Decidido por:** agente (Claude Code, Helena)

### D3 — Autorização de saúde por item e revogável

- **Decisão:** o aluno autoriza dieta, medidas e carga separadamente, e pode tirar cada autorização.
- **Por quê:** a spec pede dados de saúde só com autorização do aluno; por item é o mínimo necessário.
- **Alternativas descartadas:** uma autorização única para tudo.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Onde fica a sessão que o aluno registra num treino do personal?

- **Contexto:** a ficha é do personal, mas a sessão feita, com carga e repetições, é dado do aluno. Se ficar na conta do personal, o aluno perde o histórico ao sair; se ficar com o aluno, o personal só vê o que o aluno autorizar.
- **Recomendação:** a sessão fica com o aluno (por usuário). O personal vê sempre que a sessão foi feita e, com a autorização da E04, a carga.
- **Decidir em:** antes da aprovação
- **Resposta:** a sessão fica com o aluno (por usuário). O personal vê sempre que a sessão foi feita e, com a autorização da E04, a carga. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — O aluno precisa ter conta no NordTool para receber o treino?

- **Contexto:** o convite da SPEC-21 E09 pede um cadastro. A spec diz que o aluno convidado vê só o treino, sem dizer se ele precisa se cadastrar.
- **Recomendação:** sim, um cadastro gratuito, sem assinatura. O aluno usa o Fitness pessoal só se assinar.
- **Decidir em:** antes da aprovação
- **Resposta:** sim, um cadastro gratuito, sem assinatura. O aluno usa o Fitness pessoal só se assinar. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — Quais são as faixas de alunos e os preços?

- **Contexto:** a spec pede preço por faixa de alunos; o plano unificado tem o Fitness a R$ 11,90 no pessoal, mas não tem as faixas do personal.
- **Recomendação:** três faixas (até 10, até 30 e até 100 alunos), com o preço pela regra do plano unificado (cerca de 40% abaixo da concorrência, mais a taxa).
- **Decidir em:** E03
- **Resposta:** pendente

### P4 — O que o aluno pode autorizar o personal a ver?

- **Contexto:** hoje a parte de saúde de Treinos tem perfil e pratos da dieta, receitas e medidas corporais (`TreinoSaudeReadController`).
- **Recomendação:** três itens separados: dieta, medidas corporais e carga das sessões. Nada de saúde aparece sem autorização.
- **Decidir em:** E04
- **Resposta:** pendente
