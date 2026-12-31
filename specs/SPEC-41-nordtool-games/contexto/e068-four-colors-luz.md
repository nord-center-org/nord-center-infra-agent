# E068 — Four Colors: luz e clima (candidato local)

Reserva #491 integrada. Candidato frontend 0555108d0cbc1c66a9f5595cc83770af14395bef, branch test-spec-41-e068-four-colors-luz-prep, base 73c8d93. **Não publicado nem concluído**.

## Implementação
Três presets autorais de iluminação Canvas2D: foco elíptico de pendente (feltro quente, neon violeta/ciano, madeira âmbar), penumbra periférica e rebote por qualidade. Fundo assado uma vez por dimensão/perfil; não usa pós-processamento por frame nem novos assets. Perfis baixa/média/alta/ultra usam política NordRender (retiram reflexo/sombra antes de conteúdo); escolha manual salva é lida, fallback por medição local sem gravar preferência 3D. Primeiro quadro após aba oculta descartado, listener removido. Cartas, jogadores, regras, slots e hitboxes não mudam.

## Prova controlada
Semente QA93, motor real, três mesas × três viewports (390×844, 800×360, 1280×800) no mesmo computador. Antes/depois 9/9 por matriz; quatro capturas em momentos da abertura. Antes p95 RAF 16,7–16,8 ms; depois 16,8 ms. CPU mediana 1,2–1,3 ms antes, 1,1–1,5 ms depois. Nenhum pageerror; mesma mão/estado. Capturas de teste (SHA-256 data URL canvas):
- Feltro 390×844 final: antes 3405262e7e95dccda9ceb8a927d221668024dd77664acf3b7468da14a1a553a8; depois 37da8d68f1fe62cfc4f0d176c22bb55c796149df7de450e7b9061f886e5dbc92.
- Neon 390×844 depois 02db2fb44448b06a18cc593386b30cadc78b7bc6e205697ad69327245a557e58.
- Madeira 390×844 depois 3ded82230a577f3b93ef771894284bbb5181aad1de51115928bbe1a6830b1f39.

Cinco cenários de qualidade: quatro escolhas manuais produzem pixels distintos sem mudar quadro serializado da partida. Automático com 50 ms injetados reduz para baixa e não grava a preferência global. 35/35 focais; lint, build, orçamento e 1744/1744 suíte final, Gitleaks zero, revisão independente sem P1/P2.

## Pendências
Fila FE #496, revisão CI e merge humano antes de publicar; prova real nos três aparelhos, qualidade/contraste sob condições reais. Não declarar 60 FPS físico a partir de viewport simulado. E069–E074 dependem da conclusão real.
