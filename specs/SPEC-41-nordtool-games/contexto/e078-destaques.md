# E078 — Home com destaques (preparação parcial)

Base de integração frontend E077 8b9a373; candidato E078 ebf7bacf94c920c1f2dc8f39c55458e63d8a514f, branch test-spec-41-e078-destaques-prep. Não integrado ao Develop: depende da fila anterior e do gate E005/RN-01 antes de disponibilizar mídia.

## Entrega verificada
- Carrossel inclui todos os jogos nativos visíveis e disponíveis, preserva a curadoria inicial e não expõe jogos ocultos. Seleção compacta, ficha secundária e Jogar agora acionam o fluxo já existente da sala, não pulam a confirmação de anfitrião.
- A capa é o fallback. Somente prévia do destaque ativo, visível na janela e com movimento permitido pode carregar; falha de arquivo, aba oculta, rolagem ou movimento reduzido não mantêm reprodução. Manifesto vazio até auditoria dos ativos; não há vídeos distribuídos.
- Navegação BrowserRouter antes do render reproduzia cancelamento prematuro da sala: corrigido aguardando URL confirmada. Review independente identificou risco de apagar checkpoint de Bombardeio com preferência de campanha; clique rápido e retry agora usam modo padrão no caso, sem modificar campanha explícita ou Modo Tela.

## Provas
- Chromium local com API/WS simulados: desktop 1280×800, 1 clique, 1 POST, 1 conexão, fase emPartida=true e checkpoint 4 intacto. Mobile 390×844 após HTTP503 simulado: retry explícito, 2 POSTs totais (1 falhou), 1 conexão, fase emPartida=true, checkpoint 4 intacto. Zero pageerrors. No caso feliz original, mobile 1 POST/1 WS. Não é prova de tempo/latência do servidor real.
- Prévia local WebM autoral: 3/3 normal (carrega, roda muda, desmonta fora de vista e volta; 2 pedidos com remontagem), reduzido (0 pedidos), arquivo ausente (1 pedido, capa). Zero pageerrors.
- Lint 0 erros, 10 avisos preexistentes; build, orçamento JS/CSS e suite completa 1747/1747; Gitleaks 0. Re-review independente sem P1/P2.
- Captura experimental do motor real: 8 jogos (Kart, Bombardeio, Four Colors, Splef, Cozinha, Micro, 1945, Espaço), 480×270/20 FPS/2 s, exclusivamente vídeo sem áudio, movimento detectado, sem pageerrors. Kart mostrou seleção na primeira tentativa e depois saiu da pista; rejeitado para promoção. Micro/Caos all-bot também ainda não atendem à qualidade visual pretendida. Não publicar como teaser final. Não usar material de Wilddraw parcial.

## Aceite restante
Preparar cada jogo na versão aprovada; capturar gameplay representativo com boa composição, sem menus, nomes reais ou áudio protegido. Conferir um por um e rejeitar amostras de baixa qualidade. Gate E005 integrado, manifesto oficial com hash/bytes/licença/origem/comando/cache/fallback e orçamento RN-01; sem mídia externa. Testar mídia de todos os jogos em dispositivos reais, confirmar clique único após integração e só então concluir E078. Wilddraw requer integração integral 120/120. Sem custos, mudança de produção ou publicação parcial.