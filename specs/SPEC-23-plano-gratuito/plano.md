# SPEC-23 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

O plano gratuito permanente, com 15 minutos de uso real por dia medidos no servidor, limites de tamanho e defesas contra abuso. Ele é um plano da tabela `plano` da SPEC-22 e usa o serviço único de limites da SPEC-21 E10. O backend e o banco ficam com a Helena; o contador, os avisos e a tela de limite, com o Bento. Cada um revisa as etapas do outro.

As rodadas puseram a demonstração de 2 horas, sem cadastro (SPEC-34 E05), como porta de entrada, no lugar do gratuito. O plano propõe os dois, cada um com seu papel (P1): a demonstração mostra o produto sem cadastro, e o gratuito é para quem já se cadastrou em Obras e ainda não assina. Como os nichos pessoais seguem por usuário (SPEC-21, respostas da P1 e da P2) e só Obras cobra no começo, o gratuito conta os minutos por conta, em Obras (P2).

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Plano gratuito e limites de tamanho | regras, 5 | sql, backend | Helena | 8–10 h | SPEC-22 E02, SPEC-21 E10, P3 |
| E02 Medição do minuto de uso | 1, 2 | sql, backend | Helena | 14–18 h | E01 |
| E03 Bloqueio ao fim do tempo | 3 | backend | Helena | 10–12 h | E02, SPEC-14 (erro padrão) |
| E04 Defesas contra abuso | 6 | backend | Helena | 12–16 h | E01, SPEC-17 (captcha), P4 |
| E05 Heartbeat, contador e tela de limite | 1, 4 | frontend | Bento | 14–18 h | E03 |
| E06 Convite para assinar e métricas | 7, 8 | backend, frontend | Helena e Bento | 8–10 h | E05, SPEC-22 E09, SPEC-06 |

**Total:** 66 a 84 horas, dentro do prazo da spec (72 a 88 horas) contando as revisões.

**Ordem e paralelismo.**

```text
SPEC-22 E02 ──► E01 ──► E02 ──► E03 ──► E05 ──► E06
                  └──► E04 ─────────────────────┘
```

- **E01** precisa da tabela `plano` (SPEC-22 E02) e do serviço de limites (SPEC-21 E10).
- **E04** anda em paralelo à E02 e à E03, mas o captcha depende da SPEC-17.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-21 e pela SPEC-22 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Plano gratuito e limites de tamanho

**O que fazer:** o plano gratuito na tabela `plano`, com os valores da spec (15 minutos por dia, 2 usuários, 1 obra ativa e 500 MB), todos os módulos do MVP liberados e sem prazo para acabar (P3). Toda conta nova de Obras nasce nele (SPEC-22, ciclo de vida). Usuários, obras e armazenamento são conferidos pelo serviço de limites na criação, com mensagem clara e o convite para assinar.

**Execução:**

1. 🤖 Linha do plano gratuito no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Conferência dos limites de tamanho na criação de usuário, obra e arquivo, com testes.

**Aceite:** uma conta gratuita não cria a terceira pessoa, a segunda obra ativa nem passa dos 500 MB, e recebe uma mensagem que diz o limite.

## E02 — Medição do minuto de uso

**O que fazer:** a tabela `uso_diario` (conta, dia, minutos) e o registro dos minutos já contados (conta, dia, minuto do dia). Um filtro marca o minuto em toda requisição autenticada de uma conta gratuita, com `INSERT … ON CONFLICT DO NOTHING` no registro e só então a soma no `uso_diario`, na mesma transação curta. Assim dois usuários no mesmo minuto contam uma vez. O dia é o de Brasília. A rota de heartbeat é só mais uma requisição autenticada.

**Execução:**

1. 🤖 DDL das duas tabelas e entrada no `filelist.txt`, com a limpeza dos minutos de dias passados.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Filtro e serviço de medição, com testes de concorrência (dois usuários no mesmo minuto) e da virada do dia.

**Aceite:** critério 1 da spec: com dois usuários ao mesmo tempo, o minuto conta uma vez e a soma do dia para em 15; critério 4: a contagem zera à meia-noite de Brasília.

## E03 — Bloqueio ao fim do tempo

