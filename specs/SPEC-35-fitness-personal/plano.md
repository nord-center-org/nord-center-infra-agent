# SPEC-35 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

O Fitness ganha o personal trainer no modo empresa. O personal assina o Fitness como empresa (SPEC-25), cadastra os alunos e passa os treinos; o aluno convidado só vê o treino que recebeu. Os treinos, a dieta e as medidas de cada pessoa continuam dela, por usuário (`id_usuario_dono`), como a SPEC-21 decidiu para os nichos pessoais; o que nasce na conta do personal é só o vínculo com o aluno e os treinos passados por ele (P1). O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Aluno convidado com acesso mínimo | 1, critério 1 | sql, backend | Helena | 14–18 h | SPEC-25 E01 e E02, SPEC-21 E08 e E09, P1, P2 |
| E02 Treino passado pelo personal | 1 | sql, backend | Helena | 12–16 h | E01 |
| E03 Limite e preço por faixa de alunos | 2 | backend | Helena | 6–8 h | E01, SPEC-21 E10, SPEC-22, P3 |
| E04 Saúde do aluno só com autorização | 3 | sql, backend | Helena | 10–14 h | E01, SPEC-20 E02, P4 |
| E05 Telas do personal | 1, 2 | frontend | Bento | 12–16 h | E01 a E03 |
| E06 Telas do aluno | 1, 3 | frontend | Bento | 8–12 h | E02, E04 |
| E07 Vitrine do marketplace no Fitness | vitrine | frontend, backend | Bento e Helena | 8–12 h | SPEC-32 |

**Total:** 70 a 96 horas.

**Ordem e paralelismo.**

```text
SPEC-25 ──► E01 ──► E02 ──► E06
              ├──► E03 ──► E05
              └──► E04 ──► E06
SPEC-32 ──► E07
```

- **E01** é a base: sem o papel de aluno, nenhuma outra etapa tem quem receber o treino.
- **E03 e E04** andam em paralelo à E02 depois da E01.
- **E07** depende do marketplace da SPEC-32 e fica `bloqueada` até lá.
- Na ficha, todas as etapas ficam `bloqueada` até as specs e etapas da coluna "Depende de".
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Aluno convidado com acesso mínimo

**O que fazer:** na conta de empresa do personal, o papel `ALUNO` (SPEC-21 E08) com acesso só ao treino recebido. O personal convida o aluno pelo convite da SPEC-21 E09. O aluno entra com a conta dele de sempre e vê o personal como mais uma conta (SPEC-25, P2); os treinos próprios dele continuam por usuário e o personal não enxerga nada disso.

**Execução:**

1. 🤖 DDL do papel e do vínculo personal–aluno no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Papel, convite e regras de acesso no backend, com testes: o aluno recebe 404 em qualquer rota da conta do personal que não seja o treino passado para ele, e o personal recebe 404 nos dados pessoais do aluno.

**Aceite:** critério da spec: o aluno convidado não acessa nada além do treino; a guarda de isolamento da SPEC-21 continua verde.

## E02 — Treino passado pelo personal

**O que fazer:** o personal monta a ficha na conta dele e a passa para um ou mais alunos. O aluno vê a ficha e registra a sessão; o registro da sessão fica com o aluno (P1), e o personal vê só se a sessão foi feita, sem carga nem medidas, a menos que haja a autorização da E04. Hoje Treinos tem fichas e sessões por pessoa (`/treinos`, `/treinos/sessoes`).

**Execução:**

1. 🤖 SQL e backend da ficha do personal, do envio ao aluno e do registro de sessão feita, com testes.

**Aceite:** o aluno vê a ficha recebida, registra a sessão, e o personal vê que ela foi feita.

## E03 — Limite e preço por faixa de alunos

**O que fazer:** o número de alunos ativos entra no serviço único de limites da SPEC-21 E10, com as faixas da P3. Passar da faixa pede a troca de plano, cobrada pela SPEC-22.

**Execução:**

1. 🤖 Faixas no serviço de limites e testes: o servidor recusa o convite que passa da faixa, mesmo com o front adulterado.

**Aceite:** com a faixa cheia, o convite de mais um aluno é recusado pelo servidor e o personal vê o caminho para mudar de faixa.

## E04 — Saúde do aluno só com autorização

**O que fazer:** dieta, medidas e carga do aluno são dados de saúde, dele. O personal só vê esses dados quando o aluno autoriza, por item, e o aluno pode tirar a autorização quando quiser. A autorização fica registrada com data e versão do texto, como o aceite da SPEC-20 E02. Para usar dieta e registro de carga, o aluno precisa do Fitness pessoal (spec).

**Execução:**

1. 🤖 SQL e backend da autorização (dar, listar e tirar), leitura do personal só com autorização válida e testes, incluindo a exportação e a exclusão da SPEC-20.

**Aceite:** sem autorização, o personal recebe 404 nos dados de saúde do aluno; com ela, vê só o item autorizado; depois de tirada, volta o 404.

## E05 — Telas do personal

**O que fazer:** lista de alunos, convite, montagem e envio da ficha, sessões feitas e o aviso da faixa de alunos.

**Execução:**

1. 🤖 Telas e testes em desktop e celular.

**Aceite:** com uma conta fictícia de personal e dois alunos fictícios, convidar, enviar uma ficha e ver a sessão feita.

## E06 — Telas do aluno

**O que fazer:** o treino recebido do personal ao lado dos treinos próprios, o registro da sessão e o pedido de autorização de saúde, com o botão de tirar a autorização.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, partindo da [entrada de Treinos](../plano-unificado/entrada-fitness-treinos.md).

**Aceite:** o aluno vê só o treino recebido na conta do personal; autoriza e tira a autorização de um item de saúde.

## E07 — Vitrine do marketplace no Fitness

**O que fazer:** a vitrine do marketplace (SPEC-32) dentro do Fitness, com os parceiros do nicho.

**Execução:**

1. 🤖 Backend e telas da vitrine no Fitness, depois da SPEC-32.

**Aceite:** a vitrine aparece no Fitness com os parceiros do nicho, pelos critérios da SPEC-32.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-35-e01-aluno` |
| E02 | `feature-spec-35-e02-treino-personal` |
| E03 | `feature-spec-35-e03-faixa-alunos` |
| E04 | `feature-spec-35-e04-autorizacao-saude` |
| E05 | `feature-spec-35-e05-telas-personal` |
| E06 | `feature-spec-35-e06-telas-aluno` |
| E07 | `feature-spec-35-e07-vitrine` |

## Riscos

- **Dado de saúde do aluno:** é dado sensível (LGPD). A autorização por item, revogável e registrada, e o 404 sem autorização reduzem o risco; o texto da autorização passa pela revisão dos textos da SPEC-20 E01.
- **Dois lugares de treino:** a ficha do personal (na conta dele) e os treinos próprios do aluno (por usuário). A tela do aluno precisa deixar claro de onde vem cada ficha.
- **Faixas sem preço definido:** sem a P3, a E03 não começa.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Onde fica a sessão que o aluno registra num treino do personal? (decidir antes da aprovação)
- P2 — O aluno precisa ter conta no NordTool para receber o treino? (decidir antes da aprovação)
- P3 — Quais são as faixas de alunos e os preços? (decidir na E03)
- P4 — O que o aluno pode autorizar o personal a ver? (decidir na E04)
