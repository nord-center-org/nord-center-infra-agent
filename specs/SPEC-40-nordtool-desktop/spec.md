# SPEC-40 — NordTool Desktop/Apk: plano e guia de implantação

2026-12-29 · Nicolas Gustavo · copiado para o repositório em 2026-12-30, do documento "NordTool Desktop/APK: plano e guia de implantação"

O NordTool Desktop junta num só produto, com um exe, um app Android e o site, as funções dos programas que o Nicolas usa no dia a dia. A implantação tem 115 etapas em 12 fases, das funções de uso diário às mais sensíveis.

**Nomes dos serviços (Nicolas, 30/12):** Web é o site, Apk é o app Android e Exe é o programa do Windows. A partir de 30/12, os documentos do plano usam esses três nomes.

## O que é o NordTool Desktop

O NordTool Desktop substitui dezenas de programas avulsos por uma ferramenta só, com o mesmo login, o mesmo visual e o mesmo cuidado com os dados. Quem usa abre o NordTool e encontra ali arquivos, capturas, manutenção do PC, monitoramento, documentos, plantas de obra, controle remoto, banco de dados e a equipe.

- **Um produto, três jeitos de usar:** o exe no Windows, o app no Android e o site, com o mesmo NordTool por dentro.
- **Confiança em primeiro lugar:** toda ação mostra antes o que vai fazer, guarda registro e pode ser desfeita.
- **Feito para a rotina de engenharia:** plantas DWG, DXF e IFC, fotos e relatórios ligados à obra, perfis que abrem o ambiente certo de trabalho.
- **Sem custo novo:** tudo roda no computador da pessoa ou na estrutura que o NordTool já tem.
- **Honesto sobre limites:** suítes como AutoCAD, Revit, Office e Photoshop continuam sendo abertas pelo NordTool, que cobre visualizar, medir, anotar e organizar.

## Como o produto é montado

O NordTool Desktop tem um núcleo só, o NordTool web, e três camadas de funções por cima dele.

| Camada | O que faz | Exemplos |
|---|---|---|
| 1. Módulos nativos | substitui o programa por inteiro dentro do NordTool | captura e OCR, PDF, compactação, clipboard, macros, janelas, monitoramento |
| 2. Integrações com motores existentes | usa um motor aberto e maduro por trás da tela do NordTool | Android no PC, controle remoto, VPN, mídia, Git, bancos de dados |
| 3. Hub e perfis de ambiente | abre e organiza as suítes pesadas sem reescrevê-las | Modo Engenharia, Modo Dev e Modo Edição |

Cada função roda onde faz sentido:

|  | Web (site) | Apk (app Android) | Exe (Windows) |
|---|---|---|---|
| Onde o app fica | no servidor, e abre sem internet depois do primeiro acesso (etapa 115) | no servidor, e abre sem internet depois do primeiro acesso (etapa 115) | dentro do exe, abre sem internet |
| Camada 1 | sim | sim | sim |
| Camada 2 | só o que roda no navegador | não | sim, em processo separado |
| Camada 3 | página inicial | página inicial | janela própria, bandeja e atalhos |
| Login | como hoje | como hoje | guardado no cofre do Windows |

O exe usa Tauri 2 sobre a WebView2 do Windows. O instalador fica em torno de 10 a 20 MB, e cada motor da camada 2 é baixado só quando a pessoa ativa a função.

## Os 18 módulos

