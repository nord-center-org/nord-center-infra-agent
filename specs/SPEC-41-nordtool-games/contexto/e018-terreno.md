# E018 — Terreno e física (retomada)

E018 já reservada. Retoma dois commits cb6d2d8 + f8de815, juntos alteram somente terreno.ts e teste. Os blobs originais de 73c8d93 são iguais em Develop 209632ad e candidata integral #556. A promoção é compatível com a paridade quando mantidos os dois arquivos juntos. FastNoiseLite já pinado na base; sem dependências novas.

Validação recuperada 31/12 19h24: 13/13 focais (semente, interpolação, colisão, raio, navegação, rampa por normal, obstáculo fino, entradas inválidas e limite de amostras). Teste explícito prova que troca de aparência/decoração não muda colisão/navegação numéricas. Suite histórica 1746/1746, lint/build/orçamento verdes. Critério E018 não exige visual final dos jogos, e sim independência da colisão em relação à aparência. Aguardando promoção, CI/revisão atual e publicação. Nenhum custo, dados ou produção.
