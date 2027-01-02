# SPEC-41 — NordTool Games: plano e guia de implantação

2026-12-30 · Nicolas Gustavo · lista única montada pela Helena a partir do "Plano de Implementação NordGames" revisado em 30/12/2026

O NordTool Games junta os 33 jogos do nicho Games numa plataforma só: o mesmo visual de qualidade, a mesma entrada por controle, celular e teclado, multitap na mesma tela e salas online. A implantação tem 353 etapas em 10 fases, numa lista única: 89 de plataforma e, para cada jogo, as 7 unidades do plano mais as etapas que as fichas pedem.

**Nomes dos serviços (Nicolas, 30/12):** Web é o site, Apk é o app Android e Exe é o programa do Windows (SPEC-40). Os jogos rodam no Web e no Apk; o Exe abre o mesmo NordTool.

## O que é o NordTool Games

O NordTool Games é o nicho de jogos do NordTool. A turma abre um jogo, entra com o controle, o celular ou o teclado em até 10 segundos e joga na mesma tela ou online, com bots completando as vagas.

- **Um kit comum, 33 jogos:** o NordRender, o NordInput, a sala e o fim de partida são feitos uma vez e usados por todos os jogos.
- **Festa primeiro:** até 8 vagas na mesma tela, celular como controle por QR, mão privada só no aparelho da vaga.
- **Online confiável:** o servidor manda na partida, a sala sobrevive a reinício e quem cai volta para a mesma vaga.
- **Sem custo novo:** nenhum servidor pago, ROM ou ativo de terceiros sem decisão do Nicolas.
- **Honesto sobre limites:** quando o navegador não der conta, a Fase 9 prova com números antes de abrir um jogo em Godot.

## Como a lista é montada

A lista tem as etapas de plataforma, que todos os jogos usam, e o bloco de cada jogo, que aplica a plataforma jogo por jogo.

| Parte | O que faz | Etapas |
|---|---|---|
| Plataforma | base medida, kit visual NordRender, entrada e multitap, online, experiência, emulação, qualidade e lançamento, Godot condicional | 89 |
| Jogos | 33 jogos × 7 unidades, mais 29 etapas de jogabilidade das fichas Completo e 4 de conferência visual dos jogos Somente Estética | 264 |

As 7 unidades de cada jogo:

| Unidade | O que entrega | Aceite |
|---|---|---|
| 1. Base e direção | diagnóstico, regras e modos congelados, direção de arte, lista de bugs | ficha no painel; nada que a Copa consertou volta a quebrar |
| 2. Luz e clima | preset do gênero, sombras, pós-processamento por qualidade | captura antes e depois na mesma semente; fps na meta nos 3 aparelhos |
| 3. Materiais e modelos | superfícies da biblioteca; personagem, veículo e cenário modelados | nada de forma básica colada; peso no orçamento; procedência registrada |
| 4. Movimento, animação e câmera | peso, inércia, antecipação e recuperação; câmera do jogo | animação ligada ao evento real; câmera não esconde jogador nem perigo |
| 5. Efeitos e som | partículas nos momentos-chave; som original com volume separado | efeito não muda hitbox nem esconde leitura |
| 6. Entrada e sala | NordInput, multitap, online pelo modelo do gênero, bots, fim de partida, privacidade | partida no multitap e online; mão privada só no aparelho da vaga |
| 7. Prova | 5 capturas, partida com bots, salvar e retomar, aparelho real, três números | Nicolas aprova a captura |

Onde a especificação de cada jogo entra na lista:

- **Na unidade 1 (base e direção):** a classificação do jogo e o que a develop já tem (id, modos, cenários, regras e controles), o que vem do plano e a conferência com a ficha. É o que a unidade 1 congela.
- **Na etapa de jogabilidade, logo depois da unidade 1 (só jogos Completo):** a jogabilidade da ficha (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD e balanceamento), os acréscimos de jogabilidade e as lacunas a fechar.
- **Na unidade 2 (luz e clima):** a especificação visual da ficha, que vale para as unidades 2 a 5.
- **Na unidade 6 (entrada e sala):** as etapas comuns de plataforma que o jogo usa.
- **Na conferência visual, antes da unidade 7 (só jogos Somente Estética):** o checklist visual do jogo, item por item.

Cada etapa mostra entre parênteses o número que tinha no plano das 320. Os números citados dentro do texto das etapas, como "Igual ao 119" ou "etapa 3", são os do plano das 320. Os itens marcados com **Revisão —** são os acréscimos da revisão da Helena de 30/12. Nenhuma linha do plano original foi apagada, renomeada ou trocada.

Cada função roda onde faz sentido:

|  | Web (site) | Apk (app Android) | Exe (Windows) |
|---|---|---|---|
| Jogar na mesma tela | sim | sim | sim, pelo mesmo NordTool |
| Celular como controle | por QR, sem instalar | o app vira controle Bluetooth (etapa 32) | por QR |
| Salas online | sim, com internet | sim, com internet | sim, com internet |
| Sem internet | partidas locais e saves no aparelho (SPEC-40, etapa 115) | o mesmo | sim |

## As fases

| Fase | O que entrega | Etapas |
|---|---|---|
| Fase 0 | Base limpa e medida | 1 a 10 |
| Fase 1 | Kit visual comum, NordRender | 11 a 26 |
| Fase 2 | Entrada e multitap local | 27 a 37 |
| Fase 3 | Multiplayer online | 38 a 49 |
| Fase 4 | Pilotos: Nord Kart, Wilddraw e Four Colors | 50 a 76 |
| Fase 5 | Experiência da plataforma | 77 a 86 |
| Fase 6 | Lotes dos outros 30 jogos | 87 a 332 |
| Fase 7 | Emulação e multitap real | 333 a 338 |
| Fase 8 | Qualidade e lançamento | 339 a 348 |
| Fase 9 | Jogo âncora em Godot, condicional | 349 a 353 |

## Os 33 jogos

| Jogo | Grupo | Classificação | Etapas |
|---|---|---|---|
| Nord Kart Deluxe | Pilotos (Fase 4) | Completo | 51 a 58 |
| Wilddraw (Arqueiros) | Pilotos (Fase 4) | Somente Estética | 59 a 66 |
| Four Colors (UNO) | Pilotos (Fase 4) | Somente Estética | 67 a 74 |
| Fast and Furious | Lote 1 — Corrida e veículos | Completo | 87 a 94 |
| Fórmula 1 (Nord Grand Prix) | Lote 1 — Corrida e veículos | Completo | 95 a 102 |
| Space Run | Lote 1 — Corrida e veículos | Completo | 103 a 110 |
| Tank war | Lote 1 — Corrida e veículos | Completo | 111 a 118 |
| 1945 | Lote 1 — Corrida e veículos | Completo | 119 a 126 |
| Call of zombie (Last Horde) | Lote 2 — Tiro e chefes | Completo | 128 a 135 |
| Krunker (Pixel Shot) | Lote 2 — Tiro e chefes | Completo | 136 a 143 |
| Big Boss (Great Colossus) | Lote 2 — Tiro e chefes | Completo | 144 a 151 |
| Bombas (Bombardeio) | Lote 3 — Arena e ação | Somente Estética | 153 a 160 |
| Splef (Splef Paf) | Lote 3 — Arena e ação | Completo | 161 a 168 |
| Usurper | Lote 3 — Arena e ação | Completo | 169 a 176 |
| Hot Potato | Lote 3 — Arena e ação | Completo | 177 a 184 |
| Parkour | Lote 3 — Arena e ação | Completo | 185 a 192 |
| Fifa Street (Street Soccer) | Lote 3 — Arena e ação | Completo | 193 a 200 |
| Metal Slug (Stray Bullet) | Lote 3 — Arena e ação | Completo | 201 a 208 |
| Dungeon Knight | Lote 4 — Cooperativo e aventura | Completo | 210 a 217 |
| Tower Defense | Lote 4 — Cooperativo e aventura | Completo | 218 a 225 |
| Deep fishing | Lote 4 — Cooperativo e aventura | Completo | 226 a 233 |
| Dynamike Rush (Dinamite Rush) | Lote 4 — Cooperativo e aventura | Completo | 234 a 241 |
| Overcooked (Chaotic Kitchen) | Lote 4 — Cooperativo e aventura | Completo | 242 a 249 |
| Truco | Lote 5 — Mesa, estratégia e ritmo | Somente Estética | 251 a 258 |
| Dominó | Lote 5 — Mesa, estratégia e ritmo | Completo | 259 a 266 |
| Banco imobiliário (New Business) | Lote 5 — Mesa, estratégia e ritmo | Completo | 267 a 274 |
| Naval war | Lote 5 — Mesa, estratégia e ritmo | Completo | 275 a 282 |
| Worms (Artilharia por turnos) | Lote 5 — Mesa, estratégia e ritmo | Completo | 283 a 290 |
| Tetris (Puzzle de encaixe) | Lote 5 — Mesa, estratégia e ritmo | Completo | 291 a 298 |
| Arkanoid (Quebra-blocos) | Lote 5 — Mesa, estratégia e ritmo | Completo | 299 a 306 |
| Guitar hero (Fire Pick) | Lote 5 — Mesa, estratégia e ritmo | Completo | 307 a 314 |
| Duelo ao Meio-Dia | Lote 6 — Ocultos | Completo (ficha acrescentada na revisão) | 316 a 323 |
| Relíquias do Vórtice | Lote 6 — Ocultos | Completo (ficha acrescentada na revisão) | 324 a 331 |

## Etapas acrescentadas na revisão

A revisão acrescentou 33 etapas à lista, uma por jogo:

- 52. Nord Kart Deluxe — Jogabilidade da ficha: incrementos e lacunas
- 65. Wilddraw (Arqueiros) — Conferência visual (checklist)
- 73. Four Colors (UNO) — Conferência visual (checklist)
- 88. Fast and Furious — Jogabilidade da ficha: incrementos e lacunas
- 96. Fórmula 1 (Nord Grand Prix) — Jogabilidade da ficha: incrementos e lacunas
- 104. Space Run — Jogabilidade da ficha: incrementos e lacunas
- 112. Tank war — Jogabilidade da ficha: incrementos e lacunas
- 120. 1945 — Jogabilidade da ficha: incrementos e lacunas
- 129. Call of zombie (Last Horde) — Jogabilidade da ficha: incrementos e lacunas
- 137. Krunker (Pixel Shot) — Jogabilidade da ficha: incrementos e lacunas
- 145. Big Boss (Great Colossus) — Jogabilidade da ficha: incrementos e lacunas
- 159. Bombas (Bombardeio) — Conferência visual (checklist)
- 162. Splef (Splef Paf) — Jogabilidade da ficha: incrementos e lacunas
- 170. Usurper — Jogabilidade da ficha: incrementos e lacunas
- 178. Hot Potato — Jogabilidade da ficha: incrementos e lacunas
- 186. Parkour — Jogabilidade da ficha: incrementos e lacunas
- 194. Fifa Street (Street Soccer) — Jogabilidade da ficha: incrementos e lacunas
- 202. Metal Slug (Stray Bullet) — Jogabilidade da ficha: incrementos e lacunas
- 211. Dungeon Knight — Jogabilidade da ficha: incrementos e lacunas
- 219. Tower Defense — Jogabilidade da ficha: incrementos e lacunas
- 227. Deep fishing — Jogabilidade da ficha: incrementos e lacunas
- 235. Dynamike Rush (Dinamite Rush) — Jogabilidade da ficha: incrementos e lacunas
- 243. Overcooked (Chaotic Kitchen) — Jogabilidade da ficha: incrementos e lacunas
- 257. Truco — Conferência visual (checklist)
- 260. Dominó — Jogabilidade da ficha: incrementos e lacunas
- 268. Banco imobiliário (New Business) — Jogabilidade da ficha: incrementos e lacunas
- 276. Naval war — Jogabilidade da ficha: incrementos e lacunas
- 284. Worms (Artilharia por turnos) — Jogabilidade da ficha: incrementos e lacunas
- 292. Tetris (Puzzle de encaixe) — Jogabilidade da ficha: incrementos e lacunas
- 300. Arkanoid (Quebra-blocos) — Jogabilidade da ficha: incrementos e lacunas
- 308. Guitar hero (Fire Pick) — Jogabilidade da ficha: incrementos e lacunas
- 317. Duelo ao Meio-Dia — Jogabilidade da ficha: incrementos e lacunas
- 325. Relíquias do Vórtice — Jogabilidade da ficha: incrementos e lacunas

## Princípios

Estas regras valem em todas as etapas.

1. **Uma etapa, um PR, uma verificação:** ordem SQL, backend, frontend e infra; revisor diferente do autor; partes de até 500 linhas (SPEC-01).
2. **No máximo duas frentes de jogos e uma compartilhada** ao mesmo tempo.
3. **Só acrescentar:** os nomes vêm da develop; nada do catálogo é apagado, renomeado ou trocado. Nome entre parênteses é nome de trabalho até a etapa 4 (SPEC-37).
4. **Quando a ficha diverge da develop, vale a develop e o Preservar,** porque a unidade 1 congela regras e modos; o que a ficha propõe de diferente fica como proposta.
5. **Sem custo novo, ROM ou ativo de terceiros** sem decisão do Nicolas; ativo sem origem registrada sai (etapa 5).
6. **Som e arte originais:** nenhuma melodia, personagem ou arte de terceiros.
7. **Qualidade automática:** no aparelho fraco, sai efeito antes de conteúdo (etapa 13).
8. **Pronto é no ar funcionando, e quem diz pronto é o Nicolas.** Merge na develop é uma etapa do caminho.

### Do plano original

O que o plano original diz sobre o documento, a lista e as fichas, como estava:

#### Plano de Implementação NordGames

> Documento de controle do catálogo atualizado em 30/12/2026. Nomes vindos da branch develop (podem estar desatualizados); regra: só acrescentar e detalhar — nunca apagar, renomear ou substituir itens do catálogo.
> Classificação: **Completo (Jogabilidade + Estética)** exige incremento estrutural além do visual (enredo/premissa, modos, objetivo, vitória/derrota, controles, câmera, core loop, progressão, HUD/feedback, balanceamento). **Somente Estética**: jogabilidade resolvida, escopo visual.

> **Revisão da Helena (30/12/2026).** Cada ficha ganhou um bloco "Acréscimos da revisão", conferido com o catálogo e o registro dos jogos na develop e com o Preservar, o Foco e o Aceite do plano das 320. Quando a ficha diverge da develop ou do Preservar, o bloco diz qual vale e por quê: vale a develop e o Preservar, porque a unidade 1 de cada jogo congela regras e modos; o que a ficha propõe de diferente fica como proposta. Dois checklists de Somente Estética (Bombardeio e Wilddraw) descreviam outro jogo e ganharam o checklist certo logo abaixo. Os dois títulos ocultos sem ficha ganharam ficha no fim. Nada foi apagado, renomeado ou trocado.

#### NordGames — Lista de tarefas (320 etapas)

> Fonte: `~/workspace/nordgames-planos/parecer-helena.pdf` (parecer cruzado da Helena, 27/12/2026). Uma tarefa por linha, na ordem do plano: 89 de plataforma + 33 jogos × 7 unidades = **320**.
>
> **O que foi reconstruído:** o PDF lista individualmente as etapas de plataforma e, para os jogos, os intervalos (ex.: Nord Kart 51 a 57) + a definição das 7 unidades + a tabela "o que as 7 unidades levam em cada jogo" (Preservar/Foco/Aceite específico). As linhas de jogo abaixo foram montadas combinando essas três partes do PDF — nenhuma etapa nova foi inventada. Nome entre parênteses é nome de trabalho, que só vale depois da etapa 4.
>
> Regras do plano: uma etapa, um PR, uma verificação; ordem SQL → backend → frontend → infra; revisor diferente do autor; no máximo duas frentes de jogos e uma compartilhada; sem custo novo/ROM/asset de terceiros sem decisão do Nicolas; merge no develop é etapa, pronto é no ar funcionando e quem diz pronto é o Nicolas.

##### Fichas por título — Completo (Jogabilidade + Estética) e Somente Estética

#### NordGames — Fichas detalhadas (Parte 1)

> Convenção: **Classificação: Completo** = ficha cobre Jogabilidade + Estética.
> Nada aqui afirma que um elemento já existe no código. Itens vindos do plano
> das 320 etapas aparecem como "a preservar"; o resto é proposta de design.
> **Lacunas** = pontos a verificar no código e fechar antes de congelar a ficha.
> Contexto comum: NordGames com multiplayer/multitap (vários celulares na mesma
> tela/sala), celular como controle, bots preenchendo vagas e salas online.
#### NordGames — Fichas detalhadas (Parte 2)

> Fichas de desenho completo (jogabilidade + estética) no contexto NordGames: salas multiplayer, multitap com celulares como controles, bots para completar vagas e tela principal compartilhada quando aplicável. Nada aqui afirma existência no código; itens marcados como lacuna são pontos a verificar/fechar antes de considerar a ficha implementada.
#### NordGames — Fichas detalhadas (Parte 3)

Contexto comum: plataforma NordGames simplificada, multiplayer e multitap (vários toques simultâneos no mesmo aparelho, além de online e contra IA). Todas as fichas abaixo são da categoria **Completo**: jogabilidade e estética especificadas para implementação, sem depender de decisão posterior de gênero ou de regra central. Valores numéricos são ponto de partida de balanceamento para playtest, não promessa de tuning final.

##### Completo

##### Somente Estética — checklist visual objetivo

Escopo desta seção: apenas verificação visual dos quatro jogos abaixo. Mecânica, regras e balanceamento não são reabertos aqui; cada item é conferível em tela (sim/não) em aparelho real e em captura.

##### Acréscimos da revisão (Helena, 30/12): títulos do catálogo sem ficha

O catálogo da develop tem 33 títulos. As fichas acima cobrem 31 (27 Completo e 4 Somente Estética). Os dois ocultos do Lote 6 não tinham ficha; as duas abaixo saem da develop e do plano, como ponto de partida.

## Critério de pronto

Uma etapa só está pronta quando cumpre tudo isto:

- Código, teste e merge com CI verde, um PR por etapa, com revisor diferente do autor.
- O aceite escrito na etapa, provado no aparelho real quando a etapa fala em aparelho.
- Nada que a Copa de Natal consertou volta a quebrar.
- Peso dentro do orçamento e procedência de cada ativo registrada.
- Macro, auto-clique e sobreposição se desligam sozinhos quando um jogo abre (SPEC-40).
- No ar funcionando, e o Nicolas diz que está pronto.

## Decisões que destravam etapas

