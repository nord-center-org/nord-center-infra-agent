# SPEC-41 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)). O guia completo, com as fichas por título, está no [spec.md](spec.md).

## Visão geral

| Etapa | Fase | Jogo | Repositórios | Depende de |
|---|---|---|---|---|
| E001 Congelar e publicar a base | Fase 0 | plataforma | infra | — |
| E002 Skill de jogos no develop | Fase 0 | plataforma | infra | P13 |
| E003 RN-01 e orçamento de peso | Fase 0 | plataforma | infra | P3 |
| E004 Nomes SPEC-37 | Fase 0 | plataforma | infra | P4 |
| E005 Origem e licença dos ativos | Fase 0 | plataforma | infra | — |
| E006 APK 1.1.0.2 do controle Bluetooth | Fase 0 | plataforma | frontend (Apk), GitHub | — |
| E007 Inventário dos 33 jogos e emuladores | Fase 0 | plataforma | frontend | — |
| E008 Aparelhos de referência | Fase 0 | plataforma | frontend | P6 |
| E009 Linha de base | Fase 0 | plataforma | frontend | — |
| E010 Painel de aceite x/320 | Fase 0 | plataforma | infra | — |
| E011 Direção de arte por família | Fase 1 | plataforma | frontend | — |
| E012 Renderizador comum | Fase 1 | plataforma | frontend | — |
| E013 Qualidade em 4 níveis | Fase 1 | plataforma | frontend | — |
| E014 Pós-processamento | Fase 1 | plataforma | frontend | — |
| E015 Luz e céu | Fase 1 | plataforma | frontend | — |
| E016 Materiais procedurais | Fase 1 | plataforma | frontend | — |
| E017 Modelos | Fase 1 | plataforma | frontend | — |
| E018 Terreno, estruturas e física | Fase 1 | plataforma | frontend | — |
| E019 Personagens e animação | Fase 1 | plataforma | frontend | — |
| E020 Partículas e efeitos | Fase 1 | plataforma | frontend | — |
| E021 Som original | Fase 1 | plataforma | frontend | — |
| E022 Rig de câmera | Fase 1 | plataforma | frontend | — |
| E023 HUD e UI padrão | Fase 1 | plataforma | frontend | — |
| E024 Medidor de desempenho | Fase 1 | plataforma | frontend | — |
| E025 Prints automáticos | Fase 1 | plataforma | frontend | — |
| E026 Kit empacotado | Fase 1 | plataforma | frontend | — |
| E027 NordInput | Fase 2 | plataforma | frontend | — |
| E028 Hub de dispositivos | Fase 2 | plataforma | frontend | — |
| E029 Canal direto | Fase 2 | plataforma | frontend | — |
| E030 Diagnóstico de latência | Fase 2 | plataforma | frontend | — |
| E031 Celular por QR | Fase 2 | plataforma | frontend | — |
| E032 App Android como controle Bluetooth | Fase 2 | plataforma | frontend | — |
| E033 Multitap local | Fase 2 | plataforma | frontend | — |
| E034 Telas | Fase 2 | plataforma | frontend | — |
| E035 Preferências e acessibilidade | Fase 2 | plataforma | frontend | — |
| E036 Salvar e retomar | Fase 2 | plataforma | frontend | — |
| E037 Fim de partida | Fase 2 | plataforma | frontend | — |
| E038 Contrato de sessão | Fase 3 | plataforma | backend, frontend | — |
| E039 Salas que não somem | Fase 3 | plataforma | backend, frontend | P7 |
| E040 Entrar por link | Fase 3 | plataforma | backend, frontend | — |
| E041 Lista de salas e amigos | Fase 3 | plataforma | backend, frontend | — |
| E042 Ciclo de vida | Fase 3 | plataforma | backend, frontend | — |
| E043 Turnos e informação privada | Fase 3 | plataforma | backend, frontend | — |
| E044 Tempo real | Fase 3 | plataforma | backend, frontend | — |
| E045 Conexão entre redes | Fase 3 | plataforma | backend, frontend | P5 |
| E046 Presença e bots | Fase 3 | plataforma | backend, frontend | — |
| E047 Espectador | Fase 3 | plataforma | backend, frontend | — |
| E048 Segurança e economia | Fase 3 | plataforma | backend, frontend | — |
| E049 Piloto de rede | Fase 3 | plataforma | backend, frontend | — |
| E050 Prova comparativa curta | Fase 4 | plataforma | frontend | — |
| E051 Nord Kart Deluxe — Unidade 1: Base e direção | Fase 4 | Nord Kart Deluxe | frontend | — |
| E052 Nord Kart Deluxe — Unidade 2: Luz e clima | Fase 4 | Nord Kart Deluxe | frontend | E051 |
| E053 Nord Kart Deluxe — Unidade 3: Materiais e modelos | Fase 4 | Nord Kart Deluxe | frontend | E052 |
| E054 Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera | Fase 4 | Nord Kart Deluxe | frontend | E053 |
| E055 Nord Kart Deluxe — Unidade 5: Efeitos e som | Fase 4 | Nord Kart Deluxe | frontend | E054 |
| E056 Nord Kart Deluxe — Unidade 6: Entrada e sala | Fase 4 | Nord Kart Deluxe | backend, frontend | E055 |
| E057 Nord Kart Deluxe — Unidade 7: Prova | Fase 4 | Nord Kart Deluxe | frontend | E056 |
| E058 Wilddraw (Arqueiros) — Unidade 1: Base e direção | Fase 4 | Wilddraw (Arqueiros) | frontend | — |
| E059 Wilddraw (Arqueiros) — Unidade 2: Luz e clima | Fase 4 | Wilddraw (Arqueiros) | frontend | E058 |
| E060 Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos | Fase 4 | Wilddraw (Arqueiros) | frontend | E059 |
| E061 Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera | Fase 4 | Wilddraw (Arqueiros) | frontend | E060 |
| E062 Wilddraw (Arqueiros) — Unidade 5: Efeitos e som | Fase 4 | Wilddraw (Arqueiros) | frontend | E061 |
| E063 Wilddraw (Arqueiros) — Unidade 6: Entrada e sala | Fase 4 | Wilddraw (Arqueiros) | backend, frontend | E062 |
| E064 Wilddraw (Arqueiros) — Unidade 7: Prova | Fase 4 | Wilddraw (Arqueiros) | frontend | E063 |
| E065 Four Colors (UNO) — Unidade 1: Base e direção | Fase 4 | Four Colors (UNO) | frontend | — |
| E066 Four Colors (UNO) — Unidade 2: Luz e clima | Fase 4 | Four Colors (UNO) | frontend | E065 |
| E067 Four Colors (UNO) — Unidade 3: Materiais e modelos | Fase 4 | Four Colors (UNO) | frontend | E066 |
| E068 Four Colors (UNO) — Unidade 4: Movimento, animação e câmera | Fase 4 | Four Colors (UNO) | frontend | E067 |
| E069 Four Colors (UNO) — Unidade 5: Efeitos e som | Fase 4 | Four Colors (UNO) | frontend | E068 |
| E070 Four Colors (UNO) — Unidade 6: Entrada e sala | Fase 4 | Four Colors (UNO) | backend, frontend | E069 |
| E071 Four Colors (UNO) — Unidade 7: Prova | Fase 4 | Four Colors (UNO) | frontend | E070 |
| E072 Teste de festa | Fase 4 | plataforma | frontend | — |
| E073 Fechar o piloto | Fase 4 | plataforma | frontend | — |
| E074 Biblioteca e navegação | Fase 5 | plataforma | frontend | — |
| E075 Home com destaques | Fase 5 | plataforma | frontend | — |
| E076 Jogar agora e Jogar com amigos | Fase 5 | plataforma | frontend | — |
| E077 Saguão em grupo | Fase 5 | plataforma | frontend | — |
| E078 Tutorial de 15 segundos | Fase 5 | plataforma | frontend | — |
| E079 Perfil e avatar | Fase 5 | plataforma | frontend | — |
| E080 Progresso | Fase 5 | plataforma | backend, frontend | — |
| E081 Copa e torneio | Fase 5 | plataforma | backend, frontend | — |
| E082 Ranking, missões e Diário | Fase 5 | plataforma | backend, frontend | — |
| E083 Teste de primeira vez | Fase 5 | plataforma | frontend | — |
| E084 Fast and Furious — Unidade 1: Base e direção | Fase 6 | Fast and Furious | frontend | — |
| E085 Fast and Furious — Unidade 2: Luz e clima | Fase 6 | Fast and Furious | frontend | E084 |
| E086 Fast and Furious — Unidade 3: Materiais e modelos | Fase 6 | Fast and Furious | frontend | E085 |
| E087 Fast and Furious — Unidade 4: Movimento, animação e câmera | Fase 6 | Fast and Furious | frontend | E086 |
| E088 Fast and Furious — Unidade 5: Efeitos e som | Fase 6 | Fast and Furious | frontend | E087 |
| E089 Fast and Furious — Unidade 6: Entrada e sala | Fase 6 | Fast and Furious | backend, frontend | E088 |
| E090 Fast and Furious — Unidade 7: Prova | Fase 6 | Fast and Furious | frontend | E089 |
| E091 Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | — |
| E092 Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E091 |
| E093 Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E092 |
| E094 Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E093 |
| E095 Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E094 |
| E096 Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala | Fase 6 | Fórmula 1 (Nord Grand Prix) | backend, frontend | E095 |
| E097 Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E096 |
| E098 Space Run — Unidade 1: Base e direção | Fase 6 | Space Run | frontend | — |
| E099 Space Run — Unidade 2: Luz e clima | Fase 6 | Space Run | frontend | E098 |
| E100 Space Run — Unidade 3: Materiais e modelos | Fase 6 | Space Run | frontend | E099 |
| E101 Space Run — Unidade 4: Movimento, animação e câmera | Fase 6 | Space Run | frontend | E100 |
| E102 Space Run — Unidade 5: Efeitos e som | Fase 6 | Space Run | frontend | E101 |
| E103 Space Run — Unidade 6: Entrada e sala | Fase 6 | Space Run | backend, frontend | E102 |
| E104 Space Run — Unidade 7: Prova | Fase 6 | Space Run | frontend | E103 |
| E105 Tank war — Unidade 1: Base e direção | Fase 6 | Tank war | frontend | — |
| E106 Tank war — Unidade 2: Luz e clima | Fase 6 | Tank war | frontend | E105 |
| E107 Tank war — Unidade 3: Materiais e modelos | Fase 6 | Tank war | frontend | E106 |
| E108 Tank war — Unidade 4: Movimento, animação e câmera | Fase 6 | Tank war | frontend | E107 |
| E109 Tank war — Unidade 5: Efeitos e som | Fase 6 | Tank war | frontend | E108 |
| E110 Tank war — Unidade 6: Entrada e sala | Fase 6 | Tank war | backend, frontend | E109 |
| E111 Tank war — Unidade 7: Prova | Fase 6 | Tank war | frontend | E110 |
| E112 1945 — Unidade 1: Base e direção | Fase 6 | 1945 | frontend | — |
| E113 1945 — Unidade 2: Luz e clima | Fase 6 | 1945 | frontend | E112 |
| E114 1945 — Unidade 3: Materiais e modelos | Fase 6 | 1945 | frontend | E113 |
| E115 1945 — Unidade 4: Movimento, animação e câmera | Fase 6 | 1945 | frontend | E114 |
| E116 1945 — Unidade 5: Efeitos e som | Fase 6 | 1945 | frontend | E115 |
| E117 1945 — Unidade 6: Entrada e sala | Fase 6 | 1945 | backend, frontend | E116 |
| E118 1945 — Unidade 7: Prova | Fase 6 | 1945 | frontend | E117 |
| E119 Fechar lote 1 | Fase 6 | plataforma | frontend | — |
| E120 Call of zombie (Last Horde) — Unidade 1: Base e direção | Fase 6 | Call of zombie (Last Horde) | frontend | — |
| E121 Call of zombie (Last Horde) — Unidade 2: Luz e clima | Fase 6 | Call of zombie (Last Horde) | frontend | E120 |
| E122 Call of zombie (Last Horde) — Unidade 3: Materiais e modelos | Fase 6 | Call of zombie (Last Horde) | frontend | E121 |
| E123 Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera | Fase 6 | Call of zombie (Last Horde) | frontend | E122 |
| E124 Call of zombie (Last Horde) — Unidade 5: Efeitos e som | Fase 6 | Call of zombie (Last Horde) | frontend | E123 |
| E125 Call of zombie (Last Horde) — Unidade 6: Entrada e sala | Fase 6 | Call of zombie (Last Horde) | backend, frontend | E124 |
| E126 Call of zombie (Last Horde) — Unidade 7: Prova | Fase 6 | Call of zombie (Last Horde) | frontend | E125 |
| E127 Krunker (Pixel Shot) — Unidade 1: Base e direção | Fase 6 | Krunker (Pixel Shot) | frontend | — |
| E128 Krunker (Pixel Shot) — Unidade 2: Luz e clima | Fase 6 | Krunker (Pixel Shot) | frontend | E127 |
| E129 Krunker (Pixel Shot) — Unidade 3: Materiais e modelos | Fase 6 | Krunker (Pixel Shot) | frontend | E128 |
| E130 Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera | Fase 6 | Krunker (Pixel Shot) | frontend | E129 |
| E131 Krunker (Pixel Shot) — Unidade 5: Efeitos e som | Fase 6 | Krunker (Pixel Shot) | frontend | E130 |
| E132 Krunker (Pixel Shot) — Unidade 6: Entrada e sala | Fase 6 | Krunker (Pixel Shot) | backend, frontend | E131 |
| E133 Krunker (Pixel Shot) — Unidade 7: Prova | Fase 6 | Krunker (Pixel Shot) | frontend | E132 |
| E134 Big Boss (Great Colossus) — Unidade 1: Base e direção | Fase 6 | Big Boss (Great Colossus) | frontend | — |
| E135 Big Boss (Great Colossus) — Unidade 2: Luz e clima | Fase 6 | Big Boss (Great Colossus) | frontend | E134 |
| E136 Big Boss (Great Colossus) — Unidade 3: Materiais e modelos | Fase 6 | Big Boss (Great Colossus) | frontend | E135 |
| E137 Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera | Fase 6 | Big Boss (Great Colossus) | frontend | E136 |
| E138 Big Boss (Great Colossus) — Unidade 5: Efeitos e som | Fase 6 | Big Boss (Great Colossus) | frontend | E137 |
| E139 Big Boss (Great Colossus) — Unidade 6: Entrada e sala | Fase 6 | Big Boss (Great Colossus) | backend, frontend | E138 |
| E140 Big Boss (Great Colossus) — Unidade 7: Prova | Fase 6 | Big Boss (Great Colossus) | frontend | E139 |
| E141 Fechar lote 2 | Fase 6 | plataforma | frontend | — |
| E142 Bombas (Bombardeio) — Unidade 1: Base e direção | Fase 6 | Bombas (Bombardeio) | frontend | — |
| E143 Bombas (Bombardeio) — Unidade 2: Luz e clima | Fase 6 | Bombas (Bombardeio) | frontend | E142 |
| E144 Bombas (Bombardeio) — Unidade 3: Materiais e modelos | Fase 6 | Bombas (Bombardeio) | frontend | E143 |
| E145 Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera | Fase 6 | Bombas (Bombardeio) | frontend | E144 |
| E146 Bombas (Bombardeio) — Unidade 5: Efeitos e som | Fase 6 | Bombas (Bombardeio) | frontend | E145 |
| E147 Bombas (Bombardeio) — Unidade 6: Entrada e sala | Fase 6 | Bombas (Bombardeio) | backend, frontend | E146 |
| E148 Bombas (Bombardeio) — Unidade 7: Prova | Fase 6 | Bombas (Bombardeio) | frontend | E147 |
| E149 Splef (Splef Paf) — Unidade 1: Base e direção | Fase 6 | Splef (Splef Paf) | frontend | — |
| E150 Splef (Splef Paf) — Unidade 2: Luz e clima | Fase 6 | Splef (Splef Paf) | frontend | E149 |
| E151 Splef (Splef Paf) — Unidade 3: Materiais e modelos | Fase 6 | Splef (Splef Paf) | frontend | E150 |
| E152 Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera | Fase 6 | Splef (Splef Paf) | frontend | E151 |
| E153 Splef (Splef Paf) — Unidade 5: Efeitos e som | Fase 6 | Splef (Splef Paf) | frontend | E152 |
| E154 Splef (Splef Paf) — Unidade 6: Entrada e sala | Fase 6 | Splef (Splef Paf) | backend, frontend | E153 |
| E155 Splef (Splef Paf) — Unidade 7: Prova | Fase 6 | Splef (Splef Paf) | frontend | E154 |
| E156 Usurper — Unidade 1: Base e direção | Fase 6 | Usurper | frontend | — |
| E157 Usurper — Unidade 2: Luz e clima | Fase 6 | Usurper | frontend | E156 |
| E158 Usurper — Unidade 3: Materiais e modelos | Fase 6 | Usurper | frontend | E157 |
| E159 Usurper — Unidade 4: Movimento, animação e câmera | Fase 6 | Usurper | frontend | E158 |
| E160 Usurper — Unidade 5: Efeitos e som | Fase 6 | Usurper | frontend | E159 |
| E161 Usurper — Unidade 6: Entrada e sala | Fase 6 | Usurper | backend, frontend | E160 |
| E162 Usurper — Unidade 7: Prova | Fase 6 | Usurper | frontend | E161 |
| E163 Hot Potato — Unidade 1: Base e direção | Fase 6 | Hot Potato | frontend | — |
| E164 Hot Potato — Unidade 2: Luz e clima | Fase 6 | Hot Potato | frontend | E163 |
| E165 Hot Potato — Unidade 3: Materiais e modelos | Fase 6 | Hot Potato | frontend | E164 |
| E166 Hot Potato — Unidade 4: Movimento, animação e câmera | Fase 6 | Hot Potato | frontend | E165 |
| E167 Hot Potato — Unidade 5: Efeitos e som | Fase 6 | Hot Potato | frontend | E166 |
| E168 Hot Potato — Unidade 6: Entrada e sala | Fase 6 | Hot Potato | backend, frontend | E167 |
| E169 Hot Potato — Unidade 7: Prova | Fase 6 | Hot Potato | frontend | E168 |
| E170 Parkour — Unidade 1: Base e direção | Fase 6 | Parkour | frontend | — |
| E171 Parkour — Unidade 2: Luz e clima | Fase 6 | Parkour | frontend | E170 |
| E172 Parkour — Unidade 3: Materiais e modelos | Fase 6 | Parkour | frontend | E171 |
| E173 Parkour — Unidade 4: Movimento, animação e câmera | Fase 6 | Parkour | frontend | E172 |
| E174 Parkour — Unidade 5: Efeitos e som | Fase 6 | Parkour | frontend | E173 |
| E175 Parkour — Unidade 6: Entrada e sala | Fase 6 | Parkour | backend, frontend | E174 |
| E176 Parkour — Unidade 7: Prova | Fase 6 | Parkour | frontend | E175 |
| E177 Fifa Street (Street Soccer) — Unidade 1: Base e direção | Fase 6 | Fifa Street (Street Soccer) | frontend | — |
| E178 Fifa Street (Street Soccer) — Unidade 2: Luz e clima | Fase 6 | Fifa Street (Street Soccer) | frontend | E177 |
| E179 Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos | Fase 6 | Fifa Street (Street Soccer) | frontend | E178 |
| E180 Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera | Fase 6 | Fifa Street (Street Soccer) | frontend | E179 |
| E181 Fifa Street (Street Soccer) — Unidade 5: Efeitos e som | Fase 6 | Fifa Street (Street Soccer) | frontend | E180 |
| E182 Fifa Street (Street Soccer) — Unidade 6: Entrada e sala | Fase 6 | Fifa Street (Street Soccer) | backend, frontend | E181 |
| E183 Fifa Street (Street Soccer) — Unidade 7: Prova | Fase 6 | Fifa Street (Street Soccer) | frontend | E182 |
| E184 Metal Slug (Stray Bullet) — Unidade 1: Base e direção | Fase 6 | Metal Slug (Stray Bullet) | frontend | — |
| E185 Metal Slug (Stray Bullet) — Unidade 2: Luz e clima | Fase 6 | Metal Slug (Stray Bullet) | frontend | E184 |
| E186 Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos | Fase 6 | Metal Slug (Stray Bullet) | frontend | E185 |
| E187 Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera | Fase 6 | Metal Slug (Stray Bullet) | frontend | E186 |
| E188 Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som | Fase 6 | Metal Slug (Stray Bullet) | frontend | E187 |
| E189 Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala | Fase 6 | Metal Slug (Stray Bullet) | backend, frontend | E188 |
| E190 Metal Slug (Stray Bullet) — Unidade 7: Prova | Fase 6 | Metal Slug (Stray Bullet) | frontend | E189 |
| E191 Fechar lote 3 | Fase 6 | plataforma | frontend | — |
| E192 Dungeon Knight — Unidade 1: Base e direção | Fase 6 | Dungeon Knight | frontend | — |
| E193 Dungeon Knight — Unidade 2: Luz e clima | Fase 6 | Dungeon Knight | frontend | E192 |
| E194 Dungeon Knight — Unidade 3: Materiais e modelos | Fase 6 | Dungeon Knight | frontend | E193 |
| E195 Dungeon Knight — Unidade 4: Movimento, animação e câmera | Fase 6 | Dungeon Knight | frontend | E194 |
| E196 Dungeon Knight — Unidade 5: Efeitos e som | Fase 6 | Dungeon Knight | frontend | E195 |
| E197 Dungeon Knight — Unidade 6: Entrada e sala | Fase 6 | Dungeon Knight | backend, frontend | E196 |
| E198 Dungeon Knight — Unidade 7: Prova | Fase 6 | Dungeon Knight | frontend | E197 |
| E199 Tower Defense — Unidade 1: Base e direção | Fase 6 | Tower Defense | frontend | — |
| E200 Tower Defense — Unidade 2: Luz e clima | Fase 6 | Tower Defense | frontend | E199 |
| E201 Tower Defense — Unidade 3: Materiais e modelos | Fase 6 | Tower Defense | frontend | E200 |
| E202 Tower Defense — Unidade 4: Movimento, animação e câmera | Fase 6 | Tower Defense | frontend | E201 |
| E203 Tower Defense — Unidade 5: Efeitos e som | Fase 6 | Tower Defense | frontend | E202 |
| E204 Tower Defense — Unidade 6: Entrada e sala | Fase 6 | Tower Defense | backend, frontend | E203 |
| E205 Tower Defense — Unidade 7: Prova | Fase 6 | Tower Defense | frontend | E204 |
| E206 Deep fishing — Unidade 1: Base e direção | Fase 6 | Deep fishing | frontend | — |
| E207 Deep fishing — Unidade 2: Luz e clima | Fase 6 | Deep fishing | frontend | E206 |
| E208 Deep fishing — Unidade 3: Materiais e modelos | Fase 6 | Deep fishing | frontend | E207 |
| E209 Deep fishing — Unidade 4: Movimento, animação e câmera | Fase 6 | Deep fishing | frontend | E208 |
| E210 Deep fishing — Unidade 5: Efeitos e som | Fase 6 | Deep fishing | frontend | E209 |
| E211 Deep fishing — Unidade 6: Entrada e sala | Fase 6 | Deep fishing | backend, frontend | E210 |
| E212 Deep fishing — Unidade 7: Prova | Fase 6 | Deep fishing | frontend | E211 |
| E213 Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | — |
| E214 Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E213 |
| E215 Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E214 |
| E216 Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E215 |
| E217 Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E216 |
| E218 Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala | Fase 6 | Dynamike Rush (Dinamite Rush) | backend, frontend | E217 |
| E219 Dynamike Rush (Dinamite Rush) — Unidade 7: Prova | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E218 |
| E220 Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | — |
| E221 Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E220 |
| E222 Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E221 |
| E223 Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E222 |
| E224 Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E223 |
| E225 Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala | Fase 6 | Overcooked (Chaotic Kitchen) | backend, frontend | E224 |
| E226 Overcooked (Chaotic Kitchen) — Unidade 7: Prova | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E225 |
| E227 Fechar lote 4 | Fase 6 | plataforma | frontend | — |
| E228 Truco — Unidade 1: Base e direção | Fase 6 | Truco | frontend | — |
| E229 Truco — Unidade 2: Luz e clima | Fase 6 | Truco | frontend | E228 |
| E230 Truco — Unidade 3: Materiais e modelos | Fase 6 | Truco | frontend | E229 |
| E231 Truco — Unidade 4: Movimento, animação e câmera | Fase 6 | Truco | frontend | E230 |
| E232 Truco — Unidade 5: Efeitos e som | Fase 6 | Truco | frontend | E231 |
| E233 Truco — Unidade 6: Entrada e sala | Fase 6 | Truco | backend, frontend | E232 |
| E234 Truco — Unidade 7: Prova | Fase 6 | Truco | frontend | E233 |
| E235 Dominó — Unidade 1: Base e direção | Fase 6 | Dominó | frontend | — |
| E236 Dominó — Unidade 2: Luz e clima | Fase 6 | Dominó | frontend | E235 |
| E237 Dominó — Unidade 3: Materiais e modelos | Fase 6 | Dominó | frontend | E236 |
| E238 Dominó — Unidade 4: Movimento, animação e câmera | Fase 6 | Dominó | frontend | E237 |
| E239 Dominó — Unidade 5: Efeitos e som | Fase 6 | Dominó | frontend | E238 |
| E240 Dominó — Unidade 6: Entrada e sala | Fase 6 | Dominó | backend, frontend | E239 |
| E241 Dominó — Unidade 7: Prova | Fase 6 | Dominó | frontend | E240 |
| E242 Banco imobiliário (New Business) — Unidade 1: Base e direção | Fase 6 | Banco imobiliário (New Business) | frontend | — |
| E243 Banco imobiliário (New Business) — Unidade 2: Luz e clima | Fase 6 | Banco imobiliário (New Business) | frontend | E242 |
| E244 Banco imobiliário (New Business) — Unidade 3: Materiais e modelos | Fase 6 | Banco imobiliário (New Business) | frontend | E243 |
| E245 Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera | Fase 6 | Banco imobiliário (New Business) | frontend | E244 |
| E246 Banco imobiliário (New Business) — Unidade 5: Efeitos e som | Fase 6 | Banco imobiliário (New Business) | frontend | E245 |
| E247 Banco imobiliário (New Business) — Unidade 6: Entrada e sala | Fase 6 | Banco imobiliário (New Business) | backend, frontend | E246 |
| E248 Banco imobiliário (New Business) — Unidade 7: Prova | Fase 6 | Banco imobiliário (New Business) | frontend | E247 |
| E249 Naval war — Unidade 1: Base e direção | Fase 6 | Naval war | frontend | — |
| E250 Naval war — Unidade 2: Luz e clima | Fase 6 | Naval war | frontend | E249 |
| E251 Naval war — Unidade 3: Materiais e modelos | Fase 6 | Naval war | frontend | E250 |
| E252 Naval war — Unidade 4: Movimento, animação e câmera | Fase 6 | Naval war | frontend | E251 |
| E253 Naval war — Unidade 5: Efeitos e som | Fase 6 | Naval war | frontend | E252 |
| E254 Naval war — Unidade 6: Entrada e sala | Fase 6 | Naval war | backend, frontend | E253 |
| E255 Naval war — Unidade 7: Prova | Fase 6 | Naval war | frontend | E254 |
| E256 Worms (Artilharia por turnos) — Unidade 1: Base e direção | Fase 6 | Worms (Artilharia por turnos) | frontend | — |
| E257 Worms (Artilharia por turnos) — Unidade 2: Luz e clima | Fase 6 | Worms (Artilharia por turnos) | frontend | E256 |
| E258 Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos | Fase 6 | Worms (Artilharia por turnos) | frontend | E257 |
| E259 Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera | Fase 6 | Worms (Artilharia por turnos) | frontend | E258 |
| E260 Worms (Artilharia por turnos) — Unidade 5: Efeitos e som | Fase 6 | Worms (Artilharia por turnos) | frontend | E259 |
| E261 Worms (Artilharia por turnos) — Unidade 6: Entrada e sala | Fase 6 | Worms (Artilharia por turnos) | backend, frontend | E260 |
| E262 Worms (Artilharia por turnos) — Unidade 7: Prova | Fase 6 | Worms (Artilharia por turnos) | frontend | E261 |
| E263 Tetris (Puzzle de encaixe) — Unidade 1: Base e direção | Fase 6 | Tetris (Puzzle de encaixe) | frontend | — |
| E264 Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E263 |
| E265 Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E264 |
| E266 Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E265 |
| E267 Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E266 |
| E268 Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala | Fase 6 | Tetris (Puzzle de encaixe) | backend, frontend | E267 |
| E269 Tetris (Puzzle de encaixe) — Unidade 7: Prova | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E268 |
| E270 Arkanoid (Quebra-blocos) — Unidade 1: Base e direção | Fase 6 | Arkanoid (Quebra-blocos) | frontend | — |
| E271 Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E270 |
| E272 Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E271 |
| E273 Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E272 |
| E274 Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E273 |
| E275 Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala | Fase 6 | Arkanoid (Quebra-blocos) | backend, frontend | E274 |
| E276 Arkanoid (Quebra-blocos) — Unidade 7: Prova | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E275 |
| E277 Guitar hero (Fire Pick) — Unidade 1: Base e direção | Fase 6 | Guitar hero (Fire Pick) | frontend | — |
| E278 Guitar hero (Fire Pick) — Unidade 2: Luz e clima | Fase 6 | Guitar hero (Fire Pick) | frontend | E277 |
| E279 Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos | Fase 6 | Guitar hero (Fire Pick) | frontend | E278 |
| E280 Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera | Fase 6 | Guitar hero (Fire Pick) | frontend | E279 |
| E281 Guitar hero (Fire Pick) — Unidade 5: Efeitos e som | Fase 6 | Guitar hero (Fire Pick) | frontend | E280 |
| E282 Guitar hero (Fire Pick) — Unidade 6: Entrada e sala | Fase 6 | Guitar hero (Fire Pick) | backend, frontend | E281 |
| E283 Guitar hero (Fire Pick) — Unidade 7: Prova | Fase 6 | Guitar hero (Fire Pick) | frontend | E282 |
| E284 Fechar lote 5 | Fase 6 | plataforma | frontend | — |
| E285 Duelo ao Meio-Dia — Unidade 1: Base e direção | Fase 6 | Duelo ao Meio-Dia | frontend | — |
| E286 Duelo ao Meio-Dia — Unidade 2: Luz e clima | Fase 6 | Duelo ao Meio-Dia | frontend | E285 |
| E287 Duelo ao Meio-Dia — Unidade 3: Materiais e modelos | Fase 6 | Duelo ao Meio-Dia | frontend | E286 |
| E288 Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera | Fase 6 | Duelo ao Meio-Dia | frontend | E287 |
| E289 Duelo ao Meio-Dia — Unidade 5: Efeitos e som | Fase 6 | Duelo ao Meio-Dia | frontend | E288 |
| E290 Duelo ao Meio-Dia — Unidade 6: Entrada e sala | Fase 6 | Duelo ao Meio-Dia | backend, frontend | E289 |
| E291 Duelo ao Meio-Dia — Unidade 7: Prova | Fase 6 | Duelo ao Meio-Dia | frontend | E290 |
| E292 Relíquias do Vórtice — Unidade 1: Base e direção | Fase 6 | Relíquias do Vórtice | frontend | — |
| E293 Relíquias do Vórtice — Unidade 2: Luz e clima | Fase 6 | Relíquias do Vórtice | frontend | E292 |
| E294 Relíquias do Vórtice — Unidade 3: Materiais e modelos | Fase 6 | Relíquias do Vórtice | frontend | E293 |
| E295 Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera | Fase 6 | Relíquias do Vórtice | frontend | E294 |
| E296 Relíquias do Vórtice — Unidade 5: Efeitos e som | Fase 6 | Relíquias do Vórtice | frontend | E295 |
| E297 Relíquias do Vórtice — Unidade 6: Entrada e sala | Fase 6 | Relíquias do Vórtice | backend, frontend | E296 |
| E298 Relíquias do Vórtice — Unidade 7: Prova | Fase 6 | Relíquias do Vórtice | frontend | E297 |
| E299 Fechar lote 6 | Fase 6 | plataforma | frontend | P8 |
| E300 Inventário e interface comum (emulação) | Fase 7 | plataforma | frontend | — |
| E301 SNES | Fase 7 | plataforma | frontend | — |
| E302 PS2 | Fase 7 | plataforma | frontend | — |
| E303 Ponte de inputs | Fase 7 | plataforma | frontend | — |
| E304 Coop e online na emulação | Fase 7 | plataforma | frontend | — |
| E305 Aceite de emulação | Fase 7 | plataforma | frontend | — |
| E306 Telemetria com consentimento | Fase 8 | plataforma | backend, frontend | — |
| E307 Peso e carga | Fase 8 | plataforma | frontend | — |
| E308 Teste de carga das salas | Fase 8 | plataforma | backend, frontend | — |
| E309 QA automatizado | Fase 8 | plataforma | frontend | — |
| E310 Playtest físico | Fase 8 | plataforma | frontend | — |
| E311 Validação visual e acessibilidade | Fase 8 | plataforma | frontend | — |
| E312 Revisão de marcas | Fase 8 | plataforma | infra | P11 |
| E313 Release seguro | Fase 8 | plataforma | frontend, infra | — |
| E314 Lançamento da demo | Fase 8 | plataforma | frontend | P10 |
| E315 Operação contínua | Fase 8 | plataforma | frontend | — |
| E316 Prova de necessidade e escolha (Godot) | Fase 9 | plataforma | Godot (novo), frontend | P9 |
| E317 Protótipo no PC Lugia (Godot) | Fase 9 | plataforma | Godot (novo), frontend | — |
| E318 Ponte com a sala (Godot) | Fase 9 | plataforma | Godot (novo), frontend | — |
| E319 Linha de produção de modelos (Godot) | Fase 9 | plataforma | Godot (novo), frontend | — |
| E320 Distribuição (Godot) | Fase 9 | plataforma | Godot (novo), frontend | P9 |

