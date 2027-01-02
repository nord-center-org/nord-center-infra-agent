# E041 — Lista de salas, parte backend

Candidato rebase sobre Develop 609c9271616749f599ac39532191c4d11d68a4ec (árvore 5a9abda260753ea0b44cd4245c8e3317f79860a4). Resumo autenticado reutiliza endpoints existentes; acrescenta modo validado (somente mensagem do anfitrião, apagado ao fim) e contrato v1 em salas nativas/SNES. Preserva autorização, capacidade, nomes públicos e escopo de emulação. Não muda banco, custos ou regras da partida.

58/58 testes focais em Java 21 Temurin com Maven 3.9.11, incluindo service, handler e Tomcat WebSocket, sem banco real. Regressão modo válido, tentativa do convidado ignorada, texto inválido e fim limpam modo. Build completo e revisão CI pendentes. Parte frontend (diretório, filtros e ingresso) ainda não publicada. Não conclui a E041; amigos e latência real são escopos a verificar separadamente.
