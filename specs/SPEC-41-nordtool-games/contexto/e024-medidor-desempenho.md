# E024 — Evidência do medidor (parcial)

O módulo `medidorDesempenho.ts` está na consolidação frontend #481, Develop a2fa7c3, revalidado na base 73c8d93. Não transmite telemetria; mede os últimos 120 dt válidos em aba visível e expõe FPS, p95, chamadas, triângulos, geometrias, texturas e travadas. `?medir=1` só ativa o overlay em teste. No uso normal, não cria painel nem registra frames.

31/12/2026 02h11 BRT: Chromium headless WebGL2 ANGLE SwiftShader, PC Lugia, na cena compartilhada com a candidata E022 (duas áreas durante transição, 54 quadros, temporização de requestAnimationFrame real). Não é medição de GPU física nem telefone físico.

| Ambiente | FPS observado (software) | p95 ms | Draw calls | Triângulos | Overlay |
|---|---:|---:|---:|---:|---|
| Desktop lógico 640×480 | 32 | 46,6 | 14 | 4286 | 448..634 × 6..55,25 |
| Mobile simulado 390×844 | 29 | 39,4 | 13 | 4274 | 198..384 × 6..55,25 |

Sem pageerror ou travada >=250 ms, números visíveis, overlay e canvas removidos após destruição (0 restantes). Não usar estes fps para aceitar 60 FPS no POCO ou desempenho dos jogos. Capturas D:/GameDev/_tmp/spec41-e022-e024-browser/*-depois-medidor.png; prova local `spec41-e022-e024-browser.cjs`. A E024 segue aberta até a evidência em aparelho físico e confirmação do uso no kit/piloto da base publicada.