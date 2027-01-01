# E153 — Bombardeio: base e direção (Somente Estética)

Reserva [#646](https://github.com/nord-center-org/nord-center-infra-agent/pull/646) integrada `d916c5cec1c6ebc02201a2c2ff3c6782e0448bba`. Diagnóstico do jogo `bombas` no frontend Develop `1d68360f81b2a4b622398fcc73bca2ce7d76901c`; nenhuma alteração executável. Não é o checklist Naval War: seguir o acréscimo Bombardeio em E159. Preservar a versão efetiva 2.5D com fallback 2D, regras e modos vigentes, sem reabrir balanceamento ou copiar IP de jogos de referência.

## Contrato congelado
- Sobrevivência, Times, Caça às Moedas e Campanha; solo desafio de caixas/moedas; 1–8 vagas, 15×13 até 4 e 17×15 de 5–8; pilares fixos, caixas quebráveis, cruz que para no pilar e primeira caixa, reação em cadeia no mesmo passo. Pavio 150 ticks (2,5s) e avisos da morte súbita 48 ticks; curva antecipada, diagonal sem ganho de velocidade, saída/retorno de bomba, revanche na borda e cooldown, vida extra/entrada Start e montarias originais.
- Campanha três regiões fábrica/gelo/vulcão, 9 fases, 3 chefes com vida 4/6/8, portal só após todos inimigos, reserva de vidas e checkpoint. Quatro espécies normais + chefes. Itens e moedas existentes preservados (inclusive ovo); não substituir modelo nem renomear IDs.
- Blobs baseline: motor `2309a58a38c5eebeb8d3d84b2502b1bb8389072a`, cena `035708199655eee23845ff2b5e5565e80e951234`, desenho `e00343dcdd4bc3300443c482acb9f2dd5d8b9d97`, campanha `0a8609fffe2720c3bafa9480bf0ddf865b2823df`, teste `65ca1cd52271c2fb8eb19604cbb86f2d8f0a8ff7`: iguais ao pin. Motor de regras bombas.ts Develop e histórico `af496239678d3b56df921a65590606829eead9d4`, pin `6ab897e27aaf2bdd241b873530db530b180f9ed9` divergente: não alterar nem repinar nesta frente estética.

## Direção e lacunas reproduzidas
1. Iluminação 3D muito clara, piso/caixa/pilar pouco separados em comparação com fallback; cap fixo de DPR e após perda WebGL há fallback 2D mas não retorna 3D (3/3 recuperações permaneceram 2D sem mudar estado). E154: NordRender e perfis, sombra/recorte, fábrica metal/âmbar, gelo azul mineral/recorte frio, vulcão rubro/brasa; manter leitura da cruz e avisos, clarão de explosão ligado aos eventos existentes, sem mudar ocupação de casas.
2. Três mapas na mesma semente têm a mesma distribuição lógica, mas aparência principalmente paleta; modelos de cenário/chefes e material/ícones mais distinguíveis E155, identidade original, sem asset distribuído antes gate de procedência. Câmera retrato deixa board pequeno no centro e grande faixa vazia; E156 melhorar enquadramento sem ocultar casa/participante/perigo. Manter braços/pés/revanche/contato com chão conforme animador atual; reduzir movimento respeitado quando integrado.
3. Rótulo de jogador P1 no HUD (reproduzido em 3 modos com nomes QA), P1/P2 nos sprites e na cena, e texto de morte por índice, contrariando pedido comum de nomes reais. E156 / E158 usar nome de vaga sanitizado, homônimos separados, sem expor e-mail; não mudar identificador de jogo nem estrutura de sala. Checkpoint campanha está em chave de armazenamento própria histórica; não reestruturar save nesta unidade, E158–160 conferem retomada/conta/rede. Sem alterar a campanha/solos.
4. A prova natural automatizada dos bots de CPU médios encerrou 27/27 (solo 6 vitórias, três derrotas todas Caça às Moedas; não prova equilíbrio humano nem necessidade de alterar regras). O foco é estética; qualquer outra divergência fica registrada, não aplicada.

## Aceite da base
38/38 testes originais focais verdes no Develop (pavio, cadeia, curva, diagonal, rodada, modos, campanha, montarias e revanche), 27/27 partidas naturais de bot (3 mapas × 3 modos × 1/4/8), 3714 explosões, 1428 caixas, 162 mortes; coordenadas finitas, tabuleiro íntegro. Replay 3600 igual. Campanha fixture 9/9, 3/3 chefes, 8/8 portais; entrada gastou 1 vida e vitória sintética com inimigos zerados (não vitória natural). [Matriz](provas-e153-base/matriz.txt), [ensaio](provas-e153-base/ensaio-matriz.txt) (texto do harness executado na raiz FE com `node --experimental-strip-types qa-e153-matrix.ts`).
Motor Chromium real: três pares GPU/2D (fábrica/sobrevivência, gelo/times, vulcão/moedas), 8 vagas, 240 ticks ativos mesma semente, estado inicial/final exatamente iguais, 18 resizes; três perdas sem mudar estado, retorno GPU não ocorre. Três fases dos chefes (3,6,9) rodadas 180 ticks e 9 resizes adicionais, zero pageerror e teardown. [Arenas 3D/2D](provas-e153-base/arena-comparacao.jpg), [chefes](provas-e153-base/campanha-comparacao.jpg). Resultado visual inspecionado; não é QA de rede/física, essas provas permanecem E158–160.
```text
perda/restauração fabrica visual após retorno 2d
fabrica sobrevivencia 3d 239505 c5fdb967676ec721b067731f18962033f5ce9c961ccc9e1a2ff8cef2c2fb70f8 240 ticks, 3 resizes, HUD P1/revanche
fabrica sobrevivencia 2d 145065 d2109fdd0577b377ac709eee397a7c390d6f203c396c6ce1dc044fa6ae091a69 240 ticks, 3 resizes, HUD P1/revanche
estado igual início/fim fabrica
perda/restauração gelo visual após retorno 2d
gelo times 3d 233368 c844f85bc81dadd1bcef2bbda64c61c3bf9e632f07fe396368f24459fc101184 240 ticks, 3 resizes, HUD P1/revanche
gelo times 2d 146523 08cefdd91c963560ce8094c15da7ded2cb85ba531dd7333c269cfec6b9d8aa1e 240 ticks, 3 resizes, HUD P1/revanche
estado igual início/fim gelo
perda/restauração vulcao visual após retorno 2d
vulcao moedas 3d 238731 d1b629c1b20e1462dd98b37d5272f29d0a14ea9a611308b95f55156e5b5354c2 240 ticks, 3 resizes, HUD P1/revanche
vulcao moedas 2d 144693 01dab8300bbbc30f34905e018448be80e9d93ae86c8f401bcdd0389ebaac5337 240 ticks, 3 resizes, HUD P1/revanche
estado igual início/fim vulcao
campanha 3 fabrica 222658 0f95480b0b623a068be21765d00b99f4ec013baa54bbc34fba0dedae4426b9b0 180 ticks, 3 resizes
campanha 6 gelo 212134 7303259e7be3015e68b80b3d2e9b83569334161132f337f34b597948b47cb729 180 ticks, 3 resizes
campanha 9 vulcao 219058 7ec9791be22db7e76fd7ed9d0e9db32f197bd24701e54b09d6b32ccbd0b12d46 180 ticks, 3 resizes
```
