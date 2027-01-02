# SPEC-41 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — 89 etapas de plataforma e 7 unidades por jogo

- **Decisão:** o plano das 320 tem 89 etapas de plataforma e 33 jogos × 7 unidades.
- **Por quê:** o kit comum é feito uma vez e aplicado jogo por jogo, com o mesmo aceite.
- **Alternativas descartadas:** um plano por jogo, que repetiria o kit 33 vezes.
- **Decidido por:** zzNICK (ordem de começar as 320, 29/12/2026)

### D2 — Só acrescentar nas fichas

- **Decisão:** as fichas por jogo só ganham acréscimos; nada é apagado, renomeado ou trocado, e os nomes vêm da develop.
- **Por quê:** pedido do Nicolas em 30/12/2026 ao revisar o plano.
- **Alternativas descartadas:** reescrever as fichas.
- **Decidido por:** zzNICK

## Tomadas durante o planejamento e a implementação

### D3 — Uma spec por plano, com o percentual no título

- **Decisão:** o plano dos Games é a SPEC-41 e o do Desktop/Apk é a SPEC-40; a ficha e o painel mostram o progresso em porcentagem no título.
- **Por quê:** pedido do Nicolas em 30/12/2026, para acompanhar pela tabela como as outras specs e ficar bem visual.
- **Alternativas descartadas:** —
- **Decidido por:** zzNICK

### D4 — Lista única com 353 etapas

- **Decisão:** as fichas, os checklists visuais e os acréscimos da revisão entram na própria lista, junto das etapas de cada jogo; a revisão acrescenta 33 etapas (uma de jogabilidade por jogo Completo e uma de conferência visual por jogo Somente Estética), e a lista é numerada em sequência, de 1 a 353, com o número antigo entre parênteses.
- **Por quê:** pedido do Nicolas em 30/12/2026: tudo numa lista só, com o que é geral explicado no começo.
- **Alternativas descartadas:** manter as fichas separadas no fim do documento.
- **Decidido por:** zzNICK

### D5 — Etapas com três dígitos

- **Decisão:** as etapas usam E001 a E353, com o mesmo número da lista.
- **Por quê:** a lista tem mais de 99 etapas.
- **Alternativas descartadas:** —
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Aprovar o plano com as 353 etapas como estão?

- **Contexto:** A lista junta as 320 etapas do parecer de 27/12 com as fichas revisadas em 30/12, que trouxeram 33 etapas novas. A ficha lista todas como planejadas, e 28 etapas já têm código na develop.
- **Recomendação:** Aprovar como está; depois, marcar como concluídas as etapas com código na develop à medida que o Nicolas confirmar no ar.
- **Decidir em:** antes da aprovação
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P2 — Quando a ficha diverge da develop, vale a develop?

- **Contexto:** Stray Bullet, Usurper, New Business, Nord Grand Prix, Pixel Shot, Splef Paf, Last Horde, Great Colossus, Hot Potato, Tower Defense, Worms e Space Run têm na ficha regras ou modos diferentes do que a develop já tem; o Parkour diverge só na câmera. Cada etapa de jogabilidade depende desta resposta.
- **Recomendação:** Vale a develop e o Preservar, porque a unidade 1 congela regras e modos; o que a ficha propõe de diferente fica como proposta para depois.
- **Decidir em:** antes da aprovação
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P3 — RN-01 e orçamento de peso

- **Contexto:** A etapa 3 decide se a regra de ativos fica como está ou ganha uma revisão estreita.
- **Recomendação:** Revisão estreita: ativo gerado pela equipe, com orçamento de até 8 MB por jogo e 2 MB novos por etapa, licença, cache e fallback.
- **Decidir em:** E003
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P4 — Nomes da SPEC-37

- **Contexto:** Redline, Gridlock, Trench com subtítulo e a troca do Arka-Nord esperam a aprovação.
- **Recomendação:** Aprovar os nomes da SPEC-37 sem trocar os IDs.
- **Decidir em:** E004
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P5 — Servidor TURN

- **Contexto:** A etapa 45 só entra se o teste mostrar partidas entre redes que não abrem; o servidor TURN tem custo.
- **Recomendação:** Medir primeiro e decidir só com o número; até lá, sem servidor novo.
- **Decidir em:** E045
- **Resposta:** sem servidor TURN pago e sem nenhum custo novo. A conexão direta usa STUN público e gratuito; quando a partida entre redes não abrir direto, as mensagens do jogo passam pelo WebSocket do backend que já existe, só com as jogadas (poucos bytes), e o teste da E045 mede quantas partidas caem nesse caminho. Resposta do Nicolas ao questionário de pendências em 31/12: "não vamos usar nada que gere algum gasto adicional. Tente contornar isso para não gerar nenhum custo" (2026-12-31, zzNICK)

### P6 — Android fraco de referência

- **Contexto:** A lista de aparelhos tem o PC Lugia, o POCO X7 Pro e um tablet; falta confirmar o Android fraco.
- **Recomendação:** Usar o Android mais antigo que a família já tem em casa.
- **Decidir em:** E008
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P7 — Onde guardar o estado das salas

- **Contexto:** A etapa 39 tira o estado da sala da memória do servidor; isso mexe no banco, e o backup diário falhou em 30/12.
- **Recomendação:** Guardar no banco atual, só depois do backup comprovado (SPEC-11).
- **Decidir em:** E039
- **Resposta:** pendente

### P8 — Mostrar os jogos ocultos na vitrine

- **Contexto:** Duelo ao Meio-Dia e Relíquias do Vórtice estão ocultos.
- **Recomendação:** Mostrar depois do fechamento do lote 6, se a prova passar.
- **Decidir em:** E332
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P9 — Jogo âncora em Godot

