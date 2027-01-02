# SPEC-41 — Plano de implementação

**Situação do plano:** aprovado em 2026-12-31 por zzNICK, pelas recomendações (campo `Plano` da [ficha](README.md)). Ficam com o Nicolas as perguntas de custo e de backup: P5 (servidor TURN) e P7 (estado das salas). A lista completa, com a especificação de cada jogo junto das etapas, está no [spec.md](spec.md).

## Visão geral

| Etapa | Era a | Fase | Jogo | Repositórios | Depende de |
|---|---|---|---|---|---|
| E001 Congelar e publicar a base | 1 | Fase 0 | plataforma | infra | P12 |
| E002 Skill de jogos no develop | 2 | Fase 0 | plataforma | infra | P13 |
| E003 RN-01 e orçamento de peso | 3 | Fase 0 | plataforma | infra | P3 |
| E004 Nomes SPEC-37 | 4 | Fase 0 | plataforma | infra | P4 |
| E005 Origem e licença dos ativos | 5 | Fase 0 | plataforma | infra | — |
| E006 APK 1.1.0.2 do controle Bluetooth | 6 | Fase 0 | plataforma | frontend (Apk), GitHub | — |
| E007 Inventário dos 33 jogos e emuladores | 7 | Fase 0 | plataforma | frontend | — |
| E008 Aparelhos de referência | 8 | Fase 0 | plataforma | frontend | P6 |
| E009 Linha de base | 9 | Fase 0 | plataforma | frontend | — |
| E010 Painel de aceite x/320 (vigente: x/353) | 10 | Fase 0 | plataforma | infra | — |
| E011 Direção de arte por família | 11 | Fase 1 | plataforma | frontend | — |
| E012 Renderizador comum | 12 | Fase 1 | plataforma | frontend | — |
| E013 Qualidade em 4 níveis | 13 | Fase 1 | plataforma | frontend | — |
| E014 Pós-processamento | 14 | Fase 1 | plataforma | frontend | — |
| E015 Luz e céu | 15 | Fase 1 | plataforma | frontend | — |
| E016 Materiais procedurais | 16 | Fase 1 | plataforma | frontend | — |
| E017 Modelos | 17 | Fase 1 | plataforma | frontend | — |
| E018 Terreno, estruturas e física | 18 | Fase 1 | plataforma | frontend | — |
| E019 Personagens e animação | 19 | Fase 1 | plataforma | frontend | — |
| E020 Partículas e efeitos | 20 | Fase 1 | plataforma | frontend | — |
| E021 Som original | 21 | Fase 1 | plataforma | frontend | — |
| E022 Rig de câmera | 22 | Fase 1 | plataforma | frontend | — |
| E023 HUD e UI padrão | 23 | Fase 1 | plataforma | frontend | — |
| E024 Medidor de desempenho | 24 | Fase 1 | plataforma | frontend | — |
| E025 Prints automáticos | 25 | Fase 1 | plataforma | frontend | — |
| E026 Kit empacotado | 26 | Fase 1 | plataforma | frontend | — |
| E027 NordInput | 27 | Fase 2 | plataforma | frontend | — |
| E028 Hub de dispositivos | 28 | Fase 2 | plataforma | frontend | — |
| E029 Canal direto | 29 | Fase 2 | plataforma | frontend | — |
| E030 Diagnóstico de latência | 30 | Fase 2 | plataforma | frontend | — |
| E031 Celular por QR | 31 | Fase 2 | plataforma | frontend | — |
| E032 App Android como controle Bluetooth | 32 | Fase 2 | plataforma | frontend | — |
| E033 Multitap local | 33 | Fase 2 | plataforma | frontend | — |
| E034 Telas | 34 | Fase 2 | plataforma | frontend | — |
| E035 Preferências e acessibilidade | 35 | Fase 2 | plataforma | frontend | — |
| E036 Salvar e retomar | 36 | Fase 2 | plataforma | frontend | — |
| E037 Fim de partida | 37 | Fase 2 | plataforma | frontend | — |
| E038 Contrato de sessão | 38 | Fase 3 | plataforma | backend, frontend | — |
| E039 Salas que não somem | 39 | Fase 3 | plataforma | backend, frontend | P7 |
| E040 Entrar por link | 40 | Fase 3 | plataforma | backend, frontend | — |
| E041 Lista de salas e amigos | 41 | Fase 3 | plataforma | backend, frontend | — |
| E042 Ciclo de vida | 42 | Fase 3 | plataforma | backend, frontend | — |
| E043 Turnos e informação privada | 43 | Fase 3 | plataforma | backend, frontend | — |
| E044 Tempo real | 44 | Fase 3 | plataforma | backend, frontend | — |
| E045 Conexão entre redes | 45 | Fase 3 | plataforma | backend, frontend | P5 |
| E046 Presença e bots | 46 | Fase 3 | plataforma | backend, frontend | — |
| E047 Espectador | 47 | Fase 3 | plataforma | backend, frontend | — |
| E048 Segurança e economia | 48 | Fase 3 | plataforma | backend, frontend | — |
| E049 Piloto de rede | 49 | Fase 3 | plataforma | backend, frontend | — |
| E050 Prova comparativa curta | 50 | Fase 4 | plataforma | frontend | — |
| E051 Nord Kart Deluxe — Unidade 1: Base e direção | 51 | Fase 4 | Nord Kart Deluxe | frontend | — |
| E052 Nord Kart Deluxe — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 4 | Nord Kart Deluxe | frontend | P2, E051 |
| E053 Nord Kart Deluxe — Unidade 2: Luz e clima | 52 | Fase 4 | Nord Kart Deluxe | frontend | E052 |
| E054 Nord Kart Deluxe — Unidade 3: Materiais e modelos | 53 | Fase 4 | Nord Kart Deluxe | frontend | E053 |
| E055 Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera | 54 | Fase 4 | Nord Kart Deluxe | frontend | E054 |
| E056 Nord Kart Deluxe — Unidade 5: Efeitos e som | 55 | Fase 4 | Nord Kart Deluxe | frontend | E055 |
| E057 Nord Kart Deluxe — Unidade 6: Entrada e sala | 56 | Fase 4 | Nord Kart Deluxe | backend, frontend | E056 |
| E058 Nord Kart Deluxe — Unidade 7: Prova | 57 | Fase 4 | Nord Kart Deluxe | frontend | E057 |
| E059 Wilddraw (Arqueiros) — Unidade 1: Base e direção | 58 | Fase 4 | Wilddraw (Arqueiros) | frontend | — |
| E060 Wilddraw (Arqueiros) — Unidade 2: Luz e clima | 59 | Fase 4 | Wilddraw (Arqueiros) | frontend | E059 |
| E061 Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos | 60 | Fase 4 | Wilddraw (Arqueiros) | frontend | E060 |
| E062 Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera | 61 | Fase 4 | Wilddraw (Arqueiros) | frontend | E061 |
| E063 Wilddraw (Arqueiros) — Unidade 5: Efeitos e som | 62 | Fase 4 | Wilddraw (Arqueiros) | frontend | E062 |
| E064 Wilddraw (Arqueiros) — Unidade 6: Entrada e sala | 63 | Fase 4 | Wilddraw (Arqueiros) | backend, frontend | E063 |
| E065 Wilddraw (Arqueiros) — Conferência visual (checklist) | nova | Fase 4 | Wilddraw (Arqueiros) | frontend | E064 |
| E066 Wilddraw (Arqueiros) — Unidade 7: Prova | 64 | Fase 4 | Wilddraw (Arqueiros) | frontend | E065 |
| E067 Four Colors (UNO) — Unidade 1: Base e direção | 65 | Fase 4 | Four Colors (UNO) | frontend | — |
| E068 Four Colors (UNO) — Unidade 2: Luz e clima | 66 | Fase 4 | Four Colors (UNO) | frontend | E067 |
| E069 Four Colors (UNO) — Unidade 3: Materiais e modelos | 67 | Fase 4 | Four Colors (UNO) | frontend | E068 |
| E070 Four Colors (UNO) — Unidade 4: Movimento, animação e câmera | 68 | Fase 4 | Four Colors (UNO) | frontend | E069 |
| E071 Four Colors (UNO) — Unidade 5: Efeitos e som | 69 | Fase 4 | Four Colors (UNO) | frontend | E070 |
| E072 Four Colors (UNO) — Unidade 6: Entrada e sala | 70 | Fase 4 | Four Colors (UNO) | backend, frontend | E071 |
| E073 Four Colors (UNO) — Conferência visual (checklist) | nova | Fase 4 | Four Colors (UNO) | frontend | E072 |
| E074 Four Colors (UNO) — Unidade 7: Prova | 71 | Fase 4 | Four Colors (UNO) | frontend | E073 |
| E075 Teste de festa | 72 | Fase 4 | plataforma | frontend | — |
| E076 Fechar o piloto | 73 | Fase 4 | plataforma | frontend | — |
| E077 Biblioteca e navegação | 74 | Fase 5 | plataforma | frontend | — |
| E078 Home com destaques | 75 | Fase 5 | plataforma | frontend | — |
| E079 Jogar agora e Jogar com amigos | 76 | Fase 5 | plataforma | frontend | — |
| E080 Saguão em grupo | 77 | Fase 5 | plataforma | frontend | — |
| E081 Tutorial de 15 segundos | 78 | Fase 5 | plataforma | frontend | — |
| E082 Perfil e avatar | 79 | Fase 5 | plataforma | frontend | — |
| E083 Progresso | 80 | Fase 5 | plataforma | backend, frontend | — |
| E084 Copa e torneio | 81 | Fase 5 | plataforma | backend, frontend | — |
| E085 Ranking, missões e Diário | 82 | Fase 5 | plataforma | backend, frontend | — |
| E086 Teste de primeira vez | 83 | Fase 5 | plataforma | frontend | — |
| E087 Fast and Furious — Unidade 1: Base e direção | 84 | Fase 6 | Fast and Furious | frontend | — |
| E088 Fast and Furious — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Fast and Furious | frontend | P2, E087 |
| E089 Fast and Furious — Unidade 2: Luz e clima | 85 | Fase 6 | Fast and Furious | frontend | E088 |
| E090 Fast and Furious — Unidade 3: Materiais e modelos | 86 | Fase 6 | Fast and Furious | frontend | E089 |
| E091 Fast and Furious — Unidade 4: Movimento, animação e câmera | 87 | Fase 6 | Fast and Furious | frontend | E090 |
| E092 Fast and Furious — Unidade 5: Efeitos e som | 88 | Fase 6 | Fast and Furious | frontend | E091 |
| E093 Fast and Furious — Unidade 6: Entrada e sala | 89 | Fase 6 | Fast and Furious | backend, frontend | E092 |
| E094 Fast and Furious — Unidade 7: Prova | 90 | Fase 6 | Fast and Furious | frontend | E093 |
| E095 Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção | 91 | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | — |
| E096 Fórmula 1 (Nord Grand Prix) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | P2, E095 |
| E097 Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima | 92 | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E096 |
| E098 Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos | 93 | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E097 |
| E099 Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera | 94 | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E098 |
| E100 Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som | 95 | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E099 |
| E101 Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala | 96 | Fase 6 | Fórmula 1 (Nord Grand Prix) | backend, frontend | E100 |
| E102 Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova | 97 | Fase 6 | Fórmula 1 (Nord Grand Prix) | frontend | E101 |
| E103 Space Run — Unidade 1: Base e direção | 98 | Fase 6 | Space Run | frontend | — |
| E104 Space Run — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Space Run | frontend | P2, E103 |
| E105 Space Run — Unidade 2: Luz e clima | 99 | Fase 6 | Space Run | frontend | E104 |
| E106 Space Run — Unidade 3: Materiais e modelos | 100 | Fase 6 | Space Run | frontend | E105 |
| E107 Space Run — Unidade 4: Movimento, animação e câmera | 101 | Fase 6 | Space Run | frontend | E106 |
| E108 Space Run — Unidade 5: Efeitos e som | 102 | Fase 6 | Space Run | frontend | E107 |
| E109 Space Run — Unidade 6: Entrada e sala | 103 | Fase 6 | Space Run | backend, frontend | E108 |
| E110 Space Run — Unidade 7: Prova | 104 | Fase 6 | Space Run | frontend | E109 |
| E111 Tank war — Unidade 1: Base e direção | 105 | Fase 6 | Tank war | frontend | — |
| E112 Tank war — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Tank war | frontend | P2, E111 |
| E113 Tank war — Unidade 2: Luz e clima | 106 | Fase 6 | Tank war | frontend | E112 |
| E114 Tank war — Unidade 3: Materiais e modelos | 107 | Fase 6 | Tank war | frontend | E113 |
| E115 Tank war — Unidade 4: Movimento, animação e câmera | 108 | Fase 6 | Tank war | frontend | E114 |
| E116 Tank war — Unidade 5: Efeitos e som | 109 | Fase 6 | Tank war | frontend | E115 |
| E117 Tank war — Unidade 6: Entrada e sala | 110 | Fase 6 | Tank war | backend, frontend | E116 |
| E118 Tank war — Unidade 7: Prova | 111 | Fase 6 | Tank war | frontend | E117 |
| E119 1945 — Unidade 1: Base e direção | 112 | Fase 6 | 1945 | frontend | — |
| E120 1945 — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | 1945 | frontend | P2, E119 |
| E121 1945 — Unidade 2: Luz e clima | 113 | Fase 6 | 1945 | frontend | E120 |
| E122 1945 — Unidade 3: Materiais e modelos | 114 | Fase 6 | 1945 | frontend | E121 |
| E123 1945 — Unidade 4: Movimento, animação e câmera | 115 | Fase 6 | 1945 | frontend | E122 |
| E124 1945 — Unidade 5: Efeitos e som | 116 | Fase 6 | 1945 | frontend | E123 |
| E125 1945 — Unidade 6: Entrada e sala | 117 | Fase 6 | 1945 | backend, frontend | E124 |
| E126 1945 — Unidade 7: Prova | 118 | Fase 6 | 1945 | frontend | E125 |
| E127 Fechar lote 1 | 119 | Fase 6 | plataforma | frontend | — |
| E128 Call of zombie (Last Horde) — Unidade 1: Base e direção | 120 | Fase 6 | Call of zombie (Last Horde) | frontend | — |
| E129 Call of zombie (Last Horde) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Call of zombie (Last Horde) | frontend | P2, E128 |
| E130 Call of zombie (Last Horde) — Unidade 2: Luz e clima | 121 | Fase 6 | Call of zombie (Last Horde) | frontend | E129 |
| E131 Call of zombie (Last Horde) — Unidade 3: Materiais e modelos | 122 | Fase 6 | Call of zombie (Last Horde) | frontend | E130 |
| E132 Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera | 123 | Fase 6 | Call of zombie (Last Horde) | frontend | E131 |
| E133 Call of zombie (Last Horde) — Unidade 5: Efeitos e som | 124 | Fase 6 | Call of zombie (Last Horde) | frontend | E132 |
| E134 Call of zombie (Last Horde) — Unidade 6: Entrada e sala | 125 | Fase 6 | Call of zombie (Last Horde) | backend, frontend | E133 |
| E135 Call of zombie (Last Horde) — Unidade 7: Prova | 126 | Fase 6 | Call of zombie (Last Horde) | frontend | E134 |
| E136 Krunker (Pixel Shot) — Unidade 1: Base e direção | 127 | Fase 6 | Krunker (Pixel Shot) | frontend | — |
| E137 Krunker (Pixel Shot) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Krunker (Pixel Shot) | frontend | P2, E136 |
| E138 Krunker (Pixel Shot) — Unidade 2: Luz e clima | 128 | Fase 6 | Krunker (Pixel Shot) | frontend | E137 |
| E139 Krunker (Pixel Shot) — Unidade 3: Materiais e modelos | 129 | Fase 6 | Krunker (Pixel Shot) | frontend | E138 |
| E140 Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera | 130 | Fase 6 | Krunker (Pixel Shot) | frontend | E139 |
| E141 Krunker (Pixel Shot) — Unidade 5: Efeitos e som | 131 | Fase 6 | Krunker (Pixel Shot) | frontend | E140 |
| E142 Krunker (Pixel Shot) — Unidade 6: Entrada e sala | 132 | Fase 6 | Krunker (Pixel Shot) | backend, frontend | E141 |
| E143 Krunker (Pixel Shot) — Unidade 7: Prova | 133 | Fase 6 | Krunker (Pixel Shot) | frontend | E142 |
| E144 Big Boss (Great Colossus) — Unidade 1: Base e direção | 134 | Fase 6 | Big Boss (Great Colossus) | frontend | — |
| E145 Big Boss (Great Colossus) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Big Boss (Great Colossus) | frontend | P2, E144 |
| E146 Big Boss (Great Colossus) — Unidade 2: Luz e clima | 135 | Fase 6 | Big Boss (Great Colossus) | frontend | E145 |
| E147 Big Boss (Great Colossus) — Unidade 3: Materiais e modelos | 136 | Fase 6 | Big Boss (Great Colossus) | frontend | E146 |
| E148 Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera | 137 | Fase 6 | Big Boss (Great Colossus) | frontend | E147 |
| E149 Big Boss (Great Colossus) — Unidade 5: Efeitos e som | 138 | Fase 6 | Big Boss (Great Colossus) | frontend | E148 |
| E150 Big Boss (Great Colossus) — Unidade 6: Entrada e sala | 139 | Fase 6 | Big Boss (Great Colossus) | backend, frontend | E149 |
| E151 Big Boss (Great Colossus) — Unidade 7: Prova | 140 | Fase 6 | Big Boss (Great Colossus) | frontend | E150 |
| E152 Fechar lote 2 | 141 | Fase 6 | plataforma | frontend | — |
| E153 Bombas (Bombardeio) — Unidade 1: Base e direção | 142 | Fase 6 | Bombas (Bombardeio) | frontend | — |
| E154 Bombas (Bombardeio) — Unidade 2: Luz e clima | 143 | Fase 6 | Bombas (Bombardeio) | frontend | E153 |
| E155 Bombas (Bombardeio) — Unidade 3: Materiais e modelos | 144 | Fase 6 | Bombas (Bombardeio) | frontend | E154 |
| E156 Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera | 145 | Fase 6 | Bombas (Bombardeio) | frontend | E155 |
| E157 Bombas (Bombardeio) — Unidade 5: Efeitos e som | 146 | Fase 6 | Bombas (Bombardeio) | frontend | E156 |
| E158 Bombas (Bombardeio) — Unidade 6: Entrada e sala | 147 | Fase 6 | Bombas (Bombardeio) | backend, frontend | E157 |
| E159 Bombas (Bombardeio) — Conferência visual (checklist) | nova | Fase 6 | Bombas (Bombardeio) | frontend | E158 |
| E160 Bombas (Bombardeio) — Unidade 7: Prova | 148 | Fase 6 | Bombas (Bombardeio) | frontend | E159 |
| E161 Splef (Splef Paf) — Unidade 1: Base e direção | 149 | Fase 6 | Splef (Splef Paf) | frontend | — |
| E162 Splef (Splef Paf) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Splef (Splef Paf) | frontend | P2, E161 |
| E163 Splef (Splef Paf) — Unidade 2: Luz e clima | 150 | Fase 6 | Splef (Splef Paf) | frontend | E162 |
| E164 Splef (Splef Paf) — Unidade 3: Materiais e modelos | 151 | Fase 6 | Splef (Splef Paf) | frontend | E163 |
| E165 Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera | 152 | Fase 6 | Splef (Splef Paf) | frontend | E164 |
| E166 Splef (Splef Paf) — Unidade 5: Efeitos e som | 153 | Fase 6 | Splef (Splef Paf) | frontend | E165 |
| E167 Splef (Splef Paf) — Unidade 6: Entrada e sala | 154 | Fase 6 | Splef (Splef Paf) | backend, frontend | E166 |
| E168 Splef (Splef Paf) — Unidade 7: Prova | 155 | Fase 6 | Splef (Splef Paf) | frontend | E167 |
| E169 Usurper — Unidade 1: Base e direção | 156 | Fase 6 | Usurper | frontend | — |
| E170 Usurper — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Usurper | frontend | P2, E169 |
| E171 Usurper — Unidade 2: Luz e clima | 157 | Fase 6 | Usurper | frontend | E170 |
| E172 Usurper — Unidade 3: Materiais e modelos | 158 | Fase 6 | Usurper | frontend | E171 |
| E173 Usurper — Unidade 4: Movimento, animação e câmera | 159 | Fase 6 | Usurper | frontend | E172 |
| E174 Usurper — Unidade 5: Efeitos e som | 160 | Fase 6 | Usurper | frontend | E173 |
| E175 Usurper — Unidade 6: Entrada e sala | 161 | Fase 6 | Usurper | backend, frontend | E174 |
| E176 Usurper — Unidade 7: Prova | 162 | Fase 6 | Usurper | frontend | E175 |
| E177 Hot Potato — Unidade 1: Base e direção | 163 | Fase 6 | Hot Potato | frontend | — |
| E178 Hot Potato — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Hot Potato | frontend | P2, E177 |
| E179 Hot Potato — Unidade 2: Luz e clima | 164 | Fase 6 | Hot Potato | frontend | E178 |
| E180 Hot Potato — Unidade 3: Materiais e modelos | 165 | Fase 6 | Hot Potato | frontend | E179 |
| E181 Hot Potato — Unidade 4: Movimento, animação e câmera | 166 | Fase 6 | Hot Potato | frontend | E180 |
| E182 Hot Potato — Unidade 5: Efeitos e som | 167 | Fase 6 | Hot Potato | frontend | E181 |
| E183 Hot Potato — Unidade 6: Entrada e sala | 168 | Fase 6 | Hot Potato | backend, frontend | E182 |
| E184 Hot Potato — Unidade 7: Prova | 169 | Fase 6 | Hot Potato | frontend | E183 |
| E185 Parkour — Unidade 1: Base e direção | 170 | Fase 6 | Parkour | frontend | — |
| E186 Parkour — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Parkour | frontend | P2, E185 |
| E187 Parkour — Unidade 2: Luz e clima | 171 | Fase 6 | Parkour | frontend | E186 |
| E188 Parkour — Unidade 3: Materiais e modelos | 172 | Fase 6 | Parkour | frontend | E187 |
| E189 Parkour — Unidade 4: Movimento, animação e câmera | 173 | Fase 6 | Parkour | frontend | E188 |
| E190 Parkour — Unidade 5: Efeitos e som | 174 | Fase 6 | Parkour | frontend | E189 |
| E191 Parkour — Unidade 6: Entrada e sala | 175 | Fase 6 | Parkour | backend, frontend | E190 |
| E192 Parkour — Unidade 7: Prova | 176 | Fase 6 | Parkour | frontend | E191 |
| E193 Fifa Street (Street Soccer) — Unidade 1: Base e direção | 177 | Fase 6 | Fifa Street (Street Soccer) | frontend | — |
| E194 Fifa Street (Street Soccer) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Fifa Street (Street Soccer) | frontend | P2, E193 |
| E195 Fifa Street (Street Soccer) — Unidade 2: Luz e clima | 178 | Fase 6 | Fifa Street (Street Soccer) | frontend | E194 |
| E196 Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos | 179 | Fase 6 | Fifa Street (Street Soccer) | frontend | E195 |
| E197 Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera | 180 | Fase 6 | Fifa Street (Street Soccer) | frontend | E196 |
| E198 Fifa Street (Street Soccer) — Unidade 5: Efeitos e som | 181 | Fase 6 | Fifa Street (Street Soccer) | frontend | E197 |
| E199 Fifa Street (Street Soccer) — Unidade 6: Entrada e sala | 182 | Fase 6 | Fifa Street (Street Soccer) | backend, frontend | E198 |
| E200 Fifa Street (Street Soccer) — Unidade 7: Prova | 183 | Fase 6 | Fifa Street (Street Soccer) | frontend | E199 |
| E201 Metal Slug (Stray Bullet) — Unidade 1: Base e direção | 184 | Fase 6 | Metal Slug (Stray Bullet) | frontend | — |
| E202 Metal Slug (Stray Bullet) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Metal Slug (Stray Bullet) | frontend | P2, E201 |
| E203 Metal Slug (Stray Bullet) — Unidade 2: Luz e clima | 185 | Fase 6 | Metal Slug (Stray Bullet) | frontend | E202 |
| E204 Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos | 186 | Fase 6 | Metal Slug (Stray Bullet) | frontend | E203 |
| E205 Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera | 187 | Fase 6 | Metal Slug (Stray Bullet) | frontend | E204 |
| E206 Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som | 188 | Fase 6 | Metal Slug (Stray Bullet) | frontend | E205 |
| E207 Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala | 189 | Fase 6 | Metal Slug (Stray Bullet) | backend, frontend | E206 |
| E208 Metal Slug (Stray Bullet) — Unidade 7: Prova | 190 | Fase 6 | Metal Slug (Stray Bullet) | frontend | E207 |
| E209 Fechar lote 3 | 191 | Fase 6 | plataforma | frontend | — |
| E210 Dungeon Knight — Unidade 1: Base e direção | 192 | Fase 6 | Dungeon Knight | frontend | — |
| E211 Dungeon Knight — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Dungeon Knight | frontend | P2, E210 |
| E212 Dungeon Knight — Unidade 2: Luz e clima | 193 | Fase 6 | Dungeon Knight | frontend | E211 |
| E213 Dungeon Knight — Unidade 3: Materiais e modelos | 194 | Fase 6 | Dungeon Knight | frontend | E212 |
| E214 Dungeon Knight — Unidade 4: Movimento, animação e câmera | 195 | Fase 6 | Dungeon Knight | frontend | E213 |
| E215 Dungeon Knight — Unidade 5: Efeitos e som | 196 | Fase 6 | Dungeon Knight | frontend | E214 |
| E216 Dungeon Knight — Unidade 6: Entrada e sala | 197 | Fase 6 | Dungeon Knight | backend, frontend | E215 |
| E217 Dungeon Knight — Unidade 7: Prova | 198 | Fase 6 | Dungeon Knight | frontend | E216 |
| E218 Tower Defense — Unidade 1: Base e direção | 199 | Fase 6 | Tower Defense | frontend | — |
| E219 Tower Defense — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Tower Defense | frontend | P2, E218 |
| E220 Tower Defense — Unidade 2: Luz e clima | 200 | Fase 6 | Tower Defense | frontend | E219 |
| E221 Tower Defense — Unidade 3: Materiais e modelos | 201 | Fase 6 | Tower Defense | frontend | E220 |
| E222 Tower Defense — Unidade 4: Movimento, animação e câmera | 202 | Fase 6 | Tower Defense | frontend | E221 |
| E223 Tower Defense — Unidade 5: Efeitos e som | 203 | Fase 6 | Tower Defense | frontend | E222 |
| E224 Tower Defense — Unidade 6: Entrada e sala | 204 | Fase 6 | Tower Defense | backend, frontend | E223 |
| E225 Tower Defense — Unidade 7: Prova | 205 | Fase 6 | Tower Defense | frontend | E224 |
| E226 Deep fishing — Unidade 1: Base e direção | 206 | Fase 6 | Deep fishing | frontend | — |
| E227 Deep fishing — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Deep fishing | frontend | P2, E226 |
| E228 Deep fishing — Unidade 2: Luz e clima | 207 | Fase 6 | Deep fishing | frontend | E227 |
| E229 Deep fishing — Unidade 3: Materiais e modelos | 208 | Fase 6 | Deep fishing | frontend | E228 |
| E230 Deep fishing — Unidade 4: Movimento, animação e câmera | 209 | Fase 6 | Deep fishing | frontend | E229 |
| E231 Deep fishing — Unidade 5: Efeitos e som | 210 | Fase 6 | Deep fishing | frontend | E230 |
| E232 Deep fishing — Unidade 6: Entrada e sala | 211 | Fase 6 | Deep fishing | backend, frontend | E231 |
| E233 Deep fishing — Unidade 7: Prova | 212 | Fase 6 | Deep fishing | frontend | E232 |
| E234 Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção | 213 | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | — |
| E235 Dynamike Rush (Dinamite Rush) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | P2, E234 |
| E236 Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima | 214 | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E235 |
| E237 Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos | 215 | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E236 |
| E238 Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera | 216 | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E237 |
| E239 Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som | 217 | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E238 |
| E240 Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala | 218 | Fase 6 | Dynamike Rush (Dinamite Rush) | backend, frontend | E239 |
| E241 Dynamike Rush (Dinamite Rush) — Unidade 7: Prova | 219 | Fase 6 | Dynamike Rush (Dinamite Rush) | frontend | E240 |
| E242 Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção | 220 | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | — |
| E243 Overcooked (Chaotic Kitchen) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | P2, E242 |
| E244 Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima | 221 | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E243 |
| E245 Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos | 222 | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E244 |
| E246 Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera | 223 | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E245 |
| E247 Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som | 224 | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E246 |
| E248 Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala | 225 | Fase 6 | Overcooked (Chaotic Kitchen) | backend, frontend | E247 |
| E249 Overcooked (Chaotic Kitchen) — Unidade 7: Prova | 226 | Fase 6 | Overcooked (Chaotic Kitchen) | frontend | E248 |
| E250 Fechar lote 4 | 227 | Fase 6 | plataforma | frontend | — |
| E251 Truco — Unidade 1: Base e direção | 228 | Fase 6 | Truco | frontend | — |
| E252 Truco — Unidade 2: Luz e clima | 229 | Fase 6 | Truco | frontend | E251 |
| E253 Truco — Unidade 3: Materiais e modelos | 230 | Fase 6 | Truco | frontend | E252 |
| E254 Truco — Unidade 4: Movimento, animação e câmera | 231 | Fase 6 | Truco | frontend | E253 |
| E255 Truco — Unidade 5: Efeitos e som | 232 | Fase 6 | Truco | frontend | E254 |
| E256 Truco — Unidade 6: Entrada e sala | 233 | Fase 6 | Truco | backend, frontend | E255 |
| E257 Truco — Conferência visual (checklist) | nova | Fase 6 | Truco | frontend | E256 |
| E258 Truco — Unidade 7: Prova | 234 | Fase 6 | Truco | frontend | E257 |
| E259 Dominó — Unidade 1: Base e direção | 235 | Fase 6 | Dominó | frontend | — |
| E260 Dominó — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Dominó | frontend | P2, E259 |
| E261 Dominó — Unidade 2: Luz e clima | 236 | Fase 6 | Dominó | frontend | E260 |
| E262 Dominó — Unidade 3: Materiais e modelos | 237 | Fase 6 | Dominó | frontend | E261 |
| E263 Dominó — Unidade 4: Movimento, animação e câmera | 238 | Fase 6 | Dominó | frontend | E262 |
| E264 Dominó — Unidade 5: Efeitos e som | 239 | Fase 6 | Dominó | frontend | E263 |
| E265 Dominó — Unidade 6: Entrada e sala | 240 | Fase 6 | Dominó | backend, frontend | E264 |
| E266 Dominó — Unidade 7: Prova | 241 | Fase 6 | Dominó | frontend | E265 |
| E267 Banco imobiliário (New Business) — Unidade 1: Base e direção | 242 | Fase 6 | Banco imobiliário (New Business) | frontend | — |
| E268 Banco imobiliário (New Business) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Banco imobiliário (New Business) | frontend | P2, E267 |
| E269 Banco imobiliário (New Business) — Unidade 2: Luz e clima | 243 | Fase 6 | Banco imobiliário (New Business) | frontend | E268 |
| E270 Banco imobiliário (New Business) — Unidade 3: Materiais e modelos | 244 | Fase 6 | Banco imobiliário (New Business) | frontend | E269 |
| E271 Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera | 245 | Fase 6 | Banco imobiliário (New Business) | frontend | E270 |
| E272 Banco imobiliário (New Business) — Unidade 5: Efeitos e som | 246 | Fase 6 | Banco imobiliário (New Business) | frontend | E271 |
| E273 Banco imobiliário (New Business) — Unidade 6: Entrada e sala | 247 | Fase 6 | Banco imobiliário (New Business) | backend, frontend | E272 |
| E274 Banco imobiliário (New Business) — Unidade 7: Prova | 248 | Fase 6 | Banco imobiliário (New Business) | frontend | E273 |
| E275 Naval war — Unidade 1: Base e direção | 249 | Fase 6 | Naval war | frontend | — |
| E276 Naval war — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Naval war | frontend | P2, E275 |
| E277 Naval war — Unidade 2: Luz e clima | 250 | Fase 6 | Naval war | frontend | E276 |
| E278 Naval war — Unidade 3: Materiais e modelos | 251 | Fase 6 | Naval war | frontend | E277 |
| E279 Naval war — Unidade 4: Movimento, animação e câmera | 252 | Fase 6 | Naval war | frontend | E278 |
| E280 Naval war — Unidade 5: Efeitos e som | 253 | Fase 6 | Naval war | frontend | E279 |
| E281 Naval war — Unidade 6: Entrada e sala | 254 | Fase 6 | Naval war | backend, frontend | E280 |
| E282 Naval war — Unidade 7: Prova | 255 | Fase 6 | Naval war | frontend | E281 |
| E283 Worms (Artilharia por turnos) — Unidade 1: Base e direção | 256 | Fase 6 | Worms (Artilharia por turnos) | frontend | — |
| E284 Worms (Artilharia por turnos) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Worms (Artilharia por turnos) | frontend | P2, E283 |
| E285 Worms (Artilharia por turnos) — Unidade 2: Luz e clima | 257 | Fase 6 | Worms (Artilharia por turnos) | frontend | E284 |
| E286 Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos | 258 | Fase 6 | Worms (Artilharia por turnos) | frontend | E285 |
| E287 Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera | 259 | Fase 6 | Worms (Artilharia por turnos) | frontend | E286 |
| E288 Worms (Artilharia por turnos) — Unidade 5: Efeitos e som | 260 | Fase 6 | Worms (Artilharia por turnos) | frontend | E287 |
| E289 Worms (Artilharia por turnos) — Unidade 6: Entrada e sala | 261 | Fase 6 | Worms (Artilharia por turnos) | backend, frontend | E288 |
| E290 Worms (Artilharia por turnos) — Unidade 7: Prova | 262 | Fase 6 | Worms (Artilharia por turnos) | frontend | E289 |
| E291 Tetris (Puzzle de encaixe) — Unidade 1: Base e direção | 263 | Fase 6 | Tetris (Puzzle de encaixe) | frontend | — |
| E292 Tetris (Puzzle de encaixe) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Tetris (Puzzle de encaixe) | frontend | P2, E291 |
| E293 Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima | 264 | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E292 |
| E294 Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos | 265 | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E293 |
| E295 Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera | 266 | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E294 |
| E296 Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som | 267 | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E295 |
| E297 Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala | 268 | Fase 6 | Tetris (Puzzle de encaixe) | backend, frontend | E296 |
| E298 Tetris (Puzzle de encaixe) — Unidade 7: Prova | 269 | Fase 6 | Tetris (Puzzle de encaixe) | frontend | E297 |
| E299 Arkanoid (Quebra-blocos) — Unidade 1: Base e direção | 270 | Fase 6 | Arkanoid (Quebra-blocos) | frontend | — |
| E300 Arkanoid (Quebra-blocos) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Arkanoid (Quebra-blocos) | frontend | P2, E299 |
| E301 Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima | 271 | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E300 |
| E302 Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos | 272 | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E301 |
| E303 Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera | 273 | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E302 |
| E304 Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som | 274 | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E303 |
| E305 Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala | 275 | Fase 6 | Arkanoid (Quebra-blocos) | backend, frontend | E304 |
| E306 Arkanoid (Quebra-blocos) — Unidade 7: Prova | 276 | Fase 6 | Arkanoid (Quebra-blocos) | frontend | E305 |
| E307 Guitar hero (Fire Pick) — Unidade 1: Base e direção | 277 | Fase 6 | Guitar hero (Fire Pick) | frontend | — |
| E308 Guitar hero (Fire Pick) — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Guitar hero (Fire Pick) | frontend | P2, E307 |
| E309 Guitar hero (Fire Pick) — Unidade 2: Luz e clima | 278 | Fase 6 | Guitar hero (Fire Pick) | frontend | E308 |
| E310 Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos | 279 | Fase 6 | Guitar hero (Fire Pick) | frontend | E309 |
| E311 Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera | 280 | Fase 6 | Guitar hero (Fire Pick) | frontend | E310 |
| E312 Guitar hero (Fire Pick) — Unidade 5: Efeitos e som | 281 | Fase 6 | Guitar hero (Fire Pick) | frontend | E311 |
| E313 Guitar hero (Fire Pick) — Unidade 6: Entrada e sala | 282 | Fase 6 | Guitar hero (Fire Pick) | backend, frontend | E312 |
| E314 Guitar hero (Fire Pick) — Unidade 7: Prova | 283 | Fase 6 | Guitar hero (Fire Pick) | frontend | E313 |
| E315 Fechar lote 5 | 284 | Fase 6 | plataforma | frontend | — |
| E316 Duelo ao Meio-Dia — Unidade 1: Base e direção | 285 | Fase 6 | Duelo ao Meio-Dia | frontend | — |
| E317 Duelo ao Meio-Dia — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Duelo ao Meio-Dia | frontend | P2, E316 |
| E318 Duelo ao Meio-Dia — Unidade 2: Luz e clima | 286 | Fase 6 | Duelo ao Meio-Dia | frontend | E317 |
| E319 Duelo ao Meio-Dia — Unidade 3: Materiais e modelos | 287 | Fase 6 | Duelo ao Meio-Dia | frontend | E318 |
| E320 Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera | 288 | Fase 6 | Duelo ao Meio-Dia | frontend | E319 |
| E321 Duelo ao Meio-Dia — Unidade 5: Efeitos e som | 289 | Fase 6 | Duelo ao Meio-Dia | frontend | E320 |
| E322 Duelo ao Meio-Dia — Unidade 6: Entrada e sala | 290 | Fase 6 | Duelo ao Meio-Dia | backend, frontend | E321 |
| E323 Duelo ao Meio-Dia — Unidade 7: Prova | 291 | Fase 6 | Duelo ao Meio-Dia | frontend | E322 |
| E324 Relíquias do Vórtice — Unidade 1: Base e direção | 292 | Fase 6 | Relíquias do Vórtice | frontend | — |
| E325 Relíquias do Vórtice — Jogabilidade da ficha: incrementos e lacunas | nova | Fase 6 | Relíquias do Vórtice | frontend | P2, E324 |
| E326 Relíquias do Vórtice — Unidade 2: Luz e clima | 293 | Fase 6 | Relíquias do Vórtice | frontend | E325 |
| E327 Relíquias do Vórtice — Unidade 3: Materiais e modelos | 294 | Fase 6 | Relíquias do Vórtice | frontend | E326 |
| E328 Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera | 295 | Fase 6 | Relíquias do Vórtice | frontend | E327 |
| E329 Relíquias do Vórtice — Unidade 5: Efeitos e som | 296 | Fase 6 | Relíquias do Vórtice | frontend | E328 |
| E330 Relíquias do Vórtice — Unidade 6: Entrada e sala | 297 | Fase 6 | Relíquias do Vórtice | backend, frontend | E329 |
| E331 Relíquias do Vórtice — Unidade 7: Prova | 298 | Fase 6 | Relíquias do Vórtice | frontend | E330 |
| E332 Fechar lote 6 | 299 | Fase 6 | plataforma | frontend | P8 |
| E333 Inventário e interface comum (emulação) | 300 | Fase 7 | plataforma | frontend | — |
| E334 SNES | 301 | Fase 7 | plataforma | frontend | — |
| E335 PS2 | 302 | Fase 7 | plataforma | frontend | — |
| E336 Ponte de inputs | 303 | Fase 7 | plataforma | frontend | — |
| E337 Coop e online na emulação | 304 | Fase 7 | plataforma | frontend | — |
| E338 Aceite de emulação | 305 | Fase 7 | plataforma | frontend | — |
| E339 Telemetria com consentimento | 306 | Fase 8 | plataforma | backend, frontend | — |
| E340 Peso e carga | 307 | Fase 8 | plataforma | frontend | — |
| E341 Teste de carga das salas | 308 | Fase 8 | plataforma | backend, frontend | — |
| E342 QA automatizado | 309 | Fase 8 | plataforma | frontend | — |
| E343 Playtest físico | 310 | Fase 8 | plataforma | frontend | — |
| E344 Validação visual e acessibilidade | 311 | Fase 8 | plataforma | frontend | — |
| E345 Revisão de marcas | 312 | Fase 8 | plataforma | infra | P11 |
| E346 Release seguro | 313 | Fase 8 | plataforma | frontend, infra | — |
| E347 Lançamento da demo | 314 | Fase 8 | plataforma | frontend | P10 |
| E348 Operação contínua | 315 | Fase 8 | plataforma | frontend | — |
| E349 Prova de necessidade e escolha (Godot) | 316 | Fase 9 | plataforma | Godot (novo), frontend | P9 |
| E350 Protótipo no PC Lugia (Godot) | 317 | Fase 9 | plataforma | Godot (novo), frontend | — |
| E351 Ponte com a sala (Godot) | 318 | Fase 9 | plataforma | Godot (novo), frontend | — |
| E352 Linha de produção de modelos (Godot) | 319 | Fase 9 | plataforma | Godot (novo), frontend | — |
| E353 Distribuição (Godot) | 320 | Fase 9 | plataforma | Godot (novo), frontend | P9 |

