# SPEC-41 — NordTool Games: plataforma e os 33 jogos · 25%

<!-- Ficha da spec. A tabela de etapas é o estado que o CI confere; não mude o nome das colunas. Regras em policies/specs.md. -->

| Campo | Valor |
|---|---|
| ID | SPEC-41 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-31 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-37 (nomes dos jogos e acesso por idade), SPEC-20 (telemetria com consentimento), SPEC-11 (backup comprovado antes das etapas que mexem no banco), SPEC-01 (partes de até 500 linhas). |
| Origem | Plano das 320 etapas (parecer cruzado da Helena, 27/12/2026) e Plano de Implementação NordGames com fichas por jogo, revisado pela Helena e juntado numa lista única em 30/12/2026, a pedido do Nicolas |

O NordTool Games leva os 33 jogos do nicho Games a um visual comum, entrada por controle, celular e teclado, multitap local e salas online: 353 etapas em 10 fases, numa lista única com a especificação de cada jogo junto das etapas dele. Detalhes em [spec.md](spec.md), [plano.md](plano.md), [decisoes.md](decisoes.md) e [contexto/](contexto/).

O título mostra o progresso em porcentagem (etapas concluídas sobre o total, sem as descartadas). Quem atualiza é o `node scripts/specs/specs.mjs catalogo`, que roda também no `pegar` e no `concluir`.

**Inventário de referência (E007):** [matriz dos 33 jogos e emuladores](../../features/games/inventario-33-jogos.md), com a revalidação de Develop de 31/12.

**Painel de aceites E010:** [etapas, dependências, evidências, testes, rollback e métricas](aceites.md). Gerado da ficha e dos dados versionados; não editar à mão.

## Etapas

