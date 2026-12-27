# SPEC-39 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no pedido de origem

### D1 — Só análise, nada executa

- **Decisão:** perfil, prospecção e carteira só analisam e mostram. Nenhuma tela compra, vende, aplica ou resgata.
- **Por quê:** pedido de Nicolas (27/12/2026); evita qualquer operação financeira pelo NordTool.
- **Alternativas descartadas:** integração com corretora para executar ordens.
- **Decidido por:** zzNICK (no pedido)

### D2 — Fonte de cotação gratuita

- **Decisão:** continuar na brapi.dev, plano gratuito, que o backend já usa; nenhum custo novo sem decisão dele.
- **Por quê:** pedido de Nicolas; a brapi já está integrada (`BrapiCotacaoProvider`).
- **Alternativas descartadas:** planos pagos da brapi e dados licenciados da B3 (custo).
- **Decidido por:** zzNICK (no pedido)

## Tomadas durante o planejamento e a implementação

### D3 — Spec nova em vez de só versão de feature

- **Decisão:** o pedido vira a SPEC-39, com a feature `gestao-financeira` registrada (v1 retroativo, v2 = este pedido) na E01.
- **Por quê:** são 12 entregas em 4 repositórios, com dados sensíveis e decisões dele no meio; o fluxo de specs dá reserva por etapa, passos 👤 e aprovação.
- **Alternativas descartadas:** uma única `v2.md` de feature (sem etapas reserváveis).
- **Decidido por:** agente (Claude Code, Helena)

### D4 — Leitura local do extrato

- **Decisão:** OFX, CSV, XLSX e PDF lidos no próprio backend (POI, que já existe, e PDFBox), sem serviço externo.
- **Por quê:** o extrato não sai do servidor do NordTool; funciona sem custo.
- **Alternativas descartadas:** agregadores de Open Finance (pagos e exigem consentimento bancário); IA como leitor principal (manda o extrato para fora, ver P3).
- **Decidido por:** agente (Claude Code, Helena)

### D5 — Dono dos dados da importação

- **Decisão:** importações, lançamentos importados e regras usam o mesmo escopo de dono do módulo (`JdbcComDono`), sem coluna nova de dono.
- **Por quê:** os lançamentos importados precisam aparecer nas mesmas abas que a pessoa já usa; um dono diferente do resto do módulo esconderia os lançamentos importados de quem está num perfil de equipe. Separar os perfis de equipe por pessoa é migração dos dados atuais, fora desta spec.
- **Alternativas descartadas:** dono individual só nas tabelas novas (os importados sumiriam das abas atuais para perfis de equipe).
- **Decidido por:** agente (Claude Code, Helena), dentro da resposta da P1

## Perguntas ao responsável

<!--
Obrigatória: todo plano levanta ao menos uma pergunta sobre as decisões e dúvidas que não cabem a quem planeja.
Cada pergunta tem Recomendação, Decidir em ("antes da aprovação" ou a etapa, ex.: E03) e Resposta ("pendente" até ser respondida).
O CI recusa aprovar o plano com pergunta "antes da aprovação" pendente, e o `pegar` recusa a etapa com pergunta dela pendente.
Ao responder, mantenha a pergunta e preencha: "- **Resposta:** <texto> (AAAA-MM-DD, <login>)".
-->

### P1 — Os dados da parte pessoal são de cada dono ou da equipe?

- **Contexto:** hoje a Gestão financeira é da equipe (dono nulo) para todos os perfis menos o Básico (`EscopoDono`). Extrato pessoal na visão da equipe deixaria qualquer membro ver o banco de outro.
- **Recomendação:** tudo o que esta spec cria (importações, lançamentos importados, regras, perfil, análise) é por dono. Os lançamentos de equipe de hoje continuam como estão; migrar os antigos para dono fica para depois, se ele quiser.
- **Decidir em:** antes da aprovação
- **Resposta:** usar a recomendação: tudo o que a spec cria segue o escopo de dono que o módulo já usa (`JdbcComDono`/`EscopoDono`), então cada conta Básica vê só os seus e os perfis de equipe continuam no conjunto da equipe, como o resto da Gestão financeira (ver D5). (2026-12-27, zzNICK)

### P2 — Quais bancos ganham perfil pronto de CSV e PDF?

- **Contexto:** OFX é padrão; CSV e PDF mudam por banco.
- **Recomendação:** os bancos onde ele tem conta hoje (ele diz quais), mais um leitor genérico pelo cabeçalho para os outros.
- **Decidir em:** E03
- **Resposta:** usar a recomendação: OFX mais leitor genérico de CSV e XLSX pelo cabeçalho na primeira entrega; perfis de banco específicos entram quando ele disser quais bancos usa. (2026-12-27, zzNICK)