**Ordem e paralelismo:** as fases andam em ordem, mas a Fase 7 (emulação) pode correr como frente compartilhada a partir da Fase 2, e a Fase 9 só abre se a etapa 349 provar a necessidade. Dentro de cada jogo, as etapas andam em sequência; no máximo duas frentes de jogos e uma compartilhada ao mesmo tempo. Divisão do trabalho: Bento nos jogos e no Wilddraw, Helena na plataforma e nas specs ([divisao-do-trabalho.md](../plano-unificado/divisao-do-trabalho.md)).

**Código que já está na develop (30/12/2026):** estas etapas têm código integrado. Código presente não basta para marcar: depois da aprovação do plano, cada uma é conferida contra o conteúdo da etapa e só é marcada como concluída quando o Nicolas confirmar no ar. Os PRs de frontend foram fechados sem merge individual e entraram pela consolidação frontend #481 (merge a2fa7c3); o PR que conta como mesclado é o #481, e o PR-fonte fica junto para rastrear. O Kart e o Wilddraw integrais seguem por partes e não contam como entregues só pela parte que está no #481.

- E007 Inventário dos 33 jogos e emuladores: mesclado: infra #443.
- E012 Renderizador comum: mesclado pelo frontend #481 (PR-fonte: frontend #453).
- E013 Qualidade em 4 níveis: mesclado pelo frontend #481 (PR-fonte: frontend #454).
- E014 Pós-processamento: mesclado pelo frontend #481 (PR-fonte: frontend #455).
- E015 Luz e céu: mesclado pelo frontend #481 (PR-fonte: frontend #456).
- E016 Materiais procedurais: mesclado pelo frontend #481 (PR-fonte: frontend #475).
- E017 Modelos: mesclado pelo frontend #481 (PR-fonte: frontend #476).
- E018 Terreno, estruturas e física: mesclado pelo frontend #481 (PR-fonte: frontend #472).
- E019 Personagens e animação: mesclado pelo frontend #481 (PR-fonte: frontend #474).
- E020 Partículas e efeitos: mesclado pelo frontend #481 (PR-fonte: frontend #473).
- E021 Som original: mesclado pelo frontend #481 (PR-fonte: frontend #459).
- E022 Rig de câmera: mesclado pelo frontend #481 (PR-fonte: frontend #457).
- E024 Medidor de desempenho: mesclado pelo frontend #481 (PR-fonte: frontend #458).
- E026 Kit empacotado: mesclado pelo frontend #481 (PR-fonte: frontend #477).
- E027 NordInput: mesclado pelo frontend #481 (PR-fonte: frontend #478).
- E028 Hub de dispositivos: mesclado pelo frontend #481 (PR-fonte: frontend #460).
- E029 Canal direto: mesclado pelo frontend #481 (PR-fonte: frontend #462).
- E030 Diagnóstico de latência: mesclado pelo frontend #481 (PR-fonte: frontend #461).
- E035 Preferências e acessibilidade: mesclado pelo frontend #481 (PR-fonte: frontend #463).
- E038 Contrato de sessão: mesclado: infra #445 (contrato v1).
- E040 Entrar por link: mesclado pelo frontend #481 (PR-fonte: frontend #464).
- E044 Tempo real: mesclado pelo frontend #481 (PR-fonte: frontend #465).
- E047 Espectador: mesclado: backend #274 e infra #447.
- E339 Telemetria com consentimento: mesclado pelo frontend #481 (PR-fonte: frontend #467).
- E340 Peso e carga: mesclado pelo frontend #481 (PR-fonte: frontend #468).
- E341 Teste de carga das salas: mesclado: backend #275.
- E342 QA automatizado: mesclado pelo frontend #481 (PR-fonte: frontend #470).
- E346 Release seguro: mesclado pelo frontend #481 (PR-fonte: frontend #471).

