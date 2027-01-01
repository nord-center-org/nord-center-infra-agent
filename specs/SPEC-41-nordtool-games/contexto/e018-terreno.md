# E018 — Terreno e física (retomada)

E018 já reservada. Retoma dois commits cb6d2d8 + f8de815, juntos alteram somente terreno.ts e teste. Os blobs originais de 73c8d93 são iguais em Develop 209632ad e candidata integral #556. A promoção é compatível com a paridade quando mantidos os dois arquivos juntos. FastNoiseLite já pinado na base; sem dependências novas.

Validação recuperada 31/12 19h24: 13/13 focais (semente, interpolação, colisão, raio, navegação, rampa por normal, obstáculo fino, entradas inválidas e limite de amostras). Teste explícito prova que troca de aparência/decoração não muda colisão/navegação numéricas. Suite histórica 1746/1746, lint/build/orçamento verdes. Critério E018 não exige visual final dos jogos, e sim independência da colisão em relação à aparência. Aguardando promoção, CI/revisão atual e publicação. Nenhum custo, dados ou produção.

## Promoção e validação na base real — 31/12 21h00 BRT

FE #575 head `d32a00974b77591b358956ce3b25f1ddb489c824`, Codex sem apontamentos; Pipeline 53057523736, Documentação 53057523744, Limite 53057523682 verdes. Squash `20bd6179cb9797b088b944da3353a755c13ce490` no Develop. Revalidação no checkout desse merge: 13/13 focais UTC, inclusive troca de aparência/decoração mantém colisão e navegação numéricas, rejeição de malhas degeneradas/raios excessivos. O aceite numérico é distinto de qualidade visual dos jogos e de FPS físico. CD 53058350171 completo verde, inclusive job CD (Railway). O critério explícito E018 foi comprovado; conclusão formal via painel, sem declarar FPS físico ou remodelagem dos 33 jogos.
