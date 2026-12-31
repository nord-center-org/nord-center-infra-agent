# SPEC-40 — Embalagem e permissões por etapa

Etapa 2 da SPEC-40. Registra, para cada uma das 115 etapas, em que embalagem a função roda e de que permissões do sistema ela precisa. A ponte segura (E007) só libera para um módulo as permissões registradas aqui para a etapa dele, e o auxiliar de administrador (E008) só roda as ações das etapas marcadas com `admin`.

## Embalagens

| Embalagem | Onde roda | Função que só existe no Windows |
|---|---|---|
| **Exe** | programa do Windows, em Tauri 2 | roda de verdade |
| **Web** | o site | aparece como painel, com o estado do PC e o aviso "só no programa do Windows" |
| **Apk** | o app Android | igual ao Web, e com as funções próprias do celular (E013, E114) |
| **Exe, Web e Apk** | as três, completas | a função não depende do Windows (camada 1 do spec) |

Na tabela, "Exe" quer dizer que a função roda no Exe e aparece como painel no Web e no Apk, como manda o princípio 1 do [spec.md](spec.md).

## Permissões

Lista fechada, com 24 permissões. Uma permissão nova só entra por PR que muda este arquivo, com o motivo.

| Permissão | O que libera | Cuidado |
|---|---|---|
| `arq.ler` | ler arquivos e pastas que a pessoa escolheu ou que a função mostra | só as pastas liberadas na função |
| `arq.escrever` | criar e alterar arquivos | registro com desfazer |
| `arq.lixeira` | mandar para a lixeira do Windows | nunca apaga direto |
| `nuvem` | falar com o NordTool (a estrutura que já existe) | sem servidor novo (princípio 5) |
| `rede` | acessar endereços na internet fora do NordTool | só os endereços da função |
| `rede.local` | rede local e Tailscale | sem servidor no meio |
| `cofre` | guardar e ler o login do NordTool no cofre do Windows | só o do próprio NordTool |
| `tela` | capturar a tela ou uma janela | só com ação da pessoa, com aviso visível |
| `midia` | câmera e microfone | só com ação da pessoa, com aviso visível |
| `clip` | ler e escrever a área de transferência | não guarda o que vier de campo de senha |
| `entrada` | simular mouse e teclado | Parar sempre visível; desliga quando um jogo abre |
| `atalho` | registrar atalho global | atalho trocável e desligável |
| `janelas` | listar, posicionar e desenhar por cima das janelas | camada própria, sem alterar a barra ou o menu Iniciar (princípio 2) |
| `processos` | abrir, listar e encerrar programas | prévia antes de encerrar |
| `sistema.ler` | ler hardware, sensores, programas instalados e configurações | só leitura |
| `sistema.alterar` | mudar configurações do Windows do próprio usuário | ponto de restauração ou backup e desfazer |
| `admin` | ação que precisa de administrador | pelo auxiliar da E008, com a confirmação do Windows, numa lista |
| `motor` | rodar um motor externo | só da lista fechada, conferido por hash, pelo contrato da E011 |
| `usb` | pendrive, celular por cabo e periféricos | confirma o aparelho antes de gravar |
| `navegador` | guardar dados no navegador (service worker e IndexedDB) | por conta; sai ao sair da conta |
| `android.notificacao` | notificação do app Android | a pessoa pode desligar |
| `android.acessibilidade` | despachar gestos pelo serviço de acessibilidade | a pessoa liga à mão; não lê a tela |
| `android.sobrepor` | mostrar o botão flutuante e os marcadores sobre outros apps | Parar sempre visível |
| `android.servico` | serviço em primeiro plano, com notificação visível enquanto roda | a notificação leva o Parar |

## Por etapa

Cada PR de etapa confere a linha dela e, se a implementação pedir outra permissão, muda a linha no mesmo PR.

