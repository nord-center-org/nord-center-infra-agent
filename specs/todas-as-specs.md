# Todas as specs do NordTool

Painel de todas as specs do plano de evolução ("NordTool — Plano de specs (implementações e correções)", de 26/11/2026), com a situação e o progresso de cada uma. As SPEC-25 a SPEC-38 são propostas do [plano unificado](plano-unificado/README.md) (dezembro de 2026) e aguardam a aprovação do responsável; a SPEC-39 veio de um pedido de Nicolas em 27/12/2026, e as SPEC-40 (NordTool Desktop/Apk) e SPEC-41 (NordTool Games) são os dois planos que ele pediu para acompanhar aqui em 30/12/2026. O nome de cada spec mostra o progresso em porcentagem. Cada spec tem a sua pasta, com a ficha (`README.md`) e a spec (`spec.md`); quando começa, ganha também plano, decisões e contexto. As regras estão em [policies/specs.md](../policies/specs.md).

<!-- resumo:inicio -->
**Progresso geral:** 🟢 0 concluídas · 🟡 16 em aberto · 🔴 24 bloqueadas · ⚪ 1 fora do plano. Etapas: 136 de 740 concluídas, 137 em andamento.
<!-- resumo:fim -->

| Sinal | Situação | Significa |
|---|---|---|
| 🟢 | Concluída | todas as etapas entregues; aparece como implementada ou corrigida. Não refaça |
| 🟡 | Em aberto | pode ser trabalhada: tem etapas livres ou em andamento (veja o progresso e a ficha) |
| 🔴 | Bloqueada | espera as specs indicadas entre parênteses (campo "Bloqueada por" da ficha) ou todas as etapas abertas estão bloqueadas |
| ⚪ | Incorporada ou descartada | fora do plano |

