# E031 — Celular por QR, mão privada do Truco

Frontend candidato [#752](https://github.com/nord-center-org/nord-tool-frontend/pull/752) head `06fee93423550c1407081aaf8cc5a7720a56a90b`, árvore `f2a1243751f07240ce08a223182e8e7fb7c515c9`, base Develop `edee460983598232f6df9796b7e501e3e0cfcd2d` (#749). Três blobs exatos; 14/14 focais, 2344/2344 testes UTC, TSC/build verde e lint 0 erros (10 avisos preexistentes no conjunto). Instalação local CPU com ONNXRUNTIME_NODE_INSTALL=skip para evitar download GPU opcional indisponível no ambiente de teste; configuração do repositório intacta.

## Contrato
O motor preserva o modo local com seed, usa CSPRNG sem viés em salas nativas com celular remoto e projeta explicitamente campos de cartas permitidos. Mãos alheias vazias, cartas cobertas nulas, somente contagens públicas; mensagem privada por vaga humana remota válida (1–7), reenvio periódico a cada 60 ticks, não encaminhada pelo espelho do convidado. Host segue confiável (trust-host); não é autoridade de servidor. Regras de aposta, tema, pontuação, saves, backend e produção não alterados.

## Evidência
App build real desktop + duas páginas GamesControle 390x844 em fixture REST/WS loopback, sessões fictícias e QR QAT3. Seis cartas distintas, 74 quadros e oito mensagens privadas, DOM de cada celular contém suas três cartas e não as do outro. Cada quadro contém apenas a mão da vaga destinatária, coincide com as mensagens privadas; fechamento do socket 1012, retorno da mesma vaga e mesma mão. Zero broadcast de mão/quadro, POST telemetria, erros JS ou requisições externas. Prints da sala, dois celulares e mesa. Atrasos/handshake são sintéticos; não configura rede real, aparelho físico nem proteção contra host malicioso.

## Reprodução
Build local `VITE_API_BASE_URL=/api/v1/nord-tool npm run build`, app em /tmp/nordgames/fe/dist; instalar playwright-core, @sparticuz/chromium, ws no diretório do runner. Criar /tmp/e031-proof. Executar e031-full.mjs. Servidor fixture apenas 127.0.0.1:4188, sem credenciais reais. 