**Backend na develop (30/12/2026):** os backend #274 e #275 foram mesclados, mas o pipeline da develop falhou depois do #277 (consultas do Marketing fora do CQRS). O hotfix backend #278 está aberto. Até ele entrar e o deploy passar, nada do backend está no ar.

## E001 — Congelar e publicar a base

**Congelar e publicar a base** — Copa de Natal (branch local/arqueiros-hub) em PRs por jogo corrigido, com qa/DECISOES-COPA-NATAL.md; worktrees conferidos contra o develop; mudanças de Natal do Kart no GitHub. Aceite: nada importante só no localhost; testes verdes; status real de #407, #427 e PRs do Bluetooth anotado

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 1** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P12 (Copa de Natal e base congelada) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada importante só no localhost; testes verdes; status real de #407, #427 e PRs do Bluetooth anotado.

## E002 — Skill de jogos no develop

**Skill de jogos no develop** — #379 mesclado; #381 conciliado com ele; pasta GameDev no lugar definitivo. Aceite: skill no develop; pasta movida (decisão do Nicolas sobre #381 e o local D)

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 2** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P13 (local da skill e da pasta GameDev) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** skill no develop; pasta movida (decisão do Nicolas sobre #381 e o local D).

## E003 — RN-01 e orçamento de peso

**RN-01 e orçamento de peso** — Manter a regra ou revisão estreita (asset gerado pela equipe, com orçamento, licença, cache e fallback); sugestão de até 8 MB por jogo e 2 MB novos por etapa. Aceite: decisão registrada na policy (decisão do Nicolas)

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 3** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P3 (RN-01 e orçamento de peso) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** decisão registrada na policy (decisão do Nicolas).

## E004 — Nomes SPEC-37

**Nomes SPEC-37** — Redline, Gridlock, Trench com subtítulo, troca do Arka-Nord; #407 levado ao develop sem trocar IDs. Aceite: nomes no catálogo (decisão do Nicolas)

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 4** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P4 (nomes da SPEC-37) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nomes no catálogo (decisão do Nicolas).

## E005 — Origem e licença dos ativos

**Origem e licença dos ativos** — Registro de procedência de capa, textura, animação e áudio; remoção do que não tem origem. Aceite: nenhum ativo sem origem

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 5** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhum ativo sem origem.

## E006 — APK 1.1.0.2 do controle Bluetooth

**APK 1.1.0.2 do controle Bluetooth** — Segredos da keystore ou geração fora do GitHub; teste de delay no aparelho. Aceite: delay medido em ms; nenhum APK antigo com rótulo novo

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 6** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** colocar os segredos da keystore nos secrets do repositório do frontend, ou gerar o APK fora do GitHub. Conferir: o job do APK assina sem erro. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Conferido (31/12, zzNICK):** os segredos `NORDTOOL_KEYSTORE_BASE64` e `NORDTOOL_KEYSTORE_SENHA` já estão no frontend desde a troca de chave de 28/12: o job "APK assinado" rodou com sucesso na branch `feature-controle-bluetooth-v4` em 28/12, com a conferência do certificado passando. Falta só o aceite: medir o delay em ms no aparelho.

**Aceite:** delay medido em ms; nenhum APK antigo com rótulo novo.

> **Bloqueio E006, conferido em 31/12:** o frontend Develop `73c8d93` declara `versionName 1.2.0.1` e `versionCode 23` em `android/app/build.gradle`, posteriores ao rótulo original 1.1.0.2. Não fabricar rótulo antigo nem mexer no keystore/APK de Desktop (SPEC-40). Bluetooth #427 foi integrado; medir latência em ms no aparelho físico com o APK assinado efetivamente instalado e registrar a versão real. Aceite não comprovado; seguir as independentes.

## E007 — Inventário dos 33 jogos e emuladores

**Inventário dos 33 jogos e emuladores** — Matriz de modos, vagas, bots, entradas, câmera, rede, 2D ou 3D real; ocultos marcados. Aceite: matriz no painel; nomes como Apex Run ligados ao ID certo

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 7** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** matriz no painel; nomes como Apex Run ligados ao ID certo.

## E008 — Aparelhos de referência

**Aparelhos de referência** — PC Lugia, POCO X7 Pro, Android fraco, tablet; iOS só se houver suporte. Aceite: lista fechada (Nicolas confirma o Android fraco)

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 8** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P6 (Android fraco de referência) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lista fechada (Nicolas confirma o Android fraco).

## E009 — Linha de base

**Linha de base** — 5 capturas por jogo na mesma semente; benchmark de render, RAM, tamanho, rede, temperatura e tempo até jogar. Aceite: pasta 'antes' completa

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 9** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pasta 'antes' completa.

> **Limite E009:** a pasta antes só fecha com as 5 capturas por jogo e as medições previstas, incluindo aparelho real/temperatura/rede. A preparação no PC e os perfis simulados não substituem POCO, tablet e Android antigo. Não marcar concluída antes disso; E010 é independente.

## E010 — Painel de aceite x/320 (vigente: x/353)

**Painel de aceite x/320** — Painel versionado com dono, dependência, evidência, teste, rollback e os três números por jogo. Aceite: 0/320 publicado

**Fase:** Fase 0 (Base limpa e medida). **Era a etapa 10** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** 0/320 publicado. O contador vigente é x/353; o 0/320 é a numeração de origem.

## E011 — Direção de arte por família

**Direção de arte por família** — Três camadas (portal, jogo, cenário e personagem); pranchas de luz por faixa. Aceite: comparação lado a lado com os prints escolhidos

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 11** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** comparação lado a lado com os prints escolhidos.

## E012 — Renderizador comum

**Renderizador comum** — Sombras suaves, ACES, sRGB, resolução adaptativa. Aceite: cena de teste usa uma função só

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 12** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cena de teste usa uma função só.

## E013 — Qualidade em 4 níveis

**Qualidade em 4 níveis** — Baixa, Média, Alta automáticas pelos 3 primeiros segundos; Ultra manual; salvo por aparelho. Aceite: celular desce sozinho; conteúdo nunca cortado antes de efeito

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 13** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** celular desce sozinho; conteúdo nunca cortado antes de efeito.

## E014 — Pós-processamento

**Pós-processamento** — Bloom, antisserrilhado, oclusão, vinheta, DOF leve, motion blur opcional, cor por preset. Aceite: 60 fps no POCO com pós ligado

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 14** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** 60 fps no POCO com pós ligado.

## E015 — Luz e céu

**Luz e céu** — 5 presets procedurais com céu por shader. Aceite: os 5 na cena de teste

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 15** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** os 5 na cena de teste.

## E016 — Materiais procedurais

**Materiais procedurais** — Madeira, couro, tecido, metal, pedra, vidro e água, via Material Maker. Aceite: cena sem superfície lisa padrão

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 16** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cena sem superfície lisa padrão.

## E017 — Modelos

**Modelos** — Carregador .glb (Draco ou Meshopt, KTX2, cache, limite) desligado até a etapa 3; geometria modular com LOD e instâncias. Aceite: peso medido; meshoptimizer onde houver malha

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 17** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** peso medido; meshoptimizer onde houver malha.

## E018 — Terreno, estruturas e física

**Terreno, estruturas e física** — FastNoiseLite com semente, colisão e navmesh; Jolt e Recast onde se justificam. Aceite: teste de colisão independe da aparência

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 18** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** teste de colisão independe da aparência.

## E019 — Personagens e animação

**Personagens e animação** — Rig articulado, antecipação, impacto, recuperação, contato de pés e mãos. Aceite: ciclo de andar, correr, atacar e morrer no piloto

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 19** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ciclo de andar, correr, atacar e morrer no piloto.

## E020 — Partículas e efeitos

**Partículas e efeitos** — Effekseer com fallback: poeira, faísca, fumaça, chuva, água, explosão, confete. Aceite: limite adaptativo por qualidade

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 20** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** limite adaptativo por qualidade.

## E021 — Som original

**Som original** — Biblioteca de sons próprios, mistura por estado, volume separado, sem música irritante. Aceite: nenhuma melodia de terceiros

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 21** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhuma melodia de terceiros.

## E022 — Rig de câmera

**Rig de câmera** — Tremor, zoom de chefão, FOV com velocidade, transição sem corte seco. Aceite: troca de cenário sem tela preta

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 22** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** troca de cenário sem tela preta.

## E023 — HUD e UI padrão

**HUD e UI padrão** — Fonte, botões para toque e controle, foco de gamepad, painel sem rolagem. Aceite: checklist de UI no piloto

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 23** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** checklist de UI no piloto.

## E024 — Medidor de desempenho

**Medidor de desempenho** — fps e chamadas de desenho num canto, em modo de teste. Aceite: números visíveis no PC e no celular

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 24** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** números visíveis no PC e no celular.

## E025 — Prints automáticos

**Prints automáticos** — Script das 5 capturas e comparação em CI. Aceite: regressão visual aparece no CI

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 25** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** regressão visual aparece no CI.

## E026 — Kit empacotado

**Kit empacotado** — Perfis, fallback, lazy loading, limpeza; uso documentado na skill. Aceite: cena de teste completa no PC e Baixa sozinha no celular

**Fase:** Fase 1 (Kit visual comum, NordRender). **Era a etapa 26** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cena de teste completa no PC e Baixa sozinha no celular.

## E027 — NordInput

**NordInput** — Uma abstração para teclado, gamepad, toque e celular: mover, A, B, pausa por vaga. Aceite: piloto jogável nos 4 meios sem código específico

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 27** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** piloto jogável nos 4 meios sem código específico.

**Prioridade de Nicolas (01/01 22h22 BRT):** ampliar para navegação global NordTool e joystick flutuante, conforme spec.md E027. Partes pequenas: 1) fonte de modalidade/hot-swap e navegação global espacial com isolamento dos jogos/modais; 2) joystick dinâmico comum (raio, zona morta, pointerId, cancelamento, guia), integrar na tela do jogo e QR; 3) migrar controles especiais e validar teclado, touch, gamepad, físico separado. Testar troca de entrada sem recarga, foco/voltar/confirmar em menu, modal/lista/formulário, reversão e multitouch. Não declarar cobertura universal sem verificar os módulos e os controles especiais.