| Módulo | O que entrega | Substitui ou integra |
|---|---|---|
| 1. Núcleo desktop | exe, app e site, bandeja, atalho global, atualização automática | — |
| 2. Paleta de comandos | Alt+Espaço para abrir apps, arquivos e comandos | — |
| 3. Arquivos | explorador, compressão, FTP, nuvem, lote, duplicados, análise de disco | 7-Zip, WinRAR, FileZilla, Mega |
| 4. Manutenção | limpeza com prévia, desinstalador, inicialização, atualização de programas | — |
| 5. Clipboard, texto e OCR | histórico pesquisável, colar limpo, atalhos de texto, OCR de tela | — |
| 6. Captura e gravação | captura com anotação, rolagem, MP4 e GIF | Lightshot, Screenpresso, OBS |
| 7. Janelas e personalização | fixar no topo, zonas, dock, papel de parede animado, widgets | DeskPins, TranslucentTB, Lively |
| 8. Monitoramento | hardware, sensores, saúde e teste de disco, energia | AIDA64, CPU-Z, GPU-Z, HWMonitor, CrystalDiskInfo e Mark, Nitro Sense |
| 9. Backup e transferência | backup versionado, sync entre PCs, PC para celular | Mega |
| 10. Automação e periféricos | auto-clique, macros, atalhos, teclado e mouse; auto click no app Android | GS Auto Clicker, Jitbit, TinyTask, SharpKeys, X-Mouse |
| 11. Documentos e mídia | PDF, Office para ver, editor de imagem, player, conversor | Pdf24, Paint.net, VLC, Office, Enhancer for YouTube |
| 12. Obras CAD e BIM | DWG, DXF e IFC: ver, medir, anotar, comparar revisões | DWG TrueView, AutoCAD, ZWCad, Revit, SketchUp |
| 13. Dispositivos e Android | Android no PC, APKs, tablet como segundo monitor | scrcpy, SpaceDesk |
| 14. Remoto e rede | controle remoto, VPN, Wi-Fi, teste de rede, telefonia | AnyDesk, TeamViewer, OpenVPN, Radmin, Xirrus, MicroSIP |
| 15. Dados e desenvolvimento | cliente SQL, Git, terminal, editor leve, VMs | DBeaver, Git, VS Code, VirtualBox |
| 16. Instalação e recuperação | ISOs, pendrive bootável, mídia de recuperação, display | Rufus, Yumi, CRU |
| 17. Equipe e IA | chat com voz e vídeo, IA local, painéis de integração | Discord |
| 18. Perfis de ambiente | Modo Engenharia, Dev e Edição: abre o conjunto certo e libera memória | Adobe, Photoshop, Office, VirtualBox |

## Princípios

Estas regras valem em todas as etapas.

1. **Um núcleo, três embalagens:** o Exe e o Apk são cascas finas sobre o Web. Função que só existe no Windows aparece no app e no site como painel, nunca fingindo funcionar.
  **Offline no Web e no Apk:** o NordTool abre e deixa trabalhar sem internet no Web e no Apk. O que muda fica guardado no aparelho e vai para a conta quando a internet volta. O que só existe no servidor (login novo, salas online, pagamentos) avisa que precisa de internet, em vez de falhar calado.
2. **Sem mexer no sistema do Windows:** barra, dock e widgets são camadas próprias por cima. Nada de alterar a barra de tarefas ou o menu Iniciar do Windows.
3. **O que é regulado fica de fora:** antivírus, cofre de senhas, VPN comercial e driver próprio entram só como painel e integração.
4. **Confiança:** prévia de tudo, ponto de restauração, registro com desfazer, modos Seguro e Avançado, português simples e nada de alarmismo.
5. **Custo zero até a primeira venda:** nada de servidor pago novo sem decisão do Nicolas.
6. **Licenças conferidas:** biblioteca só entra com licença compatível com produto comercial. Motores GPL e AGPL rodam como programa separado.
7. **Clean-room:** a função de um programa é refeita a partir do comportamento observado. Código, ícone e arquivos do programa original nunca entram.
8. **Segurança no exe:** o exe roda sem privilégio de administrador. A tela não chama o sistema direto: pede ao lado nativo, que confere a permissão de cada módulo e só roda motores de uma lista fechada, conferidos por hash.
9. **Desempenho medido:** abrir em até 3 s, até 300 MB de memória com o hub parado e quase nada de CPU parado, conferido no CI e no PC do Nicolas.

## Guia de implantação

As etapas seguem esta ordem. As fases 0 a 3 trazem o uso diário, as fases 4 a 7 o diferencial e a obra, e as fases 8 a 11 as funções mais complexas e sensíveis.

### Fase 0: fundação

