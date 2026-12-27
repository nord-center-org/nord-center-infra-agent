# SPEC-28 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Boa parte da base já existe. O Diário de obras (v2) já fecha o dia com PDF, guarda o histórico e só reabre por ADMIN com motivo. O Controle de FVs (v2) já tem histórico e reinspeção ligada à FV reprovada. A Cubicagem (v1) já calcula o volume das peças. O RTE ainda é uma tela em construção (`/organizacional/rte` abre um placeholder). O plano completa o que a spec pede em cima disso: o RTE novo, o fechamento do diário por aceite com versão travada, o modelo de FVS com versão e a pendência na reprova, o aceite do morador por link e os documentos com versão e hash. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Documentos com versão e hash | 4 | sql, backend | Helena | 10–14 h | SPEC-21 E07 |
| E02 Diário: fechamento por aceite e versão travada | 2, critério 1 | sql, backend, frontend | Helena e Bento | 12–16 h | E01, P1 |
| E03 FVS: modelo com versão e pendência na reprova | 2, critério 2 | sql, backend, frontend | Helena e Bento | 12–16 h | E01, P2 |
| E04 RTE: dados e regras | 1 | sql, backend | Helena | 16–20 h | SPEC-26 E03, P3 |
| E05 RTE: telas | 1 | frontend | Bento | 14–18 h | E04 |
| E06 Aceite do morador por link | 3, critério 3 | sql, backend | Helena | 12–16 h | E01, SPEC-17 (captcha), P4 |
| E07 Telas do aceite do morador | 3 | frontend | Bento | 8–12 h | E06 |

**Total:** 84 a 112 horas.

**Ordem e paralelismo.**

```text
SPEC-21 E07 ──► E01 ──► E02
                  ├──► E03
                  └──► E06 ──► E07
SPEC-26 E03 ──► E04 ──► E05
```

- **E01** vem primeiro, porque diário, FVS e aceite do morador guardam documentos que não podem mudar.
- **E04 e E05** dependem da hierarquia da SPEC-26 (o RTE é ligado ao pavimento) e andam em paralelo às outras.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-21 e pela SPEC-09 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra. As mudanças no Diário e nas FVs viram versões novas das features `diario-obra` (v3) e `controle-fvs` (v3).

## E01 — Documentos com versão e hash

**O que fazer:** um registro único de documentos fechados (PDF do diário, aceite do morador, termos), com a versão, o hash SHA-256 do arquivo, quem gerou e quando. O arquivo guardado nunca é trocado: uma correção gera uma versão nova.

**Execução:**

1. 🤖 DDL do registro de documentos por conta no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Serviço de registro e conferência do hash no backend, com testes.

**Aceite:** um documento registrado não aceita troca do arquivo, e a conferência acusa um arquivo alterado.

## E02 — Diário: fechamento por aceite e versão travada

**O que fazer:** fechar o dia passa a ser um aceite no app: nome, data, hora e a versão do diário travada, com o PDF registrado na E01. Reabrir (hoje só ADMIN, com motivo) continua, mas o dia reaberto vira a versão seguinte, e a versão aceita fica como estava. Os campos do RDO completo que faltam hoje entram aqui (P1).

**Execução:**

1. 🤖 SQL e backend do aceite e das versões do dia, com testes.
2. 🤖 Telas do aceite e do histórico de versões.

**Aceite:** critério 1 da spec: um diário fechado não muda; a correção gera versão nova.

## E03 — FVS: modelo com versão e pendência na reprova

**O que fazer:** a lista de FVs de cada ciclo vira um modelo com versão e critério de aceite por item. A reinspeção da FV reprovada já existe (RN-09 da v2); entra a pendência: a reprova abre uma pendência no Mapeamento de pendências, ligada à FV, que fecha quando a reinspeção é aprovada (P2).

**Execução:**

1. 🤖 SQL e backend do modelo com versão, do critério de aceite e da pendência ligada, com testes.
2. 🤖 Telas do modelo e do vínculo com a pendência.

**Aceite:** critério 2 da spec: a reprova de FVS gera pendência e reinspeção.

## E04 — RTE: dados e regras

**O que fazer:** o RTE com a programação da concretagem por pavimento e peça, o volume vindo da Cubicagem, as notas dos caminhões (volume, horário, slump) e os corpos de prova com os resultados aos 7 e 28 dias, no padrão da Cury, com o cabeçalho editável por conta (P3).

**Execução:**

1. 🤖 DDL do RTE, das notas e dos corpos de prova, ligados ao pavimento da SPEC-26 e à Cubicagem.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar o backup do dia (SPEC-11). Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Backend do RTE e testes, incluindo o alerta de resultado abaixo do fck aos 28 dias.

**Aceite:** uma concretagem programada recebe as notas e os resultados aos 7 e 28 dias, e o resultado abaixo do fck é sinalizado.

## E05 — RTE: telas

**O que fazer:** a tela do RTE no lugar do placeholder de `/organizacional/rte`: programação, notas, corpos de prova e o relatório no padrão da Cury.

**Execução:**

1. 🤖 Telas e testes em desktop e celular.

**Aceite:** com uma concretagem fictícia, registrar as notas e os resultados e gerar o relatório.

## E06 — Aceite do morador por link

**O que fazer:** na entrega, o morador recebe um link com código de uso único e aceita a entrega pelo celular, sem ter conta. O aceite é gravado como documento (E01) e ligado à entrega das chaves do Controle de chaves. O link vale por um prazo curto e só para aquela unidade (P4).

**Execução:**

1. 🤖 SQL e backend do link de uso único, da rota pública com captcha e do registro do aceite, com testes: link usado não vale de novo, link vencido não vale, link de uma unidade não abre outra.

**Aceite:** critério 3 da spec: o morador aceita a entrega pelo celular sem ter conta.

## E07 — Telas do aceite do morador

**O que fazer:** a geração do link na entrega das chaves e a página pública do aceite, simples e legível no celular.

**Execução:**

1. 🤖 Telas e testes em desktop e celular.

**Aceite:** com uma entrega fictícia, gerar o link, aceitar pelo celular e ver o aceite no histórico da unidade.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-28-e01-documentos-hash` |
| E02 | `feature-diario-obra-v3` |
| E03 | `feature-controle-fvs-v3` |
| E04 | `feature-spec-28-e04-rte` |
| E05 | `feature-spec-28-e05-telas-rte` |
| E06 | `feature-spec-28-e06-aceite-morador` |
| E07 | `feature-spec-28-e07-telas-aceite` |

## Riscos

- **Rota pública do aceite:** é uma rota sem login; o código de uso único, o prazo curto, o captcha da SPEC-17 e o vínculo a uma unidade só reduzem o abuso.
- **Valor jurídico do aceite:** o aceite do morador e o do diário registram nome, data, hora e hash, mas não são assinatura digital certificada; a P4 pergunta se isso basta.
- **Mudança nas features em uso:** diário e FVs são usados hoje; as versões novas mantêm o que já está fechado e lido.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Que campos do RDO completo faltam no diário de hoje? (decidir na E02)
- P2 — A pendência da FV reprovada vai para o Mapeamento de pendências? (decidir na E03)
- P3 — De onde vem o padrão da Cury para o RTE? (decidir na E04)
- P4 — O aceite por link com código basta como registro da entrega? (decidir antes da aprovação)