## E028 — Hub de dispositivos

**Hub de dispositivos** — Identidade estável por sessão, remapeamento salvo, deadzone, curvas, vibração. Aceite: dois controles trocam de ordem sem trocar vagas

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 28** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** dois controles trocam de ordem sem trocar vagas.

**Ampliação:** hot-swap contínuo e prioridade por entrada ativa; identidade por vaga não muda com alteração de índice ou desconexão. D-pad/analógico esquerdo para navegação; direito só em jogos que o usam, independente.

## E029 — Canal direto

**Canal direto** — Comandos pelo WebRTC do Espelho, sem reenvio e com sequência; último estado coalescido; WebSocket de reserva. Aceite: atraso cai em jogo rápido

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 29** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** atraso cai em jogo rápido.

## E030 — Diagnóstico de latência

**Diagnóstico de latência** — Ida e volta por vaga, fps e perfil na pausa; aviso na sala acima de 50 ms. Aceite: atraso visível por controle

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 30** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** atraso visível por controle.

## E031 — Celular por QR

**Celular por QR** — Página leve sem instalar, layout do jogo sozinho, mão privada, eixos independentes e neutro ao soltar. Aceite: Truco com a mão só no celular da vaga

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 31** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Truco com a mão só no celular da vaga.

## E032 — App Android como controle Bluetooth

