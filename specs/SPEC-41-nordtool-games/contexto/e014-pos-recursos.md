# E014 — Pós-processamento: recursos e recuperação (entrega parcial)

E014 já reservada. Retoma os dois commits 36362ee + 969654a, juntos alteram somente posNordRender.ts e teste. Os dois blobs originais de 73c8d93 são idênticos a Develop atual 209632ad e à candidata integral 53982de8 (#556). A comparação correta é com a base antes dos dois commits, não apenas com o pai do último; portanto a promoção pode preservar a paridade integral sem conflito desses arquivos.

Prova recuperada no Lugia 31/12 19h24: 6/6 focais, suite histórica 1744/1744, build/lint/orçamento verdes. Chromium/SwiftShader em desktop/retrato: oito ciclos de qualidade, 23 texturas estáveis após ciclos, quatro objetos preservados e sem pageerror. Falha Bokeh injetada em cada viewport: framebuffer/alvo, material, cor/alpha, viewport e scissor recuperados, pixel de fallback e próximo quadro iguais à referência (desktop [173,157,112,255]; retrato [149,135,91,255]), sem pageerror. Não é teste físico de FPS.

A melhoria reduz risco de travamento/recursos; ainda não cumpre a totalidade E014 (SSAO e meta 60 FPS aparelho físico). Manter em andamento e não contabilizar antes do aceite específico. CI/revisão da promoção exata e publicação necessárias. Sem alterar simulação/DDL.

## Promoção parcial — 31/12 20h54 BRT

FE #572, head `c3c9a42f378555eb9aa85f4b90eb623efab9b53d`, revisão Codex exata sem apontamentos; Documentação 53056441671, Limite de linhas 53056441672, Pipeline 53056441705 completos verdes. Squash `81b3080f208776174784aaad73db1c7eb4a6d461` no Develop. Pipeline push 53057497704 completo verde, CD Railway concluído. O lote está publicado, mas E014 segue **em andamento**: SSAO e meta de 60 FPS físico ainda pendentes. Sem alteração do painel de etapas concluídas; simulação não substitui aparelho físico.
