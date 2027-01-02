# E041 — candidato frontend

[Branch test-only](https://github.com/nord-center-org/nord-tool-frontend/tree/test-spec-41-e041-rebase-20270102) head b7cb09caaa4fdcbc16d1fa0b3e3089ac0c0a77d0 árvore e8a20b9d8a079d7220c637a7110092cc0a309329, sobre E040 e E038. Build real, 2351/2351 UTC, lint 0 erros 10 avisos anteriores. App desktop e mobile, filtro busca/modo/versão/ocupação, recusa de versão desconhecida, sala privada/host offline omitidos, nome de login oculto. Ingresso direto do celular pela lista, código QAT4 e Conectado, zero telemetria/erros/externas. Fixture REST/WS, não hardware e não latência da sala (apenas resposta da lista). Sem inventar contatos/amigos. E041 ainda depende da publicação do backend #316 e do frontend; não concluir agora.

Reprodução: build em /tmp/nordgames/e038/dist, runner e041-full.mjs, dependências playwright-core @sparticuz/chromium ws; mkdir -p /tmp/e041-proof. Servidor local 4191 sem dados reais.