| Decisão do Nicolas | Etapas que dependem dela |
|---|---|
| Copa de Natal e base congelada | 1 |
| Skill de jogos e local da pasta GameDev (#381) | 2 |
| RN-01 e orçamento de peso por jogo | 3 |
| Nomes da SPEC-37 | 4 |
| Android fraco de referência | 8 |
| Onde guardar o estado das salas, com backup comprovado | 39 |
| Servidor TURN, que tem custo | 45 |
| Qual versão vale quando a ficha diverge da develop | 52, 88, 96, 104, 112, 120, 129, 137, 145, 162, 170, 178, 186, 194, 202, 211, 219, 227, 235, 243, 260, 268, 276, 284, 292, 300, 308, 317, 325 |
| Mostrar os dois jogos ocultos na vitrine | 332 |
| Revisão de marcas no INPI | 345 |
| Lançamento da demo e o que é pronto | 347 |
| Jogo âncora em Godot e distribuição | 349, 353 |

## Lista de etapas

### Fase 0 — Base limpa e medida (etapas 1 a 10) — agora etapas 1 a 10

- [ ] 1. **Congelar e publicar a base** — Copa de Natal (branch local/arqueiros-hub) em PRs por jogo corrigido, com qa/DECISOES-COPA-NATAL.md; worktrees conferidos contra o develop; mudanças de Natal do Kart no GitHub. Aceite: nada importante só no localhost; testes verdes; status real de #407, #427 e PRs do Bluetooth anotado (era a 1)
- [ ] 2. **Skill de jogos no develop** — #379 mesclado; #381 conciliado com ele; pasta GameDev no lugar definitivo. Aceite: skill no develop; pasta movida (decisão do Nicolas sobre #381 e o local D) (era a 2)
- [ ] 3. **RN-01 e orçamento de peso** — Manter a regra ou revisão estreita (asset gerado pela equipe, com orçamento, licença, cache e fallback); sugestão de até 8 MB por jogo e 2 MB novos por etapa. Aceite: decisão registrada na policy (decisão do Nicolas) (era a 3)
- [ ] 4. **Nomes SPEC-37** — Redline, Gridlock, Trench com subtítulo, troca do Arka-Nord; #407 levado ao develop sem trocar IDs. Aceite: nomes no catálogo (decisão do Nicolas) (era a 4)
- [ ] 5. **Origem e licença dos ativos** — Registro de procedência de capa, textura, animação e áudio; remoção do que não tem origem. Aceite: nenhum ativo sem origem (era a 5)
- [ ] 6. **APK 1.1.0.2 do controle Bluetooth** — Segredos da keystore ou geração fora do GitHub; teste de delay no aparelho. Aceite: delay medido em ms; nenhum APK antigo com rótulo novo (era a 6)
- [ ] 7. **Inventário dos 33 jogos e emuladores** — Matriz de modos, vagas, bots, entradas, câmera, rede, 2D ou 3D real; ocultos marcados. Aceite: matriz no painel; nomes como Apex Run ligados ao ID certo (era a 7)
- [ ] 8. **Aparelhos de referência** — PC Lugia, POCO X7 Pro, Android fraco, tablet; iOS só se houver suporte. Aceite: lista fechada (Nicolas confirma o Android fraco) (era a 8)
- [ ] 9. **Linha de base** — 5 capturas por jogo na mesma semente; benchmark de render, RAM, tamanho, rede, temperatura e tempo até jogar. Aceite: pasta 'antes' completa (era a 9)
- [ ] 10. **Painel de aceite x/320** — Painel versionado com dono, dependência, evidência, teste, rollback e os três números por jogo. Aceite: 0/320 publicado (era a 10)
  - **Revisão — Contador:** com a lista única, o contador vigente do painel é x/353 (ficha da SPEC-41). O x/320 do texto acima é a numeração de origem, mantida para rastrear o plano das 320.

### Fase 1 — Kit visual comum, NordRender (etapas 11 a 26) — agora etapas 11 a 26

- [ ] 11. **Direção de arte por família** — Três camadas (portal, jogo, cenário e personagem); pranchas de luz por faixa. Aceite: comparação lado a lado com os prints escolhidos (era a 11)
- [ ] 12. **Renderizador comum** — Sombras suaves, ACES, sRGB, resolução adaptativa. Aceite: cena de teste usa uma função só (era a 12)
- [ ] 13. **Qualidade em 4 níveis** — Baixa, Média, Alta automáticas pelos 3 primeiros segundos; Ultra manual; salvo por aparelho. Aceite: celular desce sozinho; conteúdo nunca cortado antes de efeito (era a 13)
- [ ] 14. **Pós-processamento** — Bloom, antisserrilhado, oclusão, vinheta, DOF leve, motion blur opcional, cor por preset. Aceite: 60 fps no POCO com pós ligado (era a 14)
- [ ] 15. **Luz e céu** — 5 presets procedurais com céu por shader. Aceite: os 5 na cena de teste (era a 15)
- [ ] 16. **Materiais procedurais** — Madeira, couro, tecido, metal, pedra, vidro e água, via Material Maker. Aceite: cena sem superfície lisa padrão (era a 16)
- [ ] 17. **Modelos** — Carregador .glb (Draco ou Meshopt, KTX2, cache, limite) desligado até a etapa 3; geometria modular com LOD e instâncias. Aceite: peso medido; meshoptimizer onde houver malha (era a 17)
- [ ] 18. **Terreno, estruturas e física** — FastNoiseLite com semente, colisão e navmesh; Jolt e Recast onde se justificam. Aceite: teste de colisão independe da aparência (era a 18)
- [ ] 19. **Personagens e animação** — Rig articulado, antecipação, impacto, recuperação, contato de pés e mãos. Aceite: ciclo de andar, correr, atacar e morrer no piloto (era a 19)
- [ ] 20. **Partículas e efeitos** — Effekseer com fallback: poeira, faísca, fumaça, chuva, água, explosão, confete. Aceite: limite adaptativo por qualidade (era a 20)
- [ ] 21. **Som original** — Biblioteca de sons próprios, mistura por estado, volume separado, sem música irritante. Aceite: nenhuma melodia de terceiros (era a 21)
- [ ] 22. **Rig de câmera** — Tremor, zoom de chefão, FOV com velocidade, transição sem corte seco. Aceite: troca de cenário sem tela preta (era a 22)
- [ ] 23. **HUD e UI padrão** — Fonte, botões para toque e controle, foco de gamepad, painel sem rolagem. Aceite: checklist de UI no piloto (era a 23)
- [ ] 24. **Medidor de desempenho** — fps e chamadas de desenho num canto, em modo de teste. Aceite: números visíveis no PC e no celular (era a 24)
- [ ] 25. **Prints automáticos** — Script das 5 capturas e comparação em CI. Aceite: regressão visual aparece no CI (era a 25)
- [ ] 26. **Kit empacotado** — Perfis, fallback, lazy loading, limpeza; uso documentado na skill. Aceite: cena de teste completa no PC e Baixa sozinha no celular (era a 26)

### Fase 2 — Entrada e multitap local (etapas 27 a 37) — agora etapas 27 a 37

- [ ] 27. **NordInput** — Uma abstração para teclado, gamepad, toque e celular: mover, A, B, pausa por vaga. Aceite: piloto jogável nos 4 meios sem código específico (era a 27)
  - **Ampliação aprovada por Nicolas em 01/01/2027 22h22 BRT (prioridade imediata):** NordInput e a entrada ativa abrangem o **NordTool inteiro**, não apenas a biblioteca/partida. Hot-swap em tempo real sem recarregar sessão: gamepad (D-pad/analógico, foco visível espacial, confirmar/voltar e prompts), touch (alvos confortáveis, sem controle físico) e mouse/teclado no PC. Navegar menus, listas, formulários, configurações, modais e launchers; controles próprios de jogos/emulação têm prioridade, sem duplo disparo. Não simular teclas globais em campo editável ou confirmar ação destrutiva sem a confirmação já exigida.
  - **Joystick flutuante:** área livre da metade esquerda (toda a tela apenas em jogos de toque único, excluídos alvos e câmera), base na posição exata do primeiro pointerdown, arrasto radial normalizado em [-1,1], clamped follow no raio máximo, inversão sem levantar o dedo, neutro/ocultação no pointerup/cancel/lost capture e mudança de contexto. Guia discreto ∞/anel, base e knob translúcidos, deadzone 10–15% (padrão 12%), raio em tamanho físico aproximado/CSS ajustado ao viewport e tamanho escolhido, DynamicOrigin desligável, isolamento por pointerId/fingerId. Preservar direcional digital nos puzzles e entrada de toque direto específica; preferências legítimas e mão/câmera não se tornam entradas duplicadas.
- [ ] 28. **Hub de dispositivos** — Identidade estável por sessão, remapeamento salvo, deadzone, curvas, vibração. Aceite: dois controles trocam de ordem sem trocar vagas (era a 28)
- [ ] 29. **Canal direto** — Comandos pelo WebRTC do Espelho, sem reenvio e com sequência; último estado coalescido; WebSocket de reserva. Aceite: atraso cai em jogo rápido (era a 29)
- [ ] 30. **Diagnóstico de latência** — Ida e volta por vaga, fps e perfil na pausa; aviso na sala acima de 50 ms. Aceite: atraso visível por controle (era a 30)
- [ ] 31. **Celular por QR** — Página leve sem instalar, layout do jogo sozinho, mão privada, eixos independentes e neutro ao soltar. Aceite: Truco com a mão só no celular da vaga (era a 31)
- [ ] 32. **App Android como controle Bluetooth** — v4 com delay corrigido (#427, infra #380; PRs #411 e #412 a conferir) como mais uma vaga. Aceite: delay medido no aparelho (era a 32)
- [ ] 33. **Multitap local** — Apertar A ou Start entra; até 8 vagas; cores e nomes automáticos; completar com bots opcional. Aceite: 4 controles e 2 celulares na mesma tela em até 10 s (era a 33)
  - **Ampliação E033:** uma entrada local ativa define P1, novos dispositivos entram automaticamente nas vagas livres/assistidas por bots, HUD e bindings coerentes; manter identidade nas desconexões e reconexões, nunca roubar vaga online. Em partidas já iniciadas, entrada automática somente na janela segura que o modo suporta, com fila e indicação no HUD; não reiniciar sessão, alterar alvo/regras ou ultrapassar capacidade. Validar 1/2/4/8, toque + ações independentes, ausência de efeito do analógico direito na navegação e troca de ordem.
- [ ] 34. **Telas** — Compartilhada, privada e híbrida; split opcional de 2 a 4 na TV. Aceite: Four Colors, Arkanoid e Kart com 2 telas (era a 34)
- [ ] 35. **Preferências e acessibilidade** — Áudio separado, vibração, texto grande, daltonismo, menos flash e movimento, navegação sem mouse. Aceite: perfil salvo por conta e aparelho (era a 35)
- [ ] 36. **Salvar e retomar** — Esquema versionado, proteção contra corrupção, aviso offline. Aceite: pausar, sair, voltar e recarregar sem perder (era a 36)
- [ ] 37. **Fim de partida** — Vencedor, placar, revanche em 1 botão, mesma turma para a próxima. Aceite: igual nos pilotos (era a 37)

### Fase 3 — Multiplayer online (etapas 38 a 49) — agora etapas 38 a 49

- [ ] 38. **Contrato de sessão** — Protocolo versionado, vagas, autoridade, espectador; adaptadores por gênero. Aceite: nenhuma sala duplicada dentro de um jogo (era a 38)
- [ ] 39. **Salas que não somem** — Estado da sala fora da memória do servidor. Aceite: sala sobrevive a reinício e nova versão (era a 39)
- [ ] 40. **Entrar por link** — Link para WhatsApp e QR; código de 4 letras de reserva; convidado só com apelido e avatar. Aceite: convidado em até 3 interações (era a 40)
- [ ] 41. **Lista de salas e amigos** — Salas ativas, ocupação, latência, filtros por modo e versão. Aceite: entrar direto da lista (era a 41)
- [ ] 42. **Ciclo de vida** — Reconectar na mesma vaga, host transferível, sala vazia encerra em 5 min. Aceite: nenhum estado preso depois de falha (era a 42)
- [ ] 43. **Turnos e informação privada** — Servidor valida vez e ação; mensagem pública nunca leva mão nem frota. Aceite: pacote de terceiros sem carta secreta (era a 43)
- [ ] 44. **Tempo real** — Input por tick, interpolação, predição e reconciliação; host casual não alimenta ranking. Aceite: Kart e Krunker fluidos com 100 ms (era a 44)
- [ ] 45. **Conexão entre redes** — Servidor TURN, se o teste mostrar necessidade (decisão do Nicolas sobre custo). Aceite: partida entre duas redes que não abria (era a 45)
- [ ] 46. **Presença e bots** — Vaga reservada 60 s com bot; nome e progresso preservados. Aceite: derrubar o Wi-Fi não derruba a partida (era a 46)
- [ ] 47. **Espectador** — Quem chega assiste e entra na rodada seguinte. Aceite: entrada sem dessincronia (era a 47)
- [ ] 48. **Segurança e economia** — Limite de taxa, denúncia, sessão única, economia do Wilddraw no servidor. Aceite: saldo do cliente nunca aceito (era a 48)
- [ ] 49. **Piloto de rede** — Four Colors, Bombardeio, Kart e Wilddraw com atraso de 50, 100 e 200 ms, perda de 1% e 5%; 8 celulares na mesma sala; Truco entre duas casas. Aceite: abaixo de 50 ms na sala; Truco sem cair (era a 49)

### Fase 4 — Pilotos: Nord Kart, Wilddraw e Four Colors (etapas 50 a 73) — agora etapas 50 a 76

- [ ] 50. **Prova comparativa curta** — Uma cena do Wilddraw e uma pista do Kart com o kit; alternativa ao Three.js só se necessário; mesma semente no aparelho fraco. Aceite: relatório com captura, tempo de quadro, latência e memória; jogo segue jogável (era a 50)

#### Nord Kart Deluxe (etapas 51 a 57) — agora etapas 51 a 58
> Preservar (unidade 1): trabalho de Natal da Helena; corrigir bots que não terminam o Grande Prêmio. Foco (unidades 2 a 5): HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit. Aceite específico (unidades 6 e 7): 8 vagas e 8 bots completam o GP; calor medido no celular.
- [ ] 51. **Nord Kart Deluxe — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: trabalho de Natal da Helena; corrigir bots que não terminam o Grande Prêmio. (era a 51)
  - **Ficha: Nord Kart**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** corrida de kart party para salas de 2–8 pilotos, bots completando o grid, multitap local e celulares como volante/controle.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `kart`; Corrida, 3D, 1 a 8 jogadores. Modos no catálogo: Grande Prêmio, Arena de Balões. Modos no registro dos jogáveis: Grande Prêmio (3 voltas), Arena de Balões. Cenários: Circuito Verde, Cânion do Deserto, Cidade Neon.
  - **Revisão — Regras que a develop já tem:** Drift carrega turbo em níveis. Itens: míssil, escudo, óleo, turbo. Balões: perde quem estourar todos.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover; Espaço/Z: ação principal; X/Shift: ação secundária; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 51 a 57):** Preservar: trabalho de Natal da Helena; corrigir bots que não terminam o Grande Prêmio. Foco: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Grande Prêmio, que vem do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada com a develop (Grande Prêmio de 3 voltas e Arena de Balões; drift que carrega turbo em níveis; itens míssil, escudo, óleo e turbo).
- [ ] 52. **Nord Kart Deluxe — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** copa maluca de karts pelos mundos do Nord, com itens, atalhos e reviravoltas até a última curva.
  - **Modos:** corrida rápida, copa de 4 pistas, batalha de balões, contrarrelógio, equipes e modo espelhado.
  - **Modos de entrada:** solo contra bots, sala pública/privada, multitap na mesma tela e espectador com câmera livre e replay.
  - **Objetivo:** terminar na melhor posição usando drift, turbo, itens e atalhos, sem cair da pista.
  - **Vitória:** primeiro lugar na corrida ou maior soma de pontos da copa; bônus por volta rápida e itens bem usados.
  - **Derrota:** chegar atrás dos rivais; quem abandona ou desconecta é substituído por bot na mesma posição aproximada.
  - **Controles (celular-controle):** inclinar como volante ou setas, botões de acelerar, frear/drift, item e olhar para trás.
  - **Controles alternativos:** direção assistida, acelerador automático opcional, drift simplificado e vibração ao bater ou usar item.
  - **Câmera:** perseguição atrás do kart com leve afastamento no turbo; no celular, mapa da pista, posição e item guardado.
  - **Core loop:** largar → pegar caixas de item → drift nas curvas para turbo → atacar/defender → disputar a posição final.
  - **Progressão na partida:** itens melhores para quem está atrás, atalhos que exigem turbo, perigos de pista em ciclos previsíveis.
  - **Progressão meta:** personagens, karts e rodas, pistas e copas, skins, recordes e troféus por sala.
  - **HUD:** posição grande, volta, tempo, item atual, mapa com rivais, velocidade e aviso de item vindo por trás.
  - **Feedback:** som e vibração de turbo, alerta de casco/míssil, câmera treme leve em batidas e comemoração ao ultrapassar.
  - **Balanceamento:** itens de recuperação fortes mas com aviso e defesa possível; bots com ritmo e uso de item por nível.
  - **Balanceamento fino:** invencibilidade breve após ser atingido, para não encadear punições e tirar o jogador da corrida.
  - **Lacunas a fechar:** sincronização de itens e colisões entre celulares, lag em multitap e regra de substituição por bot.
  - **Lacunas a fechar:** câmera dividida ou tela única no multitap, tamanho do grid por desempenho e punição por andar na contramão.
  - **Elementos adicionados:** batalha de balões, atalhos, item defensivo, replay, espectador e copa com pontos.
  - **Elementos adicionados:** assistências por jogador, modo sem itens para corrida pura e daltonismo com símbolos nos itens.
  - **Revisão — Acréscimo de jogabilidade:** Preservar: corrigir os bots que não terminam o Grande Prêmio.
  - **Revisão — Acréscimo de jogabilidade:** Pistas da develop: Circuito Verde, Cânion do Deserto e Cidade Neon.
  - **Revisão — Lacuna nova:** Aceite do plano: 8 vagas e 8 bots completam o GP; calor medido no celular.
- [ ] 53. **Nord Kart Deluxe — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit. (era a 52)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** kart cartoon colorido, personagens expressivos, pistas temáticas exageradas e leitura imediata da pista.
    - **Paleta e leitura:** cores saturadas por pista, kart de cada jogador com cor e ícone próprios, caixas de item brilhantes e padronizadas.
    - **Texturas:** superfícies lisas e foscas, grama, areia, gelo e lava com comportamento visual claro antes de entrar nelas.
    - **Iluminação:** luz alegre e uniforme, brilho de turbo e itens, sombras simples para posicionar o kart em saltos.
    - **Efeitos:** chamas de turbo, faíscas de drift, estrela de invencibilidade, splash em água e confete no pódio.
    - **Animações:** personagem inclinando nas curvas, comemorando, ficando tonto ao bater e kart quicando em rampas.
    - **Animações de ambiente:** torcida, animais da pista, perigos animados com aviso prévio e telões com a classificação.
    - **UI/UX de sala:** escolha de personagem/kart no celular, prontidão, copa e itens configuráveis visíveis para todos.
    - **UI/UX em partida:** posição e item enormes, botões nas bordas, mapa simples e nenhum menu durante a corrida.
    - **Identidade sonora:** motor agudo de kart, jingle por pista, som distinto por item e torcida reagindo a ultrapassagens.
- [ ] 54. **Nord Kart Deluxe — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit. (era a 53)
- [ ] 55. **Nord Kart Deluxe — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit. (era a 54)
- [ ] 56. **Nord Kart Deluxe — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: HDRI de entardecer, pista PBR, kart modelado com rodas e volante, faíscas e marcas do drift, FOV com velocidade, replay na chegada, câmera de perseguição e cockpit. (era a 55)
- [ ] 57. **Nord Kart Deluxe — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular. (era a 56)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 58. **Nord Kart Deluxe — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 vagas e 8 bots completam o GP; calor medido no celular. (era a 57)

#### Wilddraw (Arqueiros) (etapas 58 a 64) — agora etapas 59 a 66
> Preservar (unidade 1): questionário, 20 biomas, 220 mobs, 660 animações, 100 poderes; nada de recomeçar. Foco (unidades 2 a 5): cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz. Aceite específico (unidades 6 e 7): campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga.
- [ ] 59. **Wilddraw (Arqueiros) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: questionário, 20 biomas, 220 mobs, 660 animações, 100 poderes; nada de recomeçar. (era a 58)
- [ ] 60. **Wilddraw (Arqueiros) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz. (era a 59)
- [ ] 61. **Wilddraw (Arqueiros) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz. (era a 60)
- [ ] 62. **Wilddraw (Arqueiros) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz. (era a 61)
- [ ] 63. **Wilddraw (Arqueiros) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cartoon 3D, um bioma por vez, avatar primeiro (decisão 73), equipamento visível, abertura medieval sem tela preta, feitiços com luz. (era a 62)
- [ ] 64. **Wilddraw (Arqueiros) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga. (era a 63)
- [ ] 65. **Wilddraw (Arqueiros) — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim (etapa nova, revisão Helena)
  - **Wilddraw — checklist visual**
  - [ ] Avatar/personagem do jogador e dos rivais com silhueta e cor próprias, reconhecíveis em tamanho pequeno na mesa.
  - [ ] Cartas com arte, cor e símbolo legíveis na mão cheia e na pilha de descarte, sem depender só de cor.
  - [ ] Carta especial/efeito com ícone central grande e moldura distinta das cartas comuns.
  - [ ] Jogador da vez destacado por anel/seta e nome; direção do turno visível e invertendo quando aplicável.
  - [ ] Contador de cartas por rival e estado de "uma carta" (alerta) com marcador visual próprio.
  - [ ] Animação de comprar/jogar ≤0,6 s, sem cobrir a carta do topo da pilha ao terminar.
  - [ ] Fundo/cenário não compete com as cartas: contraste AA entre cartas, textos e fundo em todos os temas.
  - [ ] Botões de ação e confirmação com alvo ≥44×44 px e estado desabilitado claramente diferente.
  - [ ] Opção de reduzir movimento/flashes mantém todos os marcadores de estado visíveis.
  - **Acréscimo da revisão (Helena, 30/12).** O checklist acima descreve um jogo de cartas de descarte (pilha, direção do turno, "uma carta"), que não é o Wilddraw. Na develop (id `limiar`) e no plano, o Wilddraw é aventura de arqueiros em 3D: tiro automático em movimento, cartas de habilidade a cada avanço, guardião a cada cinco capítulos, 20 biomas, 220 mobs e 100 poderes no Preservar. Só os itens de carta com arte, ícone e símbolo legíveis valem para a tela de escolha de habilidades. O checklist acima fica como está. Para o Wilddraw, a conferência visual é esta:
  - [ ] Avatar primeiro (decisão 73): personagem do jogador com silhueta e cor próprias, reconhecível com 8 jogadores na tela.
  - [ ] Equipamento visível no avatar: o que se equipa aparece no modelo.
  - [ ] Abertura medieval sem tela preta, do menu ao primeiro bioma.
  - [ ] Biomas da develop (Jardim das Ruínas, Estufas de Geada e Ruínas do Eclipse) com piso, obstáculo e mob em contraste AA entre si, um bioma por vez.
  - [ ] Projéteis do jogador e dos mobs em cores e formas diferentes, sempre visíveis sobre o cenário.
  - [ ] Feitiços com luz (Foco) que não escondem mob, projétil nem aliado caído.
  - [ ] Cartas de habilidade (A Fonte, o Vigia, a Roda e o Guia do Ônus) com ícone grande e efeito legível sem ler texto longo.
  - [ ] Aliado caído com marcador e anel de reviver visível para todos.
  - [ ] Guardião com barra de vida, fase e aviso de ataque telegrafado.
  - [ ] Arena PvE com placar de pontos por jogador sempre visível.
  - [ ] Opção de reduzir movimento e flashes mantém projéteis e marcadores de estado visíveis.
  - [ ] Coop de 8 até o chefe (Aceite do plano) sem queda de quadro visível no pico de mobs, medido em celular real.
- [ ] 66. **Wilddraw (Arqueiros) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: campanha de 10 min, coop de 8 até o chefe, ranking sem vantagem paga. (era a 64)

#### Four Colors (UNO) (etapas 65 a 71) — agora etapas 67 a 74
> Preservar (unidade 1): regra Espelhinho, distribuição uma por uma, modos clássico, caótico e rápido. Foco (unidades 2 a 5): mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado. Aceite específico (unidades 6 e 7): servidor rejeita jogada fora da vez; reconexão recupera mão.
- [ ] 67. **Four Colors (UNO) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: regra Espelhinho, distribuição uma por uma, modos clássico, caótico e rápido. (era a 65)
- [ ] 68. **Four Colors (UNO) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado. (era a 66)
- [ ] 69. **Four Colors (UNO) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado. (era a 67)
- [ ] 70. **Four Colors (UNO) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado. (era a 68)
- [ ] 71. **Four Colors (UNO) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de feltro, luz de pendente, cartas com brilho e expressão, embaralhar animado. (era a 69)
- [ ] 72. **Four Colors (UNO) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão. (era a 70)
- [ ] 73. **Four Colors (UNO) — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim (etapa nova, revisão Helena)
  - **Four Colors — checklist visual**
  - [ ] Quatro cores das cartas também distinguidas por símbolo/forma impresso na carta.
  - [ ] Carta jogável, não jogável e carta em foco/hover têm 3 estados visuais claros (elevação, brilho ou esmaecimento).
  - [ ] Carta especial (comprar, pular, inverter, coringa) reconhecível pelo ícone central sem ler texto.
  - [ ] Cor atual da mesa exibida em indicador grande e persistente, atualizado no mesmo frame da jogada.
  - [ ] Mão do jogador legível com até 15 cartas (sobreposição não esconde cor nem símbolo da carta de trás).
  - [ ] Verso das cartas dos rivais uniforme, com contador de cartas visível por jogador.
  - [ ] Direção do turno indicada por seta/anel animado ao redor da mesa, invertendo visivelmente quando a regra inverte.
  - [ ] Animação de jogar/comprar carta ≤0,6 s, sem bloquear a leitura da carta jogada.
  - [ ] Textos e números das cartas com contraste AA nas quatro cores, inclusive sobre amarelo.
  - **Acréscimo da revisão (Helena, 30/12).** O checklist acima bate com a develop (id `cartas`). Itens que faltavam, vindos do Preservar e do Foco do plano e das regras da develop:
  - [ ] Distribuição animada carta por carta (Preservar: distribuição uma por uma), sem pular para a mão pronta.
  - [ ] Regra Espelhinho (Preservar) com marcador visual próprio quando acontece.
  - [ ] Aviso ÚLTIMA! em destaque, com contagem do tempo para avisar e marcação de quem esqueceu e comprou 2.
  - [ ] Modo Caótico: acúmulo de +2 e +4 com contador grande; troca de mãos (7) e giro das mãos (0) animados e legíveis.
  - [ ] Modo Rápido: relógio de 8 s por jogada visível para todos.
  - [ ] Mesa de feltro com luz de pendente (Foco), nos três temas da develop (Feltro verde, Neon e Madeira), sem perder contraste das cartas.
  - [ ] Embaralhar animado (Foco) com duração curta, sem atrasar a primeira jogada.
  - [ ] Mão do jogador aparece só no celular da vaga; a tela comum mostra só o verso e o contador.
- [ ] 74. **Four Colors (UNO) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: servidor rejeita jogada fora da vez; reconexão recupera mão. (era a 71)

- [ ] 75. **Teste de festa** — 4 controles e 2 celulares no Wilddraw e no Four Colors, cronometrando a entrada. Aceite: cada pessoa jogando em até 10 s (era a 72)
- [ ] 76. **Fechar o piloto** — Relatório com antes e depois, velocidade medida por unidade, primeira estimativa de prazo. Aceite: visual aprovado e lotes liberados (decisão do Nicolas) (era a 73)

### Fase 5 — Experiência da plataforma (etapas 74 a 83) — agora etapas 77 a 86

- [ ] 77. **Biblioteca e navegação** — Filtros por gênero, jogadores, online ou offline; favoritos, recentes e continuar; sem overflow. Aceite: achar e abrir um jogo sem instrução no PC, celular e tablet (era a 74)
- [ ] 78. **Home com destaques** — Carrossel com vídeo curto de cada jogo, gerado das capturas. Aceite: Jogar agora em 1 toque da home (era a 75)
- [ ] 79. **Jogar agora e Jogar com amigos** — Um botão cria a sala com QR e link; opções avançadas opcionais. Aceite: dono em 2 cliques; convidado em até 3 interações; até 10 s (era a 76)
- [ ] 80. **Saguão em grupo** — Votação do próximo jogo, times automáticos, Pronto e contagem. Aceite: turma troca de jogo sem voltar ao menu (era a 77)
- [ ] 81. **Tutorial de 15 segundos** — Demonstração curta dos comandos, repetida no controle. Aceite: presente nos pilotos (era a 78)
- [ ] 82. **Perfil e avatar** — Nome, cor, avatar cartoon no padrão do Wilddraw, vitórias por jogo. Aceite: avatar igual em todos os jogos (era a 79)
- [ ] 83. **Progresso** — XP de todos os jogos e conquistas, guardados entre sessões. Aceite: progresso volta depois de fechar o app (era a 80)
- [ ] 84. **Copa e torneio** — Chaveamento automático, placar geral da noite, histórico da Copa guardado. Aceite: noite de jogos sem planilha (era a 81)
- [ ] 85. **Ranking, missões e Diário** — 1 tentativa por dia, antifraude básico, só resultado validado conta. Aceite: ranking no backend; treino não pontua (era a 82)
- [ ] 86. **Teste de primeira vez** — 4 pessoas que nunca usaram o NordGames entram numa partida. Aceite: cada uma em até 10 s, num teste com o Nicolas (era a 83)

### Fase 6 — Lotes dos outros 30 jogos (etapas 84 a 299) — agora etapas 87 a 332

> Seis lotes por reaproveitamento; cada jogo ocupa 7 etapas seguidas; cada lote fecha com aprovação e publicação no develop atrás de flag. Dentro do lote, a ordem final segue os jogos mais jogados na Copa de Natal.

#### Lote 1 — Corrida e veículos (84 a 118) + fechamento (119) — agora etapas 87 a 126

#### Fast and Furious (etapas 84 a 90) — agora etapas 87 a 94
> Preservar (unidade 1): Fuga, Entrega, Derby e Corrida. Foco (unidades 2 a 5): cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer. Aceite específico (unidades 6 e 7): 8 vagas sem atravessar prédio; custo de render medido no Android.
- [ ] 87. **Fast and Furious — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Fuga, Entrega, Derby e Corrida. (era a 84)
  - **Ficha: Fast and Furious**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `caos`; Corrida, 3D, 1 a 8 jogadores. Modos no catálogo: Fuga Policial, Entrega Expressa, Derby de Demolição, Corrida de Rua. Modos no registro dos jogáveis: Fuga Policial, Entrega Expressa, Derby de Demolição, Corrida de Rua. Cenários: Centro, Porto, Cidade à noite.
  - **Revisão — Regras que a develop já tem:** Drift com marcas e fumaça. Nitro. Níveis de procurado. Física de colisão.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover; Espaço/Z: ação principal; X/Shift: ação secundária; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 84 a 90):** Preservar: Fuga, Entrega, Derby e Corrida. Foco: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android.
  - **Revisão — Conferência da ficha:** a ficha acima não cita procurado, que vem do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada com os 4 modos da develop.
- [ ] 88. **Fast and Furious — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** corredores de rua numa cidade noturna disputam entregas, fugas e rachas; sem personagens nem marcas de franquia — identidade própria de rua, neon e nitro.
  - **Modos (a preservar):** Fuga (escapar da perseguição), Entrega (levar pacote contra o relógio), Derby (demolição em arena) e Corrida (circuito/ponto a ponto na cidade).
  - **Objetivo:** por modo — despistar a polícia, entregar no prazo com o carro inteiro, ser o último rodando no Derby, cruzar a linha primeiro na Corrida.
  - **Vitória:** cumprir o objetivo do modo; em sala, placar acumulado da sequência de modos define o campeão da noite.
  - **Derrota:** ser cercado/preso na Fuga, estourar o prazo ou destruir o pacote na Entrega, carro inutilizado no Derby, chegar atrás na Corrida.
  - **Controles (celular como controle):** volante por inclinação ou botões laterais (escolha do jogador), acelerador/freio em botões grandes, nitro e freio de mão; no multitap cada celular é um carro.
  - **Câmera:** perseguição atrás do carro com FOV que abre no nitro (foco do plano), câmera de capô opcional; minimapa com rota e perseguidores.
  - **Core loop:** acelerar → escolher atalho ou rua segura → usar nitro na reta → gerenciar dano/calor policial → entregar/cruzar e partir para a próxima.
  - **Regras-chave:** cidade procedural com quarteirões e atalhos; dano afeta desempenho por estágios; nível de perseguição sobe com infrações e cai escondido fora da vista policial.
  - **Desafios:** tráfego civil, barreiras policiais, ruas molhadas com menos aderência, entregas frágeis que punem batida, rivais que bloqueiam a rota.
  - **Itens/progressão:** nitro coletável, reparo rápido em oficinas, garagem com carros desbloqueáveis por desempenho (aceleração, curva, resistência) e cosméticos; Copa iguala carros.
  - **HUD/feedback:** velocímetro, nitro, dano, nível de perseguição, seta de rota e distância; vibração do celular em batida e ao ativar nitro; aviso de atalho descoberto.
  - **Balanceamento:** rubber-banding leve e declarado nas corridas casuais, desligável no competitivo; bots com linhas de direção e erros por nível; 8 vagas sem atravessar prédio (aceite do plano — colisão de quarteirão confiável) e custo de render medido no Android.
  - **Multiplayer/bots/salas:** sala online com host autoritativo, predição local do próprio carro e reconciliação (modelo corrida do plano); multitap local com tela dividida ou telas individuais; bots completam o grid.
  - **Tutorial/onboarding:** primeira Entrega curta ensina dirigir, nitro e minimapa; Fuga apresenta nível de perseguição de forma guiada.
  - **Lacunas a fechar:** confirmar no código os quatro modos e a cidade procedural; fechar tamanho da cidade, nº de carros, física (arcade × simulação leve) e regra de prisão; medir fps e tamanho de download em celular real antes de prometer 8 vagas.
  - **Elementos adicionados (proposta):** modo comboio cooperativo (proteger o entregador), foto de chegada, desafios de radar (velocidade máxima na rua), clima que muda aderência entre rodadas.
  - **Rejogabilidade:** sequência de modos na mesma noite, atalhos por descobrir e garagem puxam revanche.
  - **Aceite/prova:** 8 vagas sem atravessar prédio, custo de render medido no Android, Fuga e Corrida completas online com bots.
  - **Revisão — Acréscimo de jogabilidade:** A develop tem **níveis de procurado** na Fuga Policial: a ficha pode detalhar que cada nível põe mais viaturas e bloqueios.
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Centro, Porto e Cidade à noite.
  - **Revisão — Lacuna nova:** Aceite do plano: 8 vagas sem atravessar prédio e custo de render medido; o meshoptimizer do Foco é biblioteca nova e fica com o Nicolas.
- [ ] 89. **Fast and Furious — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer. (era a 85)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** cidade noturna neon (foco do plano), letreiros fictícios, carros estilizados com pintura chamativa por jogador, leitura clara de rota e perigo.
    - **Texturas/materiais:** asfalto molhado com reflexo (foco do plano), vidro dos prédios com janelas acesas, metal e fibra nos carros, poças espelhando neon.
    - **Iluminação:** neon colorido por distrito, faróis com cone de luz, luzes policiais piscando (com opção de reduzir flash), amanhecer só em telas de resultado.
    - **Efeitos:** nitro com chama e distorção de FOV, fumaça de pneu no drift, faíscas e amassados por estágio de dano, chuva fina opcional por rodada.
    - **Animações:** carro inclina na curva, suspensão comprime em lombada, rodas viram com o volante, capô vibra em alta velocidade.
    - **UI/UX:** HUD mínimo em corrida, minimapa legível, cores de jogador no carro e no placar, lobby da sala com escolha de modo e carro em 2 toques.
    - **Performance/acessibilidade:** cidade com LOD e meshoptimizer (foco do plano), qualidade automática por aparelho; opção de direção assistida e de reduzir flashes/tremor.
    - **Som (direção):** motor por faixa de rotação, nitro e sirene legíveis; trilha original de rua sem samples licenciados.
    - **Leitura visual:** rota, perseguidores e nitro reconhecíveis em velocidade, sem HUD competindo com a rua.
- [ ] 90. **Fast and Furious — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer. (era a 86)
- [ ] 91. **Fast and Furious — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer. (era a 87)
- [ ] 92. **Fast and Furious — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cidade procedural noturna, neon, rua molhada com reflexo, nitro com FOV, meshoptimizer. (era a 88)
- [ ] 93. **Fast and Furious — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android. (era a 89)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 94. **Fast and Furious — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 vagas sem atravessar prédio; custo de render medido no Android. (era a 90)

#### Fórmula 1 (Nord Grand Prix) (etapas 91 a 97) — agora etapas 95 a 102
> Preservar (unidade 1): Micro-Pistas, checkpoints, turbo, séries. Foco (unidades 2 a 5): circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4. Aceite específico (unidades 6 e 7): 8 competidores, checkpoints antiatalho, gatilho calibrado.
- [ ] 95. **Fórmula 1 (Nord Grand Prix) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Micro-Pistas, checkpoints, turbo, séries. (era a 91)
  - **Ficha: Nord Grand Prix**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** corrida de fórmula para salas de 2–8 pilotos, bots completando o grid, multitap com celulares como volante/controle e tela principal da corrida.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `micro`; Corrida, 2D, 1 a 8 jogadores. Modos no catálogo: Corrida de 3 voltas, Copa (90 s). Modos no registro dos jogáveis: Corrida de 3 voltas, Copa (90 segundos). Cenários: Serra da Neblina, Dunas de Âmbar, Porto das Lanternas, Anel do Cerrado, Geleira Boreal, Viaduto da Meia-Noite, Pedreira Rubra, Manguezal do Lume, Cratera Vespertina, Bosque dos Pinheiros, Circuito da Aurora, Falésias do Atlântico, Vale da Mina, Salinas do Horizonte, Curvas do Laranjal, Farol do Cabo Norte, Estação Mare Tranquillitatis, Bancada da Oficina, Mesa do Café, Circuito de Brinquedo.
  - **Revisão — Regras que a develop já tem:** Todos correm na mesma pista com câmera compartilhada. Acelere, freie, faça curvas e gaste turbo; a recarga acontece enquanto dirige. Passe pelos quatro checkpoints em sequência para completar cada volta. A Copa dura 90 segundos; a classificação usa voltas, checkpoints e pontos de condução.
  - **Revisão — Controles na develop (teclado e controle):** ↑: acelerar; ↓: frear; ←/→: dirigir; Espaço/Z: turbo.
  - **Revisão — Do plano das 320 (etapas 91 a 97):** Preservar: Micro-Pistas, checkpoints, turbo, séries. Foco: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Micro-Pistas, checkpoint, turbo, séries, câmera compartilhada e o tempo da Copa (90 s), que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge. A develop é corrida **2D vista de cima** em circuitos de brinquedo, com câmera compartilhada, 4 checkpoints por volta, turbo que recarrega dirigindo e 20 pistas. A ficha descreve Fórmula 1 com pneus, pit stop e cockpit. Vale a develop e o Preservar (Micro-Pistas, checkpoints, turbo, séries); 2D ou 2.5D segue com a decisão 4.
- [ ] 96. **Fórmula 1 (Nord Grand Prix) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** campeonato de grandes prêmios em circuitos fictícios do universo Nord, com classificação, pit stops e disputa por pontos.
  - **Modos:** corrida rápida, campeonato por etapas, classificação + corrida, contrarrelógio, equipes 2x2 e desafio de volta perfeita.
  - **Modos de entrada:** solo contra bots, sala pública/privada, multitap local e espectador com câmera de transmissão e replay.
  - **Objetivo:** completar as voltas na melhor posição, gerenciando pneu, combustível/energia, dano e janela de pit stop.
  - **Vitória:** cruzar em primeiro ou somar mais pontos no campeonato; bônus por volta mais rápida e corrida limpa.
  - **Derrota:** terminar atrás dos rivais, abandonar por dano total ou ficar sem energia; permite voltar aos boxes com custo alto.
  - **Controles (celular-controle):** inclinar o celular como volante ou setas na tela, botões de acelerar, frear, DRS/impulso e pit stop.
  - **Controles alternativos:** direção assistida, frenagem automática opcional, acelerador travado para acessibilidade e vibração de zebra/derrapagem.
  - **Câmera:** perseguição atrás do carro, cockpit opcional e câmera de transmissão para espectador; no celular, velocímetro e mapa do circuito.
  - **Core loop:** largar bem → disputar posição → gerenciar pneu/energia → pit stop no momento certo → atacar no fim da corrida.
  - **Progressão na partida:** desgaste de pneu, clima mudando, safety car virtual, bandeiras e estratégia de compostos macio/duro.
  - **Progressão meta:** circuitos, equipes e pinturas, licenças por desempenho, recordes de volta e troféus de campeonato por sala.
  - **HUD:** posição, volta, tempos e diferenças, velocidade, pneu e desgaste, energia, mapa com rivais e alertas de bandeira.
  - **Feedback:** vibração em zebra e contato, som de motor por rotação, faíscas, rádio da equipe com avisos curtos e úteis.
  - **Balanceamento:** bots com ritmo por nível e erros plausíveis; assistência de recuperação discreta para quem fica muito atrás, configurável na sala.
  - **Balanceamento fino:** impulso/DRS só em zonas e condições definidas, punição leve por cortar curva e colisão sem destruição instantânea.
  - **Lacunas a fechar:** sincronização de posição em alta velocidade entre celulares, tratamento de lag e de quem desconecta no meio da volta.
  - **Lacunas a fechar:** regras de contato e punição justas, tamanho do grid por desempenho e câmera multitap sem prejudicar quem joga.
  - **Elementos adicionados:** classificação, pit stop interativo, clima dinâmico, rádio da equipe, replay e espectador-transmissão.
  - **Elementos adicionados:** assistências configuráveis por jogador, daltonismo nos compostos e modo corrida curta para salas rápidas.
  - **Revisão — Acréscimo de jogabilidade:** Copa de 90 s: classificação por voltas, checkpoints e pontos de condução.
  - **Revisão — Acréscimo de jogabilidade:** Pit lane do Foco pode ser só cenário, sem regra de pneu.
  - **Revisão — Lacuna nova:** Aceite do plano: 8 competidores, checkpoints antiatalho e gatilho calibrado.
- [ ] 97. **Fórmula 1 (Nord Grand Prix) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4. (era a 92)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** fórmula estilizada semi-realista, carros limpos e legíveis, circuitos com identidade própria por cidade/paisagem.
    - **Paleta e leitura:** asfalto escuro, zebras vermelhas/brancas, carros em cores fortes por jogador e HUD de transmissão esportiva.
    - **Texturas:** asfalto com marcas de pneu, grama e brita nas áreas de escape, arquibancadas e placas de patrocinadores fictícios.
    - **Iluminação:** sol de tarde, reflexo no asfalto molhado, faróis em túnel e céu mudando com o clima da corrida.
    - **Efeitos:** fumaça de pneu, spray de chuva, faíscas de contato, poeira ao sair da pista e confete no pódio.
    - **Animações:** suspensão trabalhando, asas e DRS abrindo, equipe de boxes no pit stop e piloto comemorando no pódio.
    - **Animações de ambiente:** bandeiras, torcida, helicóptero de transmissão, nuvens e telões mostrando a corrida.
    - **UI/UX de sala:** escolha de equipe/pintura no celular, prontidão, configuração de voltas/clima/assistências visível para todos.
    - **UI/UX em partida:** botões grandes nas bordas, velocímetro legível, mapa simples e nenhum menu durante a volta.
    - **Identidade sonora:** motor por rotação, rádio da equipe, torcida, apito de pit stop e hino curto de pódio.
- [ ] 98. **Fórmula 1 (Nord Grand Prix) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4. (era a 93)
- [ ] 99. **Fórmula 1 (Nord Grand Prix) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4. (era a 94)
- [ ] 100. **Fórmula 1 (Nord Grand Prix) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: circuito com zebra, pit lane e túnel; 2D ou 2.5D depende da decisão 4. (era a 95)
- [ ] 101. **Fórmula 1 (Nord Grand Prix) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado. (era a 96)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 102. **Fórmula 1 (Nord Grand Prix) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 competidores, checkpoints antiatalho, gatilho calibrado. (era a 97)

#### Space Run (etapas 98 a 104) — agora etapas 103 a 110
> Preservar (unidade 1): Corrida, Asteroides, Coleta, inércia e gravidade. Foco (unidades 2 a 5): planetas com atmosfera, nebulosas procedurais, rastro dos propulsores. Aceite específico (unidades 6 e 7): ordem dos anéis e coleta sincronizadas sob carga de partículas.
- [ ] 103. **Space Run — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Corrida, Asteroides, Coleta, inércia e gravidade. (era a 98)
  - **Ficha: Space Run**
  - **Classificação:** Completo — corrida espacial arcade / desvio em alta velocidade com pista e rivais.
  - **Jogadores e sessão:** 1 jogador solo; 2–4 no versus (online, local multitap em tela dividida ou fantasmas, IA completa vagas); corrida de 2–4 minutos.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `espacial`; Corrida, 3D, 1 a 8 jogadores. Modos no catálogo: Corrida, Asteroides, Coleta. Modos no registro dos jogáveis: Corrida (2 voltas), Asteroides, Coleta de cristais. Cenários: Nebulosa, Cinturão, Sistema binário.
  - **Revisão — Regras que a develop já tem:** Naves com inércia: girar, acelerar e frear; o espaço dá a volta nas bordas. Planetas puxam pela gravidade; bater num planeta explode a nave (volta em 2 s). Laser atordoa outra nave por 1 s e quebra asteroides. Corrida: anéis na ordem, 2 voltas. Asteroides: mais pontos em 90 s. Coleta: mais cristais em 90 s. Sozinho: contra o relógio, meta de pontos ou de cristais.
  - **Revisão — Controles na develop (teclado e controle):** ←/→: girar; Espaço/Z ou ↑: acelerar; ↓: frear; X: laser.
  - **Revisão — Do plano das 320 (etapas 98 a 104):** Preservar: Corrida, Asteroides, Coleta, inércia e gravidade. Foco: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Coleta, inércia, gravidade e laser, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge em parte. A develop tem **inércia**, espaço que dá a volta nas bordas, **gravidade dos planetas** e laser que atordoa; modos Corrida (anéis em ordem, 2 voltas), Asteroides (90 s) e Coleta de cristais (90 s). A ficha descreve corrida com turbo e um modo Sobrevivência. Vale a develop e o Preservar.
