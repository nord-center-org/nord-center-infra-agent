# E100 - Nord Grand Prix: efeitos e áudio

Reserva #518 integrada em `1090d5c570ffdbcfdc9b0b2aca72e86163ed81fc`. Candidato FE `ab217f2e9ba9c62ae2f353fee4bcffccc46522bd`, sobre E099 `621a7f6530b745c08bde7d8f04fb9c24840389f0` e dependências exatas E020 (`db3dddf`) / lifecycle E092 (`5c9d515ddfc3309e325036c3f576cafb1bb0177c`), reproduzidas separadamente em `f3c7b8033ebe8fcb6493c8bf81aedcc62e74da7b`. Publicar dependências antes; não promover o commit de ensaio isoladamente.

- Eventos de impacto, aceleração turbo, derrapagem, poeira da areia/fora da pista e volta são derivados do passo real/snapshot válido. Cota 64 eventos, sem repetir quadro; 192 marcas instanciadas dos pneus, apoio na inclinação real, não fora do asfalto. Exclui fila atrasada durante aba escondida, reinicia efeitos ao abrir rodada/restaurar slot/salto de quadro, pausa congela a visualização e para voz contínua; um one-shot curto preexistente pode terminar após pausa. Nenhuma alteração na física, pontuação, comandos ou save.
- Efeito de faísca original criado em E020 (2.080 bytes; blob Git `ed8ef57565366fd01cd3e6d4295fb6b70b083a70`). Effekseer nativo somente perfil média, render sem pós com depth; escala normalizada .025; nos outros perfis, Points com cota/vida/opacidade e reduzido. Turbo e poeira sempre fallback. O runtime vendor (WASM 1.403.622B e JS 168.668B, proveniência/licença no vendor) é o original já aprovado no candidato E020; sem serviço/conta/custo. Sem material de jogo externo.
- Som sintetizado original no próprio projeto: motor triangular por RPM, efeitos de impacto/turbo/derrapagem/volta, barramento efeitos, um motor contínuo por vaga local humana, não bots. Parada imediata da voz em visibilitychange mesmo sem frame posterior, remoção do listener no teardown. Teste WebAudio real em volume da página zero, sem alterar volume ou mudo do sistema; não é escuta física ou aceite de mixagem.
- 29/29 focais antes do ajuste de visibilidade; revisor 12/12 focais após listener, correção final também descarta snapshots recebidos com a aba oculta. Browser real Edge Intel UHD D3D11: 3/3 média 960x540 (1 nativo, 0 fallback no impacto), alta 1280x800 e baixa 390x844 (0 nativo, fallback ativo); duas marcas de drift nos três perfis, turbo 12/18/9 partículas, pausa com pixel hash idêntico, reset zero, ocultação sem frame para voz, retorno sem efeito atrasado, mudo e encerramento, zero pageerror/requestfailed. O tamanho de tela celular é simulado no PC.
- Comparativo motor E099/E100 no tick 180: 6/6 estados idênticos, contagem triângulos/draws Oficina alta 41574/218, Porto baixa 22984/140, Lunar média 35182/200, Viaduto alta 37352/235, Dunas média 34638/179, fallback 2D 0/0. Não é FPS Android nem prova online real. Dependências E096-E099/E014/E016/E020/E092 e fila FE #496 ainda pendentes; sem publicação; rollback previsto por revert isolado após integração, não executado.

Provas do impacto e turbo no próprio motor:
- [alta-impacto](e100-micro-provas/alta-impacto.png) 5ca511685981ac5eb75bba1e4b0a26831452bc9a66968c473423d7afe1b147fa
- [alta-turbo](e100-micro-provas/alta-turbo.png) 7f179d512cc6f9038e92bdf17a646121b4a548390105e99c5bd6ec3c5777cc45
- [baixa-impacto](e100-micro-provas/baixa-impacto.png) 330f077ba46944ebd7f8d35269540ac460d32cbf45d2d029f2737cda70f876de
- [baixa-turbo](e100-micro-provas/baixa-turbo.png) e95ab3dfd8ee5f392f7c6a3524d4fb771a1195be56edfa873e43cb3d9dbad2ea
- [media-impacto](e100-micro-provas/media-impacto.png) 46ab4d5f249debd4b207b25aed5e10bcb2ab7de04ecbd3206ab635f71efa199b
- [media-turbo](e100-micro-provas/media-turbo.png) 945d7268b2b9b9ca71bb1005d764c15a34e551bf95e89f3ca574d393ae184a1d

Seis capturas documentais (1409537 bytes), não distribuídas no jogo.

Revisão independente final de ab217f2: sem P1/P2; 12 focais independentes verdes, ocultação confirmada. SHA256: WASM e899ff40128799e42d01b352e3e9858297303d11d5a9ec7e71cd2c41f890bdf6; JS c6017f840e847f58cabb224f69f004cbbc356575a39815099658b9d411261b4a; faísca 768f152641ab1a138c9635a3921fbd7bb7b96a31b0e7ec994042ffbb79ab2884.

Gate do candidato [ab217f2](https://github.com/nord-center-org/nord-tool-frontend/tree/test-spec-41-e100-micro-efeitos-prep): 1774/1774, lint 0 erros/10 avisos existentes, build e orçamento Micro 664/243 KiB gzip (1200/300), Gitleaks zero em ambos commits. Primeira execução de lint concorrente com harness temporário encontrou somente 2 explicit-any do harness não versionado, removido pelo próprio ensaio; gate final checkout limpo, Caddyfile LF intacto. WASM/JS emitidos como arquivos separados.
