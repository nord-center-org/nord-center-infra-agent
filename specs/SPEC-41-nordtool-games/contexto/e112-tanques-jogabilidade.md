# E112 — Tank war: correção de contato coincidente

E111 concluída por #567 e registro #571. P2 preserva a Develop. Base FE ad3921a, com regras, modos, identificação, Copa e saves preservados. Alteração restrita a contato exatamente coincidente; não altera distâncias normais, controle, IA, configuração, eventos ou placar.

## Prova local 31/12
- Reproduzi duas falhas com posições coincidentes antes da correção (centro e borda).
- Depois: 9/9 testes do módulo, incluindo centro, borda e canto, repetição determinística, vaga derrotada imóvel e nenhuma invasão de célula sólida.
- Matriz de semente 93: três arenas × dois modos × três níveis de bot × 1/3/8 vagas. 54/54 rodadas finalizadas, 54/54 estados finais idênticos à base sem a correção; todas as coordenadas finitas.
- Nenhuma mudança executável em outros jogos. Não representa aceite físico, rede ou publicação. Ainda serão conferidos CI, revisão, smoke e registro oficial.

Rollback: revert isolado deste PR, sem alteração de dados.

## Regressão e alcance

Frontend #560, head 95b03b42b458d6b82d2c05cabb5863e8ee290759: suite completa com TZ=UTC (como CI), 1817/1817; TypeScript e ESLint dos dois arquivos sem erros. A primeira execução no fuso BRT encontrou expectativa de data UTC já existente, repetição em UTC passou. Sem alteração em testes alheios.

A ficha propõe defesa cooperativa, campanha nova, respawn, especial e mira manual/segundo analógico; são divergências da Develop e permanecem propostas conforme P2, não são implementação escondida desta etapa. O aceite de entrada/8 vagas e a apresentação de câmera, HUD e modelo são tratados nas unidades próprias. Aguardando CI, revisão e publicação do #560.

### Motor real em navegador

Vite + Chromium WebGL headless, motor Tank war real via harness isolado, duas vagas humanas sobrepostas junto à borda, um tick e renderização. Desktop 1280×800, celular retrato 390×844, paisagem 800×390: 3/3 distância 1,5 após o tick, placar 2 vagas/180 s, sem overflow ou pageerror, zero canvas após destruir. A prova injeta estado sintético para reproduzir a falha e não usa API/sala real, não mede FPS físico. Capturas locais revisáveis; o diagnóstico visual anterior permanece em E111.