- [ ] 104. **Space Run — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** pilotos disputam um circuito entre asteroides e estações; chegar primeiro importa, chegar inteiro também.
  - **Modos:** (1) Corrida versus 2–4; (2) Solo contra o relógio com fantasma do recorde; (3) Sobrevivência: distância até bater, velocidade sempre subindo; (4) Local multitap em tela dividida 2 jogadores ou fantasmas simultâneos para 4.
  - **Objetivo:** completar as voltas/trecho no menor tempo, usando turbo e atalhos sem colidir.
  - **Vitória:** primeiro a cruzar a linha final (ou maior distância na sobrevivência); desempate por menor dano sofrido.
  - **Derrota:** último colocado não é eliminado — termina a corrida; só a sobrevivência termina em colisão fatal.
  - **Controles (teclado/gamepad):** acelerar/frear, virar, turbo, freio de curva/derrapagem controlada, olhar para trás opcional.
  - **Controles (touch/multitap):** inclinar ou botões esquerda/direita + turbo, por jogador na sua metade da tela; aceleração automática opcional no mobile para focar na direção.
  - **Câmera:** atrás da nave, terceira pessoa, campo de visão que abre com a velocidade; tela dividida horizontal no local de 2.
  - **Core loop:** acelerar → escolher linha entre obstáculos → carregar turbo em trecho limpo/anel → gastar na reta/atalho → recuperar de erro sem parar a corrida.
  - **Progressão:** circuitos e naves cosméticas desbloqueáveis, recordes por pista, ligas simples contra IA; desempenho igualado no versus ranqueado.
  - **HUD:** posição, volta/trecho, velocidade, medidor de turbo, dano da nave, seta do próximo checkpoint e minimapa simples.
  - **Balanceamento:** colisão reduz velocidade e causa dano, mas não elimina na corrida; efeito elástico leve para quem está atrás (turbo de recuperação) sem punir o líder de forma invisível.
  - **Anti-trapaça/justiça:** checkpoints obrigatórios impedem corte total; posição e tempo validados no servidor no online.
  - **Lacunas:** nº de pistas de lançamento (sugerido: 5) e voltas padrão; se há itens/armas ou corrida pura; dano vira reparo em pit stop ou só penalidade de velocidade.
  - **Ritmo:** largada com contagem, trechos de turbo e recuperação, volta final anunciada; corrida não para por colisão leve.
  - **IA:** rivais com linha de corrida e erro por dificuldade, sem teleporte para alcançar o jogador.
  - **Social:** fantasma de amigo, emotes no pódio e revanche com mesma pista ou pista votada.
  - **Persistência:** recordes por pista, melhores voltas e naves cosméticas salvas; versus ranqueado igualado.
  - **Testes-chave:** tela dividida legível e sem queda de quadros; checkpoint e posição iguais no online.
  - **Revisão — Acréscimo de jogabilidade:** Bater num planeta explode a nave, que volta em 2 s (develop).
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Nebulosa, Cinturão e Sistema binário.
  - **Revisão — Lacuna nova:** Aceite do plano: ordem dos anéis e coleta sincronizadas.
- [ ] 105. **Space Run — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores. (era a 99)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** espaço profundo com nebulosa colorida contida, pista/aneis luminosos guiando o olho, asteroides cinzentos bem separados do caminho.
    - **Naves:** silhueta distinta por modelo, cor por jogador, chama de motor que cresce com turbo e fumaça/faísca com dano.
    - **Velocidade:** linhas de velocidade nas bordas, leve tremor só no turbo, som de vento/motor subindo de tom — tudo desligável.
    - **Efeitos:** colisão com faíscas e câmera breve, anel de turbo com pulso luminoso, chegada com confete de luz e pódio simples.
    - **Interface:** posição em número grande, contagem de largada clara, resultado com tempos por volta e melhor volta.
    - **Áudio:** motor eletrônico, turbo com subida de tom, música synthwave leve em loop, alertas curtos de checkpoint/volta final.
    - **Acessibilidade:** jogadores por cor + forma da nave, opção sem tremor/linhas de velocidade, contraste AA e HUD em tamanho ajustável.
    - **Tipografia/iconografia:** posição e velocidade em números grandes; ícones de turbo, dano e checkpoint distintos.
    - **Responsivo:** HUD recolhe em tela dividida sem esconder o próximo anel/checkpoint.
    - **Variações:** circuitos em nebulosa, estação e cinturão de asteroides com a mesma guia luminosa de pista.
    - **Estados:** lobby, escolha de nave/pista, largada, corrida, volta final, pódio e revanche com telas próprias.
- [ ] 106. **Space Run — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores. (era a 100)
- [ ] 107. **Space Run — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores. (era a 101)
- [ ] 108. **Space Run — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: planetas com atmosfera, nebulosas procedurais, rastro dos propulsores. (era a 102)
- [ ] 109. **Space Run — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas. (era a 103)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 110. **Space Run — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ordem dos anéis e coleta sincronizadas sob carga de partículas. (era a 104)

#### Tank war (etapas 105 a 111) — agora etapas 111 a 118
> Preservar (unidade 1): ricochete, muros destrutíveis, minas, Times. Foco (unidades 2 a 5): tanques com esteira, muros que racham, fumaça e crateras. Aceite específico (unidades 6 e 7): ricochetes auditados com 8 jogadores.
- [ ] 111. **Tank war — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: ricochete, muros destrutíveis, minas, Times. (era a 105)
  - **Ficha: Tank War**
  - **Classificação:** Completo — batalha de tanques em arena com destruição de cenário, ação tática acessível.
  - **Jogadores e sessão:** 2–4 jogadores (online, local multitap, equipes 2×2 ou todos contra todos, IA completa vagas); partida de 3–5 minutos.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `tanques`; Arena, 3D, 1 a 8 jogadores. Modos no catálogo: Mata-Mata, Times. Modos no registro dos jogáveis: Mata-Mata, Times (vermelho × azul). Cenários: Deserto, Neve, Fábrica.
  - **Revisão — Regras que a develop já tem:** Torre gira separada do chassi. Tiros ricocheteiam. Minas e muros destrutíveis.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover; Espaço/Z: ação principal; X/Shift: ação secundária; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 105 a 111):** Preservar: ricochete, muros destrutíveis, minas, Times. Foco: tanques com esteira, muros que racham, fumaça e crateras. Aceite específico: ricochetes auditados com 8 jogadores.
  - **Revisão — Conferência da ficha:** a ficha acima não cita ricochete, muros destrutíveis, Times e torre gira, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada no geral. A ficha não cita **ricochete** nem **minas**, que estão no Preservar e na develop. Vale a develop: os dois entram.
- [ ] 112. **Tank war — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** esquadrões de tanques disputam uma arena de blocos, aço e mata; destruir cobertura muda o mapa ao longo da batalha.
  - **Modos:** (1) Todos contra todos; (2) Equipes 2×2; (3) Defesa de base cooperativo contra ondas de IA; (4) Solo campanha curta de arenas contra IA.
  - **Objetivo:** destruir os tanques adversários (ou a base inimiga no modo equipes/defesa) protegendo a própria.
  - **Vitória:** eliminar a equipe adversária, destruir a base dela ou ter mais pontos ao fim do tempo.
  - **Derrota:** perder todos os tanques/vidas da equipe ou ter a base destruída; respawn limitado por partida no modo pontos.
  - **Controles (teclado/gamepad):** mover em 4/8 direções, torre mira independente (mouse/analógico direito), atirar, especial quando carregado.
  - **Controles (touch/multitap):** dois joysticks virtuais por jogador (mover/mirar) ou joystick + toque para atirar na direção; no multitap, metade inferior dividida por jogador.
  - **Câmera:** vista superior fixa da arena inteira; zoom apenas em arenas grandes de campanha, sempre igual para todos no versus.
  - **Core loop:** avançar usando cobertura → atirar e recuar no recarga → abrir caminho destruindo tijolo → flanquear → concentrar fogo/base.
  - **Progressão:** mapas e temas novos, pinturas e bandeiras cosméticas, especial desbloqueável por desempenho (não por pagamento); ranking por modo.
  - **HUD:** HP próprio e da base, recarga, especial, placar/vidas por equipe, minimapa só se a arena não couber na tela.
  - **Balanceamento:** tijolo destrutível, aço indestrutível, mata esconde tanque sem esconder tiro; cadência e dano iguais na base, especial carrega por acertos e não por tempo parado.
  - **Anti-trapaça/justiça:** destruição de cenário sincronizada pelo servidor; IA não enxerga através da mata além do raio definido.
  - **Lacunas:** decidir respawn infinito com pontos vs. vidas fixas por modo; força/duração do especial; se há minas/reparo como item de mapa.
  - **Ritmo:** abertura de posicionamento, meio de destruição de cobertura e fim com base/equipes expostas; tempo limite evita impasse.
  - **IA:** usa cobertura, recua na recarga e ataca a base quando há abertura; dificuldade muda reação, não dano.
  - **Social:** marcação rápida no mapa (ping) no coop/equipes e emotes entre partidas.
  - **Persistência:** vitórias por modo, bases destruídas e pinturas salvas; recompensa sem vantagem de dano.
  - **Testes-chave:** destruição de tijolo sincronizada; dois joysticks por jogador no multitap sem conflito de toques.
  - **Revisão — Acréscimo de jogabilidade:** Ricochete: o tiro volta nas paredes de aço, então mirar no ângulo é parte do jogo.
  - **Revisão — Acréscimo de jogabilidade:** Minas: soltas pelo tanque, explodem por contato.
  - **Revisão — Acréscimo de jogabilidade:** Arenas da develop: Deserto, Neve e Fábrica.
  - **Revisão — Lacuna nova:** Aceite do plano: ricochetes auditados com 8 jogadores.
- [ ] 113. **Tank war — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras. (era a 106)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** arena quadriculada legível, paleta militar suavizada (verde, areia, cinza) com cor de equipe bem saturada nos tanques.
    - **Tanques:** corpo e torre separados e animados, esteiras com movimento, recuo ao atirar e fumaça proporcional ao dano.
    - **Cenário:** tijolo com rachadura antes de cair, aço com brilho metálico, mata translúcida o bastante para não esconder o próprio tanque.
    - **Efeitos:** explosão curta em camadas, destroços que somem rápido, rastro do projétil e clarão de boca de cano contido.
    - **Interface:** barras de HP sobre tanques apenas quando danificados, placar por equipe nas bordas, contagem regressiva clara de início.
    - **Áudio:** motor baixo, tiro grave, explosão, alerta sonoro distinto quando a própria base está sob ataque.
    - **Acessibilidade:** equipes por cor + símbolo na torre; opção de reduzir tremor/flash de explosão; contraste AA nos textos.
    - **Tipografia/iconografia:** fonte militar limpa nos placares; ícones de base, especial e vida inconfundíveis.
    - **Responsivo:** arena inteira visível, controles translúcidos fora das linhas de tiro principais.
    - **Variações:** temas deserto, neve e cidade mantendo tijolo/aço/mata com as mesmas cores funcionais.
    - **Estados:** lobby, escolha de equipe, batalha, alerta de base, resultado e revanche com telas próprias.
- [ ] 114. **Tank war — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras. (era a 107)
- [ ] 115. **Tank war — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras. (era a 108)
- [ ] 116. **Tank war — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tanques com esteira, muros que racham, fumaça e crateras. (era a 109)
- [ ] 117. **Tank war — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ricochetes auditados com 8 jogadores. (era a 110)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 118. **Tank war — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ricochetes auditados com 8 jogadores. (era a 111)

#### 1945 (etapas 112 a 118) — agora etapas 119 a 126
> Preservar (unidade 1): três naves, setores, Copa, multiplicadores. Foco (unidades 2 a 5): nuvens volumétricas, aviões modelados, explosões no ar, parallax. Aceite específico (unidades 6 e 7): campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.
- [ ] 119. **1945 — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: três naves, setores, Copa, multiplicadores. (era a 112)
  - **Ficha: 1945**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `run`; Ação, 3D, 1 a 8 jogadores. Modos no catálogo: Copa aérea (120 s), Campanha aérea (240 s). Modos no registro dos jogáveis: Copa aérea (120 s), Campanha aérea (240 s). Cenários: Mar de Nuvens, Cânion de Cobre, Fortaleza Celeste.
  - **Revisão — Regras que a develop já tem:** Pilote pelo campo vertical, desvie dos disparos e preserve suas três vidas. Pegue melhorias de disparo e use o pulso para abrir espaço. A campanha atravessa os três setores; a Copa é uma missão rápida em um setor.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: pilotar; Espaço/Z: disparar; X: pulso.
  - **Revisão — Do plano das 320 (etapas 112 a 118):** Preservar: três naves, setores, Copa, multiplicadores. Foco: nuvens volumétricas, aviões modelados, explosões no ar, parallax. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela.
  - **Revisão — Conferência da ficha:** a ficha acima não cita três naves, pulso e três vidas, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada no essencial. A develop chama de **pulso** o que a ficha chama de bomba, e tem 3 setores fixos (Mar de Nuvens, Cânion de Cobre, Fortaleza Celeste). Vale o nome e o número da develop, porque a unidade 1 congela regras e modos.
- [ ] 120. **1945 — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** esquadrilha fictícia de 1945 sobrevoa setores ocupados; cada setor é uma missão curta de avanço aéreo, sem glorificar facções reais — inimigos são forças genéricas com insígnias inventadas.
  - **Modos (a preservar):** Campanha por setores; Copa (partida curta de placar); cooperativo multitap; versus de pontuação na mesma tela ou em telas espelhadas.
  - **Duração-alvo (do plano):** campanha ~240 s por sessão completa de setor; Copa ~120 s — partida cabe num intervalo e não trava a sala.
  - **Objetivo:** atravessar o setor, destruir alvos prioritários (torres, comboios, hangares) e derrotar o chefe final do setor.
  - **Vitória:** chefe destruído e pelo menos um jogador vivo ao fim do setor; na Copa, maior pontuação ao fim do tempo.
  - **Derrota:** todas as vidas do grupo acabam antes do chefe; na Copa não há derrota eliminatória, só colocação.
  - **Controles (celular como controle):** arrastar o dedo move a nave com deslocamento relativo (dedo não cobre a nave); tiro automático ligado por padrão, botão de bomba e botão de especial nas bordas; no multitap cada celular controla só a sua nave.
  - **Câmera:** vertical com rolagem automática (shmup clássico), leve parallax; área jogável fixa e idêntica em qualquer tela (aceite do plano: colisão igual em qualquer resolução).
  - **Core loop:** desviar → posicionar-se para atirar → coletar power-up → gerenciar bomba → sobreviver à onda seguinte com multiplicador maior.
  - **Naves (a preservar: três):** equilibrada, rápida/frágil com tiro concentrado, pesada/lenta com tiro espalhado — escolha antes da sala começar, trocável entre setores.
  - **Inimigos/desafios:** caças em formação, bombardeiros lentos com torres, artilharia de solo, minas aéreas e chefes com fases e pontos fracos sinalizados.
  - **Power-ups:** nível de tiro, asas laterais (options), escudo temporário, bomba extra, ímã de coleta; ao morrer, perde-se um nível de tiro, não tudo.
  - **Multiplicadores (a preservar):** sobem ao destruir sem tomar dano e ao coletar de perto (risco/recompensa); zeram ao ser atingido — exibidos com contagem regressiva visível.
  - **Progressão:** setores desbloqueiam em sequência; estrelas por setor (sem morrer / placar / tempo); cosméticos de nave sem vantagem de gameplay.
  - **HUD/feedback:** vidas e bombas por jogador com cor própria, barra do chefe, multiplicador, aviso sonoro+visual de onda e de chefe; dano pisca a nave e treme leve a tela do atingido, nunca a de todos.
  - **Balanceamento:** densidade de balas escalada pelo nº de jogadores (não só HP dos inimigos); hitbox da nave menor que o sprite; invencibilidade curta ao renascer; bots miram no alvo mais próximo e desviam com erro humano programado.
  - **Multiplayer/bots/salas:** coop local multitap 1–4 e sala online com host autoritativo + interpolação; vaga vazia vira bot; quem entra no meio aguarda a próxima onda/setor.
  - **Tutorial/onboarding:** primeiro setor ensina mover, bomba e multiplicador com alvos lentos; sem texto longo, ícones sobre a ação.
  - **Lacunas a fechar:** verificar no código se os três tipos de nave, setores, Copa e multiplicadores funcionam de ponta a ponta; definir nº de setores, chefes e curva de dificuldade; fechar regra de renascimento em coop (vidas compartilhadas ou individuais); medir latência do arrastar no celular-controle.
  - **Elementos adicionados (proposta):** modo "setor diário" com semente igual para todos, replay de placar da Copa, alerta de "quase atingido" que alimenta o multiplicador, acessibilidade com redução de flashes.
  - **Rejogabilidade:** setores com rotas de ondas variáveis por semente, caça a estrelas e Copa curta para revanche imediata.
  - **Aceite/prova:** partida completa com bots no multitap e online, colisão idêntica em telas diferentes, fps e tamanho medidos em celular real.
  - **Revisão — Acréscimo de jogabilidade:** O botão de especial da ficha vira o **pulso** da develop: um por vida, limpa as balas perto da nave.
  - **Revisão — Acréscimo de jogabilidade:** Campanha de 240 s = os 3 setores em sequência, uns 80 s cada, com chefe no fim de cada um; Copa aérea de 120 s = um setor sorteado.
  - **Revisão — Acréscimo de jogabilidade:** Vidas: 3 por jogador, como na develop; no coop, quem perde todas vira espectador até o próximo setor.
  - **Revisão — Lacuna nova:** Fechar o número de setores em 3 (develop) antes de pensar em mais.
  - **Revisão — Lacuna nova:** Conferir se as três naves do Preservar existem no código, já que o catálogo não as cita.
- [ ] 121. **1945 — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax. (era a 113)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** ilustração pintada estilo pôster de aviação dos anos 40, silhuetas legíveis, paleta quente de fim de tarde contrastando com balas claras.
    - **Texturas/materiais:** aviões modelados (foco do plano) com metal gasto, marcas de uso e insígnias fictícias; solo com campos, rios e estradas em camadas.
    - **Iluminação:** sol baixo dourado, sombras projetadas das naves sobre o solo para leitura de altitude, brilho nos canopies.
    - **Efeitos:** nuvens volumétricas atravessáveis (foco do plano), explosões no ar com fumaça que dissipa sem esconder balas, traçantes, destroços caindo com rotação.
    - **Animações:** inclinação da nave ao mover lateral, hélice borrada, recuo leve ao atirar, chefe com partes que quebram por fase.
    - **UI/UX:** HUD de época discreto (mostradores), cores de jogador consistentes do lobby ao placar, telas de setor com mapa de avanço.
    - **Performance/acessibilidade:** partículas com teto por qualidade automática; opção de reduzir flashes e tremor; balas inimigas sempre com contorno de alto contraste.
    - **Som (direção):** motor e metralhadora contidos para não mascarar alertas; trilha de época original, sem samples de terceiros.
    - **Leitura visual:** balas inimigas sempre mais claras que o cenário; chefe e power-ups nunca disputam cor com o fundo.
- [ ] 122. **1945 — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax. (era a 114)
- [ ] 123. **1945 — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax. (era a 115)
- [ ] 124. **1945 — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: nuvens volumétricas, aviões modelados, explosões no ar, parallax. (era a 116)
- [ ] 125. **1945 — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela. (era a 117)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 126. **1945 — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: campanha de 240 s e Copa de 120 s; colisão igual em qualquer tela. (era a 118)

- [ ] 127. **Fechar lote 1** — Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke (era a 119)

#### Lote 2 — Tiro e chefes (120 a 140) + fechamento (141) — agora etapas 128 a 151

#### Call of zombie (Last Horde) (etapas 120 a 126) — agora etapas 128 a 135
> Preservar (unidade 1): FPS local, três cenários, ondas, barricadas, colosso. Foco (unidades 2 a 5): noite com lanterna, névoa, zumbis animados, sem webcam. Aceite específico (unidades 6 e 7): coop de 1 a 8 com revive; desempenho no pico de criaturas.
- [ ] 128. **Call of zombie (Last Horde) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: FPS local, três cenários, ondas, barricadas, colosso. (era a 120)
  - **Ficha: Last Horde**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** defesa cooperativa contra hordas em ondas, para salas de 1–4 jogadores com bots, multitap local e celulares como controles de mira e construção.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `horda`; Cooperativo, 3D, 1 a 8 jogadores. Modos no catálogo: Ondas, Resgate, Chefe, Infinito. Modos no registro dos jogáveis: Ondas (até a 10ª), Resgate, Infinito, Chefão. Cenários: Bairro à noite, Fazenda, Hospital.
  - **Revisão — Regras que a develop já tem:** Todos juntos contra ondas de zumbis cada vez maiores; a casa tem 4 portas com barricadas. Zumbis quebram as tábuas; segure B na porta para repor (cada tábua dá dinheiro). Abates dão dinheiro: compre arma, vida e dano nas bancadas da casa. Caiu? Um aliado segura B perto por 2 s para levantar; sem ajuda em 30 s, volta na próxima onda. Ondas: até a 10ª (sozinho, 5ª). Resgate: leve 3 sobreviventes ao centro. Chefão: 3 ondas e o gigante.
  - **Revisão — Controles na develop (teclado e controle):** WASD / setas: andar e mirar; Espaço/Z: atirar (com mira assistida); X segurado: consertar, levantar aliado, comprar.
  - **Revisão — Do plano das 320 (etapas 120 a 126):** Preservar: FPS local, três cenários, ondas, barricadas, colosso. Foco: noite com lanterna, névoa, zumbis animados, sem webcam. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas.
  - **Revisão — Conferência da ficha:** a ficha acima não cita FPS, três cenários, barricada, resgate, chefão e levantar, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge. A develop é FPS cooperativo numa **casa com 4 portas e barricadas**, com dinheiro por abate e por tábua, bancadas de compra e levantar aliado. Cenários: Bairro à noite, Fazenda e Hospital. Modos: Ondas (até a 10ª), Resgate (3 sobreviventes), Chefão e Infinito. A ficha descreve defesa de núcleo com câmera isométrica. Vale a develop e o Preservar (FPS local, três cenários, ondas, barricadas, colosso).
- [ ] 129. **Call of zombie (Last Horde) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** a última fortaleza da região é atacada noite após noite por hordas; o grupo defende o núcleo, repara muralhas e sobrevive até o amanhecer.
  - **Modos:** campanha por noites, sobrevivência infinita, defesa de ponto único, desafio diário com modificadores e treino.
  - **Modos de entrada:** solo com bots, cooperativo em sala, multitap na mesma tela e espectador que envia suprimento limitado.
  - **Objetivo:** impedir que a horda destrua o núcleo, gerenciando munição, reparos, armadilhas e posicionamento do grupo.
  - **Vitória:** sobreviver a todas as ondas da noite ou atingir a onda-meta no infinito; bônus por núcleo intacto e recursos poupados.
  - **Derrota:** núcleo destruído ou grupo inteiro caído sem reviver; mostra onda alcançada e o que faltou para segurar.
  - **Controles (celular-controle):** joystick de movimento, mira por arrastar, botões de atirar, construir/reparar, habilidade e ping.
  - **Controles alternativos:** mira assistida opcional, toque no minimapa para marcar perigo e botão único contextual de interagir.
  - **Câmera:** isométrica inclinada com zoom suave nos eventos críticos; no celular, minimapa com rotas da horda e estado das muralhas.
  - **Core loop:** preparar defesas → enfrentar onda → coletar recursos → reparar/evoluir → onda maior com novo tipo de inimigo.
  - **Progressão na partida:** torres, armadilhas, armas e muralhas evoluem entre ondas; escolhas de melhoria em cartas a cada amanhecer parcial.
  - **Progressão meta:** classes (atirador, engenheiro, médico, batedor), mapas, skins de fortaleza e recordes de onda por sala.
  - **HUD:** vida do núcleo e do grupo, onda atual, inimigos restantes, recursos, munição, recargas e alertas de brecha.
  - **Feedback:** alarme de brecha, vibração ao tomar dano, marcador de direção do ataque e som distinto para inimigo especial.
  - **Balanceamento:** tamanho e composição da horda escalam com humanos presentes; bots cobrem brechas e priorizam reviver/reparar.
  - **Balanceamento fino:** economia de recursos suficiente para escolhas reais, sem sobrar a ponto de trivializar nem faltar a ponto de travar.
  - **Lacunas a fechar:** teto de inimigos simultâneos por desempenho, sincronização de muitos corpos entre celulares e regras de queda de conexão.
  - **Lacunas a fechar:** definir se construção é livre ou por pontos fixos e como evitar que um jogador bloqueie rotas dos aliados.
  - **Elementos adicionados:** ping de perigo, cartas de melhoria, espectador-suprimento, reviver aliado e pausa votada entre ondas.
  - **Elementos adicionados:** modo acessível com mira assistida forte, alertas só visuais e dificuldade narrativa sem perder a estrutura de ondas.
  - **Revisão — Acréscimo de jogabilidade:** Câmera em primeira pessoa, como na develop; a isométrica da ficha fica de fora.
  - **Revisão — Acréscimo de jogabilidade:** Caído sem ajuda em 30 s volta na próxima onda (develop).
  - **Revisão — Lacuna nova:** Aceite do plano: coop de 1 a 8 com revive e desempenho no pico de criaturas.
  - **Revisão — Lacuna nova:** Foco do plano diz "sem webcam": confirmar que nenhum modo usa câmera do aparelho.
- [ ] 130. **Call of zombie (Last Horde) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam. (era a 121)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** fortaleza rústica contra horda estilizada sombria, contraste entre luz quente do núcleo e noite fria lá fora.
    - **Paleta e leitura:** azuis noturnos, laranja de tochas, inimigos com silhuetas e cores por tipo (rápido, tanque, cuspidor, voador).
    - **Texturas:** madeira, pedra e metal gasto na fortaleza; chão de terra batida com marcas de batalha que acumulam por onda.
    - **Iluminação:** tochas e holofotes dinâmicos, amanhecer gradual ao fim da noite e clarões de explosão revelando a horda.
    - **Efeitos:** poeira, fumaça, faíscas de reparo, rastros de projétil, névoa baixa e dano visível progressivo nas muralhas.
    - **Animações:** horda com corrida desengonçada variada, personagens recarregando/reparando e núcleo pulsando conforme a vida.
    - **Animações de ambiente:** bandeiras, corvos, chuva ocasional, brasas subindo e portões tremendo a cada impacto.
    - **UI/UX de sala:** escolha de classe e mapa no celular, prontidão visível e prévia das rotas de ataque antes de começar.
    - **UI/UX em partida:** botões grandes e fixos, minimapa tocável, alertas por ícone+cor+som e nenhuma janela bloqueando a ação.
    - **Identidade sonora:** tambores de guerra por onda, rugidos por tipo de inimigo, alarme de brecha e alívio musical ao amanhecer.
- [ ] 131. **Call of zombie (Last Horde) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam. (era a 122)
- [ ] 132. **Call of zombie (Last Horde) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam. (era a 123)
- [ ] 133. **Call of zombie (Last Horde) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: noite com lanterna, névoa, zumbis animados, sem webcam. (era a 124)
- [ ] 134. **Call of zombie (Last Horde) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas. (era a 125)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 135. **Call of zombie (Last Horde) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: coop de 1 a 8 com revive; desempenho no pico de criaturas. (era a 126)

#### Krunker (Pixel Shot) (etapas 127 a 133) — agora etapas 136 a 143
> Preservar (unidade 1): mata-mata, captura, colina, velocidade arcade. Foco (unidades 2 a 5): arena sci-fi própria, clarão do disparo; fluidez acima de enfeite. Aceite específico (unidades 6 e 7): competitivo só com comando validado no servidor.
- [ ] 136. **Krunker (Pixel Shot) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: mata-mata, captura, colina, velocidade arcade. (era a 127)
  - **Ficha: Pixel Shot**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** tiro arena em pixel art para salas de 2–8 jogadores, bots completando equipes, multitap local e celulares como controles de mira.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `fps`; Ação, 3D, 1 a 8 jogadores. Modos no catálogo: Mata-Mata, Captura de Bandeira, Rei da Colina, Contra Bots. Modos no registro dos jogáveis: Mata-Mata, Captura de Bandeira (vermelho × azul), Rei da Colina, Contra Bots (todos juntos). Cenários: Templo, Fábrica, Gelo.
  - **Revisão — Regras que a develop já tem:** Rifle, escopeta, sniper e pistola. Slide e bunny hop. Recuo e recarga.
  - **Revisão — Controles na develop (teclado e controle):** ↑/↓: andar · ←/→: girar a visão; Espaço/Z: atirar (mira assistida); X/Shift: pular; segure ao cair para deslizar; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 127 a 133):** Preservar: mata-mata, captura, colina, velocidade arcade. Foco: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite. Aceite específico: competitivo só com comando validado no servidor.
  - **Revisão — Conferência da ficha:** a ficha acima não cita colina, slide, bunny hop e primeira pessoa, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge. A develop é tiro em **primeira pessoa** com rifle, escopeta, sniper e pistola, slide e bunny hop, nos modos Mata-Mata, Captura de Bandeira, Rei da Colina e Contra Bots. A ficha descreve arena vista de lado ou de cima. Vale a develop e o Preservar.
- [ ] 137. **Krunker (Pixel Shot) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** esquadrões pixelados disputam arenas retrô por eliminação e controle de zonas, com armas que mudam a cada rodada.
  - **Modos:** mata-mata, equipes, captura de zona, último sobrevivente, rodada de arma aleatória e treino contra bots.
  - **Modos de entrada:** solo com bots, sala pública/privada, multitap na mesma tela e espectador com visão geral e replay.
  - **Objetivo:** eliminar rivais e/ou segurar zonas para pontuar, usando cobertura, salto e troca de armas.
  - **Vitória:** atingir a pontuação-meta ou liderar ao fim do tempo; em equipes, soma do time decide.
  - **Derrota:** ficar atrás no placar ou ser o último eliminado no modo sobrevivente; respawn rápido nos modos por pontos.
  - **Controles (celular-controle):** joystick esquerdo de movimento, arrastar direito para mirar, botões de atirar, pular, esquiva e trocar arma.
  - **Controles alternativos:** mira assistida configurável, tiro automático ao mirar opcional e sensibilidade ajustável por jogador.
  - **Câmera:** vista lateral ou superior fixa da arena inteira na tela principal; no celular, vida, munição e minimapa de zonas.
  - **Core loop:** posicionar-se → trocar tiros usando cobertura → pegar arma/vantagem → pontuar → respawn e nova disputa.
  - **Progressão na partida:** armas e power-ups surgem em pontos marcados, zona muda de lugar, arena encolhe no modo sobrevivente.
  - **Progressão meta:** personagens pixel, skins de arma, arenas, emotes, ranking por sala e desafios semanais.
  - **HUD:** vida, munição/recarga, placar, tempo, zona ativa, aliados/rivais restantes e indicador de dano por direção.
  - **Feedback:** flash de dano, vibração ao atirar e ao ser atingido, som distinto por arma e marcador de eliminação no placar.
  - **Balanceamento:** dano e cadência por arma com papéis claros (curta/longa distância), bots com mira e reação por nível.
  - **Balanceamento fino:** respawn protegido por instantes e longe do combate, power-up forte com aviso e tempo limitado.
  - **Lacunas a fechar:** sincronização de tiros e acertos entre celulares, compensação de lag justa e regra anti-camping em zonas.
  - **Lacunas a fechar:** tamanho da arena por número de jogadores, câmera multitap legível e substituição por bot em desconexão.
  - **Elementos adicionados:** captura de zona, arma aleatória por rodada, esquiva, replay de eliminação e espectador.
  - **Elementos adicionados:** mira assistida por jogador, modo sem violência gráfica (explosão de pixels) e daltonismo por símbolo de equipe.
  - **Revisão — Acréscimo de jogabilidade:** Mapas da develop: Templo, Fábrica e Gelo.
  - **Revisão — Acréscimo de jogabilidade:** Recuo e recarga por arma (develop).
  - **Revisão — Lacuna nova:** Aceite do plano: competitivo só com comando validado no servidor.
- [ ] 138. **Krunker (Pixel Shot) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite. (era a 128)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** pixel art nítida e colorida, personagens pequenos e legíveis, arenas temáticas retrô sem ruído visual.
    - **Paleta e leitura:** fundo mais escuro/dessaturado, personagens e projéteis em cores vivas, equipes com cor + símbolo próprios.
    - **Texturas:** tiles pixelados de tijolo, metal e madeira com repetição limpa; cobertura sempre reconhecível como sólida.
    - **Iluminação:** sombreamento pixelado simples, clarão de tiro, brilho de power-up e zona ativa com contorno luminoso.
    - **Efeitos:** partículas quadradas de impacto, explosão de pixels, rastro de projétil, fumaça e tela tremendo leve em explosões.
    - **Animações:** corrida, salto, esquiva, recarga e eliminação em poucos quadros bem marcados, no ritmo do pixel art.
    - **Animações de ambiente:** placas neon piscando, ventiladores, chuva pixelada e plateia retrô reagindo a eliminações.
    - **UI/UX de sala:** escolha de personagem/equipe no celular, prontidão, modo e mapa visíveis, código da sala em destaque.
    - **UI/UX em partida:** botões grandes e translúcidos, placar legível, vida/munição sem cobrir a arena e nenhum menu no combate.
    - **Identidade sonora:** tiros 8-bit por arma, salto e esquiva retrô, vinheta de vitória e aviso sonoro de zona mudando.
