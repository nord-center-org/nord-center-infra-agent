# SPEC-22 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

O módulo que vende e cobra o NordTool, montado atrás de uma interface de gateway (`GatewayPagamentoProvider`), no mesmo padrão do `ArmazenamentoService` e do `ProvedorEmailService`, para o Asaas entrar sem prender o resto do sistema. O backend, o banco, os webhooks e a conciliação ficam com a Helena; a página de planos e a tela Assinatura, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), linha 15). Cada um revisa as etapas do outro.

Pelas respostas da P1 e da P2 da SPEC-21, a conta vale só para os módulos de empresa e os nichos pessoais seguem por usuário. Por isso a assinatura tem um titular, que é uma conta (Obras) ou um usuário (Pessoal, Fitness, Músicos e o módulo Eventos) (P1). No começo só Obras cobra; os outros nichos ligam a cobrança quando passam nas portas de qualidade ([plano unificado](../plano-unificado/README.md), "Estratégia e escopo").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 ADR do gateway e interface com gateway falso | gateway, plano B | infra, backend | Helena | 8–12 h | P2 |
| E02 Planos versionados e limites | modelo `plano` | sql, backend | Helena | 12–16 h | E01, SPEC-21 E10, P1, P5 |
| E03 Assinatura, fatura e ciclo de vida | modelo, ciclo | sql, backend | Helena | 20–26 h | E02, SPEC-21 E01 |
| E04 Webhooks seguros e idempotentes | segurança (webhooks) | sql, backend | Helena | 16–20 h | E03 |
| E05 Integração com o Asaas no sandbox | checkout, recorrência, nota | backend | Helena | 24–32 h | E04, 👤 conta sandbox |
| E06 Troca de plano, arrependimento e cancelamento | fluxos, cancelamento | backend | Helena | 16–20 h | E05, SPEC-12 itens 1 e 2 |
| E07 Atraso, suspensão e conciliação diária | ciclo 4 e 5, reconciliação | backend | Helena | 16–22 h | E05, SPEC-06, P3 |
| E08 Termos da assinatura e aceite de quem contrata | diretrizes | backend, infra | Helena | 10–14 h | SPEC-20 E01 e E03, P4 |
| E09 Telas: planos, checkout e Assinatura | fluxos, cancelamento | frontend | Bento | 24–32 h | E05 a E08, SPEC-21 E12 |
| E10 Ensaio no sandbox e virada para produção | aceite | backend, infra | Helena | 8–12 h | E09, 👤 conta com CNPJ, contador e advogado |

**Total:** 154 a 206 horas, dentro do prazo da spec (192 a 248 horas) contando as revisões.

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E03 ──► E04 ──► E05 ──► E06 ──┐
                                   └──► E07 ──┼──► E09 ──► E10