### P3 — Pode usar IA para ler o que o leitor não entender?

- **Contexto:** o backend já fala com a API da Anthropic (Lugia). Mandar trechos de extrato para lá é tirar dado financeiro do servidor.
- **Recomendação:** não por padrão. Só o leitor local; o que ele não entender vira aviso para baixar o OFX. Se ele quiser IA, só com as descrições mascaradas (sem nome, conta ou documento) e um interruptor nas configurações.
- **Decidir em:** E04
- **Resposta:** usar a recomendação: sem IA; só o leitor local. (2026-12-27, zzNICK)

### P4 — Lançar direto, sem tela de revisão?

- **Contexto:** o pedido diz que o trabalho dele é só anexar.
- **Recomendação:** lançar direto como realizado, com resumo depois e "Desfazer importação"; o que não tiver categoria fica "A classificar", sem travar o resto.
- **Decidir em:** antes da aprovação
- **Resposta:** usar a recomendação: lançar direto como realizado, com resumo e "Desfazer importação"; sem categoria vai para "A classificar". (2026-12-27, zzNICK)

### P5 — Guardar o arquivo original do extrato?

- **Contexto:** guardar ajuda a reprocessar, mas é mais um dado sensível parado.
- **Recomendação:** não guardar. Ler em memória, gravar só os lançamentos e o hash do arquivo para reconhecer reenvio.
- **Decidir em:** antes da aprovação
- **Resposta:** usar a recomendação: não guardar o arquivo; só os lançamentos e o hash. (2026-12-27, zzNICK)

### P6 — O mês fecha sozinho ou só avisa?

- **Contexto:** fechar trava os lançamentos e gera os fixos do mês seguinte (`FinanceiroProjecaoService.fechar`).
- **Recomendação:** o painel se monta sozinho sempre; o fechamento só avisa e fecha com um toque, porque um extrato atrasado depois do fechamento não entraria.
- **Decidir em:** E08
- **Resposta:** usar a recomendação: o painel se monta sozinho; o fechamento avisa e fecha com um toque. (2026-12-27, zzNICK)

### P7 — Aceitar a cotação com até 30 min de atraso?

- **Contexto:** a brapi tem atraso mínimo de 15 min em todos os planos e, no gratuito, atualiza a cada 30 min; nenhum plano público é tempo real (FAQ da brapi, 27/12/2026). Tempo real de verdade exige dado licenciado da B3, pago.
- **Recomendação:** aceitar, com a hora e o atraso escritos na tela. Rever se ele quiser pagar no futuro.
- **Decidir em:** E12
- **Resposta:** usar a recomendação: aceitar a cotação gratuita com o atraso escrito na tela. (2026-12-27, zzNICK)

### P8 — Texto do perfil e aviso de que não é recomendação

- **Contexto:** análise de perfil e ranking de investimentos parecem recomendação, que no Brasil é atividade regulada.
- **Recomendação:** questionário de 8 a 10 perguntas aprovado por ele (E10, passo 3) e aviso fixo: "Análise educativa feita com os seus dados. Não é recomendação de investimento, e o NordTool não aplica nem resgata dinheiro."
- **Decidir em:** E10
- **Resposta:** usar a recomendação: aviso fixo de análise educativa; o texto das perguntas passa pela aprovação dele na E10 (passo 3). (2026-12-27, zzNICK)

### P9 — Critério do "melhor aporte agora"

- **Contexto:** "valendo mais a pena" precisa de uma regra clara para não virar palpite.
- **Recomendação:** nota de 0 a 100 = 50% distância da alocação-alvo que ele define + 30% desconto do preço contra a média de 52 semanas + 20% dividend yield de 12 meses, com o peso editável e o porquê em uma linha.
- **Decidir em:** E12
- **Resposta:** usar a recomendação: nota 50% alocação-alvo, 30% desconto contra a média de 52 semanas, 20% dividend yield, pesos editáveis. (2026-12-27, zzNICK)

### P10 — Reserva do gasto sugerido

- **Contexto:** o gasto sugerido precisa deixar sobra.
- **Recomendação:** guardar 10% das entradas recorrentes, editável.
- **Decidir em:** E09
- **Resposta:** usar a recomendação: reserva de 10% das entradas recorrentes, editável. (2026-12-27, zzNICK)