- [ ] 139. **Krunker (Pixel Shot) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite. (era a 129)
- [ ] 140. **Krunker (Pixel Shot) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite. (era a 130)
- [ ] 141. **Krunker (Pixel Shot) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: arena sci-fi própria, clarão do disparo; fluidez acima de enfeite. (era a 131)
- [ ] 142. **Krunker (Pixel Shot) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: competitivo só com comando validado no servidor. (era a 132)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 143. **Krunker (Pixel Shot) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: competitivo só com comando validado no servidor. (era a 133)

#### Big Boss (Great Colossus) (etapas 134 a 140) — agora etapas 144 a 151
> Preservar (unidade 1): coop, competitivo, Boss Rush. Foco (unidades 2 a 5): chefão colossal com armadura que quebra por fases, telegrafia clara. Aceite específico (unidades 6 e 7): 1, 2, 4 e 8 jogadores até o fim.
- [ ] 144. **Big Boss (Great Colossus) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, competitivo, Boss Rush. (era a 134)
  - **Ficha: Great Colossus**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** confronto cooperativo contra um chefe gigante, pensado para sala de 1–4 jogadores, bots de apoio e celulares-controle sincronizados à tela principal.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `chefao`; Cooperativo, 3D, 1 a 8 jogadores. Modos no catálogo: Cooperativo, Competitivo, Boss Rush. Modos no registro dos jogáveis: Cooperativo, Competitivo (mais dano vence), Boss Rush (três chefes). Cenários: Golem de Pedra, Hidra do Pântano, Máquina de Guerra.
  - **Revisão — Regras que a develop já tem:** Ataques telegrafados. Escudos quebráveis. Fases com padrões novos.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: andar; Espaço/Z: atirar (mira sozinha); X/Shift: esquiva invulnerável; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 134 a 140):** Preservar: coop, competitivo, Boss Rush. Foco: chefão colossal com armadura que quebra por fases, telegrafia clara. Aceite específico: 1, 2, 4 e 8 jogadores até o fim.
  - **Revisão — Conferência da ficha:** a ficha acima não cita competitivo, Boss Rush, ataques telegrafados e escudo, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge. A develop é tiro com mira automática e esquiva invulnerável contra **3 chefes** (Golem de Pedra, Hidra do Pântano, Máquina de Guerra), nos modos Cooperativo, Competitivo (mais dano vence) e Boss Rush. A ficha descreve escalar um colosso. Vale a develop e o Preservar (coop, competitivo, Boss Rush). A escalada fica como proposta para depois da unidade 1.
- [ ] 145. **Big Boss (Great Colossus) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** um colosso de pedra desperta e ameaça a vila; o grupo escala o corpo dele, expõe runas e destrói os núcleos antes que ele chegue ao portão.
  - **Modos:** campanha cooperativa por colossos; desafio cronometrado; modo treino sem dano; sala privada/pública com código.
  - **Modos de entrada:** solo com 3 bots, cooperativo online, multitap local com até 4 celulares e espectador que só assiste e vota em ajuda.
  - **Objetivo:** quebrar todos os núcleos do colosso em fases (pernas, torso, braços, cabeça), evitando ser derrubado ou esmagado.
  - **Vitória:** destruir o núcleo final antes do colosso alcançar a vila; bônus por tempo, quedas e dano ao cenário.
  - **Derrota:** vida coletiva zerada, tempo esgotado ou colosso cruzando a linha da vila; permite reviver aliados caídos com custo de tempo.
  - **Controles (celular-controle):** joystick virtual para mover/escalar, botões grandes de pular, agarrar, atacar e usar item; vibração ao segurar em superfície instável.
  - **Controles alternativos:** inclinar o celular para equilíbrio em bordas estreitas (opcional), toque duplo para esquiva e botão de ping para marcar núcleo.
  - **Câmera:** terceira pessoa dinâmica na tela principal, afastando para mostrar o colosso inteiro e aproximando nas escaladas; no celular, minimapa e seta do objetivo.
  - **Core loop:** observar o padrão do colosso → escalar/posicionar → expor runa → atacar núcleo → fugir da reação → repetir na próxima fase.
  - **Progressão na partida:** fases mudam ataques, abrem rotas de escalada, liberam arpões, cordas e plataformas temporárias.
  - **Progressão meta:** novos colossos, classes (escalador, arqueiro, suporte, demolidor), skins, títulos e recordes por sala.
  - **HUD:** vida do grupo, barra do núcleo atual, distância até a vila, fôlego de escalada, ícones dos aliados e temporizador.
  - **Feedback:** tremor de tela e do celular, som grave de pedra rachando, flash na runa atingida, câmera lenta breve ao quebrar núcleo.
  - **Balanceamento:** vida do colosso e frequência de ataques escalam com número de humanos; bots priorizam reviver e atacar núcleo marcado.
  - **Balanceamento fino:** fôlego generoso no início e mais curto nas fases finais; dano de queda limitado para não punir demais quem está aprendendo.
  - **Lacunas a fechar:** definir se a escalada é livre ou por pontos de apoio; validar leitura da câmera com 4 jogadores em tela única.
  - **Lacunas a fechar:** regras de reconexão no meio da escalada, substituição por bot sem teleporte e sincronização de física do colosso entre celulares.
  - **Elementos adicionados:** ping cooperativo, reviver aliado, arpão para criar rota, espectador que libera ajuda limitada.
  - **Elementos adicionados:** modo acessível sem inclinação, contraste alto nas runas e pausa coletiva votada pela sala.
  - **Revisão — Acréscimo de jogabilidade:** Competitivo: todos contra o mesmo chefe, vence quem causar mais dano.
  - **Revisão — Acréscimo de jogabilidade:** Boss Rush: os três chefes em sequência, sem pausa longa.
  - **Revisão — Acréscimo de jogabilidade:** Ataques telegrafados e escudos quebráveis (develop) são o núcleo do loop: ver o aviso, esquivar, quebrar o escudo, causar dano.
  - **Revisão — Lacuna nova:** Aceite do plano: 1, 2, 4 e 8 jogadores até o fim.
  - **Revisão — Lacuna nova:** Decidir se a escalada da ficha vira um quarto chefe ou sai.
- [ ] 146. **Big Boss (Great Colossus) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara. (era a 135)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** fantasia monumental em low-poly estilizado, colosso como arquitetura viva, escala exagerada para gerar sensação de pequenez.
    - **Paleta e leitura:** pedra cinza-azulada, musgo verde, runas âmbar/ciano; cada núcleo com cor e forma próprias, reconhecível à distância.
    - **Texturas:** pedra rachada, musgo, madeira e corda com padrões simples e repetição discreta; sem ruído visual que esconda pontos de apoio.
    - **Iluminação:** luz dourada de fim de tarde, sombras longas do colosso sobre a vila e brilho emissivo apenas em runas e itens.
    - **Efeitos:** poeira ao pisar, fragmentos caindo, faíscas no núcleo, névoa de altura e ondulação de calor perto de runas ativas.
    - **Animações:** colosso lento e pesado, com antecipação clara dos golpes; personagens com escalada, escorregão, queda e comemoração.
    - **Animações de ambiente:** bandeiras da vila, pássaros fugindo, árvores balançando com cada passo e sinos tocando ao aproximar do portão.
    - **UI/UX de sala:** lobby com silhueta do colosso, escolha de classe, prontidão por jogador e código da sala em destaque para entrar pelo celular.
    - **UI/UX em partida:** botões grandes, zonas de toque separadas, indicador de fôlego ao redor do botão de agarrar e tutorial contextual curto.
    - **Identidade sonora:** tambores graves, cordas tensas, rangido de pedra e sinal sonoro distinto para cada ataque iminente.
- [ ] 147. **Big Boss (Great Colossus) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara. (era a 136)
- [ ] 148. **Big Boss (Great Colossus) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara. (era a 137)
- [ ] 149. **Big Boss (Great Colossus) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: chefão colossal com armadura que quebra por fases, telegrafia clara. (era a 138)
- [ ] 150. **Big Boss (Great Colossus) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 1, 2, 4 e 8 jogadores até o fim. (era a 139)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 151. **Big Boss (Great Colossus) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 1, 2, 4 e 8 jogadores até o fim. (era a 140)

- [ ] 152. **Fechar lote 2** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke (era a 141)

#### Lote 3 — Arena e ação (142 a 190) + fechamento (191) — agora etapas 153 a 208

#### Bombas (Bombardeio) (etapas 142 a 148) — agora etapas 153 a 160
> Preservar (unidade 1): cruz da explosão, reação em cadeia, 9 fases e 3 chefes. Foco (unidades 2 a 5): arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4. Aceite específico (unidades 6 e 7): 8 participantes, explosões simultâneas sem perder input.
- [ ] 153. **Bombas (Bombardeio) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: cruz da explosão, reação em cadeia, 9 fases e 3 chefes. (era a 142)
- [ ] 154. **Bombas (Bombardeio) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4. (era a 143)
- [ ] 155. **Bombas (Bombardeio) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4. (era a 144)
- [ ] 156. **Bombas (Bombardeio) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4. (era a 145)
- [ ] 157. **Bombas (Bombardeio) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: arenas de fábrica, gelo e vulcão; explosões com luz; 2D ou 2.5D pela decisão 4. (era a 146)
- [ ] 158. **Bombas (Bombardeio) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: 8 participantes, explosões simultâneas sem perder input. (era a 147)
- [ ] 159. **Bombas (Bombardeio) — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim (etapa nova, revisão Helena)
  - **Bombardeio — checklist visual**
  - [ ] Grade/tabuleiro inteiro visível sem rolagem em retrato e paisagem, com margem mínima de 12 px das bordas.
  - [ ] Casa vazia, tiro na água, acerto, navio afundado e casa já jogada têm 5 aparências distintas, sem depender só de cor.
  - [ ] Navios próprios e frota rival (oculta/revelada) distinguíveis por forma/ícone além da cor.
  - [ ] Último tiro marcado com contorno pulsante ou marcador fixo até o próximo turno.
  - [ ] Números/letras de coordenadas legíveis (≥14 px equivalentes) e com contraste AA sobre o fundo.
  - [ ] Animação de explosão/água termina em ≤1,2 s e não cobre o resultado da casa ao final.
  - [ ] Estado de espera do rival, sua vez e fim de partida têm faixa/banner visual próprio e inequívoco.
  - [ ] Botões de ação com alvo de toque ≥44×44 px e estado desabilitado visualmente diferente do ativo.
  - [ ] Opção de reduzir flashes/tremor reflete na explosão sem apagar o marcador de acerto.
  - **Acréscimo da revisão (Helena, 30/12).** O checklist acima descreve batalha naval (grade de tiros, navios, água), que é o **Naval war**. O Bombardeio da develop (id `bombas`) e do plano é arena em grade com bombas: explosão em cruz, reação em cadeia, 9 fases e 3 chefes, arenas de fábrica, gelo e vulcão. O checklist acima fica como está e passa a valer também para o Naval war. Para o Bombardeio, a conferência visual é esta:
  - [ ] Grade da arena inteira visível sem rolagem, com pilares fixos, caixas quebráveis e piso livre em três aparências distintas.
  - [ ] Bomba com pavio que mostra o tempo restante (2,5 s) por brilho ou faísca crescente.
  - [ ] Chama em cruz com alcance legível casa a casa, parando no pilar e na primeira caixa.
  - [ ] Reação em cadeia visível como sequência, não como um clarão único.
  - [ ] Os 9 power-ups (+bomba, +fogo, patins, chute, luva, detonador, escudo, fogo total e caveira) reconhecíveis pelo ícone, sem depender de cor; caveira com aviso de maldição e contagem de 10 s.
  - [ ] Os 8 jogadores distinguíveis por cor e por forma ou ícone; nos Times, ímpares contra pares com marcador de equipe.
  - [ ] Morte súbita: blocos fechando a arena em espiral com aviso antes de cada bloco cair.
  - [ ] Caça às Moedas: moedas e contador por jogador visíveis; moedas que caem ao morrer bem marcadas.
  - [ ] Arenas de fábrica, gelo e vulcão com o mesmo contraste entre piso, caixa e pilar.
  - [ ] Explosões com luz (Foco do plano) que não escondem a casa nem o jogador; opção de reduzir flashes mantém o alcance da chama visível.
  - [ ] 8 participantes com explosões simultâneas sem queda de quadro visível (Aceite do plano), medido em celular real.
- [ ] 160. **Bombas (Bombardeio) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: 8 participantes, explosões simultâneas sem perder input. (era a 148)

#### Splef (Splef Paf) (etapas 149 a 155) — agora etapas 161 a 168
> Preservar (unidade 1): queda, Sumô, três camadas, dash. Foco (unidades 2 a 5): pisos de vidro e gelo que racham, bordas legíveis. Aceite específico (unidades 6 e 7): câmera compartilhada não esconde ninguém.
- [ ] 161. **Splef (Splef Paf) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: queda, Sumô, três camadas, dash. (era a 149)
  - **Ficha: Splef Paf**
  - **Classificação:** Completo — arena de sobrevivência / quebra de piso (spleef), ação em tempo real, partidas curtas.
  - **Jogadores e sessão:** 2–8 jogadores (online, local multitap ou IA); partida de 2–4 minutos; melhor de 3 ou 5 rounds opcional.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `hexagonos`; Arena, 3D, 1 a 8 jogadores. Modos no catálogo: Queda, Sumô. Modos no registro dos jogáveis: Queda, Sumô. Cenários: Neon, Vulcão, Gelo.
  - **Revisão — Regras que a develop já tem:** O piso pisado brilha, racha e cai. Três camadas: quem cai vai para a de baixo; caiu da última, está fora. Dash empurra (com recarga) e o pulo atravessa buracos. Sumô: a borda desmorona com o tempo; empurre os rivais para fora. Último em pé vence; sozinho, sobreviva 60 s.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: andar; Espaço/Z: dash; X/Shift: pular; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 149 a 155):** Preservar: queda, Sumô, três camadas, dash. Foco: pisos de vidro e gelo que racham, bordas legíveis. Aceite específico: câmera compartilhada não esconde ninguém.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Sumô, três camadas e dash, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge. Na develop o **piso pisado brilha, racha e cai**, há **três camadas** (quem cai vai para a de baixo), o **dash empurra** e há o modo **Sumô** (borda que desmorona). A ficha descreve quebrar blocos com uma pá. Vale a develop e o Preservar (queda, Sumô, três camadas, dash).
- [ ] 162. **Splef (Splef Paf) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** competidores sobre uma plataforma suspensa de blocos quebráveis sobre o vazio; o último em pé vence o round. Sem narrativa longa: moldura de torneio maluco, nomes/avatares dos jogadores em destaque.
  - **Modos:** (1) Solo contra IA em dificuldade progressiva; (2) Multiplayer online com sala por código e matchmaking rápido; (3) Local multitap, 2–4 jogadores no mesmo aparelho, cada um com sua zona de controle; (4) Treino livre sem eliminação.
  - **Objetivo:** quebrar o piso sob os adversários e fazê-los cair, preservando chão suficiente para si.
  - **Vitória:** ser o último jogador sobre a plataforma no round; no match, vencer a maioria dos rounds.
  - **Derrota:** cair no vazio elimina do round; se todos caírem no mesmo tick, round empatado e repetido sem ponto.
  - **Controles (teclado/gamepad):** mover (WASD/setas/analógico), quebrar bloco mirado (clique/espaço/gatilho), pulo curto, emote rápido.
  - **Controles (touch/multitap):** joystick virtual por jogador + botão de quebra; mira por toque direto no bloco dentro do alcance; até 4 conjuntos simultâneos sem um toque roubar o outro.
  - **Câmera:** isométrica fixa inclinada, arena inteira visível; leve zoom-out quando restam poucos blocos; sem rotação livre para não desorientar no multitap.
  - **Core loop:** posicionar-se → mirar no piso do rival → quebrar em sequência → forçar deslocamento → cercar/ilhar → sobreviver com rota de fuga.
  - **Progressão:** rounds encurtam a arena (bordas caem a cada 30 s); entre partidas, desbloqueio cosmético (pá, rastro, avatar) e ranking por vitórias, sem vantagem mecânica.
  - **HUD:** retratos com estado vivo/eliminado, timer do round, placar de rounds, indicador de alcance de quebra e alerta de borda caindo.
  - **Balanceamento:** alcance de quebra de 2 blocos; quebra em 0,35 s com cooldown de 0,15 s; velocidade igual para todos; blocos especiais raros (gelo escorregadio, pedra com 2 HP) no máximo 10% da grade.
  - **Anti-trapaça/justiça:** servidor autoritativo no online para quebra e queda; IA não quebra bloco fora do alcance nem reage abaixo de 200 ms.
  - **Lacunas:** definir tamanho exato da grade por nº de jogadores (ex.: 15×15 p/ 4, 21×21 p/ 8); decidir se há power-ups (bota, pá rápida) ou pureza total; regra de desconexão (IA assume ou eliminação após 10 s).
  - **Ritmo:** round começa com 3 s de proteção sem quebra para todos se posicionarem; morte súbita acelera a queda das bordas.
  - **IA:** mira o bloco sob o rival mais próximo, foge de ilhas pequenas e erra de propósito nas dificuldades baixas.
  - **Social:** emotes e frases rápidas entre rounds; espectador eliminado pode torcer com emote, sem interferir no piso.
  - **Persistência:** recorde de sobrevivência, vitórias e quedas causadas salvos no perfil; recompensa só cosmética.
  - **Testes-chave:** 4 toques simultâneos quebrando sem perda de input; queda sincronizada no online com latência simulada.
  - **Revisão — Acréscimo de jogabilidade:** Sumô: empurrar os rivais para fora enquanto a borda some.
  - **Revisão — Acréscimo de jogabilidade:** Arenas da develop: Neon, Vulcão e Gelo.
  - **Revisão — Lacuna nova:** Aceite do plano: câmera compartilhada não esconde ninguém.
- [ ] 163. **Splef (Splef Paf) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis. (era a 150)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** plataforma de blocos coloridos saturados sobre céu em gradiente, leitura instantânea de quem está onde; cada jogador com cor própria aplicada a avatar, pá e nome.
    - **Personagens:** mascotes baixos e arredondados, silhueta distinta por cor/forma, animação de corrida, quebra e queda com braços para cima.
    - **Piso:** bloco íntegro, rachado (durante a quebra) e ausente bem diferenciados; borda prestes a cair pisca em vermelho/branco.
    - **Efeitos:** partículas de fragmentos na cor do bloco, poeira ao pousar, rastro leve ao correr; queda com encolhimento e som descendente.
    - **Interface:** menus grandes e táteis, botões de sala/código em destaque, tela de vitória com pódio e confete contido.
    - **Áudio:** quebra seca e satisfatória, passos leves, música loop curta e alegre, jingle de eliminação sem humilhar.
    - **Acessibilidade:** cores de jogador também distinguidas por ícone/forma; opção de reduzir tremor de tela e flashes; contraste mínimo AA nos textos do HUD.
    - **Tipografia/iconografia:** fonte arredondada e pesada nos placares; ícones de pá, queda e coroa no pódio.
    - **Responsivo:** arena quadrada centralizada, controles fora da área do piso em telas estreitas.
    - **Variações:** temas de piso (neve, lava, madeira) mantendo rachadura e alerta de borda idênticos.
    - **Estados:** lobby, contagem, round, eliminação, pódio e revanche com telas próprias e botão de sair sempre visível.
- [ ] 164. **Splef (Splef Paf) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis. (era a 151)
- [ ] 165. **Splef (Splef Paf) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis. (era a 152)
- [ ] 166. **Splef (Splef Paf) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: pisos de vidro e gelo que racham, bordas legíveis. (era a 153)
- [ ] 167. **Splef (Splef Paf) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: câmera compartilhada não esconde ninguém. (era a 154)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 168. **Splef (Splef Paf) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: câmera compartilhada não esconde ninguém. (era a 155)

#### Usurper (etapas 156 a 162) — agora etapas 169 a 176
> Preservar (unidade 1): coroa, Pega-Pega, transferência. Foco (unidades 2 a 5): torre vertical com céu, coroa com brilho. Aceite específico (unidades 6 e 7): tempo de posse correto com 8.
- [ ] 169. **Usurper — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coroa, Pega-Pega, transferência. (era a 156)
  - **Ficha: Usurper**
  - **Classificação:** Completo — disputa pelo trono com blefe, cartas de papel e eliminação social leve.
  - **Jogadores e sessão:** 3–6 jogadores (online ou local multitap com passagem/ocultação de mão; IA completa vagas); partida de 8–15 minutos.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `coroa`; Arena, 3D, 1 a 8 jogadores. Modos no catálogo: Coroa, Pega-Pega. Modos no registro dos jogáveis: Coroa, Pega-Pega (bomba). Cenários: Castelo, Floresta, Nuvens.
  - **Revisão — Regras que a develop já tem:** Plataformas: pulo com pulo duplo, investida e pisão (cair na cabeça atordoa). Coroa: encoste em quem está com ela para roubar; quem pega fica protegido 1 s. Com a coroa se anda um pouco mais devagar; vence quem somar mais tempo em 90 s. Pega-Pega: passe a bomba encostando; a cada 20 s ela explode e quem estiver com ela sai. Sozinho: pegue 20 moedas em 60 s.
  - **Revisão — Controles na develop (teclado e controle):** ←/→: andar; Espaço/Z ou ↑: pular; ↓: descer da plataforma; X: investida.
  - **Revisão — Do plano das 320 (etapas 156 a 162):** Preservar: coroa, Pega-Pega, transferência. Foco: torre vertical com céu, coroa com brilho. Aceite específico: tempo de posse correto com 8.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Pega-Pega, transferência, pulo duplo e investida, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge muito. A develop é **pique-pega em plataformas**: encostar em quem tem a coroa rouba a coroa, quem pega fica 1 s protegido, vence quem somar mais tempo em 90 s; e o Pega-Pega com bomba. A ficha descreve um jogo de cartas de blefe pelo trono. Vale a develop e o Preservar (coroa, Pega-Pega, transferência).
- [ ] 170. **Usurper — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** um reino sem herdeiro claro: cada jogador é um pretendente que acumula apoio, espiona rivais e tenta tomar — e segurar — o trono.
  - **Modos:** (1) Clássico 3–6 jogadores; (2) Rápido com menos cartas de influência; (3) Solo contra IA de personalidades distintas; (4) Local multitap com tela de ocultação entre turnos e confirmação de identidade.
  - **Objetivo:** ser o último pretendente com influência, ou coroar-se mantendo o trono por uma rodada completa.
  - **Vitória:** eliminar a influência de todos os rivais ou cumprir a condição de coroação sem ser deposto.
  - **Derrota:** perder toda a influência sai da partida como espectador; blefe contestado e provado custa influência.
  - **Controles (teclado/mouse):** clicar em ação, alvo e cartas; confirmar/contestar com botões grandes e timer visível.
  - **Controles (touch/multitap):** tocar e confirmar; mão oculta por padrão no aparelho compartilhado, revelada só segurando o botão do próprio jogador; nenhum toque revela a mão alheia.
  - **Câmera:** mesa fixa vista de cima/frente, trono ao centro, pretendentes ao redor; sem câmera livre.
  - **Core loop:** no seu turno, declarar ação (coletar apoio, espionar, sabotar, desafiar) → rivais contestam ou bloqueiam → resolver e pagar custos → passar o turno com informação nova.
  - **Progressão:** entre partidas, títulos e brasões cosméticos, registro de blefes bem-sucedidos; dentro da partida, apoio vira moeda de ações fortes.
  - **HUD:** apoio próprio, influência (cartas) de cada um em quantidade — nunca o conteúdo alheio —, turno atual, timer de contestação e histórico público de ações.
  - **Balanceamento:** ações fortes custam apoio e têm contra-carta conhecida; contestar errado também custa, para não contestar tudo; IA blefa com frequência limitada e legível por personalidade.
  - **Anti-trapaça/justiça:** mãos e embaralhamento no servidor; no local, ocultação e registro público impedem "espiar sem querer" virar vantagem.
  - **Lacunas:** lista final de papéis/cartas e quantidades por nº de jogadores; se coroação é vitória alternativa ou só temática; regra para jogador desconectado (IA assume a mão).
  - **Ritmo:** turno com timer generoso para declarar e janela curta e fixa para contestar, evitando partida arrastada.
  - **IA:** personalidades (honesta, blefadora, vingativa) com memória pública das contestações anteriores.
  - **Social:** frases rápidas de corte e emotes; chat livre opcional só no online, nunca revelando mão.
  - **Persistência:** títulos, brasões e estatísticas de blefe salvos; sem vantagem mecânica entre partidas.
  - **Testes-chave:** mão oculta no aparelho compartilhado em todas as transições; contestação simultânea resolvida por ordem do servidor.
  - **Revisão — Acréscimo de jogabilidade:** Movimento da develop: pulo duplo, investida e pisão que atordoa.
  - **Revisão — Acréscimo de jogabilidade:** Torres da develop: Castelo, Floresta e Nuvens.
  - **Revisão — Lacuna nova:** Aceite do plano: tempo de posse correto com 8.
- [ ] 171. **Usurper — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torre vertical com céu, coroa com brilho. (era a 157)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** corte medieval estilizada, pergaminho, dourado e cores de casa por jogador; trono central como foco e prêmio visual.
    - **Cartas:** arte grande por papel, ícone de ação legível de longe, verso uniforme idêntico para não vazar informação.
    - **Personagens:** retratos de pretendentes com expressão que muda ao blefar/contestar/perder influência, sem denunciar a carta.
    - **Efeitos:** selo de contestação, coroa que se move ao usurpador, eliminação com retrato esmaecido e brasão riscado.
    - **Interface:** ações em botões com custo e efeito em uma linha, histórico público rolável, timer de contestação bem visível.
    - **Áudio:** cordas e percussão leve, sino de contestação, fanfarra curta de coroação.
    - **Acessibilidade:** casas distinguidas por cor + brasão, texto das cartas sempre disponível ao tocar, sem depender só de cor para custo/efeito.
    - **Tipografia/iconografia:** fonte de pergaminho só nos títulos, texto de carta em fonte limpa; ícone por ação e custo.
    - **Responsivo:** mesa circular vira lista de pretendentes em tela estreita, trono e turno sempre visíveis.
    - **Variações:** temas de corte (medieval, pirata, espacial) mantendo papéis, ícones e versos funcionais.
    - **Estados:** lobby, distribuição oculta, turno, contestação, eliminação, coroação e revanche com telas próprias.
- [ ] 172. **Usurper — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torre vertical com céu, coroa com brilho. (era a 158)
- [ ] 173. **Usurper — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torre vertical com céu, coroa com brilho. (era a 159)
- [ ] 174. **Usurper — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: torre vertical com céu, coroa com brilho. (era a 160)
- [ ] 175. **Usurper — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: tempo de posse correto com 8. (era a 161)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 176. **Usurper — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: tempo de posse correto com 8. (era a 162)

#### Hot Potato (etapas 163 a 169) — agora etapas 177 a 184
> Preservar (unidade 1): pavio aleatório, imunidade de repasse, dash. Foco (unidades 2 a 5): bomba com faísca e tremor; decisão 4. Aceite específico (unidades 6 e 7): um repasse por evento; timer no servidor.
- [ ] 177. **Hot Potato — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pavio aleatório, imunidade de repasse, dash. (era a 163)
  - **Ficha: Hot Potato**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** party game rápido de sala, ideal para multitap: vários celulares na mesma tela, bots completando a roda e partidas curtas de eliminação.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `batata`; Arena, 2D, 1 a 8 jogadores. Modos no catálogo: Pega-Pega, Copa (90 s). Modos no registro dos jogáveis: Pega-Pega, Copa (90 segundos). Cenários: Arena Neon.
  - **Revisão — Regras que a develop já tem:** A partida dura até 90 segundos; a bomba explode em pavio aleatório. Passe a bomba encostando em outro jogador; proteção curta impede repasse instantâneo. Quem segura a bomba quando o pavio zera é eliminado; a próxima bomba surge após 2 segundos. O dash acelera por um instante e recarrega em 2 segundos. Vence o último sobrevivente; no limite do tempo vence quem acumulou mais tempo vivo.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover; Espaço/Z: dash.
  - **Revisão — Do plano das 320 (etapas 163 a 169):** Preservar: pavio aleatório, imunidade de repasse, dash. Foco: bomba com faísca e tremor; decisão 4. Aceite específico: um repasse por evento; timer no servidor.
  - **Revisão — Conferência da ficha:** a ficha acima não cita repasse, dash, contato e o tempo da Copa (90 s), que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge no passe. Na develop a bomba passa **encostando** em outro jogador, com proteção curta contra repasse e dash com recarga de 2 s. A ficha passa tocando no alvo. Vale a develop e o Preservar (pavio aleatório, imunidade de repasse, dash).
- [ ] 178. **Hot Potato — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** uma batata superaquecida (quase uma bomba de festa) circula entre os jogadores; quem estiver com ela quando o pavio acabar sai da rodada.
  - **Modos:** eliminação clássica, pontos por sobrevivência, equipes 2x2/3x3 e modo relâmpago de rodadas de 20 segundos.
  - **Modos de entrada:** sala pública/privada, multitap local, solo contra bots e espectador que aposta em quem explode.
  - **Objetivo:** passar a batata antes da explosão, usando fintas, passes rápidos e itens para confundir os adversários.
  - **Vitória:** ser o último restante ou somar mais pontos ao fim das rodadas combinadas na sala.
  - **Derrota:** estar com a batata na explosão; em modo pontos, perder pontos e voltar na rodada seguinte sem travar a partida.
  - **Controles (celular-controle):** tocar no avatar alvo para passar, arrastar e soltar para passe com direção, botão de finta e botão de item.
  - **Controles alternativos:** sacudir levemente o celular para passe aleatório (opcional) e toque duplo para passe rápido ao vizinho.
  - **Câmera:** fixa, de frente para a roda de jogadores, com leve zoom na batata nos segundos finais; no celular, só os alvos e o próprio estado.
  - **Core loop:** receber → decidir em fração de segundo → passar/fintar → ler o pavio → sobreviver à explosão → nova rodada mais rápida.
  - **Progressão na partida:** pavio encurta, surgem batatas falsas, gelo que trava o passe e ímã que atrai a batata de volta.
  - **Progressão meta:** skins de batata e avatar, emotes, trilhas de explosão, ranking de sala e conquistas de finta perfeita.
  - **HUD:** pavio visual e sonoro, quem está com a batata, eliminados, pontos, rodada atual e tempo de reação do último passe.
  - **Feedback:** batata pulsa e esquenta de cor, celular vibra cada vez mais rápido nas mãos de quem a segura, contagem sonora acelera.
  - **Balanceamento:** tempo do pavio aleatório dentro de faixa justa, sem explosão instantânea ao receber; bots com reação limitada e erros humanos.
  - **Balanceamento fino:** quem recebe ganha breve proteção contra devolução imediata do mesmo jogador, evitando pingue-pongue injusto.
  - **Lacunas a fechar:** definir latência máxima aceitável para o passe e como resolver empate de explosão entre dois celulares.
  - **Lacunas a fechar:** regras anti-camping em equipes, comportamento do bot eliminado e reconexão sem pausar a rodada para todos.
  - **Elementos adicionados:** finta, batata falsa, item gelo/ímã, aposta do espectador e replay rápido da explosão.
  - **Elementos adicionados:** modo sem eliminação para crianças, daltonismo com símbolos além da cor e limite de vibração configurável.
  - **Revisão — Acréscimo de jogabilidade:** Pega-Pega: último sobrevivente vence; a próxima bomba surge 2 s depois de cada explosão.
  - **Revisão — Acréscimo de jogabilidade:** Copa de 90 s: no limite, vence quem ficou mais tempo vivo.
  - **Revisão — Acréscimo de jogabilidade:** Os modos de equipe e relâmpago da ficha ficam como propostas.
  - **Revisão — Lacuna nova:** Aceite do plano: um repasse por evento e timer no servidor.
