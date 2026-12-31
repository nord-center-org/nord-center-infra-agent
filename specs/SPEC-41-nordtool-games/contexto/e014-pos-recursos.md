# E014 — Pós-processamento: recursos e recuperação (entrega parcial)

E014 já reservada. Retoma os dois commits 36362ee + 969654a, juntos alteram somente posNordRender.ts e teste. Os dois blobs originais de 73c8d93 são idênticos a Develop atual 209632ad e à candidata integral 53982de8 (#556). A comparação correta é com a base antes dos dois commits, não apenas com o pai do último; portanto a promoção pode preservar a paridade integral sem conflito desses arquivos.

Prova recuperada no Lugia 31/12 19h24: 6/6 focais, suite histórica 1744/1744, build/lint/orçamento verdes. Chromium/SwiftShader em desktop/retrato: oito ciclos de qualidade, 23 texturas estáveis após ciclos, quatro objetos preservados e sem pageerror. Falha Bokeh injetada em cada viewport: framebuffer/alvo, material, cor/alpha, viewport e scissor recuperados, pixel de fallback e próximo quadro iguais à referência (desktop [173,157,112,255]; retrato [149,135,91,255]), sem pageerror. Não é teste físico de FPS.

A melhoria reduz risco de travamento/recursos; ainda não cumpre a totalidade E014 (SSAO e meta 60 FPS aparelho físico). Manter em andamento e não contabilizar antes do aceite específico. CI/revisão da promoção exata e publicação necessárias. Sem alterar simulação/DDL.