| ID | Spec | Tipo | Prioridade | No MVP | Situação | Progresso | Pasta |
|---|---|---|---|---|---|---|---|
| SPEC-01 | Regras dos agentes de IA, programação incremental e autonomia progressiva · 60% | implementacao | P0 | item 2 (etapas E01–E04) | 🟡 Em aberto | ▰▰▰▰▰▰▱▱▱▱ 6/10 · 4 em andamento | [SPEC-01-regras-agentes](SPEC-01-regras-agentes/README.md) |
| SPEC-02 | Subagentes especializados, orquestração e Lugia via MCP · 20% | implementacao | P2 | não | 🟡 Em aberto | ▰▰▱▱▱▱▱▱▱▱ 2/10 · 4 em andamento | [SPEC-02-subagentes](SPEC-02-subagentes/README.md) |
| SPEC-03 | Java 21, Spring Boot 4 e vulnerabilidades bloqueantes · 50% | correcao | P0 | item 8 (completa) | 🟡 Em aberto | ▰▰▰▰▰▱▱▱▱▱ 5/10 · 5 em andamento | [SPEC-03-plataforma-java21](SPEC-03-plataforma-java21/README.md) |
| SPEC-04 | Segurança da aplicação: OWASP, configurações e containers | correcao | P0 | item 6 (parcial) | 🟡 Em aberto | sem plano | [SPEC-04-seguranca-aplicacao](SPEC-04-seguranca-aplicacao/README.md) |
| SPEC-05 | Testes e quality gates (front e back) · 0% | implementacao | P1 | não | 🔴 Bloqueada (SPEC-03) | ▱▱▱▱▱▱▱▱▱▱ 0/9 | [SPEC-05-testes-quality-gates](SPEC-05-testes-quality-gates/README.md) |
| SPEC-06 | Observabilidade · 0% | implementacao | P1 | item 12 (parcial) | 🟡 Em aberto | ▱▱▱▱▱▱▱▱▱▱ 0/8 · 5 em andamento | [SPEC-06-observabilidade](SPEC-06-observabilidade/README.md) |
| SPEC-07 | Kubernetes em VPS, novo deploy e saída do Railway · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-03, SPEC-04, SPEC-06, SPEC-11) | ▱▱▱▱▱▱▱▱▱▱ 0/8 | [SPEC-07-kubernetes-vps](SPEC-07-kubernetes-vps/README.md) |
| SPEC-08 | Balanceamento de carga, escalabilidade e testes de carga · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-06, SPEC-07) | ▱▱▱▱▱▱▱▱▱▱ 0/8 · 4 em andamento | [SPEC-08-escalabilidade](SPEC-08-escalabilidade/README.md) |
| SPEC-09 | Arquitetura: monólito modular com DDD · 0% | implementacao | P0 da evolução | não | 🔴 Bloqueada (SPEC-03) | ▱▱▱▱▱▱▱▱▱▱ 0/12 | [SPEC-09-monolito-modular-ddd](SPEC-09-monolito-modular-ddd/README.md) |
| SPEC-10 | Provedores de IA chineses · 60% | implementacao | P3 | não | 🟡 Em aberto | ▰▰▰▰▰▰▱▱▱▱ 3/5 · 1 em andamento | [SPEC-10-provedores-ia-chineses](SPEC-10-provedores-ia-chineses/README.md) |
| SPEC-11 | Backup e recuperação do banco · 0% | implementacao | P0 | item 1 (completa) | 🟡 Em aberto | ▱▱▱▱▱▱▱▱▱▱ 0/4 · 4 em andamento | [SPEC-11-backup-recuperacao](SPEC-11-backup-recuperacao/README.md) |
| SPEC-12 | Autenticação: senhas, 2FA e sessão JWT | implementacao | P0 | item 10 (itens 1, 2 e 4) | 🔴 Bloqueada (SPEC-03) | sem plano | [SPEC-12-autenticacao](SPEC-12-autenticacao/README.md) |
| SPEC-13 | Segurança do banco: acesso por IP, usuário mínimo e RLS | correcao | P0 / P2 | item 4 (itens 1 a 3) | 🔴 Bloqueada (SPEC-11) | sem plano | [SPEC-13-seguranca-banco](SPEC-13-seguranca-banco/README.md) |
| SPEC-14 | Contratos da API: OpenAPI, payloads e erros · 0% | implementacao | P1 | item 11 (base) | 🔴 Bloqueada (SPEC-03) | ▱▱▱▱▱▱▱▱▱▱ 0/10 | [SPEC-14-contratos-api](SPEC-14-contratos-api/README.md) |
| SPEC-15 | Concorrência, consistência e cache · 0% | correcao | P1 | não | 🔴 Bloqueada (SPEC-03) | ▱▱▱▱▱▱▱▱▱▱ 0/8 | [SPEC-15-concorrencia-cache](SPEC-15-concorrencia-cache/README.md) |
| SPEC-16 | Documentação técnica e collections (incorporada à SPEC-14) | implementacao | — | não | ⚪ Incorporada | — | — |
| SPEC-17 | Borda: proxy reverso, CDN, WAF, rate limit e captcha | implementacao | P1 | item 5 (primeira versão) | 🟡 Em aberto | sem plano | [SPEC-17-borda](SPEC-17-borda/README.md) |
| SPEC-18 | Banco escalável: índices, réplicas, particionamento e CQRS · 0% | implementacao | P3 | não | 🔴 Bloqueada (SPEC-06) | ▱▱▱▱▱▱▱▱▱▱ 0/6 · 1 em andamento | [SPEC-18-banco-escalavel](SPEC-18-banco-escalavel/README.md) |
| SPEC-19 | Processamento assíncrono e filas · 0% | implementacao | P3 | não | 🔴 Bloqueada (SPEC-06, SPEC-15) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-19-assincrono-filas](SPEC-19-assincrono-filas/README.md) |
| SPEC-20 | Privacidade e LGPD · 33% | implementacao | P1 | item 13 (parcial) | 🟡 Em aberto | ▰▰▰▱▱▱▱▱▱▱ 3/9 · 5 em andamento | [SPEC-20-privacidade-lgpd](SPEC-20-privacidade-lgpd/README.md) |
| SPEC-21 | Multi-tenancy: isolamento por empresa cliente · 0% | implementacao | MVP | item 9 | 🔴 Bloqueada (SPEC-03, SPEC-11) | ▱▱▱▱▱▱▱▱▱▱ 0/14 | [SPEC-21-multi-tenancy](SPEC-21-multi-tenancy/README.md) |
| SPEC-22 | Assinaturas: planos, cobrança, cancelamento e segurança · 0% | implementacao | MVP | item 14 | 🔴 Bloqueada (SPEC-21) | ▱▱▱▱▱▱▱▱▱▱ 0/10 | [SPEC-22-assinaturas](SPEC-22-assinaturas/README.md) |
| SPEC-23 | Plano gratuito: 15 minutos de uso por dia · 0% | implementacao | MVP | item 15 | 🔴 Bloqueada (SPEC-21, SPEC-22) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-23-plano-gratuito](SPEC-23-plano-gratuito/README.md) |
| SPEC-24 | Documentação das funcionalidades no padrão SDD · 27% | implementacao | MVP / P1 | item 3 (estrutura e módulos do MVP) | 🟡 Em aberto | ▰▰▰▱▱▱▱▱▱▱ 3/11 · 3 em andamento | [SPEC-24-documentacao-sdd](SPEC-24-documentacao-sdd/README.md) |
| SPEC-25 | Modo pessoal (B2C) e troca para empresa · 0% | implementacao | P1 | não | 🔴 Bloqueada (SPEC-21) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-25-modo-pessoal-b2c](SPEC-25-modo-pessoal-b2c/README.md) |
| SPEC-26 | Obras: hierarquia cadastrável e Escadinha configurável · 0% | implementacao | MVP | item 9 (junto da SPEC-21) | 🔴 Bloqueada (SPEC-03, SPEC-11) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-26-obras-hierarquia](SPEC-26-obras-hierarquia/README.md) |
| SPEC-27 | Obras: registro sem internet no canteiro · 0% | implementacao | P1 | não | 🔴 Bloqueada (SPEC-21, SPEC-09) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-27-obras-offline](SPEC-27-obras-offline/README.md) |
| SPEC-28 | Obras: qualidade (FVS, RTE, diário com aceite e aceite do morador) · 0% | implementacao | P1 | não | 🔴 Bloqueada (SPEC-21, SPEC-09) | ▱▱▱▱▱▱▱▱▱▱ 0/7 | [SPEC-28-obras-qualidade](SPEC-28-obras-qualidade/README.md) |
| SPEC-29 | Obras: suprimentos e contratações · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-21, SPEC-09) | ▱▱▱▱▱▱▱▱▱▱ 0/7 | [SPEC-29-obras-suprimentos](SPEC-29-obras-suprimentos/README.md) |
| SPEC-30 | Obras: pré-obra, viabilidade, orçamento e projetos com fila de liberação · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-21, SPEC-09) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-30-obras-pre-obra](SPEC-30-obras-pre-obra/README.md) |
| SPEC-31 | Pós-obra e obras do condomínio · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-21, SPEC-09) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-31-pos-obra](SPEC-31-pos-obra/README.md) |
| SPEC-32 | Marketplace de parceiros com split · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-22) | ▱▱▱▱▱▱▱▱▱▱ 0/7 | [SPEC-32-marketplace](SPEC-32-marketplace/README.md) |
| SPEC-33 | Cupons, indicação e campanhas · 0% | implementacao | P1 | não | 🔴 Bloqueada (SPEC-22) | ▱▱▱▱▱▱▱▱▱▱ 0/6 | [SPEC-33-cupons-indicacao](SPEC-33-cupons-indicacao/README.md) |
| SPEC-34 | Central e nichos pessoais na estrutura nova · 0% | implementacao | P1 | não | 🟡 Em aberto | ▱▱▱▱▱▱▱▱▱▱ 0/10 · 1 em andamento | [SPEC-34-central-nichos-pessoais](SPEC-34-central-nichos-pessoais/README.md) |
| SPEC-35 | Fitness com personal trainer · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-25) | ▱▱▱▱▱▱▱▱▱▱ 0/7 | [SPEC-35-fitness-personal](SPEC-35-fitness-personal/README.md) |
| SPEC-36 | Músicos: bandas, palco e VS · 0% | implementacao | P2 | não | 🔴 Bloqueada (SPEC-25) | ▱▱▱▱▱▱▱▱▱▱ 0/7 | [SPEC-36-musicos-bandas](SPEC-36-musicos-bandas/README.md) |
| SPEC-37 | Games: nomes novos, ECA Digital e moderação · 40% | implementacao | P1 | não | 🟡 Em aberto | ▰▰▰▰▱▱▱▱▱▱ 2/5 · 2 em andamento | [SPEC-37-games-nomes-eca](SPEC-37-games-nomes-eca/README.md) |
| SPEC-38 | E-mail transacional · 33% | implementacao | P1 | item 14 (avisos de cobrança) | 🟡 Em aberto | ▰▰▰▱▱▱▱▱▱▱ 2/6 · 3 em andamento | [SPEC-38-email-transacional](SPEC-38-email-transacional/README.md) |
| SPEC-39 | Gestão financeira pessoal automática · 81% | implementacao | P1 | não | 🟡 Em aberto | ▰▰▰▰▰▰▰▰▱▱ 13/16 · 3 em andamento | [SPEC-39-financeiro-pessoal-automatico](SPEC-39-financeiro-pessoal-automatico/README.md) |
| SPEC-40 | NordTool Desktop/Apk: Web, Apk e Exe · 31% | implementacao | P2 | não | 🟡 Em aberto | ▰▰▰▱▱▱▱▱▱▱ 36/115 · 18 em andamento | [SPEC-40-nordtool-desktop](SPEC-40-nordtool-desktop/README.md) |
| SPEC-41 | NordTool Games: plataforma e os 33 jogos · 17% | implementacao | P1 | não | 🟡 Em aberto | ▰▰▱▱▱▱▱▱▱▱ 61/353 · 74 em andamento | [SPEC-41-nordtool-games](SPEC-41-nordtool-games/README.md) |