- [ ] 179. **Hot Potato — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: bomba com faísca e tremor; decisão 4. (era a 164)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** festa cartoon exagerada, personagens redondos, expressões de pânico cômicas e batata como estrela com carinha própria.
    - **Paleta e leitura:** fundo de festa em cores quentes, batata laranja/vermelha pulsante e destaque branco em quem está em perigo.
    - **Texturas:** superfícies lisas e foscas, confete, balões e mesa de festa com padrões simples; nada compete com a batata.
    - **Iluminação:** luz de festa brilhante e uniforme, vinheta vermelha crescente nos segundos finais e flash cômico na explosão.
    - **Efeitos:** fumaça, faíscas do pavio, confete na vitória, nuvem de fuligem no eliminado e rastro de calor no passe rápido.
    - **Animações:** personagens jogando a batata como se queimasse, tremendo, suando e comemorando; eliminado fica chamuscado, sem violência gráfica.
    - **Animações de ambiente:** balões balançando, luzinhas piscando no ritmo do pavio e plateia reagindo a cada passe arriscado.
    - **UI/UX de sala:** entrada por código/QR, avatar escolhido no celular, botão pronto gigante e contagem regressiva compartilhada.
    - **UI/UX em partida:** alvos grandes e tocáveis, nome e cor de cada jogador sempre visíveis, nenhum menu durante a rodada.
    - **Identidade sonora:** tique-taque acelerando, apitos de festa, explosão abafada e risadas da plateia em fintas bem-sucedidas.
- [ ] 180. **Hot Potato — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: bomba com faísca e tremor; decisão 4. (era a 165)
- [ ] 181. **Hot Potato — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: bomba com faísca e tremor; decisão 4. (era a 166)
- [ ] 182. **Hot Potato — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: bomba com faísca e tremor; decisão 4. (era a 167)
- [ ] 183. **Hot Potato — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: um repasse por evento; timer no servidor. (era a 168)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 184. **Hot Potato — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: um repasse por evento; timer no servidor. (era a 169)

#### Parkour (etapas 170 a 176) — agora etapas 185 a 192
> Preservar (unidade 1): buffer de salto, tolerância de borda, checkpoints. Foco (unidades 2 a 5): telhados, floresta e ruínas em camadas; decisão 4. Aceite específico (unidades 6 e 7): nenhuma geometria visível sem colisão.
- [ ] 185. **Parkour — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: buffer de salto, tolerância de borda, checkpoints. (era a 170)
  - **Ficha: Parkour**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** corrida de obstáculos e plataformas para salas de 2–8 corredores, bots de referência, multitap local e celulares como controles de movimento.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `parkour`; Ação, 2D, 1 a 8 jogadores. Modos no catálogo: Corrida, Copa (120 s), Coop. Modos no registro dos jogáveis: Corrida, Copa (120 segundos), Coop. Cenários: Templo Suspenso, Cânion dos Ventos, Fábrica Vertical.
  - **Revisão — Regras que a develop já tem:** Corra até a chegada, mantendo o tempo e a pontuação. Salto tem buffer e janela de tolerância na saída de plataformas; o dash aéreo recarrega depois de tocar o chão. Fossos, serras e muros atrasam o corredor e fazem voltar ao último checkpoint com penalidade. Passe pelos checkpoints em ordem; a Copa termina em 120 segundos. No modo Coop, a equipe precisa concluir o percurso.
  - **Revisão — Controles na develop (teclado e controle):** ←/→: correr; Espaço/Z/↑: pular; X/Shift: dash.
  - **Revisão — Do plano das 320 (etapas 170 a 176):** Preservar: buffer de salto, tolerância de borda, checkpoints. Foco: telhados, floresta e ruínas em camadas; decisão 4. Aceite específico: nenhuma geometria visível sem colisão.
  - **Revisão — Conferência da ficha:** a ficha acima não cita buffer, dash e Copa, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada nas regras, diverge na câmera. A develop é **2D lateral** (buffer de salto, tolerância na borda, dash aéreo), e a ficha propõe terceira pessoa atrás. Vale a develop; 2D ou 2.5D segue com a decisão 4.
- [ ] 186. **Parkour — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** mensageiros atravessam telhados, obras e ruínas levando uma encomenda; o caminho mais rápido raramente é o mais seguro.
  - **Modos:** corrida até a meta, contrarrelógio, eliminação por checkpoint, cooperativo de revezamento e desafio de rota perfeita.
  - **Modos de entrada:** solo contra bots-fantasma, sala multiplayer, multitap na mesma tela e espectador seguindo o líder.
  - **Objetivo:** chegar primeiro (ou no menor tempo) saltando, escalando, deslizando e usando paredes sem cair.
  - **Vitória:** cruzar a meta antes dos rivais ou bater o tempo-meta; bônus por rota limpa sem quedas.
  - **Derrota:** chegar depois, ser eliminado no checkpoint ou estourar o tempo; queda volta ao último checkpoint com custo de segundos.
  - **Controles (celular-controle):** joystick de movimento, botões de pular, deslizar, escalar/agarrar e impulso curto.
  - **Controles alternativos:** pulo com margem de tolerância nas bordas, agarrar automático opcional e câmera que ajuda a alinhar saltos.
  - **Câmera:** terceira pessoa atrás do corredor, com ajuste suave em paredes e quedas; no celular, seta de rota e distância ao checkpoint.
  - **Core loop:** ler a rota → encadear saltos e escaladas → escolher atalho arriscado ou caminho seguro → recuperar de erros rápido.
  - **Progressão na partida:** trechos novos por checkpoint, plataformas móveis, vento, superfícies escorregadias e atalhos que se abrem.
  - **Progressão meta:** mapas, personagens e roupas, medalhas por tempo, fantasmas de recordes e ranking por sala.
  - **HUD:** posição, tempo, checkpoint atual, distância à meta, velocidade/impulso e seta de direção quando fora de rota.
  - **Feedback:** som de passos por superfície, vibração em aterrissagem dura, rastro de velocidade e marca visual do último checkpoint.
  - **Balanceamento:** bots com rotas e erros variados por nível; recuperação de quem cai sem teleporte injusto para frente.
  - **Balanceamento fino:** atalhos economizam pouco tempo e cobram risco real; impulso recarrega para não virar voo permanente.
  - **Lacunas a fechar:** física de escalada/parede consistente entre celulares, colisão com outros corredores e regra de empurrão.
  - **Lacunas a fechar:** câmera multitap sem perder corredores, reconexão no meio do trecho e validação de atalhos não previstos.
  - **Elementos adicionados:** fantasma de recorde, revezamento cooperativo, eliminação por checkpoint, replay da rota vencedora.
  - **Elementos adicionados:** assistências de pulo/agarrar, modo treino por trecho e daltonismo com símbolos nos checkpoints.
  - **Revisão — Acréscimo de jogabilidade:** Fossos, serras e muros mandam de volta ao último checkpoint com penalidade (develop).
  - **Revisão — Acréscimo de jogabilidade:** Coop: a equipe toda precisa concluir o percurso.
  - **Revisão — Acréscimo de jogabilidade:** Cursos da develop: Templo Suspenso, Cânion dos Ventos e Fábrica Vertical.
  - **Revisão — Lacuna nova:** Aceite do plano: nenhuma geometria visível sem colisão.
- [ ] 187. **Parkour — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4. (era a 171)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** cidade vertical estilizada ao entardecer, telhados e obras como pista, silhuetas claras de plataformas.
    - **Paleta e leitura:** fundo quente dessaturado, rota principal com acentos coloridos, checkpoint e meta sempre no mesmo código visual.
    - **Texturas:** telha, concreto, madeira de andaime e metal com padrões simples; superfícies escorregadias com brilho próprio.
    - **Iluminação:** sol baixo com sombras longas, luzes da cidade acendendo e destaque luminoso em bordas agarráveis.
    - **Efeitos:** poeira ao aterrissar, folhas ao vento, rastro de impulso, respingo em poças e confete na meta.
    - **Animações:** corrida, salto, rolamento, escalada, deslize e tropeço com recuperação rápida e legível.
    - **Animações de ambiente:** bandeiras, guindastes, pássaros, roupas no varal e trânsito lá embaixo para dar altura.
    - **UI/UX de sala:** escolha de mapa/personagem no celular, prontidão, modo e assistências visíveis antes da largada.
    - **UI/UX em partida:** botões grandes e fixos, seta de rota discreta, posição/tempo legíveis sem cobrir o caminho.
    - **Identidade sonora:** passos por material, vento em altura, respiração no esforço e sinal sonoro de checkpoint.
- [ ] 188. **Parkour — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4. (era a 172)
- [ ] 189. **Parkour — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4. (era a 173)
- [ ] 190. **Parkour — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: telhados, floresta e ruínas em camadas; decisão 4. (era a 174)
- [ ] 191. **Parkour — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma geometria visível sem colisão. (era a 175)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 192. **Parkour — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: nenhuma geometria visível sem colisão. (era a 176)

#### Fifa Street (Street Soccer) (etapas 177 a 183) — agora etapas 193 a 200
> Preservar (unidade 1): partida, Copa, Time Coop, gol de ouro. Foco (unidades 2 a 5): quadra de rua com luz noturna, jogadores animados. Aceite específico (unidades 6 e 7): gol conta uma vez só; times de 2 a 8.
- [ ] 193. **Fifa Street (Street Soccer) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: partida, Copa, Time Coop, gol de ouro. (era a 177)
  - **Ficha: Street Soccer**
  - **Classificação:** Completo — futebol de rua arcade, partidas rápidas, habilidade individual acima de tática.
  - **Jogadores e sessão:** 1×1 ou 2×2 (online, local multitap ou IA); partida de 2–3 minutos ou primeiro a 3 gols.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `futebol`; Ação, 3D, 1 a 8 jogadores. Modos no catálogo: Partida, Copa (120 s), Time Coop. Modos no registro dos jogáveis: Partida, Copa (120 segundos), Time Coop. Cenários: Gramado Clássico, Society com Tabelas, Arena de Praia.
  - **Revisão — Regras que a develop já tem:** Times alternados disputam uma partida rápida em campo compartilhado. Aproxime-se da bola para dominar; segure o chute para carregar força e solte para disparar ou passar. Carrinhos têm recarga e podem desarmar o adversário. Goleiros controlados por IA protegem a linha; as tabelas do society devolvem a bola. A Copa dura 120 segundos; empate ativa o gol de ouro.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover e mirar; A: segure para carregar e solte para chutar ou passar; B: carrinho.
  - **Revisão — Do plano das 320 (etapas 177 a 183):** Preservar: partida, Copa, Time Coop, gol de ouro. Foco: quadra de rua com luz noturna, jogadores animados. Aceite específico: gol conta uma vez só; times de 2 a 8.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Copa e Time Coop, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada. A develop tem **goleiros por IA**, tabelas do society e **gol de ouro** no empate da Copa (120 s).
- [ ] 194. **Fifa Street (Street Soccer) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** pelada de rua entre amigos/equipes de bairro, quadra de asfalto com paredes laterais que mantêm a bola viva.
  - **Modos:** (1) 1×1 solo contra IA ou online; (2) 2×2 cooperativo/versus, inclusive 4 humanos no multitap; (3) Torneio curto de chaves contra IA; (4) Treino de chute e drible com alvos.
  - **Objetivo:** fazer mais gols que o adversário no tempo, usando parede, drible e chute carregado.
  - **Vitória:** mais gols ao fim do relógio ou atingir o teto de gols; empate vai a gol de ouro de 30 s.
  - **Derrota:** menos gols; sem eliminação, derrota só no apito final — mantém todos jogando até o fim.
  - **Controles (teclado/gamepad):** mover, correr (segurar), passar/chutar (toque = passe, segurar = força), carrinho/roubada, troca de jogador no 2×2 com IA.
  - **Controles (touch/multitap):** joystick virtual + botões de chute e carrinho por jogador; no 2×2 local, cada jogador ocupa um canto; chute por tempo de pressão com medidor.
  - **Câmera:** lateral levemente inclinada, quadra inteira ou quase inteira visível; leve acompanhamento horizontal sem perder os dois gols de vista por muito tempo.
  - **Core loop:** roubar/receber → driblar ou tabelar na parede → criar ângulo → chutar com força medida → reposicionar na defesa.
  - **Progressão:** quadras novas (praia, telhado, quadra escolar), uniformes e bolas cosméticas, liga simples contra IA com dificuldade crescente.
  - **HUD:** placar e relógio grandes, medidor de força do chute, indicador de quem está com a bola e de jogador controlado.
  - **Balanceamento:** goleiro IA com reação limitada e erro por dificuldade; carrinho com cooldown e falta se errar feio; stamina curta para corrida evitar pressão infinita.
  - **Anti-trapaça/justiça:** física da bola autoritativa no online; no local, mesma física para todos, sem vantagem do anfitrião.
  - **Lacunas:** decidir faltas/cartões (sugerido: só falta simples sem cartão); tamanho do gol vs. chute carregado; se há "super chute" ao encher medidor de estilo.
  - **Ritmo:** relógio corrido, reposição rápida após gol e prorrogação de gol de ouro curta para não arrastar a partida.
  - **IA:** goleiro e marcador com reação e posicionamento por dificuldade; parceiro IA no 2×2 busca espaço sem roubar a bola do humano.
  - **Social:** comemoração escolhível, emotes rápidos e revanche imediata com troca de lados.
  - **Persistência:** gols, assistências e vitórias salvos; uniformes e quadras cosméticas por desempenho.
  - **Testes-chave:** 4 jogadores multitap sem perda de chute; bola na parede com física igual em todos os clientes.
  - **Revisão — Acréscimo de jogabilidade:** Campos da develop: Gramado Clássico, Society com Tabelas e Arena de Praia.
  - **Revisão — Acréscimo de jogabilidade:** Times alternados por vaga, de 2 a 8.
  - **Revisão — Lacuna nova:** Aceite do plano: gol conta uma vez só; times de 2 a 8.
- [ ] 195. **Fifa Street (Street Soccer) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: quadra de rua com luz noturna, jogadores animados. (era a 178)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** rua viva e colorida — grafite, postes, caixas, céu de fim de tarde; quadra legível, linhas brancas grossas sobre asfalto.
    - **Personagens:** jogadores estilizados com uniformes de cor forte por equipe, animação de corrida, drible, carrinho e comemoração curta.
    - **Bola:** branca com manchas de alto contraste, sombra clara no chão e rastro leve no chute forte para leitura da velocidade.
    - **Efeitos:** poeira no carrinho, rede balançando, confete e câmera rápida no gol sem interromper por mais de 3 s.
    - **Interface:** placar estilo transmissão esportiva simples, menus com botões grandes, tela de resultado com artilheiro e estatísticas básicas.
    - **Áudio:** torcida pequena, apito, chute com impacto, música urbana leve em loop nos menus.
    - **Acessibilidade:** equipes distinguidas por cor + padrão do uniforme; opção de câmera fixa total; textos grandes e contraste AA.
    - **Tipografia/iconografia:** placar em fonte esportiva pesada; ícones de chute, carrinho e corrida nos botões touch.
    - **Responsivo:** quadra cabe inteira em paisagem; em retrato, câmera acompanha sem esconder o gol defendido.
    - **Variações:** quadras de rua, praia e telhado com mesma leitura de linhas, paredes e gols.
    - **Estados:** lobby, escalação/cor, partida, gol, intervalo curto, resultado e revanche com telas próprias.
- [ ] 196. **Fifa Street (Street Soccer) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: quadra de rua com luz noturna, jogadores animados. (era a 179)
- [ ] 197. **Fifa Street (Street Soccer) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: quadra de rua com luz noturna, jogadores animados. (era a 180)
- [ ] 198. **Fifa Street (Street Soccer) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: quadra de rua com luz noturna, jogadores animados. (era a 181)
- [ ] 199. **Fifa Street (Street Soccer) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: gol conta uma vez só; times de 2 a 8. (era a 182)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 200. **Fifa Street (Street Soccer) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: gol conta uma vez só; times de 2 a 8. (era a 183)

#### Metal Slug (Stray Bullet) (etapas 184 a 190) — agora etapas 201 a 208
> Preservar (unidade 1): luta 2.5D, combos, ring-out, formas supremas. Foco (unidades 2 a 5): palcos com parallax, luz de contorno nos lutadores; decisão 4. Aceite específico (unidades 6 e 7): Copa completa; input removido após queda.
- [ ] 201. **Metal Slug (Stray Bullet) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: luta 2.5D, combos, ring-out, formas supremas. (era a 184)
  - **Ficha: Stray Bullet**
  - **Classificação:** Completo — tiro com ricochete em arena fechada, duelo tático de um tiro por vez.
  - **Jogadores e sessão:** 2–4 jogadores (online, local multitap ou IA); round de 30–90 segundos; match melhor de 5.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `fighter`; Arena, 2D, 1 a 8 jogadores. Modos no catálogo: Versus, Copa (99 s). Modos no registro dos jogáveis: Versus, Copa (99 segundos). Cenários: Caldeira Vulcânica, Glaciar Suspenso, Forja Industrial.
  - **Revisão — Regras que a develop já tem:** Cada lutador começa com três vidas e 100 pontos de resistência. Ataques aumentam o dano e o empurrão; quem sai dos limites perde uma vida e reaparece. Combos carregam energia; orbes coletáveis dão energia adicional. Com a barra completa, o especial ativa a Forma Suprema, com invulnerabilidade breve e ataques mais fortes. Fogo, Natureza e Água formam um triângulo de vantagem elemental; a Copa dura 99 segundos.
  - **Revisão — Controles na develop (teclado e controle):** ←/→ e WASD: mover; ↑ ou Espaço/Z: pular; ↓: queda rápida; A: combo; B: especial / forma suprema.
  - **Revisão — Do plano das 320 (etapas 184 a 190):** Preservar: luta 2.5D, combos, ring-out, formas supremas. Foco: palcos com parallax, luz de contorno nos lutadores; decisão 4. Aceite específico: Copa completa; input removido após queda.
  - **Revisão — Conferência da ficha:** a ficha acima não cita luta, combo, ring-out, forma suprema e elemental, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge muito. A develop é **luta 2.5D**: três vidas, empurrão que cresce com o dano, ring-out, combos que carregam energia, Forma Suprema e triângulo Fogo, Natureza e Água; modos Versus e Copa (99 s). A ficha descreve tiro com ricochete. Vale a develop e o Preservar (luta 2.5D, combos, ring-out, formas supremas). A lista das 320 chama o jogo de "Metal Slug (Stray Bullet)", nome de trabalho que não bate com a develop.
- [ ] 202. **Metal Slug (Stray Bullet) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** pistoleiros presos numa sala de espelhos e paredes duras onde toda bala ricocheteia; atirar é fácil, sobreviver ao próprio tiro é o jogo.
  - **Modos:** (1) Duelo 1×1 online/local; (2) Arena 3–4 jogadores todos contra todos; (3) Solo contra IA com mira cada vez melhor; (4) Desafio de alvos com ricochetes contados (treino de ângulo).
  - **Objetivo:** acertar os adversários usando trajetória direta ou ricochetes, sem ser atingido pela bala alheia — nem pela própria.
  - **Vitória:** último vivo no round ou primeiro a 3 pontos no match; acerto com ricochete vale o mesmo, mas rende destaque/estatística.
  - **Derrota:** ser atingido elimina do round; suicídio por ricochete próprio conta como eliminação e ponto para ninguém (ou para o último que te forçou, se regra ativada).
  - **Controles (teclado/mouse):** mover (WASD), mirar com mouse mostrando linha-guia curta do primeiro trecho, atirar (clique), dash curto com cooldown.
  - **Controles (touch/multitap):** joystick de movimento + arrastar para mirar e soltar para atirar, por jogador; no multitap, zonas fixas por canto para não cruzar dedos.
  - **Câmera:** vista superior fixa da arena inteira; sem scroll, para a leitura de ângulos ser justa para todos.
  - **Core loop:** posicionar-se atrás de cobertura → ler ângulos de ricochete → atirar → esquivar da bala que continua viva → recarregar e reposicionar.
  - **Progressão:** mapas novos a cada match (paredes, blocos absorventes, espelhos de 45°); desbloqueios cosméticos de arma/rastro; ranking por precisão e ricochetes.
  - **HUD:** munição/recarga, cooldown do dash, placar, retratos vivos/eliminados e indicador de bala ativa em tela.
  - **Balanceamento:** 1 bala ativa por jogador; bala vive até 4 ricochetes ou 3 s; velocidade constante e legível; linha-guia mostra só o primeiro trecho (não a trajetória inteira) para manter habilidade.
  - **Anti-trapaça/justiça:** simulação determinística da bala no servidor; latência compensada sem mudar ângulo após o disparo.
  - **Lacunas:** decidir HP 1 (morte súbita) vs. 2–3 com escudo; se dash atravessa a própria bala; tamanho/quantidade de mapas de lançamento (sugerido: 6).
  - **Ritmo:** rounds curtos e tensão crescente quando só restam dois; empate por tempo leva a morte súbita sem cobertura nova.
  - **IA:** calcula um ricochete simples nas dificuldades altas e atira direto com erro nas baixas, sem mira perfeita instantânea.
  - **Social:** replay curto do tiro vencedor com trajetória desenhada; emotes entre rounds.
  - **Persistência:** estatísticas de precisão, ricochetes e suicídios salvas; títulos cosméticos por feitos de ricochete.
  - **Testes-chave:** trajetória idêntica em todos os clientes; multitap com mira simultânea sem cruzar jogadores.
  - **Revisão — Acréscimo de jogabilidade:** Palcos da develop: Caldeira Vulcânica, Glaciar Suspenso e Forja Industrial.
  - **Revisão — Acréscimo de jogabilidade:** O tiro com ricochete da ficha pode virar o projétil de um lutador, sem mudar o gênero.
  - **Revisão — Lacuna nova:** Aceite do plano: Copa completa e input removido depois da queda.
  - **Revisão — Lacuna nova:** Alinhar o nome de trabalho da lista das 320 com o gênero da develop na etapa 4.
- [ ] 203. **Metal Slug (Stray Bullet) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4. (era a 185)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** arena escura de neon contido, paredes claras e bala como ponto luminoso com rastro — o olho segue a bala, não o cenário.
    - **Personagens:** silhuetas simples com cor por jogador e arma visível apontando na direção da mira; morte com queda e desvanecer rápido, sem gore.
    - **Trajetória:** rastro que afina a cada ricochete, faísca no impacto com parede e som metálico cuja altura sobe a cada ricochete.
    - **Mapas:** temas por cor (fábrica, templo, laboratório) mantendo mesma leitura de parede/cobertura/espelho; espelho sempre com brilho diagonal.
    - **Interface:** mira limpa, recarga como arco ao redor do personagem, placar mínimo nas bordas.
    - **Áudio:** tiro seco, ricochete "tink", tensão musical baixa que para no último duelo.
    - **Acessibilidade:** opção de rastro mais espesso/alto contraste, reduzir flashes, cores de jogador reforçadas por forma do chapéu/ícone.
    - **Tipografia/iconografia:** fonte limpa e condensada no placar; ícone de ricochete no replay e nas estatísticas.
    - **Responsivo:** arena mantém proporção em qualquer tela, controles nos cantos sem cobrir paredes de ricochete.
    - **Variações:** temas de mapa mudam cor e textura, nunca a leitura de parede, cobertura e espelho.
    - **Estados:** lobby, mira inicial, round, replay do tiro, placar e revanche com telas próprias.
- [ ] 204. **Metal Slug (Stray Bullet) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4. (era a 186)
- [ ] 205. **Metal Slug (Stray Bullet) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4. (era a 187)
- [ ] 206. **Metal Slug (Stray Bullet) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: palcos com parallax, luz de contorno nos lutadores; decisão 4. (era a 188)
- [ ] 207. **Metal Slug (Stray Bullet) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: Copa completa; input removido após queda. (era a 189)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 208. **Metal Slug (Stray Bullet) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: Copa completa; input removido após queda. (era a 190)

- [ ] 209. **Fechar lote 3** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke (era a 191)

#### Lote 4 — Cooperativo e aventura (192 a 226) + fechamento (227) — agora etapas 210 a 249

#### Dungeon Knight (etapas 192 a 198) — agora etapas 210 a 217
> Preservar (unidade 1): salas aleatórias, chaves, tesouros, chefes. Foco (unidades 2 a 5): tochas com sombra, névoa, baús modelados. Aceite específico (unidades 6 e 7): mesma semente no desafio diário.
- [ ] 210. **Dungeon Knight — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: salas aleatórias, chaves, tesouros, chefes. (era a 192)
  - **Ficha: Dungeon Knight**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `masmorra`; Aventura, 3D, 1 a 8 jogadores. Modos no catálogo: Fuga, Desafio Diário. Modos no registro dos jogáveis: Fuga, Desafio Diário. Cenários: Pedra, Gelo, Fornalha.
  - **Revisão — Regras que a develop já tem:** Masmorra sorteada: salas ligadas por portas, do início até o guardião. Entrou em sala com monstros, as portas trancam até todos caírem. A sala do guardião só abre com a chave, que fica fora do caminho principal. Baús dão melhorias (vida, dano, velocidade); espinhos sobem e descem. Quem zera vira fantasma e volta quando a sala for limpa; todos fantasmas = fim. Desafio Diário: a mesma masmorra para todo mundo no dia.
  - **Revisão — Controles na develop (teclado e controle):** Setas: andar; Espaço/Z: espada; X: esquiva.
  - **Revisão — Do plano das 320 (etapas 192 a 198):** Preservar: salas aleatórias, chaves, tesouros, chefes. Foco: tochas com sombra, névoa, baús modelados. Aceite específico: mesma semente no desafio diário.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Fuga e fantasma, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada no conceito, com nomes diferentes. A develop tem os modos **Fuga** e **Desafio Diário**, e quem zera vira fantasma até a sala ser limpa. Vale a develop: a "expedição por andares" da ficha é a Fuga, e o renascimento é pelo fantasma.
- [ ] 211. **Dungeon Knight — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** cavaleiros descem a uma masmorra que muda a cada expedição em busca do tesouro do fundo; cada andar é uma aposta entre sair com o loot ou descer mais um.
  - **Modos (a preservar):** expedição cooperativa por andares, desafio diário com mesma semente para todos (aceite do plano) e corrida de placar em tempo fixo.
  - **Objetivo:** explorar salas, pegar chaves, abrir baús e derrotar o chefe do andar para descer; coletar tesouros pelo caminho.
  - **Vitória:** derrotar o chefe final e sair com o tesouro, ou cumprir a meta de andares/tesouro do modo; no diário, maior placar na semente do dia.
  - **Derrota:** grupo inteiro caído sem reviver; expedição encerrada perde parte do tesouro não garantido (regra a fechar).
  - **Controles (celular como controle):** joystick virtual para mover, botão de ataque, botão de habilidade/especial e botão de interagir (baú, porta, reviver); mira automática no inimigo mais próximo com trava opcional.
  - **Câmera:** vista inclinada de cima seguindo o grupo, salas reveladas ao entrar; câmera não esconde jogador nem perigo atrás de parede (paredes frontais baixas/transparentes).
  - **Core loop:** entrar na sala → limpar inimigos → escolher porta (chave, tesouro, loja, descanso) → melhorar equipamento → chefe → descer mais forte e mais fundo.
  - **Regras-chave (a preservar):** salas aleatórias ligadas por portas, chaves que abrem salas trancadas, baús com loot, chefes por andar com padrões telegrafados.
  - **Inimigos/desafios:** esqueletos corpo a corpo, arqueiros que mantêm distância, magos com projétil lento, armadilhas de espinho/flecha, salas de elite opcionais com recompensa maior.
  - **Itens/progressão:** armas e armaduras por raridade dentro da expedição; entre expedições, desbloqueios permanentes leves (classes, cosméticos) sem quebrar o desafio diário; poções compartilhadas limitadas.
  - **HUD/feedback:** vida e especial por jogador com cor própria, minimapa de salas visitadas, chaves e tesouro do grupo, barra do chefe com fases; dano e cura com números flutuantes legíveis.
  - **Balanceamento:** inimigos escalam por andar e nº de jogadores (mais inimigos, não só mais HP); reviver por proximidade com tempo exposto; bots atacam o alvo do líder e recuam com vida baixa; semente igual = mesma masmorra, loot e chefes para todos no diário.
  - **Multiplayer/bots/salas:** coop multitap 1–4 e sala online com host autoritativo; bot preenche vaga e pode ser assumido por quem entrar na próxima sala; desconectado vira bot sem pausar a expedição.
  - **Tutorial/onboarding:** primeiro andar curto e fixo ensinando atacar, interagir, chave e chefe simples; classes apresentadas com ícone de função.
  - **Lacunas a fechar:** confirmar no código salas aleatórias, chaves, tesouros e chefes; fechar nº de andares, classes jogáveis, regra de perda ao morrer e de loot compartilhado × individual; garantir determinismo da semente diária entre aparelhos.
  - **Elementos adicionados (proposta):** escolha de bênção/maldição a cada andar, loja do andar com preços em tesouro, modo sem morte permanente para jogar em família, registro de melhor expedição por semente.
  - **Rejogabilidade:** masmorra por semente, escolhas de porta e desafio diário fazem cada expedição diferente.
  - **Aceite/prova:** mesma semente gera a mesma masmorra em aparelhos diferentes; expedição completa coop com bots e reviver.
  - **Revisão — Acréscimo de jogabilidade:** Regras da develop que a ficha deve manter: portas trancam até todos os monstros caírem; a chave do guardião fica fora do caminho principal; espinhos sobem e descem.
  - **Revisão — Acréscimo de jogabilidade:** Controles da develop são só espada e esquiva; o botão de habilidade da ficha fica como proposta.
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Pedra, Gelo e Fornalha.
  - **Revisão — Lacuna nova:** Aceite do plano: mesma semente no desafio diário para todo mundo.
- [ ] 212. **Dungeon Knight — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tochas com sombra, névoa, baús modelados. (era a 193)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** masmorra de fantasia estilizada, pedra escura com acentos dourados do tesouro, personagens com silhueta e cor de classe claras.
    - **Texturas/materiais:** pedra úmida com musgo, madeira e ferro nas portas, baús modelados (foco do plano) com metal e gemas por raridade.
    - **Iluminação:** tochas com sombra tremulante (foco do plano), névoa baixa nas salas grandes, luz própria de magias e do tesouro aberto.
    - **Efeitos:** poeira ao abrir porta, faíscas de espada, explosão de ossos ao derrotar, brilho e partículas no loot raro, vinheta ao ficar com vida baixa.
    - **Animações:** ataque com antecipação e recuperação, esquiva curta, chefe com telegrafia corporal antes do golpe forte, comemoração ao abrir baú raro.
    - **UI/UX:** minimapa simples, ícones de raridade por cor+forma, telas de escolha grandes e tocáveis no celular, placar do diário comparável entre amigos.
    - **Performance/acessibilidade:** sombras dinâmicas limitadas às tochas próximas; opção de reduzir névoa e flashes; telegrafias de perigo também por forma no chão, não só cor.
    - **Som (direção):** passos em pedra, baú rangendo e chefe com rugido próprio; trilha original que sobe no combate.
    - **Leitura visual:** perigo telegrafado no chão, loot raro com brilho único e cores de classe nunca confundidas com inimigo.
- [ ] 213. **Dungeon Knight — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tochas com sombra, névoa, baús modelados. (era a 194)
- [ ] 214. **Dungeon Knight — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tochas com sombra, névoa, baús modelados. (era a 195)
- [ ] 215. **Dungeon Knight — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tochas com sombra, névoa, baús modelados. (era a 196)
- [ ] 216. **Dungeon Knight — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no desafio diário. (era a 197)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 217. **Dungeon Knight — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: mesma semente no desafio diário. (era a 198)

#### Tower Defense (etapas 199 a 205) — agora etapas 218 a 225
> Preservar (unidade 1): coop, infinito, recurso compartilhado. Foco (unidades 2 a 5): torres e inimigos modelados, projéteis com rastro. Aceite específico (unidades 6 e 7): ninguém constrói duas vezes no mesmo lugar.
- [ ] 218. **Tower Defense — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, infinito, recurso compartilhado. (era a 199)
  - **Ficha: Tower Defense**
  - **Classificação:** Completo — defesa de torres estratégica, ondas de inimigos em caminho fixo ou aberto.
  - **Jogadores e sessão:** 1 jogador solo; 2–4 cooperativo (online ou local multitap construindo no mesmo mapa) e versus de envio de ondas; partida de 8–15 minutos.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `defesa`; Cooperativo, 3D, 1 a 8 jogadores. Modos no catálogo: Cooperativo, Infinito. Modos no registro dos jogáveis: Cooperativo (10 ondas), Infinito. Cenários: Campo, Vulcão, Geleira.
  - **Revisão — Regras que a develop já tem:** Colete recursos no mapa. Erga torres nos pontos livres. Atire manualmente nas ondas.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover; Espaço/Z: ação principal; X/Shift: ação secundária; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 199 a 205):** Preservar: coop, infinito, recurso compartilhado. Foco: torres e inimigos modelados, projéteis com rastro. Aceite específico: ninguém constrói duas vezes no mesmo lugar.
  - **Revisão — Conferência da ficha:** a ficha acima não cita recurso compartilhado, engenheiro e atirar, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge em parte. Na develop os jogadores são **engenheiros** que coletam recursos no mapa, erguem torres nos pontos livres e **atiram junto**; modos Cooperativo (10 ondas) e Infinito. A ficha usa cursor de construção e um modo Versus. Vale a develop e o Preservar (coop, infinito, recurso compartilhado); o Versus fica como proposta.
