# SPEC-41 — NordTool Games: plataforma e os 33 jogos · 0%

<!-- Ficha da spec. A tabela de etapas é o estado que o CI confere; não mude o nome das colunas. Regras em policies/specs.md. -->

| Campo | Valor |
|---|---|
| ID | SPEC-41 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | pendente |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-37 (nomes dos jogos e acesso por idade), SPEC-20 (telemetria com consentimento), SPEC-11 (backup comprovado antes das etapas que mexem no banco), SPEC-01 (partes de até 500 linhas). |
| Origem | Plano das 320 etapas (parecer cruzado da Helena, 27/12/2026) e Plano de Implementação NordGames com fichas por jogo, revisado pela Helena em 30/12/2026; ordem do Nicolas de começar as 320 depois de zerar os PRs |

O NordTool Games leva os 33 jogos do nicho Games a um visual comum, entrada por controle, celular e teclado, multitap local e salas online: 320 etapas em 10 fases, 89 de plataforma e 7 por jogo. Detalhes em [spec.md](spec.md), [plano.md](plano.md), [decisoes.md](decisoes.md) e [contexto/](contexto/).

O título mostra o progresso em porcentagem (etapas concluídas sobre o total, sem as descartadas). Quem atualiza é o `node scripts/specs/specs.mjs catalogo`, que roda também no `pegar` e no `concluir`.

## Etapas

