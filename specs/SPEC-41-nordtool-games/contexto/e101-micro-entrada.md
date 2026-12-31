# E101 — Nord Grand Prix: entrada e sala (registro parcial)

Reserva #519 integrada em `2fe08c321b24e1bc4cda626887118738900f4cfe`. Candidato frontend `4e5a5120f2dd968e19b1f63e9729dbbd6d15f953` na branch `test-spec-41-e101-micro-entrada-prep`, dependência NordInput E027 `2be351e998d7dc6f9d20313ebd8560a20b6c2331`. Candidato backend `e19288d`. Não publicados no Develop como conjunto; não concluir a etapa.

- Perfil de corrida exclusivo do MicroPistas/Carreira/GamesControle, LT/RT standard .08–1 proporcional, freio prioritário, stick esquerdo contínuo; stick direito ignorado; controles genéricos sem chutar gatilhos. HUD por vaga sem sobrepor botão de configuração.
- Checkpoints antiatalho exigem cruzar segmento real dentro do asfalto. Varredura reproduziu 893 casos incorretos na base; corrigidos. Matriz 40 corridas reais do motor (20 pistas × voltas/Copa), 8 bots, estado final e hashes idênticos ao candidato anterior em 40/40. Não significa teste de oito aparelhos físicos.
- Chromium 2/2, voltas/Copa, oito entradas independentes (teclado, dois gamepads sintéticos, toque, cinco vagas remotas), gatilhos e stick, timeout neutro, espelho da vaga 5, HUD e nomes 8, zero pageerror. Controles físicos não comprovados.
- Relay local usando componentes GamesControle/ClienteSala/Transmissor, API/mock QA, 2/2: voltas 18 quadros/10 relay, máximo 3670 B; Copa 21/11, máximo 3666 B; gatilhos proporcionais na vaga remota, recuperação neutra, erros 0. Backend unitários e teste WebSocket Tomcat real local 64/64. Sem teste online público/latência física.
- Gate FE checkout limpo 1783/1783, 53 focais; lint/build/budget/Gitleaks verdes, sem alteração Caddyfile. Backend 64/64 focais. Integração das dependências E096–E100/E027 e branches em sequência ainda necessária. E102 exige 5 capturas, corrida completa, save/retomar, aparelho físico e aceite Nicolas; não preencher FPS celular ou afirmar publicação a partir desta prova.
- Rollback previsto: revert dos PRs isolados após integração, sem perder saves; não executado.

## Capturas verificadas no ambiente QA

- [local-copa-guest](e101-micro-provas/local-copa-guest.png) · SHA-256 5e5a08d2c0fa91cc3ac4b8de7678f097175cb3c1200502e12aaee2021280ee09
- [local-copa-host](e101-micro-provas/local-copa-host.png) · SHA-256 a2e4e89e68bd21c4934c675543fa5443195c5ccd26ca6d538c8fbb0bf53472da
- [local-voltas-guest](e101-micro-provas/local-voltas-guest.png) · SHA-256 bdb55321f2014df962122d92392c4d8678c0020005b67ce8775ff88a9671d241
- [local-voltas-host](e101-micro-provas/local-voltas-host.png) · SHA-256 e4d162faf3dbdbe1beaa1e89bc9b153b08b562b6c4c7c79b8f87642a8329c17b
- [relay-copa-guest](e101-micro-provas/relay-copa-guest.png) · SHA-256 72993137e0ee9fa7fc34d4b792a1d21c9056c53726583c4f5f968ab30332dddf
- [relay-voltas-guest](e101-micro-provas/relay-voltas-guest.png) · SHA-256 a905c8299ec8149e4afe8158885ad7f78f9091797364da99b3226d361f271fd5