- **Contexto:** A Fase 9 só abre se a etapa 349 provar que o navegador não dá conta.
- **Recomendação:** Decidir com o relatório dessa etapa; distribuição no navegador primeiro.
- **Decidir em:** E349
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P10 — Demo e o que é pronto

- **Contexto:** A etapa 347 lança a demo grátis no nicho Games.
- **Recomendação:** Lançar a demo só com os pilotos aprovados no ar.
- **Decidir em:** E347
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P11 — Revisão de marcas

- **Contexto:** A etapa 345 confere no INPI os nomes que ainda lembram marcas de terceiros.
- **Recomendação:** Trocar tudo o que ainda lembrar marca antes da demo.
- **Decidir em:** E345
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P12 — Copa de Natal e base congelada

- **Contexto:** A etapa 1 publica o trabalho da Copa de Natal que ainda está só no localhost.
- **Recomendação:** Publicar por jogo corrigido, um PR por jogo.
- **Decidir em:** E001
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P13 — Skill de jogos e pasta GameDev

- **Contexto:** A etapa 2 concilia o #381 com o #379 e move a pasta GameDev.
- **Recomendação:** Manter a skill na develop e mover a pasta para dentro do repositório da infra.
- **Decidir em:** E002
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

## Registro de execução E018 — terreno e física (31/12/2026, 21h04 BRT)

- **Resultado:** E018 integrada pelo frontend #575 (20bd617), CI/revisão e CD Railway 53058350171 verdes. Revalidação 13/13 no merge comprova o critério: colisão e navegação numéricas independem do aspecto visual; entradas degeneradas e raios fora do orçamento são recusados.
- **Escopo:** kit comum, não remodelagem completa dos 33 jogos nem FPS físico; não altera dados/saves. Provas em [E018](contexto/e018-terreno.md).

## Registro de execução E036 — save local e retomada (31/12/2026, 21h43 BRT)

- **Resultado:** FE #581 e2651d8, CI/revisão e CD Railway 53063213272 verdes. Motor real Bombardeio + IndexedDB QA comprovou fechar/reabrir/recarregar, offline e isolamento por conta, rejeição da corrupção e restauração tardia.
- **Escopo:** save local versionado, não sincronização entre aparelhos; sem dados reais. Provas em [E036](contexto/e036-slots.md).


## Registro de execução E016 — Materiais procedurais (31/12/2026 22h49 BRT)

