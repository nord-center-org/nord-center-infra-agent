# SPEC-31 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

O pós-obra ainda não existe. O motor que o plano reaproveita é o SAC (v6), que hoje é o canal interno de pedidos ao NordTool: chamados com tipo, conversa, prints, status, reabertura em 7 dias ("Não resolveu"), notificações e esteira. A assistência técnica usa esse motor com público externo (o morador e o condomínio), garantia e prazo. Depois vêm a manutenção preventiva, o condomínio como conta própria com a transição formal da construtora e as obras do condomínio, com uma versão simplificada do controle de obras. O plano Pós-obra é vendido a administradoras pela SPEC-22. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Motor de chamados separado do SAC interno | 1 | sql, backend | Helena | 10–14 h | SPEC-21 E04, P1 |
| E02 Assistência técnica com garantia e prazo | 1, critério 1 | sql, backend | Helena | 14–18 h | E01, SPEC-26 E03, SPEC-28 E06, P2 |
| E03 Condomínio como conta e transição da construtora | 3 | sql, backend | Helena | 12–16 h | SPEC-21 E09, SPEC-25 E01, P3 |
| E04 Manutenção preventiva por sistema | 2 | sql, backend | Helena | 10–14 h | E03, P4 |
| E05 Obras do condomínio | 4, critério 2 | backend, frontend | Helena e Bento | 16–24 h | E03, SPEC-28 E02 |
| E06 Telas do pós-obra | 1 a 3 | frontend | Bento | 20–28 h | E02 a E04 |

**Total:** 82 a 114 horas.

**Ordem e paralelismo.**

```text
SPEC-21 E04 ──► E01 ──► E02 ──► E06
SPEC-21 E09 ──► E03 ──► E04 ──┘
                  └──► E05
```

- **E01** separa o motor do SAC antes, para a assistência externa não misturar chamados de moradores com os pedidos internos ao NordTool.
- **E03** é a base do condomínio; E04 e E05 andam depois dela.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-21 e pela SPEC-09 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Motor de chamados separado do SAC interno

**O que fazer:** o que o SAC tem de genérico (tipo, conversa, anexos, status, reabertura, notificações e esteira) vira um motor de chamados com o canal como parâmetro. O SAC interno continua igual, como o canal "NordTool"; a assistência técnica será outro canal, por conta (P1).

**Execução:**

1. 🤖 SQL do canal de chamados, com o SAC atual como canal interno, no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Motor no backend, com o SAC passando a usá-lo, e todos os testes do SAC v6 verdes.

**Aceite:** o SAC v6 funciona como antes, agora sobre o motor, e um segundo canal não enxerga os chamados do primeiro.

## E02 — Assistência técnica com garantia e prazo

**O que fazer:** o canal de assistência da conta (construtora ou condomínio) recebe chamados do morador sobre a unidade (SPEC-26), com o sistema afetado (por exemplo hidráulica, elétrica, impermeabilização), o prazo de garantia do sistema e o prazo de atendimento (P2). O morador abre e acompanha pelo celular, pelo mesmo tipo de acesso sem conta do aceite da entrega (SPEC-28 E06). O chamado vai da abertura à vistoria, ao atendimento e ao aceite do morador.

**Execução:**

1. 🤖 SQL e backend dos prazos de garantia por sistema, do prazo de atendimento e do fluxo até o aceite, com testes de prazo vencido e fora da garantia.

**Aceite:** critério 1 da spec: um chamado de assistência segue da abertura ao aceite com o prazo de garantia.

## E03 — Condomínio como conta e transição da construtora

**O que fazer:** o condomínio é uma conta própria (SPEC-21), com o síndico ou a administradora como administradores. Na transição formal, a construtora passa para o condomínio as unidades, os sistemas com as garantias e os documentos da entrega; a construtora continua vendo só os chamados de assistência dentro da garantia (P3).

**Execução:**

1. 🤖 SQL e backend da conta de condomínio, do pacote de transição e das regras de acesso da construtora depois dela, com testes e a guarda de isolamento.

**Aceite:** depois da transição, o condomínio vê as unidades e os documentos, e a construtora vê só os chamados em garantia.

## E04 — Manutenção preventiva por sistema

**O que fazer:** um plano preventivo por sistema do prédio (por exemplo bombas, elevadores, impermeabilização), com a periodicidade e o aviso de cada manutenção, a partir de um modelo pronto que o condomínio ajusta (P4).

**Execução:**

1. 🤖 SQL e backend do plano preventivo, dos avisos e do registro da manutenção feita, com testes.

**Aceite:** uma manutenção vencida gera aviso, e a feita fica registrada com data e responsável.

## E05 — Obras do condomínio

**O que fazer:** uma versão simplificada do controle de obras para as reformas do condomínio: cronograma, diário, fotos, orçamento e contratos, reaproveitando as telas de Obras com só o que uma reforma usa, sem o plano Construtora.

**Execução:**

1. 🤖 Liberação dos módulos simplificados para a conta de condomínio (SPEC-21 E10) e ajustes de backend.
2. 🤖 Telas da reforma, com o menu reduzido.

**Aceite:** critério 2 da spec: um condomínio controla uma reforma sem ter o plano Construtora.

## E06 — Telas do pós-obra

**O que fazer:** abertura e acompanhamento do chamado pelo morador, a esteira da assistência para a equipe, a transição para o condomínio e o plano preventivo.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, uma parte por tela.

**Aceite:** com um condomínio fictício, abrir um chamado em garantia como morador, atendê-lo e aceitar; ver o aviso de uma manutenção preventiva.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-sac-v7` |
| E02 | `feature-spec-31-e02-assistencia` |
| E03 | `feature-spec-31-e03-condominio` |
| E04 | `feature-spec-31-e04-preventiva` |
| E05 | `feature-spec-31-e05-obras-condominio` |
| E06 | `feature-spec-31-e06-telas-pos-obra` |

## Riscos

- **Mexer no SAC em uso:** a E01 só pode entrar com todos os testes do SAC v6 verdes e sem mudança visível para quem usa.
- **Público externo:** moradores abrem chamados sem conta; o acesso segue as mesmas travas do aceite da entrega (código, prazo e captcha).
- **Dados do morador:** nome, telefone e a unidade são dados pessoais; entram no inventário da SPEC-20.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — A assistência técnica pode usar o motor do SAC? (decidir antes da aprovação)
- P2 — Quais prazos de garantia e de atendimento valem por padrão? (decidir na E02)
- P3 — O que a construtora continua vendo depois da transição? (decidir na E03)
- P4 — De onde vem o modelo do plano preventivo? (decidir na E04)