1. Montar a casca do exe em Tauri 2, com o NordTool dentro e o login no cofre do Windows, e abrir o NordTool logado.
2. Registrar, para cada etapa, em que embalagem ela roda e de que permissões precisa.
3. Dividir o arquivo principal do NordTool para cada tela carregar só quando for aberta. Concluída.
4. Medir no CI o peso e o consumo de cada módulo em todo PR.
5. Criar o instalador com atualização automática assinada, canais de desenvolvimento e produção, volta de versão sem perder dados e assinatura de código.
6. Ligar a bandeja do sistema, o início com o Windows (opcional) e o atalho global.
7. Criar a ponte segura entre a tela e o sistema: permissão por função, lista fechada de motores conferidos por hash, registro e desfazer.
8. Criar o auxiliar de administrador: o exe roda sem privilégio, e cada ação que precisa de administrador pede confirmação do Windows e está numa lista.
9. Gerar o relatório de licenças, conferir cada motor e criar a tela de créditos.
10. Escrever o procedimento clean-room: quem observa, quem escreve e o que não pode entrar.
11. Definir o contrato comum dos motores externos (entrada, progresso, cancelar, erro, processo separado, pasta temporária), com teste de contrato e de falha obrigatório.
12. Criar o job de CI no Windows, com máquina virtual descartável para testar as ações que podem estragar o PC.
13. Fazer o app Android companheiro: login, notificação nativa e controle das funções do exe.
14. Criar o painel “Meu computador” no site e no app, com presença, versão e aviso de versão mínima pelo backend.
15. Fazer o inventário dos programas instalados no PC do Nicolas, cada um classificado como integração, clean-room ou atalho.
  Pasta das referências (Nicolas, 30/12): C:\Users\nickg\OneDrive\Documents\13 - Programas. Alguns itens são pastas com os arquivos do programa. Cada item entra no inventário com nome, versão e licença. Só o que tem licença aberta e compatível pode ser integrado, e mesmo assim como motor separado, pelo contrato da etapa 11, baixado da fonte oficial e conferido por hash. Programa proprietário fica como atalho ou vira função refeita pelo procedimento clean-room da etapa 10, sem copiar arquivo, código ou arte dele. Para a leitura, a pasta precisa estar entre as pastas do Remote Control no PC Lugia.

**Etapa 115: uso offline no Web e no Apk.** Entrou em 30/12, a pedido do Nicolas. Fica na Fase 0, logo depois da etapa 3 (divisão do arquivo principal, que já deixa cada tela num pedaço que dá para guardar), e leva o número 115 para não mudar a numeração usada no resto do plano. O Exe já abre sem internet, porque leva a tela dentro dele.

- **Abrir sem internet:** o service worker do Web (hoje ele só cuida das notificações) passa a guardar a casca do NordTool e os pedaços de cada tela, por versão do build. O Apk usa o mesmo service worker dentro do app, sem copiar a tela para dentro do APK, para não exigir APK novo a cada deploy. Vale depois do primeiro acesso com internet.
- **Trabalhar sem internet:** cada módulo segue o modelo que o Repertório já usa: os dados ficam no aparelho (IndexedDB), as mudanças entram numa fila e vão para a conta quando a internet volta. Repertório, Drumcam, Design, rascunhos de PDF e os saves dos jogos já funcionam assim. Os outros módulos entram um por PR, começando pelos mais usados em obra, onde a internet falha mais.
- **Conflito:** quando o aparelho e o servidor mudaram a mesma coisa, o NordTool mostra as duas versões e a pessoa escolhe. Nada é sobrescrito sem aviso.
- **Aviso na tela:** “Sem internet: suas mudanças ficam neste aparelho e vão para a conta quando a conexão voltar”, com a contagem do que falta enviar.
- **Precisa de internet:** login novo, trocar de conta, salas online dos jogos, pagamentos e as telas de administração. Elas avisam e esperam a conexão.
- **Segurança:** os dados guardados são por conta e saem do aparelho ao sair da conta. Senha e token de login nunca ficam no cache do service worker.
- **Prova:** no Web e no Apk em modo avião, abrir o NordTool, mexer num módulo piloto, voltar a internet e ver a mudança na conta e em outro aparelho. Testes da fila de mudanças e da regra de conflito no CI.
- **Embalagem:** Web e Apk. Sem custo e sem biblioteca nova: o service worker é escrito à mão, como o de hoje.

### Fase 1: paleta de comandos e arquivos