**Ordem e paralelismo:** as fases andam em ordem, mas a Fase 7 (emulação) pode correr como frente compartilhada a partir da Fase 2, e a Fase 9 só abre se a etapa 316 provar a necessidade. Dentro de cada jogo, as 7 unidades andam em sequência; no máximo duas frentes de jogos e uma compartilhada ao mesmo tempo. Divisão do trabalho: Bento nos jogos e no Wilddraw, Helena na plataforma e nas specs ([divisao-do-trabalho.md](../plano-unificado/divisao-do-trabalho.md)).

**Código que já está na develop (30/12/2026):** estas etapas têm código integrado e são marcadas como concluídas depois da aprovação do plano, com os PRs, quando o Nicolas confirmar no ar:

- E007 Inventário dos 33 jogos e emuladores: infra #443.
- E012 Renderizador comum: frontend #453 (no #481).
- E013 Qualidade em 4 níveis: frontend #454 (no #481).
- E014 Pós-processamento: frontend #455 (no #481).
- E015 Luz e céu: frontend #456 (no #481).
- E016 Materiais procedurais: frontend #475 (no #481).
- E017 Modelos: frontend #476 (no #481).
- E018 Terreno, estruturas e física: frontend #472 (no #481).
- E019 Personagens e animação: frontend #474 (no #481).
- E020 Partículas e efeitos: frontend #473 (no #481).
- E021 Som original: frontend #459 (no #481).
- E022 Rig de câmera: frontend #457 (no #481).
- E024 Medidor de desempenho: frontend #458 (no #481).
- E026 Kit empacotado: frontend #477 (no #481).
- E027 NordInput: frontend #478 (no #481).
- E028 Hub de dispositivos: frontend #460 (no #481).
- E029 Canal direto: frontend #462 (no #481).
- E030 Diagnóstico de latência: frontend #461 (no #481).
- E035 Preferências e acessibilidade: frontend #463 (no #481).
- E038 Contrato de sessão: infra #445 (contrato v1).
- E040 Entrar por link: frontend #464 (no #481).
- E044 Tempo real: frontend #465 (no #481).
- E047 Espectador: backend #274 e infra #447.
- E306 Telemetria com consentimento: frontend #467 (no #481).
- E307 Peso e carga: frontend #468 (no #481).
- E308 Teste de carga das salas: backend #275.
- E309 QA automatizado: frontend #470 (no #481).
- E313 Release seguro: frontend #471 (no #481).