**App Android como controle Bluetooth** — v4 com delay corrigido (#427, infra #380; PRs #411 e #412 a conferir) como mais uma vaga. Aceite: delay medido no aparelho

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 32** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** delay medido no aparelho.

## E033 — Multitap local

**Multitap local** — Apertar A ou Start entra; até 8 vagas; cores e nomes automáticos; completar com bots opcional. Aceite: 4 controles e 2 celulares na mesma tela em até 10 s

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 33** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** 4 controles e 2 celulares na mesma tela em até 10 s.

**Ampliação (Nicolas 01/01 22h22):** detectar entradas ativas, configurar automaticamente fluxo, HUD e bindings de uma para até oito vagas, com entrada segura por janela do modo e sem roubo de vaga/reinício. Teste real de reconexão e controle físico separado de fixture.

## E034 — Telas

**Telas** — Compartilhada, privada e híbrida; split opcional de 2 a 4 na TV. Aceite: Four Colors, Arkanoid e Kart com 2 telas

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 34** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Four Colors, Arkanoid e Kart com 2 telas.

## E035 — Preferências e acessibilidade

**Preferências e acessibilidade** — Áudio separado, vibração, texto grande, daltonismo, menos flash e movimento, navegação sem mouse. Aceite: perfil salvo por conta e aparelho

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 35** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** perfil salvo por conta e aparelho.

**Ampliação E027/E028:** modalidade ativa global sem recarregar, prompts, alvos touch, foco visível, preferência do joystick flutuante (DynamicOrigin, tamanho, deadzone, opacidade), teclado nativo e navegação assistida através de modais sem capturar inputs de texto.

## E036 — Salvar e retomar

**Salvar e retomar** — Esquema versionado, proteção contra corrupção, aviso offline. Aceite: pausar, sair, voltar e recarregar sem perder

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 36** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pausar, sair, voltar e recarregar sem perder.

## E037 — Fim de partida

**Fim de partida** — Vencedor, placar, revanche em 1 botão, mesma turma para a próxima. Aceite: igual nos pilotos

**Fase:** Fase 2 (Entrada e multitap local). **Era a etapa 37** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** igual nos pilotos.

## E038 — Contrato de sessão

**Contrato de sessão** — Protocolo versionado, vagas, autoridade, espectador; adaptadores por gênero. Aceite: nenhuma sala duplicada dentro de um jogo

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 38** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhuma sala duplicada dentro de um jogo.

## E039 — Salas que não somem

**Salas que não somem** — Estado da sala fora da memória do servidor. Aceite: sala sobrevive a reinício e nova versão

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 39** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P7 (onde guardar o estado das salas) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** pendente
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** sala sobrevive a reinício e nova versão.

## E040 — Entrar por link

**Entrar por link** — Link para WhatsApp e QR; código de 4 letras de reserva; convidado só com apelido e avatar. Aceite: convidado em até 3 interações

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 40** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** convidado em até 3 interações.

## E041 — Lista de salas e amigos

**Lista de salas e amigos** — Salas ativas, ocupação, latência, filtros por modo e versão. Aceite: entrar direto da lista

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 41** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** entrar direto da lista.

## E042 — Ciclo de vida

**Ciclo de vida** — Reconectar na mesma vaga, host transferível, sala vazia encerra em 5 min. Aceite: nenhum estado preso depois de falha

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 42** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nenhum estado preso depois de falha.

## E043 — Turnos e informação privada

**Turnos e informação privada** — Servidor valida vez e ação; mensagem pública nunca leva mão nem frota. Aceite: pacote de terceiros sem carta secreta

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 43** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pacote de terceiros sem carta secreta.

## E044 — Tempo real

**Tempo real** — Input por tick, interpolação, predição e reconciliação; host casual não alimenta ranking. Aceite: Kart e Krunker fluidos com 100 ms

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 44** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Kart e Krunker fluidos com 100 ms.

## E045 — Conexão entre redes

**Conexão entre redes** — Servidor TURN, se o teste mostrar necessidade (decisão do Nicolas sobre custo). Aceite: partida entre duas redes que não abria

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 45** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P5 (custo do servidor TURN) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Ajuste (31/12, zzNICK):** pela P5, sem servidor TURN e sem custo novo: STUN público e gratuito para a conexão direta e, quando ela não abrir, as jogadas passam pelo WebSocket do backend atual. O teste do aceite mede quantas partidas usam esse caminho.

**Aceite:** partida entre duas redes que não abria.

## E046 — Presença e bots

**Presença e bots** — Vaga reservada 60 s com bot; nome e progresso preservados. Aceite: derrubar o Wi-Fi não derruba a partida

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 46** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** derrubar o Wi-Fi não derruba a partida.

## E047 — Espectador

**Espectador** — Quem chega assiste e entra na rodada seguinte. Aceite: entrada sem dessincronia

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 47** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** entrada sem dessincronia.

## E048 — Segurança e economia

**Segurança e economia** — Limite de taxa, denúncia, sessão única, economia do Wilddraw no servidor. Aceite: saldo do cliente nunca aceito

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 48** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** saldo do cliente nunca aceito.

## E049 — Piloto de rede

**Piloto de rede** — Four Colors, Bombardeio, Kart e Wilddraw com atraso de 50, 100 e 200 ms, perda de 1% e 5%; 8 celulares na mesma sala; Truco entre duas casas. Aceite: abaixo de 50 ms na sala; Truco sem cair

**Fase:** Fase 3 (Multiplayer online). **Era a etapa 49** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** abaixo de 50 ms na sala; Truco sem cair.

## E050 — Prova comparativa curta

**Prova comparativa curta** — Uma cena do Wilddraw e uma pista do Kart com o kit; alternativa ao Three.js só se necessário; mesma semente no aparelho fraco. Aceite: relatório com captura, tempo de quadro, latência e memória; jogo segue jogável

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Era a etapa 50** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** relatório com captura, tempo de quadro, latência e memória; jogo segue jogável.

## E051 — Nord Kart Deluxe — Unidade 1: Base e direção

**Nord Kart Deluxe — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: trabalho de Natal da Helena; corrigir bots que não terminam o Grande Prêmio.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Era a etapa 51** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: trabalho de Natal da Helena; corrigir bots que não terminam o Grande Prêmio.

## E052 — Nord Kart Deluxe — Jogabilidade da ficha: incrementos e lacunas

**Nord Kart Deluxe — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E053 — Nord Kart Deluxe — Unidade 2: Luz e clima

**Nord Kart Deluxe — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Era a etapa 52** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E054 — Nord Kart Deluxe — Unidade 3: Materiais e modelos

**Nord Kart Deluxe — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Era a etapa 53** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E055 — Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera

**Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Era a etapa 54** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E056 — Nord Kart Deluxe — Unidade 5: Efeitos e som

**Nord Kart Deluxe — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Era a etapa 55** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit.

## E057 — Nord Kart Deluxe — Unidade 6: Entrada e sala

**Nord Kart Deluxe — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Era a etapa 56** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

## E058 — Nord Kart Deluxe — Unidade 7: Prova

**Nord Kart Deluxe — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Nord Kart Deluxe. **Era a etapa 57** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.

## E059 — Wilddraw (Arqueiros) — Unidade 1: Base e direção

**Wilddraw (Arqueiros) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: questionário, 20 biomas, 220 mobs, 660 animações, 100 poderes; nada de recomeçar.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Era a etapa 58** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: questionário, 20 biomas, 220 mobs, 660 animações, 100 poderes; nada de recomeçar.

## E060 — Wilddraw (Arqueiros) — Unidade 2: Luz e clima

**Wilddraw (Arqueiros) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Era a etapa 59** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E061 — Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos

**Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Era a etapa 60** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E062 — Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera

**Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Era a etapa 61** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E063 — Wilddraw (Arqueiros) — Unidade 5: Efeitos e som

**Wilddraw (Arqueiros) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Era a etapa 62** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz.

## E064 — Wilddraw (Arqueiros) — Unidade 6: Entrada e sala

**Wilddraw (Arqueiros) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Era a etapa 63** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

## E065 — Wilddraw (Arqueiros) — Conferência visual (checklist)

**Wilddraw (Arqueiros) — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** todos os itens marcados sim.

## E066 — Wilddraw (Arqueiros) — Unidade 7: Prova

**Wilddraw (Arqueiros) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Wilddraw (Arqueiros). **Era a etapa 64** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.

## E067 — Four Colors (UNO) — Unidade 1: Base e direção

**Four Colors (UNO) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: regra Espelhinho, distribuição uma por uma, modos clássico, caótico e rápido.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Era a etapa 65** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: regra Espelhinho, distribuição uma por uma, modos clássico, caótico e rápido.

## E068 — Four Colors (UNO) — Unidade 2: Luz e clima

**Four Colors (UNO) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Era a etapa 66** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E069 — Four Colors (UNO) — Unidade 3: Materiais e modelos

**Four Colors (UNO) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Era a etapa 67** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E070 — Four Colors (UNO) — Unidade 4: Movimento, animação e câmera

**Four Colors (UNO) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Era a etapa 68** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E071 — Four Colors (UNO) — Unidade 5: Efeitos e som

**Four Colors (UNO) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Era a etapa 69** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado.

## E072 — Four Colors (UNO) — Unidade 6: Entrada e sala

**Four Colors (UNO) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Era a etapa 70** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

## E073 — Four Colors (UNO) — Conferência visual (checklist)

**Four Colors (UNO) — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** todos os itens marcados sim.

## E074 — Four Colors (UNO) — Unidade 7: Prova

**Four Colors (UNO) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Jogo:** Four Colors (UNO). **Era a etapa 71** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão.

## E075 — Teste de festa

**Teste de festa** — 4 controles e 2 celulares no Wilddraw e no Four Colors, cronometrando a entrada. Aceite: cada pessoa jogando em até 10 s

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Era a etapa 72** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** cada pessoa jogando em até 10 s.

## E076 — Fechar o piloto

**Fechar o piloto** — Relatório com antes e depois, velocidade medida por unidade, primeira estimativa de prazo. Aceite: visual aprovado e lotes liberados (decisão do Nicolas)

**Fase:** Fase 4 (Pilotos: Nord Kart, Wilddraw e Four Colors). **Era a etapa 73** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** visual aprovado e lotes liberados (decisão do Nicolas).

## E077 — Biblioteca e navegação

**Biblioteca e navegação** — Filtros por gênero, jogadores, online ou offline; favoritos, recentes e continuar; sem overflow. Aceite: achar e abrir um jogo sem instrução no PC, celular e tablet

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 74** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** achar e abrir um jogo sem instrução no PC, celular e tablet.

## E078 — Home com destaques

**Home com destaques** — Carrossel com vídeo curto de cada jogo, gerado das capturas. Aceite: Jogar agora em 1 toque da home

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 75** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Jogar agora em 1 toque da home.

## E079 — Jogar agora e Jogar com amigos

**Jogar agora e Jogar com amigos** — Um botão cria a sala com QR e link; opções avançadas opcionais. Aceite: dono em 2 cliques; convidado em até 3 interações; até 10 s

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 76** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** dono em 2 cliques; convidado em até 3 interações; até 10 s.

## E080 — Saguão em grupo

**Saguão em grupo** — Votação do próximo jogo, times automáticos, Pronto e contagem. Aceite: turma troca de jogo sem voltar ao menu

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 77** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** turma troca de jogo sem voltar ao menu.

## E081 — Tutorial de 15 segundos

**Tutorial de 15 segundos** — Demonstração curta dos comandos, repetida no controle. Aceite: presente nos pilotos

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 78** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** presente nos pilotos.

## E082 — Perfil e avatar

**Perfil e avatar** — Nome, cor, avatar cartoon no padrão do Wilddraw, vitórias por jogo. Aceite: avatar igual em todos os jogos

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 79** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** avatar igual em todos os jogos.

## E083 — Progresso

**Progresso** — XP de todos os jogos e conquistas, guardados entre sessões. Aceite: progresso volta depois de fechar o app

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 80** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** progresso volta depois de fechar o app.

## E084 — Copa e torneio

**Copa e torneio** — Chaveamento automático, placar geral da noite, histórico da Copa guardado. Aceite: noite de jogos sem planilha

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 81** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** noite de jogos sem planilha.

## E085 — Ranking, missões e Diário

**Ranking, missões e Diário** — 1 tentativa por dia, antifraude básico, só resultado validado conta. Aceite: ranking no backend; treino não pontua

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 82** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ranking no backend; treino não pontua.

## E086 — Teste de primeira vez

**Teste de primeira vez** — 4 pessoas que nunca usaram o NordGames entram numa partida. Aceite: cada uma em até 10 s, num teste com o Nicolas

**Fase:** Fase 5 (Experiência da plataforma). **Era a etapa 83** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** cada uma em até 10 s, num teste com o Nicolas.

## E087 — Fast and Furious — Unidade 1: Base e direção

**Fast and Furious — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Fuga, Entrega, Derby e Corrida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Era a etapa 84** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Fuga, Entrega, Derby e Corrida.

## E088 — Fast and Furious — Jogabilidade da ficha: incrementos e lacunas

**Fast and Furious — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E089 — Fast and Furious — Unidade 2: Luz e clima

**Fast and Furious — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Era a etapa 85** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E090 — Fast and Furious — Unidade 3: Materiais e modelos

**Fast and Furious — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Era a etapa 86** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E091 — Fast and Furious — Unidade 4: Movimento, animação e câmera

**Fast and Furious — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Era a etapa 87** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E092 — Fast and Furious — Unidade 5: Efeitos e som

**Fast and Furious — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Era a etapa 88** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer.

## E093 — Fast and Furious — Unidade 6: Entrada e sala

**Fast and Furious — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Era a etapa 89** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

## E094 — Fast and Furious — Unidade 7: Prova

**Fast and Furious — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fast and Furious. **Era a etapa 90** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.

## E095 — Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção

**Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Micro-Pistas, checkpoints, turbo, séries.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Era a etapa 91** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Micro-Pistas, checkpoints, turbo, séries.

## E096 — Fórmula 1 (Nord Grand Prix) — Jogabilidade da ficha: incrementos e lacunas

**Fórmula 1 (Nord Grand Prix) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E097 — Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima

**Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Era a etapa 92** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E098 — Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos

**Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Era a etapa 93** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E099 — Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera

**Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Era a etapa 94** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E100 — Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som

**Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Era a etapa 95** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4.

## E101 — Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala

**Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Era a etapa 96** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

## E102 — Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova

**Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fórmula 1 (Nord Grand Prix). **Era a etapa 97** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.

## E103 — Space Run — Unidade 1: Base e direção

**Space Run — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Corrida, Asteroides, Coleta, inércia e gravidade.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Era a etapa 98** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Corrida, Asteroides, Coleta, inércia e gravidade.

## E104 — Space Run — Jogabilidade da ficha: incrementos e lacunas

**Space Run — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E105 — Space Run — Unidade 2: Luz e clima

**Space Run — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Era a etapa 99** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E106 — Space Run — Unidade 3: Materiais e modelos

**Space Run — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Era a etapa 100** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E107 — Space Run — Unidade 4: Movimento, animação e câmera

**Space Run — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Era a etapa 101** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E108 — Space Run — Unidade 5: Efeitos e som

**Space Run — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Era a etapa 102** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores.

## E109 — Space Run — Unidade 6: Entrada e sala

**Space Run — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Era a etapa 103** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

## E110 — Space Run — Unidade 7: Prova

**Space Run — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Space Run. **Era a etapa 104** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.

## E111 — Tank war — Unidade 1: Base e direção

**Tank war — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: ricochete, muros destrutíveis, minas, Times.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Era a etapa 105** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: ricochete, muros destrutíveis, minas, Times.

## E112 — Tank war — Jogabilidade da ficha: incrementos e lacunas

**Tank war — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E113 — Tank war — Unidade 2: Luz e clima

**Tank war — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Era a etapa 106** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E114 — Tank war — Unidade 3: Materiais e modelos

**Tank war — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Era a etapa 107** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E115 — Tank war — Unidade 4: Movimento, animação e câmera

**Tank war — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Era a etapa 108** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E116 — Tank war — Unidade 5: Efeitos e som

**Tank war — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Era a etapa 109** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras.

## E117 — Tank war — Unidade 6: Entrada e sala

**Tank war — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ricochetes auditados com 8 jogadores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Era a etapa 110** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ricochetes auditados com 8 jogadores.

## E118 — Tank war — Unidade 7: Prova

**Tank war — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ricochetes auditados com 8 jogadores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tank war. **Era a etapa 111** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: ricochetes auditados com 8 jogadores.

## E119 — 1945 — Unidade 1: Base e direção

**1945 — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: três naves, setores, Copa, multiplicadores.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Era a etapa 112** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: três naves, setores, Copa, multiplicadores.

## E120 — 1945 — Jogabilidade da ficha: incrementos e lacunas

**1945 — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E121 — 1945 — Unidade 2: Luz e clima

**1945 — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Era a etapa 113** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E122 — 1945 — Unidade 3: Materiais e modelos

**1945 — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Era a etapa 114** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E123 — 1945 — Unidade 4: Movimento, animação e câmera

**1945 — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Era a etapa 115** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E124 — 1945 — Unidade 5: Efeitos e som

**1945 — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Era a etapa 116** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax.

## E125 — 1945 — Unidade 6: Entrada e sala

**1945 — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Era a etapa 117** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

## E126 — 1945 — Unidade 7: Prova

**1945 — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** 1945. **Era a etapa 118** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.

## E127 — Fechar lote 1

**Fechar lote 1** — Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Era a etapa 119** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E128 — Call of zombie (Last Horde) — Unidade 1: Base e direção

**Call of zombie (Last Horde) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: FPS local, três cenários, ondas, barricadas, colosso.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Era a etapa 120** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: FPS local, três cenários, ondas, barricadas, colosso.

## E129 — Call of zombie (Last Horde) — Jogabilidade da ficha: incrementos e lacunas

**Call of zombie (Last Horde) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E130 — Call of zombie (Last Horde) — Unidade 2: Luz e clima

**Call of zombie (Last Horde) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Era a etapa 121** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E131 — Call of zombie (Last Horde) — Unidade 3: Materiais e modelos

**Call of zombie (Last Horde) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Era a etapa 122** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E132 — Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera

**Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Era a etapa 123** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E133 — Call of zombie (Last Horde) — Unidade 5: Efeitos e som

**Call of zombie (Last Horde) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Era a etapa 124** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam.

## E134 — Call of zombie (Last Horde) — Unidade 6: Entrada e sala

**Call of zombie (Last Horde) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Era a etapa 125** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

## E135 — Call of zombie (Last Horde) — Unidade 7: Prova

**Call of zombie (Last Horde) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Call of zombie (Last Horde). **Era a etapa 126** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.

## E136 — Krunker (Pixel Shot) — Unidade 1: Base e direção

**Krunker (Pixel Shot) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: mata-mata, captura, colina, velocidade arcade.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Era a etapa 127** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: mata-mata, captura, colina, velocidade arcade.

## E137 — Krunker (Pixel Shot) — Jogabilidade da ficha: incrementos e lacunas

**Krunker (Pixel Shot) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E138 — Krunker (Pixel Shot) — Unidade 2: Luz e clima

**Krunker (Pixel Shot) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Era a etapa 128** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E139 — Krunker (Pixel Shot) — Unidade 3: Materiais e modelos

**Krunker (Pixel Shot) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Era a etapa 129** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E140 — Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera

**Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Era a etapa 130** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E141 — Krunker (Pixel Shot) — Unidade 5: Efeitos e som

**Krunker (Pixel Shot) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Era a etapa 131** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite.

## E142 — Krunker (Pixel Shot) — Unidade 6: Entrada e sala

**Krunker (Pixel Shot) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: competitivo só com comando validado no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Era a etapa 132** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: competitivo só com comando validado no servidor.

## E143 — Krunker (Pixel Shot) — Unidade 7: Prova

**Krunker (Pixel Shot) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: competitivo só com comando validado no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Krunker (Pixel Shot). **Era a etapa 133** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: competitivo só com comando validado no servidor.

## E144 — Big Boss (Great Colossus) — Unidade 1: Base e direção

**Big Boss (Great Colossus) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, competitivo, Boss Rush.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Era a etapa 134** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, competitivo, Boss Rush.

## E145 — Big Boss (Great Colossus) — Jogabilidade da ficha: incrementos e lacunas

**Big Boss (Great Colossus) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E146 — Big Boss (Great Colossus) — Unidade 2: Luz e clima

**Big Boss (Great Colossus) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Era a etapa 135** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E147 — Big Boss (Great Colossus) — Unidade 3: Materiais e modelos

**Big Boss (Great Colossus) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Era a etapa 136** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E148 — Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera

**Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Era a etapa 137** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E149 — Big Boss (Great Colossus) — Unidade 5: Efeitos e som

**Big Boss (Great Colossus) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Era a etapa 138** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara.

## E150 — Big Boss (Great Colossus) — Unidade 6: Entrada e sala

**Big Boss (Great Colossus) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Era a etapa 139** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

## E151 — Big Boss (Great Colossus) — Unidade 7: Prova

**Big Boss (Great Colossus) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Big Boss (Great Colossus). **Era a etapa 140** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.

## E152 — Fechar lote 2

**Fechar lote 2** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Era a etapa 141** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E153 — Bombas (Bombardeio) — Unidade 1: Base e direção

**Bombas (Bombardeio) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: cruz da explosão, reação em cadeia, 9 fases e 3 chefes.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Era a etapa 142** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: cruz da explosão, reação em cadeia, 9 fases e 3 chefes.

## E154 — Bombas (Bombardeio) — Unidade 2: Luz e clima

**Bombas (Bombardeio) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Era a etapa 143** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E155 — Bombas (Bombardeio) — Unidade 3: Materiais e modelos

**Bombas (Bombardeio) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Era a etapa 144** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E156 — Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera

**Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Era a etapa 145** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E157 — Bombas (Bombardeio) — Unidade 5: Efeitos e som

**Bombas (Bombardeio) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Era a etapa 146** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4.

## E158 — Bombas (Bombardeio) — Unidade 6: Entrada e sala

**Bombas (Bombardeio) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Era a etapa 147** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

## E159 — Bombas (Bombardeio) — Conferência visual (checklist)

**Bombas (Bombardeio) — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** todos os itens marcados sim.

## E160 — Bombas (Bombardeio) — Unidade 7: Prova

**Bombas (Bombardeio) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Bombas (Bombardeio). **Era a etapa 148** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: 8 participantes, explosões simultâneas sem perder input.

## E161 — Splef (Splef Paf) — Unidade 1: Base e direção

**Splef (Splef Paf) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: queda, Sumô, três camadas, dash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Era a etapa 149** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: queda, Sumô, três camadas, dash.

## E162 — Splef (Splef Paf) — Jogabilidade da ficha: incrementos e lacunas

**Splef (Splef Paf) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E163 — Splef (Splef Paf) — Unidade 2: Luz e clima

**Splef (Splef Paf) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Era a etapa 150** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E164 — Splef (Splef Paf) — Unidade 3: Materiais e modelos

**Splef (Splef Paf) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Era a etapa 151** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E165 — Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera

**Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Era a etapa 152** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E166 — Splef (Splef Paf) — Unidade 5: Efeitos e som

**Splef (Splef Paf) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Era a etapa 153** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis.

## E167 — Splef (Splef Paf) — Unidade 6: Entrada e sala

**Splef (Splef Paf) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: câmera compartilhada não esconde ninguém.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Era a etapa 154** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: câmera compartilhada não esconde ninguém.

## E168 — Splef (Splef Paf) — Unidade 7: Prova

**Splef (Splef Paf) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: câmera compartilhada não esconde ninguém.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Splef (Splef Paf). **Era a etapa 155** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: câmera compartilhada não esconde ninguém.

## E169 — Usurper — Unidade 1: Base e direção

**Usurper — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coroa, Pega-Pega, transferência.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Era a etapa 156** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coroa, Pega-Pega, transferência.

## E170 — Usurper — Jogabilidade da ficha: incrementos e lacunas

**Usurper — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E171 — Usurper — Unidade 2: Luz e clima

**Usurper — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Era a etapa 157** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torre vertical com céu, coroa com brilho.

## E172 — Usurper — Unidade 3: Materiais e modelos

**Usurper — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Era a etapa 158** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torre vertical com céu, coroa com brilho.

## E173 — Usurper — Unidade 4: Movimento, animação e câmera

**Usurper — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Era a etapa 159** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torre vertical com céu, coroa com brilho.

## E174 — Usurper — Unidade 5: Efeitos e som

**Usurper — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: torre vertical com céu, coroa com brilho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Era a etapa 160** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: torre vertical com céu, coroa com brilho.

## E175 — Usurper — Unidade 6: Entrada e sala

**Usurper — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: tempo de posse correto com 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Era a etapa 161** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: tempo de posse correto com 8.

## E176 — Usurper — Unidade 7: Prova

**Usurper — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: tempo de posse correto com 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Usurper. **Era a etapa 162** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: tempo de posse correto com 8.

## E177 — Hot Potato — Unidade 1: Base e direção

**Hot Potato — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pavio aleatório, imunidade de repasse, dash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Era a etapa 163** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pavio aleatório, imunidade de repasse, dash.

## E178 — Hot Potato — Jogabilidade da ficha: incrementos e lacunas

**Hot Potato — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E179 — Hot Potato — Unidade 2: Luz e clima

**Hot Potato — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Era a etapa 164** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E180 — Hot Potato — Unidade 3: Materiais e modelos

**Hot Potato — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Era a etapa 165** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E181 — Hot Potato — Unidade 4: Movimento, animação e câmera

**Hot Potato — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Era a etapa 166** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E182 — Hot Potato — Unidade 5: Efeitos e som

**Hot Potato — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: bomba com faísca e tremor; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Era a etapa 167** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: bomba com faísca e tremor; decisão 4.

## E183 — Hot Potato — Unidade 6: Entrada e sala

**Hot Potato — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: um repasse por evento; timer no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Era a etapa 168** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: um repasse por evento; timer no servidor.

## E184 — Hot Potato — Unidade 7: Prova

**Hot Potato — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: um repasse por evento; timer no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Hot Potato. **Era a etapa 169** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: um repasse por evento; timer no servidor.

## E185 — Parkour — Unidade 1: Base e direção

**Parkour — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: buffer de salto, tolerância de borda, checkpoints.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Era a etapa 170** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: buffer de salto, tolerância de borda, checkpoints.

## E186 — Parkour — Jogabilidade da ficha: incrementos e lacunas

**Parkour — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E187 — Parkour — Unidade 2: Luz e clima

**Parkour — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Era a etapa 171** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E188 — Parkour — Unidade 3: Materiais e modelos

**Parkour — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Era a etapa 172** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E189 — Parkour — Unidade 4: Movimento, animação e câmera

**Parkour — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Era a etapa 173** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E190 — Parkour — Unidade 5: Efeitos e som

**Parkour — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Era a etapa 174** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4.

## E191 — Parkour — Unidade 6: Entrada e sala

**Parkour — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma geometria visível sem colisão.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Era a etapa 175** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma geometria visível sem colisão.

## E192 — Parkour — Unidade 7: Prova

**Parkour — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: nenhuma geometria visível sem colisão.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Parkour. **Era a etapa 176** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: nenhuma geometria visível sem colisão.

## E193 — Fifa Street (Street Soccer) — Unidade 1: Base e direção

**Fifa Street (Street Soccer) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: partida, Copa, Time Coop, gol de ouro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Era a etapa 177** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: partida, Copa, Time Coop, gol de ouro.

## E194 — Fifa Street (Street Soccer) — Jogabilidade da ficha: incrementos e lacunas

**Fifa Street (Street Soccer) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E195 — Fifa Street (Street Soccer) — Unidade 2: Luz e clima

**Fifa Street (Street Soccer) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Era a etapa 178** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E196 — Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos

**Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Era a etapa 179** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E197 — Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera

**Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Era a etapa 180** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E198 — Fifa Street (Street Soccer) — Unidade 5: Efeitos e som

**Fifa Street (Street Soccer) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Era a etapa 181** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: quadra de rua com luz noturna, jogadores animados.

## E199 — Fifa Street (Street Soccer) — Unidade 6: Entrada e sala

**Fifa Street (Street Soccer) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: gol conta uma vez só; times de 2 a 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Era a etapa 182** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: gol conta uma vez só; times de 2 a 8.

## E200 — Fifa Street (Street Soccer) — Unidade 7: Prova

**Fifa Street (Street Soccer) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: gol conta uma vez só; times de 2 a 8.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Fifa Street (Street Soccer). **Era a etapa 183** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: gol conta uma vez só; times de 2 a 8.

## E201 — Metal Slug (Stray Bullet) — Unidade 1: Base e direção

**Metal Slug (Stray Bullet) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: luta 2.5D, combos, ring-out, formas supremas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Era a etapa 184** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: luta 2.5D, combos, ring-out, formas supremas.

## E202 — Metal Slug (Stray Bullet) — Jogabilidade da ficha: incrementos e lacunas

**Metal Slug (Stray Bullet) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E203 — Metal Slug (Stray Bullet) — Unidade 2: Luz e clima

**Metal Slug (Stray Bullet) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Era a etapa 185** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E204 — Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos

**Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Era a etapa 186** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E205 — Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera

**Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Era a etapa 187** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E206 — Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som

**Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Era a etapa 188** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4.

## E207 — Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala

**Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: Copa completa; input removido após queda.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Era a etapa 189** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: Copa completa; input removido após queda.

## E208 — Metal Slug (Stray Bullet) — Unidade 7: Prova

**Metal Slug (Stray Bullet) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: Copa completa; input removido após queda.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Metal Slug (Stray Bullet). **Era a etapa 190** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: Copa completa; input removido após queda.

## E209 — Fechar lote 3

**Fechar lote 3** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Era a etapa 191** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E210 — Dungeon Knight — Unidade 1: Base e direção

**Dungeon Knight — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: salas aleatórias, chaves, tesouros, chefes.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Era a etapa 192** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: salas aleatórias, chaves, tesouros, chefes.

## E211 — Dungeon Knight — Jogabilidade da ficha: incrementos e lacunas

**Dungeon Knight — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E212 — Dungeon Knight — Unidade 2: Luz e clima

**Dungeon Knight — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Era a etapa 193** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E213 — Dungeon Knight — Unidade 3: Materiais e modelos

**Dungeon Knight — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Era a etapa 194** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E214 — Dungeon Knight — Unidade 4: Movimento, animação e câmera

**Dungeon Knight — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Era a etapa 195** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E215 — Dungeon Knight — Unidade 5: Efeitos e som

**Dungeon Knight — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tochas com sombra, névoa, baús modelados.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Era a etapa 196** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: tochas com sombra, névoa, baús modelados.

## E216 — Dungeon Knight — Unidade 6: Entrada e sala

**Dungeon Knight — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no desafio diário.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Era a etapa 197** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no desafio diário.

## E217 — Dungeon Knight — Unidade 7: Prova

**Dungeon Knight — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: mesma semente no desafio diário.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dungeon Knight. **Era a etapa 198** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: mesma semente no desafio diário.

## E218 — Tower Defense — Unidade 1: Base e direção

**Tower Defense — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, infinito, recurso compartilhado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Era a etapa 199** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, infinito, recurso compartilhado.

## E219 — Tower Defense — Jogabilidade da ficha: incrementos e lacunas

**Tower Defense — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E220 — Tower Defense — Unidade 2: Luz e clima

**Tower Defense — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Era a etapa 200** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E221 — Tower Defense — Unidade 3: Materiais e modelos

**Tower Defense — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Era a etapa 201** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E222 — Tower Defense — Unidade 4: Movimento, animação e câmera

**Tower Defense — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Era a etapa 202** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E223 — Tower Defense — Unidade 5: Efeitos e som

**Tower Defense — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Era a etapa 203** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: torres e inimigos modelados, projéteis com rastro.

## E224 — Tower Defense — Unidade 6: Entrada e sala

**Tower Defense — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Era a etapa 204** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

## E225 — Tower Defense — Unidade 7: Prova

**Tower Defense — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tower Defense. **Era a etapa 205** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: ninguém constrói duas vezes no mesmo lugar.

## E226 — Deep fishing — Unidade 1: Base e direção

**Deep fishing — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pescaria, Mergulho, tensão da linha, oxigênio.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Era a etapa 206** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pescaria, Mergulho, tensão da linha, oxigênio.

## E227 — Deep fishing — Jogabilidade da ficha: incrementos e lacunas

**Deep fishing — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E228 — Deep fishing — Unidade 2: Luz e clima

**Deep fishing — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Era a etapa 207** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: água por shader, raios de luz submersos.

## E229 — Deep fishing — Unidade 3: Materiais e modelos

**Deep fishing — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Era a etapa 208** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: água por shader, raios de luz submersos.

## E230 — Deep fishing — Unidade 4: Movimento, animação e câmera

**Deep fishing — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Era a etapa 209** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: água por shader, raios de luz submersos.

## E231 — Deep fishing — Unidade 5: Efeitos e som

**Deep fishing — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: água por shader, raios de luz submersos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Era a etapa 210** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: água por shader, raios de luz submersos.

## E232 — Deep fishing — Unidade 6: Entrada e sala

**Deep fishing — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: linha e peixe não se desligam do motor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Era a etapa 211** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: linha e peixe não se desligam do motor.

## E233 — Deep fishing — Unidade 7: Prova

**Deep fishing — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: linha e peixe não se desligam do motor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Deep fishing. **Era a etapa 212** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: linha e peixe não se desligam do motor.

## E234 — Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção

**Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: corrida, sobrevivência, grade de mineração.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Era a etapa 213** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: corrida, sobrevivência, grade de mineração.

## E235 — Dynamike Rush (Dinamite Rush) — Jogabilidade da ficha: incrementos e lacunas

**Dynamike Rush (Dinamite Rush) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E236 — Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima

**Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Era a etapa 214** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E237 — Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos

**Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Era a etapa 215** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E238 — Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera

**Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Era a etapa 216** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E239 — Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som

**Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mina escura com lanternas, poeira, trilhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Era a etapa 217** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mina escura com lanternas, poeira, trilhos.

## E240 — Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala

**Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: pontuação sem item duplicado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Era a etapa 218** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: pontuação sem item duplicado.

## E241 — Dynamike Rush (Dinamite Rush) — Unidade 7: Prova

**Dynamike Rush (Dinamite Rush) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: pontuação sem item duplicado.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dynamike Rush (Dinamite Rush). **Era a etapa 219** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: pontuação sem item duplicado.

## E242 — Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção

**Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, duelo, receitas e tempo.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Era a etapa 220** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, duelo, receitas e tempo.

## E243 — Overcooked (Chaotic Kitchen) — Jogabilidade da ficha: incrementos e lacunas

**Overcooked (Chaotic Kitchen) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E244 — Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima

**Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Era a etapa 221** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E245 — Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos

**Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Era a etapa 222** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E246 — Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera

**Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Era a etapa 223** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E247 — Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som

**Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cozinha com vapor, fogo e fumaça.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Era a etapa 224** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: cozinha com vapor, fogo e fumaça.

## E248 — Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala

**Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: dois jogadores não pegam o mesmo item.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Era a etapa 225** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: dois jogadores não pegam o mesmo item.

## E249 — Overcooked (Chaotic Kitchen) — Unidade 7: Prova

**Overcooked (Chaotic Kitchen) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: dois jogadores não pegam o mesmo item.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Overcooked (Chaotic Kitchen). **Era a etapa 226** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: dois jogadores não pegam o mesmo item.

## E250 — Fechar lote 4

**Fechar lote 4** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Era a etapa 227** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E251 — Truco — Unidade 1: Base e direção

**Truco — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Paulista, Mineiro, Rápido; apostas sem dinheiro real.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Era a etapa 228** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Paulista, Mineiro, Rápido; apostas sem dinheiro real.

## E252 — Truco — Unidade 2: Luz e clima

**Truco — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Era a etapa 229** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de bar, cartas com textura de papel.

## E253 — Truco — Unidade 3: Materiais e modelos

**Truco — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Era a etapa 230** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de bar, cartas com textura de papel.

## E254 — Truco — Unidade 4: Movimento, animação e câmera

**Truco — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Era a etapa 231** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de bar, cartas com textura de papel.

## E255 — Truco — Unidade 5: Efeitos e som

**Truco — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de bar, cartas com textura de papel.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Era a etapa 232** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de bar, cartas com textura de papel.

## E256 — Truco — Unidade 6: Entrada e sala

**Truco — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: TV sem mão privada; servidor valida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Era a etapa 233** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: TV sem mão privada; servidor valida.

## E257 — Truco — Conferência visual (checklist)

**Truco — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** todos os itens marcados sim.

## E258 — Truco — Unidade 7: Prova

**Truco — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: TV sem mão privada; servidor valida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Truco. **Era a etapa 234** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: TV sem mão privada; servidor valida.

## E259 — Dominó — Unidade 1: Base e direção

**Dominó — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: toque na peça e na ponta, duplas, corrida até 50.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Era a etapa 235** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: toque na peça e na ponta, duplas, corrida até 50.

## E260 — Dominó — Jogabilidade da ficha: incrementos e lacunas

**Dominó — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E261 — Dominó — Unidade 2: Luz e clima

**Dominó — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Era a etapa 236** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: peças de osso ou resina, sombras de contato.

## E262 — Dominó — Unidade 3: Materiais e modelos

**Dominó — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Era a etapa 237** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: peças de osso ou resina, sombras de contato.

## E263 — Dominó — Unidade 4: Movimento, animação e câmera

**Dominó — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Era a etapa 238** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: peças de osso ou resina, sombras de contato.

## E264 — Dominó — Unidade 5: Efeitos e som

**Dominó — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: peças de osso ou resina, sombras de contato.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Era a etapa 239** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: peças de osso ou resina, sombras de contato.

## E265 — Dominó — Unidade 6: Entrada e sala

**Dominó — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma peça duplicada.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Era a etapa 240** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma peça duplicada.

## E266 — Dominó — Unidade 7: Prova

**Dominó — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: nenhuma peça duplicada.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Dominó. **Era a etapa 241** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: nenhuma peça duplicada.

## E267 — Banco imobiliário (New Business) — Unidade 1: Base e direção

**Banco imobiliário (New Business) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: 40 casas, compra, aluguel, aliança.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Era a etapa 242** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: 40 casas, compra, aluguel, aliança.

## E268 — Banco imobiliário (New Business) — Jogabilidade da ficha: incrementos e lacunas

**Banco imobiliário (New Business) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E269 — Banco imobiliário (New Business) — Unidade 2: Luz e clima

**Banco imobiliário (New Business) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Era a etapa 243** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tabuleiro com miniaturas de prédios.

## E270 — Banco imobiliário (New Business) — Unidade 3: Materiais e modelos

**Banco imobiliário (New Business) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Era a etapa 244** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tabuleiro com miniaturas de prédios.

## E271 — Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera

**Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Era a etapa 245** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tabuleiro com miniaturas de prédios.

## E272 — Banco imobiliário (New Business) — Unidade 5: Efeitos e som

**Banco imobiliário (New Business) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tabuleiro com miniaturas de prédios.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Era a etapa 246** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: tabuleiro com miniaturas de prédios.

## E273 — Banco imobiliário (New Business) — Unidade 6: Entrada e sala

**Banco imobiliário (New Business) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: saldo e compra no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Era a etapa 247** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: saldo e compra no servidor.

## E274 — Banco imobiliário (New Business) — Unidade 7: Prova

**Banco imobiliário (New Business) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: saldo e compra no servidor.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Banco imobiliário (New Business). **Era a etapa 248** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: saldo e compra no servidor.

## E275 — Naval war — Unidade 1: Base e direção

**Naval war — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Clássico, Salva, Especiais, frota escondida.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Era a etapa 249** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Clássico, Salva, Especiais, frota escondida.

## E276 — Naval war — Jogabilidade da ficha: incrementos e lacunas

**Naval war — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E277 — Naval war — Unidade 2: Luz e clima

**Naval war — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Era a etapa 250** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mar por shader, navios modelados, respingos.

## E278 — Naval war — Unidade 3: Materiais e modelos

**Naval war — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Era a etapa 251** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mar por shader, navios modelados, respingos.

## E279 — Naval war — Unidade 4: Movimento, animação e câmera

**Naval war — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Era a etapa 252** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mar por shader, navios modelados, respingos.

## E280 — Naval war — Unidade 5: Efeitos e som

**Naval war — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mar por shader, navios modelados, respingos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Era a etapa 253** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: mar por shader, navios modelados, respingos.

## E281 — Naval war — Unidade 6: Entrada e sala

**Naval war — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada um recebe só o próprio tabuleiro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Era a etapa 254** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada um recebe só o próprio tabuleiro.

## E282 — Naval war — Unidade 7: Prova

**Naval war — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: cada um recebe só o próprio tabuleiro.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Naval war. **Era a etapa 255** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: cada um recebe só o próprio tabuleiro.

## E283 — Worms (Artilharia por turnos) — Unidade 1: Base e direção

**Worms (Artilharia por turnos) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: duelo, vento, turnos, terreno.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Era a etapa 256** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: duelo, vento, turnos, terreno.

## E284 — Worms (Artilharia por turnos) — Jogabilidade da ficha: incrementos e lacunas

**Worms (Artilharia por turnos) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E285 — Worms (Artilharia por turnos) — Unidade 2: Luz e clima

**Worms (Artilharia por turnos) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Era a etapa 257** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: terreno destrutível em camadas, vento visível.

## E286 — Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos

**Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Era a etapa 258** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: terreno destrutível em camadas, vento visível.

## E287 — Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera

**Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Era a etapa 259** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: terreno destrutível em camadas, vento visível.

## E288 — Worms (Artilharia por turnos) — Unidade 5: Efeitos e som

**Worms (Artilharia por turnos) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: terreno destrutível em camadas, vento visível.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Era a etapa 260** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: terreno destrutível em camadas, vento visível.

## E289 — Worms (Artilharia por turnos) — Unidade 6: Entrada e sala

**Worms (Artilharia por turnos) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: terreno e vento iguais em todos os espelhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Era a etapa 261** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: terreno e vento iguais em todos os espelhos.

## E290 — Worms (Artilharia por turnos) — Unidade 7: Prova

**Worms (Artilharia por turnos) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: terreno e vento iguais em todos os espelhos.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Worms (Artilharia por turnos). **Era a etapa 262** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: terreno e vento iguais em todos os espelhos.

## E291 — Tetris (Puzzle de encaixe) — Unidade 1: Base e direção

**Tetris (Puzzle de encaixe) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Sprint, Maratona, Versus.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Era a etapa 263** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Sprint, Maratona, Versus.

## E292 — Tetris (Puzzle de encaixe) — Jogabilidade da ficha: incrementos e lacunas

**Tetris (Puzzle de encaixe) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E293 — Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima

**Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Era a etapa 264** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E294 — Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos

**Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Era a etapa 265** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E295 — Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera

**Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Era a etapa 266** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E296 — Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som

**Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Era a etapa 267** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura.

## E297 — Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala

**Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no competitivo.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Era a etapa 268** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no competitivo.

## E298 — Tetris (Puzzle de encaixe) — Unidade 7: Prova

**Tetris (Puzzle de encaixe) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: mesma semente no competitivo.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Tetris (Puzzle de encaixe). **Era a etapa 269** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: mesma semente no competitivo.

## E299 — Arkanoid (Quebra-blocos) — Unidade 1: Base e direção

**Arkanoid (Quebra-blocos) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Trajetória, Duelo, Muralha, Copa.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Era a etapa 270** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Trajetória, Duelo, Muralha, Copa.

## E300 — Arkanoid (Quebra-blocos) — Jogabilidade da ficha: incrementos e lacunas

**Arkanoid (Quebra-blocos) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E301 — Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima

**Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Era a etapa 271** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E302 — Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos

**Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Era a etapa 272** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E303 — Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera

**Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Era a etapa 273** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E304 — Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som

**Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: esferas metálicas, blocos que estilhaçam.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Era a etapa 274** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: esferas metálicas, blocos que estilhaçam.

## E305 — Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala

**Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada telefone com seu campo, sem split obrigatório.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Era a etapa 275** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada telefone com seu campo, sem split obrigatório.

## E306 — Arkanoid (Quebra-blocos) — Unidade 7: Prova

**Arkanoid (Quebra-blocos) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: cada telefone com seu campo, sem split obrigatório.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Arkanoid (Quebra-blocos). **Era a etapa 276** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: cada telefone com seu campo, sem split obrigatório.

## E307 — Guitar hero (Fire Pick) — Unidade 1: Base e direção

**Guitar hero (Fire Pick) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Solo, Duelo, Banda; composições próprias.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Era a etapa 277** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Solo, Duelo, Banda; composições próprias.

## E308 — Guitar hero (Fire Pick) — Jogabilidade da ficha: incrementos e lacunas

**Guitar hero (Fire Pick) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E309 — Guitar hero (Fire Pick) — Unidade 2: Luz e clima

**Guitar hero (Fire Pick) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Era a etapa 278** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E310 — Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos

**Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Era a etapa 279** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E311 — Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera

**Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Era a etapa 280** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E312 — Guitar hero (Fire Pick) — Unidade 5: Efeitos e som

**Guitar hero (Fire Pick) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Era a etapa 281** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: palco com luzes no ritmo, opção de menos flash.

## E313 — Guitar hero (Fire Pick) — Unidade 6: Entrada e sala

**Guitar hero (Fire Pick) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: latência de áudio calibrada por aparelho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Era a etapa 282** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: latência de áudio calibrada por aparelho.

## E314 — Guitar hero (Fire Pick) — Unidade 7: Prova

**Guitar hero (Fire Pick) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: latência de áudio calibrada por aparelho.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Guitar hero (Fire Pick). **Era a etapa 283** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: latência de áudio calibrada por aparelho.

## E315 — Fechar lote 5

**Fechar lote 5** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Era a etapa 284** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E316 — Duelo ao Meio-Dia — Unidade 1: Base e direção

**Duelo ao Meio-Dia — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: reflexo, fintas, vento; oculto.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Era a etapa 285** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: reflexo, fintas, vento; oculto.

## E317 — Duelo ao Meio-Dia — Jogabilidade da ficha: incrementos e lacunas

**Duelo ao Meio-Dia — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E318 — Duelo ao Meio-Dia — Unidade 2: Luz e clima

**Duelo ao Meio-Dia — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Era a etapa 286** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E319 — Duelo ao Meio-Dia — Unidade 3: Materiais e modelos

**Duelo ao Meio-Dia — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Era a etapa 287** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E320 — Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera

**Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Era a etapa 288** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E321 — Duelo ao Meio-Dia — Unidade 5: Efeitos e som

**Duelo ao Meio-Dia — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Era a etapa 289** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4.

## E322 — Duelo ao Meio-Dia — Unidade 6: Entrada e sala

**Duelo ao Meio-Dia — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor mede o sinal; sem vantagem por latência.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Era a etapa 290** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor mede o sinal; sem vantagem por latência.

## E323 — Duelo ao Meio-Dia — Unidade 7: Prova

**Duelo ao Meio-Dia — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: servidor mede o sinal; sem vantagem por latência.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Duelo ao Meio-Dia. **Era a etapa 291** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: servidor mede o sinal; sem vantagem por latência.

## E324 — Relíquias do Vórtice — Unidade 1: Base e direção

**Relíquias do Vórtice — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Versus, Copa, Campanha Coop; oculto.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Era a etapa 292** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Versus, Copa, Campanha Coop; oculto.

## E325 — Relíquias do Vórtice — Jogabilidade da ficha: incrementos e lacunas

**Relíquias do Vórtice — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2)

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Etapa nova** da revisão. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 👤 **Nicolas:** responder a P2 (qual versão vale quando a ficha diverge da develop) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2).

