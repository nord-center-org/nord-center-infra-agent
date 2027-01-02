# E035 — Preferências e acessibilidade

Candidato frontend: `089a6e72fe6d2acb48bbf259ec6c88e73eff542b` (tree `382d6b0e94f308aae5a06bdc1fd0dffc80d1571f`), base Develop `91578dbff21419e108f8313c051f1f848462d7e5`. Dezesseis blobs conferidos com a implementação local; os caminhos não se sobrepunham à atualização E004. [Frontend #745](https://github.com/nord-center-org/nord-tool-frontend/pull/745) mesclado e publicado. Rebase disjunto sobre #744: head exato `692eb2bdc8291f521784c5e52c69cabf0dc83609`, tree `239ac09f06d12fd3d0ba3032ccfe42a75ddf82e2`; os16 blobs testados permaneceram idênticos. Reexecução no head final: 2.329/2.329 testes UTC; CI 53291502718, 53291502655 e 53291502615 verdes, Codex sem apontamentos nesse SHA. CD anterior #744 6/6. Merge Develop `89c1b271703b50aa153465c4b3253f03b4d60221`; [CD pós-merge 53292886588](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53292886588) 6/6 incluindo Railway, confirmado 08h54 BRT. Não houve login real no Develop.

## Contrato
- Volume mestre, mudo, escala, três volumes (música / efeitos / interface), texto ampliado, paleta com símbolos, menos movimento e clarões, vibração da conta. Chaves por titular no armazenamento deste navegador; qualidade gráfica e calibração física continuam por aparelho. Não sincroniza configurações para outro dispositivo automaticamente.
- Legado sem titular pertence apenas ao visitante; troca de conta não importa configurações alheias. Evento storage atualiza cache mesmo quando uma conta está temporariamente sem assinantes; callbacks obsoletos não gravam em outra conta. Sem armazenamento, preferências valem na sessão.
- Aplicação no HUD compartilhado, espelho, controle remoto e pilotagem Bombardeio; vibração respeita as duas permissões. Menos clarões não remove informação de combate. Ajuste de volume não reabre mestre silenciado.
- Preserva navegação de abas existente, controle flutuante e hot-swap da E027; nenhuma mudança em regras de jogo, saves, ranking nem backend.

## Prova local
2328/2328 testes UTC na implementação inicial; **2329/2329 no head exato 089a6e72 e build verde** após overlay E004 disjunto. TypeScript app/node e lint dos arquivos alterados verdes. Teste de módulo e áudio: 12 focais.
- Tank war real no Chromium mobile simulado 390×844: oito vagas fictícias; A volume45/música20/efeitos55/interface80, mudo, texto14px, símbolos e deuteranopia, menos movimento/clarões e sem vibração; B defaults e depois90/70; A restaurada ao alternar e recarregar; visitante neutro. PC 1280×800 em novo contexto não herda dados A. Sem erro JS ou externas. Ver resultado.txt.
- Painel de emulador em segunda aba atualiza volume da conta que estava sem subscrição na arena (60%, resultado cross-tab.txt). Zero erros/externas.
- Bombardeio motor real qualidade Alta: máximo de clarões luminosos antes 1, depois 0 durante 23 amostras, qualidade continua Alta; veja efeitos.txt e capturas. Não é teste de FPS ou cobertura de todos os efeitos de todos os jogos.
- Tank war mobile: gesto touch CDP no joystick, API vibrate simulada com chamadas de direção A/B/A = 0/2/0; troca de conta sem reinício; zero erros/externas. Veja vibracao.txt. Não é vibração física.
- Contas, nomes e participantes são fixtures, não dados reais. Sem acesso a Railway autenticado, sem telemetria externa.

## Reproduzir
Copiar qa-e035.html/tsx temporariamente para a raiz do frontend no commit acima, sem versionar no código. Instalar dependências usuais e playwright-core + @sparticuz/chromium numa pasta de runner; copiar e035*.mjs para ela. Criar /tmp/e035-proof; executar Vite em 127.0.0.1:4190 e rodar os quatro scripts Node. As capturas são geradas só na QA; o navegador é simulado, não aparelho físico. Limpar os harnesses após execução.