<!-- Status: planejada, bloqueada, em-andamento, concluida ou descartada. Use — nas células vazias. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E001 | Congelar e publicar a base | infra | planejada | — | — | — | — |
| E002 | Skill de jogos no develop | infra | planejada | — | — | — | — |
| E003 | RN-01 e orçamento de peso | infra | planejada | — | — | — | — |
| E004 | Nomes SPEC-37 | infra | planejada | — | — | — | — |
| E005 | Origem e licença dos ativos | infra | planejada | — | — | — | — |
| E006 | APK 1.1.0.2 do controle Bluetooth | frontend (Apk), GitHub | planejada | — | — | — | — |
| E007 | Inventário dos 33 jogos e emuladores | frontend | planejada | — | — | — | — |
| E008 | Aparelhos de referência | frontend | planejada | — | — | — | — |
| E009 | Linha de base | frontend | planejada | — | — | — | — |
| E010 | Painel de aceite x/320 | infra | planejada | — | — | — | — |
| E011 | Direção de arte por família | frontend | planejada | — | — | — | — |
| E012 | Renderizador comum | frontend | planejada | — | — | — | — |
| E013 | Qualidade em 4 níveis | frontend | planejada | — | — | — | — |
| E014 | Pós-processamento | frontend | planejada | — | — | — | — |
| E015 | Luz e céu | frontend | planejada | — | — | — | — |
| E016 | Materiais procedurais | frontend | planejada | — | — | — | — |
| E017 | Modelos | frontend | planejada | — | — | — | — |
| E018 | Terreno, estruturas e física | frontend | planejada | — | — | — | — |
| E019 | Personagens e animação | frontend | planejada | — | — | — | — |
| E020 | Partículas e efeitos | frontend | planejada | — | — | — | — |
| E021 | Som original | frontend | planejada | — | — | — | — |
| E022 | Rig de câmera | frontend | planejada | — | — | — | — |
| E023 | HUD e UI padrão | frontend | planejada | — | — | — | — |
| E024 | Medidor de desempenho | frontend | planejada | — | — | — | — |
| E025 | Prints automáticos | frontend | planejada | — | — | — | — |
| E026 | Kit empacotado | frontend | planejada | — | — | — | — |
| E027 | NordInput | frontend | planejada | — | — | — | — |
| E028 | Hub de dispositivos | frontend | planejada | — | — | — | — |
| E029 | Canal direto | frontend | planejada | — | — | — | — |
| E030 | Diagnóstico de latência | frontend | planejada | — | — | — | — |
| E031 | Celular por QR | frontend | planejada | — | — | — | — |
| E032 | App Android como controle Bluetooth | frontend | planejada | — | — | — | — |
| E033 | Multitap local | frontend | planejada | — | — | — | — |
| E034 | Telas | frontend | planejada | — | — | — | — |
| E035 | Preferências e acessibilidade | frontend | planejada | — | — | — | — |
| E036 | Salvar e retomar | frontend | planejada | — | — | — | — |
| E037 | Fim de partida | frontend | planejada | — | — | — | — |
| E038 | Contrato de sessão | backend, frontend | planejada | — | — | — | — |
| E039 | Salas que não somem | backend, frontend | planejada | — | — | — | — |
| E040 | Entrar por link | backend, frontend | planejada | — | — | — | — |
| E041 | Lista de salas e amigos | backend, frontend | planejada | — | — | — | — |
| E042 | Ciclo de vida | backend, frontend | planejada | — | — | — | — |
| E043 | Turnos e informação privada | backend, frontend | planejada | — | — | — | — |
| E044 | Tempo real | backend, frontend | planejada | — | — | — | — |
| E045 | Conexão entre redes | backend, frontend | planejada | — | — | — | — |
| E046 | Presença e bots | backend, frontend | planejada | — | — | — | — |
| E047 | Espectador | backend, frontend | planejada | — | — | — | — |
| E048 | Segurança e economia | backend, frontend | planejada | — | — | — | — |
| E049 | Piloto de rede | backend, frontend | planejada | — | — | — | — |
| E050 | Prova comparativa curta | frontend | planejada | — | — | — | — |
| E051 | Nord Kart Deluxe — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E052 | Nord Kart Deluxe — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E053 | Nord Kart Deluxe — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E054 | Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E055 | Nord Kart Deluxe — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E056 | Nord Kart Deluxe — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E057 | Nord Kart Deluxe — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E058 | Wilddraw (Arqueiros) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E059 | Wilddraw (Arqueiros) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E060 | Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E061 | Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E062 | Wilddraw (Arqueiros) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E063 | Wilddraw (Arqueiros) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E064 | Wilddraw (Arqueiros) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E065 | Four Colors (UNO) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E066 | Four Colors (UNO) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E067 | Four Colors (UNO) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E068 | Four Colors (UNO) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E069 | Four Colors (UNO) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E070 | Four Colors (UNO) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E071 | Four Colors (UNO) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E072 | Teste de festa | frontend | planejada | — | — | — | — |
| E073 | Fechar o piloto | frontend | planejada | — | — | — | — |
| E074 | Biblioteca e navegação | frontend | planejada | — | — | — | — |
| E075 | Home com destaques | frontend | planejada | — | — | — | — |
| E076 | Jogar agora e Jogar com amigos | frontend | planejada | — | — | — | — |
| E077 | Saguão em grupo | frontend | planejada | — | — | — | — |
| E078 | Tutorial de 15 segundos | frontend | planejada | — | — | — | — |
| E079 | Perfil e avatar | frontend | planejada | — | — | — | — |
| E080 | Progresso | backend, frontend | planejada | — | — | — | — |
| E081 | Copa e torneio | backend, frontend | planejada | — | — | — | — |
| E082 | Ranking, missões e Diário | backend, frontend | planejada | — | — | — | — |
| E083 | Teste de primeira vez | frontend | planejada | — | — | — | — |
| E084 | Fast and Furious — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E085 | Fast and Furious — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E086 | Fast and Furious — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E087 | Fast and Furious — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E088 | Fast and Furious — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E089 | Fast and Furious — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E090 | Fast and Furious — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E091 | Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E092 | Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E093 | Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E094 | Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E095 | Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E096 | Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E097 | Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E098 | Space Run — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E099 | Space Run — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E100 | Space Run — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E101 | Space Run — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E102 | Space Run — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E103 | Space Run — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E104 | Space Run — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E105 | Tank war — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E106 | Tank war — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E107 | Tank war — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E108 | Tank war — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E109 | Tank war — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E110 | Tank war — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E111 | Tank war — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E112 | 1945 — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E113 | 1945 — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E114 | 1945 — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E115 | 1945 — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E116 | 1945 — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E117 | 1945 — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E118 | 1945 — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E119 | Fechar lote 1 | frontend | planejada | — | — | — | — |
| E120 | Call of zombie (Last Horde) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E121 | Call of zombie (Last Horde) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E122 | Call of zombie (Last Horde) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E123 | Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E124 | Call of zombie (Last Horde) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E125 | Call of zombie (Last Horde) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E126 | Call of zombie (Last Horde) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E127 | Krunker (Pixel Shot) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E128 | Krunker (Pixel Shot) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E129 | Krunker (Pixel Shot) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E130 | Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E131 | Krunker (Pixel Shot) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E132 | Krunker (Pixel Shot) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E133 | Krunker (Pixel Shot) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E134 | Big Boss (Great Colossus) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E135 | Big Boss (Great Colossus) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E136 | Big Boss (Great Colossus) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E137 | Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E138 | Big Boss (Great Colossus) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E139 | Big Boss (Great Colossus) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E140 | Big Boss (Great Colossus) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E141 | Fechar lote 2 | frontend | planejada | — | — | — | — |
| E142 | Bombas (Bombardeio) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E143 | Bombas (Bombardeio) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E144 | Bombas (Bombardeio) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E145 | Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E146 | Bombas (Bombardeio) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E147 | Bombas (Bombardeio) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E148 | Bombas (Bombardeio) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E149 | Splef (Splef Paf) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E150 | Splef (Splef Paf) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E151 | Splef (Splef Paf) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E152 | Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E153 | Splef (Splef Paf) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E154 | Splef (Splef Paf) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E155 | Splef (Splef Paf) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E156 | Usurper — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E157 | Usurper — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E158 | Usurper — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E159 | Usurper — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E160 | Usurper — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E161 | Usurper — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E162 | Usurper — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E163 | Hot Potato — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E164 | Hot Potato — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E165 | Hot Potato — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E166 | Hot Potato — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E167 | Hot Potato — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E168 | Hot Potato — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E169 | Hot Potato — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E170 | Parkour — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E171 | Parkour — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E172 | Parkour — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E173 | Parkour — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E174 | Parkour — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E175 | Parkour — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E176 | Parkour — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E177 | Fifa Street (Street Soccer) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E178 | Fifa Street (Street Soccer) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E179 | Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E180 | Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E181 | Fifa Street (Street Soccer) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E182 | Fifa Street (Street Soccer) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E183 | Fifa Street (Street Soccer) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E184 | Metal Slug (Stray Bullet) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E185 | Metal Slug (Stray Bullet) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E186 | Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E187 | Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E188 | Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E189 | Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E190 | Metal Slug (Stray Bullet) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E191 | Fechar lote 3 | frontend | planejada | — | — | — | — |
| E192 | Dungeon Knight — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E193 | Dungeon Knight — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E194 | Dungeon Knight — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E195 | Dungeon Knight — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E196 | Dungeon Knight — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E197 | Dungeon Knight — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E198 | Dungeon Knight — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E199 | Tower Defense — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E200 | Tower Defense — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E201 | Tower Defense — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E202 | Tower Defense — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E203 | Tower Defense — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E204 | Tower Defense — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E205 | Tower Defense — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E206 | Deep fishing — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E207 | Deep fishing — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E208 | Deep fishing — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E209 | Deep fishing — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E210 | Deep fishing — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E211 | Deep fishing — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E212 | Deep fishing — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E213 | Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E214 | Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E215 | Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E216 | Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E217 | Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E218 | Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E219 | Dynamike Rush (Dinamite Rush) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E220 | Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E221 | Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E222 | Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E223 | Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E224 | Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E225 | Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E226 | Overcooked (Chaotic Kitchen) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E227 | Fechar lote 4 | frontend | planejada | — | — | — | — |
| E228 | Truco — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E229 | Truco — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E230 | Truco — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E231 | Truco — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E232 | Truco — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E233 | Truco — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E234 | Truco — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E235 | Dominó — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E236 | Dominó — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E237 | Dominó — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E238 | Dominó — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E239 | Dominó — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E240 | Dominó — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E241 | Dominó — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E242 | Banco imobiliário (New Business) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E243 | Banco imobiliário (New Business) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E244 | Banco imobiliário (New Business) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E245 | Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E246 | Banco imobiliário (New Business) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E247 | Banco imobiliário (New Business) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E248 | Banco imobiliário (New Business) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E249 | Naval war — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E250 | Naval war — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E251 | Naval war — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E252 | Naval war — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E253 | Naval war — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E254 | Naval war — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E255 | Naval war — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E256 | Worms (Artilharia por turnos) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E257 | Worms (Artilharia por turnos) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E258 | Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E259 | Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E260 | Worms (Artilharia por turnos) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E261 | Worms (Artilharia por turnos) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E262 | Worms (Artilharia por turnos) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E263 | Tetris (Puzzle de encaixe) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E264 | Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E265 | Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E266 | Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E267 | Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E268 | Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E269 | Tetris (Puzzle de encaixe) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E270 | Arkanoid (Quebra-blocos) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E271 | Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E272 | Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E273 | Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E274 | Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E275 | Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E276 | Arkanoid (Quebra-blocos) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E277 | Guitar hero (Fire Pick) — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E278 | Guitar hero (Fire Pick) — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E279 | Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E280 | Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E281 | Guitar hero (Fire Pick) — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E282 | Guitar hero (Fire Pick) — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E283 | Guitar hero (Fire Pick) — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E284 | Fechar lote 5 | frontend | planejada | — | — | — | — |
| E285 | Duelo ao Meio-Dia — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E286 | Duelo ao Meio-Dia — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E287 | Duelo ao Meio-Dia — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E288 | Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E289 | Duelo ao Meio-Dia — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E290 | Duelo ao Meio-Dia — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E291 | Duelo ao Meio-Dia — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E292 | Relíquias do Vórtice — Unidade 1: Base e direção | frontend | planejada | — | — | — | — |
| E293 | Relíquias do Vórtice — Unidade 2: Luz e clima | frontend | planejada | — | — | — | — |
| E294 | Relíquias do Vórtice — Unidade 3: Materiais e modelos | frontend | planejada | — | — | — | — |
| E295 | Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera | frontend | planejada | — | — | — | — |
| E296 | Relíquias do Vórtice — Unidade 5: Efeitos e som | frontend | planejada | — | — | — | — |
| E297 | Relíquias do Vórtice — Unidade 6: Entrada e sala | backend, frontend | planejada | — | — | — | — |
| E298 | Relíquias do Vórtice — Unidade 7: Prova | frontend | planejada | — | — | — | — |
| E299 | Fechar lote 6 | frontend | planejada | — | — | — | — |
| E300 | Inventário e interface comum (emulação) | frontend | planejada | — | — | — | — |
| E301 | SNES | frontend | planejada | — | — | — | — |
| E302 | PS2 | frontend | planejada | — | — | — | — |
| E303 | Ponte de inputs | frontend | planejada | — | — | — | — |
| E304 | Coop e online na emulação | frontend | planejada | — | — | — | — |
| E305 | Aceite de emulação | frontend | planejada | — | — | — | — |
| E306 | Telemetria com consentimento | backend, frontend | planejada | — | — | — | — |
| E307 | Peso e carga | frontend | planejada | — | — | — | — |
| E308 | Teste de carga das salas | backend, frontend | planejada | — | — | — | — |
| E309 | QA automatizado | frontend | planejada | — | — | — | — |
| E310 | Playtest físico | frontend | planejada | — | — | — | — |
| E311 | Validação visual e acessibilidade | frontend | planejada | — | — | — | — |
| E312 | Revisão de marcas | infra | planejada | — | — | — | — |
| E313 | Release seguro | frontend, infra | planejada | — | — | — | — |
| E314 | Lançamento da demo | frontend | planejada | — | — | — | — |
| E315 | Operação contínua | frontend | planejada | — | — | — | — |
| E316 | Prova de necessidade e escolha (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
| E317 | Protótipo no PC Lugia (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
| E318 | Ponte com a sala (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
| E319 | Linha de produção de modelos (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
| E320 | Distribuição (Godot) | Godot (novo), frontend | planejada | — | — | — | — |