## E326 — Relíquias do Vórtice — Unidade 2: Luz e clima

**Relíquias do Vórtice — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Era a etapa 293** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E327 — Relíquias do Vórtice — Unidade 3: Materiais e modelos

**Relíquias do Vórtice — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Era a etapa 294** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E328 — Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera

**Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Era a etapa 295** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E329 — Relíquias do Vórtice — Unidade 5: Efeitos e som

**Relíquias do Vórtice — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Era a etapa 296** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** efeito não muda hitbox nem esconde leitura. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4.

## E330 — Relíquias do Vórtice — Unidade 6: Entrada e sala

**Relíquias do Vórtice — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: relíquias únicas em disputas simultâneas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Era a etapa 297** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: relíquias únicas em disputas simultâneas.

## E331 — Relíquias do Vórtice — Unidade 7: Prova

**Relíquias do Vórtice — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: relíquias únicas em disputas simultâneas.

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Jogo:** Relíquias do Vórtice. **Era a etapa 298** do plano das 320. A especificação do jogo está junto desta etapa no [spec.md](spec.md).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova a captura. Aceite específico: relíquias únicas em disputas simultâneas.

## E332 — Fechar lote 6

**Fechar lote 6** — Igual ao 119; decisão do Nicolas sobre mostrar os dois jogos ocultos na vitrine

