# E040 — Convite, parte autenticada (não conclui E040)

Candidato test-only [52278db](https://github.com/nord-center-org/nord-tool-frontend/tree/test-spec-41-e040-rebase-20270102) árvore f005bdd813b5dd3d7aaa8aa1f16d8bba7359a050 sobre E038. O mesmo código de quatro letras e link do QR são oferecidos em Modo Tela e painel Bombardeio; ações explícitas compartilhar/copiar/WhatsApp (link apenas). Protege cancelamento e oferece seleção manual se clipboard não disponível. 2348/2348 testes, build verde. App local real: compartilhar capturado via mock, copiar e fallback/cancelamento, link WhatsApp verificado sem abrir ou enviar, convidado com conta entra em uma navegação, sem conta redirecionado ao login, zero telemetria/erros/rede externa. Não autoriza convidado anônimo: bilhete de convidado restrito no backend ainda necessário, sem abrir rotas protegidas. Não conclui E040; só parte autenticada.

Reprodução: build do candidato em /tmp/nordgames/e038/dist, dependências playwright-core, @sparticuz/chromium, ws; criar /tmp/e040-proof; executar e040-full.mjs (fixture loopback 4190).

## Publicação

Frontend [#754](https://github.com/nord-center-org/nord-tool-frontend/pull/754) mesclado em Develop no squash `036233311b8efc524f2b5f7523dbb4fc492b8b61` (head revisado `f4d9da14cf0fdc236498003eebe27e60d450a290`, árvore idêntica). Pipeline PR 53304582615, docs 53304582545 e linhas 53304582585 concluídos com sucesso; Codex sem apontamentos no SHA exato. [CD 53305272662](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53305272662) 6/6 inclusive Railway confirmado 02/01/2027. Parte autenticada publicada; não conclui E040 nem estende acesso anônimo.