- **Resultado:** quatro partes de fontes e runtime (FE #584–#587) integradas e publicadas; FE #588 aplica materiais no Grand Prix, CI/revisão e CD verdes. Sete grafos reproduzidos, cena de amostra 7/7 com todos três mapas e uso no motor real.
- **Escopo:** biblioteca procedural e cena de prova, conforme [E016](contexto/e016-materiais.md); não afirmar FPS físico, aceite visual de todos os jogos ou E005 concluída. Pin preservado.

## Registro de execução E119 — 1945 base e direção (31/12/2026, 23h25 BRT)

- **Resultado:** infra #611 integrado (3c88ad4), CI Specs/MCP e Codex exatos verdes. Ficha preservada e verificações 10/10 focais, 54/54 partidas determinísticas, 3/3 vistas WebGL simuladas, 9/9 resizes sem mudar estado.
- **Escopo:** diagnóstico sem alteração de regra ou código executável; lacunas e direção de arte documentadas em [E119](contexto/e119-1945-base.md). Não afirma aprovação física ou conclusão das unidades seguintes.

## Registro de execução E120 — 1945 jogabilidade (31/12/2026, 23h53 BRT)

- **Resultado:** frontend #596 b4e7803 e infra #620 a49ed1c integrados, CI/Codex e CD Railway 53077660395 verdes. Identidade segura e combo sem mudança de regras; 16/16 focais, 1892/1892 suíte, partidas completas e replay determinístico.
- **Escopo:** P2 preserva Develop, divergências como propostas e provas em [E120](contexto/e120-1945-jogabilidade.md). Não afirma aceite físico, rede ou arte das próximas unidades.

## Registro de execução E128 — Last Horde base e direção (31/12/2026, 23h56 BRT)

- **Resultado:** infra #619 1e26fb5 integrado, CI/Codex verdes. 11/11 focais, 36 ensaios delimitados, 3/3 vistas FPS/mapa e 9/9 redimensionamentos com estado idêntico.
- **Escopo:** diagnóstico sem alteração de regras; diferença de inicialização com/sem WebGL reproduzida, demais lacunas e direção artística em [E128](contexto/e128-horda-base.md). Não declara FPS físico ou rede concluídos.

## Registro de execução E136 — Pixel Shot base e direção (01/01/2027, 00h23 BRT)

Reserva #625 integrada, diagnóstico #627 `fd603bcc330ecffb2325099ac8bb47cfb988c4d1` com CI/revisão verdes. Preservar os quatro modos FPS, três mapas, velocidade arcade, slide/bunny hop e oito vagas. Base Develop sem executáveis alterados; 36/36 ensaios, replay determinístico, 9 instâncias Chromium, 27 resizes de estado idêntico. Ficha e provas [E136](contexto/e136-fps-base.md) congelam lacunas reais (sem WebGL, mapa/arte, leitura da câmera e rede), que devem ser tratadas nas unidades seguintes; não equivalem à prova física/online.

## Registro de execução E129 — Last Horde jogabilidade (01/01/2027, 00h27 BRT)

Reserva #624, FE #599 integrado `24df7ac0f10f7694f0fede402ce84a7249a2067e`, CD 53081279126 seis jobs verdes; provas infra #630 `d74164a3a0c72f1e41f8aafd898cea199c8db542`. Contrato FPS independe da GPU; suprimentos/HUD/nomes no mesmo mapa, 240 ticks ativos e 120 neutros iguais com/sem GPU, teto 26, revive 8 vagas, quatro portas fixas, nenhum uso de câmera do aparelho. P2 preserva quatro modos e todas as regras; divergências da ficha documentadas [E129](contexto/e129-horda-jogabilidade.md). Unidades de arte/câmera, rede e prova física continuam separadas.

## Registro de execução E137 — Pixel Shot jogabilidade (01/01/2027, 00h49 BRT)

Reserva #629, FE #600 integrado `2befd4344029f69c4b229e6f42297e8fb51c73e4`, CD 53083584013 seis verdes, infra #635 `1cf90bd351a656f1e202e4a5f8e864ccbc43c1be`. Sem WebGL inicial ou perda de contexto a partida continua no mapa 2D, com visibilidade conservadora quando privado, nomes e HUD, sem alterar simulação, quatro modos ou saves. 12 focais, 1.897 suíte, 240 ticks ativos em três pares iguais, 18 resizes e 3 recoveries. P2 separa propostas; segurança de rede e ranking não inferida por teste local. [Provas](contexto/e137-fps-jogabilidade.md).

## Registro de execução E144 — Great Colossus base e direção (01/01/2027, 00h52 BRT)

Reserva #634 e doc #636 `5b5f87861fad67982d43102c2ccc94935e0b8054` integrados. Base Develop sem executável alterado, mantém coop, competitivo, Rush três chefes, aviso/escudo/esquiva. 36 partidas encerradas, 16 vitórias, 20 derrotas (Rush 0/12 natural; 12/12 transições sintéticas distintas), 3 pares Chromium e 18 resizes sem mudar estado. Bugs reais e divergências P2 registrados em [E144](contexto/e144-colossus-base.md); arte, equilíbrio, rede e prova física não encerrados.

## Registro de execução E145 — Great Colossus jogabilidade (01/01/2027, 01h16 BRT)

Reserva #639, FE #602 integrado `2d554003ba3a53e548d28f955e553d856a95a91f`, CD 53086055524 seis jobs verdes, provas infra #642 `3e2e583f45528d057dec4fb18261c7949e3b9fa9`. NaN no contato exato, dano excedente, nomes e texto competitivo corrigidos; P2 preserva pontuação, modos e regras humanas. Bots melhoram esquiva e cooperação sem reduzir HP/ataques; 36 partidas encerradas e Rush 14/30 vitórias naturais após ajuste, antes 0/30. Não confundir ensaios com física/rede nem promover propostas da ficha. [Provas](contexto/e145-colossus-jogabilidade.md).

## Registro de execução E153 — Bombardeio base e direção (01/01/2027, 01h34 BRT)

Reserva #646 e diagnóstico #647 integrado `5a72574de12e67d0fef74dded0f190a8d68a2acc`. Base 2.5D com fallback 2D, preservadas as regras vigentes: cruz, cadeia, três modos de arena, campanha 9/3, controles/revanche/montarias. 38 testes, 27 partidas naturais e campanha 9 fases por fixture, 3 pares GPU/2D e 3 chefes conferidos. Luz lavada, perda definitiva de 3D e rótulos P1 registrados; [provas e direção](contexto/e153-bombardeio-base.md). Sem alteração de executáveis, pin, dados ou alegação de rede/física.

## Registro de execução E161 — Splef Paf base e direção (01/01/2027, 01h52 BRT)

Reserva #651 e diagnóstico #652 `1ba3ae12e02f3d8d4b62e4b1d36cb8992df5310e` integrados. Desenvolvido diagnóstico sem alterar executável: Queda três camadas, Sumô, solo60s, dash/pulo, Neon/Vulcão/Gelo, P2 preservada. 8 focais, 18 partidas naturais, replay e RNG slot; seis execuções Chromium reproduziram câmera que perde vivos (fixture 7/8 retrato), ausência de WebGL fallback e P1, contato coincidente 0. [Provas/direção](contexto/e161-splef-base.md). Não concluir rede/arte/hardware nas próximas unidades por esta evidência.

## Registro de execução E177 — Hot Potato base e direção (01/01/2027, 02h55 BRT)

Reserva #664 e diagnóstico #665 integrado `5c0fd1a58a01f7d23826a829e8ce4262b4c4a676`. P2 preserva Pega-Pega/Copa90s, pavio aleatório, contato, imunidade36ticks, dash/nova120ticks. 27 partidas naturais e replays, 10 focais, seis pares GPU/2D com 36 resizes e 12 slots. HUD P1, falta recuperação 3D, ambos modos mesma regra e ausência quadro/aplicar registrados para unidades seguintes. [Provas e direção](contexto/e177-hotpotato-base.md). Sem alteração executável ou prova de rede/física.

## Registro de execução E170 — Usurper jogabilidade (01/01/2027, 03h17 BRT)

Reserva #659, FE #607 integrado `278c4fe58c59a4484c97c71bf844a69ddde7cf5c`, CD 53096404139 seis verdes e provas infra #666 `16a4a9c5229df29b2a1fbb210552a069f71f3f19`. P2 preserva Coroa/Pega-Pega/solo; relógio próxima bomba, evento moeda, nomes/rótulos e recuperação WebGL corrigidos. 9 focais, 1918 suíte, 18 partidas idênticas, seis pares Chromium e 4 fixtures com oito rótulos sem sobrepor. Sem atribuir aceite de arte, câmera de pulos, rede ou física. [Provas](contexto/e170-usurper-jogo.md).

## Registro de execução E178 — Hot Potato jogabilidade (01/01/2027, 03h55 BRT)

Reserva #671, FE #612 integrado `b1eb00644d7cb42957a31661fb3b6af41560c41d`, CD 53102722256 seis verdes e provas infra #675 `ad928842923f096ae4aa5cef89679a9574a34951`. P2 preserva Pega-Pega/Copa90s e contato; HUD/nomes e estado de pavio/nova batata, entrada inválida, restauração WebGL e slot corrigidos. 19 focais, 1930 suíte, 27 naturais/replays iguais, seis pares Chromium, 36 resizes e 12 slots. Sem atribuir aceite de rede, física, arte ou câmera E179–184. [Provas](contexto/e178-hotpotato-jogo.md).

## Registro de execução E185 — Parkour base e direção (01/01/2027, 04h16 BRT)

Reserva #679 e diagnóstico #681 integrado `de5230876a517d7828668c899d308499d810b13d`. Base lateral 2.5D e fallback 2D, corrida/Copa/coop, buffer8, coyote6, dash18, checkpoints; 54 naturais/replays, 6 focais, 6 pares Chromium em 1/4/8 vagas. NaN, HUD P1, cap e restauração GPU reproduzidos; discrepâncias da ficha preservadas P2. Cinco blobs idênticos à base/pin e nenhum código executável alterado. [Provas](contexto/e185-parkour-base.md). Rede/física e novas propostas separadas.

## Registro de execução E193 — Street Soccer base e direção (01/01/2027, 04h31 BRT)

Reserva #684 e diagnóstico #686 integrado `da41e7d85caea6717f3b359f044fcb42e998fd29`. P2 preserva Partida/Copa120s/Time Coop, goleiros IA, posse, chute e carrinho, gol de ouro. 54 naturais/replays, 7 focais, 6 pares Chromium GPU/2D. Goleiro do lado errado, NaN, spawn coincidente, nomes P1 e cap reproduzidos; 9 Copa ainda no ouro após180s simulados. Cinco blobs iguais Develop/pin; sem alteração executável. [Provas](contexto/e193-soccer-base.md). Rede e física separadas.

## Registro de execução E186 — Parkour jogabilidade (01/01/2027, 04h49 BRT)

Reserva #685, FE #617 integrada `6b9c259b73f0ef9167fa77216ad78638c86ffd0f`, CD53108098120 seis verdes e provas infra #691 `b1df0f4acd7896dfa7a613a5639e5268b0b7be22`. HUD nomes, entrada inválida, timeout solo/coop e recuperação GPU; P2 preserva buffer/coyote/dash/checkpoints, modos, câmera e geometria. 9 focais,1940 suíte,54 naturais/replays idênticos, seis pares Chromium,36+4 resizes,12 slots,2 restores,8 fixtures sem falsa vitória. [Provas](contexto/e186-parkour-jogo.md). Não atribuir rede, física ou arte.

## Registro de execução E201 — Stray Bullet base e direção (01/01/2027, 04h57 BRT)

Reserva #689 e diagnóstico #694 integrado `e9781c8c981801f51791bdebb766f5cd53c60784`. P2 luta 2.5D, Versus/Copa99s, três vidas, ring-out, elementos/energia/forma suprema. 6 focais,54 partidas/replays, seis pares Chromium com 1/4/8 vagas e 12 slots. Spawn duplicado, NaN, invulnerabilidade pela metade, projétil ignora altura, fallback com corpos de 1 pixel e rótulos Pn/e-mail documentados. Cinco blobs iguais Develop/pin; nenhuma alteração executável. [Provas](contexto/e201-straybullet-base.md). Rede, física e propostas de novos modos separadas.

## Registro de execução E194 — Street Soccer jogabilidade (01/01/2027, 05h06 BRT)

Reserva #688, FE #618 integrada `db2d3f28786a22f3d1ab982d54c94e53b7ffd77f`, CD53109559751 seis verdes, infra #697 `2b06eb2c68b4273faca1fd0d87220634402f22e4`. P2 preserva regras de Partida/Copa/Time Coop, goleiros, ouro, chute e carrinho. Corrigidos defesa dos dois lados, gol único, spawn de até16 atletas, eixos inválidos, nomes e recuperação GPU. 12 focais,1947 suíte,54 naturais/replays,6 pares Chromium,36+4 resizes,12 slots,2 restores. [Provas](contexto/e194-soccer-jogo.md). Rede, arte e física separadas.

## Registro de execução E202 — Stray Bullet jogabilidade (01/01/2027, 05h26 BRT)

Reserva #698, FE #621 integrada `dac62d6d2e814987497b9f0a23b466816a8f26fc`, CD53111940659 seis verdes e provas infra #705 `db28f7a0cacc76e7929e223cf984b98a17a75dec`. P2 luta2.5D/3 vidas/99s/elementos/forma. Spawn, eixo, proteção absoluta, projétil por altura/respawn, nomes e fallback recuperados. 11 focais,1959 suíte,54 naturais/replays, seis pares Chromium,36+4 resizes,12 slots e2 restores. [Provas](contexto/e202-straybullet-jogo.md). Rede, câmera, arte e física próprias.

## Registro de execução E210 — Dungeon Knight base e direção (01/01/2027, 05h26 BRT)

Reserva #703 e diagnóstico #704 integrado `39859837e13312583262d2c130dc49a0db572066`. P2 Fuga/Diário, geração de salas, chave/baús, espada/esquiva, fantasma e guardião. 5 focais,500 mapas,54 naturais/replays (0 vitórias,45 derrotas,9 limite do ensaio; NaN reproduzido), seis pares Chromium com 12 slots e mais240 ticks RNG após retomada. Fuso diário divergente, eixo analógico ignorado, spawn repetido, NaN no bot, falta retorno GPU e nomes registrados. Cinco blobs Develop/pin idênticos; não mudou executável. [Provas](contexto/e210-dungeon-base.md).

## Registro de execução E218 — Tower Defense base e direção (01/01/2027, 05h55 BRT)

Reserva #713, diagnóstico #714 integrado `7a5cb8e0062c22111068af42f71399df9fd11e8c`. P2 Cooperativo/Infinito, 1–8 engenheiros, caminho fixo, torre e ouro do time. 6 focais, 500 sementes,54 naturais/replays,2.262.519 ticks com ouro reconciliado, seis pares Chromium/12 slots. Uma torre mas três ações simultâneas no mesmo ponto, eixos ignorados, ausência de nomes e retorno GPU reproduzidos. Cinco blobs Develop/pin iguais; nenhum executável alterado. [Provas](contexto/e218-towerdefense-base.md). Rede/física e modos divergentes não fazem parte deste aceite.

## Registro de execução E211 — Dungeon Knight jogabilidade (01/01/2027, 06h01 BRT)

Reserva #708, FE #624 integrada `82894cd024b5d72da24a0b08f035467a10f01af2`, CD53115495281 seis verdes e provas infra #717 `41b7c18f992997d879177cd625dbc2db4f55af7f`. P2 preserva modos, salas e chefe; eixos, spawn de 8, mira do bot e NaN, HUD, fuso de Brasília e retorno GPU corrigidos. 13 focais,1977 suíte,54 naturais/replays,15 vitórias contra zero, nenhum NaN contra925.751 amostras, seis pares Chromium e 12 slots. [Provas](contexto/e211-dungeon-jogo.md). Não atribuir prova física, arte ou rede.

## Registro de execução E219 — Tower Defense jogabilidade (01/01/2027, 06h23 BRT)

Reserva #716, FE #627 integrada `263a828a7efe68d65a36ad93fbcc8d41c38ff372`, CD53117790941 seis verdes e provas infra #724 `5d7b94c8c969772ea8b7748d8779d77f85d4b41b`. P2 Coop/Infinito/engenheiros/ouro. Uma ação por ponto/tick, eixos e mira, prévia, nomes, cap e retorno GPU. 12 focais,1987 suíte,54 naturais/replays byte iguais E218,2.262.519 ticks ouro reconciliado, seis pares Chromium e 12 slots. [Provas](contexto/e219-towerdefense-jogo.md). Não atribuir rede ou física.

## Registro de execução E226 — Deep Fishing base e direção (01/01/2027, 06h25 BRT)

Reserva #722, diagnóstico #725 integrado `9e4e6dac4ae3afbe879ad5a1b2ca166317452a98`. P2 Pescaria/Mergulho 180s, linha/tensão, oxigênio/arpão e fundo. 5 focais,500 seeds por modo,54 naturais/replays e seis pares Chromium com 12 slots; 3.448 amostras de vínculo incompleto na fisgada,56 peixes abaixo fundo,127 O₂ negativos, anzol enterrado, impulso mantido, eixos e HUD/retorno GPU reproduzidos. Cinco blobs Develop/pin iguais, nenhum executável alterado. [Provas](contexto/e226-fishing-base.md). Rede/física/propostas próprias.


## Reconciliação de evidências E235–E251 (01/01/2027, 14h02 BRT)

Os PRs e documentos de E235, E236 parcial, E242, E243 e E251 já estão no Develop; seus registros factuais estavam ausentes dos dados de aceite apesar das fichas oficiais. Reconciliados com os documentos e PRs efetivos, sem alterar status, dependências ou contar o parcial E236.

## Registro de execução E259 — Dominó base e direção (01/01/2027, 14h02 BRT)

Reserva #794, diagnóstico #797 integrado `94293192d3075598518fce7a3871195142401f62`. P2 preserva duplo-seis, Individual/Duplas/Rápido até 50, equipes atuais e toque em peça/ponta. 11 focais, 400/400 partidas núcleo com ações legais, 46.499 ações, 16.029 layouts, seis Chromium, toque local; três partidas do motor real bloqueadas ao escolher peça incompatível, tema ignorado e divergência Individual registradas. [Provas](contexto/e259-domino-base.md). Não altera o jogo. E260 corrige seleção do bot; arte/rede/física separadas.


## Registro de execução E267 — New Business base e direção (01/01/2027, 14h30 BRT)

Reserva #804 e diagnóstico #805 integrado `cbdbb2a0b728945b7e990056b36b02a0f44d9578`. P2 preserva 40 casas, compra, aluguel, Speed 180s, Aliança, leilão, troca, hipoteca, prisão. 9 focais, 600 estados, 120 ensaios delimitados, 135.902 ações, 6 Chromium/slots, falências Aliança divergentes, dados/turno repetitivos, entradas inválidas, ausência de quadro/aplicar documentadas. [Provas](contexto/e267-tycoon-base.md). E268 corrige lacunas sem mudar regras; rede e prova física separadas. Registros E244/E252 são parciais já publicados, sem concluir etapas físicas.


## Registro de execução E260 — Dominó jogabilidade (01/01/2027, 14h55 BRT)

FE #665 e #667 publicadas em Develop, CDs 53173121896 e 53175061888 verdes; infra #809 e #812 provas. Bots deixam de travar, arrasto por toque, rejeição de cancelamento/encaixe inválido, sorteio privado no host e seis slots/replay +240 locais. 2.114/2.114 testes, paridade separada 3.618/3.618. P2 preservado; não implica servidor autoritativo ou aparelho físico.


## Registro de execução E275 — Naval War base e direção (01/01/2027, 15h01 BRT)

Reserva #810, diagnóstico #814 integrado `ab43ae1197dba8ee6cd186ac36efd53381d39d45`. P2 modos e 10×10 preservados; 1.000 frotas, 90 partidas/replays, 8 Chromium/slots, três partidas motor concluídas. Diagnóstico reproduz execução direta fora da janela, falta seleção direta do campo, slot remoto com estado inteiro e zero CSPRNG no Develop, com candidato integral já contendo parte das correções. E276 corrige sem alterar regras; E281 autoridade servidor e E282 física separados. [Provas](contexto/e275-naval-base.md).


## Registro de execução E268 — New Business jogabilidade (01/01/2027, 15h09 BRT)

Reserva #807, FE #669 publicada `73ae648036b932b9d23d81ebf9a84a0bdfb10f09`, CD53176055775 6/6, infra #817 `81c3a28af67fbc195a29fbf403f09f92fc8198d1`. Dados seed, um turno por quadro, CPU implícita, Aliança coerente, entradas inválidas e operações pós-fim bloqueadas. 12 focais, 2.115/2.115 suíte, 120 ensaios, 6 Chromium/slots. Paridade 3.621/3.621 não promovida. P2 mantém tabuleiro e rejeita simulador de empresa como substituição. E273 autoridade de saldo/compra/rede e E274 física distintos.


## Registro parcial E261 — Dominó luz (01/01/2027, 15h34 BRT)

Reserva #816, FE #671 publicada `3ffec94d2197fd1cefa912703add7820f2b1ccc1`, CD53180271625 seis verdes. Feltro/Madeira distintos em 3D/2D, NordRender 4 níveis/auto, sombra contato e retorno WebGL sem alterar estado ou save. 2129/2129 local, seis pares de capturas e cinco perfis; paridade separada 3623/3623. [Provas](contexto/e261-domino-luz.md). Não conclui E261: FPS em três aparelhos físicos pendente.


## Registro de execução E283 — Artilharia por turnos base (01/01/2027, 15h43 BRT)

Reserva #823, diagnóstico #825 integrado `15d611867ac436ed149d563d6b019e2afac97e45`. P2 preserva jogo fictício de torres e reis, Campo/Deserto/Neve, solo 5 alvos/12 oportunidades. 360 estados, 27 partidas/replays, 8 Chromium/slots, 8 espelhos locais, três finais de motor. Débitos: viewport retrato pequeno, rótulo legado e direção visual, sem alterar regras. E284 melhorias locais, E289 rede e E290 prova física. [Provas](contexto/e283-torres-base.md).

## Registro de execução E276 — Naval War (01/01/2027, 16h26 BRT)

Reserva #821, FE #673 publicado 2b49b31, CD53181187159 seis jobs verdes; prova #826 integrada a26364e. P2 preservado. Seleção local, confirmação única, projeção explícita por vaga, host remoto sem slot/seed/plano e CSPRNG. 2137/2137, 90 partidas, 8 slots e 11 fixtures Chromium. Paridade 3629/3629 preservada separadamente. [Provas](contexto/e276-naval-jogo.md). E281 rede e E282 prova em aparelho físico não concluídas.

## Registro parcial E269 — New Business (01/01/2027, 16h29 BRT)

Reserva #822, FE #674 squash 328d012, CD53182121816 seis jobs verdes. Iluminação, sombras, contraste, perfis e retorno 2D; regras, preços, turnos e save preservados. [Registro parcial](contexto/e269-tycoon-luz.md). Prova física pendente; capturas anteriores indisponíveis no ambiente recriado, refazer antes do aceite final.

## Registro de execução E291 — Puzzle de encaixe (01/01/2027, 16h32 BRT)

Reserva #833; prova #835 squash cdd47d3. Preservados Sprint 40, Maratona 50, Versus e as 8 vagas. 360 estados, 27 partidas completas com slots/replay byte idênticos, 8 Chromium/slots/espelhos e três finais. [Diagnóstico e provas](contexto/e291-encaixe-base.md). E292 legibilidade/nome; E297 privacidade/remoto; E298 físico. Treino sem game over permanece proposta P2.

## Recaptura E269 (01/01/2027, 16h35 BRT)

Recuperada evidência visual com novo ensaio: 9 pares/18 capturas, semente 93, 40 lotes e estado idêntico; 3 modos, desktop/tablet WebGL e mobile 2D simulados. [Prova](contexto/e269-tycoon-luz.md). Ainda não conclui a etapa: FPS físico pendente.

## Registro de execução E299 — Quebra-blocos (01/01/2027, 17h25 BRT)

Reserva #842, diagnóstico #843 `d5bd29ee20c1afba47b4ebe476e6a94acaee8854`. Seis blobs idênticos à candidata isolada, sem alterar regras P2. 36 partidas naturais/replays, 160.286 passos, 45 quadros privados, 8 Chromium e quatro finais no motor. Copa encerra antes de 120 s, bônus Muralha assimétrico e quadro antigo aceita regressão; E300 e E305 tratam separadamente. [Provas](contexto/e299-arkanoid-base.md).

## Registro de execução E292 — Puzzle de encaixe (01/01/2027, 17h33 BRT)

Reserva #840, FE #678 squash `47b8e1261b287b5669c8509f8958e64ed6f9bf58`, CD53194655200 seis verdes, infra #846 `3067596780a53eaa6a2c3b11ef621500d0e8b277`. Telefone mostra próprio campo, TV/local mostra todas as vagas; espelho não simula nem salva. P2 preservada. 2155/2155 local rebase, 27 partidas determinísticas, 8 Chromium; candidata paridade 3632/3632 isolada, sem repin. [Provas](contexto/e292-encaixe-jogo.md). E297 rede e E298 aparelho físico separados.

## Registro de execução E307 — Fire Pick (01/01/2027, 17h43 BRT)

Reserva #848, diagnóstico #849 `d933ecf60d11d6367d85a20ce4fa078478246711`. Cinco blobs iguais na candidata isolada. 300 configurações, 81 partidas naturais/replays, 490.869 passos, 8 Chromium/slots e quatro finais do motor. Áudio desligado; sem faixa externa ou alteração executável. Solo já efetivo, alias no registro; P2 Duelo/Banda e BPM preservados. Débitos HUD, sustentação e quadro remoto registrados. [Provas](contexto/e307-firepick-base.md).

## Registro de execução E300 — Quebra-blocos (01/01/2027, 17h54 BRT)

Reserva #845, FE #680 squash `9ca19b4829ac5aaf1a36b80fad1b381eec38a343`, CD53196671646 seis verdes; infra #854 `29847deccc10b494ddd68c02b032a4ba9a1a0f90`. Copa respeita o relógio e bônus único, campo limpo preserva vidas e pontos; telefone mostra própria pista e não simula/salva. Duelo/Muralha preservados. 2160/2160 UTC e 36 partidas naturais/replays, 8 Chromium/espelhos; paridade 3637/3637 isolada. [Provas](contexto/e300-arkanoid-jogo.md). E305 rede e E306 dispositivo físico separados.

## Registro de execução E316 — Duelo ao Meio-Dia (01/01/2027, 18h03 BRT)

Reserva #856, diagnóstico #857 `ba9fdd8b74ab4376e8894eba161fe808f6b637d5`. Jogo fictício mantido oculto e regras P2 congeladas. 17 focais/catálogo, 60 partidas/replays, 65.743 passos, oito Chromium e quatro finais motor. HUD corta retrato, nomes P1/P2 e dados futuros no quadro; E317 UI, E322 autoridade e E323 dispositivo físico. [Provas](contexto/e316-duelo-base.md). Sem alteração de simulação ou vitrine.

## Registro de execução E308 — Fire Pick (01/01/2027, 18h11 BRT)

Reserva #851, FE #681 squash `5821f5df8264baca85976ef77b44ce5150d95dc7`, CD53199072041 seis verdes; infra #860 `0b0d331b941fc8597471b40ff55d2ff5e8497b79`. Solo explícito, nomes e sustentação com grau original, zero conflitos efetivos, telefone próprio sem slot. Regras/modos/partitura e áudio preservados. 2164/2164 UTC, 81 partidas/replays, 8 Chromium; paridade 3641/3641 isolada. [Provas](contexto/e308-firepick-jogo.md). E313/E314 rede/latência e físico separados.

## Registro de execução E324 — Relíquias do Vórtice (01/01/2027, 18h26 BRT)

Reserva #862, diagnóstico #865 `ef4e54b2ff9c3e666c6abca18228feffd5732158`. 17 focais, 108 partidas/replays não terminais, 93.191 passos naturais e 11.792 reexecutados; oito Chromium/slots, quatro finais motor. Spawn fora das bordas, HUD sobreposto, HP negativo e ausência de espelho foram demonstrados. P2 preserva Versus/Copa/Coop, jogo oculto; E325 corrige lacunas locais, E330 unicidade/autoridade, E331 física. [Provas](contexto/e324-reliquias-base.md).

## Registro de execução E317 — Duelo ao Meio-Dia (01/01/2027, 18h38 BRT)

Reserva #859, FE #683 squash `67a62a1cc0b8c242ea60bc8271a7761e201dadb9`, CD53202508994 seis verdes, infra #868 `46de7a3eda088243bd5f4f7f0b69b50544dc703c`. HUD responsivo e nomes, espelho passivo sem slot; regras, simulação e ocultação preservadas. Rebase 2171/2171 UTC, 60 partidas/replays 65.743 passos byte idênticos, oito Chromium, paridade 3642/3642 isolada. [Provas](contexto/e317-duelo-jogo.md). E322 rede e E323 físico separados.

## Registro de execução E325 — Relíquias do Vórtice (01/01/2027, 19h09 BRT)

Reserva #867, FE #686 squash `670e6f26d658d55be95d372d7d708be1c0bbc5fb`, CD53206231572 seis verdes, infra #877 `f588ed59934542da90f42380a0c889174a7264bb`. Spawn fora e HP negativo zerados, HUD nomes e duelo, espelho sem seed/slot, 108 replays efetivos/8 Chromium/24 fixtures; 2184/2184 UTC no rebase, paridade 3647/3647 isolada. P2 preservado e oculto; coletas simultâneas e saída/autoridade E330, hardware E331. [Provas](contexto/e325-reliquias-jogo.md).

## Registro de execução E333 — Inventário e interface comum de emulação (01/01/2027, 19h21 BRT)

Reserva #872, FE #687 squash `351779f02aa2a805c6815021210d0b2f9d32a629`, CD53207409901 seis verdes, infra #880 `5119ec2cd0d953fd3826a1006355a5476a8dc8dd`. Inventário e CTA comum Jogar agora; SNES até cinco vagas condicionais ao cartucho, PS2 anuncia uma pela interface atual. 14 focais, 7 provas reais WASM sintéticas, 16 Chromium simulados, 2187/2187 UTC, paridade 3650/3650 isolada. [Provas](contexto/e333-inventario-emulacao.md). Não afirmar sala real, boot PS2 nem dispositivo físico; E334/E335/E338 separados.

## Registro de execução E342 — QA automatizado (01/01/2027, 19h29 BRT)

Reserva #875, FE #688 squash `b2ccc416d390bfb9a55f5bd2377cb53c84e655ef`, CD53208507422 seis verdes, infra #883 `9a9da0bed02be73c282ba2f5d2e76224fa85a5b2`. 33 jogos com regressões dedicadas registradas, 23 núcleos no replay comum (17 novos), validação de invariantes, manifesto e dependências do pipeline. 20 focais, 2207/2207 UTC TSC/lint0; paridade isolada 3670/3670. [Provas](contexto/e342-qa-automatizado.md). Sem alterar regras ou gates; rede/carga/hardware e paridade integral separados.

## Registro de execução E334 — SNES (01/01/2027, 19h47 BRT)

Reserva #879, FE #689 squash `ddf6e70774bc1b3b03d1a4d8bccb614abbe15954`, CD53210342653 seis verdes, infra #886 `bdf02d1e64dd1b822ada6d2de72c5242127a78f0`. 10 focais no WASM LakeSnes com programa 65C816 original, P1/P2 e cinco Multitap, 12 botões por porta e soltura sem cruzamento; 2 Chromium, 2210/2210 UTC e paridade isolada 3673/3673. [Provas](contexto/e334-snes.md). Sem ROM/BIOS externa, sem afirmar dispositivo físico ou compatibilidade universal. E336/E337/E338 separados.

## Registro de execução E341 — Carga das salas (01/01/2027, 19h55 BRT)

Reserva #889, BE #275 squash `70e9754687da5175bf3897e4c4436fce7b885292`; Develop `1de33ef360153073a344a372dcc5a4d988767f28`, pipeline 53015649238 sete verdes, job real 51/51 serviço e 1437/1437 backend. 210 mil mensagens em 1207ms (1,21 ms/sala por segundo simulado); 56 mil concorrentes em 228ms, 100 salas abertas, 501ª rejeitada; FE atual 6/6 simulador. Infra #890 `b1afebf3932df3edec85855eb3ed1f7f7f101af3` [provas](contexto/e341-carga-salas.md). Sem carga externa, custo computacional do serviço conforme #275, não fatura nem rede física. E049/E343 separados.

## Registro parcial E335 — PS2 (01/01/2027, 20h02 BRT)

Reserva #882, FE #690 squash `c436e8f6dc54b58661616e77e3faced83f65e907`, CD53211819901 seis verdes; infra #893 `e75561fb8d6614add08bde0c682a22b78ec27300`. Boot real de homebrew original em dois perfis, MC0/MC1 isolados e quatro slots de estado nativo com retrocesso e reabertura. 2213/2213 UTC, TSC/lint0, paridade isolada 3676/3676. [Provas](contexto/e335-ps2.md). **Parcial**: interface Play! ainda não comprova segunda porta ou Multitap A-D; não concluir antes disso. Sem ROM/BIOS externa, sem teste físico.

## Registro parcial E343 — Playtest físico (01/01/2027, 20h10 BRT)

Reserva #897, [roteiro e matriz de pendências](contexto/e343-playtest-fisico.md). Kit real indisponível para ensaio no momento; plano de 20 min, 8 vagas, 3 reaberturas, dois controles, dois celulares, tablet, TV, calor e Bluetooth preparado. Não afirmar simulação como físico; etapa continua em andamento até a execução no kit.

## Registro de execução E337 — Compatibilidade online da emulação (01/01/2027, 20h20 BRT)

Reserva #885, FE #692 squash `20ee839f9aa1338594a2213cc889a19b33a4f438`, CD53214161020 seis verdes, infra #899 `03e818f20ae92f181ec12a02f1d07c202a585ddc`. PS2 explícito online incompatível e Solo preservado; SNES catálogo disponível sob flag, local/desativado indisponível. 5 focais, 18 Chromium UI simulados e 8 paridade, 2218/2218 UTC TSC/lint0 e paridade 3678/3678. [Provas](contexto/e337-emulacao-online.md). E334 determinismo real; E336/E343 físico e E338 matriz separados.

- **E338 (2027-01-01):** Matriz pública em Develop com CD verde, provas SNES/PS2 e limites de compatibilidade explícitos. Não confundir teste lógico com hardware físico. [Evidência](contexto/e338-matriz-emulacao.md).

- **E088 (2027-01-01):** Implementações de colisão, objetivos e HUD publicadas no Develop; P2 preservado, demais unidades e prova física seguem separadas. [Evidência](contexto/e088-caos-jogabilidade.md).

- **E090 (2027-01-01):** Modelos e materiais originais publicados, orçamento incremental e gzip verificados. O inventário integral de mídia E005 e FPS físico E089 não estão encerrados. [Provas](contexto/e090-caos-modelagem.md).

- **E091 (2027-01-01):** Câmera contínua, visibilidade do carro e animações vinculadas ao estado real publicadas. Preferências por conta preservadas, sem mudança de regras. [Provas](contexto/e091-caos-camera.md).


## Prioridade de controles globais e joystick — Nicolas, 01/01/2027 22h22 BRT

Pedido explícito: controles em todo NordTool, não apenas NordGames; hot-swap sem reiniciar; adaptação gamepad, touch, desktop; quantidade de jogadores e vínculos dinâmicos. Joystick com origem exata, clamped follow, zona livre, deadzone 12%, raio adaptativo, pointerId e guia discreto. Cobertura anterior E027/E028/E033/E035 e E031 era parcial e focada em jogos. Ampliação sem criar duplicatas nem renumerar 353 etapas; prioridade até as entregas de controle, depois retomar E339 (monitor local preservado) e E348/TODO anterior. Regras P2, privacidade e segurança dos joins permanecem. Físico separado da simulação.

- **E253 (2027-01-01):** Materiais, mesa torneada e cartas de Truco publicados com procedência e orçamento incremental/gzip verificados. Regras e mãos preservadas; E252 físico e E005 inventário integral separados. [Provas](contexto/e253-truco-modelos.md).
