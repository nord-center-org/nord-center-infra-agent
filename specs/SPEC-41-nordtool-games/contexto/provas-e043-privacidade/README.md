# E043 — Proteção de difusão, parte backend

Candidato backend árvore 88d755079dd6188e42dac2e8b9d6e7be86212317, testado sobre E042 60/60 focais Java21/Maven (service, handler e Tomcat). A difusão de quadros/mãos/partidas é rejeitada; seis jogos com informação privada permitem somente fase pública reconstruída, sem extras. Mensagens diretas por vaga permanecem válidas. Não implementa autoridade de servidor para turnos, não protege de host malicioso e não conclui E043.

Compatibilidade do app Develop FE `6d781510f8ce565f6cd9a7939f2d8c43a3721ab3` (árvore e8a20b9d8a079d7220c637a7110092cc0a309329), build real com REST/WS fixture que reproduz relay estrito: Four Colors, Naval war, Truco, host + duas páginas mobile, mãos/frotas privadas, reconexão, zero difusão privada, POST, erros JS ou externa (12 quadros por teste). Não é prova em rede física. Backend #318 integrado em c9bf809ceb3ab4e2572c8e8f7d242ab690a1c232; CD 53310542246 7/7 verde. Não conclui a E043; frontend reforço de projeção explícita de Four Colors segue separado.

Reprodução: build em /tmp/nordgames/fe/dist; dependências playwright-core, @sparticuz/chromium, ws; mkdir /tmp/e043-proof; executar e043-full.mjs cartas, naval, truco separadamente. Fixture loopback 4192.

## Parte frontend
Candidato de teste FE b5a01c2404b96e0c1b77d22ac4ad93f2b7f63fea, árvore 4b7457d551d7b7ad618a6e8e9a80484f07660c06, 2353/2353 testes, build, lint 0 erros. Four Colors usa projeção explícita em todos os estados inclusive fim, sem campos de mão alheia; sorteio remoto usa CSPRNG; saves desabilitados para salas remotas/espelho nos modos privados Cartas e Truco. Naval já usa projeção privada. Teste do app real com o mesmo relay estrito local, duas vagas móveis, reconexão e 12 quadros em cada jogo. Sem rede física, sem garantia contra host malicioso. Capturas WebP de três celulares e host de Cartas. Não conclui E043.

## Publicação 02/01
Frontend #758 integrado em 2203936984d7d391ff3939c2a9de7094025c2eda, CD 53311501548 6/6 verde. Rebase preservou os sete blobs do candidato, só APK da #757 na base. Backend #318 publicado antes. Evidência de relay estrito local, não é prova de turnos autoritativos ou rede física. E043 permanece em andamento.

## Revisão dos dois apontamentos do Codex

Retestado o aplicativo real buildado na árvore exata publicada pelo frontend #758 (552cef9b45fe1657db9dba84917051aadfba862f), via relay local estrito. Agora a prova registra somente quadros/mãos enviados a socket conectado, marca a geração de cada conexão e exige pelo menos três quadros novos no socket reconectado, com a mesma vaga e identidade fictícia. Revalida projeção privada de todos os quadros, inclusive após a reconexão, e difusão proibida no final. Em Truco exige uma mão de três cartas distintas por controlador, correspondente à própria projeção enviada naquele assento, e nova mão após reconectar. Os resultados estão em reconexao-resultado.txt (Cartas 81 quadros/3 recuperados; Naval 98/4; Truco 78/7, 9 mãos/3 após desconexão). As capturas anteriores continuam como evidência visual. A prova não exige reenvio de metadados de partida na reconexão da mesma página; retomada por nova página, autoridade de turnos e proteção contra host malicioso não são aceites deste lote. Não é teste em rede física.