- [ ] 219. **Tower Defense — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** uma base/cidade precisa resistir a hordas que atravessam o mapa; cada torre é uma especialidade da defesa.
  - **Modos:** (1) Campanha solo por mapas; (2) Cooperativo 2–4 com ouro compartilhado ou individual; (3) Versus: limpar sua onda envia inimigos extras ao rival; (4) Infinito por sobrevivência e recorde de onda.
  - **Objetivo:** impedir que inimigos cheguem à base construindo, melhorando e vendendo torres ao longo do caminho.
  - **Vitória:** sobreviver a todas as ondas do mapa (ou ao rival no versus); estrela por vida restante da base.
  - **Derrota:** vida da base chega a zero; no cooperativo, derrota é da equipe inteira.
  - **Controles (teclado/mouse):** selecionar torre, posicionar com prévia de alcance, melhorar/vender, acelerar/pausar, chamar próxima onda antecipada por bônus.
  - **Controles (touch/multitap):** tocar na torre e no local, confirmar com toque longo ou botão; no multitap cooperativo, cada jogador constrói com sua cor/cursor, sem dois toques confirmando a mesma torre.
  - **Câmera:** vista superior/isométrica fixa do mapa inteiro; zoom opcional no solo, travado igual para todos no versus.
  - **Core loop:** ler próxima onda → investir ouro em torres/sinergia → assistir e ajustar com habilidades → coletar recompensa → reforçar pontos fracos.
  - **Progressão:** mapas, torres e melhorias permanentes leves entre partidas (sem travar o básico atrás de grind); dificuldade e desafios por mapa.
  - **HUD:** ouro, vida da base, onda atual/total, prévia da próxima onda, alcance e estatísticas da torre selecionada, velocidade do jogo.
  - **Balanceamento:** torres com papéis claros (rápida, área, gelo/lentidão, antiaérea, sniper); custo de melhoria crescente; inimigos com resistências anunciadas antes da onda.
  - **Anti-trapaça/justiça:** no versus, mesma sequência de ondas para todos; no coop online, construção validada pelo servidor para não duplicar ouro.
  - **Lacunas:** caminho fixo vs. labirinto livre (mazing) por mapa; ouro compartilhado ou individual no coop; quantidade de torres de lançamento (sugerido: 6) e habilidades ativas.
  - **Ritmo:** preparação sem pressa na primeira onda, depois decisão entre chamar onda cedo por bônus ou reforçar com calma.
  - **IA:** inimigos seguem o caminho e usam resistências anunciadas; no versus, a IA só completa vaga, sem vantagem oculta.
  - **Social:** no coop, ping no mapa e pedido de ouro/torre por botões rápidos; espectador vê o mapa inteiro.
  - **Persistência:** estrelas por mapa, torres liberadas e recorde de onda infinita salvos; progresso não bloqueia o coop.
  - **Testes-chave:** construir com 4 cursores simultâneos sem duplicar custo; onda grande sem queda de quadros em aparelho fraco.
  - **Revisão — Acréscimo de jogabilidade:** Mapas da develop: Campo, Vulcão e Geleira.
  - **Revisão — Lacuna nova:** Aceite do plano: ninguém constrói duas vezes no mesmo lugar.
- [ ] 220. **Tower Defense — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: torres e inimigos modelados, projéteis com rastro. (era a 200)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** mapa limpo com caminho bem marcado, torres de silhueta e cor próprias por tipo, inimigos legíveis mesmo em grupo.
    - **Torres/inimigos:** animação de tiro e recarga, barra de HP só em inimigo danificado ou chefe, chefe maior com entrada anunciada.
    - **Efeitos:** projéteis com rastro curto, gelo/veneno/fogo com cor e ícone de estado, dano na base com alerta visual e sonoro.
    - **Interface:** cartas de torre com custo e papel em uma linha, prévia de alcance antes de confirmar, painel de onda seguinte sempre visível.
    - **Áudio:** tiros distintos por torre sem virar ruído, música tensa baixa, jingle de onda limpa e de vitória.
    - **Acessibilidade:** ícones além de cor para tipos e resistências, opção de reduzir partículas, textos AA e alvos de toque grandes.
    - **Tipografia/iconografia:** custos e onda em números grandes; ícone de papel em cada carta de torre.
    - **Responsivo:** mapa inteiro visível, painel de torres recolhível em telas estreitas sem esconder o caminho.
    - **Variações:** temas de mapa (floresta, deserto, gelo) mantendo caminho, base e resistências legíveis.
    - **Estados:** seleção de mapa, preparação, onda, chefe, vitória/derrota e recompensas com telas próprias.
    - **Leitura rápida:** inimigo que vaza pisca na base e entra no histórico de dano da onda.
- [ ] 221. **Tower Defense — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: torres e inimigos modelados, projéteis com rastro. (era a 201)
- [ ] 222. **Tower Defense — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: torres e inimigos modelados, projéteis com rastro. (era a 202)
- [ ] 223. **Tower Defense — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: torres e inimigos modelados, projéteis com rastro. (era a 203)
- [ ] 224. **Tower Defense — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: ninguém constrói duas vezes no mesmo lugar. (era a 204)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 225. **Tower Defense — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: ninguém constrói duas vezes no mesmo lugar. (era a 205)

#### Deep fishing (etapas 206 a 212) — agora etapas 226 a 233
> Preservar (unidade 1): pescaria, Mergulho, tensão da linha, oxigênio. Foco (unidades 2 a 5): água por shader, raios de luz submersos. Aceite específico (unidades 6 e 7): linha e peixe não se desligam do motor.
- [ ] 226. **Deep fishing — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: pescaria, Mergulho, tensão da linha, oxigênio. (era a 206)
  - **Ficha: Deep Fishing**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `pescaria`; Aventura, 3D, 1 a 8 jogadores. Modos no catálogo: Pescaria, Mergulho. Modos no registro dos jogáveis: Pescaria (linha e tensão), Mergulho (oxigênio e tesouros). Cenários: Mar tropical, Entardecer, Fossa abissal.
  - **Revisão — Regras que a develop já tem:** Controle o oxigênio. Física de linha e arpão. Tesouros no fundo.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover; Espaço/Z: ação principal; X/Shift: ação secundária; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 206 a 212):** Preservar: pescaria, Mergulho, tensão da linha, oxigênio. Foco: água por shader, raios de luz submersos. Aceite específico: linha e peixe não se desligam do motor.
  - **Revisão — Conferência da ficha:** a ficha acima não cita arpão, que vem do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada. A ficha não cita o **arpão**, que a develop tem (física de linha e arpão). Vale a develop: o arpão entra no Mergulho.
- [ ] 227. **Deep fishing — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** pescadores exploram um lago/oceano profundo onde as criaturas raras vivem cada vez mais fundo; pescar bem é ler a água, não só apertar botão.
  - **Modos (a preservar):** pescaria livre/por turnos de captura, Mergulho (exploração submersa com oxigênio) e Copa de maior captura em tempo fixo.
  - **Objetivo:** fisgar, cansar e recolher peixes — quanto mais fundo e raro, mais pontos; no Mergulho, coletar tesouros/espécies e voltar à superfície.
  - **Vitória:** maior placar/peso total ao fim do tempo ou da cota de capturas; no Mergulho cooperativo, meta de coleta cumprida com todos de volta.
  - **Derrota:** sem eliminação na pescaria (só colocação); no Mergulho, ficar sem oxigênio devolve o jogador à superfície perdendo parte da coleta.
  - **Controles (celular como controle):** arrastar para mirar e soltar para arremessar; segurar e soltar ritmado para recolher controlando a tensão; no Mergulho, joystick virtual + botão de interagir/coletar.
  - **Câmera:** lateral em corte da água (superfície em cima, profundidade embaixo) com zoom suave seguindo a isca/peixe; no Mergulho, câmera segue o mergulhador com leve atraso.
  - **Core loop:** escolher profundidade/isca → arremessar → esperar a fisgada → brigar com a tensão da linha → recolher e registrar a captura → mirar mais fundo.
  - **Regras-chave (a preservar):** tensão da linha tem faixa segura — vermelha demais arrebenta, frouxa demais solta o anzol; peixe cansa em arrancadas e descansa entre elas (janela para recolher).
  - **Peixes/desafios:** espécies por camada de profundidade com comportamento próprio (curioso, arisco, predador que rouba isca), tamanhos variáveis e raros com brilho distinto.
  - **Itens/progressão:** varas, linhas e iscas melhores compradas com pontos da sessão/campanha; álbum de espécies com recorde de peso; profundidade máxima aumenta com equipamento.
  - **Oxigênio (a preservar, no Mergulho):** barra que drena mais rápido ao nadar contra corrente/ao carregar peso; bolhas de ar e retorno à superfície recarregam; aviso visual e sonoro em 30%.
  - **HUD/feedback:** medidor de tensão com zona verde, profundidade em metros, peso estimado durante a briga, oxigênio no Mergulho; vibração do celular na fisgada e na tensão crítica.
  - **Balanceamento:** peixe raro exige equipamento mínimo, mas habilidade na tensão compensa parte; bots fisgam com taxa e erro de tensão por nível; Copa iguala equipamento para valer a habilidade.
  - **Multiplayer/bots/salas:** pescaria simultânea multitap no mesmo lago (cada um sua linha, cores próprias), sala online com host autoritativo; Mergulho cooperativo com reviver por proximidade; bots preenchem vagas.
  - **Tutorial/onboarding:** primeira captura guiada com peixe manso e medidor de tensão destacado; Mergulho apresenta oxigênio em piscina rasa.
  - **Lacunas a fechar:** confirmar no código pescaria, Mergulho, tensão e oxigênio funcionando juntos; aceite do plano — linha e peixe não se desligarem do motor de física; definir catálogo de espécies, economia de equipamentos e regra de empate na Copa.
  - **Elementos adicionados (proposta):** clima e horário mudando espécies ativas, peixe lendário semanal com semente da sala, foto da captura para o álbum, modo relaxado sem arrebentar linha.
  - **Rejogabilidade:** álbum de espécies, recordes de peso e peixe lendário semanal puxam sessões curtas recorrentes.
  - **Aceite/prova:** briga completa sem linha/peixe se desligarem da física; Mergulho com oxigênio até o retorno, com bots e online.
  - **Revisão — Acréscimo de jogabilidade:** Arpão no Mergulho: disparo curto que prende criatura ou tesouro, com a mesma tensão de linha da pescaria.
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Mar tropical, Entardecer e Fossa abissal, que podem marcar a profundidade crescente da progressão.
  - **Revisão — Lacuna nova:** Aceite do plano: linha e peixe não se desligam do motor de física, o que pede teste de linha esticada no limite.
- [ ] 228. **Deep fishing — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: água por shader, raios de luz submersos. (era a 207)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** ilustração submersa serena, gradiente de azul-turquesa na superfície a azul-marinho no fundo, silhuetas de criaturas grandes ao longe.
    - **Texturas/materiais:** escamas com brilho iridescente nos raros, madeira do barco/deck, areia e rochas no fundo, algas e corais por camada.
    - **Iluminação:** raios de luz submersos (foco do plano) com cáusticas no fundo raso, escurecimento progressivo com a profundidade, lanterna do mergulhador no fundo.
    - **Efeitos:** água por shader (foco do plano) com ondulação na superfície, bolhas, cardumes de fundo, respingo na fisgada e na captura.
    - **Animações:** nado ondulante por espécie, vara que enverga com a tensão, mergulhador com nadadeiras e flutuabilidade, peixe se debatendo ao sair da água.
    - **UI/UX:** medidores grandes e calmos, álbum como caderno de campo, cores de linha por jogador, placar de Copa sem poluir a cena.
    - **Performance/acessibilidade:** shader de água com qualidade automática; opção de tensão assistida (faixa verde maior); legenda visual para sons de fisgada.
    - **Som (direção):** água, carretilha e fisgada em primeiro plano; trilha calma original que some durante a briga.
    - **Leitura visual:** profundidade percebida por cor e luz, mas peixe fisgado e medidores sempre em primeiro plano.
- [ ] 229. **Deep fishing — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: água por shader, raios de luz submersos. (era a 208)
- [ ] 230. **Deep fishing — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: água por shader, raios de luz submersos. (era a 209)
- [ ] 231. **Deep fishing — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: água por shader, raios de luz submersos. (era a 210)
- [ ] 232. **Deep fishing — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: linha e peixe não se desligam do motor. (era a 211)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 233. **Deep fishing — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: linha e peixe não se desligam do motor. (era a 212)

#### Dynamike Rush (Dinamite Rush) (etapas 213 a 219) — agora etapas 234 a 241
> Preservar (unidade 1): corrida, sobrevivência, grade de mineração. Foco (unidades 2 a 5): mina escura com lanternas, poeira, trilhos. Aceite específico (unidades 6 e 7): pontuação sem item duplicado.
- [ ] 234. **Dynamike Rush (Dinamite Rush) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: corrida, sobrevivência, grade de mineração. (era a 213)
  - **Ficha: Dinamite Rush**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `mineracao`; Estratégia, 3D, 1 a 8 jogadores. Modos no catálogo: Corrida, Sobrevivência. Modos no registro dos jogáveis: Corrida (4 minutos), Sobrevivência (lava subindo). Cenários: Mina clássica, Caverna de cristal, Deserto.
  - **Revisão — Regras que a develop já tem:** Picareta e dinamite. Carga pesada deixa lento. Desmoronamentos.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: mover; Espaço/Z: ação principal; X/Shift: ação secundária; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 213 a 219):** Preservar: corrida, sobrevivência, grade de mineração. Foco: mina escura com lanternas, poeira, trilhos. Aceite específico: pontuação sem item duplicado.
  - **Revisão — Conferência da ficha:** a ficha acima não cita carga e lava, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Quase alinhada. Na develop, a Sobrevivência é **lava subindo**, não desabamento da mina, e a Corrida dura 4 minutos. Vale a develop; o desabamento da ficha pode ficar como perigo dentro da partida (a develop já tem desmoronamentos).
- [ ] 235. **Dynamike Rush (Dinamite Rush) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** mineiros rivais disputam veios de ouro numa mina instável; dinamite abre caminho rápido, mas cada explosão pode derrubar a galeria em cima de todos.
  - **Modos (a preservar):** corrida (chegar/coletar primeiro), sobrevivência (último de pé com a mina desabando) e mineração livre por grade com meta de ouro.
  - **Objetivo:** minerar a grade de blocos, coletar ouro/gemas e sair/entregar antes dos rivais ou do desabamento.
  - **Vitória:** maior quantidade de ouro entregue ao fim do tempo (corrida/mineração) ou ser o último mineiro ativo (sobrevivência).
  - **Derrota:** ficar soterrado/atordoado vezes demais ou terminar com menos ouro; na sobrevivência, ser eliminado pelo desabamento ou por explosão rival.
  - **Controles (celular como controle):** joystick virtual ou deslizar por células da grade; botão de picareta (minerar o bloco à frente) e botão de dinamite com pavio curto; botão de correr com fôlego limitado.
  - **Câmera:** vista inclinada de cima da grade da mina, enquadrando a área ativa; câmera acompanha o grupo sem esconder perigo nem jogador (aceite geral do plano).
  - **Core loop:** ler a grade → minerar caminho → coletar veio → decidir gastar dinamite para atalho ou guardar → fugir do desabamento → entregar e voltar.
  - **Regras-chave (a preservar: grade de mineração):** blocos têm dureza (terra, pedra, rocha com veio); bloco minerado pode deixar túnel instável; dinamite destrói em cruz/raio e atordoa quem estiver perto.
  - **Desafios:** desabamentos anunciados por poeira e som, bolsões de gás que inflamam, água subindo nas galerias baixas, carrinhos em trilhos cruzando o caminho.
  - **Itens/power-ups:** picareta melhor, dinamite extra, capacete com lanterna maior, botas rápidas, imã de gemas; ouro pesa e reduz velocidade até entregar.
  - **Progressão:** minas mais profundas com grade maior e blocos mais duros; estrelas por ouro/tempo; cosméticos de mineiro e carrinho.
  - **HUD/feedback:** ouro carregado vs. entregue, dinamites restantes, timer e nível de instabilidade da mina; contagem do pavio visível e sonora para todos.
  - **Balanceamento:** dinamite forte mas escassa e barulhenta (atrai desabamento); quem lidera carrega mais peso e fica mais lento; bots mineram o veio mais próximo com rota simples e fogem do pavio com atraso por nível; pontuação sem item duplicado (aceite do plano).
  - **Multiplayer/bots/salas:** multitap local 1–4 na mesma grade e sala online com host autoritativo (coop/versus perdoa latência); bots preenchem vagas; entrar no meio só na próxima rodada.
  - **Tutorial/onboarding:** galeria curta ensina minerar, coletar, entregar e fugir de um pavio guiado.
  - **Lacunas a fechar:** verificar no código corrida, sobrevivência e grade funcionando; fechar tamanho da grade, raio da dinamite, regra de atordoamento/eliminação e de entrega de ouro; garantir coleta única por item em rede (sem duplicar pontuação).
  - **Elementos adicionados (proposta):** veio lendário que todos veem e disputam, elevador de saída que fecha em etapas, modo cooperativo de cota de ouro, ping de "dinamite aqui!" no celular.
  - **Rejogabilidade:** grades geradas por semente, minas mais profundas e sobrevivência curta para revanche.
  - **Aceite/prova:** coleta e pontuação sem item duplicado em rede; desabamento legível e partida completa com bots no multitap.
  - **Revisão — Acréscimo de jogabilidade:** Carga pesada deixa o mineiro lento (develop): quanto mais ouro carregado, mais devagar até entregar no carrinho.
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Mina clássica, Caverna de cristal e Deserto.
  - **Revisão — Lacuna nova:** Aceite do plano: pontuação sem item duplicado, o que pede posse do ouro decidida no servidor.
- [ ] 236. **Dynamike Rush (Dinamite Rush) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mina escura com lanternas, poeira, trilhos. (era a 214)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** mina de brinquedo escura e quente, personagens cabeçudos com capacete e lanterna, ouro e gemas como pontos de cor saturada.
    - **Texturas/materiais:** pedra com estratos, madeira dos escoramentos, metal dos trilhos e carrinhos, terra que esfarela ao minerar.
    - **Iluminação:** mina escura com lanternas dos capacetes (foco do plano) criando cones de luz, lamparinas fixas nas galerias principais, clarão da explosão iluminando a grade.
    - **Efeitos:** poeira caindo antes do desabamento (foco do plano), explosão com detritos que não escondem a grade, faíscas da picareta, brilho pulsante nos veios.
    - **Animações:** minerar com balanço do corpo, carregar saco pesado curvado, correr com poeira nos pés, atordoado com estrelas girando.
    - **UI/UX:** grade legível de longe, ícones de dureza do bloco, cores de jogador no capacete e no HUD, alerta de desabamento em faixa superior.
    - **Performance/acessibilidade:** luzes dinâmicas limitadas às lanternas dos jogadores; opção de mina mais clara; pavio também sinalizado por ícone, não só por som.
    - **Som (direção):** picareta, pavio chiando e estrondo abafado; silêncio relativo antes do desabamento como alerta.
    - **Leitura visual:** ouro, dinamite acesa e área de desabamento são os três pontos mais chamativos da grade.
- [ ] 237. **Dynamike Rush (Dinamite Rush) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mina escura com lanternas, poeira, trilhos. (era a 215)
- [ ] 238. **Dynamike Rush (Dinamite Rush) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mina escura com lanternas, poeira, trilhos. (era a 216)
- [ ] 239. **Dynamike Rush (Dinamite Rush) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mina escura com lanternas, poeira, trilhos. (era a 217)
- [ ] 240. **Dynamike Rush (Dinamite Rush) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: pontuação sem item duplicado. (era a 218)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 241. **Dynamike Rush (Dinamite Rush) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: pontuação sem item duplicado. (era a 219)

#### Overcooked (Chaotic Kitchen) (etapas 220 a 226) — agora etapas 242 a 249
> Preservar (unidade 1): coop, duelo, receitas e tempo. Foco (unidades 2 a 5): cozinha com vapor, fogo e fumaça. Aceite específico (unidades 6 e 7): dois jogadores não pegam o mesmo item.
- [ ] 242. **Overcooked (Chaotic Kitchen) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: coop, duelo, receitas e tempo. (era a 220)
  - **Ficha: Chaotic Kitchen**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `cozinha`; Cooperativo, 3D, 1 a 8 jogadores. Modos no catálogo: Cooperativo, Duelo de Cozinhas, Desafio Solo. Modos no registro dos jogáveis: Cooperativo (todos numa cozinha), Duelo de Cozinhas (vermelho × azul). Cenários: Bistrô, Food truck, Navio.
  - **Revisão — Regras que a develop já tem:** Pedidos com tempo e combo. Fogão sem atenção pega fogo. Pratos voltam sujos para lavar.
  - **Revisão — Controles na develop (teclado e controle):** Setas/WASD: andar; Espaço/Z: pegar, soltar e juntar; X/Shift: usar (cortar, lavar, apagar); Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 220 a 226):** Preservar: coop, duelo, receitas e tempo. Foco: cozinha com vapor, fogo e fumaça. Aceite específico: dois jogadores não pegam o mesmo item.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Desafio Solo, que vem do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada. Falta na ficha o modo **Desafio Solo**, que está no catálogo da develop, mas não no registro dos jogáveis (lá só há Cooperativo e Duelo de Cozinhas). Vale o catálogo: Desafio Solo é modo do jogo e precisa entrar no registro.
