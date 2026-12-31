# E012 — Prova do renderizador comum NordRender

A implementação entrou na consolidação frontend [#481](https://github.com/nord-center-org/nord-tool-frontend/pull/481), merge `a2fa7c3d3134799dfbeaa9ee42e1b56dd799f48c`. Revalidada na base Develop `73c8d93`: `src/react-app/components/games/render/nordRender.ts` e `cenaTesteNordRender.ts` sem alterações em relação à candidata auditada. A E012 não promete que todos os 33 jogos já foram migrados ao kit; isso fica nas unidades de cada jogo.

## Aceite de código e navegador

- `criarCenaTesteNordRender` chama somente `criarNordRender` para criar o renderer; chão e três volumes são da cena, câmera em perspectiva, luz e câmara configuradas no mesmo objeto. `configurarRenderer` usa `SRGBColorSpace`, `ACESFilmicToneMapping`, `PCFSoftShadowMap`. A resolução adapta o buffer, não a área visível.
- `node --test src/react-app/components/games/render/nordRender.test.ts`: 7/7, incluindo orçamento de pixels, lado máximo, adaptação por tempo de quadro, fallback quando WebGL não existe, descarte e contexto perdido/restaurado.
- Chromium headless WebGL 2, ANGLE SwiftShader (render real do navegador por software, não GTX física ou POCO). Uma cena/canvas, cinco quadros/presets desenhados na pré-auditoria, e perda/restauração real via `WEBGL_lose_context` na prova E012. Nenhum `pageerror`.

| Viewport lógico | Canvas antes/depois destruir | Cor / tone / shadow | Contexto | Aspecto |
|---|---|---|---|---|
| Desktop 1366×768 | 1 / 0 | sRGB / ACES enum 4 / sombra suave enum 1, ativada | perda bloqueia desenho; restauração volta a desenhar | 1,7786 |
| Mobile simulado 390×844 | 1 / 0 | mesmos valores | mesma prova | 0,4621 |

Sem WebGL (getContext webgl/webgl2 desativado), a mesma fábrica retorna `null` em vez de travar. Isso permite ao consumidor usar fallback; não afirma jogo 3D físico sem WebGL. Capturas geradas na QA local, em GameDev/_tmp/spec41-nordrender-preaudit:

- `desktop-meioDia.png` SHA-256 a8d8187256fb3d48d130850653f15c151c88840fbb746497b7a85919dcad6338.
- `mobile-meioDia.png` SHA-256 e26a1c8738b223f93e7908329c15431fdc0ea8d0ed77bc3789845372658b3343.

## Reproduzir a cena

No checkout exato do frontend, iniciar Vite com API de QA, abrir uma página de teste isolada de 1366×768 ou 390×844 e, no módulo de prova, importar `criarCenaTesteNordRender` de `src/react-app/components/games/render/cenaTesteNordRender.ts`. Criar uma cena, anexar `nord.tela`, chamar `quadro(largura, altura, 16)` e verificar canvas, `renderer.outputColorSpace`, `renderer.toneMapping`, `renderer.shadowMap.enabled` e aspect. Para testar perda, usar extensão `WEBGL_lose_context`, esperar evento e chamar `desenhar` (false); após pequeno intervalo restaurar e esperar evento, chamar `quadro` (true); `destruir` remove o canvas. Não medir FPS físico pelo SwiftShader.

## Limites e achados encaminhados

A mesma pré-auditoria reproduziu vazamento de sombras ao trocar preset e noite quase preta (E015), e vazamento de recursos ao alternar pós (E014). Não foram escondidos pelo aceite do renderer: correções separadas estão reservadas, pós-processamento/AO/60 FPS POCO e qualidade no aparelho real ainda não aceitos. O escopo E012 é a fábrica comum, cor/sombras/resolução e ciclo de vida do renderer.