E08 (textos, em paralelo desde já) ───────────┘
```

- **E01** é a primeira e não precisa de conta no gateway: o gateway falso cobre os testes até a E05.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-21 (campo "Bloqueada por"). A E01 e a E08 não usam a conta e podem ser liberadas antes, se o responsável quiser.
- **E02 a E04** precisam da `conta` da SPEC-21 E01 e do serviço único de limites da SPEC-21 E10.
- **E05** para no passo 👤 da conta de sandbox do Asaas.
- **E06 e E07** andam em paralelo depois da E05; mexem em serviços diferentes do mesmo módulo e integram pela máquina de estados da E03.
- **E08** é texto e anda em paralelo, junto com a SPEC-20 E01.
- **E10** é a única que mexe com dinheiro de verdade e só roda depois do aceite do dono.
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — ADR do gateway e interface com gateway falso

**O que fazer:** registrar no ADR a escolha do Asaas (comparativo da spec, refeito com os preços da data) e o Stripe como plano B (P2). No backend, criar a interface `GatewayPagamentoProvider` com o que o NordTool usa: criar cliente, criar assinatura com link de checkout hospedado, consultar assinatura e fatura, cancelar, estornar, emitir e cancelar nota. Uma implementação falsa, só para testes e para o localhost, responde como o gateway e gera eventos, para as etapas seguintes andarem sem conta.

**Execução:**

1. 🤖 ADR novo em `decisions.md` no `nord-center-infra-agent`, com o comparativo e o plano B.
2. 🤖 Interface, gateway falso e testes no backend, sem dado de cartão em nenhum tipo.

**Aceite:** o ADR está integrado; os testes criam, consultam e cancelam uma assinatura pelo gateway falso.

## E02 — Planos versionados e limites

**O que fazer:** a tabela `plano` com código, nome, periodicidade (gratuito, mensal, anual), preço, limites e versão. Mudar o preço cria uma versão nova; quem assina fica na versão dele até o aviso de reajuste. Os valores iniciais são os do plano unificado (Obras Campo R$ 29,90, Obras Construtora R$ 239,90 com obra e usuário a mais, Pessoal, Fitness e Músicos, Eventos como módulo), com o anual a dez mensalidades (D2). O serviço único de limites da SPEC-21 E10 passa a ler os limites daqui. Combos e descontos ficam na SPEC-33 (P5).

**Execução:**

1. 🤖 DDL do `plano` e dos limites no `nord-tool-scripts-sql`, com os planos iniciais e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Leitura dos planos e ligação com o serviço de limites, com testes de versão e de limite.

**Aceite:** o serviço de limites responde pelo plano; uma versão nova do preço não muda quem já assina.

## E03 — Assinatura, fatura e ciclo de vida

**O que fazer:** as tabelas `assinatura`, `fatura` e `historico_assinatura` e a máquina de estados da spec (gratuito, ativa, em arrependimento, inadimplente, suspensa, cancelamento agendado, encerrada). Toda troca de estado passa por um único serviço, grava no histórico imutável quem, quando, de onde e de qual para qual estado, e chama o serviço de limites. O titular é a conta ou o usuário (P1).

**Execução:**

1. 🤖 DDL das três tabelas, com o histórico só de inclusão, e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Serviço do ciclo de vida, com teste de cada transição permitida e de cada transição recusada.

**Aceite:** nenhuma transição fora da máquina de estados passa; toda transição deixa uma linha no histórico.

## E04 — Webhooks seguros e idempotentes

**O que fazer:** a rota pública dos webhooks verifica o token ou a assinatura do gateway e a janela de tempo, grava o evento em `evento_pagamento` com o id externo único e responde na hora. O processamento roda fora da requisição, com novas tentativas e fila de falhas, no mesmo padrão da fila de e-mail (`EmailFilaServiceImpl`). Antes de mudar qualquer estado, o backend reconsulta o gateway pela API, em vez de confiar no corpo do webhook.

**Execução:**

1. 🤖 DDL do `evento_pagamento` e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Rota, verificação, fila e reconsulta, com testes pelo gateway falso: assinatura inválida recusada, evento repetido sem efeito, falha temporária tentada de novo.

**Aceite:** critério 4 da spec, na parte dos webhooks: assinatura inválida é recusada e o mesmo webhook repetido não duplica nada.

## E05 — Integração com o Asaas no sandbox

**O que fazer:** a implementação `AsaasGatewayProvider` da interface: cliente, assinatura recorrente com checkout hospedado (Pix, boleto e cartão, sem o cartão passar pelo NordTool), faturas e nota fiscal de serviço pela API. As chaves ficam em secret por ambiente: sandbox no `develop` e no localhost; produção só na E10.

**Execução:**

1. 🤖 Implementação e testes de contrato contra respostas gravadas do sandbox, sem chave no repositório.
2. 👤 **Nicolas (dono):** criar a conta de sandbox do Asaas, gerar a chave de API e o token do webhook e guardar os dois como variáveis do serviço de `develop` (nomes no PR da etapa). Conferir: a consulta de saúde do gateway responde "conectado" no ambiente de `develop`. **Confirmado:** pendente
3. 🤖 Teste ponta a ponta no sandbox: assinatura mensal e anual pagas por Pix, nota emitida e limites liberados.

**Aceite:** critério 1 da spec, no sandbox: uma conta gratuita assina o mensal e o anual, recebe a nota e tem os limites liberados sem intervenção manual.

## E06 — Troca de plano, arrependimento e cancelamento

**O que fazer:** subir de plano ou ir do mensal para o anual vale na hora, com crédito proporcional; descer vale no fim do período, avisando o que passa dos limites. O cancelamento é uma ação só, disponível 24 horas, com protocolo na tela e por e-mail. Dentro dos 7 dias, devolve 100% pelo gateway e cancela a nota; depois, mantém o acesso até o fim do período e não renova (P4). O motivo é opcional e nunca bloqueia. Trocar plano, cancelar e mudar dados fiscais exigem administrador da conta, 2FA e reautenticação (SPEC-12).

**Execução:**

1. 🤖 Serviços e rotas, com testes dos prazos (6 e 8 dias depois da contratação) e da exigência de 2FA.

**Aceite:** critério 2 da spec pelo backend: o cancelamento gera protocolo e mantém o acesso até o fim do período; dentro de 7 dias, devolve tudo e cancela a nota.

## E07 — Atraso, suspensão e conciliação diária

**O que fazer:** pagamento recusado leva a inadimplente, com aviso por e-mail e na tela. Pelas rodadas, os 7 primeiros dias seguem normais, depois o acesso fica reduzido até o fim do primeiro mês, e então só leitura e exportação (P3). Pagar reativa na hora. Um job diário compara assinaturas, faturas e notas com o gateway e gera alerta em qualquer divergência (SPEC-06).

**Execução:**

1. 🤖 Jobs de atraso e de conciliação, com testes de cada faixa de dias e de uma divergência simulada.

**Aceite:** critério 3 da spec e a parte de conciliação do critério 4.

## E08 — Termos da assinatura e aceite de quem contrata

**O que fazer:** a Helena redige os termos da assinatura (o que cada plano inclui, renovação, cancelamento, arrependimento e reembolso, atraso e suspensão, disponibilidade, suporte, reajuste, papéis na LGPD e o acordo de tratamento de dados). O documento entra como mais um tipo no `documento_versao` da SPEC-20, e o aceite é de quem contrata, no checkout, como o `AceiteDocumentoServiceImpl` já prevê.

**Execução:**

1. 🤖 Rascunho dos termos e do acordo de tratamento de dados na pasta de textos da SPEC-20, e o tipo do documento no backend, com teste do aceite no checkout.
2. 👤 **Advogado (contratado pelo Nicolas):** revisar os termos e o acordo de tratamento de dados antes da primeira venda. Conferir: versão revisada publicada no `documento_versao`. **Confirmado:** pendente

**Aceite:** critério 6 da spec, na parte jurídica; o checkout não abre sem o aceite da versão vigente.

## E09 — Telas: planos, checkout e Assinatura

**O que fazer:** a página pública de planos com mensal e anual e o que cada plano inclui; a ida e a volta do checkout hospedado; a tela Assinatura, só para o administrador da conta (ou para o próprio usuário, nos planos pessoais): plano atual, próxima cobrança, faturas e notas, trocar cartão pelo portal do gateway, trocar plano e cancelar em até dois cliques; os avisos de atraso e de suspensão.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, contra o gateway falso.

**Aceite:** critério 2 da spec pela tela: o cancelamento leva no máximo dois cliques e mostra o protocolo.

## E10 — Ensaio no sandbox e virada para produção

**O que fazer:** o ensaio completo no sandbox (assinar, atrasar, suspender, pagar, trocar, cancelar e arrepender), a conferência de que nenhum dado de cartão aparece no banco, nos logs nem no tráfego, e só então as chaves de produção.

**Execução:**

1. 🤖 Roteiro do ensaio e a varredura de dados de cartão no banco e nos logs.
2. 👤 **Nicolas (dono):** abrir a conta de produção do Asaas com o CNPJ, aprovada pelo gateway, e confirmar com o contador o regime tributário e o código de serviço da nota. Conferir: conta aprovada no painel do Asaas e o código de serviço anotado no ADR. **Confirmado:** pendente
3. 👤 **Nicolas (dono):** guardar a chave de produção e o token do webhook como variáveis do serviço de produção. Conferir: a consulta de saúde do gateway responde "conectado" em produção. **Confirmado:** pendente
4. 🤖 Primeira assinatura real de teste, com estorno pelo arrependimento, e o resultado no PR.

**Aceite:** critérios 5 e 6 da spec e o ensaio registrado no PR.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-22-e01-gateway` |
| E02 | `feature-spec-22-e02-planos` |
| E03 | `feature-spec-22-e03-ciclo-assinatura` |
| E04 | `feature-spec-22-e04-webhooks` |
| E05 | `feature-spec-22-e05-asaas` |
| E06 | `feature-spec-22-e06-troca-cancelamento` |
| E07 | `feature-spec-22-e07-atraso-conciliacao` |
| E08 | `docs-spec-22-e08-termos` |
| E09 | `feature-spec-22-e09-telas` |
| E10 | `chore-spec-22-e10-producao` |

## Riscos

- **Dinheiro de verdade:** só a E10 usa a conta de produção, e o primeiro teste real é estornado. Até lá tudo roda no gateway falso ou no sandbox.
- **Webhook falso:** a reconsulta ao gateway antes de qualquer troca de estado impede que um corpo forjado libere um plano.
- **Nota fiscal sem CNPJ:** a nota do Asaas é voltada a quem tem CNPJ, e construtoras exigem nota. Sem o CNPJ aprovado, a E10 não liga (P2).
- **Dois titulares:** conta e usuário no mesmo modelo dobram os testes de limite. A guarda de isolamento da SPEC-21 cobre os dois.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Quem é o titular da assinatura: a conta, o usuário ou os dois? (decidir antes da aprovação)
- P2 — Recebimento: Pix direto no CPF até haver volume, ou Asaas desde a primeira venda? (decidir antes da aprovação)
- P3 — Atraso: vale a regra das rodadas, com o acesso reduzido no primeiro mês? (decidir na E07)
- P4 — No anual, depois dos 7 dias, há reembolso proporcional? (decidir na E08)
- P5 — Combos e descontos entram aqui ou na SPEC-33? (decidir antes da aprovação)