| Etapa | Título | Fase | Embalagem | Permissões |
|---|---|---|---|---|
| E001 | Montar a casca do exe em Tauri 2, com o NordTool dentro e o login no cofre do Windows, e… | Fase 0 | Exe | `cofre`, `nuvem` |
| E002 | Registrar, para cada etapa, em que embalagem ela roda e de que permissões precisa | Fase 0 | Exe | só registro |
| E003 | Dividir o arquivo principal do NordTool para cada tela carregar só quando for aberta | Fase 0 | Exe, Web e Apk | só tela |
| E004 | Medir no CI o peso e o consumo de cada módulo em todo PR | Fase 0 | Exe | só CI |
| E005 | Criar o instalador com atualização automática assinada, canais de desenvolvimento e… | Fase 0 | Exe | `rede`, `arq.escrever` |
| E006 | Ligar a bandeja do sistema, o início com o Windows (opcional) e o atalho global | Fase 0 | Exe | `atalho`, `sistema.alterar` |
| E007 | Criar a ponte segura entre a tela e o sistema: permissão por função, lista fechada de… | Fase 0 | Exe | é a própria ponte |
| E008 | Criar o auxiliar de administrador: o exe roda sem privilégio, e cada ação que precisa de… | Fase 0 | Exe | `admin` |
| E009 | Gerar o relatório de licenças, conferir cada motor e criar a tela de créditos | Fase 0 | Exe, Web e Apk | só registro |
| E010 | Escrever o procedimento clean-room: quem observa, quem escreve e o que não pode entrar | Fase 0 | Exe | só registro |
| E011 | Definir o contrato comum dos motores externos (entrada, progresso, cancelar, erro… | Fase 0 | Exe | `motor`, `arq.escrever` |
| E012 | Criar o job de CI no Windows, com máquina virtual descartável para testar as ações que… | Fase 0 | Exe | só CI |
| E013 | Fazer o app Android companheiro: login, notificação nativa e controle das funções do exe | Fase 0 | Apk | `android.notificacao`, `nuvem` |
| E014 | Criar o painel “Meu computador” no site e no app, com presença, versão e aviso de versão… | Fase 0 | Web e Apk | `nuvem` |
| E015 | Fazer o inventário dos programas instalados no PC do Nicolas, cada um classificado como… | Fase 0 | Exe | `sistema.ler`, `arq.ler` |
| E016 | Paleta de comandos (Alt+Espaço) com apps, comandos do NordTool, calculadora e conversões | Fase 1 | Exe | `atalho`, `sistema.ler`, `processos` |
| E017 | Busca instantânea de arquivos por nome dentro da paleta | Fase 1 | Exe | `arq.ler`, `processos` |
| E018 | Ranking por uso, favoritos e temas | Fase 1 | Exe | só tela |
| E019 | Explorador de arquivos com abas, painel duplo e pré-visualização | Fase 1 | Exe | `arq.ler`, `arq.escrever`, `arq.lixeira` |
| E020 | Abrir e extrair ZIP, 7z, RAR e TAR pelo menu de contexto do Windows 11 | Fase 1 | Exe | `arq.ler`, `arq.escrever`, `sistema.alterar`, `motor` |
| E021 | Compactar em 7z e ZIP com senha AES-256, volumes e teste de integridade | Fase 1 | Exe | `arq.ler`, `arq.escrever`, `motor` |
| E022 | Renomear em lote com prévia e desfazer | Fase 1 | Exe | `arq.escrever` |
| E023 | Achar duplicados por hash e mandar para a lixeira com seleção segura | Fase 1 | Exe | `arq.ler`, `arq.lixeira` |
| E024 | Analisador de disco visual com mapa e maiores arquivos | Fase 1 | Exe | `arq.ler` |
| E025 | Cliente FTP e SFTP com fila, retomada e favoritos | Fase 1 | Exe | `rede`, `arq.ler`, `arq.escrever` |
| E026 | Sincronizar pastas com a nuvem do NordTool, com prévia do que copia e apaga | Fase 1 | Exe | `nuvem`, `arq.ler`, `arq.escrever`, `arq.lixeira` |
| E027 | Link de compartilhamento de arquivo ou pasta com prazo | Fase 1 | Exe | `nuvem`, `arq.ler` |
| E028 | Pular para uma pasta recente nas janelas Abrir e Salvar (opcional) | Fase 1 | Exe | `janelas`, `entrada` |
| E029 | Limpeza de cache e temporários com prévia item a item e registro | Fase 2 | Exe | `arq.ler`, `arq.lixeira`, `admin` |
| E030 | Desinstalador com busca de resíduos revisável e em lote | Fase 2 | Exe | `sistema.ler`, `arq.lixeira`, `admin` |
| E031 | Inicialização: atrasar em vez de só desativar, com descrição simples e desfazer | Fase 2 | Exe | `sistema.ler`, `sistema.alterar`, `admin` |
| E032 | Atualizador de programas sobre o WinGet, com prévia | Fase 2 | Exe | `motor`, `rede`, `admin` |
| E033 | Ajustes e remoção de excessos do Windows com modo Seguro, ponto de restauração e desfazer | Fase 2 | Exe | `sistema.alterar`, `admin` |
| E034 | Saúde do PC em uma tela: disco, inicialização, atualizações e Defender | Fase 2 | Exe | `sistema.ler` |
| E035 | Gerenciador de processos em linguagem simples, com prévia ao encerrar | Fase 3 | Exe | `processos`, `admin` |
| E036 | Clipboard com histórico pesquisável, fixar e etiquetar, cifrado, com prazo e sem guardar… | Fase 3 | Exe | `clip`, `arq.escrever` |
| E037 | Colar limpo ou formatado e atalhos de texto | Fase 3 | Exe | `clip`, `entrada` |
| E038 | OCR de tela para o clipboard ou uma nota, sem internet | Fase 3 | Exe | `tela`, `clip` |
| E039 | Captura de região ou janela com anotação | Fase 3 | Exe | `tela`, `janelas`, `clip`, `arq.escrever` |
| E040 | Captura com rolagem, histórico e envio direto para a obra ou tarefa no NordTool | Fase 3 | Exe | `tela`, `entrada`, `nuvem` |
| E041 | Gravação curta da tela em MP4 ou GIF | Fase 3 | Exe | `tela`, `arq.escrever`, `motor` |
| E042 | Fixar janela no topo com atalho | Fase 3 | Exe | `janelas`, `atalho` |
| E043 | Zonas de janela e áreas de trabalho que abrem um conjunto de apps | Fase 3 | Exe | `janelas`, `processos` |
| E044 | Barra de tarefas transparente por estado, opcional, que se desliga sozinha se o Windows… | Fase 3 | Exe | `janelas`, `sistema.ler` |
| E045 | Dock própria e grupos de ícones na área de trabalho | Fase 3 | Exe | `janelas`, `sistema.ler` |
| E046 | Papel de parede animado que pausa em jogo e na bateria, em vários monitores | Fase 3 | Exe | `janelas`, `processos`, `sistema.ler` |
| E047 | Widgets na área de trabalho: relógio, clima e monitores | Fase 3 | Exe | `janelas`, `sistema.ler`, `rede` |
| E048 | Perfis Modo Engenharia, Dev e Edição ligados às permissões do NordTool: abrem o conjunto… | Fase 3 | Exe | `processos`, `sistema.ler`, `nuvem` |
| E049 | Gerenciador de projetos e modelos das suítes pesadas, com prévia rápida de DWG, PDF e… | Fase 3 | Exe | `arq.ler`, `processos` |
| E050 | Launcher de contexto: buscar um programa ou projeto e abrir já no perfil certo | Fase 3 | Exe | `processos`, `sistema.ler` |
| E051 | Painel de hardware com CPU, memória, placa e GPU | Fase 4 | Exe | `sistema.ler` |
| E052 | Sensores em tempo real: temperaturas, ventoinhas e voltagens, com ícone na bandeja | Fase 4 | Exe | `sistema.ler` |
| E053 | Saúde SMART dos discos com alerta para fazer backup | Fase 4 | Exe | `sistema.ler`, `admin` |
| E054 | Teste de velocidade do disco com perfis | Fase 4 | Exe | `sistema.ler`, `arq.escrever` |
| E055 | Inventário completo exportável em HTML e CSV | Fase 4 | Exe | `sistema.ler`, `arq.escrever` |
| E056 | Sobreposição de desempenho e alertas de temperatura | Fase 4 | Exe | `janelas`, `sistema.ler` |
| E057 | Energia: planos, limite de bateria, “não dormir” e brilho por monitor | Fase 4 | Exe | `sistema.alterar`, `admin` |
| E058 | Backup versionado e cifrado para HD externo ou NAS, com restauração testada | Fase 5 | Exe | `arq.ler`, `arq.escrever`, `usb` |
| E059 | Sincronização contínua entre os PCs do Nicolas, sem nuvem central | Fase 5 | Exe | `rede.local`, `arq.ler`, `arq.escrever` |
| E060 | Transferência local entre PC e celular, sem conta e sem cabo | Fase 5 | Exe | `rede.local`, `arq.ler`, `arq.escrever` |
| E061 | Auto-clique com atalho para ligar e desligar | Fase 5 | Exe | `entrada`, `atalho` |
| E062 | Gravador de macros de mouse e teclado, com edição e repetição | Fase 5 | Exe | `entrada`, `atalho`, `arq.escrever` |
| E063 | Atalhos globais e ações visuais sem código, com agendamento | Fase 5 | Exe | `atalho`, `entrada`, `processos` |
| E064 | Remapear o teclado com backup e desfazer | Fase 5 | Exe | `sistema.alterar`, `admin` |
| E065 | Botões do mouse por programa, com camadas e macros | Fase 5 | Exe | `entrada`, `processos` |
| E066 | Painel de periféricos de mouse, teclado e headset | Fase 5 | Exe | `usb`, `sistema.ler` |
| E067 | Caixa de PDF sobre o editor atual: juntar, dividir, comprimir, converter, proteger e lote | Fase 6 | Exe, Web e Apk | `arq.ler`, `arq.escrever`, `motor` |
| E068 | OCR de PDF sem internet e assinatura simples | Fase 6 | Exe, Web e Apk | `arq.ler`, `arq.escrever`, `motor` |
| E069 | Visualizador de DOCX, XLSX e PPTX dentro do NordTool | Fase 6 | Exe, Web e Apk | `arq.ler` |
| E070 | Exportar relatórios e planilhas em XLSX e PDF com acabamento | Fase 6 | Exe, Web e Apk | `arq.escrever` |
| E071 | Editor de imagem com camadas, para anotar foto de obra e fazer capas | Fase 6 | Exe | `arq.ler`, `arq.escrever` |
| E072 | Player de qualquer formato de mídia, com legendas e velocidade | Fase 6 | Exe | `arq.ler`, `motor` |
| E073 | Conversor de mídia com predefinições e fila | Fase 6 | Exe | `arq.ler`, `arq.escrever`, `motor` |
| E074 | Player de estudo: repetir trecho, velocidade fina, marcadores e captura de quadro | Fase 6 | Exe, Web e Apk | `arq.ler`, `arq.escrever` |
| E075 | Gravador de tela, webcam e microfone, com cenas básicas e replay | Fase 6 | Exe | `tela`, `midia`, `arq.escrever`, `motor` |
| E076 | Integração com o OBS instalado para o uso avançado | Fase 6 | Exe | `processos`, `rede.local` |
| E077 | Visualizador DXF com camadas, zoom e medição de distância e área | Fase 7 | Exe, Web e Apk | `arq.ler` |
| E078 | Leitura de DWG no mesmo visualizador | Fase 7 | Exe, Web e Apk | `arq.ler`, `motor` |
| E079 | Anotar a planta com medidas, comentários e fotos, e exportar em PDF ligado à obra | Fase 7 | Exe, Web e Apk | `arq.ler`, `arq.escrever`, `nuvem` |
| E080 | Visualizador IFC com as propriedades dos elementos | Fase 7 | Exe, Web e Apk | `arq.ler` |
| E081 | Comparar revisões de planta, sobrepondo versões e destacando a diferença | Fase 7 | Exe, Web e Apk | `arq.ler` |
| E082 | Croqui 2D leve sobre a planta, para medição | Fase 7 | Exe, Web e Apk | `arq.escrever` |
| E083 | Abrir no AutoCAD, ZWCad ou SketchUp instalado e sincronizar as revisões | Fase 7 | Exe | `processos`, `arq.ler`, `arq.escrever` |
| E084 | Espelhar e controlar o Android no PC, com áudio e gravação | Fase 8 | Exe | `usb`, `motor`, `arq.escrever` |
| E085 | Gerenciar APKs e arquivos do celular: instalar, listar e transferir | Fase 8 | Exe | `usb`, `motor`, `arq.ler`, `arq.escrever` |
| E086 | Usar tablet ou celular como segundo monitor pela rede | Fase 8 | Exe | `rede.local`, `tela`, `motor` |
| E087 | Controle remoto de outro PC com consentimento e registro | Fase 8 | Exe | `rede.local`, `tela`, `entrada` |
| E088 | Acesso aos PCs do Nicolas sem ninguém do outro lado, só com aparelhos pareados, dois… | Fase 8 | Exe | `rede.local`, `tela`, `entrada`, `sistema.alterar` |
| E089 | Transferência de arquivos e chat dentro da sessão remota | Fase 8 | Exe | `rede.local`, `arq.ler`, `arq.escrever` |
| E090 | Clientes OpenVPN e WireGuard com perfis importados e painel do Tailscale | Fase 8 | Exe | `motor`, `rede`, `admin` |
| E091 | Analisador de Wi-Fi: redes, sinal, canal, interferência e recomendação | Fase 8 | Exe | `sistema.ler` |
| E092 | Teste de rede com ping, velocidade, histórico e diagnóstico guiado | Fase 8 | Exe, Web e Apk | `rede` |
| E093 | Telefonia SIP embutida | Fase 8 | Exe | `rede`, `midia` |
| E094 | Cliente SQL para MySQL e PostgreSQL, com navegação e editor com autocompletar | Fase 9 | Exe | `rede` |
| E095 | Importar e exportar CSV, diagrama de tabelas e usuários com prévia do SQL | Fase 9 | Exe | `rede`, `arq.ler`, `arq.escrever` |
| E096 | Painel dos servidores MySQL e PostgreSQL locais: instalar, iniciar e parar | Fase 9 | Exe | `processos`, `motor`, `admin` |
| E097 | Git visual: status, commit, branch, histórico e diferenças | Fase 9 | Exe | `arq.ler`, `arq.escrever`, `motor` |
| E098 | Terminal com perfis PowerShell e WSL e servidores SSH salvos | Fase 9 | Exe | `processos`, `motor`, `rede` |
| E099 | Editor de código leve e abrir o projeto no VS Code | Fase 9 | Exe | `arq.ler`, `arq.escrever`, `processos` |
| E100 | Painel de máquinas virtuais do VirtualBox, Hyper-V e WSL | Fase 9 | Exe | `sistema.ler`, `motor`, `admin` |
| E101 | Laboratório em um clique: máquina virtual descartável para testar arquivo ou programa | Fase 9 | Exe | `motor`, `arq.ler`, `admin` |
| E102 | Catálogo local de ISOs com verificação de hash | Fase 10 | Exe | `arq.ler` |
| E103 | Pendrive bootável a partir de ISO, com travas de segurança | Fase 10 | Exe | `usb`, `motor`, `admin` |
| E104 | Várias ISOs no mesmo pendrive | Fase 10 | Exe | `usb`, `motor`, `admin` |
| E105 | Mídia de recuperação do NordTool, com backup de drivers e arquivos e restauração guiada | Fase 10 | Exe | `usb`, `arq.ler`, `arq.escrever`, `admin` |
| E106 | Painel de monitor seguro: resolução, escala, frequência e perfis por monitor | Fase 10 | Exe | `sistema.alterar` |
| E107 | Resolução personalizada, com backup e restauração | Fase 10 | Exe | `sistema.alterar`, `admin` |
| E108 | Voz e vídeo no chat da equipe do NordTool | Fase 11 | Exe, Web e Apk | `midia`, `nuvem` |
| E109 | Compartilhar a tela em reunião da equipe a partir do exe | Fase 11 | Exe | `tela`, `nuvem` |
| E110 | IA local opcional para resumir notas e PDFs e responder sobre arquivos, sem custo por uso | Fase 11 | Exe | `arq.ler`, `motor` |
| E111 | Painéis de integração: Defender, cofre de senhas e contas conectadas | Fase 11 | Exe | `sistema.ler`, `nuvem` |
| E112 | Lugia Nexus, Ftoo, Strap, AsterPro, Veyon e Adobe: etapas próprias, depois da confirmação… | Fase 11 | Exe | definidas na E015, programa por programa (P7) |
| E113 | Modo “só NordTool”: revisão do que já foi substituído, do que continua externo e por quê… | Fase 11 | Exe | só registro |
| E114 | Auto click no app Android: gestos, script, variação aleatória, Parar sempre visível e… | Fase 5 | Apk | `android.acessibilidade`, `android.sobrepor`, `android.servico` |
| E115 | Uso offline no Web e no Apk: abrir sem internet, fila de mudanças, conflito com escolha e… | Fase 0 | Web e Apk | `navegador` |

**Acréscimo (31/12, zzNICK):** a E016 ganhou a permissão `processos`, porque abrir um programa do menu Iniciar pela paleta é abrir um programa. Ela só abre atalhos `.lnk` de dentro do menu Iniciar, e cada abertura entra no registro da ponte (E007). Frontend #538.

**Acréscimo (31/12, zzNICK):** a E017 ganhou a permissão `processos`, porque abrir um arquivo achado no programa padrão, ou mostrá-lo na pasta, é abrir um programa. Ela só aceita arquivos de dentro das pastas da pessoa (Área de Trabalho, Documentos, Downloads, Imagens, Vídeos, Músicas e OneDrive), só abre direto os tipos de uma lista positiva por extensão (documentos, desenhos, imagens, áudio e vídeo; formatos legados e ODF ficam de fora; não inspeciona o conteúdo) e mostra na pasta qualquer outro tipo, inclusive programa, script, atalho e tipo desconhecido, e cada abertura entra no registro da ponte (E007). Frontend #552.

**Ajuste (31/12, zzNICK):** pela P10 (resposta do Nicolas ao questionário de pendências), o cuidado da permissão `entrada` deixa de desligar quando um jogo abre; o Parar continua sempre visível.
