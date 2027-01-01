# E334 — Núcleo LakeSnes: portas e Multitap (candidato)

Reserva #879 squash `d59cfb50f7ebd0143946343d1a7c75979fbd9e8c`. FE [#689](https://github.com/nord-center-org/nord-tool-frontend/pull/689), candidato `3a537f521b594c3667509d9973abafa3f52c6b13`, árvore `c16f8a1edb17ba3966c0572b0b3673cd7aa1c4a4`, base `b2ccc416d390bfb9a55f5bd2377cb53c84e655ef`. Teste versionado no gate existente: `qa/games-emulacao/test-multitap-snes.mjs`; não modifica o núcleo ou o protocolo.

## O que foi provado
- O WASM LakeSnes já distribuído roda programa 65C816 sintético original em memória, não ROM/BIOS externa. O programa lê registradores físicos emulados e guarda resultado em SRAM, não chama atalhos JS para simular o resultado.
- P1/P2 no modo normal e cinco portas no Multitap, 12 botões por porta, pressão e soltura isoladas. P1/P2 mantêm as mesmas máscaras mesmo com P3/P4/P5 ativos; índices inválidos não alteram entradas. A identificação no modo normal comprova ausência da linha extra, não exige B soltado. Modos de 2/5 não confundem saves (tamanho e preservação do estado após recusa), dois núcleos reais continuam iguais após replay e restauração; leitura manual e automática já cobertas.
- [10 focais](provas-e334-snes/focais.txt), [10 na paridade](provas-e334-snes/paridade-focais.txt). [Chromium desktop e mobile simulados](provas-e334-snes/browser.txt), mesmo WASM com dois modos, 84 pressões e 84 solturas por perfil, 7 linhas de aceitação, zero pageerror e zero rede externa. [Desktop](provas-e334-snes/desktop.png), [mobile](provas-e334-snes/mobile.png), [hashes](provas-e334-snes/capturas.sha256), [runner](provas-e334-snes/runner.py.txt), [HTML](provas-e334-snes/ensaio.html.txt), [ensaio](provas-e334-snes/ensaio.mjs.txt). O ensaio é diagnóstico do núcleo em navegador, não afirma partida física nem acesso real à conta.
- Cartuchos sem suporte só leem P1/P2; os extras não são prometidos universalmente. A capacidade de sala com cinco vagas não prova suporte de todo título. E336 Bluetooth físico, E337 sincronização online e E338 matriz ainda têm aceites próprios.

Paridade isolada `5f36529edd6b34ae65c0c988285cab26f8eae652`, árvore `da5dd0aa9c6e1c81a86a07678bd06cd38c4cb471`, blob de teste idêntico `86726b3af268ebd54ce772062f8c910d64ad65e6`. Sem promover nem repinar.

Suítes: 2210/2210 UTC no rebase, 3673/3673 na paridade; TSC app/node/lint0 em ambas ([resumo](provas-e334-snes/suite.txt)). PR e CD ainda pendentes, não contar como concluído.