<!-- Status: planejada, bloqueada, em-andamento, concluida ou descartada. Use — nas células vazias. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E001 | Congelar e publicar a base | infra | em-andamento | Bento | `feature-spec-41-e001-base` | — | 2026-12-31 |
| E002 | Skill de jogos no develop | infra | concluida | Bento | `docs-spec-41-e002-skill-games` | [nord-center-infra-agent#459](https://github.com/nord-center-org/nord-center-infra-agent/pull/459) | 2026-12-31 |
| E003 | RN-01 e orçamento de peso | infra | concluida | Bento | `docs-spec-41-e003-rn01` | [nord-center-infra-agent#463](https://github.com/nord-center-org/nord-center-infra-agent/pull/463) | 2026-12-31 |
| E004 | Nomes SPEC-37 | infra | concluida | Bento | `feature-spec-41-e004-nomes-games` | [nord-tool-frontend#743](https://github.com/nord-center-org/nord-tool-frontend/pull/743), [nord-center-infra-agent#977](https://github.com/nord-center-org/nord-center-infra-agent/pull/977) | 2027-01-02 |
| E005 | Origem e licença dos ativos | infra | em-andamento | Bento | `docs-spec-41-e005-origem-ativos` | — | 2026-12-31 |
| E006 | APK 1.1.0.2 do controle Bluetooth | frontend (Apk), GitHub | planejada | — | — | — | — |
| E007 | Inventário dos 33 jogos e emuladores | frontend | concluida | Bento | `docs-spec-41-e007-inventario` | [nord-center-infra-agent#443](https://github.com/nord-center-org/nord-center-infra-agent/pull/443), [nord-center-infra-agent#474](https://github.com/nord-center-org/nord-center-infra-agent/pull/474) | 2026-12-31 |
| E008 | Aparelhos de referência | frontend | concluida | Bento | `docs-spec-41-e008-aparelhos` | [nord-center-infra-agent#476](https://github.com/nord-center-org/nord-center-infra-agent/pull/476) | 2026-12-31 |
| E009 | Linha de base | frontend | planejada | — | — | — | — |
| E010 | Painel de aceite x/320 (vigente: x/353) | infra | concluida | Bento | `docs-spec-41-e010-aceites` | [nord-center-infra-agent#478](https://github.com/nord-center-org/nord-center-infra-agent/pull/478) | 2026-12-31 |
| E011 | Direção de arte por família | frontend | em-andamento | Bento | `docs-spec-41-e011-direcao-arte` | — | 2026-12-31 |
| E012 | Renderizador comum | frontend | concluida | Bento | `docs-spec-41-e012-renderizador` | [nord-tool-frontend#481](https://github.com/nord-center-org/nord-tool-frontend/pull/481), [nord-center-infra-agent#480](https://github.com/nord-center-org/nord-center-infra-agent/pull/480) | 2026-12-31 |
| E013 | Qualidade em 4 níveis | frontend | em-andamento | Bento | `fix-spec-41-e013-qualidade-lenta` | — | 2027-01-02 |
| E014 | Pós-processamento | frontend | em-andamento | Bento | `fix-spec-41-e014-pos-recursos` | — | 2026-12-31 |
| E015 | Luz e céu | frontend | concluida | Bento | `fix-spec-41-e015-luz` | [nord-tool-frontend#564](https://github.com/nord-center-org/nord-tool-frontend/pull/564) | 2026-12-31 |
| E016 | Materiais procedurais | frontend | concluida | Bento | `feature-spec-41-e016-materiais` | [nord-tool-frontend#584](https://github.com/nord-center-org/nord-tool-frontend/pull/584), [nord-tool-frontend#585](https://github.com/nord-center-org/nord-tool-frontend/pull/585), [nord-tool-frontend#586](https://github.com/nord-center-org/nord-tool-frontend/pull/586), [nord-tool-frontend#587](https://github.com/nord-center-org/nord-tool-frontend/pull/587), [nord-tool-frontend#588](https://github.com/nord-center-org/nord-tool-frontend/pull/588) | 2026-12-31 |
| E017 | Modelos | frontend | em-andamento | Bento | `feature-spec-41-e017-modelos` | — | 2026-12-31 |
| E018 | Terreno, estruturas e física | frontend | concluida | Bento | `docs-spec-41-e018-terreno` | [nord-tool-frontend#575](https://github.com/nord-center-org/nord-tool-frontend/pull/575) | 2026-12-31 |
| E019 | Personagens e animação | frontend | em-andamento | Bento | `feature-spec-41-e019-personagens` | — | 2026-12-31 |
| E020 | Partículas e efeitos | frontend | em-andamento | Bento | `docs-spec-41-e020-particulas` | — | 2026-12-31 |
| E021 | Som original | frontend | em-andamento | Bento | `feature-spec-41-e021-som` | — | 2026-12-31 |
| E022 | Rig de câmera | frontend | concluida | Bento | `docs-spec-41-e022-camera` | [nord-tool-frontend#567](https://github.com/nord-center-org/nord-tool-frontend/pull/567) | 2026-12-31 |
| E023 | HUD e UI padrão | frontend | concluida | Bento | `feature-spec-41-e023-hud` | [nord-tool-frontend#739](https://github.com/nord-center-org/nord-tool-frontend/pull/739), [nord-tool-frontend#742](https://github.com/nord-center-org/nord-tool-frontend/pull/742), [nord-center-infra-agent#973](https://github.com/nord-center-org/nord-center-infra-agent/pull/973), [nord-center-infra-agent#976](https://github.com/nord-center-org/nord-center-infra-agent/pull/976) | 2027-01-02 |
| E024 | Medidor de desempenho | frontend | em-andamento | Bento | `docs-spec-41-e024-desempenho` | — | 2026-12-31 |
| E025 | Prints automáticos | frontend | em-andamento | Bento | `test-spec-41-e025-prints` | — | 2026-12-31 |
| E026 | Kit empacotado | frontend | planejada | — | — | — | — |
| E027 | NordInput | frontend | em-andamento | Bento | `feature-spec-41-e027-nordinput` | — | 2026-12-31 |
| E028 | Hub de dispositivos | frontend | concluida | Bento | `feature-spec-41-e028-dispositivos` | [nord-tool-frontend#748](https://github.com/nord-center-org/nord-tool-frontend/pull/748), [nord-center-infra-agent#985](https://github.com/nord-center-org/nord-center-infra-agent/pull/985) | 2027-01-02 |
| E029 | Canal direto | frontend | em-andamento | Bento | `feature-spec-41-e029-canal-direto` | — | 2026-12-31 |
| E030 | Diagnóstico de latência | frontend | concluida | Bento | `feature-spec-41-e030-latencia` | [nord-tool-frontend#750](https://github.com/nord-center-org/nord-tool-frontend/pull/750), [nord-center-infra-agent#988](https://github.com/nord-center-org/nord-center-infra-agent/pull/988) | 2027-01-02 |
| E031 | Celular por QR | frontend | concluida | Bento | `docs-spec-41-e031-qr-privacidade` | [nord-tool-frontend#752](https://github.com/nord-center-org/nord-tool-frontend/pull/752), [nord-center-infra-agent#991](https://github.com/nord-center-org/nord-center-infra-agent/pull/991) | 2027-01-02 |
| E032 | App Android como controle Bluetooth | frontend | planejada | — | — | — | — |
| E033 | Multitap local | frontend | em-andamento | Bento | `feature-spec-41-e033-multitap-dinamico` | — | 2027-01-01 |
| E034 | Telas | frontend | concluida | Bento | `feature-spec-41-e034-telas` | [nord-tool-frontend#481](https://github.com/nord-center-org/nord-tool-frontend/pull/481), [nord-tool-frontend#494](https://github.com/nord-center-org/nord-tool-frontend/pull/494), [nord-center-infra-agent#485](https://github.com/nord-center-org/nord-center-infra-agent/pull/485) | 2026-12-31 |
| E035 | Preferências e acessibilidade | frontend | concluida | Bento | `feature-spec-41-e035-acessibilidade` | [nord-tool-frontend#745](https://github.com/nord-center-org/nord-tool-frontend/pull/745), [nord-center-infra-agent#980](https://github.com/nord-center-org/nord-center-infra-agent/pull/980) | 2027-01-02 |
| E036 | Salvar e retomar | frontend | concluida | Bento | `docs-spec-41-e036-slots` | [nord-tool-frontend#581](https://github.com/nord-center-org/nord-tool-frontend/pull/581) | 2026-12-31 |
| E037 | Fim de partida | frontend | concluida | Bento | `docs-spec-41-e037-fim-partida` | [nord-tool-frontend#734](https://github.com/nord-center-org/nord-tool-frontend/pull/734), [nord-center-infra-agent#966](https://github.com/nord-center-org/nord-center-infra-agent/pull/966) | 2027-01-02 |
| E038 | Contrato de sessão | backend, frontend | concluida | Bento | `feature-spec-41-e038-sessao` | [nord-tool-backend#279](https://github.com/nord-center-org/nord-tool-backend/pull/279), [nord-tool-frontend#753](https://github.com/nord-center-org/nord-tool-frontend/pull/753), [nord-center-infra-agent#993](https://github.com/nord-center-org/nord-center-infra-agent/pull/993) | 2027-01-02 |
| E039 | Salas que não somem | backend, frontend | planejada | — | — | — | — |
| E040 | Entrar por link | backend, frontend | em-andamento | Bento | `feature-spec-41-e040-convite` | — | 2026-12-31 |
| E041 | Lista de salas e amigos | backend, frontend | concluida | Bento | `feature-spec-41-e041-lista-salas` | [nord-tool-backend#316](https://github.com/nord-center-org/nord-tool-backend/pull/316), [nord-tool-frontend#755](https://github.com/nord-center-org/nord-tool-frontend/pull/755), [nord-center-infra-agent#998](https://github.com/nord-center-org/nord-center-infra-agent/pull/998) | 2027-01-02 |
| E042 | Ciclo de vida | backend, frontend | em-andamento | Bento | `feature-spec-41-e042-ciclo-sala` | — | 2026-12-31 |
| E043 | Turnos e informação privada | backend, frontend | em-andamento | Bento | `feature-spec-41-e043-turnos-privados` | — | 2026-12-31 |
| E044 | Tempo real | backend, frontend | em-andamento | Bento | `feature-spec-41-e044-tempo-real` | — | 2026-12-31 |
| E045 | Conexão entre redes | backend, frontend | planejada | — | — | — | — |
| E046 | Presença e bots | backend, frontend | em-andamento | Bento | `feature-spec-41-e046-presenca` | — | 2026-12-31 |
| E047 | Espectador | backend, frontend | em-andamento | Bento | `feature-spec-41-e047-espectador` | — | 2026-12-31 |
| E048 | Segurança e economia | backend, frontend | planejada | — | — | — | — |
| E049 | Piloto de rede | backend, frontend | planejada | — | — | — | — |
| E050 | Prova comparativa curta | frontend | planejada | — | — | — | — |
| E051 | Nord Kart Deluxe — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e051-kart-base` | [nord-tool-frontend#507](https://github.com/nord-center-org/nord-tool-frontend/pull/507), [nord-center-infra-agent#525](https://github.com/nord-center-org/nord-center-infra-agent/pull/525) | 2026-12-31 |
| E052 | Nord Kart Deluxe — Jogabilidade da ficha: incrementos e lacunas | frontend | planejada | — | — | — | — |
| E053 | Nord Kart Deluxe — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E054 | Nord Kart Deluxe — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E055 | Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E056 | Nord Kart Deluxe — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E057 | Nord Kart Deluxe — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E058 | Nord Kart Deluxe — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E059 | Wilddraw (Arqueiros) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E060 | Wilddraw (Arqueiros) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E061 | Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E062 | Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E063 | Wilddraw (Arqueiros) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E064 | Wilddraw (Arqueiros) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E065 | Wilddraw (Arqueiros) — Conferência visual (checklist) | frontend | planejada | — | — | — | — |
| E066 | Wilddraw (Arqueiros) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E067 | Four Colors (UNO) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e067-four-colors-base` | [nord-center-infra-agent#489](https://github.com/nord-center-org/nord-center-infra-agent/pull/489), [nord-tool-frontend#376](https://github.com/nord-center-org/nord-tool-frontend/pull/376), [nord-tool-frontend#407](https://github.com/nord-center-org/nord-tool-frontend/pull/407) | 2026-12-31 |
| E068 | Four Colors (UNO) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e068-four-colors-luz` | — | 2026-12-31 |
| E069 | Four Colors (UNO) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E070 | Four Colors (UNO) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E071 | Four Colors (UNO) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E072 | Four Colors (UNO) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E073 | Four Colors (UNO) — Conferência visual (checklist) | frontend | planejada | — | — | — | — |
| E074 | Four Colors (UNO) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E075 | Teste de festa | frontend | planejada | — | — | — | — |
| E076 | Fechar o piloto | frontend | planejada | — | — | — | — |
| E077 | Biblioteca e navegação | frontend | em-andamento | Bento | `feature-spec-41-e077-biblioteca` | — | 2026-12-31 |
| E078 | Home com destaques | frontend | em-andamento | Bento | `feature-spec-41-e078-destaques` | — | 2026-12-31 |
| E079 | Jogar agora e Jogar com amigos | frontend | em-andamento | Bento | `feature-spec-41-e079-jogar-amigos` | — | 2026-12-31 |
| E080 | Saguão em grupo | frontend | em-andamento | Bento | `feature-spec-41-e080-saguao-grupo` | — | 2026-12-31 |
| E081 | Tutorial de 15 segundos | frontend | em-andamento | Bento | `feature-spec-41-e081-tutorial` | — | 2026-12-31 |
| E082 | Perfil e avatar | frontend | em-andamento | Bento | `feature-spec-41-e082-perfil-avatar` | — | 2026-12-31 |
| E083 | Progresso | backend, frontend | em-andamento | Bento | `feature-spec-41-e083-progresso` | — | 2026-12-31 |
| E084 | Copa e torneio | backend, frontend | em-andamento | Bento | `feature-spec-41-e084-copa-torneio` | — | 2026-12-31 |
| E085 | Ranking, missões e Diário | backend, frontend | planejada | — | — | — | — |
| E086 | Teste de primeira vez | frontend | planejada | — | — | — | — |
| E087 | Fast and Furious — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e087-caos-base` | [nord-center-infra-agent#501](https://github.com/nord-center-org/nord-center-infra-agent/pull/501) | 2026-12-31 |
| E088 | Fast and Furious — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e088-caos-jogabilidade` | [nord-tool-frontend#695](https://github.com/nord-center-org/nord-tool-frontend/pull/695), [nord-center-infra-agent#909](https://github.com/nord-center-org/nord-center-infra-agent/pull/909) | 2027-01-01 |
| E089 | Fast and Furious — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e089-caos-luz-clima` | — | 2026-12-31 |
| E090 | Fast and Furious — Unidade 3: Materiais e modelos | frontend | concluida | Bento | `feature-spec-41-e090-caos-modelagem` | [nord-tool-frontend#698](https://github.com/nord-center-org/nord-tool-frontend/pull/698), [nord-center-infra-agent#914](https://github.com/nord-center-org/nord-center-infra-agent/pull/914) | 2027-01-01 |
| E091 | Fast and Furious — Unidade 4: Movimento, animação e câmera | frontend | concluida | Bento | `feature-spec-41-e091-caos-camera` | [nord-tool-frontend#700](https://github.com/nord-center-org/nord-tool-frontend/pull/700), [nord-center-infra-agent#918](https://github.com/nord-center-org/nord-center-infra-agent/pull/918) | 2027-01-01 |
| E092 | Fast and Furious — Unidade 5: Efeitos e som | frontend | em-andamento | Bento | `feature-spec-41-e092-caos-efeitos` | — | 2026-12-31 |
| E093 | Fast and Furious — Unidade 6: Entrada e sala | backend, frontend | em-andamento | Bento | `feature-spec-41-e093-caos-entrada` | — | 2026-12-31 |
| E094 | Fast and Furious — Unidade 7: Prova | frontend | em-andamento | Bento | `feature-spec-41-e094-caos-prova` | — | 2026-12-31 |
| E095 | Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e095-micro-base` | [nord-center-infra-agent#511](https://github.com/nord-center-org/nord-center-infra-agent/pull/511) | 2026-12-31 |
| E096 | Fórmula 1 (Nord Grand Prix) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e096-micro-jogabilidade` | [nord-tool-frontend#561](https://github.com/nord-center-org/nord-tool-frontend/pull/561) | 2026-12-31 |
| E097 | Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e097-micro-luz` | — | 2026-12-31 |
| E098 | Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos | frontend | em-andamento | Bento | `feature-spec-41-e098-micro-modelos` | — | 2026-12-31 |
| E099 | Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera | frontend | em-andamento | Bento | `feature-spec-41-e099-micro-camera` | — | 2026-12-31 |
| E100 | Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som | frontend | em-andamento | Bento | `feature-spec-41-e100-micro-efeitos` | — | 2026-12-31 |
| E101 | Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala | backend, frontend | em-andamento | Bento | `feature-spec-41-e101-micro-entrada` | — | 2026-12-31 |
| E102 | Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E103 | Space Run — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e103-espacial-base` | [nord-center-infra-agent#538](https://github.com/nord-center-org/nord-center-infra-agent/pull/538) | 2026-12-31 |
| E104 | Space Run — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e104-espacial-jogabilidade` | [nord-tool-frontend#563](https://github.com/nord-center-org/nord-tool-frontend/pull/563) | 2026-12-31 |
| E105 | Space Run — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e105-espacial-luz` | — | 2026-12-31 |
| E106 | Space Run — Unidade 3: Materiais e modelos | frontend | em-andamento | Bento | `feature-spec-41-e106-espacial-modelos` | — | 2026-12-31 |
| E107 | Space Run — Unidade 4: Movimento, animação e câmera | frontend | em-andamento | Bento | `feature-spec-41-e107-espacial-movimento` | — | 2026-12-31 |
| E108 | Space Run — Unidade 5: Efeitos e som | frontend | em-andamento | Bento | `feature-spec-41-e108-espacial-efeitos` | — | 2026-12-31 |
| E109 | Space Run — Unidade 6: Entrada e sala | backend, frontend | em-andamento | Bento | `feature-spec-41-e109-espacial-entrada` | — | 2026-12-31 |
| E110 | Space Run — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E111 | Tank war — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e111-tanques-base` | [nord-center-infra-agent#567](https://github.com/nord-center-org/nord-center-infra-agent/pull/567) | 2026-12-31 |
| E112 | Tank war — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e112-tanques-jogabilidade` | [nord-tool-frontend#560](https://github.com/nord-center-org/nord-tool-frontend/pull/560) | 2026-12-31 |
| E113 | Tank war — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e113-tanques-luz` | — | 2026-12-31 |
| E114 | Tank war — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E115 | Tank war — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E116 | Tank war — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E117 | Tank war — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E118 | Tank war — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E119 | 1945 — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e119-1945-base` | [nord-center-infra-agent#611](https://github.com/nord-center-org/nord-center-infra-agent/pull/611) | 2026-12-31 |
| E120 | 1945 — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e120-1945-jogabilidade` | [nord-tool-frontend#596](https://github.com/nord-center-org/nord-tool-frontend/pull/596), [nord-center-infra-agent#620](https://github.com/nord-center-org/nord-center-infra-agent/pull/620) | 2026-12-31 |
| E121 | 1945 — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e121-1945-luz` | — | 2026-12-31 |
| E122 | 1945 — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E123 | 1945 — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E124 | 1945 — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E125 | 1945 — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E126 | 1945 — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E127 | Fechar lote 1 | frontend | planejada | — | — | — | — |
| E128 | Call of zombie (Last Horde) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e128-horda-base` | [nord-center-infra-agent#619](https://github.com/nord-center-org/nord-center-infra-agent/pull/619) | 2026-12-31 |
| E129 | Call of zombie (Last Horde) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e129-horda-jogabilidade` | [nord-tool-frontend#599](https://github.com/nord-center-org/nord-tool-frontend/pull/599), [nord-center-infra-agent#630](https://github.com/nord-center-org/nord-center-infra-agent/pull/630) | 2027-01-01 |
| E130 | Call of zombie (Last Horde) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e130-horda-luz` | — | 2027-01-01 |
| E131 | Call of zombie (Last Horde) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E132 | Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E133 | Call of zombie (Last Horde) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E134 | Call of zombie (Last Horde) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E135 | Call of zombie (Last Horde) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E136 | Krunker (Pixel Shot) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e136-fps-base` | [nord-center-infra-agent#627](https://github.com/nord-center-org/nord-center-infra-agent/pull/627) | 2027-01-01 |
| E137 | Krunker (Pixel Shot) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e137-fps-jogabilidade` | [nord-tool-frontend#600](https://github.com/nord-center-org/nord-tool-frontend/pull/600), [nord-center-infra-agent#635](https://github.com/nord-center-org/nord-center-infra-agent/pull/635) | 2027-01-01 |
| E138 | Krunker (Pixel Shot) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e138-fps-luz` | — | 2027-01-01 |
| E139 | Krunker (Pixel Shot) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E140 | Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E141 | Krunker (Pixel Shot) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E142 | Krunker (Pixel Shot) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E143 | Krunker (Pixel Shot) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E144 | Big Boss (Great Colossus) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e144-colossus-base` | [nord-center-infra-agent#636](https://github.com/nord-center-org/nord-center-infra-agent/pull/636) | 2027-01-01 |
| E145 | Big Boss (Great Colossus) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e145-colossus-jogo` | [nord-tool-frontend#602](https://github.com/nord-center-org/nord-tool-frontend/pull/602), [nord-center-infra-agent#642](https://github.com/nord-center-org/nord-center-infra-agent/pull/642) | 2027-01-01 |
| E146 | Big Boss (Great Colossus) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e146-colossus-luz` | — | 2027-01-01 |
| E147 | Big Boss (Great Colossus) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E148 | Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E149 | Big Boss (Great Colossus) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E150 | Big Boss (Great Colossus) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E151 | Big Boss (Great Colossus) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E152 | Fechar lote 2 | frontend | planejada | — | — | — | — |
| E153 | Bombas (Bombardeio) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e153-bombardeio-base` | [nord-center-infra-agent#647](https://github.com/nord-center-org/nord-center-infra-agent/pull/647) | 2027-01-01 |
| E154 | Bombas (Bombardeio) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e154-bombardeio-luz` | — | 2027-01-01 |
| E155 | Bombas (Bombardeio) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E156 | Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E157 | Bombas (Bombardeio) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E158 | Bombas (Bombardeio) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E159 | Bombas (Bombardeio) — Conferência visual (checklist) | frontend | planejada | — | — | — | — |
| E160 | Bombas (Bombardeio) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E161 | Splef (Splef Paf) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e161-splef-base` | [nord-center-infra-agent#652](https://github.com/nord-center-org/nord-center-infra-agent/pull/652) | 2027-01-01 |
| E162 | Splef (Splef Paf) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e162-splef-jogo` | [nord-tool-frontend#606](https://github.com/nord-center-org/nord-tool-frontend/pull/606), [nord-center-infra-agent#660](https://github.com/nord-center-org/nord-center-infra-agent/pull/660) | 2027-01-01 |
| E163 | Splef (Splef Paf) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e163-splef-luz` | — | 2027-01-01 |
| E164 | Splef (Splef Paf) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E165 | Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E166 | Splef (Splef Paf) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E167 | Splef (Splef Paf) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E168 | Splef (Splef Paf) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E169 | Usurper — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e169-usurper-base` | [nord-center-infra-agent#657](https://github.com/nord-center-org/nord-center-infra-agent/pull/657) | 2027-01-01 |
| E170 | Usurper — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e170-usurper-jogo` | [nord-tool-frontend#607](https://github.com/nord-center-org/nord-tool-frontend/pull/607), [nord-center-infra-agent#666](https://github.com/nord-center-org/nord-center-infra-agent/pull/666) | 2027-01-01 |
| E171 | Usurper — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e171-usurper-luz` | — | 2027-01-01 |
| E172 | Usurper — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E173 | Usurper — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E174 | Usurper — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E175 | Usurper — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E176 | Usurper — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E177 | Hot Potato — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e177-hotpotato-base` | [nord-center-infra-agent#665](https://github.com/nord-center-org/nord-center-infra-agent/pull/665) | 2027-01-01 |
| E178 | Hot Potato — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e178-hotpotato-jogo` | [nord-tool-frontend#612](https://github.com/nord-center-org/nord-tool-frontend/pull/612), [nord-center-infra-agent#675](https://github.com/nord-center-org/nord-center-infra-agent/pull/675) | 2027-01-01 |
| E179 | Hot Potato — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e179-hotpotato-luz` | — | 2027-01-01 |
| E180 | Hot Potato — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E181 | Hot Potato — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E182 | Hot Potato — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E183 | Hot Potato — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E184 | Hot Potato — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E185 | Parkour — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e185-parkour-base` | [nord-center-infra-agent#681](https://github.com/nord-center-org/nord-center-infra-agent/pull/681) | 2027-01-01 |
| E186 | Parkour — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e186-parkour-jogo` | [nord-tool-frontend#617](https://github.com/nord-center-org/nord-tool-frontend/pull/617), [nord-center-infra-agent#691](https://github.com/nord-center-org/nord-center-infra-agent/pull/691) | 2027-01-01 |
| E187 | Parkour — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e187-parkour-luz` | — | 2027-01-01 |
| E188 | Parkour — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E189 | Parkour — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E190 | Parkour — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E191 | Parkour — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E192 | Parkour — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E193 | Fifa Street (Street Soccer) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e193-soccer-base` | [nord-center-infra-agent#686](https://github.com/nord-center-org/nord-center-infra-agent/pull/686) | 2027-01-01 |
| E194 | Fifa Street (Street Soccer) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e194-soccer-jogo` | [nord-tool-frontend#618](https://github.com/nord-center-org/nord-tool-frontend/pull/618), [nord-center-infra-agent#697](https://github.com/nord-center-org/nord-center-infra-agent/pull/697) | 2027-01-01 |
| E195 | Fifa Street (Street Soccer) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e195-soccer-luz` | — | 2027-01-01 |
| E196 | Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E197 | Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E198 | Fifa Street (Street Soccer) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E199 | Fifa Street (Street Soccer) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E200 | Fifa Street (Street Soccer) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E201 | Metal Slug (Stray Bullet) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e201-straybullet-base` | [nord-center-infra-agent#694](https://github.com/nord-center-org/nord-center-infra-agent/pull/694) | 2027-01-01 |
| E202 | Metal Slug (Stray Bullet) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e202-straybullet-jogo` | [nord-tool-frontend#621](https://github.com/nord-center-org/nord-tool-frontend/pull/621), [nord-center-infra-agent#705](https://github.com/nord-center-org/nord-center-infra-agent/pull/705) | 2027-01-01 |
| E203 | Metal Slug (Stray Bullet) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e203-straybullet-luz` | — | 2027-01-01 |
| E204 | Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E205 | Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E206 | Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E207 | Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E208 | Metal Slug (Stray Bullet) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E209 | Fechar lote 3 | frontend | planejada | — | — | — | — |
| E210 | Dungeon Knight — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e210-dungeon-base` | [nord-center-infra-agent#704](https://github.com/nord-center-org/nord-center-infra-agent/pull/704) | 2027-01-01 |
| E211 | Dungeon Knight — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e211-dungeon-jogo` | [nord-tool-frontend#624](https://github.com/nord-center-org/nord-tool-frontend/pull/624), [nord-center-infra-agent#717](https://github.com/nord-center-org/nord-center-infra-agent/pull/717) | 2027-01-01 |
| E212 | Dungeon Knight — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e212-dungeon-luz` | — | 2027-01-01 |
| E213 | Dungeon Knight — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E214 | Dungeon Knight — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E215 | Dungeon Knight — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E216 | Dungeon Knight — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E217 | Dungeon Knight — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E218 | Tower Defense — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e218-towerdefense-base` | [nord-center-infra-agent#714](https://github.com/nord-center-org/nord-center-infra-agent/pull/714) | 2027-01-01 |
| E219 | Tower Defense — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e219-towerdefense-jogo` | [nord-tool-frontend#627](https://github.com/nord-center-org/nord-tool-frontend/pull/627), [nord-center-infra-agent#724](https://github.com/nord-center-org/nord-center-infra-agent/pull/724) | 2027-01-01 |
| E220 | Tower Defense — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e220-towerdefense-luz` | — | 2027-01-01 |
| E221 | Tower Defense — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E222 | Tower Defense — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E223 | Tower Defense — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E224 | Tower Defense — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E225 | Tower Defense — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E226 | Deep fishing — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e226-fishing-base` | [nord-center-infra-agent#725](https://github.com/nord-center-org/nord-center-infra-agent/pull/725) | 2027-01-01 |
| E227 | Deep fishing — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e227-fishing-jogo` | [nord-tool-frontend#630](https://github.com/nord-center-org/nord-tool-frontend/pull/630), [nord-center-infra-agent#733](https://github.com/nord-center-org/nord-center-infra-agent/pull/733) | 2027-01-01 |
| E228 | Deep fishing — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e228-fishing-luz` | — | 2027-01-01 |
| E229 | Deep fishing — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E230 | Deep fishing — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E231 | Deep fishing — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E232 | Deep fishing — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E233 | Deep fishing — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E234 | Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e234-mineracao-base` | [nord-center-infra-agent#737](https://github.com/nord-center-org/nord-center-infra-agent/pull/737) | 2027-01-01 |
| E235 | Dynamike Rush (Dinamite Rush) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e235-mineracao-jogo` | [nord-tool-frontend#636](https://github.com/nord-center-org/nord-tool-frontend/pull/636), [nord-center-infra-agent#749](https://github.com/nord-center-org/nord-center-infra-agent/pull/749) | 2027-01-01 |
| E236 | Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e236-mineracao-luz` | — | 2027-01-01 |
| E237 | Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E238 | Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E239 | Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E240 | Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E241 | Dynamike Rush (Dinamite Rush) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E242 | Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e242-cozinha-base` | [nord-center-infra-agent#747](https://github.com/nord-center-org/nord-center-infra-agent/pull/747) | 2027-01-01 |
| E243 | Overcooked (Chaotic Kitchen) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e243-cozinha-jogo` | [nord-tool-frontend#658](https://github.com/nord-center-org/nord-tool-frontend/pull/658), [nord-center-infra-agent#784](https://github.com/nord-center-org/nord-center-infra-agent/pull/784) | 2027-01-01 |
| E244 | Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e244-cozinha-luz` | — | 2027-01-01 |
| E245 | Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E246 | Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E247 | Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E248 | Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E249 | Overcooked (Chaotic Kitchen) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E250 | Fechar lote 4 | frontend | planejada | — | — | — | — |
| E251 | Truco — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e251-truco-base` | [nord-center-infra-agent#787](https://github.com/nord-center-org/nord-center-infra-agent/pull/787) | 2027-01-01 |
| E252 | Truco — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e252-truco-luz` | — | 2027-01-01 |
| E253 | Truco — Unidade 3: Materiais e modelos | frontend | concluida | Bento | `feature-spec-41-e253-truco-modelos` | [nord-tool-frontend#706](https://github.com/nord-center-org/nord-tool-frontend/pull/706), [nord-center-infra-agent#928](https://github.com/nord-center-org/nord-center-infra-agent/pull/928) | 2027-01-01 |
| E254 | Truco — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E255 | Truco — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E256 | Truco — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E257 | Truco — Conferência visual (checklist) | frontend | planejada | — | — | — | — |
| E258 | Truco — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E259 | Dominó — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e259-domino-base` | [nord-center-infra-agent#797](https://github.com/nord-center-org/nord-center-infra-agent/pull/797) | 2027-01-01 |
| E260 | Dominó — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e260-domino-jogo` | [nord-tool-frontend#665](https://github.com/nord-center-org/nord-tool-frontend/pull/665), [nord-tool-frontend#667](https://github.com/nord-center-org/nord-tool-frontend/pull/667), [nord-center-infra-agent#809](https://github.com/nord-center-org/nord-center-infra-agent/pull/809), [nord-center-infra-agent#812](https://github.com/nord-center-org/nord-center-infra-agent/pull/812) | 2027-01-01 |
| E261 | Dominó — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e261-domino-luz` | — | 2027-01-01 |
| E262 | Dominó — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E263 | Dominó — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E264 | Dominó — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E265 | Dominó — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E266 | Dominó — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E267 | Banco imobiliário (New Business) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e267-tycoon-base` | [nord-center-infra-agent#805](https://github.com/nord-center-org/nord-center-infra-agent/pull/805) | 2027-01-01 |
| E268 | Banco imobiliário (New Business) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e268-tycoon-jogo` | [nord-tool-frontend#669](https://github.com/nord-center-org/nord-tool-frontend/pull/669), [nord-center-infra-agent#817](https://github.com/nord-center-org/nord-center-infra-agent/pull/817) | 2027-01-01 |
| E269 | Banco imobiliário (New Business) — Unidade 2: Luz e clima | frontend | em-andamento | Bento | `feature-spec-41-e269-tycoon-luz` | — | 2027-01-01 |
| E270 | Banco imobiliário (New Business) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E271 | Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E272 | Banco imobiliário (New Business) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E273 | Banco imobiliário (New Business) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E274 | Banco imobiliário (New Business) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E275 | Naval war — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e275-naval-base` | [nord-center-infra-agent#814](https://github.com/nord-center-org/nord-center-infra-agent/pull/814) | 2027-01-01 |
| E276 | Naval war — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e276-naval-jogo` | [nord-tool-frontend#673](https://github.com/nord-center-org/nord-tool-frontend/pull/673), [nord-center-infra-agent#826](https://github.com/nord-center-org/nord-center-infra-agent/pull/826) | 2027-01-01 |
| E277 | Naval war — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E278 | Naval war — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E279 | Naval war — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E280 | Naval war — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E281 | Naval war — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E282 | Naval war — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E283 | Worms (Artilharia por turnos) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e283-torres-base` | [nord-center-infra-agent#825](https://github.com/nord-center-org/nord-center-infra-agent/pull/825) | 2027-01-01 |
| E284 | Worms (Artilharia por turnos) — Jogabilidade da ficha: incrementos e lacunas | frontend | planejada | — | — | — | — |
| E285 | Worms (Artilharia por turnos) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E286 | Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E287 | Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E288 | Worms (Artilharia por turnos) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E289 | Worms (Artilharia por turnos) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E290 | Worms (Artilharia por turnos) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E291 | Tetris (Puzzle de encaixe) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e291-encaixe-base` | [nord-center-infra-agent#835](https://github.com/nord-center-org/nord-center-infra-agent/pull/835) | 2027-01-01 |
| E292 | Tetris (Puzzle de encaixe) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e292-encaixe-jogo` | [nord-tool-frontend#678](https://github.com/nord-center-org/nord-tool-frontend/pull/678), [nord-center-infra-agent#846](https://github.com/nord-center-org/nord-center-infra-agent/pull/846) | 2027-01-01 |
| E293 | Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E294 | Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E295 | Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E296 | Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E297 | Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E298 | Tetris (Puzzle de encaixe) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E299 | Arkanoid (Quebra-blocos) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e299-arkanoid-base` | [nord-center-infra-agent#843](https://github.com/nord-center-org/nord-center-infra-agent/pull/843) | 2027-01-01 |
| E300 | Arkanoid (Quebra-blocos) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e300-arkanoid-jogo` | [nord-tool-frontend#680](https://github.com/nord-center-org/nord-tool-frontend/pull/680), [nord-center-infra-agent#854](https://github.com/nord-center-org/nord-center-infra-agent/pull/854) | 2027-01-01 |
| E301 | Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E302 | Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E303 | Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E304 | Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E305 | Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E306 | Arkanoid (Quebra-blocos) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E307 | Guitar hero (Fire Pick) — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e307-firepick-base` | [nord-center-infra-agent#849](https://github.com/nord-center-org/nord-center-infra-agent/pull/849) | 2027-01-01 |
| E308 | Guitar hero (Fire Pick) — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e308-firepick-jogo` | [nord-tool-frontend#681](https://github.com/nord-center-org/nord-tool-frontend/pull/681), [nord-center-infra-agent#860](https://github.com/nord-center-org/nord-center-infra-agent/pull/860) | 2027-01-01 |
| E309 | Guitar hero (Fire Pick) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E310 | Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E311 | Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E312 | Guitar hero (Fire Pick) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E313 | Guitar hero (Fire Pick) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E314 | Guitar hero (Fire Pick) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E315 | Fechar lote 5 | frontend | planejada | — | — | — | — |
| E316 | Duelo ao Meio-Dia — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e316-duelo-base` | [nord-center-infra-agent#857](https://github.com/nord-center-org/nord-center-infra-agent/pull/857) | 2027-01-01 |
| E317 | Duelo ao Meio-Dia — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e317-duelo-jogo` | [nord-tool-frontend#683](https://github.com/nord-center-org/nord-tool-frontend/pull/683), [nord-center-infra-agent#868](https://github.com/nord-center-org/nord-center-infra-agent/pull/868) | 2027-01-01 |
| E318 | Duelo ao Meio-Dia — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E319 | Duelo ao Meio-Dia — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E320 | Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E321 | Duelo ao Meio-Dia — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E322 | Duelo ao Meio-Dia — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E323 | Duelo ao Meio-Dia — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E324 | Relíquias do Vórtice — Unidade 1: Base e direção | frontend | concluida | Bento | `feature-spec-41-e324-reliquias-base` | [nord-center-infra-agent#865](https://github.com/nord-center-org/nord-center-infra-agent/pull/865) | 2027-01-01 |
| E325 | Relíquias do Vórtice — Jogabilidade da ficha: incrementos e lacunas | frontend | concluida | Bento | `feature-spec-41-e325-reliquias-jogo` | [nord-tool-frontend#686](https://github.com/nord-center-org/nord-tool-frontend/pull/686), [nord-center-infra-agent#877](https://github.com/nord-center-org/nord-center-infra-agent/pull/877) | 2027-01-01 |
| E326 | Relíquias do Vórtice — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E327 | Relíquias do Vórtice — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E328 | Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E329 | Relíquias do Vórtice — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E330 | Relíquias do Vórtice — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E331 | Relíquias do Vórtice — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E332 | Fechar lote 6 | frontend | planejada | — | — | — | — |
| E333 | Inventário e interface comum (emulação) | frontend | concluida | Bento | `feature-spec-41-e333-inventario-emulacao` | [nord-tool-frontend#687](https://github.com/nord-center-org/nord-tool-frontend/pull/687), [nord-center-infra-agent#880](https://github.com/nord-center-org/nord-center-infra-agent/pull/880) | 2027-01-01 |
| E334 | SNES | frontend | concluida | Bento | `feature-spec-41-e334-snes` | [nord-tool-frontend#689](https://github.com/nord-center-org/nord-tool-frontend/pull/689), [nord-center-infra-agent#886](https://github.com/nord-center-org/nord-center-infra-agent/pull/886) | 2027-01-01 |
| E335 | PS2 | frontend | em-andamento | Bento | `feature-spec-41-e335-ps2` | — | 2027-01-01 |
| E336 | Ponte de inputs | frontend | em-andamento | Bento | `feature-spec-41-e336-ponte-inputs` | — | 2027-01-02 |
| E337 | Coop e online na emulação | frontend | concluida | Bento | `feature-spec-41-e337-emulacao-online` | [nord-tool-frontend#692](https://github.com/nord-center-org/nord-tool-frontend/pull/692), [nord-center-infra-agent#899](https://github.com/nord-center-org/nord-center-infra-agent/pull/899) | 2027-01-01 |
| E338 | Aceite de emulação | frontend | concluida | Bento | `feature-spec-41-e338-matriz-emulacao` | [nord-tool-frontend#693](https://github.com/nord-center-org/nord-tool-frontend/pull/693), [nord-center-infra-agent#903](https://github.com/nord-center-org/nord-center-infra-agent/pull/903) | 2027-01-01 |
| E339 | Telemetria com consentimento | backend, frontend | em-andamento | Bento | `feature-spec-41-e339-telemetria` | — | 2027-01-01 |
| E340 | Peso e carga | frontend | em-andamento | Bento | `feature-spec-41-e340-peso-carga` | — | 2027-01-02 |
| E341 | Teste de carga das salas | backend, frontend | concluida | Bento | `feature-spec-41-e341-carga-salas` | [nord-tool-backend#275](https://github.com/nord-center-org/nord-tool-backend/pull/275), [nord-center-infra-agent#890](https://github.com/nord-center-org/nord-center-infra-agent/pull/890) | 2027-01-01 |
| E342 | QA automatizado | frontend | concluida | Bento | `feature-spec-41-e342-qa-automatizado` | [nord-tool-frontend#688](https://github.com/nord-center-org/nord-tool-frontend/pull/688), [nord-center-infra-agent#883](https://github.com/nord-center-org/nord-center-infra-agent/pull/883) | 2027-01-01 |
| E343 | Playtest físico | frontend | em-andamento | Bento | `feature-spec-41-e343-playtest-fisico` | — | 2027-01-01 |
| E344 | Validação visual e acessibilidade | frontend | planejada | — | — | — | — |
| E345 | Revisão de marcas | infra | planejada | — | — | — | — |
| E346 | Release seguro | frontend, infra | em-andamento | Bento | `feature-spec-41-e346-release-seguro` | — | 2027-01-02 |
| E347 | Lançamento da demo | frontend | planejada | — | — | — | — |
| E348 | Operação contínua | frontend | em-andamento | Bento | `feature-spec-41-e348-operacao` | — | 2027-01-01 |
| E349 | Prova de necessidade e escolha (Godot) | Godot (novo), frontend | em-andamento | Bento | `feature-spec-41-e349-godot-condicional` | — | 2027-01-01 |
| E350 | Protótipo no PC Lugia (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
| E351 | Ponte com a sala (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
| E352 | Linha de produção de modelos (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
| E353 | Distribuição (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