- [ ] 243. **Overcooked (Chaotic Kitchen) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** equipe de cozinheiros toca um restaurante em horário de pico; pedidos chegam sem parar e a cozinha vira caos organizado — ou só caos.
  - **Modos (a preservar):** cooperativo por fases, duelo (duas cozinhas, mesmo cardápio) e partida livre/Copa de placar em tempo fixo.
  - **Objetivo:** preparar e entregar os pratos dos pedidos antes que expirem, somando pontos e gorjetas por rapidez.
  - **Vitória:** atingir a meta de pontos da fase (coop) ou terminar com mais pontos que a cozinha rival (duelo); estrelas por faixa de pontos.
  - **Derrota:** tempo acaba abaixo da meta; pedido expirado gera multa, mas não encerra a partida sozinho.
  - **Controles (celular como controle):** joystick virtual ou arrastar para mover; um botão contextual de pegar/largar e outro de ação (cortar, lavar, entregar); no multitap cada celular é um cozinheiro com cor própria.
  - **Câmera:** vista inclinada de cima (top-down 2.5D) da cozinha inteira, sem rolagem; cozinhas do duelo lado a lado ou cada uma no seu celular.
  - **Core loop:** ler pedido → pegar ingrediente → cortar/cozinhar → montar no prato → entregar → lavar prato sujo → próximo pedido, dividindo tarefas.
  - **Regras-chave:** mãos ocupadas com um item por vez (bandeja é exceção proposta); panela esquecida queima e gera fumaça; dois jogadores nunca pegam o mesmo item (aceite do plano — trava de posse no host).
  - **Receitas (a preservar):** começam com 1–2 ingredientes e sobem para pratos com etapas paralelas (massa + molho + montagem); ícone do prato mostra etapas faltantes.
  - **Desafios de cenário:** bancadas que se movem, esteiras, chão escorregadio, apagões curtos, cozinha dividida que exige arremessar ingredientes.
  - **Progressão:** mapa de restaurantes com fases e estrelas; novos ingredientes/equipamentos por fase; cosméticos de cozinheiro sem efeito mecânico.
  - **HUD/feedback:** fila de pedidos com tempo e cor de urgência, timer da fase, pontos e gorjeta flutuante na entrega; aviso sonoro de pedido novo e de panela prestes a queimar.
  - **Balanceamento:** meta e ritmo de pedidos escalam com o nº de cozinheiros (bot conta como meio jogador); tempo de corte/cozimento legível em barra sobre o item; bots executam uma tarefa por vez com pausa entre elas.
  - **Multiplayer/bots/salas:** coop local multitap 1–4 e sala online com host autoritativo (coop perdoa latência); bot assume tarefa simples (lavar, cortar) e pode ser comandado por ping do jogador; entrar no meio só na próxima fase.
  - **Tutorial/onboarding:** primeira fase com um pedido por vez e setas nas estações; duelo liberado após a segunda fase.
  - **Lacunas a fechar:** verificar no código receitas, tempos e trava de item duplicado; definir cardápio completo e metas por nº de jogadores; fechar comportamento do bot (prioridades) e regra de arremesso; nomes/receitas próprios para não copiar franquia existente.
  - **Elementos adicionados (proposta):** ping rápido ("preciso de tomate!") no celular, prato do dia com bônus, modo sem timer para jogar com crianças, replay dos últimos 10 s ao fim da fase.
  - **Rejogabilidade:** estrelas por fase, duelo de revanche e cardápio do dia variam a mesma cozinha.
  - **Aceite/prova:** dois jogadores disputando o mesmo item nunca duplicam posse; fase completa coop e duelo com bots em celular real.
  - **Revisão — Acréscimo de jogabilidade:** Regras que a develop já tem e a ficha deve manter: fogão sem atenção pega fogo, pratos voltam sujos para lavar, pedidos com tempo e combo.
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Bistrô, Food truck e Navio. O Navio pode ter o balanço do convés como dificuldade extra (proposta).
  - **Revisão — Acréscimo de jogabilidade:** Desafio Solo: um cozinheiro, pedidos mais lentos e meta de estrelas, para quem joga sozinho sem bot.
  - **Revisão — Lacuna nova:** Catálogo diz 3 modos e o registro tem 2: incluir o Desafio Solo no registro (achado do QA automatizado do #470).
  - **Revisão — Lacuna nova:** Aceite do plano: dois jogadores não pegam o mesmo item, o que pede regra de posse no servidor.
- [ ] 244. **Overcooked (Chaotic Kitchen) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: cozinha com vapor, fogo e fumaça. (era a 221)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** cozinha de brinquedo colorida e legível, personagens baixinhos com chapéu e avental da cor do jogador, leitura instantânea de cada estação.
    - **Texturas/materiais:** inox nas bancadas, madeira nas tábuas, cerâmica nos pratos, alimentos com cor saturada e forma distinta por ingrediente.
    - **Iluminação:** luz quente de restaurante, pendentes sobre as bancadas, brilho no vapor e no fogo do fogão.
    - **Efeitos:** vapor, fogo e fumaça (foco do plano) com teto de partículas; respingos ao cortar, bolhas na panela, confete discreto na entrega perfeita.
    - **Animações:** andar com balanço, cortar com ritmo, carregar item acima da cabeça, escorregar e cair sem punição longa, comemoração ao bater a meta.
    - **UI/UX:** pedidos como comandas de papel na borda superior, ícones grandes de ingrediente+etapa, cores de jogador repetidas em personagem, celular e placar.
    - **Performance/acessibilidade:** cenário único sem streaming; modo de alto contraste para ingredientes parecidos; redução de fumaça/flashes nas opções.
    - **Som (direção):** sineta de pedido, chiado de panela e alerta de queima distintos; vozes só em interjeições curtas.
    - **Leitura visual:** ingrediente, etapa e estação reconhecíveis pela forma, mesmo com a tela cheia de vapor.
- [ ] 245. **Overcooked (Chaotic Kitchen) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: cozinha com vapor, fogo e fumaça. (era a 222)
- [ ] 246. **Overcooked (Chaotic Kitchen) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: cozinha com vapor, fogo e fumaça. (era a 223)
- [ ] 247. **Overcooked (Chaotic Kitchen) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: cozinha com vapor, fogo e fumaça. (era a 224)
- [ ] 248. **Overcooked (Chaotic Kitchen) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: dois jogadores não pegam o mesmo item. (era a 225)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 249. **Overcooked (Chaotic Kitchen) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: dois jogadores não pegam o mesmo item. (era a 226)

- [ ] 250. **Fechar lote 4** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke (era a 227)

#### Lote 5 — Mesa, estratégia e ritmo (228 a 283) + fechamento (284) — agora etapas 251 a 314

#### Truco (etapas 228 a 234) — agora etapas 251 a 258
> Preservar (unidade 1): Paulista, Mineiro, Rápido; apostas sem dinheiro real. Foco (unidades 2 a 5): mesa de bar, cartas com textura de papel. Aceite específico (unidades 6 e 7): TV sem mão privada; servidor valida.
- [ ] 251. **Truco — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Paulista, Mineiro, Rápido; apostas sem dinheiro real. (era a 228)
- [ ] 252. **Truco — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mesa de bar, cartas com textura de papel. (era a 229)
- [ ] 253. **Truco — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mesa de bar, cartas com textura de papel. (era a 230)
- [ ] 254. **Truco — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mesa de bar, cartas com textura de papel. (era a 231)
- [ ] 255. **Truco — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mesa de bar, cartas com textura de papel. (era a 232)
- [ ] 256. **Truco — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: TV sem mão privada; servidor valida. (era a 233)
- [ ] 257. **Truco — Conferência visual (checklist)** — conferir em tela, em aparelho real e em captura, cada item do checklist visual do jogo; mecânica, regras e balanceamento não são reabertos aqui; aceite: todos os itens marcados sim (etapa nova, revisão Helena)
  - **Truco — checklist visual**
  - [ ] Cartas da mão e da mesa grandes o bastante para ler naipe e valor sem zoom, em retrato e paisagem.
  - [ ] Manilha destacada visualmente (moldura/brilho) assim que a vira é revelada, sem depender só de cor.
  - [ ] Vira, placar da mão e placar da partida sempre visíveis, sem sobrepor cartas jogadas.
  - [ ] Pedido de truco e respostas (aceitar/correr/aumentar) com banner e botões de cores e textos inconfundíveis.
  - [ ] Valor atual da mão (1/3/6/9/12) exibido em número grande junto ao placar.
  - [ ] Carta jogada por cada jogador identificável pela posição/nome, e vencedor da vaza destacado ao recolher.
  - [ ] Parceiros e adversários distinguíveis por cor/ícone de equipe na mesa.
  - [ ] Animação de distribuir/jogar carta ≤0,6 s por carta, sem esconder a vira.
  - [ ] Estados de espera, sua vez e fim de mão com indicador visual próprio; alvos de toque ≥44×44 px.
  - **Acréscimo da revisão (Helena, 30/12).** O checklist acima bate com a develop (id `truco`). Itens que faltavam:
  - [ ] Paulista com manilha que muda conforme a vira; Mineiro com manilhas fixas sempre destacadas e a mão começando em 2 tentos visível no placar.
  - [ ] Modo Rápido (6 tentos) com o alvo da partida visível junto ao placar.
  - [ ] Mesa de bar e cartas com textura de papel (Foco do plano), nos temas Feltro verde e Mesa noturna da develop.
  - [ ] TV sem mão privada (Aceite do plano): a tela comum nunca mostra a mão de ninguém, nem de relance na distribuição.
  - [ ] Correr da aposta com animação própria e o time que correu marcado.
  - [ ] Apostas só em tentos, sem nenhum símbolo de dinheiro (Preservar: apostas sem dinheiro real).
- [ ] 258. **Truco — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: TV sem mão privada; servidor valida. (era a 234)

#### Dominó (etapas 235 a 241) — agora etapas 259 a 266
> Preservar (unidade 1): toque na peça e na ponta, duplas, corrida até 50. Foco (unidades 2 a 5): peças de osso ou resina, sombras de contato. Aceite específico (unidades 6 e 7): nenhuma peça duplicada.
- [ ] 259. **Dominó — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: toque na peça e na ponta, duplas, corrida até 50. (era a 235)
  - **Ficha: Dominó**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `domino`; Estratégia, 3D, 1 a 8 jogadores. Modos no catálogo: Individual, Duplas, Corrida até 50. Modos no registro dos jogáveis: Individual, Duplas, Corrida até 50. Cenários: Feltro verde, Madeira.
  - **Revisão — Regras que a develop já tem:** Use peças duplo-seis e encaixe um dos lados com uma ponta aberta. A maior bucha inicia; sem bucha, começa a peça de maior soma. Se não houver encaixe, compre do monte; sem monte, passe. Quando a mesa tranca, vence o lado com menos pontos nas mãos. Fechar a mão soma os pontos restantes do lado adversário; a partida vai até 50.
  - **Revisão — Controles na develop (teclado e controle):** ←/→: escolher peça; ↑/↓: trocar a ponta; Espaço/Z: encaixar; X/Shift: comprar, passar ou trocar a ponta.
  - **Revisão — Do plano das 320 (etapas 235 a 241):** Preservar: toque na peça e na ponta, duplas, corrida até 50. Foco: peças de osso ou resina, sombras de contato. Aceite específico: nenhuma peça duplicada.
  - **Revisão — Conferência da ficha:** a ficha acima não cita bucha, que vem do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada com a develop: duplo-seis, maior bucha começa, comprar do monte, mesa trancada vence quem tem menos pontos, partida até 50.
- [ ] 260. **Dominó — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** mesa de dominó clássica de bairro — sem enredo forçado; a graça é a leitura da mão, o blefe de segurar a peça certa e fechar a rodada.
  - **Modos (a preservar):** duplas (2×2) e individual, corrida até 50 pontos; variantes propostas: partida rápida até 20 e treino contra bots.
  - **Objetivo:** baixar todas as peças da mão encaixando nas pontas da mesa, ou travar o jogo tendo a menor soma na mão.
  - **Vitória:** bater (baixar a última peça) soma os pontos das mãos adversárias; vence a partida quem chegar a 50 primeiro (a preservar).
  - **Derrota:** ficar com peças na mão na batida alheia ou na trava com soma maior; na corrida, ver o adversário/dupla atingir 50.
  - **Controles (celular como controle):** toque na peça e na ponta (a preservar) — selecionar peça da mão no celular e tocar a ponta destacada na mesa; arrastar também funciona; botão de passar/comprar quando não há encaixe, conforme a regra escolhida.
  - **Câmera:** mesa vista de cima, cadeia de peças centralizada com zoom automático conforme cresce; mão de cada jogador só aparece no seu celular (privacidade da vaga).
  - **Core loop:** ler pontas → escolher peça (encaixar, segurar ou fechar o jogo) → observar o que os outros passaram → contar peças que faltam → bater ou travar a favor.
  - **Regras-chave:** carroça (peça dupla) atravessada na ponta; regra de compra do monte ou passe direto a fechar (ver lacunas); bônus por bater de carroça/limpo se a variante adotar.
  - **Desafios:** contagem de peças, leitura de passes, coordenação com o parceiro de dupla sem revelar a mão (sinais só por jogada).
  - **Progressão:** sem progressão de poder; ranking de sala, histórico de partidas, cosméticos de mesa/peças e conquistas (bater de carroça, virar de 0×40).
  - **HUD/feedback:** placar até 50, turno destacado, pontas válidas brilhando ao selecionar peça, contagem de peças na mão de cada um (sem mostrar valores).
  - **Balanceamento:** embaralhamento justo e auditável no host, nenhuma peça duplicada (aceite do plano); bots jogam por heurística (maior soma primeiro, guardar carroça) com níveis de erro; duplas equilibradas por bots de mesmo nível.
  - **Multiplayer/bots/salas:** turno online com servidor/host autoritativo e mão privada por vaga (modelo de mesa do plano); multitap local com mãos nos celulares e mesa na tela principal; bot assume vaga de quem desconectar para a partida não travar.
  - **Tutorial/onboarding:** primeira partida guiada destacando encaixes possíveis; glossário rápido de carroça, batida e trava.
  - **Lacunas a fechar:** fechar o conjunto de regras (compra do monte × passe, bônus de batida, contagem na trava, quem sai na rodada seguinte); confirmar no código duplas e corrida até 50; definir tempo limite por turno e penalidade por abandono.
  - **Elementos adicionados (proposta):** emotes rápidos de mesa, replay da última rodada, modo "contagem assistida" opcional para iniciantes, torneio de sala com chave simples.
  - **Rejogabilidade:** corrida até 50, duplas com parceiros diferentes e torneio de sala sustentam retorno sem conteúdo novo.
  - **Aceite/prova:** nenhuma peça duplicada em embaralhamento auditado; mão privada invisível aos outros e reconexão com a mesma mão.
  - **Revisão — Acréscimo de jogabilidade:** A ficha pode citar a regra de início da develop: maior bucha, e sem bucha a peça de maior soma.
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Feltro verde e Madeira.
  - **Revisão — Lacuna nova:** Aceite do plano: nenhuma peça duplicada, conferido no servidor a cada compra.
- [ ] 261. **Dominó — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: peças de osso ou resina, sombras de contato. (era a 236)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** mesa de bar aconchegante e limpa, feltro verde ou madeira conforme o tema, peças grandes e legíveis de longe.
    - **Texturas/materiais:** peças de osso ou resina (foco do plano) com pontos escavados e pintados, veio sutil no material, verso com padrão do tema.
    - **Iluminação:** pendente quente sobre a mesa, sombras de contato das peças (foco do plano) para assentar a cadeia no feltro.
    - **Efeitos:** peça desliza e encaixa com leve quique, brilho nas pontas válidas, confete discreto na batida, poeira de giz no placar.
    - **Animações:** mão do jogador (avatar) empurra a peça, carroça gira ao atravessar, peças da mão reorganizam ao comprar.
    - **UI/UX:** mão no celular em leque tocável com peças grandes, placar permanente, turno e dupla indicados por cor+nome; reconexão devolve a mão exata.
    - **Performance/acessibilidade:** cena leve, roda em qualquer celular; pontos também diferenciados por posição (não só cor); fonte grande e modo de alto contraste.
    - **Som (direção):** batida seca da peça na mesa e murmúrio ambiente baixo; sem trilha competindo com a conversa da sala.
    - **Leitura visual:** pontas jogáveis e turno atual identificáveis de longe, sem depender de cor sozinha.
- [ ] 262. **Dominó — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: peças de osso ou resina, sombras de contato. (era a 237)
- [ ] 263. **Dominó — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: peças de osso ou resina, sombras de contato. (era a 238)
- [ ] 264. **Dominó — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: peças de osso ou resina, sombras de contato. (era a 239)
- [ ] 265. **Dominó — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: nenhuma peça duplicada. (era a 240)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de turnos (etapa 43: servidor valida cada jogada e recusa a fora de vez; informação privada só no aparelho da vaga); bots completam vagas (etapa 46); espectador vê só o que é público (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 266. **Dominó — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: nenhuma peça duplicada. (era a 241)

#### Banco imobiliário (New Business) (etapas 242 a 248) — agora etapas 267 a 274
> Preservar (unidade 1): 40 casas, compra, aluguel, aliança. Foco (unidades 2 a 5): tabuleiro com miniaturas de prédios. Aceite específico (unidades 6 e 7): saldo e compra no servidor.
- [ ] 267. **Banco imobiliário (New Business) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: 40 casas, compra, aluguel, aliança. (era a 242)
  - **Ficha: New Business**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** tycoon/gestão leve para salas de 1–4 empreendedores, bots concorrentes, multitap com decisões no celular e placar público na tela principal.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `tycoon`; Estratégia, 3D, 1 a 8 jogadores. Modos no catálogo: Tabuleiro, Speed Tycoon (180 s), Aliança Coop. Modos no registro dos jogáveis: Tabuleiro, Speed Tycoon (180 s), Aliança Coop. Cenários: Centro da Cidade.
  - **Revisão — Regras que a develop já tem:** Compre terrenos livres, pague aluguel, construa casas e some o valor das propriedades ao saldo. A Copa Speed começa com propriedades e saldo reduzido; vence o maior patrimônio ao fim de 180 s. No modo Aliança, jogadores compartilham o objetivo econômico contra outra equipe.
  - **Revisão — Controles na develop (teclado e controle):** Espaço/Z: rolar dados e encerrar turno; X/Shift: comprar terreno ou construir.
  - **Revisão — Do plano das 320 (etapas 242 a 248):** Preservar: 40 casas, compra, aluguel, aliança. Foco: tabuleiro com miniaturas de prédios. Aceite específico: saldo e compra no servidor.
  - **Revisão — Conferência da ficha:** a ficha acima não cita 40 casas, compra, aluguel, aliança, dados e Speed Tycoon, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge. A develop é **tabuleiro de 40 casas**: rolar dados, comprar terreno, cobrar aluguel e construir casas, com os modos Tabuleiro, Speed Tycoon (180 s) e Aliança Coop. A ficha descreve um simulador de empresa. Vale a develop e o Preservar (40 casas, compra, aluguel, aliança). O simulador fica como proposta.
- [ ] 268. **Banco imobiliário (New Business) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** cada jogador abre uma empresa do zero em uma cidade em crescimento e disputa clientes, reputação e o título de negócio do ano.
  - **Modos:** campanha por trimestres, partida rápida de 12 rodadas, cooperativo de sócios, desafio de cenário (crise, boom, concorrente agressivo).
  - **Modos de entrada:** solo contra bots, sala multiplayer, multitap local com decisões simultâneas no celular e espectador que vê o mercado.
  - **Objetivo:** fazer a empresa crescer com lucro, clientes e reputação, equilibrando preço, qualidade, equipe e marketing.
  - **Vitória:** maior valor de empresa ao fim das rodadas (caixa + clientes + reputação), ou atingir a meta do cenário antes dos rivais.
  - **Derrota:** falência (caixa negativo sem crédito) ou último lugar no ranking final; falido pode virar consultor espectador até o fim.
  - **Controles (celular-controle):** cartões de decisão tocáveis, controles deslizantes de preço/investimento e botão de confirmar rodada.
  - **Controles alternativos:** decisões rápidas pré-definidas (economizar, expandir, promocionar) para quem não quer ajustar cada número.
  - **Câmera:** vista isométrica da cidade/lojas na tela principal, com zoom na empresa de quem lidera; no celular, painel de gestão privado.
  - **Core loop:** analisar mercado → decidir preço/equipe/marketing → rodada resolve vendas e eventos → ler resultado → ajustar estratégia.
  - **Progressão na partida:** novos produtos, filiais, funcionários especialistas, empréstimos, parcerias e crises que mudam a demanda.
  - **Progressão meta:** setores desbloqueáveis (comida, tecnologia, obras, games), fachadas, troféus, ranking de sala e cenários semanais.
  - **HUD:** caixa, clientes, reputação, rodada/trimestre, ranking parcial, tendências de mercado e alertas de custo.
  - **Feedback:** loja enche ou esvazia visualmente, gráfico simples sobe/desce, notícia da cidade comenta o desempenho de cada um.
  - **Balanceamento:** bots com perfis distintos (agressivo, conservador, inovador) e reação limitada; eventos afetam todos com pesos justos.
  - **Balanceamento fino:** retorno decrescente em marketing, custo crescente de equipe e crédito caro para evitar bola de neve de quem lidera.
  - **Lacunas a fechar:** duração ideal da rodada com decisões simultâneas, o que acontece com quem não confirma a tempo e reconexão entre rodadas.
  - **Lacunas a fechar:** clareza das fórmulas para o jogador (por que vendeu mais/menos) e limites de negociação direta entre jogadores.
  - **Elementos adicionados:** eventos de cidade, manchetes, empréstimo, parceria temporária, sabotagem leve e consultor para falidos.
  - **Elementos adicionados:** modo acessível só com decisões rápidas, números sempre com explicação em linguagem simples e pausa entre rodadas.
  - **Revisão — Acréscimo de jogabilidade:** Speed Tycoon: começa com propriedades e saldo reduzido; vence o maior patrimônio em 180 s.
  - **Revisão — Acréscimo de jogabilidade:** Aliança Coop: jogadores dividem o objetivo contra outra equipe.
  - **Revisão — Lacuna nova:** Aceite do plano: saldo e compra decididos no servidor.
- [ ] 269. **Banco imobiliário (New Business) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: tabuleiro com miniaturas de prédios. (era a 243)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** cidadezinha isométrica acolhedora, lojas coloridas que evoluem de barraca a prédio conforme a empresa cresce.
    - **Paleta e leitura:** cores vivas por jogador, verde/vermelho só com ícone junto, fundo urbano neutro para o ranking se destacar.
    - **Texturas:** fachadas simples com toldos, vitrines e placas; ruas e calçadas com padrão limpo, sem poluir a leitura dos números.
    - **Iluminação:** dia claro com ciclo rápido por rodada, vitrines acesas à noite e destaque luminoso na loja líder do trimestre.
    - **Efeitos:** clientes entrando, moedas subindo no lucro, fumaça de crise, confete no prêmio e gráfico animado ao fim da rodada.
    - **Animações:** pedestres, entregas, funcionários trabalhando, placa da loja balançando e prédio crescendo ao expandir.
    - **Animações de ambiente:** trânsito leve, nuvens, árvores e outdoors trocando conforme o marketing de cada jogador.
    - **UI/UX de sala:** escolha de setor, nome e cor da empresa no celular, prontidão e meta da partida explicada em uma tela.
    - **UI/UX em partida:** cartões grandes, consequência estimada antes de confirmar, ranking sempre visível e nenhum número sem rótulo.
    - **Identidade sonora:** caixa registradora, burburinho de loja, jingle curto por empresa e vinheta de notícia nos eventos grandes.
- [ ] 270. **Banco imobiliário (New Business) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: tabuleiro com miniaturas de prédios. (era a 244)
- [ ] 271. **Banco imobiliário (New Business) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: tabuleiro com miniaturas de prédios. (era a 245)
- [ ] 272. **Banco imobiliário (New Business) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: tabuleiro com miniaturas de prédios. (era a 246)
- [ ] 273. **Banco imobiliário (New Business) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: saldo e compra no servidor. (era a 247)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de turnos (etapa 43: servidor valida cada jogada e recusa a fora de vez; informação privada só no aparelho da vaga); bots completam vagas (etapa 46); espectador vê só o que é público (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 274. **Banco imobiliário (New Business) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: saldo e compra no servidor. (era a 248)

#### Naval war (etapas 249 a 255) — agora etapas 275 a 282
> Preservar (unidade 1): Clássico, Salva, Especiais, frota escondida. Foco (unidades 2 a 5): mar por shader, navios modelados, respingos. Aceite específico (unidades 6 e 7): cada um recebe só o próprio tabuleiro.
- [ ] 275. **Naval war — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Clássico, Salva, Especiais, frota escondida. (era a 249)
  - **Ficha: Naval War**
  - **Classificação: Completo (Jogabilidade + Estética)**
  - **Contexto NordGames:** batalha naval para salas de 2–4 comandantes, com bots, multitap local sem revelar a frota alheia e celular como painel privado de cada jogador.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `naval`; Estratégia, 3D, 1 a 8 jogadores. Modos no catálogo: Clássico, Salva, Especiais. Modos no registro dos jogáveis: Clássico (um tiro por vez), Salva (um tiro por navio), Especiais (sonar e cruz). Cenários: Mar aberto, Noite de radar, Ártico.
  - **Revisão — Regras que a develop já tem:** Cada frota tem 5 navios (5, 4, 3, 3 e 2) escondidos numa grade 10 × 10. Na sua vez, mire numa frota rival e atire: água, acerto ou afundou (o navio afundado é anunciado). Clássico: um tiro por vez. Salva: um tiro por navio seu de pé. Especiais: sonar (conta partes de navio num 3 × 3) e bombardeio em cruz, uma vez cada. Perdeu a frota inteira, está fora; vence a última frota. Sozinho: Caçada em até 60 tiros.
  - **Revisão — Controles na develop (teclado e controle):** Setas: mirar (na borda, passa para a próxima frota); Espaço/Z: atirar; X: trocar arma (Especiais) ou frota.
  - **Revisão — Do plano das 320 (etapas 249 a 255):** Preservar: Clássico, Salva, Especiais, frota escondida. Foco: mar por shader, navios modelados, respingos. Aceite específico: cada um recebe só o próprio tabuleiro.
  - **Revisão — Conferência da ficha:** a ficha acima não cita Especiais, frota escondida e 10 × 10, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada no tabuleiro. A develop tem **Clássico, Salva e Especiais** (sonar 3×3 e bombardeio em cruz, um de cada), 5 navios numa grade 10×10 e até 8 frotas. A ficha tem outros modos (tempo real, equipes) que ficam como propostas.
- [ ] 276. **Naval war — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** frotas rivais disputam um arquipélago; cada comandante posiciona navios em segredo e caça a frota inimiga por tiros e reconhecimento.
  - **Modos:** clássico por turnos em grade, tempo real com recarga, equipes 2x2, campanha de missões e partida rápida em mapa menor.
  - **Modos de entrada:** sala privada/pública, multitap com telas privadas no celular, solo contra bots de níveis variados e espectador com visão atrasada.
  - **Objetivo:** afundar toda a frota inimiga antes da sua, usando tiros, sonar, aviões de reconhecimento e minas.
  - **Vitória:** afundar o último navio inimigo; bônus por precisão, navios sobreviventes e tempo de partida.
  - **Derrota:** frota própria afundada ou rendição votada; no modo rápido, quem tiver menos tonelagem ao fim do tempo perde.
  - **Controles (celular-controle):** tocar na grade para mirar, arrastar navios no posicionamento, girar com toque duplo e botões de habilidade especial.
  - **Controles alternativos:** confirmar tiro com botão separado para evitar toque acidental e modo de marcação manual de suspeitas no mapa.
  - **Câmera:** vista superior do tabuleiro oceânico na tela principal (sem revelar frotas) e grade privada completa no celular de cada um.
  - **Core loop:** posicionar frota → reconhecer/estimar → atirar → ler resultado (água, acerto, afundou) → ajustar estratégia → repetir.
  - **Progressão na partida:** habilidades recarregam (sonar, salva dupla, reparo), tempestades mudam visibilidade e ilhas viram cobertura.
  - **Progressão meta:** frotas e skins de navio, mapas do arquipélago, patentes, recordes de precisão e missões semanais.
  - **HUD:** grade própria e inimiga, navios restantes por tamanho, turno/tempo, recargas, histórico de tiros e placar da sala.
  - **Feedback:** splash na água, explosão e fumaça no acerto, sirene ao afundar, vibração curta no celular de quem foi atingido.
  - **Balanceamento:** grade e frota iguais para todos; bots com memória limitada dos tiros e erros plausíveis por nível de dificuldade.
  - **Balanceamento fino:** habilidades fortes com recarga longa e custo de turno, para não substituir a leitura do tabuleiro.
  - **Lacunas a fechar:** anti-trapaça no multitap (ninguém ver a grade alheia), tratamento de desconexão no meio do turno e tempo-limite por jogada.
  - **Lacunas a fechar:** definir regras de posicionamento (encostar navios, bordas), empate no modo rápido e visão do espectador sem vazar informação.
  - **Elementos adicionados:** sonar, reconhecimento aéreo, minas, reparo limitado, marcação de suspeitas e replay da batalha ao final.
  - **Elementos adicionados:** modo acessível com grade maior e símbolos, daltonismo por forma de marcador e confirmação de tiro opcional.
  - **Revisão — Acréscimo de jogabilidade:** Sozinho, a develop tem a **Caçada**: afundar a frota em até 60 tiros.
  - **Revisão — Acréscimo de jogabilidade:** Cenários da develop: Mar aberto, Noite de radar e Ártico.
  - **Revisão — Lacuna nova:** Aceite do plano: cada um recebe só o próprio tabuleiro.
  - **Revisão — Lacuna nova:** O checklist visual que está na seção Bombardeio descreve este jogo; ver a nota lá.
- [ ] 277. **Naval war — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: mar por shader, navios modelados, respingos. (era a 250)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** mesa de comando naval estilizada, navios low-poly sobre oceano de tabuleiro, mapas náuticos como moldura.
    - **Paleta e leitura:** azul-petróleo do mar, grade clara discreta, acertos em vermelho/laranja e água em branco-azulado, sempre com símbolo.
    - **Texturas:** papel de carta náutica, metal pintado dos navios, espuma nas bordas das ilhas e grade com leve relevo.
    - **Iluminação:** luz de sala de comando sobre a mesa, brilho do sol no oceano e escurecimento dramático durante tempestades.
    - **Efeitos:** splash, fumaça, fogo em navio atingido, ondas do sonar, rastro de avião e naufrágio afundando devagar.
    - **Animações:** navios balançando, torres girando antes do tiro, bandeiras por jogador e marcador de acerto caindo com impacto.
    - **Animações de ambiente:** gaivotas, nuvens passando com sombra no mar, farol girando e maré subindo nas bordas do mapa.
    - **UI/UX de sala:** escolha de frota e mapa no celular, prontidão, código da sala e aviso claro de tela privada no multitap.
    - **UI/UX em partida:** grade tocável com células grandes, histórico legível, turno sempre evidente e nenhum dado secreto na tela principal.
    - **Identidade sonora:** sonar, rádio com estática, apito de navio, explosão abafada e silêncio tenso antes do tiro decisivo.
- [ ] 278. **Naval war — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: mar por shader, navios modelados, respingos. (era a 251)
- [ ] 279. **Naval war — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: mar por shader, navios modelados, respingos. (era a 252)
- [ ] 280. **Naval war — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: mar por shader, navios modelados, respingos. (era a 253)
- [ ] 281. **Naval war — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada um recebe só o próprio tabuleiro. (era a 254)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de turnos (etapa 43: servidor valida cada jogada e recusa a fora de vez; informação privada só no aparelho da vaga); bots completam vagas (etapa 46); espectador vê só o que é público (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 282. **Naval war — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: cada um recebe só o próprio tabuleiro. (era a 255)
  - **Revisão — Checklist visual:** vale também o checklist original que estava no Bombardeio, porque ele descreve batalha naval (veja a conferência visual do Bombardeio).

#### Worms (Artilharia por turnos) (etapas 256 a 262) — agora etapas 283 a 290
> Preservar (unidade 1): duelo, vento, turnos, terreno. Foco (unidades 2 a 5): terreno destrutível em camadas, vento visível. Aceite específico (unidades 6 e 7): terreno e vento iguais em todos os espelhos.
- [ ] 283. **Worms (Artilharia por turnos) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: duelo, vento, turnos, terreno. (era a 256)
  - **Ficha: Worms**
  - **Classificação:** Completo — artilharia por turnos com terreno destrutível e armas absurdas.
  - **Jogadores e sessão:** 2–4 equipes (online, local multitap revezando no mesmo aparelho ou IA); partida de 8–20 minutos, turno de até 45 s.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `torres`; Estratégia, 3D, 1 a 8 jogadores. Modos no catálogo: Duelo, Desafio. Modos no registro dos jogáveis: Batalha de torres. Cenários: Campo, Deserto, Neve.
  - **Revisão — Regras que a develop já tem:** Cada um tem uma torre de blocos (madeira, pedra e aço) com o rei no topo. Na sua vez: ajuste ângulo e força e atire; o vento muda a cada vez. A explosão enfraquece os blocos; bloco sem apoio cai e a torre desaba. Rei atingido (ou esmagado por bloco) está fora; o último rei de pé vence. Bomba pesada: raio maior, uma por partida. Sozinho: 5 alvos em 12 tiros.
  - **Revisão — Controles na develop (teclado e controle):** ←/→: ângulo; ↑/↓: força; Espaço/Z: atirar; X: bomba pesada.
  - **Revisão — Do plano das 320 (etapas 256 a 262):** Preservar: duelo, vento, turnos, terreno. Foco: terreno destrutível em camadas, vento visível. Aceite específico: terreno e vento iguais em todos os espelhos.
  - **Revisão — Conferência da ficha:** a ficha acima não cita duelo, torre e rei, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Diverge no tema. A develop é **torre de blocos com um rei no topo**: ângulo e força, vento que muda a cada vez, bloco sem apoio que cai e bomba pesada. A ficha descreve equipes de minhocas. O Preservar (duelo, vento, turnos, terreno) vale para os dois; recomendação é seguir a develop (torres e rei), com "Worms" só como nome de trabalho.
- [ ] 284. **Worms (Artilharia por turnos) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** esquadrões de minhocas rivais numa ilha flutuante; humor é parte da regra — armas sérias e ridículas convivem.
  - **Modos:** (1) Versus 2–4 equipes; (2) Solo contra IA em arenas progressivas; (3) Desafios de mira/destruição com armas limitadas; (4) Local multitap com revezamento e tela de "vez de quem" para não jogar pelo outro.
  - **Objetivo:** eliminar todas as minhocas das equipes rivais usando tiro, explosão, queda e água.
  - **Vitória:** última equipe com minhoca viva; empate se as últimas morrerem na mesma resolução ou o tempo total acabar com HP igual.
  - **Derrota:** perder todas as minhocas; minhoca na água morre na hora, independente do HP.
  - **Controles (teclado/gamepad):** mover, pular, mirar ângulo, segurar para força do tiro, trocar arma, usar corda/jetpack quando equipado.
  - **Controles (touch/multitap):** botões de mover/pular, arrastar para mirar com medidor de força, menu de armas em grade grande; um jogador por turno, demais toques ignorados fora de emote.
  - **Câmera:** lateral 2D com zoom e arrasto para inspecionar o mapa no próprio turno; foco automático no projétil e na minhoca atingida.
  - **Core loop:** escolher minhoca/posição → escolher arma → calcular ângulo, força e vento → disparar → terreno e HP mudam → próximo turno com mapa novo.
  - **Progressão:** arenas, chapéus e vozes cosméticas, armas desbloqueadas em desafios mas igualadas no versus ranqueado; ranking por vitória.
  - **HUD:** HP e nome sobre cada minhoca, timer do turno, vento, força do tiro, inventário de armas com munição.
  - **Balanceamento:** dano de queda e explosão previsíveis, vento anunciado antes do tiro, armas fortes com munição rara e atraso de disponibilidade; morte súbita após tempo limite (água sobe/HP cai).
  - **Anti-trapaça/justiça:** física e destruição determinísticas/sincronizadas; turno expirado sem tiro passa a vez, sem punição extra.
  - **Lacunas:** arsenal de lançamento (sugerido: 12 armas); tamanho de equipe padrão (3 ou 4 minhocas); se há caixas de item caindo entre turnos.
  - **Ritmo:** turno cronometrado, resolução completa da explosão antes do próximo e morte súbita após o tempo total.
  - **IA:** mira com erro por dificuldade e vento, escolhe arma pelo alcance e evita suicídio óbvio nas dificuldades altas.
  - **Social:** vozes, emotes e replay do tiro mais destrutivo ao fim da partida.
  - **Persistência:** vitórias, dano causado e chapéus/vozes salvos; arsenal igualado no versus ranqueado.
  - **Testes-chave:** cratera e queda idênticas em todos os clientes; revezamento local sem turno do jogador errado.
  - **Revisão — Acréscimo de jogabilidade:** Sozinho: 5 alvos em 12 tiros (develop).
  - **Revisão — Lacuna nova:** O catálogo tem Duelo e Desafio, mas o registro tem só "Batalha de torres": alinhar os dois (achado do #470).
  - **Revisão — Lacuna nova:** Aceite do plano: terreno e vento iguais em todos os espelhos.
- [ ] 285. **Worms (Artilharia por turnos) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: terreno destrutível em camadas, vento visível. (era a 257)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** ilha colorida de contorno grosso, céu e água bem separados do terreno jogável; cada equipe com cor e acessório próprios.
    - **Minhocas:** corpo segmentado expressivo, animações de andar, mirar, pânico com HP baixo e comemoração; nome/HP sempre legíveis.
    - **Terreno:** destruição com cratera limpa e borda chamuscada, camadas de terra/pedra visíveis, água animada como perigo óbvio.
    - **Efeitos:** explosões em nuvem com partículas, fumaça curta, projétil com rastro e câmera que segue sem enjoar (opção de reduzir movimento).
    - **Interface:** grade de armas com ícone, nome e munição; medidor de força junto à minhoca; vento com seta e número.
    - **Áudio:** vozes curtas e engraçadas por equipe, explosões variadas, música leve que silencia na mira.
    - **Acessibilidade:** equipes por cor + chapéu/ícone, opção sem tremor de câmera, textos AA e alvos de toque grandes no menu de armas.
    - **Tipografia/iconografia:** nomes e HP em fonte pesada com contorno; ícone e munição em cada arma da grade.
    - **Responsivo:** zoom por pinça e botões grandes; grade de armas não cobre a minhoca da vez.
    - **Variações:** ilhas de temas variados mantendo água, terreno destrutível e fundo bem separados.
    - **Estados:** lobby, escolha de equipe, turno, mira, resolução, morte súbita, resultado e revanche.
- [ ] 286. **Worms (Artilharia por turnos) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: terreno destrutível em camadas, vento visível. (era a 258)
- [ ] 287. **Worms (Artilharia por turnos) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: terreno destrutível em camadas, vento visível. (era a 259)
- [ ] 288. **Worms (Artilharia por turnos) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: terreno destrutível em camadas, vento visível. (era a 260)
- [ ] 289. **Worms (Artilharia por turnos) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: terreno e vento iguais em todos os espelhos. (era a 261)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de turnos (etapa 43: servidor valida cada jogada e recusa a fora de vez; informação privada só no aparelho da vaga); bots completam vagas (etapa 46); espectador vê só o que é público (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 290. **Worms (Artilharia por turnos) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: terreno e vento iguais em todos os espelhos. (era a 262)

#### Tetris (Puzzle de encaixe) (etapas 263 a 269) — agora etapas 291 a 298
> Preservar (unidade 1): Sprint, Maratona, Versus. Foco (unidades 2 a 5): blocos de vidro, fundo animado sem atrapalhar a leitura. Aceite específico (unidades 6 e 7): mesma semente no competitivo.
- [ ] 291. **Tetris (Puzzle de encaixe) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Sprint, Maratona, Versus. (era a 263)
  - **Ficha: Tetris**
  - **Classificação:** Completo — puzzle de blocos em queda (tetrominós), solo de sobrevivência e versus de ataque por linhas.
  - **Jogadores e sessão:** 1 jogador solo; 2–4 no versus (online, local multitap em tabuleiros lado a lado ou IA); partida de 2–6 minutos.
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `encaixe`; Puzzle, 3D, 1 a 8 jogadores. Modos no catálogo: Versus, Maratona, Sprint. Modos no registro dos jogáveis: Versus, Sprint (40 linhas), Maratona. Cenários: Noite neon, Arcade, Oceano.
  - **Revisão — Regras que a develop já tem:** Complete linhas para limpar; as 7 peças vêm em sacos de 7, iguais para todos. Versus: 2 linhas mandam 1 de lixo, 3 mandam 2, 4 mandam 4 (mais combo e seguida); limpar linha cancela o lixo que vinha. Sprint: 40 linhas, quem chegar primeiro. Maratona (sozinho): chegue a 50 linhas. Topo cheio: fim de jogo.
  - **Revisão — Controles na develop (teclado e controle):** ←/→: mover · ↓: descer · ↑: cair de vez; Espaço/Z: girar; X/Shift: guardar peça; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 263 a 269):** Preservar: Sprint, Maratona, Versus. Foco: blocos de vidro, fundo animado sem atrapalhar a leitura. Aceite específico: mesma semente no competitivo.
  - **Revisão — Conferência da ficha:** a ficha acima cita os itens do Preservar e da develop que conferi.
  - **Revisão — Divergência e qual vale:** Alinhada. A develop sorteia as peças em **sacos de 7, iguais para todos**, e tem a tabela de lixo do Versus (2 linhas mandam 1, 3 mandam 2, 4 mandam 4).
- [ ] 292. **Tetris (Puzzle de encaixe) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade completa**
  - **Enredo:** sem história; moldura abstrata de construção/organização, com temas visuais trocáveis e rivalidade no versus.
  - **Modos:** (1) Maratona solo por pontos/níveis; (2) Sprint 40 linhas contra o relógio; (3) Versus 1×1 e até 4 jogadores com envio de lixo; (4) Treino sem game over, com desfazer limitado.
  - **Objetivo:** encaixar peças para completar linhas horizontais, que somem e liberam espaço; no versus, sobreviver e entupir o rival.
  - **Vitória:** no solo, maior pontuação/tempo conforme o modo; no versus, ser o último tabuleiro vivo ou maior placar ao fim do tempo.
  - **Derrota:** pilha alcança o topo e nova peça não entra (top out); no versus, eliminação imediata do tabuleiro.
  - **Controles (teclado/gamepad):** mover, girar nos dois sentidos, queda suave, queda instantânea (hard drop), segurar peça (hold).
  - **Controles (touch/multitap):** arrastar para mover, tocar para girar, deslizar para baixo para hard drop, botões de hold/giro; no multitap, um tabuleiro e uma zona de gestos por jogador, sem gestos cruzando tabuleiros.
  - **Câmera:** frontal fixa, tabuleiro(s) inteiros visíveis; no versus de 4, tabuleiro próprio maior e rivais menores ao lado.
  - **Core loop:** ler peça atual e próximas → posicionar/girar → travar → limpar linhas/combos → preparar T-spin ou poço → repetir mais rápido.
  - **Progressão:** velocidade sobe por nível no solo; temas, fundos e sons desbloqueáveis; ranking por modo e recorde pessoal sempre visível.
  - **HUD:** pontuação, linhas, nível/tempo, fila de próximas peças (3–5), peça segurada, medidor de lixo a receber no versus.
  - **Balanceamento:** gerador de peças justo (saco de 7), giro com wall-kick padrão, trava com atraso curto e limite de resets; lixo enviado proporcional a linhas/combos, com buraco aleatório mas justo.
  - **Anti-trapaça/justiça:** mesma sequência de peças para todos no versus ranqueado; servidor valida top out e envio de lixo.
  - **Lacunas:** decidir regras exatas de pontuação/T-spin adotadas; se versus de 4 mira lixo no líder ou aleatório; limites de velocidade máxima no touch.
  - **Ritmo:** solo acelera por nível; versus tem picos de lixo após combos e respiro curto após limpar a própria pilha.
  - **IA:** oponente versus com velocidade e erro configuráveis, sem peças diferentes das do jogador.
  - **Social:** espectador vê tabuleiros ao vivo; emotes fora do tabuleiro, nunca sobre a pilha.
  - **Persistência:** recordes por modo, melhor sprint e histórico de versus salvos no perfil.
  - **Testes-chave:** gestos touch sem hard drop acidental; mesma sequência de peças e lixo justo no versus de 4.
  - **Revisão — Acréscimo de jogabilidade:** Maratona sozinho até 50 linhas e Sprint de 40 linhas, como na develop.
  - **Revisão — Acréscimo de jogabilidade:** Temas da develop: Noite neon, Arcade e Oceano.
  - **Revisão — Lacuna nova:** Aceite do plano: mesma semente no competitivo.
- [ ] 293. **Tetris (Puzzle de encaixe) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura. (era a 264)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção visual:** blocos com cor fixa por tipo de peça, brilho superior e borda escura; fundo escuro e calmo para a pilha ser o foco.
    - **Peças:** fantasma (ghost) translúcida no ponto de pouso, animação de trava e de limpeza de linha rápida sem atrasar a próxima peça.
    - **Versus:** lixo em cinza com buraco visível, alerta de ataque recebido, retrato/estado dos rivais sem poluir o tabuleiro próprio.
    - **Interface:** números grandes, menus por modo, tela de resultado com linhas, combos, T-spins e tempo.
    - **Áudio:** sons curtos e distintos para mover, girar, travar, limpar e Tetris (4 linhas); música loop que acelera por nível, com mudo fácil.
    - **Acessibilidade:** paleta alternativa para daltonismo mantendo forma distinta por peça, opção sem ghost/com ghost forte, reduzir flashes de limpeza.
    - **Tipografia/iconografia:** números tabulares grandes; ícones de hold, próximas e lixo sempre no mesmo lugar.
    - **Responsivo:** tabuleiro próprio prioritário; rivais encolhem sem esconder topo da pilha alheia.
    - **Variações:** temas de fundo e bloco que nunca mudam a cor funcional de cada peça no modo ranqueado.
    - **Estados:** menu de modos, contagem, partida, pausa, resultado e revanche com telas próprias.
    - **Leitura rápida:** topo da pilha em zona de perigo muda o fundo do tabuleiro, sem piscar a pilha inteira.
- [ ] 294. **Tetris (Puzzle de encaixe) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura. (era a 265)
- [ ] 295. **Tetris (Puzzle de encaixe) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura. (era a 266)
- [ ] 296. **Tetris (Puzzle de encaixe) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: blocos de vidro, fundo animado sem atrapalhar a leitura. (era a 267)
- [ ] 297. **Tetris (Puzzle de encaixe) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: mesma semente no competitivo. (era a 268)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 298. **Tetris (Puzzle de encaixe) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: mesma semente no competitivo. (era a 269)

#### Arkanoid (Quebra-blocos) (etapas 270 a 276) — agora etapas 299 a 306
> Preservar (unidade 1): Trajetória, Duelo, Muralha, Copa. Foco (unidades 2 a 5): esferas metálicas, blocos que estilhaçam. Aceite específico (unidades 6 e 7): cada telefone com seu campo, sem split obrigatório.
- [ ] 299. **Arkanoid (Quebra-blocos) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Trajetória, Duelo, Muralha, Copa. (era a 270)
  - **Ficha: Arkanoid**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `arkanoid`; Puzzle, 3D, 1 a 8 jogadores. Modos no catálogo: Duelo, Muralha Coop, Copa (120 s). Modos no registro dos jogáveis: Duelo, Muralha Coop, Copa (120 segundos). Cenários: Neon.
  - **Revisão — Regras que a develop já tem:** Cada participante rebate uma esfera para destruir a sua formação de blocos. O ângulo do rebote muda conforme o ponto em que a esfera atinge a barra. Blocos reforçados exigem impactos repetidos; blocos metálicos são obstáculos de ricochete. Cada jogador começa com três esferas; ficar sem vidas elimina a vaga. A Copa dura 120 segundos; vence a maior pontuação, com vidas como desempate.
  - **Revisão — Controles na develop (teclado e controle):** ←/→ ou A/D: mover a barra; Espaço/Z: lançar a esfera.
  - **Revisão — Do plano das 320 (etapas 270 a 276):** Preservar: Trajetória, Duelo, Muralha, Copa. Foco: esferas metálicas, blocos que estilhaçam. Aceite específico: cada telefone com seu campo, sem split obrigatório.
  - **Revisão — Conferência da ficha:** a ficha acima não cita três esferas e metálico, que vêm do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada. Uma diferença: o Preservar cita **Trajetória**, mas a develop tem só Duelo, Muralha Coop e Copa (120 s). Recomendação: tratar Trajetória como a física de ângulo do rebote que a develop já tem (o ângulo muda conforme o ponto da barra), não como modo novo, até a unidade 1 confirmar.
- [ ] 300. **Arkanoid (Quebra-blocos) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** nave-raquete defende a última muralha de uma estação orbital; cada fase é um arranjo de blocos a demolir antes que a esfera se perca no vazio.
  - **Modos (a preservar):** Trajetória (campanha de fases), Duelo (versus), Muralha (defesa cooperativa) e Copa (placar em tempo fixo).
  - **Objetivo:** quebrar todos os blocos destrutíveis da fase rebatendo a esfera sem deixá-la cair.
  - **Vitória:** fase limpa (Trajetória/Muralha); no Duelo, derrubar as vidas do rival ou limpar seu campo primeiro; na Copa, maior placar no tempo.
  - **Derrota:** perder todas as esferas/vidas; na Muralha, se os blocos invasores alcançarem a linha de defesa.
  - **Controles (celular como controle):** arrastar horizontal move a raquete com inércia mínima e resposta imediata; toque segura e solta para lançar a esfera; botão de habilidade quando houver power-up ativo.
  - **Câmera:** campo vertical fixo, sem rolagem; cada telefone com seu próprio campo no versus (aceite do plano: sem split-screen obrigatório), tela principal espelha o estado da sala.
  - **Core loop:** lançar → mirar o ângulo no ponto de contato da raquete → quebrar blocos em cadeia → pegar o power-up que cai sem perder a esfera → acelerar o ritmo.
  - **Regras-chave:** ângulo de saída depende de onde a esfera toca a raquete (centro = reto, ponta = ângulo fechado); velocidade da esfera sobe aos poucos e reseta ao perder vida.
  - **Blocos/desafios:** comuns, reforçados (2–3 impactos com rachadura visível), indestrutíveis, explosivos em cadeia, móveis e que atiram de volta nas fases avançadas.
  - **Power-ups:** raquete larga, esfera tripla, laser, ímã (segura a esfera), vida extra, esfera lenta; negativos raros e sinalizados (raquete curta) só em modos competitivos.
  - **Progressão:** fases com desenhos temáticos e estrelas; desbloqueio de raquetes/esferas cosméticas; dificuldade por velocidade e arranjo, não por HP infinito.
  - **HUD/feedback:** vidas, placar, multiplicador de cadeia, barra de progresso da fase; som e vibração curta no celular a cada impacto, pitch sobe na cadeia.
  - **Balanceamento:** esfera nunca fica em ângulo quase horizontal por mais de X segundos (correção suave); no Duelo, quem está perdendo recebe power-ups um pouco melhores (rubber-banding discreto); bots erram ângulo proporcional ao nível.
  - **Multiplayer/bots/salas:** Duelo e Copa em sala online com estado autoritativo do host e previsão local da própria raquete; Muralha coop multitap com raquetes na mesma base; bots preenchem vagas em todos os modos.
  - **Tutorial/onboarding:** primeira fase só com blocos comuns e seta de trajetória no lançamento; power-ups apresentados um a um.
  - **Lacunas a fechar:** confirmar no código os quatro modos e se cada celular já roda campo próprio sincronizado; definir nº de fases da Trajetória e editor/gerador de arranjos; fechar regra de empate no Duelo e de desconexão no meio da Copa.
  - **Elementos adicionados (proposta):** prévia fantasma da trajetória só no lançamento, chefe-bloco que se move e protege o núcleo, desafio diário de fase única com placar, modo relaxado sem perder vidas.
  - **Rejogabilidade:** fases curtas para revanche, Copa de placar e desafio diário mantêm retorno sem grind.
  - **Aceite/prova:** Duelo com campo próprio em cada celular sincronizado, física igual em 60/120 Hz, partida completa com bots.
  - **Revisão — Acréscimo de jogabilidade:** Blocos da develop: comum, reforçado (vários impactos) e metálico (só ricocheteia). A ficha pode usar esses três como base dos arranjos.
  - **Revisão — Acréscimo de jogabilidade:** Vidas: 3 esferas por vaga, como na develop; zerar elimina a vaga, e a Copa desempata por vidas.
  - **Revisão — Lacuna nova:** Confirmar na unidade 1 se Trajetória é modo ou só a física do rebote.
- [ ] 301. **Arkanoid (Quebra-blocos) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: esferas metálicas, blocos que estilhaçam. (era a 271)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** neon orbital limpo, fundo espacial profundo com nebulosa suave, blocos como painéis de estação com cor por função.
    - **Texturas/materiais:** esferas metálicas com reflexo (foco do plano), raquete com trilho luminoso, blocos com vidro/metal escovado conforme o tipo.
    - **Iluminação:** brilho emissivo dos blocos, luz pontual seguindo a esfera, reflexo no "chão" da base.
    - **Efeitos:** blocos que estilhaçam em fragmentos (foco do plano) sem esconder a esfera, rastro da esfera, onda de choque nos explosivos, partículas ao pegar power-up.
    - **Animações:** raquete inclina ao acelerar, blocos pulsam ao serem atingidos, esfera deforma levemente no impacto.
    - **UI/UX:** placar e vidas grandes e legíveis de longe (tela da sala), ícones de power-up com cor+forma (não só cor), pausa e reconexão sem perder a esfera.
    - **Performance/acessibilidade:** física determinística e barata; opção de esfera maior e velocidade reduzida; contraste alto entre esfera, blocos e fundo.
    - **Som (direção):** impactos com pitch por cadeia e timbre distinto por tipo de bloco; música eletrônica original discreta.
    - **Leitura visual:** esfera é o elemento mais brilhante da tela em qualquer tema de fase.
- [ ] 302. **Arkanoid (Quebra-blocos) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: esferas metálicas, blocos que estilhaçam. (era a 272)
- [ ] 303. **Arkanoid (Quebra-blocos) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: esferas metálicas, blocos que estilhaçam. (era a 273)
- [ ] 304. **Arkanoid (Quebra-blocos) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: esferas metálicas, blocos que estilhaçam. (era a 274)
- [ ] 305. **Arkanoid (Quebra-blocos) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: cada telefone com seu campo, sem split obrigatório. (era a 275)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 306. **Arkanoid (Quebra-blocos) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: cada telefone com seu campo, sem split obrigatório. (era a 276)

#### Guitar hero (Fire Pick) (etapas 277 a 283) — agora etapas 307 a 314
> Preservar (unidade 1): Solo, Duelo, Banda; composições próprias. Foco (unidades 2 a 5): palco com luzes no ritmo, opção de menos flash. Aceite específico (unidades 6 e 7): latência de áudio calibrada por aparelho.
- [ ] 307. **Guitar hero (Fire Pick) — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Solo, Duelo, Banda; composições próprias. (era a 277)
  - **Ficha: Fire Pick**
  - **Classificação: Completo**
  - **Revisão — Na develop (catálogo e registro, conferidos em 30/12):** id `ritmo`; Ritmo, 3D, 1 a 8 jogadores. Modos no catálogo: Solo, Duelo, Banda. Modos no registro dos jogáveis: Duelo (obstáculos no líder), Banda (todos juntos). Cenários: Médio (128 BPM), Lento (100 BPM), Rápido (156 BPM).
  - **Revisão — Regras que a develop já tem:** Acerte as notas no tempo. Combos multiplicam. BPM ajustável. Duelo envia obstáculos.
  - **Revisão — Controles na develop (teclado e controle):** ←/↓/↑/→: as 4 trilhas; X/Shift: Show (pontos em dobro); Espaço/Z: obstáculo no Duelo; Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 277 a 283):** Preservar: Solo, Duelo, Banda; composições próprias. Foco: palco com luzes no ritmo, opção de menos flash. Aceite específico: latência de áudio calibrada por aparelho.
  - **Revisão — Conferência da ficha:** a ficha acima não cita BPM, que vem do Preservar ou da develop.
  - **Revisão — Divergência e qual vale:** Alinhada. O catálogo tem **Solo**, mas o registro dos jogáveis só tem Duelo e Banda. Vale o catálogo e o Preservar: Solo entra no registro.
- [ ] 308. **Guitar hero (Fire Pick) — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Jogabilidade**
  - **Enredo/premissa:** banda de garagem sobe ao palco e precisa incendiar a plateia tocando no ritmo; a palheta em chamas é o símbolo de sequência perfeita.
  - **Modos (a preservar):** Solo, Duelo (mesma música, placar comparado) e Banda (cooperativo, cada um numa pista/instrumento); composições próprias (a preservar — nada de músicas licenciadas).
  - **Objetivo:** acertar as notas no tempo quando cruzam a linha de acerto, mantendo combo e medidor da plateia no alto.
  - **Vitória:** terminar a música com o medidor acima do mínimo; no Duelo, maior placar; na Banda, meta coletiva de pontos/estrelas.
  - **Derrota:** medidor da plateia zera e a música para (Solo/Banda); no Duelo não há parada, só placar final.
  - **Controles (celular como controle):** tocar nas raias na tela do celular como botões da guitarra; nota longa = segurar; acorde = dois toques simultâneos; palhetada opcional por deslizar, desligável.
  - **Câmera:** pista de notas inclinada em perspectiva vindo do palco, personagem/banda ao fundo; cada celular mostra sua pista, tela principal mostra o palco e placares.
  - **Core loop:** ler a nota descendo → tocar no tempo → manter combo → ativar especial na hora certa → sobreviver ao trecho difícil e fechar com estrela.
  - **Regras-chave:** janelas de acerto (perfeito/bom/erro) iguais para todos após calibração; multiplicador sobe com combo e cai ao errar; especial dobra pontos por tempo curto e se enche com trechos marcados.
  - **Desafios:** trechos rápidos, notas longas com troca de raia, acordes, mudança de andamento; dificuldades Fácil/Normal/Difícil com nº de raias e densidade próprios.
  - **Progressão:** setlist de composições próprias desbloqueada por estrelas; instrumentos e palhetas cosméticas; recorde por música e dificuldade.
  - **HUD/feedback:** placar, combo e multiplicador grandes, medidor da plateia, julgamento de cada nota (perfeito/bom/erro) sem poluir a pista; vibração curta no erro, opcional.
  - **Balanceamento:** cada um joga no seu relógio com placar sincronizado (modelo ritmo do plano — nota não espera rede); latência de áudio calibrada por aparelho (aceite do plano) com tela de calibração simples; bots com taxa de acerto por nível e erros em trechos densos.
  - **Multiplayer/bots/salas:** Duelo e Banda em sala online com início sincronizado e placar ao vivo; multitap local com pista em cada celular e palco na tela principal; bot completa a Banda e pode duelar no Solo.
  - **Tutorial/onboarding:** primeira música curta e lenta ensinando toque, nota longa e especial; calibração de latência oferecida antes da primeira partida.
  - **Lacunas a fechar:** confirmar no código Solo, Duelo, Banda e o catálogo de composições próprias; fechar nº de raias por dificuldade, janelas de acerto e regra do especial; validar calibração de latência em aparelhos reais e direitos das composições.
  - **Elementos adicionados (proposta):** modo treino com trecho em loop e velocidade reduzida, desafio diário de uma música, plateia que reage ao combo, editor simples de padrão de notas para músicas próprias da sala.
  - **Rejogabilidade:** estrelas por música/dificuldade, Duelo de revanche e desafio diário sustentam o setlist próprio.
  - **Aceite/prova:** latência de áudio calibrada e estável por aparelho; Banda completa com bots e placar sincronizado online.
  - **Revisão — Acréscimo de jogabilidade:** Controles da develop: 4 trilhas nas setas, **Show** (pontos em dobro) e obstáculo no Duelo. A ficha pode mapear o Show como o momento de "palheta em chamas".
  - **Revisão — Acréscimo de jogabilidade:** BPM como cenário na develop: Lento 100, Médio 128 e Rápido 156.
  - **Revisão — Lacuna nova:** Catálogo diz 3 modos e o registro tem 2: incluir o Solo (achado do #470).
  - **Revisão — Lacuna nova:** Aceite do plano: latência de áudio calibrada por aparelho.
- [ ] 309. **Guitar hero (Fire Pick) — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: palco com luzes no ritmo, opção de menos flash. (era a 278)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética**
    - **Direção de arte:** palco de show estilizado, banda caricaturada, paleta quente de fogo contra fundo escuro; cada instrumento com cor própria.
    - **Texturas/materiais:** madeira e metal dos instrumentos, tecido das roupas, palco com tábuas e cabos, cartazes fictícios da banda.
    - **Iluminação:** luzes de palco no ritmo da música (foco do plano), feixes coloridos por trecho, foco no solista do momento; opção de menos flash (a preservar).
    - **Efeitos:** chama na palheta e nas notas em combo alto, faíscas no acerto perfeito, fumaça de palco baixa, confete no final com 5 estrelas.
    - **Animações:** banda tocando em sincronia com os acertos, plateia pulando conforme o medidor, personagem tropeça visualmente ao errar sequência.
    - **UI/UX:** raias com cor+forma por nota, placar e combo legíveis de longe, escolha de música/dificuldade em 2 toques, resultado com estrelas e recorde.
    - **Performance/acessibilidade:** pista e áudio têm prioridade sobre efeitos; modo menos flash e sem tremor; opção de notas maiores e velocidade de descida ajustável sem mudar o placar.
    - **Som (direção):** composições próprias mixadas com instrumento do jogador em destaque; erro abafa só a sua pista.
    - **Leitura visual:** nota, raia e linha de acerto legíveis mesmo com luz de palco e efeitos de combo.
- [ ] 310. **Guitar hero (Fire Pick) — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: palco com luzes no ritmo, opção de menos flash. (era a 279)
- [ ] 311. **Guitar hero (Fire Pick) — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: palco com luzes no ritmo, opção de menos flash. (era a 280)
- [ ] 312. **Guitar hero (Fire Pick) — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: palco com luzes no ritmo, opção de menos flash. (era a 281)
- [ ] 313. **Guitar hero (Fire Pick) — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: latência de áudio calibrada por aparelho. (era a 282)
  - **Revisão — Plataforma (etapas comuns):** entrada pelo NordInput, com controle, teclado e celular por QR (etapas 27 a 31); online pelo modelo de tempo real (etapa 44: servidor com autoridade, previsão no aparelho e correção sem salto); bots completam vagas e assumem quem cai (etapa 46); espectador vê a partida sem atraso de jogo e sem enviar comando (etapa 47); salvar e retomar com o estado da partida versionado (etapa 36); na qualidade automática, sai efeito antes de conteúdo (etapa 13).
- [ ] 314. **Guitar hero (Fire Pick) — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: latência de áudio calibrada por aparelho. (era a 283)

- [ ] 315. **Fechar lote 5** — Igual ao 119: Nicolas aprova uma amostra; lote no develop atrás de flag, com smoke (era a 284)

#### Lote 6 — Ocultos (285 a 298) + fechamento (299) — agora etapas 316 a 331

#### Duelo ao Meio-Dia (etapas 285 a 291) — agora etapas 316 a 323
> Preservar (unidade 1): reflexo, fintas, vento; oculto. Foco (unidades 2 a 5): sol de meio-dia, poeira, câmera lenta; decisão 4. Aceite específico (unidades 6 e 7): servidor mede o sinal; sem vantagem por latência.
- [ ] 316. **Duelo ao Meio-Dia — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: reflexo, fintas, vento; oculto. (era a 285)
  - **Ficha: Duelo ao Meio-Dia**
  - **Classificação: Completo (Jogabilidade + Estética)**, acrescentada na revisão de 30/12.
  - **Revisão — Na develop:** id `duelo`; Ação, 2D, 1 a 8 jogadores. Modos: Duelo (todos juntos), Torneio (1 × 1). Cenários: Meio-dia, Pôr do sol, Lua cheia.
  - **Revisão — Regras da develop:** Espere o FOGO!: atirar antes queima a largada e você está fora do duelo. Fintas: pássaro, "FO… FOGUETE!" e o sino tentam te enganar. Vento: segure a seta contra o vento ao atirar; errar faz recarregar. Duelo: todos juntos, vence o mais rápido. Torneio: 1 × 1 até a final. Câmera lenta no tiro decisivo; sozinho, treino de 5 sinais.
  - **Revisão — Controles da develop:** Espaço/Z: atirar; ←/→: compensar o vento (segure contra o vento); Esc/P: pausa.
  - **Revisão — Do plano das 320 (etapas 285 a 291):** Preservar: reflexo, fintas, vento; oculto. Foco: sol de meio-dia, poeira, câmera lenta; decisão 4. Aceite específico: servidor mede o sinal; sem vantagem por latência.
- [ ] 317. **Duelo ao Meio-Dia — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Enredo/premissa:** pistoleiros numa cidade do velho oeste esperam o sinal de FOGO; quem atira antes queima a largada.
  - **Objetivo:** atirar primeiro depois do sinal, sem cair nas fintas e compensando o vento.
  - **Vitória e derrota:** no Duelo todos atiram juntos e vence o mais rápido; no Torneio, 1 × 1 até a final. Atirar antes do sinal elimina do duelo.
  - **Câmera:** lateral fixa, os dois pistoleiros de frente, câmera lenta no tiro decisivo (develop).
  - **Core loop:** ler o cenário → ignorar a finta → reagir ao sinal → compensar o vento → atirar.
  - **Progressão:** horários de cena (Meio-dia, Pôr do sol e Lua cheia) como desbloqueio cosmético; recorde de tempo de reação no perfil.
  - **HUD/feedback:** sinal de FOGO enorme e sonoro, indicador de vento, tempo de reação em ms no fim de cada duelo.
  - **Balanceamento:** o servidor mede o sinal e o tiro (Aceite do plano), para ninguém ganhar por latência; atraso do sinal aleatório dentro de uma faixa.
  - **Lacunas:** definir a faixa de atraso do sinal e como compensar a latência de cada aparelho sem dar vantagem.
- [ ] 318. **Duelo ao Meio-Dia — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4. (era a 286)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética:** sol de meio-dia, poeira e câmera lenta (Foco); 2D ou 2.5D pela decisão 4.
- [ ] 319. **Duelo ao Meio-Dia — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4. (era a 287)
- [ ] 320. **Duelo ao Meio-Dia — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4. (era a 288)
- [ ] 321. **Duelo ao Meio-Dia — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: sol de meio-dia, poeira, câmera lenta; decisão 4. (era a 289)
- [ ] 322. **Duelo ao Meio-Dia — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: servidor mede o sinal; sem vantagem por latência. (era a 290)
- [ ] 323. **Duelo ao Meio-Dia — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: servidor mede o sinal; sem vantagem por latência. (era a 291)

#### Relíquias do Vórtice (etapas 292 a 298) — agora etapas 324 a 331
> Preservar (unidade 1): Versus, Copa, Campanha Coop; oculto. Foco (unidades 2 a 5): vórtice por shader, relíquias com brilho; decisão 4. Aceite específico (unidades 6 e 7): relíquias únicas em disputas simultâneas.
- [ ] 324. **Relíquias do Vórtice — Unidade 1: Base e direção** — diagnóstico, regras e modos congelados, direção de arte do jogo, lista de bugs; aceite: ficha no painel, nada que a Copa consertou volta a quebrar. Preservar: Versus, Copa, Campanha Coop; oculto. (era a 292)
  - **Ficha: Relíquias do Vórtice**
  - **Classificação: Completo (Jogabilidade + Estética)**, acrescentada na revisão de 30/12.
  - **Revisão — Na develop:** id `reliquia`; Arena, 2D, 1 a 8 jogadores. Modos: Versus, Copa (120 s), Campanha Coop. Cenários: Templos Suspensos, Cânion de Ventos, Pontes Móveis.
  - **Revisão — Regras da develop:** Colete relíquias que surgem pela arena; ataques e esquivas definem os confrontos. O encontro simultâneo ativa um duelo místico de 20 s valendo artefatos em disputa. Na Copa vence quem juntar três artefatos ou liderar ao fim de 120 s; campanha cooperativa enfrenta rivais em sequência.
  - **Revisão — Controles da develop:** ←/→: mover; Espaço/Z: combo; X/Shift: esquiva e habilidade.
  - **Revisão — Do plano das 320 (etapas 292 a 298):** Preservar: Versus, Copa, Campanha Coop; oculto. Foco: vórtice por shader, relíquias com brilho; decisão 4. Aceite específico: relíquias únicas em disputas simultâneas.
- [ ] 325. **Relíquias do Vórtice — Jogabilidade da ficha: incrementos e lacunas** — aplicar a jogabilidade da ficha Completo (enredo, modos, objetivo, vitória e derrota, controles, câmera, core loop, progressão, HUD, balanceamento) e fechar as lacunas; aceite: lacunas fechadas e conferidas no código, regras e modos da develop preservados, e o que diverge da develop fica como proposta até a decisão do Nicolas (P2) (etapa nova, revisão Helena)
  - **Enredo/premissa:** guardiões disputam relíquias que um vórtice espalha pelas arenas; quem junta três artefatos sela o vórtice.
  - **Objetivo:** coletar relíquias e vencer os duelos místicos para ficar com os artefatos.
  - **Vitória e derrota:** na Copa vence quem juntar três artefatos ou liderar em 120 s; no Versus, quem juntar três primeiro; a Campanha Coop enfrenta rivais em sequência.
  - **Câmera:** lateral 2.5D da arena inteira; zoom no duelo místico de 20 s.
  - **Core loop:** circular pela arena → pegar relíquia → defender ou atacar → duelo místico ao encontrar outro jogador → ganhar ou perder artefatos.
  - **Progressão:** arenas da develop (Templos Suspensos, Cânion de Ventos e Pontes Móveis) em sequência na campanha.
  - **HUD/feedback:** artefatos de cada jogador sempre visíveis, aviso de relíquia surgindo, contagem do duelo místico.
  - **Balanceamento:** relíquias únicas mesmo em disputas simultâneas (Aceite do plano), decididas no servidor.
  - **Lacunas:** regra de empate no duelo místico e o que acontece com o artefato se o dono sai da sala.
- [ ] 326. **Relíquias do Vórtice — Unidade 2: Luz e clima** — preset do gênero, sombras, pós-processamento por qualidade; aceite: captura antes/depois na mesma semente, fps dentro da meta nos 3 aparelhos. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4. (era a 293)
  - **Especificação visual da ficha (vale para as unidades 2 a 5):**
    - **Estética:** vórtice por shader e relíquias com brilho (Foco); 2D ou 2.5D pela decisão 4.
- [ ] 327. **Relíquias do Vórtice — Unidade 3: Materiais e modelos** — superfícies da biblioteca; personagem, veículo e cenário modelados (2 a 5 peças principais); aceite: nada de forma básica colada, peso dentro do orçamento, procedência registrada. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4. (era a 294)
- [ ] 328. **Relíquias do Vórtice — Unidade 4: Movimento, animação e câmera** — peso, inércia, antecipação e recuperação; câmera do jogo; aceite: animação ligada ao evento real, câmera não esconde jogador nem perigo. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4. (era a 295)
- [ ] 329. **Relíquias do Vórtice — Unidade 5: Efeitos e som** — partículas nos momentos-chave; som original com volume separado; aceite: efeito não muda hitbox nem esconde leitura. Foco do jogo: vórtice por shader, relíquias com brilho; decisão 4. (era a 296)
- [ ] 330. **Relíquias do Vórtice — Unidade 6: Entrada e sala** — NordInput, multitap, online pelo modelo do gênero, bots, fim de partida padrão, privacidade; aceite: partida no multitap e online nos modos do jogo, mão privada só no aparelho da vaga. Aceite específico: relíquias únicas em disputas simultâneas. (era a 297)
- [ ] 331. **Relíquias do Vórtice — Unidade 7: Prova** — 5 capturas, partida completa com bots, salvar e retomar, aparelho real, três números (fps PC, fps celular, tamanho); aceite: Nicolas aprova a captura. Aceite específico: relíquias únicas em disputas simultâneas. (era a 298)

- [ ] 332. **Fechar lote 6** — Igual ao 119; decisão do Nicolas sobre mostrar os dois jogos ocultos na vitrine (era a 299)

### Fase 7 — Emulação e multitap real (etapas 300 a 305) — agora etapas 333 a 338

> Pode andar como frente compartilhada a partir da Fase 2. Nenhuma ROM ou BIOS sem licença.

- [ ] 333. **Inventário e interface comum (emulação)** — Cores instalados, plataformas reais, capa com Solo, Coop ou Multitap e número real de vagas. Aceite: jogo de emulador entra pelo mesmo Jogar agora (era a 300)
- [ ] 334. **SNES** — Núcleo LakeSnes atual; multitap só onde core e cartucho suportam. Aceite: jogador 1, 2 e multitap provados (era a 301)
- [ ] 335. **PS2** — Core web ou PCSX2, duas portas e multitap A a D conforme o título. Aceite: memory cards separados; teste com homebrew autorizado (era a 302)
- [ ] 336. **Ponte de inputs** — Ação semântica para botão e eixo do core, perfis conhecidos, diagnóstico. Aceite: Bluetooth com eixos e gatilhos reconhecidos (era a 303)
- [ ] 337. **Coop e online na emulação** — Online só onde o core sincroniza de forma determinística. Aceite: sem suporte confiável, online marcado como incompatível (era a 304)
- [ ] 338. **Aceite de emulação** — Teste com 1, 2, 4 e o máximo do título; disconnect; 5 slots. Aceite: matriz pública de compatibilidade (era a 305)

### Fase 8 — Qualidade e lançamento (etapas 306 a 315) — agora etapas 339 a 348

- [ ] 339. **Telemetria com consentimento** — fps, tempo de carga, queda de partida (decisão 42). Aceite: painel com números reais por jogo (era a 306)
- [ ] 340. **Peso e carga** — Asset sob demanda, orçamento por jogo. Aceite: rota quente até 2 s e fria até 8 s no aparelho real (era a 307)
- [ ] 341. **Teste de carga das salas** — Bots simulando 100 salas. Aceite: sem queda; custo por sala conhecido (era a 308)
- [ ] 342. **QA automatizado** — Invariantes de semente, inputs e saves; protocolo; segurança; TypeScript, lint e build. Aceite: suíte verde antes de cada PR (era a 309)
- [ ] 343. **Playtest físico** — 2 controles, 2 celulares, tablet e TV; 8 vagas; sessão de 20 min; calor e Bluetooth. Aceite: pendência anotada quando faltar aparelho (era a 310)
- [ ] 344. **Validação visual e acessibilidade** — Antes e depois em 360×800, 800×360, tablet e desktop; checklist nos 33. Aceite: Nicolas aprova por amostra (era a 311)
- [ ] 345. **Revisão de marcas** — INPI e troca dos nomes de referência que restarem. Aceite: catálogo sem risco de marca (decisão do Nicolas) (era a 312)
- [ ] 346. **Release seguro** — CI, revisão cruzada, flags por jogo e lote, rollback que preserva save, APK assinado. Aceite: develop com smoke real; produção só com autorização separada (era a 313)
- [ ] 347. **Lançamento da demo** — Demo grátis no nicho Games, vídeo com as capturas da etapa 75. Aceite: demo no ar (decisão do Nicolas sobre pronto) (era a 314)
- [ ] 348. **Operação contínua** — Monitorar erros, reconexão e desempenho sem dados pessoais; feedback dentro do NordTool. Aceite: regressão em jogo publicado reabre a etapa (era a 315)

### Fase 9 — Jogo âncora em Godot, condicional (etapas 316 a 320) — agora etapas 349 a 353

> Só abre se a etapa 316 provar que o navegador não dá conta do jogo escolhido.

- [ ] 349. **Prova de necessidade e escolha (Godot)** — Medição do limite no navegador, custo e plataforma; Fast and Furious como candidato. Aceite: relatório com números (decisão do Nicolas) (era a 316)
- [ ] 350. **Protótipo no PC Lugia (Godot)** — Projeto Godot 4 com os repositórios de gamedev, desktop e web. Aceite: roda no PC Lugia (era a 317)
- [ ] 351. **Ponte com a sala (Godot)** — Jogo Godot entra na sala do NordTool pelo mesmo WebSocket. Aceite: celulares da sala viram os controles (era a 318)
- [ ] 352. **Linha de produção de modelos (Godot)** — Blender, gerador 3D e texturas livres, com regra de nomes e tamanhos. Aceite: só depois da decisão da etapa 3 (era a 319)
- [ ] 353. **Distribuição (Godot)** — No navegador (mais leve) ou baixado no PC (mais bonito). Aceite: decisão registrada (decisão do Nicolas) (era a 320)

---
