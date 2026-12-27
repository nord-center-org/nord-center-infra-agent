# SPEC-06 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D0 — OpenTelemetry no código, ferramenta trocável

- **Decisão:** instrumentar com OpenTelemetry, neutro de fornecedor, e começar por uma ferramenta no plano gratuito. A spec recomenda o Grafana Cloud.
- **Por quê:** a escolha da ferramenta vira configuração de destino e pode mudar sem mexer no código.
- **Alternativas descartadas:** agente proprietário do Datadog (aprisionamento e custo que cresce rápido).
- **Decidido por:** zzNICK (plano de specs de 26/11/2026)

## Tomadas durante o planejamento e a implementação

### D1 — A rota antiga de health continua, ligada ao readiness

- **Decisão:** `GET /nord-tool/health` continua existindo e passa a devolver o resultado do readiness do Actuator.
- **Por quê:** a rota já é pública, testada pelos guards de segurança e citada no README. Quem a usa hoje (Railway, monitores) não quebra.
- **Alternativas descartadas:** apagar a rota (quebra quem usa); manter a resposta fixa (continua dizendo "ok" com o banco fora).
- **Decidido por:** agente (Claude Code, Helena), sujeito à aprovação do plano

### D2 — Nenhum dado pessoal vai para a ferramenta

- **Decisão:** o evento é montado por allowlist: `idCorrelacao`, rota como padrão (sem valores), versão e categoria/classe do erro. No MVP não vai nem o id do usuário: id ligado a uma conta não é anônimo. Sem e-mail, nome, URL real, mensagem ou stack brutas, breadcrumbs, storage, corpo, cabeçalhos, texto digitado ou gravação de sessão; o que não puder ser limpo é descartado. Testes com dados canário conferem o payload final.
- **Por quê:** a ferramenta é um suboperador (SPEC-20), e o mínimo necessário para achar o erro é o `idCorrelacao`, a rota e a versão. Com o `idCorrelacao`, o log do backend (que fica no Railway) liga o erro à requisição sem mandar o usuário para fora. Revisão do Bento no #252.
- **Alternativas descartadas:** replay de sessão no front, que ajudaria a reproduzir o erro, mas grava o que a pessoa digita; enviar o id do usuário, que só voltaria com uma finalidade registrada (SPEC-20).
- **Decidido por:** agente (Claude Code, Helena), sujeito à aprovação do plano

## Perguntas ao responsável

### P1 — Qual ferramenta de captura de erros, no plano gratuito?

- **Contexto:** a spec recomenda o Grafana Cloud, por cobrir depois logs, métricas e traces na mesma conta. Para erros, o Sentry é o mais usado e tem SDK para Java e navegador. Os limites gratuitos mudam, então o plano não fixa números: o ADR da E02 confere no dia.
- **Recomendação:** decidir pelo ADR da E02, que é uma etapa própria e sai antes, com o critério do plano. Se as duas atenderem, preferir o Grafana Cloud, para os logs (E06) e as métricas (E07) não precisarem de outra conta. A conta é criada pelo Nicolas (passo 👤 da E03), sem custo.
- **Decidir em:** E03
- **Resposta:** Sentry no plano gratuito Developer, região UE, conforme o [ADR-018](../../decisions.md#adr-018-sentry-no-plano-gratuito-para-a-captura-de-erros-spec-06): no dia da conferência, só ele teve os critérios do plano confirmados nas páginas oficiais; o Grafana Cloud fica para a reavaliação da E06 e da E07. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação, que era decidir pelo ADR da E02 (2026-12-18, zzNICK)

### P2 — A parte do MVP (E01 a E05) sai do bloqueio da SPEC-03?

- **Contexto:** a ficha põe a SPEC-06 inteira atrás da SPEC-03 (Spring Boot novo), mas o health check, a captura de erros e os alertas funcionam no Spring Boot 2.7 de hoje. Só os logs em JSON (E06) e as métricas e traces (E07) precisam do Spring Boot novo. Com o bloqueio inteiro, a visibilidade mínima do MVP espera a migração toda da SPEC-03.
- **Recomendação:** mover a SPEC-03 de "Bloqueada por" para "Depende de" e marcar a E06 e a E07 como `bloqueada` (SPEC-03), conforme `policies/specs.md` ("dependência parcial vira etapa bloqueada"). A E01 a E05 podem começar depois da aprovação.
- **Decidir em:** antes da aprovação
- **Resposta:** mover a SPEC-03 de "Bloqueada por" para "Depende de" e marcar a E06 e a E07 como `bloqueada` (SPEC-03), conforme `policies/specs.md` ("dependência parcial vira etapa bloqueada"). A E01 a E05 podem começar depois da aprovação. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P3 — Para onde vão os alertas?

- **Contexto:** o alerta precisa de um destino que alguém leia. Hoje não há canal de equipe registrado para isso. O e-mail transacional da SPEC-38 ainda não existe.
- **Recomendação:** o e-mail dos donos (Nicolas Gustavo e Nicolas Correia), direto pela ferramenta, sem custo. Um canal de equipe pode entrar depois, se existir.
- **Decidir em:** E05
- **Resposta:** o e-mail dos donos, direto pela ferramenta, sem custo. Como o plano Developer do Sentry tem 1 usuário (ADR-018), o alerta vai para o e-mail da conta do Nicolas; o Nicolas Correia entra quando houver um canal de equipe ou um segundo usuário sem custo. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)