**Fase:** Fase 6 (Lotes dos outros 30 jogos). **Era a etapa 299** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P8 (mostrar os dois jogos ocultos na vitrine) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** o critério de pronto do [spec.md](spec.md).

## E333 — Inventário e interface comum (emulação)

**Inventário e interface comum (emulação)** — Cores instalados, plataformas reais, capa com Solo, Coop ou Multitap e número real de vagas. Aceite: jogo de emulador entra pelo mesmo Jogar agora

**Fase:** Fase 7 (Emulação e multitap real). **Era a etapa 300** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** jogo de emulador entra pelo mesmo Jogar agora.

## E334 — SNES

**SNES** — Núcleo LakeSnes atual; multitap só onde core e cartucho suportam. Aceite: jogador 1, 2 e multitap provados

**Fase:** Fase 7 (Emulação e multitap real). **Era a etapa 301** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** jogador 1, 2 e multitap provados.

## E335 — PS2

**PS2** — Core web ou PCSX2, duas portas e multitap A a D conforme o título. Aceite: memory cards separados; teste com homebrew autorizado

**Fase:** Fase 7 (Emulação e multitap real). **Era a etapa 302** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** memory cards separados; teste com homebrew autorizado.

## E336 — Ponte de inputs

**Ponte de inputs** — Ação semântica para botão e eixo do core, perfis conhecidos, diagnóstico. Aceite: Bluetooth com eixos e gatilhos reconhecidos