**O que fazer:** com os 15 minutos usados, as rotas dos módulos respondem um 4xx com `cdErro` `LIMITE_DIARIO_ATINGIDO`, pelo `GlobalExceptionHandler` e no formato da SPEC-14. Continuam liberados o login e o logout, a tela de assinatura e planos e a exportação dos próprios dados. Um salvamento que começou antes do fim tem 60 segundos para terminar.

**Execução:**

1. 🤖 Guarda das rotas, lista das rotas liberadas e tolerância, com testes.

**Aceite:** critério 3 da spec pelo backend: os módulos bloqueiam e assinatura e exportação continuam acessíveis.

## E04 — Defesas contra abuso

**O que fazer:** um gratuito por documento, validado (CNPJ na conta de empresa e CPF na conta pessoal da SPEC-25, P4); o e-mail confirmado que o cadastro já pede (`CadastroService`); bloqueio de e-mails descartáveis por uma lista versionada; o captcha da SPEC-17; o limite de contas novas por IP, no mesmo serviço de tentativas que já protege o login (`LimiteTentativasServiceImpl`); e um alerta, sem banimento automático, quando várias contas parecem ser da mesma pessoa.

**Execução:**

1. 🤖 Validações e alerta, com testes: o segundo gratuito com o mesmo CNPJ é recusado, o e-mail descartável é recusado e o limite por IP responde com o erro de tentativas.

**Aceite:** critério 5 da spec: um segundo cadastro gratuito com o mesmo CNPJ é recusado.

## E05 — Heartbeat, contador e tela de limite

**O que fazer:** o heartbeat a cada 60 segundos só com a aba visível e interação nos últimos 2 minutos, na mesma ideia de atividade que o `AuthProvider` já usa para renovar a sessão; o contador de minutos restantes no topo; o aviso aos 3 minutos finais; o rascunho local do formulário em edição quando o tempo acaba; e a tela de limite atingido, com a hora em que o tempo volta e o botão de assinar.

**Execução:**

1. 🤖 Hook do heartbeat, contador, aviso, rascunho e tela, com testes em desktop e celular.

**Aceite:** critério 2 da spec: a aba aberta sem interação não consome tempo, e desligar o heartbeat não deixa usar além do limite; critério 3 pela tela: o formulário em edição não perde dados.

## E06 — Convite para assinar e métricas

**O que fazer:** o convite para assinar quando o limite é atingido e depois de alguns dias de uso, levando à página de planos da SPEC-22; ao assinar, os limites sobem na hora e nada é migrado. As métricas da spec (minutos por dia, contas que batem o limite, conversão e custo das contas gratuitas) entram no painel da SPEC-06.

**Execução:**

1. 🤖 Convite no backend e no frontend e as métricas, com testes.

**Aceite:** uma conta gratuita que assina no gateway falso tem os limites do plano pago na próxima requisição.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-23-e01-plano-gratuito` |
| E02 | `feature-spec-23-e02-medicao-uso` |
| E03 | `feature-spec-23-e03-bloqueio` |
| E04 | `feature-spec-23-e04-abuso` |
| E05 | `feature-spec-23-e05-telas` |
| E06 | `feature-spec-23-e06-conversao` |

## Riscos

- **Peso do filtro:** cada requisição de conta gratuita grava no banco. O registro do minuto é uma inserção curta e só acontece uma vez por minuto por conta; o filtro guarda em memória o último minuto já marcado para não ir ao banco à toa.
- **Perder trabalho:** o rascunho local e a tolerância de 60 segundos cobrem o salvamento em andamento.
- **Documento de terceiros:** validar o CNPJ não prova que a pessoa representa a empresa. O alerta de contas parecidas ajuda, sem bloquear ninguém sozinho.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — O plano gratuito continua, junto com a demonstração de 2 horas? (decidir antes da aprovação)
- P2 — Os 15 minutos valem para quem: as contas de Obras ou também os nichos pessoais? (decidir antes da aprovação)
- P3 — Os limites do gratuito são os da spec? (decidir na E01)
- P4 — O gratuito é um por CNPJ ou por documento, incluindo o CPF da conta pessoal? (decidir na E04)
