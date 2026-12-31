# E081 — Tutorial de 15 segundos (preparação parcial)

Reserva #496 integrada. Candidato FE 52abc324f6d113ee40325b840dc04b21d8b2b17b, branch test-spec-41-e081-tutorial-prep, base canônica 73c8d93023fd3e17d6553ad85a02884641c6c6c0.

## Verificado
- Demonstrações ilustradas originais, três etapas de 5 s, Nord Kart (curva/freio, drift, item) e Four Colors (combinação, descarte/compra, ÚLTIMA). Teclas padrão e controles/touch indicados; nenhuma música/asset externo. Acessos no menu e controle entre partidas, pausa/repetição/etapas manuais, sair imediato, movimento reduzido respeitado e tempo suspenso em aba oculta.
- Review apontou captura de ações no controle remoto durante leitura. Corrigido: modal sem atalhos, menus não leem gamepad ao fundo, loop remoto mantém heartbeat neutro e só reativa depois de soltura; teclado repetido sem keydown original descartado. Anfitrião não é pausado; início de contagem fecha a lição do convidado.
- Chromium desktop 1280×800 Kart: ciclo completo, pausa/reprodução e repetir; mobile 390×844 Four Colors: redução de movimento sem animação, navegação manual. Gamepad simulado em menus não abriu sala. Controle mobile simulado API/WS: abre e repete via QR/link, contagem do anfitrião encerra tutorial. Z/P/setas e A/Start mantidos durante lição e até após fechamento não enviam ação/pausa; soltura e nova tecla enviam entrada normalmente. Sem pageerrors e sem overflow. Não é teste de hardware físico.
- 4/4 focais, 1745/1745 regressão completa; lint 0 erros/10 avisos preexistentes; build/orçamento/Gitleaks0; re-review aprovado sem P1/P2.

## Aceite restante
Wilddraw excluído do novo acesso até integração integral 120/120. Adaptar a lição ao motor e comandos finais (não usar os antigos), confirmar os três pilotos integrados, tablet/PC/celular/gamepad reais e fluxo online sem interferência; então concluir. Não afirmar tutorial em 33 jogos ou validação física.