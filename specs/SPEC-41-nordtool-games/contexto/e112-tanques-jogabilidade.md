# E112 — Tank war: correção de contato coincidente

E111 concluída por #567 e registro #571. P2 preserva a Develop. Base FE ad3921a, com regras, modos, identificação, Copa e saves preservados. Alteração restrita a contato exatamente coincidente; não altera distâncias normais, controle, IA, configuração, eventos ou placar.

## Prova local 31/12
- Reproduzi duas falhas com posições coincidentes antes da correção (centro e borda).
- Depois: 9/9 testes do módulo, incluindo centro, borda e canto, repetição determinística, vaga derrotada imóvel e nenhuma invasão de célula sólida.
- Matriz de semente 93: três arenas × dois modos × três níveis de bot × 1/3/8 vagas. 54/54 rodadas finalizadas, 54/54 estados finais idênticos à base sem a correção; todas as coordenadas finitas.
- Nenhuma mudança executável em outros jogos. Não representa aceite físico, rede ou publicação. Ainda serão conferidos CI, revisão, smoke e registro oficial.

Rollback: revert isolado deste PR, sem alteração de dados.