## Como começar uma spec

Abra o agente (Claude Code, Gemini, OpenCode…) na pasta do `nord-center-infra-agent` e diga qual spec você vai pegar, por exemplo "quero pegar a SPEC-03". No Claude Code, também dá para usar `/planejar-spec 03`. O agente segue o fluxo do `AGENTS.md`:

1. Mostra a situação da spec neste painel. 🟢 Concluída e ⚪ Incorporada param aí.
2. **Sem plano:** roda `node scripts/specs/specs.mjs planejar SPEC-NN` e monta o plano. Ele confere o código, escreve as etapas, levanta as perguntas ao responsável e abre o PR do plano, sem escrever código.
3. **Plano esperando aprovação:** avisa e para. O responsável responde as perguntas e aprova no PR.
4. **Plano aprovado:** reserva uma etapa livre com `pegar`. O código começa depois que a reserva for integrada.

Sem agente, os mesmos comandos funcionam à mão: `status`, `planejar`, `pegar` e `concluir` (veja `node scripts/specs/specs.mjs`).

## Como a situação muda

- **Ninguém edita Situação, Progresso nem o resumo à mão.** Eles vêm das etapas de cada ficha. Ao reservar (`pegar`) ou concluir (`concluir`) uma etapa, o script já atualiza este arquivo; depois de qualquer outra mudança numa ficha, rode `node scripts/specs/specs.mjs catalogo`.
- **Quando o dev conclui a última etapa de uma spec,** ela passa sozinha para 🟢 Concluída neste arquivo, e as specs que esperavam por ela saem de 🔴 Bloqueada. O CI (workflow `Specs`) recusa o PR se este arquivo não estiver igual ao que as fichas dizem.
- **Progresso** é a barra das etapas concluídas sobre o total (descartadas fora da conta); "sem plano" quer dizer que as etapas ainda não foram definidas.
- `Tipo` foi classificado ao criar o painel e pode ser revisto antes da primeira etapa da spec começar.
- A SPEC-16 foi incorporada à SPEC-14 no plano; o ID não é reaproveitado.
- O item 7 do MVP (ambiente de produção separado, com release de `master` aprovada por pessoa) não tem spec própria e segue [policies/release.md](../policies/release.md).
- Para uma spec nova, acrescente uma linha com o próximo ID livre e crie a pasta pelos modelos de [templates/spec/](../templates/spec/).