## E001 — Congelar e publicar a base

**Congelar e publicar a base** — Copa de Natal (branch local/arqueiros-hub) em PRs por jogo corrigido, com qa/DECISOES-COPA-NATAL.md; worktrees conferidos contra o develop; mudanças de Natal do Kart no GitHub. Aceite: nada importante só no localhost; testes verdes; status real de #407, #427 e PRs do Bluetooth anotado

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada importante só no localhost; testes verdes; status real de #407, #427 e PRs do Bluetooth anotado.

## E002 — Skill de jogos no develop

**Skill de jogos no develop** — #379 mesclado; #381 conciliado com ele; pasta GameDev no lugar definitivo. Aceite: skill no develop; pasta movida (decisão do Nicolas sobre #381 e o local D)

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 👤 **Nicolas:** responder a P13 (local da skill e da pasta GameDev) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** skill no develop; pasta movida (decisão do Nicolas sobre #381 e o local D).

## E003 — RN-01 e orçamento de peso

**RN-01 e orçamento de peso** — Manter a regra ou revisão estreita (asset gerado pela equipe, com orçamento, licença, cache e fallback); sugestão de até 8 MB por jogo e 2 MB novos por etapa. Aceite: decisão registrada na policy (decisão do Nicolas)

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 👤 **Nicolas:** responder a P3 (RN-01 e orçamento de peso) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** decisão registrada na policy (decisão do Nicolas).

## E004 — Nomes SPEC-37

**Nomes SPEC-37** — Redline, Gridlock, Trench com subtítulo, troca do Arka-Nord; #407 levado ao develop sem trocar IDs. Aceite: nomes no catálogo (decisão do Nicolas)

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 👤 **Nicolas:** responder a P4 (nomes da SPEC-37) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nomes no catálogo (decisão do Nicolas).

## E005 — Origem e licença dos ativos

**Origem e licença dos ativos** — Registro de procedência de capa, textura, animação e áudio; remoção do que não tem origem. Aceite: nenhum ativo sem origem

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhum ativo sem origem.

## E006 — APK 1.1.0.2 do controle Bluetooth

**APK 1.1.0.2 do controle Bluetooth** — Segredos da keystore ou geração fora do GitHub; teste de delay no aparelho. Aceite: delay medido em ms; nenhum APK antigo com rótulo novo

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 👤 **Nicolas:** colocar os segredos da keystore nos secrets do repositório do frontend, ou gerar o APK fora do GitHub. Conferir: o job do APK assina sem erro. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** delay medido em ms; nenhum APK antigo com rótulo novo.

## E007 — Inventário dos 33 jogos e emuladores

**Inventário dos 33 jogos e emuladores** — Matriz de modos, vagas, bots, entradas, câmera, rede, 2D ou 3D real; ocultos marcados. Aceite: matriz no painel; nomes como Apex Run ligados ao ID certo

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** matriz no painel; nomes como Apex Run ligados ao ID certo.

## E008 — Aparelhos de referência

**Aparelhos de referência** — PC Lugia, POCO X7 Pro, Android fraco, tablet; iOS só se houver suporte. Aceite: lista fechada (Nicolas confirma o Android fraco)

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 👤 **Nicolas:** responder a P6 (Android fraco de referência) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lista fechada (Nicolas confirma o Android fraco).

## E009 — Linha de base

**Linha de base** — 5 capturas por jogo na mesma semente; benchmark de render, RAM, tamanho, rede, temperatura e tempo até jogar. Aceite: pasta 'antes' completa

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pasta 'antes' completa.

## E010 — Painel de aceite x/320

**Painel de aceite x/320** — Painel versionado com dono, dependência, evidência, teste, rollback e os três números por jogo. Aceite: 0/320 publicado

**Fase:** Fase 0 (Base limpa e medida).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** 0/320 publicado.

## E011 — Direção de arte por família

**Direção de arte por família** — Três camadas (portal, jogo, cenário e personagem); pranchas de luz por faixa. Aceite: comparação lado a lado com os prints escolhidos

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** comparação lado a lado com os prints escolhidos.

## E012 — Renderizador comum

**Renderizador comum** — Sombras suaves, ACES, sRGB, resolução adaptativa. Aceite: cena de teste usa uma função só

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cena de teste usa uma função só.

## E013 — Qualidade em 4 níveis

**Qualidade em 4 níveis** — Baixa, Média, Alta automáticas pelos 3 primeiros segundos; Ultra manual; salvo por aparelho. Aceite: celular desce sozinho; conteúdo nunca cortado antes de efeito

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** celular desce sozinho; conteúdo nunca cortado antes de efeito.

## E014 — Pós-processamento

**Pós-processamento** — Bloom, antisserrilhado, oclusão, vinheta, DOF leve, motion blur opcional, cor por preset. Aceite: 60 fps no POCO com pós ligado

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** 60 fps no POCO com pós ligado.

## E015 — Luz e céu

**Luz e céu** — 5 presets procedurais com céu por shader. Aceite: os 5 na cena de teste

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** os 5 na cena de teste.

## E016 — Materiais procedurais

**Materiais procedurais** — Madeira, couro, tecido, metal, pedra, vidro e água, via Material Maker. Aceite: cena sem superfície lisa padrão

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cena sem superfície lisa padrão.

## E017 — Modelos

**Modelos** — Carregador .glb (Draco ou Meshopt, KTX2, cache, limite) desligado até a etapa 3; geometria modular com LOD e instâncias. Aceite: peso medido; meshoptimizer onde houver malha

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** peso medido; meshoptimizer onde houver malha.

## E018 — Terreno, estruturas e física

**Terreno, estruturas e física** — FastNoiseLite com semente, colisão e navmesh; Jolt e Recast onde se justificam. Aceite: teste de colisão independe da aparência

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** teste de colisão independe da aparência.

## E019 — Personagens e animação

**Personagens e animação** — Rig articulado, antecipação, impacto, recuperação, contato de pés e mãos. Aceite: ciclo de andar, correr, atacar e morrer no piloto

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ciclo de andar, correr, atacar e morrer no piloto.

## E020 — Partículas e efeitos

**Partículas e efeitos** — Effekseer com fallback: poeira, faísca, fumaça, chuva, água, explosão, confete. Aceite: limite adaptativo por qualidade

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** limite adaptativo por qualidade.

## E021 — Som original

**Som original** — Biblioteca de sons próprios, mistura por estado, volume separado, sem música irritante. Aceite: nenhuma melodia de terceiros

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhuma melodia de terceiros.

## E022 — Rig de câmera

**Rig de câmera** — Tremor, zoom de chefão, FOV com velocidade, transição sem corte seco. Aceite: troca de cenário sem tela preta

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** troca de cenário sem tela preta.

## E023 — HUD e UI padrão

**HUD e UI padrão** — Fonte, botões para toque e controle, foco de gamepad, painel sem rolagem. Aceite: checklist de UI no piloto

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** checklist de UI no piloto.

## E024 — Medidor de desempenho

**Medidor de desempenho** — fps e chamadas de desenho num canto, em modo de teste. Aceite: números visíveis no PC e no celular

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** números visíveis no PC e no celular.

## E025 — Prints automáticos

**Prints automáticos** — Script das 5 capturas e comparação em CI. Aceite: regressão visual aparece no CI

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** regressão visual aparece no CI.

## E026 — Kit empacotado

**Kit empacotado** — Perfis, fallback, lazy loading, limpeza; uso documentado na skill. Aceite: cena de teste completa no PC e Baixa sozinha no celular

**Fase:** Fase 1 (Kit visual comum, NordRender).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cena de teste completa no PC e Baixa sozinha no celular.

## E027 — NordInput

**NordInput** — Uma abstração para teclado, gamepad, toque e celular: mover, A, B, pausa por vaga. Aceite: piloto jogável nos 4 meios sem código específico

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** piloto jogável nos 4 meios sem código específico.

## E028 — Hub de dispositivos

**Hub de dispositivos** — Identidade estável por sessão, remapeamento salvo, deadzone, curvas, vibração. Aceite: dois controles trocam de ordem sem trocar vagas

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** dois controles trocam de ordem sem trocar vagas.

## E029 — Canal direto

**Canal direto** — Comandos pelo WebRTC do Espelho, sem reenvio e com sequência; último estado coalescido; WebSocket de reserva. Aceite: atraso cai em jogo rápido

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** atraso cai em jogo rápido.

## E030 — Diagnóstico de latência

**Diagnóstico de latência** — Ida e volta por vaga, fps e perfil na pausa; aviso na sala acima de 50 ms. Aceite: atraso visível por controle

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** atraso visível por controle.

## E031 — Celular por QR

**Celular por QR** — Página leve sem instalar, layout do jogo sozinho, mão privada, eixos independentes e neutro ao soltar. Aceite: Truco com a mão só no celular da vaga

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Truco com a mão só no celular da vaga.

## E032 — App Android como controle Bluetooth

**App Android como controle Bluetooth** — v4 com delay corrigido (#427, infra #380; PRs #411 e #412 a conferir) como mais uma vaga. Aceite: delay medido no aparelho

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** delay medido no aparelho.

## E033 — Multitap local

**Multitap local** — Apertar A ou Start entra; até 8 vagas; cores e nomes automáticos; completar com bots opcional. Aceite: 4 controles e 2 celulares na mesma tela em até 10 s

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** 4 controles e 2 celulares na mesma tela em até 10 s.

## E034 — Telas

**Telas** — Compartilhada, privada e híbrida; split opcional de 2 a 4 na TV. Aceite: Four Colors, Arkanoid e Kart com 2 telas

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Four Colors, Arkanoid e Kart com 2 telas.

## E035 — Preferências e acessibilidade

**Preferências e acessibilidade** — Áudio separado, vibração, texto grande, daltonismo, menos flash e movimento, navegação sem mouse. Aceite: perfil salvo por conta e aparelho

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** perfil salvo por conta e aparelho.

## E036 — Salvar e retomar

**Salvar e retomar** — Esquema versionado, proteção contra corrupção, aviso offline. Aceite: pausar, sair, voltar e recarregar sem perder

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pausar, sair, voltar e recarregar sem perder.

## E037 — Fim de partida

**Fim de partida** — Vencedor, placar, revanche em 1 botão, mesma turma para a próxima. Aceite: igual nos pilotos

**Fase:** Fase 2 (Entrada e multitap local).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** igual nos pilotos.

## E038 — Contrato de sessão

**Contrato de sessão** — Protocolo versionado, vagas, autoridade, espectador; adaptadores por gênero. Aceite: nenhuma sala duplicada dentro de um jogo

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhuma sala duplicada dentro de um jogo.

## E039 — Salas que não somem

**Salas que não somem** — Estado da sala fora da memória do servidor. Aceite: sala sobrevive a reinício e nova versão

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 👤 **Nicolas:** responder a P7 (onde guardar o estado das salas) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** sala sobrevive a reinício e nova versão.

## E040 — Entrar por link

**Entrar por link** — Link para WhatsApp e QR; código de 4 letras de reserva; convidado só com apelido e avatar. Aceite: convidado em até 3 interações

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** convidado em até 3 interações.

## E041 — Lista de salas e amigos

**Lista de salas e amigos** — Salas ativas, ocupação, latência, filtros por modo e versão. Aceite: entrar direto da lista

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** entrar direto da lista.

## E042 — Ciclo de vida

**Ciclo de vida** — Reconectar na mesma vaga, host transferível, sala vazia encerra em 5 min. Aceite: nenhum estado preso depois de falha

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhum estado preso depois de falha.

## E043 — Turnos e informação privada

**Turnos e informação privada** — Servidor valida vez e ação; mensagem pública nunca leva mão nem frota. Aceite: pacote de terceiros sem carta secreta

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pacote de terceiros sem carta secreta.

## E044 — Tempo real

**Tempo real** — Input por tick, interpolação, predição e reconciliação; host casual não alimenta ranking. Aceite: Kart e Krunker fluidos com 100 ms

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Kart e Krunker fluidos com 100 ms.

## E045 — Conexão entre redes

**Conexão entre redes** — Servidor TURN, se o teste mostrar necessidade (decisão do Nicolas sobre custo). Aceite: partida entre duas redes que não abria

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 👤 **Nicolas:** responder a P5 (custo do servidor TURN) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida entre duas redes que não abria.

## E046 — Presença e bots

**Presença e bots** — Vaga reservada 60 s com bot; nome e progresso preservados. Aceite: derrubar o Wi-Fi não derruba a partida

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** derrubar o Wi-Fi não derruba a partida.

## E047 — Espectador

**Espectador** — Quem chega assiste e entra na rodada seguinte. Aceite: entrada sem dessincronia

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** entrada sem dessincronia.

## E048 — Segurança e economia

**Segurança e economia** — Limite de taxa, denúncia, sessão única, economia do Wilddraw no servidor. Aceite: saldo do cliente nunca aceito

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** saldo do cliente nunca aceito.

## E049 — Piloto de rede

**Piloto de rede** — Four Colors, Bombardeio, Kart e Wilddraw com atraso de 50, 100 e 200 ms, perda de 1% e 5%; 8 celulares na mesma sala; Truco entre duas casas. Aceite: abaixo de 50 ms na sala; Truco sem cair

**Fase:** Fase 3 (Multiplayer online).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** abaixo de 50 ms na sala; Truco sem cair.

## E050 — Prova comparativa curta

**Prova comparativa curta** — Uma cena do Wilddraw e uma pista do Kart com o kit; alternativa ao Three.js só se necessário; mesma semente no aparelho fraco. Aceite: relatório com captura, tempo de quadro, latência e memória; jogo segue jogável

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** relatório com captura, tempo de quadro, latência e memória; jogo segue jogável.

## E051 — Nord Kart Deluxe — Unidade 1: Base e direção

**Nord Kart Deluxe — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: trabalho de Natal da Helena; corrigir bots que não terminam o Grande Prêmio.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: trabalho de Natal da Helena; corrigir bots que não terminam o Grande Prêmio.

## E052 — Nord Kart Deluxe — Unidade 2: Luz e clima

**Nord Kart Deluxe — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E053 — Nord Kart Deluxe — Unidade 3: Materiais e modelos

**Nord Kart Deluxe — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E054 — Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera

**Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E055 — Nord Kart Deluxe — Unidade 5: Efeitos e som

**Nord Kart Deluxe — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E056 — Nord Kart Deluxe — Unidade 6: Entrada e sala

**Nord Kart Deluxe — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

## E057 — Nord Kart Deluxe — Unidade 7: Prova

**Nord Kart Deluxe — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

## E058 — Wilddraw (Arqueiros) — Unidade 1: Base e direção

**Wilddraw (Arqueiros) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: questionário, 20 biomas, 220 mobs, 660 animações, 100 poderes; nada de recomeçar.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: questionário, 20 biomas, 220 mobs, 660 animações, 100 poderes; nada de recomeçar.

## E059 — Wilddraw (Arqueiros) — Unidade 2: Luz e clima

**Wilddraw (Arqueiros) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E060 — Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos

**Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E061 — Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera

**Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E062 — Wilddraw (Arqueiros) — Unidade 5: Efeitos e som

**Wilddraw (Arqueiros) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E063 — Wilddraw (Arqueiros) — Unidade 6: Entrada e sala

**Wilddraw (Arqueiros) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

## E064 — Wilddraw (Arqueiros) — Unidade 7: Prova

**Wilddraw (Arqueiros) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

## E065 — Four Colors (UNO) — Unidade 1: Base e direção

**Four Colors (UNO) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: regra Espelhinho, distribuição uma por uma, modos clássico, caótico e rápido.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: regra Espelhinho, distribuição uma por uma, modos clássico, caótico e rápido.

## E066 — Four Colors (UNO) — Unidade 2: Luz e clima

**Four Colors (UNO) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E067 — Four Colors (UNO) — Unidade 3: Materiais e modelos

**Four Colors (UNO) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E068 — Four Colors (UNO) — Unidade 4: Movimento, animação e câmera

**Four Colors (UNO) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E069 — Four Colors (UNO) — Unidade 5: Efeitos e som

**Four Colors (UNO) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E070 — Four Colors (UNO) — Unidade 6: Entrada e sala

**Four Colors (UNO) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

## E071 — Four Colors (UNO) — Unidade 7: Prova

**Four Colors (UNO) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

## E072 — Teste de festa

**Teste de festa** — 4 controles e 2 celulares no Wilddraw e no Four Colors, cronometrando a entrada. Aceite: cada pessoa jogando em até 10 s

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cada pessoa jogando em até 10 s.

## E073 — Fechar o piloto

**Fechar o piloto** — Relatório com antes e depois, velocidade medida por unidade, primeira estimativa de prazo. Aceite: visual aprovado e lotes liberados (decisão do Nicolas)

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** visual aprovado e lotes liberados (decisão do Nicolas).

## E074 — Biblioteca e navegação

**Biblioteca e navegação** — Filtros por gênero, jogadores, online ou offline; favoritos, recentes e continuar; sem overflow. Aceite: achar e abrir um jogo sem instrução no PC, celular e tablet

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** achar e abrir um jogo sem instrução no PC, celular e tablet.

## E075 — Home com destaques

**Home com destaques** — Carrossel com vídeo curto de cada jogo, gerado das capturas. Aceite: Jogar agora em 1 toque da home

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Jogar agora em 1 toque da home.

## E076 — Jogar agora e Jogar com amigos

**Jogar agora e Jogar com amigos** — Um botão cria a sala com QR e link; opções avançadas opcionais. Aceite: dono em 2 cliques; convidado em até 3 interações; até 10 s

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** dono em 2 cliques; convidado em até 3 interações; até 10 s.

## E077 — Saguão em grupo

**Saguão em grupo** — Votação do próximo jogo, times automáticos, Pronto e contagem. Aceite: turma troca de jogo sem voltar ao menu

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** turma troca de jogo sem voltar ao menu.

## E078 — Tutorial de 15 segundos

**Tutorial de 15 segundos** — Demonstração curta dos comandos, repetida no controle. Aceite: presente nos pilotos

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** presente nos pilotos.

## E079 — Perfil e avatar

**Perfil e avatar** — Nome, cor, avatar cartoon no padrão do Wilddraw, vitórias por jogo. Aceite: avatar igual em todos os jogos

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** avatar igual em todos os jogos.

## E080 — Progresso

**Progresso** — XP de todos os jogos e conquistas, guardados entre sessões. Aceite: progresso volta depois de fechar o app

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** progresso volta depois de fechar o app.

## E081 — Copa e torneio

**Copa e torneio** — Chaveamento automático, placar geral da noite, histórico da Copa guardado. Aceite: noite de jogos sem planilha

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** noite de jogos sem planilha.

## E082 — Ranking, missões e Diário

**Ranking, missões e Diário** — 1 tentativa por dia, antifraude básico, só resultado validado conta. Aceite: ranking no backend; treino não pontua

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ranking no backend; treino não pontua.

## E083 — Teste de primeira vez

**Teste de primeira vez** — 4 pessoas que nunca usaram o NordGames entram numa partida. Aceite: cada uma em até 10 s, num teste com o Nicolas

**Fase:** Fase 5 (Experiência da plataforma).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** cada uma em até 10 s, num teste com o Nicolas.

## E084 — Fast and Furious — Unidade 1: Base e direção

**Fast and Furious — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Fuga, Entrega, Derby e Corrida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Fuga, Entrega, Derby e Corrida.

## E085 — Fast and Furious — Unidade 2: Luz e clima

**Fast and Furious — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E086 — Fast and Furious — Unidade 3: Materiais e modelos

**Fast and Furious — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E087 — Fast and Furious — Unidade 4: Movimento, animação e câmera

**Fast and Furious — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E088 — Fast and Furious — Unidade 5: Efeitos e som

**Fast and Furious — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E089 — Fast and Furious — Unidade 6: Entrada e sala

**Fast and Furious — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

## E090 — Fast and Furious — Unidade 7: Prova

**Fast and Furious — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

## E091 — Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção

**Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Micro-Pistas, checkpoints, turbo, séries.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Micro-Pistas, checkpoints, turbo, séries.

## E092 — Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima

**Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E093 — Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos

**Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E094 — Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera

**Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E095 — Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som

**Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E096 — Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala

**Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

## E097 — Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova

**Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

## E098 — Space Run — Unidade 1: Base e direção

**Space Run — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Corrida, Asteroides, Coleta, inércia e gravidade.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Corrida, Asteroides, Coleta, inércia e gravidade.

## E099 — Space Run — Unidade 2: Luz e clima

**Space Run — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E100 — Space Run — Unidade 3: Materiais e modelos

**Space Run — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E101 — Space Run — Unidade 4: Movimento, animação e câmera

**Space Run — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E102 — Space Run — Unidade 5: Efeitos e som

**Space Run — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E103 — Space Run — Unidade 6: Entrada e sala

**Space Run — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

## E104 — Space Run — Unidade 7: Prova

**Space Run — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

## E105 — Tank war — Unidade 1: Base e direção

**Tank war — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: ricochete, muros destrutíveis, minas, Times.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: ricochete, muros destrutíveis, minas, Times.

## E106 — Tank war — Unidade 2: Luz e clima

**Tank war — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E107 — Tank war — Unidade 3: Materiais e modelos

**Tank war — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E108 — Tank war — Unidade 4: Movimento, animação e câmera

**Tank war — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E109 — Tank war — Unidade 5: Efeitos e som

**Tank war — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E110 — Tank war — Unidade 6: Entrada e sala

**Tank war — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ricochetes auditados com 8 jogadores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ricochetes auditados com 8 jogadores.

## E111 — Tank war — Unidade 7: Prova

**Tank war — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ricochetes auditados com 8 jogadores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: ricochetes auditados com 8 jogadores.

## E112 — 1945 — Unidade 1: Base e direção

**1945 — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: três naves, setores, Copa, multiplicadores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: três naves, setores, Copa, multiplicadores.

## E113 — 1945 — Unidade 2: Luz e clima

**1945 — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E114 — 1945 — Unidade 3: Materiais e modelos

**1945 — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E115 — 1945 — Unidade 4: Movimento, animação e câmera

**1945 — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E116 — 1945 — Unidade 5: Efeitos e som

**1945 — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E117 — 1945 — Unidade 6: Entrada e sala

**1945 — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

## E118 — 1945 — Unidade 7: Prova

**1945 — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

## E119 — Fechar lote 1

**Fechar lote 1** — Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E120 — Call of zombie (Last Horde) — Unidade 1: Base e direção

**Call of zombie (Last Horde) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: FPS local, três cenários, ondas, barricadas, colosso.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: FPS local, três cenários, ondas, barricadas, colosso.

## E121 — Call of zombie (Last Horde) — Unidade 2: Luz e clima

**Call of zombie (Last Horde) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E122 — Call of zombie (Last Horde) — Unidade 3: Materiais e modelos

**Call of zombie (Last Horde) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E123 — Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera

**Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E124 — Call of zombie (Last Horde) — Unidade 5: Efeitos e som

**Call of zombie (Last Horde) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E125 — Call of zombie (Last Horde) — Unidade 6: Entrada e sala

**Call of zombie (Last Horde) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

## E126 — Call of zombie (Last Horde) — Unidade 7: Prova

**Call of zombie (Last Horde) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

## E127 — Krunker (Pixel Shot) — Unidade 1: Base e direção

**Krunker (Pixel Shot) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: mata-mata, captura, colina, velocidade arcade.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: mata-mata, captura, colina, velocidade arcade.

## E128 — Krunker (Pixel Shot) — Unidade 2: Luz e clima

**Krunker (Pixel Shot) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E129 — Krunker (Pixel Shot) — Unidade 3: Materiais e modelos

**Krunker (Pixel Shot) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E130 — Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera

**Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E131 — Krunker (Pixel Shot) — Unidade 5: Efeitos e som

**Krunker (Pixel Shot) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E132 — Krunker (Pixel Shot) — Unidade 6: Entrada e sala

**Krunker (Pixel Shot) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: competitivo só com comando validado no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: competitivo só com comando validado no servidor.

## E133 — Krunker (Pixel Shot) — Unidade 7: Prova

**Krunker (Pixel Shot) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: competitivo só com comando validado no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: competitivo só com comando validado no servidor.

## E134 — Big Boss (Great Colossus) — Unidade 1: Base e direção

**Big Boss (Great Colossus) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, competitivo, Boss Rush.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, competitivo, Boss Rush.

## E135 — Big Boss (Great Colossus) — Unidade 2: Luz e clima

**Big Boss (Great Colossus) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E136 — Big Boss (Great Colossus) — Unidade 3: Materiais e modelos

**Big Boss (Great Colossus) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E137 — Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera

**Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E138 — Big Boss (Great Colossus) — Unidade 5: Efeitos e som

**Big Boss (Great Colossus) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E139 — Big Boss (Great Colossus) — Unidade 6: Entrada e sala

**Big Boss (Great Colossus) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

## E140 — Big Boss (Great Colossus) — Unidade 7: Prova

**Big Boss (Great Colossus) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

## E141 — Fechar lote 2

**Fechar lote 2** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E142 — Bombas (Bombardeio) — Unidade 1: Base e direção

**Bombas (Bombardeio) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: cruz da explosão, reação em cadeia, 9 fases e 3 chefes.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: cruz da explosão, reação em cadeia, 9 fases e 3 chefes.

## E143 — Bombas (Bombardeio) — Unidade 2: Luz e clima

**Bombas (Bombardeio) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E144 — Bombas (Bombardeio) — Unidade 3: Materiais e modelos

**Bombas (Bombardeio) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E145 — Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera

**Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E146 — Bombas (Bombardeio) — Unidade 5: Efeitos e som

**Bombas (Bombardeio) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E147 — Bombas (Bombardeio) — Unidade 6: Entrada e sala

**Bombas (Bombardeio) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

## E148 — Bombas (Bombardeio) — Unidade 7: Prova

**Bombas (Bombardeio) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

## E149 — Splef (Splef Paf) — Unidade 1: Base e direção

**Splef (Splef Paf) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: queda, Sumô, três camadas, dash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: queda, Sumô, três camadas, dash.

## E150 — Splef (Splef Paf) — Unidade 2: Luz e clima

**Splef (Splef Paf) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E151 — Splef (Splef Paf) — Unidade 3: Materiais e modelos

**Splef (Splef Paf) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E152 — Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera

**Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E153 — Splef (Splef Paf) — Unidade 5: Efeitos e som

**Splef (Splef Paf) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E154 — Splef (Splef Paf) — Unidade 6: Entrada e sala

**Splef (Splef Paf) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: câmera compartilhada não esconde ninguém.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: câmera compartilhada não esconde ninguém.

## E155 — Splef (Splef Paf) — Unidade 7: Prova

**Splef (Splef Paf) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: câmera compartilhada não esconde ninguém.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: câmera compartilhada não esconde ninguém.

## E156 — Usurper — Unidade 1: Base e direção

**Usurper — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coroa, Pega-Pega, transferência.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coroa, Pega-Pega, transferência.

## E157 — Usurper — Unidade 2: Luz e clima

**Usurper — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torre vertical com céu, coroa com brilho.

## E158 — Usurper — Unidade 3: Materiais e modelos

**Usurper — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torre vertical com céu, coroa com brilho.

## E159 — Usurper — Unidade 4: Movimento, animação e câmera

**Usurper — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torre vertical com céu, coroa com brilho.

## E160 — Usurper — Unidade 5: Efeitos e som

**Usurper — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: torre vertical com céu, coroa com brilho.

## E161 — Usurper — Unidade 6: Entrada e sala

**Usurper — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: tempo de posse correto com 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: tempo de posse correto com 8.

## E162 — Usurper — Unidade 7: Prova

**Usurper — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: tempo de posse correto com 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: tempo de posse correto com 8.

## E163 — Hot Potato — Unidade 1: Base e direção

**Hot Potato — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pavio aleatório, imunidade de repasse, dash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pavio aleatório, imunidade de repasse, dash.

## E164 — Hot Potato — Unidade 2: Luz e clima

**Hot Potato — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E165 — Hot Potato — Unidade 3: Materiais e modelos

**Hot Potato — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E166 — Hot Potato — Unidade 4: Movimento, animação e câmera

**Hot Potato — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E167 — Hot Potato — Unidade 5: Efeitos e som

**Hot Potato — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E168 — Hot Potato — Unidade 6: Entrada e sala

**Hot Potato — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: um repasse por evento; timer no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: um repasse por evento; timer no servidor.

## E169 — Hot Potato — Unidade 7: Prova

**Hot Potato — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: um repasse por evento; timer no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: um repasse por evento; timer no servidor.

## E170 — Parkour — Unidade 1: Base e direção

**Parkour — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: buffer de salto, tolerância de borda, checkpoints.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: buffer de salto, tolerância de borda, checkpoints.

## E171 — Parkour — Unidade 2: Luz e clima

**Parkour — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E172 — Parkour — Unidade 3: Materiais e modelos

**Parkour — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E173 — Parkour — Unidade 4: Movimento, animação e câmera

**Parkour — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E174 — Parkour — Unidade 5: Efeitos e som

**Parkour — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E175 — Parkour — Unidade 6: Entrada e sala

**Parkour — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma geometria visível sem colisão.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma geometria visível sem colisão.

## E176 — Parkour — Unidade 7: Prova

**Parkour — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: nenhuma geometria visível sem colisão.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: nenhuma geometria visível sem colisão.

## E177 — Fifa Street (Street Soccer) — Unidade 1: Base e direção

**Fifa Street (Street Soccer) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: partida, Copa, Time Coop, gol de ouro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: partida, Copa, Time Coop, gol de ouro.

## E178 — Fifa Street (Street Soccer) — Unidade 2: Luz e clima

**Fifa Street (Street Soccer) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E179 — Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos

**Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E180 — Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera

**Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E181 — Fifa Street (Street Soccer) — Unidade 5: Efeitos e som

**Fifa Street (Street Soccer) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E182 — Fifa Street (Street Soccer) — Unidade 6: Entrada e sala

**Fifa Street (Street Soccer) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: gol conta uma vez só; times de 2 a 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: gol conta uma vez só; times de 2 a 8.

## E183 — Fifa Street (Street Soccer) — Unidade 7: Prova

**Fifa Street (Street Soccer) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: gol conta uma vez só; times de 2 a 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: gol conta uma vez só; times de 2 a 8.

## E184 — Metal Slug (Stray Bullet) — Unidade 1: Base e direção

**Metal Slug (Stray Bullet) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: luta 2.5D, combos, ring-out, formas supremas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: luta 2.5D, combos, ring-out, formas supremas.

## E185 — Metal Slug (Stray Bullet) — Unidade 2: Luz e clima

**Metal Slug (Stray Bullet) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E186 — Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos

**Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E187 — Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera

**Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E188 — Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som

**Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E189 — Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala

**Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: Copa completa; input removido após queda.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: Copa completa; input removido após queda.

## E190 — Metal Slug (Stray Bullet) — Unidade 7: Prova

**Metal Slug (Stray Bullet) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: Copa completa; input removido após queda.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: Copa completa; input removido após queda.

## E191 — Fechar lote 3

**Fechar lote 3** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E192 — Dungeon Knight — Unidade 1: Base e direção

**Dungeon Knight — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: salas aleatórias, chaves, tesouros, chefes.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: salas aleatórias, chaves, tesouros, chefes.

## E193 — Dungeon Knight — Unidade 2: Luz e clima

**Dungeon Knight — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E194 — Dungeon Knight — Unidade 3: Materiais e modelos

**Dungeon Knight — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E195 — Dungeon Knight — Unidade 4: Movimento, animação e câmera

**Dungeon Knight — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E196 — Dungeon Knight — Unidade 5: Efeitos e som

**Dungeon Knight — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E197 — Dungeon Knight — Unidade 6: Entrada e sala

**Dungeon Knight — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no desafio diário.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no desafio diário.

## E198 — Dungeon Knight — Unidade 7: Prova

**Dungeon Knight — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: mesma semente no desafio diário.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: mesma semente no desafio diário.

## E199 — Tower Defense — Unidade 1: Base e direção

**Tower Defense — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, infinito, recurso compartilhado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, infinito, recurso compartilhado.

## E200 — Tower Defense — Unidade 2: Luz e clima

**Tower Defense — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E201 — Tower Defense — Unidade 3: Materiais e modelos

**Tower Defense — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E202 — Tower Defense — Unidade 4: Movimento, animação e câmera

**Tower Defense — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E203 — Tower Defense — Unidade 5: Efeitos e som

**Tower Defense — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E204 — Tower Defense — Unidade 6: Entrada e sala

**Tower Defense — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

## E205 — Tower Defense — Unidade 7: Prova

**Tower Defense — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

## E206 — Deep fishing — Unidade 1: Base e direção

**Deep fishing — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pescaria, Mergulho, tensão da linha, oxigênio.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pescaria, Mergulho, tensão da linha, oxigênio.

## E207 — Deep fishing — Unidade 2: Luz e clima

**Deep fishing — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: água por shader, raios de luz submersos.

## E208 — Deep fishing — Unidade 3: Materiais e modelos

**Deep fishing — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: água por shader, raios de luz submersos.

## E209 — Deep fishing — Unidade 4: Movimento, animação e câmera

**Deep fishing — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: água por shader, raios de luz submersos.

## E210 — Deep fishing — Unidade 5: Efeitos e som

**Deep fishing — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: água por shader, raios de luz submersos.

## E211 — Deep fishing — Unidade 6: Entrada e sala

**Deep fishing — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: linha e peixe não se desligam do motor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: linha e peixe não se desligam do motor.

## E212 — Deep fishing — Unidade 7: Prova

**Deep fishing — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: linha e peixe não se desligam do motor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: linha e peixe não se desligam do motor.

## E213 — Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção

**Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: corrida, sobrevivência, grade de mineração.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: corrida, sobrevivência, grade de mineração.

## E214 — Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima

**Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E215 — Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos

**Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E216 — Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera

**Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E217 — Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som

**Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E218 — Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala

**Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: pontuação sem item duplicado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: pontuação sem item duplicado.

## E219 — Dynamike Rush (Dinamite Rush) — Unidade 7: Prova

**Dynamike Rush (Dinamite Rush) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: pontuação sem item duplicado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: pontuação sem item duplicado.

## E220 — Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção

**Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, duelo, receitas e tempo.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, duelo, receitas e tempo.

## E221 — Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima

**Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E222 — Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos

**Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E223 — Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera

**Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E224 — Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som

**Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E225 — Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala

**Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: dois jogadores não pegam o mesmo item.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: dois jogadores não pegam o mesmo item.

## E226 — Overcooked (Chaotic Kitchen) — Unidade 7: Prova

**Overcooked (Chaotic Kitchen) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: dois jogadores não pegam o mesmo item.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: dois jogadores não pegam o mesmo item.

## E227 — Fechar lote 4

**Fechar lote 4** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E228 — Truco — Unidade 1: Base e direção

**Truco — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Paulista, Mineiro, Rápido; apostas sem dinheiro real.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Paulista, Mineiro, Rápido; apostas sem dinheiro real.

## E229 — Truco — Unidade 2: Luz e clima

**Truco — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de bar, cartas com textura de papel.

## E230 — Truco — Unidade 3: Materiais e modelos

**Truco — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de bar, cartas com textura de papel.

## E231 — Truco — Unidade 4: Movimento, animação e câmera

**Truco — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de bar, cartas com textura de papel.

## E232 — Truco — Unidade 5: Efeitos e som

**Truco — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de bar, cartas com textura de papel.

## E233 — Truco — Unidade 6: Entrada e sala

**Truco — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: TV sem mão privada; servidor valida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: TV sem mão privada; servidor valida.

## E234 — Truco — Unidade 7: Prova

**Truco — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: TV sem mão privada; servidor valida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: TV sem mão privada; servidor valida.

## E235 — Dominó — Unidade 1: Base e direção

**Dominó — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: toque na peça e na ponta, duplas, corrida até 50.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: toque na peça e na ponta, duplas, corrida até 50.

## E236 — Dominó — Unidade 2: Luz e clima

**Dominó — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: peças de osso ou resina, sombras de contato.

## E237 — Dominó — Unidade 3: Materiais e modelos

**Dominó — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: peças de osso ou resina, sombras de contato.

## E238 — Dominó — Unidade 4: Movimento, animação e câmera

**Dominó — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: peças de osso ou resina, sombras de contato.

## E239 — Dominó — Unidade 5: Efeitos e som

**Dominó — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: peças de osso ou resina, sombras de contato.

## E240 — Dominó — Unidade 6: Entrada e sala

**Dominó — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma peça duplicada.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma peça duplicada.

## E241 — Dominó — Unidade 7: Prova

**Dominó — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: nenhuma peça duplicada.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: nenhuma peça duplicada.

## E242 — Banco imobiliário (New Business) — Unidade 1: Base e direção

**Banco imobiliário (New Business) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: 40 casas, compra, aluguel, aliança.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: 40 casas, compra, aluguel, aliança.

## E243 — Banco imobiliário (New Business) — Unidade 2: Luz e clima

**Banco imobiliário (New Business) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tabuleiro com miniaturas de prédios.

## E244 — Banco imobiliário (New Business) — Unidade 3: Materiais e modelos

**Banco imobiliário (New Business) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tabuleiro com miniaturas de prédios.

## E245 — Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera

**Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tabuleiro com miniaturas de prédios.

## E246 — Banco imobiliário (New Business) — Unidade 5: Efeitos e som

**Banco imobiliário (New Business) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: tabuleiro com miniaturas de prédios.

## E247 — Banco imobiliário (New Business) — Unidade 6: Entrada e sala

**Banco imobiliário (New Business) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: saldo e compra no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: saldo e compra no servidor.

## E248 — Banco imobiliário (New Business) — Unidade 7: Prova

**Banco imobiliário (New Business) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: saldo e compra no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: saldo e compra no servidor.

## E249 — Naval war — Unidade 1: Base e direção

**Naval war — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Clássico, Salva, Especiais, frota escondida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Clássico, Salva, Especiais, frota escondida.

## E250 — Naval war — Unidade 2: Luz e clima

**Naval war — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mar por shader, navios modelados, respingos.

## E251 — Naval war — Unidade 3: Materiais e modelos

**Naval war — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mar por shader, navios modelados, respingos.

## E252 — Naval war — Unidade 4: Movimento, animação e câmera

**Naval war — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mar por shader, navios modelados, respingos.

## E253 — Naval war — Unidade 5: Efeitos e som

**Naval war — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mar por shader, navios modelados, respingos.

## E254 — Naval war — Unidade 6: Entrada e sala

**Naval war — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada um recebe só o próprio tabuleiro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada um recebe só o próprio tabuleiro.

## E255 — Naval war — Unidade 7: Prova

**Naval war — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: cada um recebe só o próprio tabuleiro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: cada um recebe só o próprio tabuleiro.

## E256 — Worms (Artilharia por turnos) — Unidade 1: Base e direção

**Worms (Artilharia por turnos) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: duelo, vento, turnos, terreno.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: duelo, vento, turnos, terreno.

## E257 — Worms (Artilharia por turnos) — Unidade 2: Luz e clima

**Worms (Artilharia por turnos) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: terreno destrutível em camadas, vento visível.

## E258 — Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos

**Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: terreno destrutível em camadas, vento visível.

## E259 — Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera

**Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: terreno destrutível em camadas, vento visível.

## E260 — Worms (Artilharia por turnos) — Unidade 5: Efeitos e som

**Worms (Artilharia por turnos) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: terreno destrutível em camadas, vento visível.

## E261 — Worms (Artilharia por turnos) — Unidade 6: Entrada e sala

**Worms (Artilharia por turnos) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: terreno e vento iguais em todos os espelhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: terreno e vento iguais em todos os espelhos.

## E262 — Worms (Artilharia por turnos) — Unidade 7: Prova

**Worms (Artilharia por turnos) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: terreno e vento iguais em todos os espelhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: terreno e vento iguais em todos os espelhos.

## E263 — Tetris (Puzzle de encaixe) — Unidade 1: Base e direção

**Tetris (Puzzle de encaixe) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Sprint, Maratona, Versus.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Sprint, Maratona, Versus.

## E264 — Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima

**Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E265 — Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos

**Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E266 — Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera

**Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E267 — Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som

**Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E268 — Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala

**Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no competitivo.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no competitivo.

## E269 — Tetris (Puzzle de encaixe) — Unidade 7: Prova

**Tetris (Puzzle de encaixe) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: mesma semente no competitivo.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: mesma semente no competitivo.

## E270 — Arkanoid (Quebra-blocos) — Unidade 1: Base e direção

**Arkanoid (Quebra-blocos) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Trajetória, Duelo, Muralha, Copa.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Trajetória, Duelo, Muralha, Copa.

## E271 — Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima

**Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E272 — Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos

**Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E273 — Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera

**Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E274 — Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som

**Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E275 — Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala

**Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada telefone com seu campo, sem split obrigatório.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada telefone com seu campo, sem split obrigatório.

## E276 — Arkanoid (Quebra-blocos) — Unidade 7: Prova

**Arkanoid (Quebra-blocos) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: cada telefone com seu campo, sem split obrigatório.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: cada telefone com seu campo, sem split obrigatório.

## E277 — Guitar hero (Fire Pick) — Unidade 1: Base e direção

**Guitar hero (Fire Pick) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Solo, Duelo, Banda; composições próprias.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Solo, Duelo, Banda; composições próprias.

## E278 — Guitar hero (Fire Pick) — Unidade 2: Luz e clima

**Guitar hero (Fire Pick) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E279 — Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos

**Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E280 — Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera

**Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E281 — Guitar hero (Fire Pick) — Unidade 5: Efeitos e som

**Guitar hero (Fire Pick) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E282 — Guitar hero (Fire Pick) — Unidade 6: Entrada e sala

**Guitar hero (Fire Pick) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: latência de áudio calibrada por aparelho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: latência de áudio calibrada por aparelho.

## E283 — Guitar hero (Fire Pick) — Unidade 7: Prova

**Guitar hero (Fire Pick) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: latência de áudio calibrada por aparelho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: latência de áudio calibrada por aparelho.

## E284 — Fechar lote 5

**Fechar lote 5** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E285 — Duelo ao Meio-Dia — Unidade 1: Base e direção

**Duelo ao Meio-Dia — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: reflexo, fintas, vento; oculto.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: reflexo, fintas, vento; oculto.

## E286 — Duelo ao Meio-Dia — Unidade 2: Luz e clima

**Duelo ao Meio-Dia — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E287 — Duelo ao Meio-Dia — Unidade 3: Materiais e modelos

**Duelo ao Meio-Dia — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E288 — Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera

**Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E289 — Duelo ao Meio-Dia — Unidade 5: Efeitos e som

**Duelo ao Meio-Dia — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E290 — Duelo ao Meio-Dia — Unidade 6: Entrada e sala

**Duelo ao Meio-Dia — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor mede o sinal; sem vantagem por latência.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor mede o sinal; sem vantagem por latência.

## E291 — Duelo ao Meio-Dia — Unidade 7: Prova

**Duelo ao Meio-Dia — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: servidor mede o sinal; sem vantagem por latência.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: servidor mede o sinal; sem vantagem por latência.

## E292 — Relíquias do Vórtice — Unidade 1: Base e direção

**Relíquias do Vórtice — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Versus, Copa, Campanha Coop; oculto.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Versus, Copa, Campanha Coop; oculto.

## E293 — Relíquias do Vórtice — Unidade 2: Luz e clima

**Relíquias do Vórtice — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E294 — Relíquias do Vórtice — Unidade 3: Materiais e modelos

**Relíquias do Vórtice — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E295 — Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera

**Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E296 — Relíquias do Vórtice — Unidade 5: Efeitos e som

**Relíquias do Vórtice — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E297 — Relíquias do Vórtice — Unidade 6: Entrada e sala

**Relíquias do Vórtice — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: relíquias únicas em disputas simultâneas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: relíquias únicas em disputas simultâneas.

## E298 — Relíquias do Vórtice — Unidade 7: Prova

**Relíquias do Vórtice — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: relíquias únicas em disputas simultâneas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: relíquias únicas em disputas simultâneas.

## E299 — Fechar lote 6

**Fechar lote 6** — Igual ao 119; decisão do Nicolas sobre mostrar os dois jogos ocultos na vitrine

**Fase:** Fase 6 (Lotes dos outros 30 jogos).

**Execução:**

1. 👤 **Nicolas:** responder a P8 (mostrar os dois jogos ocultos na vitrine) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E300 — Inventário e interface comum (emulação)

**Inventário e interface comum (emulação)** — Cores instalados, plataformas reais, capa com Solo, Coop ou Multitap e número real de vagas. Aceite: jogo de emulador entra pelo mesmo Jogar agora

**Fase:** Fase 7 (Emulação e multitap real).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** jogo de emulador entra pelo mesmo Jogar agora.

## E301 — SNES

**SNES** — Núcleo LakeSnes atual; multitap só onde core e cartucho suportam. Aceite: jogador 1, 2 e multitap provados

**Fase:** Fase 7 (Emulação e multitap real).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** jogador 1, 2 e multitap provados.

## E302 — PS2

**PS2** — Core web ou PCSX2, duas portas e multitap A a D conforme o título. Aceite: memory cards separados; teste com homebrew autorizado

**Fase:** Fase 7 (Emulação e multitap real).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** memory cards separados; teste com homebrew autorizado.

## E303 — Ponte de inputs

**Ponte de inputs** — Ação semântica para botão e eixo do core, perfis conhecidos, diagnóstico. Aceite: Bluetooth com eixos e gatilhos reconhecidos

**Fase:** Fase 7 (Emulação e multitap real).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Bluetooth com eixos e gatilhos reconhecidos.

## E304 — Coop e online na emulação

**Coop e online na emulação** — Online só onde o core sincroniza de forma determinística. Aceite: sem suporte confiável, online marcado como incompatível

**Fase:** Fase 7 (Emulação e multitap real).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** sem suporte confiável, online marcado como incompatível.

## E305 — Aceite de emulação

**Aceite de emulação** — Teste com 1, 2, 4 e o máximo do título; disconnect; 5 slots. Aceite: matriz pública de compatibilidade

**Fase:** Fase 7 (Emulação e multitap real).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** matriz pública de compatibilidade.

## E306 — Telemetria com consentimento

**Telemetria com consentimento** — fps, tempo de carga, queda de partida (decisão 42). Aceite: painel com números reais por jogo

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** painel com números reais por jogo.

## E307 — Peso e carga

**Peso e carga** — Asset sob demanda, orçamento por jogo. Aceite: rota quente até 2 s e fria até 8 s no aparelho real

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** rota quente até 2 s e fria até 8 s no aparelho real.

## E308 — Teste de carga das salas

**Teste de carga das salas** — Bots simulando 100 salas. Aceite: sem queda; custo por sala conhecido

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** sem queda; custo por sala conhecido.

## E309 — QA automatizado

**QA automatizado** — Invariantes de semente, inputs e saves; protocolo; segurança; TypeScript, lint e build. Aceite: suíte verde antes de cada PR

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** suíte verde antes de cada PR.

## E310 — Playtest físico

**Playtest físico** — 2 controles, 2 celulares, tablet e TV; 8 vagas; sessão de 20 min; calor e Bluetooth. Aceite: pendência anotada quando faltar aparelho

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pendência anotada quando faltar aparelho.

## E311 — Validação visual e acessibilidade

**Validação visual e acessibilidade** — Antes e depois em 360×800, 800×360, tablet e desktop; checklist nos 33. Aceite: Nicolas aprova por amostra

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova por amostra.

## E312 — Revisão de marcas

**Revisão de marcas** — INPI e troca dos nomes de referência que restarem. Aceite: catálogo sem risco de marca (decisão do Nicolas)

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 👤 **Nicolas:** responder a P11 (revisão de marcas) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** catálogo sem risco de marca (decisão do Nicolas).

## E313 — Release seguro

**Release seguro** — CI, revisão cruzada, flags por jogo e lote, rollback que preserva save, APK assinado. Aceite: develop com smoke real; produção só com autorização separada

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** develop com smoke real; produção só com autorização separada.

## E314 — Lançamento da demo

**Lançamento da demo** — Demo grátis no nicho Games, vídeo com as capturas da etapa 75. Aceite: demo no ar (decisão do Nicolas sobre pronto)

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 👤 **Nicolas:** responder a P10 (demo e o que é pronto) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** demo no ar (decisão do Nicolas sobre pronto).

## E315 — Operação contínua

**Operação contínua** — Monitorar erros, reconexão e desempenho sem dados pessoais; feedback dentro do NordTool. Aceite: regressão em jogo publicado reabre a etapa

**Fase:** Fase 8 (Qualidade e lançamento).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** regressão em jogo publicado reabre a etapa.

## E316 — Prova de necessidade e escolha (Godot)

**Prova de necessidade e escolha (Godot)** — Medição do limite no navegador, custo e plataforma; Fast and Furious como candidato. Aceite: relatório com números (decisão do Nicolas)

**Fase:** Fase 9 (Jogo âncora em Godot, condicional).

**Execução:**

1. 👤 **Nicolas:** responder a P9 (jogo âncora em Godot) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** relatório com números (decisão do Nicolas).

## E317 — Protótipo no PC Lugia (Godot)

**Protótipo no PC Lugia (Godot)** — Projeto Godot 4 com os repositórios de gamedev, desktop e web. Aceite: roda no PC Lugia

**Fase:** Fase 9 (Jogo âncora em Godot, condicional).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** roda no PC Lugia.

## E318 — Ponte com a sala (Godot)

**Ponte com a sala (Godot)** — Jogo Godot entra na sala do NordTool pelo mesmo WebSocket. Aceite: celulares da sala viram os controles

**Fase:** Fase 9 (Jogo âncora em Godot, condicional).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** celulares da sala viram os controles.

## E319 — Linha de produção de modelos (Godot)

**Linha de produção de modelos (Godot)** — Blender, gerador 3D e texturas livres, com regra de nomes e tamanhos. Aceite: só depois da decisão da etapa 3

**Fase:** Fase 9 (Jogo âncora em Godot, condicional).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** só depois da decisão da etapa 3.

## E320 — Distribuição (Godot)

**Distribuição (Godot)** — No navegador (mais leve) ou baixado no PC (mais bonito). Aceite: decisão registrada (decisão do Nicolas)

**Fase:** Fase 9 (Jogo âncora em Godot, condicional).

**Execução:**

1. 👤 **Nicolas:** responder a P9 (jogo âncora em Godot) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** decisão registrada (decisão do Nicolas).

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E011 | `feature-spec-41-e011-direcao-arte` |
| E051 | `feature-spec-41-e051-kart-base` |
| demais | `<tipo>-spec-41-eNNN-<resumo>`, com o número da etapa em três dígitos |

## Riscos

- Ficha que diverge da develop: vale a develop e o Preservar até a resposta da P2.
- Etapas que mexem no banco (salas que não somem, ranking, economia): só depois do backup comprovado (SPEC-11) e da resposta da P7.
- Custo novo (TURN, carga de salas, Godot): nenhum sem a decisão do Nicolas.
- Ativo sem origem registrada: sai do jogo (etapa 5).

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta.