16. Paleta de comandos (Alt+Espaço) com apps, comandos do NordTool, calculadora e conversões.
17. Busca instantânea de arquivos por nome dentro da paleta.
18. Ranking por uso, favoritos e temas.
19. Explorador de arquivos com abas, painel duplo e pré-visualização.
20. Abrir e extrair ZIP, 7z, RAR e TAR pelo menu de contexto do Windows 11.
21. Compactar em 7z e ZIP com senha AES-256, volumes e teste de integridade.
22. Renomear em lote com prévia e desfazer.
23. Achar duplicados por hash e mandar para a lixeira com seleção segura.
24. Analisador de disco visual com mapa e maiores arquivos.
25. Cliente FTP e SFTP com fila, retomada e favoritos.
26. Sincronizar pastas com a nuvem do NordTool, com prévia do que copia e apaga.
27. Link de compartilhamento de arquivo ou pasta com prazo.
28. Pular para uma pasta recente nas janelas Abrir e Salvar (opcional).

### Fase 2: manutenção com confiança

29. Limpeza de cache e temporários com prévia item a item e registro.
30. Desinstalador com busca de resíduos revisável e em lote.
31. Inicialização: atrasar em vez de só desativar, com descrição simples e desfazer.
32. Atualizador de programas sobre o WinGet, com prévia.
33. Ajustes e remoção de excessos do Windows com modo Seguro, ponto de restauração e desfazer.
34. Saúde do PC em uma tela: disco, inicialização, atualizações e Defender.

### Fase 3: clipboard, captura, janelas e perfis

35. Gerenciador de processos em linguagem simples, com prévia ao encerrar.
36. Clipboard com histórico pesquisável, fixar e etiquetar, cifrado, com prazo e sem guardar senhas.
37. Colar limpo ou formatado e atalhos de texto.
38. OCR de tela para o clipboard ou uma nota, sem internet.
39. Captura de região ou janela com anotação.
40. Captura com rolagem, histórico e envio direto para a obra ou tarefa no NordTool.
41. Gravação curta da tela em MP4 ou GIF.
42. Fixar janela no topo com atalho.
43. Zonas de janela e áreas de trabalho que abrem um conjunto de apps.
44. Barra de tarefas transparente por estado, opcional, que se desliga sozinha se o Windows mudar.
45. Dock própria e grupos de ícones na área de trabalho.
46. Papel de parede animado que pausa em jogo e na bateria, em vários monitores.
47. Widgets na área de trabalho: relógio, clima e monitores.
48. Perfis Modo Engenharia, Dev e Edição ligados às permissões do NordTool: abrem o conjunto certo, liberam memória e restauram ao sair. Monitor e periféricos entram quando as etapas 66 e 106 estiverem prontas.
49. Gerenciador de projetos e modelos das suítes pesadas, com prévia rápida de DWG, PDF e imagem.
50. Launcher de contexto: buscar um programa ou projeto e abrir já no perfil certo.

### Fase 4: monitoramento e diagnóstico

51. Painel de hardware com CPU, memória, placa e GPU.
52. Sensores em tempo real: temperaturas, ventoinhas e voltagens, com ícone na bandeja.
53. Saúde SMART dos discos com alerta para fazer backup.
54. Teste de velocidade do disco com perfis.
55. Inventário completo exportável em HTML e CSV.
56. Sobreposição de desempenho e alertas de temperatura.
57. Energia: planos, limite de bateria, “não dormir” e brilho por monitor.

### Fase 5: backup, automação e periféricos

58. Backup versionado e cifrado para HD externo ou NAS, com restauração testada.
59. Sincronização contínua entre os PCs do Nicolas, sem nuvem central.
60. Transferência local entre PC e celular, sem conta e sem cabo.
61. Auto-clique com atalho para ligar e desligar.
62. Gravador de macros de mouse e teclado, com edição e repetição.
63. Atalhos globais e ações visuais sem código, com agendamento.
64. Remapear o teclado com backup e desfazer.
65. Botões do mouse por programa, com camadas e macros.
66. Painel de periféricos de mouse, teclado e headset.

**Etapa 114: auto click no app Android.** Entrou em 30/12, a pedido do Nicolas. Fica na sequência logo depois da 61 e leva o número 114 para não mudar a numeração que as outras etapas e as decisões usam. Depende da base do app Android da Fase 0. Só app: o exe já tem a etapa 61, e o site não tem como tocar em outros apps.

