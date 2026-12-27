# SPEC-25 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Toda conta nasce pessoal ou empresa

- **Decisão:** no pessoal não há convite nem papéis, e a mesma pessoa registra e aprova; na empresa há papéis e aprovação em etapas. A conta pessoal vira empresa a qualquer momento, levando os dados; o caminho de volta só com uma pessoa e confirmação.
- **Por quê:** atender do engenheiro autônomo à construtora com o mesmo sistema.
- **Alternativas descartadas:** só modo empresa (plano de specs de 26/11/2026).
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — Os nichos pessoais continuam fora da conta

- **Decisão:** o tipo da conta vale para Obras. Pessoal, Fitness e Músicos continuam por usuário (`id_usuario_dono`), com ou sem conta.
- **Por quê:** é a resposta do responsável às P1 e P2 da SPEC-21 (2026-12-18): a conta vale só para os módulos de empresa e os pessoais seguem por usuário.
- **Alternativas descartadas:** criar uma conta pessoal para cada pessoa e mover os módulos pessoais para ela.
- **Decidido por:** agente (Claude Code, Helena), a partir das respostas da SPEC-21

### D3 — Virar empresa é trocar o tipo, sem mover dados

- **Decisão:** a conta pessoal e a de empresa são a mesma linha de `conta`; virar empresa muda o tipo e libera convites e papéis.
- **Por quê:** os dados já estão na conta, então nada se copia e a guarda de isolamento continua valendo.
- **Alternativas descartadas:** criar uma conta nova de empresa e copiar os dados da pessoal.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — A conta pessoal nasce no cadastro de qualquer pessoa ou só para quem usa Obras?

- **Contexto:** pela SPEC-21 (respostas da P1 e da P2), os nichos pessoais são por usuário e não precisam de conta. A conta pessoal só serve para Obras sozinho, como no plano Obras Campo.
- **Recomendação:** só para quem usa Obras sozinho. Quem só usa Pessoal, Fitness ou Músicos segue sem conta, como hoje.
- **Decidir em:** antes da aprovação
- **Resposta:** só para quem usa Obras sozinho. Quem só usa Pessoal, Fitness ou Músicos segue sem conta, como hoje. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Uma pessoa pode ter a conta pessoal e também participar de empresas?

- **Contexto:** um engenheiro pode trabalhar por conta própria e também numa construtora que usa o NordTool. A SPEC-21 E01 já prevê uma pessoa em mais de uma conta, com troca de conta.
- **Recomendação:** sim. A conta pessoal é mais uma conta dela, e a troca da SPEC-21 E12 alterna entre elas.
- **Decidir em:** antes da aprovação
- **Resposta:** sim. A conta pessoal é mais uma conta dela, e a troca da SPEC-21 E12 alterna entre elas. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — O que acontece com o plano e o preço ao virar empresa?

- **Contexto:** Obras Campo custa R$ 29,90 e Obras Construtora R$ 239,90 no plano unificado. A troca de modo muda o plano.
- **Recomendação:** a troca muda o plano pela SPEC-22, com o valor proporcional no ciclo em andamento; se o pagamento da diferença falhar, valem as regras de atraso, sem perder dados.
- **Decidir em:** E04
- **Resposta:** pendente

### P4 — O que acontece com convites e papéis ao voltar para pessoal?

- **Contexto:** a volta só existe com uma pessoa ativa, mas podem existir convites pendentes e um histórico de papéis.
- **Recomendação:** os convites pendentes são cancelados e o histórico de papéis fica na auditoria, sem valer mais.
- **Decidir em:** E05
- **Resposta:** pendente

### P5 — No modo pessoal, a aprovação é automática ou com um clique da própria pessoa?

- **Contexto:** hoje há liberação por cargo nas chaves, FVs aprovadas e "Liberado para" nos projetos. No modo pessoal, não há outra pessoa para aprovar.
- **Recomendação:** um clique de confirmar da própria pessoa, registrado com ela como autora, sem fila de aprovação. Assim o registro mostra quem aprovou.
- **Decidir em:** E02
- **Resposta:** pendente

### P6 — As pessoas do perfil Básico de hoje são o modo pessoal?

- **Contexto:** o cadastro feito pela própria pessoa cria o perfil Básico (`CadastroServiceImpl`), que já vê só os próprios dados pessoais (`EscopoDono`).
- **Recomendação:** sim. Elas são o modo pessoal e só ganham uma conta pessoal quando passam a usar Obras.
- **Decidir em:** E01
- **Resposta:** pendente
