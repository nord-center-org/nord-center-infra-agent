# E348 — Operação contínua: parte 1 (candidato de relato manual)

Reserva #913 já integrada. FE #704 head `2392556a40024f3e2e52ac72ae60e39b398e85d3`, base `c73bdc676c20c67a5481a17172afd7cd42ac0518`; cinco blobs de E348 intocados no rebase, alterações Android #703 preservadas. PR/CD aguardam integração.

A ficha de jogo da biblioteca expõe relato local voluntário, categorias desempenho, reconexão, falha e jogabilidade, prévia JSON da estrutura restrita e cópia explícita (fallback manual). ID canônico, sem identificadores de pessoa, sala, URL, mensagens de erro ou texto livre; nada enviado/armazenado. Não coleta desempenho real nesta tela; campo métricas null. O utilitário aceita agregados estritamente validados se o futuro chamador comprovar consentimento válido e jogo correspondente; sem consentimento, outro jogo ou schema inválido não inclui métricas. Não habilita coleta online. [2256/2256 e rebase 2257/2257, TSC app/node/lint0](provas-e348-feedback/suite.txt); [fixture real Chromium](provas-e348-feedback/browser.txt) 1280×720 e 390×844: render de FichaJogo/FeedbackJogo, categoria, JSON, clipboard simulado permitido/negado, seleção manual, zero pageerror. Não é teste físico, SAC nem biblioteca completa autenticada. [Harness](provas-e348-feedback/harness.txt), [runner](provas-e348-feedback/runner.txt), [HTML](provas-e348-feedback/fixture-html.txt).

## Procedimento de triagem (próxima parte)

- Receber relato **somente quando a pessoa escolher compartilhar**. Não assinar/conservar dados de conta, sala, URL, token, stack, IP, texto cru ou identificador do aparelho.
- Confirmar sintoma em versão publicada com jogo, versão pública, categoria e reprodução sanitizados; relato não prova regressão. Comparar com aceite anterior e mesma condição/seed. Separar bug confirmado, alteração de regra P2 e falta de teste físico.
- Regressão confirmada: marcar o **aceite operacional** como reaberto e abrir issue de reparo com link para etapa/PR publicado, reprodução, evidência mínima, reversão e critério de fechamento. Preservar etapa histórica e seu PR: policies/specs.md proíbe reabrir etapa concluída no painel; nova correção segue etapa nova conforme política. Não alterar proteções ou contar novamente a anterior. Retestar e vincular fix/CD para fechar a issue.
- E339 permanece separada: monitoramento real e painel de FPS, carga e queda com opt-in por conta, sem PII; versão publicada verificável e coleta real, deduplicação e revogação. Não criar migração/serviço/custo nem ativar coleta sem prova do fluxo e backup. Não substituir dados reais por informações inventadas.

E348 **não concluída**: falta provar monitoramento de eventos reais, triagem/reabertura operacional e conserto. Nenhum relato sintético enviado como problema real.