- **Gestos:** toque, toque longo, deslizamento e zoom com dois dedos, em pontos marcados na tela por cima de qualquer app.
- **Ajustes de cada gesto:** intervalo entre gestos, número de execuções do gesto, atraso ao tocar e pressionar, duração do deslizamento e duração do zoom.
- **Script:** atraso de início com contagem regressiva, número de execuções do script, atraso entre ciclos e parada por número de execuções, por tempo ou ao tocar em Parar. O Parar fica sempre visível no botão flutuante e na notificação, e para em até 1 s.
- **Variação aleatória:** intervalo, duração e posição aleatórios, a posição dentro de um raio em px. Ver a decisão sobre jogos online no fim do documento.
- **Iniciar serviço:** o app explica a permissão e só leva a pessoa até a tela de Acessibilidade. Quem liga é ela.
- **Scripts salvos:** no aparelho, com nome, e com exportar e importar.

Permissões que pede:

- **Serviço de acessibilidade do NordTool:** só despacha gestos e não lê o conteúdo da tela (Android 7 ou mais novo). É a permissão mais sensível do app: a pessoa liga à mão em Configurações > Acessibilidade, e o app mostra antes o que ela permite.
- **Mostrar sobre outros apps:** para o botão flutuante, o Parar e os marcadores dos pontos.
- **Notificação e serviço em primeiro plano:** a notificação fica visível enquanto o script roda, com Parar.
- Não pede root nem acesso à internet para o auto click.

Cuidados: a Google Play limita o uso do serviço de acessibilidade para automação. Se o app for para a loja, a etapa precisa da declaração dessa permissão e pode ser recusada; instalado direto, nada muda. Clean-room pelo procedimento da etapa 10: só as funções vistas nos prints de 30/12, com nomes, textos, ícones e arte próprios. Prova: testes da fila de gestos e dos tempos no CI, e teste no celular do Nicolas com o Parar respondendo. Como toda mudança no app, o PR leva o APK novo assinado.

### Fase 6: documentos e mídia

67. Caixa de PDF sobre o editor atual: juntar, dividir, comprimir, converter, proteger e lote.
68. OCR de PDF sem internet e assinatura simples.
69. Visualizador de DOCX, XLSX e PPTX dentro do NordTool.
70. Exportar relatórios e planilhas em XLSX e PDF com acabamento.
71. Editor de imagem com camadas, para anotar foto de obra e fazer capas.
72. Player de qualquer formato de mídia, com legendas e velocidade.
73. Conversor de mídia com predefinições e fila.
74. Player de estudo: repetir trecho, velocidade fina, marcadores e captura de quadro.
75. Gravador de tela, webcam e microfone, com cenas básicas e replay.
76. Integração com o OBS instalado para o uso avançado.

### Fase 7: obras, CAD e BIM

77. Visualizador DXF com camadas, zoom e medição de distância e área.
78. Leitura de DWG no mesmo visualizador.
79. Anotar a planta com medidas, comentários e fotos, e exportar em PDF ligado à obra.
80. Visualizador IFC com as propriedades dos elementos.
81. Comparar revisões de planta, sobrepondo versões e destacando a diferença.
82. Croqui 2D leve sobre a planta, para medição.
83. Abrir no AutoCAD, ZWCad ou SketchUp instalado e sincronizar as revisões.

### Fase 8: dispositivos, remoto e rede

84. Espelhar e controlar o Android no PC, com áudio e gravação.
85. Gerenciar APKs e arquivos do celular: instalar, listar e transferir.
86. Usar tablet ou celular como segundo monitor pela rede.
87. Controle remoto de outro PC com consentimento e registro.
88. Acesso aos PCs do Nicolas sem ninguém do outro lado, só com aparelhos pareados, dois fatores e sessão registrada e visível.
89. Transferência de arquivos e chat dentro da sessão remota.
90. Clientes OpenVPN e WireGuard com perfis importados e painel do Tailscale.
91. Analisador de Wi-Fi: redes, sinal, canal, interferência e recomendação.
92. Teste de rede com ping, velocidade, histórico e diagnóstico guiado.
93. Telefonia SIP embutida.

### Fase 9: dados e desenvolvimento