**Fase:** Fase 7 (Emulação e multitap real). **Era a etapa 303** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** Bluetooth com eixos e gatilhos reconhecidos.

## E337 — Coop e online na emulação

**Coop e online na emulação** — Online só onde o core sincroniza de forma determinística. Aceite: sem suporte confiável, online marcado como incompatível

**Fase:** Fase 7 (Emulação e multitap real). **Era a etapa 304** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** sem suporte confiável, online marcado como incompatível.

## E338 — Aceite de emulação

**Aceite de emulação** — Teste com 1, 2, 4 e o máximo do título; disconnect; 5 slots. Aceite: matriz pública de compatibilidade

**Fase:** Fase 7 (Emulação e multitap real). **Era a etapa 305** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** matriz pública de compatibilidade.

## E339 — Telemetria com consentimento

**Telemetria com consentimento** — fps, tempo de carga, queda de partida (decisão 42). Aceite: painel com números reais por jogo

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 306** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** painel com números reais por jogo.

## E340 — Peso e carga

**Peso e carga** — Asset sob demanda, orçamento por jogo. Aceite: rota quente até 2 s e fria até 8 s no aparelho real

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 307** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** rota quente até 2 s e fria até 8 s no aparelho real.

## E341 — Teste de carga das salas

**Teste de carga das salas** — Bots simulando 100 salas. Aceite: sem queda; custo por sala conhecido

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 308** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** sem queda; custo por sala conhecido.

## E342 — QA automatizado

**QA automatizado** — Invariantes de semente, inputs e saves; protocolo; segurança; TypeScript, lint e build. Aceite: suíte verde antes de cada PR

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 309** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** suíte verde antes de cada PR.

## E343 — Playtest físico

**Playtest físico** — 2 controles, 2 celulares, tablet e TV; 8 vagas; sessão de 20 min; calor e Bluetooth. Aceite: pendência anotada quando faltar aparelho

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 310** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** pendência anotada quando faltar aparelho.

## E344 — Validação visual e acessibilidade

**Validação visual e acessibilidade** — Antes e depois em 360×800, 800×360, tablet e desktop; checklist nos 33. Aceite: Nicolas aprova por amostra

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 311** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.
2. 👤 **Nicolas:** conferir o aceite da etapa e dizer se está pronto. Conferir: a aprovação está no PR da etapa. **Confirmado:** pendente

**Aceite:** Nicolas aprova por amostra.

## E345 — Revisão de marcas

**Revisão de marcas** — INPI e troca dos nomes de referência que restarem. Aceite: catálogo sem risco de marca (decisão do Nicolas)

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 312** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P11 (revisão de marcas) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** catálogo sem risco de marca (decisão do Nicolas).

## E346 — Release seguro

**Release seguro** — CI, revisão cruzada, flags por jogo e lote, rollback que preserva save, APK assinado. Aceite: develop com smoke real; produção só com autorização separada

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 313** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** develop com smoke real; produção só com autorização separada.

## E347 — Lançamento da demo

**Lançamento da demo** — Demo grátis no nicho Games, vídeo com as capturas da etapa 75. Aceite: demo no ar (decisão do Nicolas sobre pronto)

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 314** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P10 (demo e o que é pronto) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** demo no ar (decisão do Nicolas sobre pronto).

## E348 — Operação contínua

**Operação contínua** — Monitorar erros, reconexão e desempenho sem dados pessoais; feedback dentro do NordTool. Aceite: regressão em jogo publicado reabre a etapa

**Fase:** Fase 8 (Qualidade e lançamento). **Era a etapa 315** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** regressão em jogo publicado reabre a etapa.

## E349 — Prova de necessidade e escolha (Godot)

**Prova de necessidade e escolha (Godot)** — Medição do limite no navegador, custo e plataforma; Fast and Furious como candidato. Aceite: relatório com números (decisão do Nicolas)

**Fase:** Fase 9 (Jogo âncora em Godot, condicional). **Era a etapa 316** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P9 (jogo âncora em Godot) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** relatório com números (decisão do Nicolas).

## E350 — Protótipo no PC Lugia (Godot)

**Protótipo no PC Lugia (Godot)** — Projeto Godot 4 com os repositórios de gamedev, desktop e web. Aceite: roda no PC Lugia

**Fase:** Fase 9 (Jogo âncora em Godot, condicional). **Era a etapa 317** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** roda no PC Lugia.

## E351 — Ponte com a sala (Godot)

**Ponte com a sala (Godot)** — Jogo Godot entra na sala do NordTool pelo mesmo WebSocket. Aceite: celulares da sala viram os controles

**Fase:** Fase 9 (Jogo âncora em Godot, condicional). **Era a etapa 318** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** celulares da sala viram os controles.

## E352 — Linha de produção de modelos (Godot)

**Linha de produção de modelos (Godot)** — Blender, gerador 3D e texturas livres, com regra de nomes e tamanhos. Aceite: só depois da decisão da etapa 3

**Fase:** Fase 9 (Jogo âncora em Godot, condicional). **Era a etapa 319** do plano das 320.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas, com o teste do aceite.

**Aceite:** só depois da decisão da etapa 3.

## E353 — Distribuição (Godot)

**Distribuição (Godot)** — No navegador (mais leve) ou baixado no PC (mais bonito). Aceite: decisão registrada (decisão do Nicolas)

**Fase:** Fase 9 (Jogo âncora em Godot, condicional). **Era a etapa 320** do plano das 320.

**Execução:**

1. 👤 **Nicolas:** responder a P9 (jogo âncora em Godot) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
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
- Números citados dentro do texto das etapas originais são os do plano das 320; cada etapa mostra o número antigo entre parênteses.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta.
