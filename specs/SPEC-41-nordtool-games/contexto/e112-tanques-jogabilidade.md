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

## Integração e publicação

Frontend #560 mesclado em `e1f572b1ee7dbe1a14ca86bba98f34c2eb660202`. Pipeline de push [53040955430](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53040955430) completo verde, CD registrou checkout exato e Deploy complete às 18h32 BRT. Smoke público 18h47: rota de jogos, app principal, Games e chunk `motorTanques-BrBqDVF7.js` responderam HTTP 200; JavaScript entregue contém a separação coincidente determinística (eixos, teste de espaço e fallback) introduzida no #560, confirmando a alteração publicada. Não é teste autenticado ou rede física. Aceite E112 diz respeito à jogabilidade compatível da ficha, não à aceitação física E117/E118.