94. Cliente SQL para MySQL e PostgreSQL, com navegação e editor com autocompletar.
95. Importar e exportar CSV, diagrama de tabelas e usuários com prévia do SQL.
96. Painel dos servidores MySQL e PostgreSQL locais: instalar, iniciar e parar.
97. Git visual: status, commit, branch, histórico e diferenças.
98. Terminal com perfis PowerShell e WSL e servidores SSH salvos.
99. Editor de código leve e abrir o projeto no VS Code.
100. Painel de máquinas virtuais do VirtualBox, Hyper-V e WSL.
101. Laboratório em um clique: máquina virtual descartável para testar arquivo ou programa.

### Fase 10: instalação e recuperação

102. Catálogo local de ISOs com verificação de hash.
103. Pendrive bootável a partir de ISO, com travas de segurança.
104. Várias ISOs no mesmo pendrive.
105. Mídia de recuperação do NordTool, com backup de drivers e arquivos e restauração guiada.
106. Painel de monitor seguro: resolução, escala, frequência e perfis por monitor.
107. Resolução personalizada, com backup e restauração.

### Fase 11: equipe, IA e fechamento

108. Voz e vídeo no chat da equipe do NordTool.
109. Compartilhar a tela em reunião da equipe a partir do exe.
110. IA local opcional para resumir notas e PDFs e responder sobre arquivos, sem custo por uso.
111. Painéis de integração: Defender, cofre de senhas e contas conectadas.
112. Lugia Nexus, Ftoo, Strap, AsterPro, Veyon e Adobe: etapas próprias, depois da confirmação do uso.
113. Modo “só NordTool”: revisão do que já foi substituído, do que continua externo e por quê, com o Nicolas decidindo o que aposentar.

## Critério de pronto

Uma etapa só está pronta quando cumpre tudo isto:

- Código, teste e merge com CI verde, um PR por etapa.
- Embalagem e permissões registradas, como manda a etapa 2.
- Motor externo com teste de contrato e de falha verde, na versão fixa da lista.
- Ação que pode estragar o PC testada antes na máquina virtual do CI.
- Função que o NordTool já tem é ligada ao que existe, sem reescrever.
- Macro, auto-clique e sobreposição se desligam sozinhos quando um jogo abre.
  - **Ajuste (31/12, zzNICK):** pela P10, o auto-clique e a macro não se desligam mais quando um jogo abre; o Parar continua sempre visível. A sobreposição segue a regra acima.
- Ao fim de cada fase, uma rodada no PC do Nicolas com os arquivos reais e a telemetria de consumo, com consentimento.

## Decisões que destravam etapas

| Decisão do Nicolas | Etapas que dependem dela |
|---|---|
| Confirmar o uso de Adobe, Ftoo, Strap, Housoft, Lugia Nexus, Redragon, Veyon, AsterPro, APKs e ISOs | 66, 85, 102, 112 |
| Custo de armazenamento da nuvem e do sync | 26, 27 |
| Licença de leitura de DWG e do editor Office, se for além de visualizar | 69, 78 |
| Servidor do controle remoto: na estrutura atual ou só rede local e Tailscale | 87 a 89 |
| Se o PC principal é o Acer Nitro e se usa ramal SIP | 57, 93 |
| Certificado de assinatura de código, que tem custo anual | 5 |
| Aceitar driver assinado de terceiros para sensores e segundo monitor, ou ficar no que o Windows expõe | 52, 56, 86 |
| Usar o auto click do app em jogos online. A variação aleatória pedida serve para o jogo não perceber, mas o critério de pronto deste plano desliga auto-clique e macro quando um jogo abre, e jogos online costumam proibir automação e podem banir a conta | 114 |

A etapa 15 começa quando o PC do Nicolas estiver conectado.


## Etapas na ficha

Cada etapa do guia virou uma linha da [ficha](README.md), com o mesmo número em três dígitos: a etapa 61 é a E061, a 114 é a E114. As fases numeram as etapas em sequência, e as etapas 114 e 115 ficam na ordem do guia (114 depois da 61, 115 depois da 3) sem mudar a numeração das outras. Os passos de cada etapa, com o que é da IA (🤖) e o que é do Nicolas (👤), estão no [plano.md](plano.md).
