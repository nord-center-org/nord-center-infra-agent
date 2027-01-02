# SPEC-40 — Plano de implementação

**Situação do plano:** aprovado em 2026-12-31 por zzNICK, pelas recomendações (campo `Plano` da [ficha](README.md)). Ficam com o Nicolas as perguntas de custo e do auto click em jogos online: P3, P4 e P10. O guia completo, com módulos, princípios e critério de pronto, está no [spec.md](spec.md).

## Visão geral

| Etapa | Fase | Repositórios | Embalagem | Depende de |
|---|---|---|---|---|
| E001 Montar a casca do exe em Tauri 2, com o NordTool dentro e o login no cofre do Windows, e… | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | — |
| E002 Registrar, para cada etapa, em que embalagem ela roda e de que permissões precisa | Fase 0 | infra | Exe (painel no Web e no Apk quando a função só existe no Windows) | — |
| E003 Dividir o arquivo principal do NordTool para cada tela carregar só quando for aberta | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | — |
| E115 Uso offline no Web e no Apk: abrir sem internet, fila de mudanças, conflito com escolha e… | Fase 0 | frontend | Web e Apk | E001 |
| E004 Medir no CI o peso e o consumo de cada módulo em todo PR | Fase 0 | infra | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E005 Criar o instalador com atualização automática assinada, canais de desenvolvimento e… | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P3 |
| E006 Ligar a bandeja do sistema, o início com o Windows (opcional) e o atalho global | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E007 Criar a ponte segura entre a tela e o sistema: permissão por função, lista fechada de… | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E008 Criar o auxiliar de administrador: o exe roda sem privilégio, e cada ação que precisa de… | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E009 Gerar o relatório de licenças, conferir cada motor e criar a tela de créditos | Fase 0 | infra | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E010 Escrever o procedimento clean-room: quem observa, quem escreve e o que não pode entrar | Fase 0 | infra | Exe (painel no Web e no Apk quando a função só existe no Windows) | — |
| E011 Definir o contrato comum dos motores externos (entrada, progresso, cancelar, erro… | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E012 Criar o job de CI no Windows, com máquina virtual descartável para testar as ações que… | Fase 0 | infra | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E013 Fazer o app Android companheiro: login, notificação nativa e controle das funções do exe | Fase 0 | frontend (Apk) | Apk | E001 |
| E014 Criar o painel “Meu computador” no site e no app, com presença, versão e aviso de versão… | Fase 0 | backend, frontend | Web e Apk | E001 |
| E015 Fazer o inventário dos programas instalados no PC do Nicolas, cada um classificado como… | Fase 0 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, E010, E011 |
| E016 Paleta de comandos (Alt+Espaço) com apps, comandos do NordTool, calculadora e conversões | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E017 Busca instantânea de arquivos por nome dentro da paleta | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E018 Ranking por uso, favoritos e temas | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E019 Explorador de arquivos com abas, painel duplo e pré-visualização | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E020 Abrir e extrair ZIP, 7z, RAR e TAR pelo menu de contexto do Windows 11 | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E021 Compactar em 7z e ZIP com senha AES-256, volumes e teste de integridade | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E022 Renomear em lote com prévia e desfazer | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E023 Achar duplicados por hash e mandar para a lixeira com seleção segura | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E024 Analisador de disco visual com mapa e maiores arquivos | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E025 Cliente FTP e SFTP com fila, retomada e favoritos | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E026 Sincronizar pastas com a nuvem do NordTool, com prévia do que copia e apaga | Fase 1 | backend, frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P4 |
| E027 Link de compartilhamento de arquivo ou pasta com prazo | Fase 1 | backend, frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P4 |
| E028 Pular para uma pasta recente nas janelas Abrir e Salvar (opcional) | Fase 1 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E029 Limpeza de cache e temporários com prévia item a item e registro | Fase 2 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E030 Desinstalador com busca de resíduos revisável e em lote | Fase 2 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E031 Inicialização: atrasar em vez de só desativar, com descrição simples e desfazer | Fase 2 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E032 Atualizador de programas sobre o WinGet, com prévia | Fase 2 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E033 Ajustes e remoção de excessos do Windows com modo Seguro, ponto de restauração e desfazer | Fase 2 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E034 Saúde do PC em uma tela: disco, inicialização, atualizações e Defender | Fase 2 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E035 Gerenciador de processos em linguagem simples, com prévia ao encerrar | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E036 Clipboard com histórico pesquisável, fixar e etiquetar, cifrado, com prazo e sem guardar… | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E037 Colar limpo ou formatado e atalhos de texto | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E038 OCR de tela para o clipboard ou uma nota, sem internet | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E039 Captura de região ou janela com anotação | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E040 Captura com rolagem, histórico e envio direto para a obra ou tarefa no NordTool | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E041 Gravação curta da tela em MP4 ou GIF | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E042 Fixar janela no topo com atalho | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E043 Zonas de janela e áreas de trabalho que abrem um conjunto de apps | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E044 Barra de tarefas transparente por estado, opcional, que se desliga sozinha se o Windows… | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E045 Dock própria e grupos de ícones na área de trabalho | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E046 Papel de parede animado que pausa em jogo e na bateria, em vários monitores | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E047 Widgets na área de trabalho: relógio, clima e monitores | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E048 Perfis Modo Engenharia, Dev e Edição ligados às permissões do NordTool: abrem o conjunto… | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E049 Gerenciador de projetos e modelos das suítes pesadas, com prévia rápida de DWG, PDF e… | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E050 Launcher de contexto: buscar um programa ou projeto e abrir já no perfil certo | Fase 3 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E051 Painel de hardware com CPU, memória, placa e GPU | Fase 4 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E052 Sensores em tempo real: temperaturas, ventoinhas e voltagens, com ícone na bandeja | Fase 4 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P5 |
| E053 Saúde SMART dos discos com alerta para fazer backup | Fase 4 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E054 Teste de velocidade do disco com perfis | Fase 4 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E055 Inventário completo exportável em HTML e CSV | Fase 4 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E056 Sobreposição de desempenho e alertas de temperatura | Fase 4 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P5 |
| E057 Energia: planos, limite de bateria, “não dormir” e brilho por monitor | Fase 4 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P6 |
| E058 Backup versionado e cifrado para HD externo ou NAS, com restauração testada | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E059 Sincronização contínua entre os PCs do Nicolas, sem nuvem central | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E060 Transferência local entre PC e celular, sem conta e sem cabo | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E061 Auto-clique com atalho para ligar e desligar | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E114 Auto click no app Android: gestos, script, variação aleatória, Parar sempre visível e… | Fase 5 | frontend (Apk) | Apk | E001, P10, E013, E010 |
| E062 Gravador de macros de mouse e teclado, com edição e repetição | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E063 Atalhos globais e ações visuais sem código, com agendamento | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E064 Remapear o teclado com backup e desfazer | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E065 Botões do mouse por programa, com camadas e macros | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E066 Painel de periféricos de mouse, teclado e headset | Fase 5 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P7 |
| E067 Caixa de PDF sobre o editor atual: juntar, dividir, comprimir, converter, proteger e lote | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E068 OCR de PDF sem internet e assinatura simples | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E069 Visualizador de DOCX, XLSX e PPTX dentro do NordTool | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P8 |
| E070 Exportar relatórios e planilhas em XLSX e PDF com acabamento | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E071 Editor de imagem com camadas, para anotar foto de obra e fazer capas | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E072 Player de qualquer formato de mídia, com legendas e velocidade | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E073 Conversor de mídia com predefinições e fila | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E074 Player de estudo: repetir trecho, velocidade fina, marcadores e captura de quadro | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E075 Gravador de tela, webcam e microfone, com cenas básicas e replay | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E076 Integração com o OBS instalado para o uso avançado | Fase 6 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E077 Visualizador DXF com camadas, zoom e medição de distância e área | Fase 7 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E078 Leitura de DWG no mesmo visualizador | Fase 7 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P8 |
| E079 Anotar a planta com medidas, comentários e fotos, e exportar em PDF ligado à obra | Fase 7 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E080 Visualizador IFC com as propriedades dos elementos | Fase 7 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E081 Comparar revisões de planta, sobrepondo versões e destacando a diferença | Fase 7 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E082 Croqui 2D leve sobre a planta, para medição | Fase 7 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E083 Abrir no AutoCAD, ZWCad ou SketchUp instalado e sincronizar as revisões | Fase 7 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E084 Espelhar e controlar o Android no PC, com áudio e gravação | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E085 Gerenciar APKs e arquivos do celular: instalar, listar e transferir | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P7 |
| E086 Usar tablet ou celular como segundo monitor pela rede | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P5 |
| E087 Controle remoto de outro PC com consentimento e registro | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P9 |
| E088 Acesso aos PCs do Nicolas sem ninguém do outro lado, só com aparelhos pareados, dois… | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P9 |
| E089 Transferência de arquivos e chat dentro da sessão remota | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P9 |
| E090 Clientes OpenVPN e WireGuard com perfis importados e painel do Tailscale | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E091 Analisador de Wi-Fi: redes, sinal, canal, interferência e recomendação | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E092 Teste de rede com ping, velocidade, histórico e diagnóstico guiado | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E093 Telefonia SIP embutida | Fase 8 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P6 |
| E094 Cliente SQL para MySQL e PostgreSQL, com navegação e editor com autocompletar | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E095 Importar e exportar CSV, diagrama de tabelas e usuários com prévia do SQL | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E096 Painel dos servidores MySQL e PostgreSQL locais: instalar, iniciar e parar | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E097 Git visual: status, commit, branch, histórico e diferenças | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E098 Terminal com perfis PowerShell e WSL e servidores SSH salvos | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E099 Editor de código leve e abrir o projeto no VS Code | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E100 Painel de máquinas virtuais do VirtualBox, Hyper-V e WSL | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E101 Laboratório em um clique: máquina virtual descartável para testar arquivo ou programa | Fase 9 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E102 Catálogo local de ISOs com verificação de hash | Fase 10 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P7 |
| E103 Pendrive bootável a partir de ISO, com travas de segurança | Fase 10 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E104 Várias ISOs no mesmo pendrive | Fase 10 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E105 Mídia de recuperação do NordTool, com backup de drivers e arquivos e restauração guiada | Fase 10 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E106 Painel de monitor seguro: resolução, escala, frequência e perfis por monitor | Fase 10 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E107 Resolução personalizada, com backup e restauração | Fase 10 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E108 Voz e vídeo no chat da equipe do NordTool | Fase 11 | backend, frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E109 Compartilhar a tela em reunião da equipe a partir do exe | Fase 11 | backend, frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E110 IA local opcional para resumir notas e PDFs e responder sobre arquivos, sem custo por uso | Fase 11 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E111 Painéis de integração: Defender, cofre de senhas e contas conectadas | Fase 11 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |
| E112 Lugia Nexus, Ftoo, Strap, AsterPro, Veyon e Adobe: etapas próprias, depois da confirmação… | Fase 11 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001, P7 |
| E113 Modo “só NordTool”: revisão do que já foi substituído, do que continua externo e por quê… | Fase 11 | frontend | Exe (painel no Web e no Apk quando a função só existe no Windows) | E001 |

**Ordem e paralelismo:** as fases andam em ordem (0 a 11). Dentro de uma fase, etapas que não mexem nos mesmos arquivos podem andar juntas, no máximo duas frentes por vez. A E003 (dividir o arquivo principal) já tem código na develop pelo frontend #469, que entrou no #481 em 30/12; ela é marcada como concluída depois da aprovação do plano. Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03), na ordem SQL, backend, frontend e infra.

## E001 — Montar a casca do exe em Tauri 2, com o NordTool dentro e o login no cofre do Windows, e…

Montar a casca do exe em Tauri 2, com o NordTool dentro e o login no cofre do Windows, e abrir o NordTool logado.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** `src-tauri/` no frontend (P2), com o mesmo build do Web embutido no exe. O login volta pelo token do aparelho, como no app Android (`/auth/aparelho/entrar`), e o token fica no Gerenciador de Credenciais do Windows pelos comandos `cofre_ler`, `cofre_gravar` e `cofre_apagar`. A senha nunca vai para o cofre. Sair da conta desconecta o aparelho e limpa o cofre.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** no Railway, serviço do backend, acrescentar `http://tauri.localhost` (a origem da tela dentro do exe no Windows) à variável `NORD_CORS_ORIGINS`, separada por vírgula, sem apagar as outras. Conferir: no exe, a tela de login entra sem erro de rede. **Confirmado:** sim (2026-12-31, zzNICK)

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E002 — Registrar, para cada etapa, em que embalagem ela roda e de que permissões precisa

Registrar, para cada etapa, em que embalagem ela roda e de que permissões precisa.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E003 — Dividir o arquivo principal do NordTool para cada tela carregar só quando for aberta

Dividir o arquivo principal do NordTool para cada tela carregar só quando for aberta. Concluída.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E004 — Medir no CI o peso e o consumo de cada módulo em todo PR

Medir no CI o peso e o consumo de cada módulo em todo PR.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** o peso foi resolvido nesta etapa, e o consumo do exe ficou para depois.

- **Peso:** `scripts/peso-modulos.mjs` no frontend mede em todo PR, pelo manifesto do build, o JS e o CSS gzip da base da app e o que cada página sob demanda acrescenta a ela. A tabela vai para o resumo do job "Lint, Build & Testes".
- **Orçamento:** fica em `scripts/orcamento-modulos.json`:
  - base até 330 kB (313,7 kB em 31/12);
  - módulo até 200 kB;
  - 10 exceções nomeadas com o peso de 31/12 mais 5%.

  Por enquanto o orçamento só avisa, como o dos games. O `--estrito` o torna bloqueante.
- **Consumo do exe:** a memória e a CPU com o hub parado e o tempo de abrir (princípio 9) ficam para o job do Windows (E012), depois que o exe da E001 entrar no develop.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E005 — Criar o instalador com atualização automática assinada, canais de desenvolvimento e…

Criar o instalador com atualização automática assinada, canais de desenvolvimento e produção, volta de versão sem perder dados e assinatura de código.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P3 (certificado de assinatura de código) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
3. 👤 **Nicolas:** guardar o certificado e a senha de assinatura nos secrets do repositório. Conferir: o job de release assina o instalador. **Confirmado:** pendente

**Entrega, parte 1 (31/12, zzNICK):** frontend #557, na branch `feature-spec-40-e005-botao-download`, pedido do Nicolas em 31/12: o canal de desenvolvimento. O job "Exe Windows" publica o instalador do develop na pré-release fixa `exe-develop` do repositório público do frontend, com nome fixo, sem custo; no menu, ao lado da Lugia, um botão de download oferece o Exe (Windows) e o Apk (Android), no lugar da linha "Baixar app Android". Seguem para as próximas partes a atualização automática assinada pela chave do Tauri (P3), o canal de produção e a volta de versão; o passo 3 (certificado) fica para antes de distribuir fora da equipe.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E006 — Ligar a bandeja do sistema, o início com o Windows (opcional) e o atalho global

Ligar a bandeja do sistema, o início com o Windows (opcional) e o atalho global.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** a casca do exe ganhou a bandeja, o início com o Windows e o atalho global (frontend `src-tauri/src/bandeja.rs`), com uma seção em Configurações → Sobre que só aparece no exe.

- **Bandeja:** fechar a janela deixa o NordTool na bandeja. Um clique no ícone traz a janela de volta. O menu tem "Abrir o NordTool", "Iniciar com o Windows" e "Sair do NordTool". Abrir o exe de novo só traz a janela que já está aberta (uma instância só).
- **Início com o Windows:** vem desligado. Ligado pela bandeja ou pelas Configurações, o Windows abre o NordTool escondido na bandeja (`--bandeja`). Usa o plugin oficial de autostart do Tauri, que grava só na chave de inicialização do próprio usuário (permissão `sistema.alterar`, desfeita ao desligar).
- **Atalho global:** Ctrl+Alt+N mostra e esconde a janela. Pode ser trocado apertando a combinação nas Configurações, desligado ou voltado ao padrão (permissão `atalho`, trocável e desligável). Fica em `preferencias.json` na pasta de configuração do NordTool.
  - Exige Ctrl, Alt, Shift ou Win junto com a tecla.
  - Recusa Alt+Espaço, que fica para a paleta da E016.
  - Se outro programa já usa a combinação, o atalho anterior volta e a tela avisa.
- **Comandos novos:** `exe_preferencias`, `exe_inicio` e `exe_atalho`, cada um com a sua permissão na capability da janela principal.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E007 — Criar a ponte segura entre a tela e o sistema: permissão por função, lista fechada de…

Criar a ponte segura entre a tela e o sistema: permissão por função, lista fechada de motores conferidos por hash, registro e desfazer.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** a ponte fica em `src-tauri/src/ponte.rs` no frontend, em duas partes pela branch mãe: o lado nativo e a tela.

- **Permissão por função:** `src-tauri/ponte.json` lista cada módulo do exe com a sua etapa e as permissões registradas para ela em [embalagem-e-permissoes.md](embalagem-e-permissoes.md).
  - A ponte recusa permissão que não está registrada para o módulo e permissão que a pessoa desligou.
  - Por padrão, as registradas vêm ligadas. O cuidado de cada uma (prévia, aviso visível, Parar) fica na própria etapa, para não pedir confirmação duas vezes.
  - O exe confere o `ponte.json` ao abrir, e um teste confere que ele só usa permissões da lista de 24.
  - Hoje só o módulo `exe` (E006) está na ponte. O cofre da E001 fica fora, porque sem ele o login não volta.
- **Lista fechada de motores:** um motor só roda se estiver no `ponte.json`, com o executável dentro da pasta dele e o sha256 conferido antes (contrato da E011). A lista começa vazia; cada etapa que traz um motor o acrescenta por PR.
- **Registro e desfazer:** cada ação entra em `registro.jsonl`, na pasta de configuração do NordTool. O registro guarda as últimas 500 ações; linha estragada é ignorada.
  - O jeito de desfazer é uma lista fechada de tipos. Por enquanto são dois: o atalho anterior e o início com o Windows anterior, que vieram da E006.
  - Desfazer só vale uma vez e também passa pela permissão.
- **Tela:** em Configurações → Sobre → NordTool para Windows → "Permissões e registro", liga e desliga cada permissão por módulo e mostra o que o NordTool fez no PC, com Desfazer no que tem volta.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E008 — Criar o auxiliar de administrador: o exe roda sem privilégio, e cada ação que precisa de…

Criar o auxiliar de administrador: o exe roda sem privilégio, e cada ação que precisa de administrador pede confirmação do Windows e está numa lista.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** o auxiliar fica em `src-tauri/src/admin.rs` no frontend.

- **Sem privilégio por padrão:** o exe continua rodando sem privilégio. Uma ação de administrador abre o próprio exe de novo com `--auxiliar-admin`, pelo verbo `runas`, e o Windows mostra a confirmação (UAC).
- **Depois do "Sim":** o auxiliar roda sem janela, faz só aquela ação e sai. O exe espera pelo código de saída; o "Não" na confirmação vira a mensagem "você não confirmou no Windows".
- **Lista fechada:** as ações são um tipo fechado (`Acao`), e o lado elevado confere o pedido de novo, porque ele chega pela linha de comando. O pedido vai como JSON em hexadecimal, recusado se mal formado ou se passar de 4 KB. Cada etapa com `admin` acrescenta a sua ação por PR.
  - A primeira ação é o ponto de restauração do Windows, que as E033, E064 e E107 vão usar antes de mudar o sistema.
  - A descrição aceita até 60 letras, números e pontuação simples, para nunca quebrar o comando.
- **Pela ponte (E007):** o módulo `auxiliar` tem a permissão `admin`. Desligada nas Configurações, nenhuma ação de administrador roda. Cada ação feita entra no registro.
- **Tela:** em Configurações → NordTool para Windows, o botão "Criar agora" pede um ponto de restauração, o que serve para conferir o auxiliar no PC.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E009 — Gerar o relatório de licenças, conferir cada motor e criar a tela de créditos

Gerar o relatório de licenças, conferir cada motor e criar a tela de créditos.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** `scripts/licencas.mjs` no frontend classifica a licença de cada dependência de produção do `package-lock.json` e, com `--cargo`, dos crates do `src-tauri`. A classificação tem três níveis:

- **Permitida:** MIT, Apache, BSD e similares.
- **A revisar:** LGPL, MPL e pacotes sem licença declarada. Passam só com o motivo registrado em `licencas-excecoes.json`.
- **Proibida:** GPL, AGPL e SSPL. Reprovam sempre.

O passo "Licenças das dependências" roda no job de vulnerabilidades do pipeline e no `scripts/verificar.sh`. O build grava `creditos.json`, que a tela **Configurações → Sobre → Créditos e licenças** (`/creditos`) mostra com busca e contagem por licença no Web, no Apk e no Exe.

Ainda não há motor externo integrado. Cada motor entra pelo contrato da E011, que exige o nome, a versão, a licença e o hash. O inventário da pasta de referências do Nicolas fica para quando a pasta estiver no Remote Control do PC Lugia.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E010 — Escrever o procedimento clean-room: quem observa, quem escreve e o que não pode entrar

Escrever o procedimento clean-room: quem observa, quem escreve e o que não pode entrar.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E011 — Definir o contrato comum dos motores externos (entrada, progresso, cancelar, erro…

Definir o contrato comum dos motores externos (entrada, progresso, cancelar, erro, processo separado, pasta temporária), com teste de contrato e de falha obrigatório.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** o contrato v1 está em `scripts/motores/contrato.mjs` no frontend.

- **Manifesto `motor.json`:** id, nome, versão, licença SPDX, fonte https oficial, sha256 do executável, executável relativo, permissões da lista da E002 e tempo máximo.
- **Processo separado:** o motor roda numa pasta temporária só da tarefa (`NORDTOOL_TEMP`), apagada sempre, e recebe só o `PATH` e essa pasta no ambiente.
- **Entrada e cancelamento:** uma linha JSON no stdin. O motor tem 5 s para sair depois do pedido de cancelar e, se não sair, é morto. O mesmo vale ao passar do tempo máximo.
- **Saída:** eventos JSON por linha no stdout (progresso, aviso, resultado e erro, com códigos fechados). Qualquer outra coisa é erro `CONTRATO`.
- **Executor de referência:** `scripts/motores/executar.mjs`.
- **Testes obrigatórios:** `tests/motores-contrato.test.mjs`, com o motor falso. Todo motor novo passa por eles, e o anfitrião em Rust do exe, que entra com o primeiro motor do Windows, segue os mesmos casos.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E012 — Criar o job de CI no Windows, com máquina virtual descartável para testar as ações que…

Criar o job de CI no Windows, com máquina virtual descartável para testar as ações que podem estragar o PC.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Como ficou:** o job "Exe Windows" (`.github/workflows/exe-windows.yml` no frontend) roda num runner Windows descartável do GitHub, que começa limpo e some no fim.

- **Testes:** roda os testes de contrato dos motores e o `cargo test` do exe com `--include-ignored`. Teste em Rust que mexe no sistema leva `#[ignore]` e só roda ali.
- **Instalador:** gera o instalador NSIS e o publica como artefato `nordtool-windows`.
- **Prova:** passou em 9 min, com instalador de 18 MB, no rascunho #501, que juntou E001, E011 e o job.
- **Consumo do exe:** o passo "Consumo do exe parado" (`scripts/consumo-exe.ps1`, frontend #504) mede o tempo até a janela, e a memória e a CPU do exe mais o WebView2 em 15 s parado. Por enquanto só avisa.
  - **Primeira medida (31/12, VM sem GPU):** a janela abriu em 0,25 s; parado, o exe usou 509 MB de memória e 66 % de CPU.
  - **Leitura:** memória e CPU passam do princípio 9 (300 MB e quase nada de CPU parado). A tela de login tem animações (cena da obra e mascote), que na VM sem GPU rodam no processador.
  - **Próximo passo:** a etapa que cuidar do desempenho do exe confere os números no PC do Nicolas e pausa a animação com a janela escondida ou minimizada.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** no GitHub do frontend, em Settings → Secrets and variables → Actions → **Variables**, criar `NORDTOOL_API_URL` com a URL pública da API, a mesma do `VITE_API_BASE_URL` do Railway. Não é segredo. Conferir: o job "Exe Windows" do develop gera o instalador, e o login funciona nele. **Confirmado:** pendente
3. 🤖 Medir no job o tempo de abrir e a memória e a CPU do exe parado, contra o princípio 9.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas. O job gera o exe da E001 como artefato, e no PC do Nicolas ele abre, entra, fecha e abre de novo já logado (o login depende do passo 👤 do CORS da E001).

## E013 — Fazer o app Android companheiro: login, notificação nativa e controle das funções do exe

Fazer o app Android companheiro: login, notificação nativa e controle das funções do exe.

**Fase:** Fase 0: fundação. **Embalagem:** Apk.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega, parte 1 (31/12, zzNICK):** frontend #515, na branch `feature-spec-40-e013-apk-companheiro`. O Exe manda o sinal de presença da E014 a cada minuto com a pessoa logada (id fixo do computador, nome que ela escolhe, versão do Tauri), e a tela Meu computador ganha "Renomear" dentro do Exe. O login e os avisos nativos do Apk já existiam antes da SPEC-40 (ponte `NordAndroid` e a tarefa de 15 minutos). Falta a parte 2: o Apk mandar comandos para o computador, que depende da ponte segura da E007.

**Entrega, parte 2 (31/12, zzNICK):** backend #291 e frontend #518. Em Meu computador, outro computador online ganha "Trazer para a frente": o pedido fica no backend (lista fechada, hoje só `MOSTRAR_NORDTOOL`; só para computador da própria pessoa e online; descartado em 2 minutos) e volta ao Exe na resposta do próximo sinal. O Exe roda `companheiro_mostrar`, que passa pela ponte da E007 no módulo `companheiro` com a permissão `nuvem` (a registrada para a E013 na E002), pode ser desligado nas Configurações e entra no registro. Comando novo entra junto no backend, no `COMANDOS_EXE` da tela e na ponte. Com as duas partes, a etapa fica pronta para concluir depois dos merges e da rodada no Windows.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E014 — Criar o painel “Meu computador” no site e no app, com presença, versão e aviso de versão…

Criar o painel “Meu computador” no site e no app, com presença, versão e aviso de versão mínima pelo backend.

**Fase:** Fase 0: fundação. **Embalagem:** Web e Apk.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega (31/12, zzNICK):** parte 1 no backend #281 e parte 2 no frontend #506, na branch `feature-spec-40-e014-meu-computador`.

- **Backend:** o Exe manda `POST /api/v1/nord-tool/computadores/presenca` a cada minuto (aparelho, nome, versão 1.2.3, plataforma `exe`), e o site e o Apk leem `GET /api/v1/nord-tool/computadores`. Online é sinal nos últimos 2 minutos; sem sinal por 30 dias o computador sai da lista; no máximo 10 por pessoa. A presença fica na memória do backend, sem tabela nova, porque vale por minutos e o deploy de SQL da develop está segurado.
- **Versão mínima:** vem da variável `NORD_EXE_VERSAO_MINIMA` do backend no Railway. O padrão `0.0.0` não bloqueia ninguém, então não há passo 👤 para a etapa entrar; o Nicolas sobe o valor quando quiser obrigar a atualização.
- **Frontend:** tela Meu computador em Configurações (`/conta/computadores`), no Web e no Apk, com selo Online, Offline ou "Precisa atualizar o NordTool".
- **Ligação com o Exe:** o envio do sinal fica no lado do Exe (E001, frontend #498). Quando os dois estiverem na develop, ele entra num PR pequeno desta etapa ou da E006.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E015 — Fazer o inventário dos programas instalados no PC do Nicolas, cada um classificado como…

Fazer o inventário dos programas instalados no PC do Nicolas, cada um classificado como integração, clean-room ou atalho. Pasta das referências (Nicolas, 30/12): C:\Users\nickg\OneDrive\Documents\13 - Programas. Alguns itens são pastas com os arquivos do programa. Cada item entra no inventário com nome, versão e licença. Só o que tem licença aberta e compatível pode ser integrado, e mesmo assim como motor separado, pelo contrato da etapa 11, baixado da fonte oficial e conferido por hash. Programa proprietário fica como atalho ou vira função refeita pelo procedimento clean-room da etapa 10, sem copiar arquivo, código ou arte dele. Para a leitura, a pasta precisa estar entre as pastas do Remote Control no PC Lugia.

**Fase:** Fase 0: fundação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** deixar o PC Lugia conectado ao Remote Control com a pasta `C:\Users\nickg\OneDrive\Documents\13 - Programas` entre as pastas da sessão. Conferir: a pasta aparece na lista do Remote Control. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
3. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Entrega, parte 1 (31/12, zzNICK):** o inventário em [contexto/inventario-programas.md](contexto/inventario-programas.md), levantado numa sessão de Remote Control no Lugia, só leitura: 91 pastas, cada programa com versão, licença e a classificação em integração, clean-room ou atalho, com a etapa em que entra. Falta conferir as licenças na fonte oficial (E009), o Nicolas responder os itens "a confirmar" e a rodada no PC (passo 3).

**Respostas (31/12, zzNICK):** o Nicolas respondeu os itens "A confirmar" no questionário de pendências; ficam em [contexto/inventario-programas.md](contexto/inventario-programas.md), seção "Respostas do Nicolas (31/12)", e nas decisões D6 a D9. Falta o passo 3, a rodada no PC.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E016 — Paleta de comandos (Alt+Espaço) com apps, comandos do NordTool, calculadora e conversões

Paleta de comandos (Alt+Espaço) com apps, comandos do NordTool, calculadora e conversões.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega, parte 1 (31/12, zzNICK):** frontend #536, na branch `feature-spec-40-e016-paleta`. A paleta abre com Ctrl+K no Web e no Apk e com Alt+Espaço global no Exe, pela ponte da E007 (módulo `paleta`, permissões `atalho` e `sistema.ler`, as da E016 na E002). Ela abre as telas que a pessoa pode ver, faz contas sem `eval` e converte comprimento, área, volume, massa e temperatura. A paleta também vale no Web e no Apk porque não depende do Windows. Falta a parte 2: os programas instalados no Windows dentro da paleta (`sistema.ler`).

**Entrega, parte 2 (31/12, zzNICK):** frontend #538, na branch `feature-spec-40-e016-paleta-002`. No Exe, a paleta lista os programas do menu Iniciar (`sistema.ler`) e abre o escolhido (`processos`, acrescentada à E016 na E002), só atalhos `.lnk` de dentro do menu Iniciar e com registro na ponte. Com as duas partes, a etapa fica pronta para concluir depois dos merges.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E017 — Busca instantânea de arquivos por nome dentro da paleta

Busca instantânea de arquivos por nome dentro da paleta.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega (31/12, zzNICK):** frontend #552, na branch `feature-spec-40-e017-busca-arquivos`. No Exe, a paleta acha arquivos pelo nome, sem acento, nas pastas da pessoa, com um índice só na memória refeito a cada 5 minutos (módulo `arquivos` da ponte, `arq.ler`). Enter abre o arquivo e Ctrl+Enter mostra na pasta (`processos`, acrescentada à E017 em [embalagem-e-permissoes.md](embalagem-e-permissoes.md)); só abre direto os tipos de uma lista positiva por extensão (documentos, desenhos, imagens, áudio e vídeo; formatos legados e ODF ficam de fora; não inspeciona o conteúdo); qualquer outro tipo só é mostrado na pasta.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E018 — Ranking por uso, favoritos e temas

Ranking por uso, favoritos e temas.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega (31/12, zzNICK):** frontend #559, na branch `feature-spec-40-e018-ranking-favoritos`. A paleta reordena pelo uso (cada uso pesa metade a cada 14 dias; conta e conversão seguem no topo), marca até 20 favoritos pela estrela ou por Ctrl+D (aparecem com a busca vazia) e troca a cor e a densidade das linhas pelo rodapé; o claro e o escuro seguem o tema do NordTool. Tudo fica no aparelho, igual no Web, no Apk e no Exe, sem permissão nova.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E019 — Explorador de arquivos com abas, painel duplo e pré-visualização

Explorador de arquivos com abas, painel duplo e pré-visualização.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega, parte 1 (31/12, zzNICK):** frontend #562, na branch `feature-spec-40-e019-explorador`. No Exe, Ferramentas → Explorador de arquivos abre as pastas da pessoa (as mesmas da E017) em abas e em dois painéis, com caminho clicável, filtro sem acento, tamanho e data (módulo `explorador` da ponte, só `arq.ler` nesta parte). Abrir um arquivo usa o comando da E017, com a mesma lista positiva. No Web e no Apk a tela explica que é do Exe e oferece o download. Seguem a pré-visualização (parte 2) e copiar, mover, renomear e mandar para a lixeira (parte 3, `arq.escrever` e `arq.lixeira`).

**Entrega, parte 2 (31/12, zzNICK):** frontend #565, na branch `feature-spec-40-e019-explorador-002`. Um clique num arquivo mostra embaixo a pré-visualização: imagem até 8 MB ou o começo do texto até 64 KB, com tamanho e data (comando `explorador_previa`, `arq.ler`, só dentro das pastas da pessoa). SVG, PDF, páginas e os demais tipos não são lidos. O botão Pré-visualização liga e desliga.

**Entrega, parte 3 (31/12, zzNICK):** frontend #566, na branch `feature-spec-40-e019-explorador-003`. Com um item selecionado, F5 copia e F6 move para a pasta do outro painel, F2 renomeia e Delete manda para a Lixeira do Windows (comandos `explorador_copiar`, `explorador_mover`, `explorador_renomear` com `arq.escrever` e `explorador_lixeira` com `arq.lixeira`). Tudo fica dentro das pastas da pessoa, nada é sobrescrito (nome repetido ganha número) e as pastas principais e os atalhos simbólicos não são mexidos. Cada ação entra no registro da ponte (E007): copiar, mover e renomear se desfazem pelo registro, com Ctrl+Z ou o botão Desfazer (a cópia desfeita vai para a lixeira), e o que foi para a lixeira volta pela Lixeira do Windows. **Acréscimo:** dois tipos novos de desfazer na ponte, `mover` e `copia`.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E020 — Abrir e extrair ZIP, 7z, RAR e TAR pelo menu de contexto do Windows 11

Abrir e extrair ZIP, 7z, RAR e TAR pelo menu de contexto do Windows 11.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega, parte 1 (31/12, zzNICK):** frontend #568, na branch `feature-spec-40-e020-compactados`. No explorador da E019, um clique num ZIP, 7z, RAR, TAR (e gz, bz2, xz, cab) mostra o conteúdo, até 2.000 nomes, e Extrair cria uma pasta nova ao lado, sem sobrescrever nada (módulo `compactados` da ponte, `arq.ler` e `arq.escrever`). Desfazer manda a pasta extraída para a lixeira. Segue a parte 2: a entrada no menu de contexto do Windows 11 (`sistema.alterar`).

**Acréscimo (decisão da Helena, 31/12):** o extrator é o `tar.exe` que já vem no Windows (libarchive; o Windows 11 atual abre também 7z e RAR), chamado pelo caminho completo em System32. Assim nada é baixado, não há custo nem licença nova, e a permissão `motor` não é usada nesta etapa. Um Windows mais antigo que não abra 7z ou RAR mostra uma mensagem clara. Se o Nicolas preferir o 7-Zip como motor da camada 2, ele entra pelo contrato da E011 numa etapa própria.

**Entrega, parte 2 (31/12, zzNICK):** frontend #570, na branch `feature-spec-40-e020-compactados-002`. O botão Menu do Windows, no explorador, põe "Abrir com o NordTool" no clique com o botão direito dos arquivos compactados, só na conta da pessoa (HKCU, sem administrador). No Windows 11 a entrada fica em "Mostrar mais opções", porque o menu novo só aceita apps empacotados. O exe recebe `--compactado <arquivo>`, também quando já está aberto, e abre o explorador na pasta com o arquivo selecionado. Nada é extraído sem a pessoa apertar Extrair, e um arquivo fora das pastas da pessoa mostra o aviso do explorador. Ligar e desligar usa `sistema.alterar` e se desfaz pelo registro da ponte. **Acréscimo:** tipo novo de desfazer `menu`.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E021 — Compactar em 7z e ZIP com senha AES-256, volumes e teste de integridade

Compactar em 7z e ZIP com senha AES-256, volumes e teste de integridade.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega, parte 1 (31/12, zzNICK):** frontend #571, na branch `feature-spec-40-e021-compactar`. No explorador, com um arquivo ou pasta selecionado, os botões ZIP e 7z criam um compactado novo ao lado, sem senha e sem sobrescrever nada. Testar lê o compactado inteiro e diz se está íntegro, sem gravar nada (módulo `compactados`, `arq.escrever` e `arq.ler`, com o mesmo `tar.exe` do Windows da E020). Desfazer manda o compactado novo para a lixeira.

**Pendente com o Nicolas (31/12):** o `tar.exe` do Windows não põe senha AES-256 nem divide em volumes. Para a parte 2 a Helena propôs o 7-Zip (gratuito, LGPL) como primeiro motor da camada 2, baixado só quando a função é ligada e conferido por hash, pelo contrato da E011. A parte 2 espera a resposta dele.

**Situação (01/01, pedido do Nicolas):** a parte 1 está no develop, mas sem uso: a contenção do frontend #569 deixa o explorador só de leitura e tira o compactar da tela. A parte 2 espera duas coisas: a resposta do Nicolas sobre o 7-Zip e o OK do Bento nas correções de segurança do explorador (frontend #573, #574, #578 e #583, em rascunho), que valem também para o compactar.

**Decisão (01/01, pela autorização do Nicolas de 18/12):** o Nicolas mandou que as decisões de dono sigam as recomendações da equipe. Fica adotado o 7-Zip (gratuito, LGPL) como primeiro motor da camada 2 para a parte 2, pelo contrato da E011: baixado só quando a função é ligada, conferido por hash e listado nos créditos da E009. A parte 2 continua parada até o OK do Bento nas correções do explorador, porque compactar grava arquivos e a escrita segue desligada (frontend #569).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E022 — Renomear em lote com prévia e desfazer

Renomear em lote com prévia e desfazer.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Situação (01/01, pedido do Nicolas):** pausada. Renomear grava no disco, então só começa depois que o Bento aprovar as correções do explorador e a escrita for religada (correção 5). A reserva do infra #585 segue em rascunho.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E023 — Achar duplicados por hash e mandar para a lixeira com seleção segura

Achar duplicados por hash e mandar para a lixeira com seleção segura.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Situação (01/01, pedido do Nicolas):** espera como a E022, porque manda itens para a lixeira pelo mesmo caminho de escrita do explorador.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E024 — Analisador de disco visual com mapa e maiores arquivos

Analisador de disco visual com mapa e maiores arquivos.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega em andamento (01/01, zzNICK):** na branch `feature-spec-40-e024-analisador-disco`, adiantada porque só lê (`arq.ler`) e não depende da escrita do explorador. A tela percorre uma pasta escolhida dentro das pastas da pessoa, com teto de itens e de tempo e botão Parar, e mostra o mapa por tamanho e a lista dos maiores arquivos. Não mexe em nada: apagar ou mover pelo analisador fica para depois que a escrita do explorador voltar.

**Entrega, parte 1 (01/01, zzNICK):** frontend #595, branch `feature-spec-40-e024-analisador-disco`. O módulo `analisador`, só com `arq.ler`, e os comandos `analisador_raizes`, `analisador_analisar` e `analisador_parar`. A leitura fica presa à identidade de cada pasta: abre sem seguir ponto de nova análise, lista pelo handle e só desce numa subpasta se o objeto aberto for o que a pasta de cima listou. Uma análise por vez, e Parar vale só para o pedido dele. Tetos de 500 mil itens, 64 níveis e 2 minutos; o mapa guarda 3 níveis e os 40 maiores itens por pasta, e a lista os 50 maiores arquivos. A tela vem na parte 2 (`feature-spec-40-e024-analisador-disco-002`).

**Revisão da parte 1 (01/01, zzNICK):** depois das revisões do Bento, a parte 1 (#595) ficou só com o módulo, sem registrar os comandos; a capability, o módulo na ponte e os comandos entram na parte 2 (frontend #597, em rascunho), junto com a tela. A raiz autorizada agora abre por handle na autorização, antes da conferência do caminho, e a análise desce desse handle, com teste de troca do ancestral da raiz e da própria raiz. Na tela, cada pedido tem número que não se repete, e sair da tela para só o pedido ativo. Nada entra no develop sem o OK do Bento no head.

**Entrega, parte 2 (01/01, zzNICK, em rascunho):** frontend #597, branch `feature-spec-40-e024-analisador-disco-002`. A parte 1 entrou no develop pelo #595 depois do OK do Bento. A parte 2 registra o módulo `analisador` na ponte (só `arq.ler`), a capability e os três comandos, e traz a tela Analisador de disco: escolha da pasta, Analisar e Parar, mapa por tamanho com navegação por pasta e a lista dos maiores arquivos, além do item no menu, na busca, no tutorial e nas novidades. Cada análise da tela tem número que não se repete, sair da tela para só a análise em curso, e resposta antiga não mexe na tela nova. Fica em rascunho até a revisão do Bento.

**Revisão da parte 2 (01/01, zzNICK):** o Bento aprovou o #597 no head `15db973`, depois de três ajustes: número de pedido que não se repete e descarte ao sair da tela, a vez reservada antes de enfileirar o trabalho (Parar logo no início vale) e prazo e sinal também na procura da pasta. A escrita do explorador continua desligada. A E024 só fecha quando a parte 2 estiver no develop.

**Concluída (01/01, zzNICK):** a parte 2 entrou no develop pelo #597 (squash `650879b`), depois do OK do Bento no head e com CI, Codex e testes no Windows verdes. Apagar ou mover arquivos pelo analisador fica para depois que a escrita do explorador voltar.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E025 — Cliente FTP e SFTP com fila, retomada e favoritos

Cliente FTP e SFTP com fila, retomada e favoritos.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E026 — Sincronizar pastas com a nuvem do NordTool, com prévia do que copia e apaga

Sincronizar pastas com a nuvem do NordTool, com prévia do que copia e apaga.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P4 (custo de armazenamento da nuvem e do sync) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Ajuste (31/12, zzNICK):** pela P4, os arquivos ficam no OneDrive do Nicolas, usado como servidor de arquivos e acessado com a conta dele; a nuvem do NordTool guarda só o índice e as preferências, sem custo novo.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E027 — Link de compartilhamento de arquivo ou pasta com prazo

Link de compartilhamento de arquivo ou pasta com prazo.

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P4 (custo de armazenamento da nuvem e do sync) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Ajuste (31/12, zzNICK):** pela P4, os arquivos ficam no OneDrive do Nicolas, usado como servidor de arquivos e acessado com a conta dele; a nuvem do NordTool guarda só o índice e as preferências, sem custo novo.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E028 — Pular para uma pasta recente nas janelas Abrir e Salvar (opcional)

Pular para uma pasta recente nas janelas Abrir e Salvar (opcional).

**Fase:** Fase 1: paleta de comandos e arquivos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E029 — Limpeza de cache e temporários com prévia item a item e registro

Limpeza de cache e temporários com prévia item a item e registro.

**Fase:** Fase 2: manutenção com confiança. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC dele com os temporários reais, como manda o critério de pronto ao fim de cada fase: listar, marcar alguns itens, mandar para a Lixeira e restaurar um pela Lixeira. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `limpeza` (`arq.ler` e `arq.lixeira`) lista item a item os temporários e caches da conta, sem admin (Temp da conta, despejos de travamento, relatórios de erro do Windows e cache do DirectX), do maior para o menor, e manda para a Lixeira do Windows só o que a pessoa marcar; itens mexidos nas últimas 24 horas, atalhos e junções ficam de fora, e cada limpeza entra no registro da ponte. Parte 2: as pastas que pedem admin (Temp do Windows, cache do Windows Update), com pedido de elevação a cada vez. Pela mensagem do Nicolas de 02/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (01/01, zzNICK):** frontend #705, mesclado (squash `215adac`) com CI, o exe de teste e o Codex verdes. A tela Ferramentas > Limpeza de temporários lista item a item e manda para a Lixeira só o que a pessoa marca e confirma; o Exe confere cada item de novo antes. Ficam a parte 2 (pastas que pedem admin) e o passo 2, a rodada no PC do Nicolas, pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E030 — Desinstalador com busca de resíduos revisável e em lote

Desinstalador com busca de resíduos revisável e em lote.

**Fase:** Fase 2: manutenção com confiança. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC dele, como manda o critério de pronto ao fim de cada fase: desinstalar pelo NordTool um programa que ele não usa, conferir que saiu da lista do Windows e que o registro da ponte anotou. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `desinstalador` (`sistema.ler` e `admin`) lista os programas das listas de desinstalação do Windows com tamanho, data e pasta, com busca e ordem, e abre o desinstalador gravado pelo próprio programa para os que a pessoa marcar, um por vez, esperando cada um fechar; o comando é lido de novo do registro pelo id, nunca vem da tela, e o MsiExec com /I vira /X. Parte 2: depois de desinstalar, a busca de resíduos (pastas em Arquivos de Programas e AppData e chaves do registro com o nome do programa), revisável item a item e mandada para a Lixeira (`arq.lixeira`). Pela mensagem do Nicolas de 02/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (01/01, zzNICK):** frontend #707, mesclado (squash `a634513`) com CI, o exe de teste e o Codex verdes. A tela Ferramentas > Desinstalador lista os programas com busca e ordem e abre o desinstalador de cada um marcado, um por vez; cancelar a confirmação do Windows para a fila. Ficam a parte 2 (busca de resíduos) e o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 2 (01/01, zzNICK):** frontend #709, mesclado (squash `e373054`) com CI, o exe de teste e o Codex verdes. Depois da fila, o NordTool procura pelo nome do programa as pastas que sobraram em AppData, AppData\Local\Programs, Arquivos de Programas e ProgramData (na raiz ou dentro da pasta do fabricante), mostra cada uma para revisar e manda para a Lixeira só as da conta que a pessoa deixar marcadas; nomes genéricos nunca viram resto. Ficam para depois: as pastas que pedem administrador (Arquivos de Programas e ProgramData, pelo auxiliar da E008), as chaves que sobram no registro e o passo 2, a rodada no PC do Nicolas, pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E031 — Inicialização: atrasar em vez de só desativar, com descrição simples e desfazer

Inicialização: atrasar em vez de só desativar, com descrição simples e desfazer.

**Fase:** Fase 2: manutenção com confiança. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC dele, como manda o critério de pronto ao fim de cada fase: desligar um item da conta pelo NordTool, conferir no Gerenciador de Tarefas que aparece desligado, sair e entrar no Windows, e religar. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `inicializacao` (`sistema.ler` e `sistema.alterar`) lista o que abre com o Windows (chaves Run da conta e da máquina e pastas Inicializar), com o comando e uma frase simples do que cada item faz, e liga ou desliga os itens da conta do mesmo jeito que o Gerenciador de Tarefas (o valor em StartupApproved), sem apagar o comando nem o atalho; religar é o desfazer, e cada mudança entra no registro da ponte. Parte 2: os itens de todos os usuários, pelo auxiliar de administrador (E008). Parte 3: atrasar em vez de desligar (o NordTool abre o item alguns minutos depois de entrar no Windows). Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (01/01, zzNICK):** frontend #711, mesclado (squash `f0aa9ce`) com CI, o exe de teste e o Codex verdes. A tela Ferramentas > Inicialização lista o que abre com o Windows, com uma frase simples para os itens comuns, e desliga ou religa os itens da conta como o Gerenciador de Tarefas. Ficam as partes 2 (itens de todos os usuários, com administrador) e 3 (atrasar) e o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 3 (01/01, zzNICK):** frontend #713, mesclado (squash `2ddfb54`) com CI, o exe de teste e o Codex verdes. Cada item da conta pode ser atrasado de 2 a 30 minutos: fica desligado no Windows, e o NordTool, quando é aberto pelo próprio Windows na entrada, abre o item depois, com o comando gravado naquela hora e só se ele continua desligado no Windows. A parte 2 (itens de todos os usuários, com administrador) fica para depois, junto com o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 2 (02/01, zzNICK):** frontend #746, mesclado (squash `49a2193`) com CI, o exe de teste e o Codex verdes. Os itens de todos os usuários (chave Run da máquina, 64 e 32 bits, e a pasta Inicializar de todos) agora ligam e desligam pela tela, com a confirmação de administrador do Windows a cada mudança: o auxiliar da E008 ganhou a ação fechada `inicio-todos`, que confere de novo que o item existe e só grava o valor em StartupApproved da máquina. Atrasar continua só para os itens da conta. Com as partes 1, 2 e 3 entregues, fica o passo 2, a rodada no PC do Nicolas, pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E032 — Atualizador de programas sobre o WinGet, com prévia

Atualizador de programas sobre o WinGet, com prévia.

**Fase:** Fase 2: manutenção com confiança. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E033 — Ajustes e remoção de excessos do Windows com modo Seguro, ponto de restauração e desfazer

Ajustes e remoção de excessos do Windows com modo Seguro, ponto de restauração e desfazer.

**Fase:** Fase 2: manutenção com confiança. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC dele, como manda o critério de pronto ao fim de cada fase: aplicar o modo Seguro pelo NordTool, conferir no Explorador e no Iniciar, e desfazer um ajuste. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `ajustes` (`sistema.ler` e `sistema.alterar`) com uma lista fechada de 10 ajustes da conta da pessoa (HKCU), todos do modo Seguro: mostrar extensões e arquivos ocultos, abrir o Explorador em Este Computador, tirar sugestões e anúncios do Iniciar, das dicas e da tela de bloqueio, não instalar apps sugeridos sozinho, busca só no computador (sem Bing), ID de publicidade e diagnósticos para sugestões. Antes de mudar, o NordTool guarda o valor de antes (ou que não havia valor) e o desfazer põe de volta exatamente aquilo; cada mudança entra no registro da ponte. Parte 2: os ajustes que pedem administrador (modo Avançado), sempre com o ponto de restauração do auxiliar (E008) antes. Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (02/01, zzNICK):** frontend #716, mesclado (squash `f4566d3`) com CI, o exe de teste e o Codex verdes. A tela Ferramentas > Ajustes do Windows aplica os 10 ajustes da conta um a um ou de uma vez pelo modo Seguro, e Desfazer põe de volta o valor guardado. Ficam a parte 2 (ajustes com administrador e ponto de restauração) e o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 2 (02/01, zzNICK):** frontend #749, mesclado (squash `edee460`) com CI, o exe de teste e o Codex verdes. A tela ganhou o modo Avançado, com quatro políticas do Windows para todos os usuários, numa lista fechada: só o diagnóstico obrigatório, sem histórico de atividades, sem os widgets de notícias e sem a Cortana. Cada aplicação passa pelo auxiliar de administrador da E008 (ação fechada `ajustes-maquina`), que cria antes um ponto de restauração e não grava nada se o ponto falhar. O valor de antes fica guardado para o Desfazer. Fica o passo 2, a rodada no PC do Nicolas, pendente, agora também com um ajuste do modo Avançado aplicado e desfeito.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E034 — Saúde do PC em uma tela: disco, inicialização, atualizações e Defender

Saúde do PC em uma tela: disco, inicialização, atualizações e Defender.

**Fase:** Fase 2: manutenção com confiança. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Entrega em andamento (01/01, zzNICK):** na branch `feature-spec-40-e034-saude-pc`, adiantada porque só lê. Uma tela junta o espaço livre dos discos (da E055), os programas que abrem com o Windows, se há reinício pendente de atualização ou atualizações pausadas, e a idade das definições do Defender e se a proteção em tempo real está ligada, lidos do registro sem programa de fora. Cada área diz Tudo certo, Atenção ou Sem dados, com uma frase simples do que fazer; nada é mudado pela tela. A rodada no PC do Nicolas (passo 2) fica pendente.

**Entrega (01/01, zzNICK):** frontend #611. Módulo `saude` da ponte só com `sistema.ler` e comando `saude_ler`; tela em Ferramentas → Saúde do PC. Regras da tela: disco fixo com menos de 10% livre, mais de 15 programas ligados na inicialização, reinício pendente ou pausa no futuro, tempo real desligado ou definições com mais de 7 dias pedem atenção; sem dados nunca vira alarme. Desligar programa da inicialização fica para a E031, que grava.

**Situação (01/01, zzNICK):** o frontend #611 entrou no develop (squash `ce6e330`), com CI, os testes no Windows e o Codex verdes. A etapa segue em andamento só pelo passo 2: a rodada no PC do Nicolas.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E035 — Gerenciador de processos em linguagem simples, com prévia ao encerrar

Gerenciador de processos em linguagem simples, com prévia ao encerrar.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1, só leitura (`sistema.ler`): o Exe lista os programas abertos agrupados por nome, com uma frase simples do que cada um é, a memória e o uso do processador, a busca e a marca dos processos do Windows que não devem ser mexidos. Nada é encerrado. Parte 2: encerrar com prévia (o que fecha junto, aviso de trabalho não salvo, confirmação e registro), com a permissão `processos`.

**Entrega da parte 1 (01/01, zzNICK):** frontend #662, mesclado (squash `1949da0`) com CI, o job do Exe Windows e o Codex verdes. Ferramentas → Processos, no Exe, lista os programas abertos agrupados, com frase simples, memória e processador, e marca os do Windows. O comando `processos_ler` só lê (`sistema.ler`, módulo `processos` no `ponte.json`). Falta rodar no PC do Nicolas. A etapa segue em andamento até a parte 2 (encerrar com prévia).

## E036 — Clipboard com histórico pesquisável, fixar e etiquetar, cifrado, com prazo e sem guardar…

Clipboard com histórico pesquisável, fixar e etiquetar, cifrado, com prazo e sem guardar senhas.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** na parte 2, rodar no PC dele a captura automática do clipboard no Exe. Conferir: o que ele copia no Windows entra no histórico, uma senha copiada de um gerenciador não entra, e a pausa e os programas ignorados funcionam. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: o painel do histórico no Web, no Apk e no Exe. Nele, a pessoa guarda o que está copiado com um botão, busca, fixa, etiqueta e copia de volta. Tudo fica cifrado no próprio aparelho, com uma chave que não sai dele. Cada item tem prazo (7 dias por padrão; os fixados não vencem), e o que parece senha, código ou chave não é guardado. Parte 2: no Exe, o histórico passa a guardar sozinho o que for copiado no Windows, com pausa e lista de programas ignorados. Como vigia a área de transferência, essa parte entra com cuidado e precisa de uma rodada no PC do Nicolas.

**Entrega da parte 1 (01/01, zzNICK):** frontend #682, mesclado (squash `0d81522`) com CI e Codex verdes. A tela Ferramentas > Histórico do clipboard guarda por botão ou por colar. Ela tem busca sem acento, etiquetas, fixar, copiar de volta e apagar. O prazo é de 1, 7 ou 30 dias, e os fixados não vencem. O que parece senha, código, chave ou cartão não é guardado. A lista fica cifrada (AES-GCM) no aparelho, com uma chave não exportável por conta. A etapa segue em andamento até a parte 2 (captura automática no Exe, com rodada no PC).

## E037 — Colar limpo ou formatado e atalhos de texto

Colar limpo ou formatado e atalhos de texto.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1, numa tela em Ferramentas → Colar limpo, que funciona no Exe, no Web e no Apk: colar um texto e copiá-lo limpo (sem espaços a mais, caracteres escondidos e espaço duro, com as linhas cortadas de PDF juntas ou tudo numa linha, aspas simples e maiúsculas ou minúsculas) ou com a formatação que veio, já filtrada; e atalhos de texto (;end vira o endereço guardado) que trocam no texto colado e copiam com um clique, guardados só neste aparelho. Parte 2, só no Exe: o atalho global para colar limpo em qualquer programa e a troca dos atalhos enquanto se digita, que pedem o `entrada` e ficam para depois, com cuidado para não ler o que se digita em campo de senha.

**Entrega da parte 1 (01/01, zzNICK):** frontend #652, mesclado (squash `67dbf89`) com CI e Codex verdes. Ferramentas → Colar limpo mostra o texto colado e como vai sair, com as opções de limpeza, Copiar limpo e Copiar formatado, e os atalhos de texto guardados só neste aparelho. A etapa segue em andamento até a parte 2.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E038 — OCR de tela para o clipboard ou uma nota, sem internet

OCR de tela para o clipboard ou uma nota, sem internet.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E039 — Captura de região ou janela com anotação

Captura de região ou janela com anotação.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** Ferramentas → Captura anotada pega a tela ou uma janela pelo seletor do próprio sistema (Exe e Web; no Apk, pelo print colado ou por uma imagem aberta), recorta a região com o mouse e anota com seta, retângulo, destaque, texto e números em sequência, em cinco cores, com desfazer e refazer. O resultado sai em PNG baixado, copiado para a área de transferência ou aberto no editor de imagem do NordTool. Nada é enviado: a captura fica no aparelho até você baixar ou copiar. O `arq.escrever` fica só no download de um arquivo novo. A captura com rolagem, o histórico e o envio para a obra ficam na E040.

**Entrega (01/01, zzNICK):** frontend #645, mesclado (squash `9e16d93`) com CI e Codex verdes. Ferramentas → Captura anotada captura a tela ou uma janela pelo seletor do sistema, ou usa um print colado ou uma imagem aberta; recorta a região arrastada e anota com seta, retângulo, destaque, texto e números em sequência, em cinco cores, com Ctrl+Z e Ctrl+Y. Sai em PNG baixado, copiado ou aberto no editor de imagem. O teste da captura no Exe do PC e do print colado no celular segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E040 — Captura com rolagem, histórico e envio direto para a obra ou tarefa no NordTool

Captura com rolagem, histórico e envio direto para a obra ou tarefa no NordTool.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em duas partes, sobre a Captura anotada da E039. Parte 1: histórico das capturas guardado só no aparelho e separado por conta (as 30 últimas, com reabrir, apagar uma e apagar todas) e envio direto ao diário de obra de hoje da obra escolhida, com legenda e confirmação na tela, só para quem pode escrever no diário. Parte 2: captura com rolagem no Exe (janela que rola e vira uma imagem só) e envio a uma tarefa do NordTool.

**Entrega da parte 1 (01/01, zzNICK):** frontend #659, mesclado (squash `f7dabbd`) com CI e Codex verdes. A Captura anotada guarda no histórico do aparelho, separado por conta, cada captura que sai da tela (as 30 últimas, com reabrir e apagar), e envia a captura como foto do diário de obra de hoje, com legenda e confirmação na tela, só para quem pode escrever no diário. A etapa segue em andamento até a parte 2.

**Entrega da parte 2 (01/01, zzNICK):** frontend #670, mesclado (squash `68928fc`) com CI e Codex verdes. A Captura anotada ganhou Juntar a próxima embaixo: a pessoa rola, captura de novo e a nova parte entra embaixo, sem repetir o trecho igual, achado pelos pixels. A captura também abre uma pendência do canteiro (no lugar de uma tarefa solta, porque a pendência é a tarefa com foto do NordTool), com local, descrição e confirmação na tela, para quem pode escrever nos mapeamentos. Fica para uma parte 3 a rolagem automática da janela no Exe. A etapa segue em andamento.

## E041 — Gravação curta da tela em MP4 ou GIF

Gravação curta da tela em MP4 ou GIF.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** Ferramentas → Gravação de tela grava a tela, uma janela ou uma aba pelo seletor do sistema (Exe e Web; o Android não oferece esse seletor ao app), em vídeo de até 5 minutos, com ou sem o som da tela, ou em GIF de até 20 segundos. O vídeo sai em MP4 onde o navegador grava MP4 e em WebM nos outros; o GIF é montado no próprio aparelho, a 8 quadros por segundo e até 480 de largura, sem biblioteca nem motor externo. Nada é enviado: a gravação fica no aparelho até o download, e o `arq.escrever` fica só nesse arquivo novo. A conversão para MP4 de um WebM e a gravação mais longa, com webcam e cenas, ficam na E073 e na E075.

**Entrega (01/01, zzNICK):** frontend #646, mesclado (squash `1861684`) com CI e Codex verdes. Ferramentas → Gravação de tela grava a tela, uma janela ou uma aba em vídeo de até 5 minutos (MP4 onde o navegador grava MP4, WebM nos outros, com ou sem o som) ou em GIF de até 20 segundos, montado no aparelho a 8 quadros por segundo e até 480 de largura. Para sozinha no limite e quando o compartilhamento termina. O teste de gravação no Exe do PC segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E042 — Fixar janela no topo com atalho

Fixar janela no topo com atalho.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano (01/01, zzNICK):** módulo `topo` da ponte com `atalho` e `janelas`. O atalho Win+Ctrl+T fixa ou solta a janela da frente (área de trabalho e barra de tarefas ficam de fora); se outro programa já usa o atalho, a tela avisa. Ferramentas → Fixar no topo lista as janelas fixadas pelo NordTool e solta cada uma. Cada troca entra no registro da ponte. Nada é gravado no programa da janela: ela só fica por cima enquanto aberta ou até ser solta.

**Entrega (01/01, zzNICK):** frontend #616. Módulo `topo` da ponte com `atalho` e `janelas`, comandos `topo_estado` e `topo_soltar`, tela em Ferramentas → Fixar no topo. Depois da revisão cruzada do Bento: ao fixar, o NordTool põe na janela uma marca única (propriedade do Windows, tirada ao soltar) e confere dono e marca logo antes de mexer, para nunca soltar uma janela nova que herdou o identificador. Se o Windows não deixar marcar (programa aberto como administrador), a janela não é fixada e o aviso fica no registro. Sem a permissão `janelas`, a tela não lê título nenhum, e desligar a permissão `atalho` solta o Win+Ctrl+T na hora. O teste num PC real segue pendente.

## E043 — Zonas de janela e áreas de trabalho que abrem um conjunto de apps

Zonas de janela e áreas de trabalho que abrem um conjunto de apps.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC dele, como manda o critério de pronto ao fim de cada fase: arrumar janelas reais nos desenhos pelo NordTool, nos dois monitores se houver. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Plano da entrega (02/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `zonas` (`janelas`) lista as janelas abertas e as áreas úteis dos monitores (sem a barra de tarefas), e a tela Ferramentas > Zonas de janela põe uma janela escolhida em cada zona de um desenho (duas metades, três colunas, principal e lateral, principal e duas laterais, quatro quartos), conferindo antes que a janela ainda é do mesmo programa. Parte 2: as áreas de trabalho, que guardam o desenho com os programas e abrem o conjunto já arrumado (`processos`), junto dos perfis da E048. Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (02/01, zzNICK):** frontend #717, mesclado (squash `689c85c`) com CI, o exe de teste e o Codex verdes. A tela Ferramentas > Zonas de janela arruma as janelas escolhidas nos cinco desenhos, no monitor escolhido. Ficam a parte 2 (áreas de trabalho que abrem o conjunto de apps) e o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 2 (02/01, zzNICK):** frontend #722, mesclado (squash `217134d`) com CI, o exe de teste e o Codex verdes. Em Zonas de janela, o desenho com as janelas escolhidas vira uma área de trabalho (até 10, com até 6 programas .exe cada, em `areas-trabalho.json`). Abrir abre os programas fechados, espera a janela de cada um e põe cada uma na sua zona. O módulo `zonas` ganhou a permissão `processos`, como manda a tabela. Fica o passo 2, a rodada no PC do Nicolas, pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E044 — Barra de tarefas transparente por estado, opcional, que se desliga sozinha se o Windows…

Barra de tarefas transparente por estado, opcional, que se desliga sozinha se o Windows mudar.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E045 — Dock própria e grupos de ícones na área de trabalho

Dock própria e grupos de ícones na área de trabalho.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E046 — Papel de parede animado que pausa em jogo e na bateria, em vários monitores

Papel de parede animado que pausa em jogo e na bateria, em vários monitores.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E047 — Widgets na área de trabalho: relógio, clima e monitores

Widgets na área de trabalho: relógio, clima e monitores.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** na parte 3, rodar no PC dele as janelinhas dos widgets na área de trabalho. Conferir: ficam fixas no lugar, não atrapalham jogos nem tela cheia e somem ao desligar. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: a tela de widgets no Web, no Apk e no Exe. Ela tem o relógio com a hora daqui e de até quatro outros lugares. No Exe, mostra também o uso do processador e da memória e o espaço livre do disco, lidos pelos módulos que já existem (processos, hardware e saúde), e a leitura pausa quando a tela não está à vista. Parte 2: o clima, que precisa buscar fora do NordTool e por isso depende de decidir por onde passa (o backend do NordTool como intermediário, para não abrir a política de segurança do site a outro domínio). Parte 3: no Exe, os widgets viram janelinhas fixas na área de trabalho, com rodada no PC do Nicolas.

**Entrega da parte 1 (01/01, zzNICK):** frontend #684, mesclado (squash `9cbeb1c`) com CI e Codex verdes. A tela Ferramentas > Widgets mostra a hora e a data daqui e de até quatro outros lugares, com a diferença de horas. No Exe, mostra também as barras de processador, memória e disco principal, lidas por `processos_ler`, `hardware_ler` e `saude_ler`, sem comando novo. A leitura pausa com a tela fora de vista. A etapa segue em andamento até o clima (parte 2, que depende do intermediário no backend) e as janelinhas na área de trabalho (parte 3).

## E048 — Perfis Modo Engenharia, Dev e Edição ligados às permissões do NordTool: abrem o conjunto…

Perfis Modo Engenharia, Dev e Edição ligados às permissões do NordTool: abrem o conjunto certo, liberam memória e restauram ao sair. Monitor e periféricos entram quando as etapas 66 e 106 estiverem prontas.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1: a tela de perfis com Modo Engenharia, Dev e Edição prontos e editáveis, guardados só no aparelho e por conta. Cada perfil junta telas do NordTool, que aparecem só se a conta tem permissão para elas, e, no Exe, programas do menu Iniciar. Abrir o perfil mostra antes a lista do que vai abrir, e os programas abrem pelos comandos da paleta que já existem (`paleta_programas` e `paleta_abrir`, com a permissão `processos` e o registro). Parte 2: liberar memória ao entrar, restaurar ao sair e incluir monitor e periféricos (E106 e E066), que mexem no sistema.

**Entrega da parte 1 (01/01, zzNICK):** frontend #672, mesclado (squash `e096d44`) com CI e Codex verdes. Ferramentas → Perfis de trabalho traz os três perfis prontos e editáveis, com telas filtradas pela permissão da conta e, no Exe, programas do menu Iniciar com sugestões pelo nome. Abrir o perfil mostra antes o que vai abrir. A etapa segue em andamento até a parte 2.

## E049 — Gerenciador de projetos e modelos das suítes pesadas, com prévia rápida de DWG, PDF e…

Gerenciador de projetos e modelos das suítes pesadas, com prévia rápida de DWG, PDF e imagem.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** abrir Projetos e modelos no Exe, no PC dele. Conferir: a tela acha os desenhos e modelos das obras, a marca de última revisão bate com a pasta, Abrir chama o programa certo e Mostrar na pasta marca o arquivo. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: no Exe, a tela Projetos e modelos procura nas pastas da pessoa (as mesmas da busca de arquivos da E017) os arquivos do AutoCAD, ZWCAD, Revit, SketchUp, ArchiCAD, Rhino e IFC e os modelos de cada programa, com os PDFs que estão ao lado. Ela junta tudo por pasta de projeto, marca a última revisão pelo nome e abre no programa ou na pasta pelo `arquivos_abrir` que já existe. O módulo novo `projetos` só lê (`arq.ler`). Parte 2: a prévia rápida de DWG, PDF e IFC dentro da tela, que depende do motor de DWG da E078 para o DWG. Como o módulo é novo no Exe, a etapa só fecha depois de uma rodada no PC do Nicolas.

**Entrega da parte 1 (01/01, zzNICK):** frontend #685, mesclado (squash `3bbb376`) com CI, o exe de teste e o Codex verdes. O módulo `projetos` (`projetos_listar`, `arq.ler`) fica registrado no ponte.json, no exe.toml e na capacidade. A tela Ferramentas > Projetos e modelos junta os arquivos por pasta, marca a última revisão e abre pelo `arquivos_abrir`. Falta a rodada no PC do Nicolas: abrir a tela e conferir que acha os desenhos das obras, que Abrir chama o programa certo e que Mostrar na pasta marca o arquivo. A prévia rápida (parte 2) depende da E078.

## E050 — Launcher de contexto: buscar um programa ou projeto e abrir já no perfil certo

Launcher de contexto: buscar um programa ou projeto e abrir já no perfil certo.

**Fase:** Fase 3: clipboard, captura, janelas e perfis. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em duas partes, sobre a paleta (E016 a E018) e os perfis (E048). Parte 1: os perfis aparecem na paleta, achados pelo nome ou por um programa ou uma tela que eles têm. Escolher um perfil leva à prévia do que ele abre, que ainda pede confirmação. Parte 2: as obras e os projetos do NordTool como resultado, abrindo já com a obra escolhida e o perfil certo. A rodada no PC do Nicolas (passo 2) continua pendente.

**Entrega da parte 1 (01/01, zzNICK):** frontend #675, mesclado (squash `c931ac5`) com CI e Codex verdes. A paleta acha os perfis de trabalho pelo nome ou por um programa ou uma tela deles (até 3), e escolher um leva à prévia do perfil, que ainda pede confirmação. A etapa segue em andamento até a parte 2, e a rodada no PC do Nicolas continua pendente.

**Entrega da parte 2 (01/01, zzNICK):** frontend #676, mesclado (squash `05224cf`) com CI e Codex verdes. A paleta também acha as obras da conta pelo nome. Escolher uma troca para ela e abre a prévia do perfil de engenharia, que ainda pede confirmação. As duas partes do código estão entregues, e a etapa segue em andamento só pela rodada no PC do Nicolas (passo 2).

## E051 — Painel de hardware com CPU, memória, placa e GPU

Painel de hardware com CPU, memória, placa e GPU.

**Fase:** Fase 4: monitoramento e diagnóstico. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega em andamento (01/01, zzNICK):** na branch `feature-spec-40-e051-painel-hardware`, adiantada porque só lê e não depende da escrita do explorador. O Exe lê do próprio Windows, sem programa de fora, o processador (nome, núcleos e linhas), a memória total e livre, o fabricante e o modelo da placa-mãe e da BIOS, e as placas de vídeo com a memória de cada uma. A tela mostra isso num painel e deixa copiar o resumo; temperaturas e sensores ficam para a E052.

**Concluída (01/01, zzNICK):** frontend #609 (squash `e5de4d8`), com CI, testes no Windows e Codex verdes. O módulo `hardware` da ponte tem só `sistema.ler` e o comando `hardware_ler`. A tela fica em Ferramentas → Painel de hardware, com Ler de novo e Copiar resumo. Sem dependência nova: só a feature `Win32_System_SystemInformation` do `windows-sys` que o projeto já usa.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E052 — Sensores em tempo real: temperaturas, ventoinhas e voltagens, com ícone na bandeja

Sensores em tempo real: temperaturas, ventoinhas e voltagens, com ícone na bandeja.

**Fase:** Fase 4: monitoramento e diagnóstico. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P5 (driver assinado de terceiros) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E053 — Saúde SMART dos discos com alerta para fazer backup

Saúde SMART dos discos com alerta para fazer backup.

**Fase:** Fase 4: monitoramento e diagnóstico. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** adiantada porque só lê. Parte 1, sem administrador: o exe abre cada disco físico sem pedir leitura nem escrita e pergunta ao próprio Windows o modelo, o tipo de ligação (NVMe, SATA, USB), o aviso de falha que o disco dá e, quando o Windows entrega sem privilégio, a tabela SMART (SATA) ou o registro de saúde (NVMe). A tela diz por disco Tudo certo, Atenção ou Faça backup agora, com uma frase simples: aviso de falha do disco, setores remanejados, pendentes ou sem correção, desgaste acima de 90% ou reserva abaixo do limite pedem backup ou atenção; sem dados nunca vira alarme. Número de série não aparece. Parte 2, se a parte 1 não ler o suficiente nos PCs reais: leitura completa pelo auxiliar de administrador (E008), com a confirmação do Windows.

**Entrega (01/01, zzNICK):** frontend #626, mesclado (squash `21d275e`) com CI, os testes no Windows e o Codex verdes. Módulo `smart` da ponte só com `sistema.ler` e comando `smart_ler`; a seção Saúde dos discos fica dentro de Ferramentas → Saúde do PC. Regras da tela: aviso de falha, alerta crítico do NVMe, reserva abaixo do limite ou setores pendentes ou sem correção pedem Faça backup agora; setores trocados, erros de leitura, desgaste a partir de 90% ou 60 °C pedem Atenção. A etapa fica concluída com a parte 1. Se a rodada num PC real mostrar Sem dados nos discos internos, a leitura pelo auxiliar de administrador entra como etapa nova, sem reabrir esta.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E054 — Teste de velocidade do disco com perfis

Teste de velocidade do disco com perfis.

**Fase:** Fase 4: monitoramento e diagnóstico. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodar o teste de velocidade no PC dele, no Rápido e no Padrão, em pelo menos um disco. Conferir: os números aparecem, a pasta `NordTool-teste-velocidade` some do disco no fim e o registro da ponte mostra o teste. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `velocidade` (`sistema.ler` e `arq.escrever`) grava um arquivo de teste na pasta `NordTool-teste-velocidade` do disco escolhido. O arquivo é aberto sem o cache do Windows e marcado para sumir ao fechar. O módulo mede a gravação e a leitura em sequência (blocos de 1 MB) e a leitura espalhada em blocos de 4 KB por até 3 segundos, apaga o arquivo e a pasta e registra a ação. São três perfis: Rápido (64 MB), Padrão (256 MB) e Completo (1 GB). O teste só roda se o disco ficar com o dobro do arquivo e mais 2 GB livres, um por vez, depois de uma confirmação na tela. Parte 2: gravação espalhada em 4 KB, várias filas e o histórico dos testes por disco. Como grava no disco, a etapa só fecha depois de uma rodada no PC do Nicolas.

**Entrega da parte 1 (01/01, zzNICK):** frontend #694, mesclado (squash `b7d3f1a`) com CI, o exe de teste e o Codex verdes. O módulo `velocidade` (`velocidade_testar`) fica registrado no ponte.json, no exe.toml e na capacidade. A tela Ferramentas > Velocidade do disco pede confirmação e mostra gravação e leitura em sequência, leitura em 4 KB e uma frase sobre o tipo de disco. Falta o passo 2, a rodada no PC do Nicolas.

## E055 — Inventário completo exportável em HTML e CSV

Inventário completo exportável em HTML e CSV.

**Fase:** Fase 4: monitoramento e diagnóstico. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega em andamento (01/01, zzNICK):** na branch `feature-spec-40-e055-inventario`, adiantada porque só lê. Junta no painel de hardware da E051 a versão do Windows, os discos (letra, nome, sistema de arquivos, tamanho e espaço livre) e os programas instalados (nome, versão e fabricante, lidos das listas de desinstalação do Windows), e exporta tudo em HTML e em CSV pelo download do próprio app. Nada é enviado: o arquivo fica só com a pessoa.

**Entrega (01/01, zzNICK):** frontend #610. Módulo `inventario` da ponte só com `sistema.ler` e comando `inventario_ler`; as novas seções e os botões Exportar HTML e Exportar CSV ficam no Painel de hardware. Sem dependência nova e sem comando de gravação no Exe: o arquivo sai pelo download do próprio app.

**Concluída (01/01, zzNICK):** frontend #610 (squash `35a91d4`), com CI, os testes no Windows e o Codex verdes.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E056 — Sobreposição de desempenho e alertas de temperatura

Sobreposição de desempenho e alertas de temperatura.

**Fase:** Fase 4: monitoramento e diagnóstico. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P5 (driver assinado de terceiros) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E057 — Energia: planos, limite de bateria, “não dormir” e brilho por monitor

Energia: planos, limite de bateria, “não dormir” e brilho por monitor.

**Fase:** Fase 4: monitoramento e diagnóstico. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P6 (PC principal (Acer Nitro) e ramal SIP) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
3. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Plano da entrega (02/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `energia` (`sistema.ler` e `sistema.alterar`, sem administrador) lista os planos de energia do Windows, troca o ativo por um da lista e liga o "não dormir" (o PC e, se escolhido, a tela não apagam) até desligar ou por 30 minutos a 4 horas, enquanto o NordTool está aberto; cada troca entra no registro da ponte. Parte 2: brilho por monitor (DDC/CI nos monitores externos e o brilho do Windows no notebook). O limite de carga da bateria depende do programa do fabricante (no Acer Nitro, o NitroSense) e não tem um jeito comum no Windows: fica registrado como fora, com a recomendação de usar o programa do fabricante. Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 3.

**Entrega da parte 1 (02/01, zzNICK):** frontend #718, mesclado (squash `069866d`) com CI, o exe de teste e o Codex verdes. A tela Ferramentas > Energia troca o plano de energia e liga o não dormir por um tempo ou até desligar. Ficam a parte 2 (brilho por monitor) e o passo 3, a rodada no PC do Nicolas, pendente.

**Entrega da parte 2 (02/01, zzNICK):** frontend #724, mesclado (squash `ae7cab1`) com CI, o exe de teste e o Codex verdes. Em Ferramentas > Energia, cada monitor externo com DDC/CI ganha uma barra de brilho (0 a 100%); monitor sem DDC/CI, como a tela do notebook, aparece sem controle. Com a parte 1, a E057 fica completa do lado da IA, com o limite de bateria registrado como fora. Fica o passo 3, a rodada no PC do Nicolas, pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E058 — Backup versionado e cifrado para HD externo ou NAS, com restauração testada

Backup versionado e cifrado para HD externo ou NAS, com restauração testada.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E059 — Sincronização contínua entre os PCs do Nicolas, sem nuvem central

Sincronização contínua entre os PCs do Nicolas, sem nuvem central.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E060 — Transferência local entre PC e celular, sem conta e sem cabo

Transferência local entre PC e celular, sem conta e sem cabo.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E061 — Auto-clique com atalho para ligar e desligar

Auto-clique com atalho para ligar e desligar.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 Nicolas confere no PC: o auto click do Windows clica no lugar do mouse no intervalo escolhido, o Ctrl+Alt+K começa e para de outro programa e levar o mouse ao canto de cima à esquerda para na hora. **Confirmado:** pendente

**Plano da entrega (02/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `autoclique` (`entrada` e `atalho`) clica onde o mouse está com `SendInput`, no intervalo de 20 ms a 1 hora, com o botão esquerdo, direito ou do meio, clique simples ou duplo e limite opcional de cliques. O atalho Ctrl+Alt+K (só quando a pessoa liga na tela, e só se a combinação estiver livre) começa e para de qualquer programa; pelo botão da tela, o primeiro clique vem 3 segundos depois. Trava de segurança: o mouse no canto de cima à esquerda da tela para na hora. Cada ligar e desligar entra no registro da ponte. A tela é a mesma do auto click do Apk (E114): no Windows mostra o painel do Exe. Parte 2: clicar em pontos fixos e escolher a tecla do atalho; o gravador de macros é a E062. Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (02/01, zzNICK):** frontend #719, mesclado (squash `08334c7`) com CI, o exe de teste e o Codex verdes. No Windows, Ferramentas > Auto click clica onde o mouse está, com o Ctrl+Alt+K para começar e parar e o canto de cima à esquerda como trava. Ficam a parte 2 (pontos fixos e a tecla do atalho) e o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 2 (02/01, zzNICK):** frontend #726, mesclado (squash `64d615f`) com CI, o exe de teste e o Codex verdes. O auto click do Windows aceita até 20 pontos marcados: cada clique leva o mouse ao próximo ponto, e mexer no mouse no meio para na hora. A tecla do atalho à escolha, que o plano da entrega punha na parte 2, fica para uma parte 3. Fica o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 3 (02/01, zzNICK):** frontend #744, mesclado (squash `cd00600`) com CI, o exe de teste e o Codex verdes. No quadro do atalho do auto click do Windows, a pessoa troca o Ctrl+Alt+K por outra combinação (Ctrl, Alt, Shift ou Win mais uma letra, número ou F1 a F12), que fica guardada; combinações de outras funções do NordTool são recusadas, e se a nova já está em uso a antiga continua valendo. No passo 2, a rodada no PC do Nicolas pode conferir também a troca do atalho.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E062 — Gravador de macros de mouse e teclado, com edição e repetição

Gravador de macros de mouse e teclado, com edição e repetição.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 Nicolas confere no PC: gravar uma macro com cliques e um atalho em outro programa, parar no Ctrl+Alt+M, conferir que letras digitadas não entraram, repetir e parar mexendo no mouse. **Confirmado:** pendente

**Ajuste (31/12, zzNICK):** pela P10, o gravador junta as funções dos programas de automação do inventário (TinyTask, Macro Recorder e afins): gravar, editar a macro e os pontos de clique, repetir e reconhecer uma imagem na tela para decidir a ação; os robôs da pasta são arquivos desse formato. É o mesmo programa do auto click da E114, adaptado ao Windows.

**Plano da entrega (02/01, zzNICK):** pela resposta do Nicolas de 02/01 ("Pode fazer", gravando só quando ele mandar e sem guardar senhas digitadas). Parte 1a: no Exe, o módulo novo `macros` (`entrada`, `atalho` e `arq.escrever`) grava com ganchos de teclado e mouse do Windows só entre o Gravar e o Ctrl+Alt+M (ou Cancelar, ou 10 minutos). Entram cliques e teclas com Ctrl, Alt ou Win e as teclas especiais (Enter, Tab, Esc, setas, F1 a F24…); letras e números soltos nunca entram, então nenhuma senha digitada fica no arquivo, e texto pronto entra à mão como passo Digitar. Cliques nas janelas do próprio NordTool e eventos simulados por outro programa ficam de fora. As macros ficam em `macros.json` nas configurações; repetir vai de 1 a 1000 vezes, de 0,25x a 4x, e para no canto de cima à esquerda ou se a pessoa mexer no mouse. Parte 1b: a tela Ferramentas > Macros, com gravar, salvar, editar as esperas, tirar passos, acrescentar Digitar e repetir. Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (02/01, zzNICK):** frontend #735 (o Exe, squash `b95f02e`) e #736 (a tela, squash `8c5423b`), mesclados com CI e Codex verdes (o exe de teste rodou no #735). Ferramentas > Macros grava cliques e atalhos até o Ctrl+Alt+M, sem letras e números soltos, salva com nome, edita esperas e passos, acrescenta Digitar e repete com parada pelo mouse. Fica o passo 2, a rodada no PC do Nicolas, pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E063 — Atalhos globais e ações visuais sem código, com agendamento

Atalhos globais e ações visuais sem código, com agendamento.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 Nicolas confere no PC: um atalho criado na tela abre o programa, a pasta ou o site de dentro de outro programa, o de digitar escreve o texto onde o cursor está e a tela avisa quando a combinação já está em uso. **Confirmado:** pendente

**Plano da entrega (02/01, zzNICK):** em partes. Parte 1: no Exe, o módulo novo `acoes` (`atalho`, `entrada` para digitar e `processos` para abrir) guarda até 30 atalhos em `acoes.json` nas configurações do NordTool. Cada um junta Ctrl, Alt, Shift ou Win com uma letra, um número ou F1 a F12 e abre um programa, uma pasta, um arquivo ou um site (sem parâmetros), ou digita um texto de até 2000 letras depois que as teclas do atalho são soltas. Scripts e instaladores (.bat, .cmd, .ps1, .vbs, .js, .msi, .reg, .scr, .hta e parecidos) não abrem por atalho, e as combinações do próprio NordTool (Alt+Espaço, Win+Ctrl+T, Ctrl+Alt+K e o atalho da bandeja) ficam de fora. Cada atalho usado entra no registro da ponte. Parte 2: agendar ações (hora e dias da semana) e juntar várias ações num atalho. Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (02/01, zzNICK):** frontend #721, mesclado (squash `06b2b8a`) com CI, o exe de teste e o Codex verdes. Ferramentas > Atalhos e ações cria atalhos globais que abrem um programa, uma pasta, um arquivo ou um site, ou digitam um texto pronto. Ficam a parte 2 (agendamento e várias ações num atalho) e o passo 2, a rodada no PC do Nicolas, pendente.

**Entrega da parte 2 (02/01, zzNICK):** frontend #725, mesclado (squash `d840116`) com CI, o exe de teste e o Codex verdes. Uma ação de abrir pode ter horário e dias da semana, com ou sem atalho, e roda sozinha enquanto o NordTool estiver aberto. Digitar ficou fora da agenda, porque escreveria no programa da frente sem ninguém olhando. Juntar várias ações num atalho fica para depois, se o Nicolas quiser. Fica o passo 2, a rodada no PC do Nicolas, pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E064 — Remapear o teclado com backup e desfazer

Remapear o teclado com backup e desfazer.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 Nicolas confere no PC: trocar Caps Lock por Ctrl (ou desligar o Insert), confirmar o administrador, reiniciar e ver a troca valendo; depois Desfazer, reiniciar e ver o teclado de antes. **Confirmado:** pendente

**Plano da entrega (02/01, zzNICK):** pela resposta do Nicolas de 02/01 ("Pode fazer"). Parte 1: no Exe, o módulo novo `teclado` (`sistema.alterar` e `admin`) lê o "Scancode Map" do Windows (o mesmo mecanismo do SharpKeys) e grava as trocas pelo auxiliar de administrador da E008, que ganha a ação fechada `mapa-teclado`. Só teclas de uma lista fechada entram (Esc, Caps Lock, Ctrl, Shift, Alt, Windows, Menu, Insert, Delete, Backspace, Scroll Lock, Num Lock, Print Screen, Home, End, Page Up, Page Down e F1 a F12), até 20 trocas, e cada uma pode virar outra da lista ou ser desligada; letras e números ficam de fora. Antes de cada troca, o mapa de antes fica em `teclado-anterior.json`, e Desfazer volta para ele; Voltar ao normal apaga o valor. Vale depois de reiniciar o Windows, e um mapa feito por outro programa é mostrado como não reconhecido, sem ser sobrescrito. Pela mensagem do Nicolas de 01/01 ("Pode seguir mesmo sem meus testes"), a entrega segue sem esperar a rodada no PC, que fica pendente no passo 2.

**Entrega da parte 1 (02/01, zzNICK):** frontend #738, mesclado (squash `aabaacc`) com CI, o exe de teste e o Codex verdes. Ferramentas > Remapear o teclado troca ou desliga teclas da lista fechada pelo auxiliar de administrador, com Desfazer e Voltar ao normal. Fica o passo 2, a rodada no PC do Nicolas, pendente. Uma parte 2 pode trazer perfis de teclado, se o Nicolas quiser.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E065 — Botões do mouse por programa, com camadas e macros

Botões do mouse por programa, com camadas e macros.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 Nicolas confere no PC: num mouse com botões laterais, fazer o lateral de trás mandar Ctrl+C no Excel e o do meio não fazer nada em todos os programas, salvar ligado e ver as trocas valendo só onde devem; depois desligar e ver os botões como antes. **Confirmado:** pendente

**Plano da entrega (02/01, zzNICK):** pela resposta do Nicolas de 02/01 ("Pode fazer"). Parte 1: no Exe, o módulo novo `botoes` (`entrada` e `processos`) guarda até 40 regras em `botoes-mouse.json`: por programa (o nome do arquivo .exe) ou para todos, o botão lateral de trás, o da frente ou o do meio manda um atalho de teclado ou não faz nada, como o X-Mouse Button Control. Um gancho de mouse do Windows fica ligado só enquanto a pessoa deixa a função ligada e há regras, e olha só esses três botões, nunca o movimento nem o teclado. A regra do programa da frente ganha da regra de todos. Tela em Ferramentas > Botões do mouse. Parte 1a traz o Exe e a 1b a tela, para caber no limite de 500 linhas. Camadas (segurar um botão muda a função dos outros) e ligar um botão a uma macro da E062 ficam para uma parte 2.

**Entrega da parte 1 (02/01, zzNICK):** frontend #740 (parte 1a, o Exe, squash `91922ac`) e #741 (parte 1b, a tela, squash `3a29e5a`), mesclados com CI, o exe de teste e o Codex verdes. Ferramentas > Botões do mouse monta as regras por programa para os botões laterais e o do meio e liga a troca. Fica o passo 2, a rodada no PC do Nicolas, pendente. Camadas e ligar um botão a uma macro da E062 ficam para a parte 2.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E066 — Painel de periféricos de mouse, teclado e headset

Painel de periféricos de mouse, teclado e headset.

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P7 (uso de Adobe, Ftoo, Strap, Housoft, Lugia Nexus, Redragon, Veyon, AsterPro, APKs e ISOs) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
3. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Plano da entrega (01/01, zzNICK):** Ferramentas → Periféricos, no Exe, pergunta ao Windows (SetupAPI, sem administrador) quais mouses, teclados e saídas e entradas de som estão ligados, com o nome, o fabricante, a ligação (USB, Bluetooth ou interna, pelo aparelho pai) e o estado do Gerenciador de Dispositivos em palavras simples, juntando as entradas repetidas. Só lê, com o `sistema.ler`: o `usb` da embalagem fica sem uso nesta entrega, porque nada é aberto nem mandado aos aparelhos. Bateria, DPI e luzes dependem do programa de cada marca e não entram. No Web e no Apk a tela explica que é do Exe.

**Entrega (01/01, zzNICK):** frontend #651, mesclado (squash `bbf65f9`) com CI, o teste do Exe no Windows e o Codex verdes. Ferramentas → Periféricos lista no Exe os mouses, teclados e aparelhos de som que o Windows vê, com fabricante, ligação e estado, juntando os repetidos; só lê, com o `sistema.ler`. A rodada no PC do Nicolas segue pendente, como pede o passo 3.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E067 — Caixa de PDF sobre o editor atual: juntar, dividir, comprimir, converter, proteger e lote

Caixa de PDF sobre o editor atual: juntar, dividir, comprimir, converter, proteger e lote.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** em duas partes, numa tela nova, Ferramentas → Caixa de PDF, ao lado do Editor de PDF atual (que segue para reorganizar páginas e assinar). Parte 1: Juntar PDFs na ordem escolhida, Separar páginas por trechos (1-3, 5, 8-) ou uma por arquivo, Imagens em PDF (cada foto numa página, em A4 com margem ou no tamanho dela, já na orientação certa) e PDF em imagens (um PNG por página, até 200 páginas). Vários resultados saem num .zip. Tudo no aparelho com o pdf-lib e o pdf.js que o NordTool já usa, sem motor externo. Parte 2: comprimir, proteger com senha e aplicar a mesma ação a vários arquivos de uma vez, o que pede um motor de PDF (o `motor` da embalagem) e fica para depois de escolher qual.

**Entrega da parte 1 (01/01, zzNICK):** frontend #650, mesclado (squash `f8aa0f8`) com CI e Codex verdes. Ferramentas → Caixa de PDF junta PDFs na ordem da lista, separa páginas por trechos ou uma por arquivo, põe imagens em PDF (A4 com margem ou no tamanho da foto, na orientação certa) e tira um PNG por página, com vários resultados num .zip. PDF com senha avisa em vez de quebrar. A etapa segue em andamento até a parte 2. O teste com PDFs reais de obra segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E068 — OCR de PDF sem internet e assinatura simples

OCR de PDF sem internet e assinatura simples.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E069 — Visualizador de DOCX, XLSX e PPTX dentro do NordTool

Visualizador de DOCX, XLSX e PPTX dentro do NordTool.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P8 (licença de leitura de DWG e do editor Office) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** pela P8, só visualizar e com bibliotecas de licença aberta que o NordTool já usa: mammoth (BSD-2) para o Word, SheetJS Community (Apache-2.0) para Excel, ODS e CSV, e JSZip (MIT) para abrir o PowerPoint. Uma tela em Ferramentas abre o arquivo escolhido no próprio aparelho, sem mandar para servidor nenhum, no Exe, no Web e no Apk: o Word aparece com a formatação limpa, a planilha aba por aba em tabela, e cada slide do PowerPoint com o texto na ordem. Arquivo antigo (.doc, .ppt), com senha ou quebrado mostra uma frase simples em vez de travar. Não há motor externo, então o teste de falha é o do arquivo estragado ou grande demais.

**Entrega (01/01, zzNICK):** frontend #629, mesclado (squash `4522511`) com CI e Codex verdes. Tela em Ferramentas → Visualizador de Office (`/ferramentas/visualizador-office`), no Exe, no Web e no Apk, sem permissão nova da ponte, porque o arquivo vem do seletor da própria janela. O Word passa pelo mesmo filtro de HTML do Bloco de notas; a planilha mostra até 1000 linhas e 60 colunas por aba, com aviso; o PowerPoint mostra o texto de cada slide, sem imagens. Arquivos acima de 50 MB, antigos (.doc, .ppt), com senha ou quebrados mostram uma frase simples. O teste no navegador real segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E070 — Exportar relatórios e planilhas em XLSX e PDF com acabamento

Exportar relatórios e planilhas em XLSX e PDF com acabamento.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: um formato único para exportar tabelas, reaproveitado por qualquer tela. O PDF sai em A4 deitado com título, subtítulo e data de geração, cabeçalho repetido em cada página, linhas zebradas, números à direita no jeito brasileiro e "página x de y". A planilha sai com o título na primeira linha, filtro no cabeçalho, largura das colunas pelo conteúdo e formato de número, moeda, porcentagem e data. Entra primeiro no Painel de hardware (inventário) e no Catálogo de ISOs, ao lado do CSV que já existia. O Controle de chaves já tinha o seu PDF e a sua planilha e fica como está. Parte 2: levar o mesmo formato às outras telas que hoje só exportam CSV, uma a uma.

**Entrega da parte 1 (01/01, zzNICK):** frontend #654, mesclado (squash `f0468e5`) com CI e Codex verdes. O formato único de PDF e planilha está em `utils/tabelaExportar.ts` e `utils/tabelaXlsx.ts`, e o Painel de hardware e o Catálogo de ISOs já exportam em PDF e XLSX. A etapa segue em andamento até a parte 2.

**Entrega da parte 2 (01/01, zzNICK):** frontend #655, mesclado (squash `a65a99b`) com CI e Codex verdes. Os marcadores do Player de estudo, a última tela que só exportava CSV, agora saem em PDF, XLSX ou CSV no mesmo formato. Com as duas partes, a E070 fica concluída.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E071 — Editor de imagem com camadas, para anotar foto de obra e fazer capas

Editor de imagem com camadas, para anotar foto de obra e fazer capas.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** o Editor de imagem do NordTool (Ferramentas → Editor de imagem, do FUNC-11) já tem camadas, pincel, formas, texto, seleção, ajustes e desfazer, e é o mesmo do relatório fotográfico, das placas e do bloco de notas, então já serve para anotar foto de obra. Falta o começo de uma capa: a entrega acrescenta Começar do zero com a cor de fundo e tamanhos prontos (capa de apresentação 1920×1080, capa de relatório A4 em pé e folha A4 deitada a 150 dpi, post 1080×1080, story 1080×1920 e miniatura de vídeo 1280×720) e um tamanho livre até 4096 px. Tudo no aparelho.

**Entrega (01/01, zzNICK):** frontend #649, mesclado (squash `49d059c`) com CI e Codex verdes. Sem imagem aberta, o Editor de imagem tem Começar do zero com a cor de fundo, os seis tamanhos prontos com a proporção e o uso de cada um, e Outro tamanho até 4096 px. Vale também nas telas que usam o mesmo editor. O teste de uma capa de relatório feita do zero segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E072 — Player de qualquer formato de mídia, com legendas e velocidade

Player de qualquer formato de mídia, com legendas e velocidade.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1, sem motor novo: player na página para os formatos que o próprio navegador toca (MP4/H.264, WebM, MP3, AAC, OGG, WAV, FLAC), com lista de reprodução, continuar de onde parou, velocidade de 0,25x a 4x, legendas SRT e VTT abertas do aparelho (com acentos de arquivos antigos em Windows-1252, atraso ajustável e tamanho), e aviso claro quando o formato não toca no navegador. Parte 2: os demais formatos (MKV com faixas, AVI, WMV e afins) pelo motor externo, que depende da decisão do motor de mídia junto com a E073.

**Entrega da parte 1 (01/01, zzNICK):** frontend #657, mesclado (squash `0e398e5`) com CI e Codex verdes. Ferramentas → Player de mídia abre arquivos ou uma pasta em lista de ordem natural, põe sozinha a legenda SRT ou VTT de mesmo nome (com atraso e tamanho ajustáveis e acentos de Windows-1252), tem velocidade de 0,25x a 4x e oferece continuar de onde parou. MKV, AVI, WMV e afins mostram o aviso do motor. A etapa segue em andamento até a parte 2.

## E073 — Conversor de mídia com predefinições e fila

Conversor de mídia com predefinições e fila.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E074 — Player de estudo: repetir trecho, velocidade fina, marcadores e captura de quadro

Player de estudo: repetir trecho, velocidade fina, marcadores e captura de quadro.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** Ferramentas → Player de estudo abre um vídeo ou áudio do próprio aparelho (Exe, Web e Apk), nos formatos que o navegador toca, sem enviar o arquivo. Tem velocidade fina de 0,25x a 3x em passos de 0,05, repetir um trecho de A até B (sem fim ou um número de vezes), marcadores com nome no ponto atual, que voltam ao reabrir o mesmo arquivo e podem ser baixados em CSV, e a captura do quadro atual em PNG. Atalhos de teclado para tocar, voltar e avançar 5 s e mudar a velocidade. O `arq.escrever` fica só nos downloads de arquivos novos (CSV e PNG); os marcadores ficam guardados só neste aparelho. Formatos que o navegador não toca ficam para o player da E072, que usa motor externo.

**Entrega (01/01, zzNICK):** frontend #643, mesclado (squash `76e51b6`) com CI e Codex verdes. Ferramentas → Player de estudo toca vídeo ou áudio do próprio aparelho sem enviar o arquivo, com velocidade de 0,25x a 3x em passos de 0,05, trecho de A até B repetido sem fim ou um número de vezes, marcadores com nome guardados por arquivo neste aparelho (até 50 arquivos) e baixados em CSV, e captura do quadro atual em PNG. Atalhos: espaço, setas para voltar e avançar 5 s, e colchetes para a velocidade. O teste com vídeos e áudios reais no PC e no celular segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E075 — Gravador de tela, webcam e microfone, com cenas básicas e replay

Gravador de tela, webcam e microfone, com cenas básicas e replay.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E076 — Integração com o OBS instalado para o uso avançado

Integração com o OBS instalado para o uso avançado.

**Fase:** Fase 6: documentos e mídia. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E077 — Visualizador DXF com camadas, zoom e medição de distância e área

Visualizador DXF com camadas, zoom e medição de distância e área.

**Fase:** Fase 7: obras, CAD e BIM. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** leitor de DXF próprio, em TypeScript e sem biblioteca nova, que abre o arquivo no próprio aparelho (Exe, Web e Apk) e desenha linhas, polilinhas, círculos, arcos e textos. A tela lista as camadas com a cor de cada uma, para ligar e desligar, e tem zoom pela roda ou pelos botões, arrastar e enquadrar tudo. A medição de distância soma os trechos clicados e a de área fecha o polígono, as duas na unidade do desenho ($INSUNITS) e puxando para a ponta mais próxima. Só mostra: nada é gravado. DWG fica para a E078, e blocos (INSERT) e cotas ficam para uma parte 2 se a primeira não bastar nos arquivos reais.

**Entrega (01/01, zzNICK):** frontend #631, mesclado (squash `2b4f0dd`) com CI e Codex verdes. Tela em Ferramentas → Visualizador DXF (`/ferramentas/visualizador-dxf`), no Exe, no Web e no Apk, com o leitor próprio `utils/dxf.ts`: linhas, polilinhas, círculos, arcos e textos, camadas para ligar e desligar, zoom, arrastar, Ver tudo e medição de distância, área e perímetro na unidade do $INSUNITS. Blocos, cotas e hachuras ainda não aparecem, e a tela conta quantos itens ficaram de fora. O teste com uma planta real de obra segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E078 — Leitura de DWG no mesmo visualizador

Leitura de DWG no mesmo visualizador.

**Fase:** Fase 7: obras, CAD e BIM. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P8 (licença de leitura de DWG e do editor Office) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E079 — Anotar a planta com medidas, comentários e fotos, e exportar em PDF ligado à obra

Anotar a planta com medidas, comentários e fotos, e exportar em PDF ligado à obra.

**Fase:** Fase 7: obras, CAD e BIM. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1: no Visualizador DXF, Nota marca pontos numerados da planta com comentário e foto (tirada na hora no celular ou escolhida do aparelho, reduzida a 1280 px), Guardar medida leva a distância ou a área medida para as notas, e Baixar PDF gera a vista da tela numa A4 deitada seguida da lista das notas com as fotos. Tudo no aparelho, sem `nuvem`, e a planta original não muda. Parte 2: ligar o PDF e as notas à obra no NordTool, com o `nuvem`, depois de ver onde a obra guarda arquivos hoje.

**Entrega da parte 1 (01/01, zzNICK):** frontend #647, mesclado (squash `712403b`) com CI e Codex verdes. No Visualizador DXF, Nota marca pontos numerados com comentário e foto, Guardar medida leva a distância ou a área para as notas, e Baixar PDF gera a vista da tela com a lista das notas e as fotos. A etapa segue em andamento até a parte 2. O teste com uma planta e fotos reais de obra segue pendente.

**Entrega da parte 2 (01/01, zzNICK):** frontend #648, mesclado (squash `3fd08d6`) com CI e Codex verdes. A obra guarda fotos no Diário de obra, então o painel Notas ganhou Enviar ao diário de obra de hoje: com uma obra escolhida e permissão de escrita no diário, e depois de uma confirmação, a vista da planta e as fotos das notas viram fotos do dia, com as notas na legenda. Se o dia já está fechado, avisa e não envia, e respeita o limite de 40 fotos por dia. Com as duas partes, a etapa fica concluída. O teste com uma obra real segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E080 — Visualizador IFC com as propriedades dos elementos

Visualizador IFC com as propriedades dos elementos.

**Fase:** Fase 7: obras, CAD e BIM. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** em duas partes, com leitor próprio do IFC em texto (STEP, ISO 10303-21), sem biblioteca nova. Parte 1: Ferramentas → Visualizador IFC abre o arquivo no próprio aparelho (Exe, Web e Apk) e mostra a árvore do modelo (projeto, terreno, edifício, pavimentos e os elementos de cada um, como paredes, lajes, portas e janelas), com busca, contagem por tipo e, ao escolher um elemento, as propriedades e quantidades dele (Pset e Qto). Parte 2, se for pedida: a vista 3D com o three.js que o NordTool já tem. Só mostra: nada é gravado.

**Entrega (01/01, zzNICK):** frontend #637, mesclado (squash `e4a4f4a`) com CI e Codex verdes. Ferramentas → Visualizador IFC (`/ferramentas/visualizador-ifc`) abre o .ifc no próprio aparelho com o leitor próprio `utils/ifc.ts`: árvore do projeto ao pavimento e aos elementos, busca, contagem por tipo e as propriedades (Pset) e quantidades (Qto) de cada elemento. A etapa fica concluída com a parte 1, pela recomendação da equipe; a vista 3D entra como etapa nova se for pedida, sem reabrir esta. O teste com um modelo real do Revit ou do ArchiCAD segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E081 — Comparar revisões de planta, sobrepondo versões e destacando a diferença

Comparar revisões de planta, sobrepondo versões e destacando a diferença.

**Fase:** Fase 7: obras, CAD e BIM. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** dentro do Visualizador DXF da E077. Com uma planta aberta, Comparar com outra revisão abre a segunda no próprio aparelho e sobrepõe as duas: o que não mudou fica cinza, o que saiu fica vermelho e o que entrou fica verde, com a contagem de cada grupo e a opção de esconder cada um. A comparação é pela forma e pela posição de cada item, com tolerância de 1 milésimo da unidade, e não depende da ordem nem do sentido em que a linha foi desenhada; trocar um item de camada sem mexer nele não conta como mudança. Medição, camadas e zoom seguem funcionando na sobreposição. Só mostra: nada é gravado.

**Entrega (01/01, zzNICK):** frontend #633, mesclado (squash `952fe3e`) com CI e Codex verdes. No Visualizador DXF, Comparar com outra revisão sobrepõe as duas plantas: cinza sem mudança, vermelho o que saiu e verde o que entrou, com a contagem e a caixa para esconder cada grupo; camadas, zoom e medição seguem na sobreposição. A comparação (`utils/dxfComparar.ts`) é por forma e posição a 1 milésimo, sem depender do sentido nem do ponto de partida, e não olha a camada. O teste com duas revisões reais de uma obra segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E082 — Croqui 2D leve sobre a planta, para medição

Croqui 2D leve sobre a planta, para medição.

**Fase:** Fase 7: obras, CAD e BIM. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** dentro do Visualizador DXF da E077. Duas ferramentas de croqui, Linha e Retângulo, desenham por cima da planta com dois cliques que encostam nas pontas do desenho, e cada traço mostra a medida na unidade do desenho (o retângulo mostra os dois lados e a área). A lista do croqui soma os comprimentos e as áreas, e dá para apagar um traço ou o croqui inteiro. Baixar croqui gera um DXF novo só com os traços e as medidas, na camada NORDTOOL_CROQUI e na mesma unidade, para abrir no CAD por cima da planta; a planta original nunca é alterada. O croqui fica só na tela até ser baixado.

**Entrega (01/01, zzNICK):** frontend #635, mesclado (squash `1f7540a`) com CI e Codex verdes. No Visualizador DXF, Croqui: linha e Croqui: retângulo desenham por cima da planta com dois cliques que encostam nas pontas, com a medida de cada traço; a lista soma comprimentos e áreas, e Baixar croqui gera `<planta>-croqui.dxf` (DXF R12, camada NORDTOOL_CROQUI, mesma unidade) pelo download comum dos editores do NordTool. A planta original não é alterada. Abrir o DXF gerado num AutoCAD ou ZWCad de verdade segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E083 — Abrir no AutoCAD, ZWCad ou SketchUp instalado e sincronizar as revisões

Abrir no AutoCAD, ZWCad ou SketchUp instalado e sincronizar as revisões.

**Fase:** Fase 7: obras, CAD e BIM. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E084 — Espelhar e controlar o Android no PC, com áudio e gravação

Espelhar e controlar o Android no PC, com áudio e gravação.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E085 — Gerenciar APKs e arquivos do celular: instalar, listar e transferir

Gerenciar APKs e arquivos do celular: instalar, listar e transferir.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P7 (uso de Adobe, Ftoo, Strap, Housoft, Lugia Nexus, Redragon, Veyon, AsterPro, APKs e ISOs) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Ajuste (31/12, zzNICK):** pela D9, os APKs da pasta ficam para depois e entram pela mesma regra do Windows: as funções vão para o Apk do NordTool, no nicho Desktop/Apk.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E086 — Usar tablet ou celular como segundo monitor pela rede

Usar tablet ou celular como segundo monitor pela rede.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P5 (driver assinado de terceiros) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E087 — Controle remoto de outro PC com consentimento e registro

Controle remoto de outro PC com consentimento e registro.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P9 (servidor do controle remoto) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E088 — Acesso aos PCs do Nicolas sem ninguém do outro lado, só com aparelhos pareados, dois…

Acesso aos PCs do Nicolas sem ninguém do outro lado, só com aparelhos pareados, dois fatores e sessão registrada e visível.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P9 (servidor do controle remoto) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E089 — Transferência de arquivos e chat dentro da sessão remota

Transferência de arquivos e chat dentro da sessão remota.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P9 (servidor do controle remoto) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E090 — Clientes OpenVPN e WireGuard com perfis importados e painel do Tailscale

Clientes OpenVPN e WireGuard com perfis importados e painel do Tailscale.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E091 — Analisador de Wi-Fi: redes, sinal, canal, interferência e recomendação

Analisador de Wi-Fi: redes, sinal, canal, interferência e recomendação.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Entrega em andamento (01/01, zzNICK):** na branch `feature-spec-40-e091-wifi`, adiantada porque só lê. O Exe lista as redes Wi-Fi ao redor pela API nativa do Windows (WLAN), sem programa de fora: nome, sinal, canal, faixa (2,4 ou 5 GHz) e segurança, marcando a rede conectada. A tela mostra a ocupação de cada canal e recomenda o menos disputado de cada faixa. Não conecta, não muda nada e não guarda senha; como não há motor externo, o teste de contrato do motor não se aplica, e o teste de falha cobre o Wi-Fi desligado ou ausente.

**Entrega (01/01, zzNICK):** frontend #613. Módulo `wifi` da ponte só com `sistema.ler` e comando `wifi_ler`; tela em Ferramentas → Analisador de Wi-Fi. No Windows 11 24H2 o Wi-Fi pede a permissão de localização; sem ela, a tela diz onde ligar. A sugestão de trocar de canal só aparece com diferença clara.

**Revisão (01/01, zzNICK):** depois da revisão cruzada do Bento, só o ponto com o BSSID da conexão atual aparece conectado, e a segurança é afirmada apenas no ponto aberto e no conectado (pelos atributos da conexão). Os outros pontos mostram "(estimada pelo nome)" ou "Protegida, não confirmada". Busca negada pelo Windows vira aviso de que a lista é a última. O teste com uma placa Wi-Fi real segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E092 — Teste de rede com ping, velocidade, histórico e diagnóstico guiado

Teste de rede com ping, velocidade, histórico e diagnóstico guiado.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

**Plano (01/01, zzNICK):** em duas partes, para cada uma caber em um PR.
- **Parte 1, diagnóstico guiado e ping (Exe):** módulo `rede` da ponte só com `rede`. O Exe mede o ping (ICMP do próprio Windows, sem programa de fora) até o roteador, o servidor de DNS e um endereço público, confere se um nome resolve e diz em palavras simples onde a conexão para (Wi-Fi ou cabo, roteador, DNS ou internet). O histórico fica só no aparelho, no armazenamento local do app, com as últimas medições.
- **Parte 2, velocidade:** depende de um servidor para baixar e subir dados. Pela recomendação da equipe (autorização do Nicolas de 2026-12-18 para decisões de dono): usar um endpoint público e gratuito de teste de velocidade, sem conta e sem custo, dizendo na tela qual serviço recebe o teste e só rodando quando a pessoa apertar o botão; nunca o servidor do NordTool, para não gerar custo de tráfego. O serviço escolhido entra no PR da parte 2, com o motivo.

**Entrega da parte 1 (01/01, zzNICK):** frontend #620. Módulo `rede` da ponte só com `rede` e comando `rede_diagnosticar`; tela em Ferramentas → Teste de rede. O ping vai ao roteador e ao DNS da placa ligada e a 1.1.1.1 (ou 8.8.8.8, se o primeiro não responder), e o tempo de resolver um nome mede o DNS. O diagnóstico não culpa o roteador que não responde ping quando a internet responde. Os últimos 20 testes ficam só no aparelho. A etapa segue em andamento até a parte 2 (velocidade). O teste num PC real segue pendente.

**Entrega da parte 2 (01/01, zzNICK):** frontend #623. A velocidade de download e upload usa o teste gratuito da Cloudflare (`speed.cloudflare.com`), sem conta e sem custo: é o serviço público mais usado para isso, aceita chamadas do navegador e não depende de chave. Nunca passa pelo servidor do NordTool. O teste baixa e envia cerca de 17 MB, só roda no botão e a tela diz qual serviço recebe o tráfego. Funciona no Web, no Apk e no Exe.

## E093 — Telefonia SIP embutida

Telefonia SIP embutida.

**Fase:** Fase 8: dispositivos, remoto e rede. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P6 (PC principal (Acer Nitro) e ramal SIP) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
3. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E094 — Cliente SQL para MySQL e PostgreSQL, com navegação e editor com autocompletar

Cliente SQL para MySQL e PostgreSQL, com navegação e editor com autocompletar.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E095 — Importar e exportar CSV, diagrama de tabelas e usuários com prévia do SQL

Importar e exportar CSV, diagrama de tabelas e usuários com prévia do SQL.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1, sem conectar em banco nenhum: montar o SQL com prévia a partir de um CSV (tipos das colunas deduzidos e ajustáveis, CREATE TABLE e INSERT em lotes, para MySQL ou PostgreSQL, com nomes e textos escapados), o diagrama das tabelas a partir de um SQL colado (tabelas, colunas, chaves e ligações) e o SQL de criar usuário com permissões, tudo para copiar ou baixar. Parte 2: rodar esse SQL e exportar tabelas em CSV direto no banco, junto com o cliente SQL da E094.

**Entrega da parte 1 (01/01, zzNICK):** frontend #660, mesclado (squash `2dd6b3b`) com CI e Codex verdes. Ferramentas → CSV e SQL monta o CREATE TABLE e os INSERT de um CSV (tipos deduzidos e ajustáveis, PostgreSQL ou MySQL), desenha o diagrama das tabelas de um SQL colado (PK, FK e ligações, baixa em SVG) e prepara o SQL de criar usuário com a senha como marcador. Nada conecta em banco. A etapa segue em andamento até a parte 2.

## E096 — Painel dos servidores MySQL e PostgreSQL locais: instalar, iniciar e parar

Painel dos servidores MySQL e PostgreSQL locais: instalar, iniciar e parar.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E097 — Git visual: status, commit, branch, histórico e diferenças

Git visual: status, commit, branch, histórico e diferenças.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E098 — Terminal com perfis PowerShell e WSL e servidores SSH salvos

Terminal com perfis PowerShell e WSL e servidores SSH salvos.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E099 — Editor de código leve e abrir o projeto no VS Code

Editor de código leve e abrir o projeto no VS Code.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1, em Ferramentas → Editor de código, no Exe, no Web e no Apk: abrir um arquivo de texto ou código de até 5 MB, com números de linha, achar e trocar, recuo com Tab e Shift+Tab, quebra de linha opcional, linha e coluna, e gravar na mesma codificação (UTF-8, UTF-8 com BOM, UTF-16 ou a Windows-1252 dos arquivos antigos) e no mesmo fim de linha em que veio, avisando antes se algum caractere não couber. Grava no próprio arquivo só quando a pessoa manda (o navegador pede a permissão), ou baixa uma cópia. Parte 2, só no Exe: abrir a pasta do projeto no VS Code instalado, com o `processos`.

**Entrega da parte 1 (01/01, zzNICK):** frontend #653, mesclado (squash `752ec8f`) com CI e Codex verdes. Ferramentas → Editor de código abre texto e código de até 5 MB, com números de linha, achar e trocar, recuo e linha e coluna, e grava na mesma codificação e fim de linha, no próprio arquivo quando o aparelho deixa ou numa cópia baixada. A etapa segue em andamento até a parte 2. O teste com um .bat e um .ini antigos do PC segue pendente.

**Entrega da parte 2 (02/01, zzNICK):** frontend #759, mesclado (squash `84bfe69`) com CI, o exe de teste e o Codex verdes. No Exe com o VS Code instalado, a tela do editor abre a pasta do projeto no VS Code: o módulo novo `vscode` (`processos`) procura o `Code.exe` só onde o instalador da Microsoft o põe e abre a pasta conferida como argumento, sem shell. Com as duas partes entregues, fica a rodada no PC do Nicolas pendente, agora também abrindo uma pasta no VS Code.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E100 — Painel de máquinas virtuais do VirtualBox, Hyper-V e WSL

Painel de máquinas virtuais do VirtualBox, Hyper-V e WSL.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E101 — Laboratório em um clique: máquina virtual descartável para testar arquivo ou programa

Laboratório em um clique: máquina virtual descartável para testar arquivo ou programa.

**Fase:** Fase 9: dados e desenvolvimento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas, teste de contrato e de falha do motor externo.

## E102 — Catálogo local de ISOs com verificação de hash

Catálogo local de ISOs com verificação de hash.

**Fase:** Fase 10: instalação e recuperação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P7 (uso de Adobe, Ftoo, Strap, Housoft, Lugia Nexus, Redragon, Veyon, AsterPro, APKs e ISOs) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Plano da entrega (01/01, zzNICK):** Ferramentas → Catálogo de ISOs confere imagens do próprio aparelho (Exe, Web e Apk) pelo SHA-256, lido em partes para não pedir a ISO inteira na memória, e compara com a soma que o site de origem publica, colada na tela ou lida de um arquivo de somas (SHA256SUMS, .sha256). O catálogo guarda nome, tamanho, soma calculada, soma esperada, resultado e uma nota, só neste aparelho, avisa quando a mesma imagem aparece com nomes diferentes e sai em CSV. Só lê os arquivos: nada é enviado, movido ou apagado; o `arq.escrever` fica só no download do CSV, um arquivo novo. Soma em SHA-1 ou MD5 é reconhecida e explicada, sem conferência. Gravar a ISO em pendrive fica para a E103.

**Entrega (01/01, zzNICK):** frontend #644, mesclado (squash `27020c4`) com CI e Codex verdes. Ferramentas → Catálogo de ISOs calcula o SHA-256 em partes de 8 MB, com avanço e Cancelar, e compara com a soma colada ou com o arquivo de somas (formatos GNU e BSD). O catálogo guarda soma, soma esperada, resultado e nota só neste aparelho, avisa a mesma imagem com nomes diferentes e sai em CSV. O teste com ISOs reais no PC segue pendente.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E103 — Pendrive bootável a partir de ISO, com travas de segurança

Pendrive bootável a partir de ISO, com travas de segurança.

**Fase:** Fase 10: instalação e recuperação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E104 — Várias ISOs no mesmo pendrive

Várias ISOs no mesmo pendrive.

**Fase:** Fase 10: instalação e recuperação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E105 — Mídia de recuperação do NordTool, com backup de drivers e arquivos e restauração guiada

Mídia de recuperação do NordTool, com backup de drivers e arquivos e restauração guiada.

**Fase:** Fase 10: instalação e recuperação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E106 — Painel de monitor seguro: resolução, escala, frequência e perfis por monitor

Painel de monitor seguro: resolução, escala, frequência e perfis por monitor.

**Fase:** Fase 10: instalação e recuperação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1, só leitura (`sistema.ler`): o Exe mostra cada monitor ligado, com o nome, qual é o principal, a posição, a resolução, a frequência e a escala atuais, e a lista das resoluções e frequências que ele aceita. Nada é trocado. Parte 2: trocar com segurança (volta sozinho em 15 segundos se ninguém confirmar) e perfis por monitor, com a permissão `sistema.alterar` e registro.

**Entrega da parte 1 (01/01, zzNICK):** frontend #663, mesclado (squash `d78a565`) com CI, o job do Exe Windows e o Codex verdes. Ferramentas → Monitores, no Exe, mostra a resolução, a frequência, a escala e a posição de cada monitor, o que ele aceita e avisos quando dá para usar mais. O comando `monitores_ler` só lê (`sistema.ler`, módulo `monitores` no `ponte.json`). Falta rodar no PC do Nicolas. A etapa segue em andamento até a parte 2.

**Entrega da parte 2 (02/01, zzNICK):** frontend #747, mesclado (squash `8b776f5`) com CI, o exe de teste e o Codex verdes. Ferramentas > Monitores troca a resolução e a frequência de cada monitor, só entre os modos que ele mesmo lista: o modo novo vale na hora sem ir para o registro do Windows, e volta sozinho em 15 segundos sem confirmação; Manter grava no registro. O módulo `monitores` ganhou `sistema.alterar`. Pela mensagem do Nicolas de 02/01 ("Pode seguir mesmo sem meus testes"), ficam os perfis por monitor numa próxima parte e a rodada no PC do Nicolas pendente: trocar o modo, deixar voltar sozinho, trocar de novo e apertar Manter.

**Entrega da parte 3 (02/01, zzNICK):** frontend #751, mesclado (squash `4bae7cf`) com CI, o exe de teste e o Codex verdes. Ferramentas > Monitores ganhou os perfis: até 10, cada um com o modo de cada monitor ligado na hora de salvar. Aplicar troca só os monitores que estão em outro modo, conferindo cada um contra o que ele aceita agora, e tudo volta sozinho em 15 segundos sem confirmação, como na parte 2; um monitor do perfil que não está ligado fica de fora. Com as três partes entregues, fica a rodada no PC do Nicolas pendente, agora também com um perfil salvo e aplicado.

## E107 — Resolução personalizada, com backup e restauração

Resolução personalizada, com backup e restauração.

**Fase:** Fase 10: instalação e recuperação. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E108 — Voz e vídeo no chat da equipe do NordTool

Voz e vídeo no chat da equipe do NordTool.

**Fase:** Fase 11: equipe, IA e fechamento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E109 — Compartilhar a tela em reunião da equipe a partir do exe

Compartilhar a tela em reunião da equipe a partir do exe.

**Fase:** Fase 11: equipe, IA e fechamento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E110 — IA local opcional para resumir notas e PDFs e responder sobre arquivos, sem custo por uso

IA local opcional para resumir notas e PDFs e responder sobre arquivos, sem custo por uso.

**Fase:** Fase 11: equipe, IA e fechamento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E111 — Painéis de integração: Defender, cofre de senhas e contas conectadas

Painéis de integração: Defender, cofre de senhas e contas conectadas.

**Fase:** Fase 11: equipe, IA e fechamento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em duas partes. Parte 1, só leitura: uma tela que junta o estado do Defender e se este computador está lembrado no cofre do Windows (no Exe, com os comandos que já existem), e os links de integração da conta (Gemini, ChatGPT e afins), com o último uso e um aviso para os que estão sem uso há mais de 60 dias. O token do cofre nunca aparece. Parte 2: as ações no próprio painel (revogar link, esquecer este computador, abrir a Segurança do Windows), com confirmação.

**Entrega da parte 1 (01/01, zzNICK):** frontend #666, mesclado (squash `ed7d52d`) com CI e Codex verdes. Ferramentas → Integrações junta o Defender e o cofre do Windows (no Exe, com os comandos que já existiam, sem mostrar o token) e os links de integração da conta, com o último uso e destaque para os parados há mais de 60 dias. A etapa segue em andamento até a parte 2 (ações no painel).

**Entrega da parte 2 (01/01, zzNICK):** frontend #668, mesclado (squash `999253e`) com CI e Codex verdes. O painel ganhou Revogar em cada link, Abrir a Segurança do Windows (pelo atalho do menu Iniciar, com os comandos da paleta que já existiam) e Esquecer este computador (o Sair da conta, que limpa o cofre), cada um com confirmação na tela. Com as duas partes, a E111 fica concluída.

## E112 — Lugia Nexus, Ftoo, Strap, AsterPro, Veyon e Adobe: etapas próprias, depois da confirmação…

Lugia Nexus, Ftoo, Strap, AsterPro, Veyon e Adobe: etapas próprias, depois da confirmação do uso.

**Fase:** Fase 11: equipe, IA e fechamento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 👤 **Nicolas:** responder a P7 (uso de Adobe, Ftoo, Strap, Housoft, Lugia Nexus, Redragon, Veyon, AsterPro, APKs e ISOs) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Ajuste (31/12, zzNICK):** pelas respostas do questionário, a E112 trata o Nexus Bridge (D7: executável separado, localhost e acesso remoto por VPN, sem servidor novo) e o cálculo estrutural do Strap e do Ftool no nicho de obras (D8, clean-room). Cada um pode virar uma etapa própria quando começar.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E113 — Modo “só NordTool”: revisão do que já foi substituído, do que continua externo e por quê…

Modo “só NordTool”: revisão do que já foi substituído, do que continua externo e por quê, com o Nicolas decidindo o que aposentar.

**Fase:** Fase 11: equipe, IA e fechamento. **Embalagem:** Exe (painel no Web e no Apk quando a função só existe no Windows).

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
2. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em partes. Parte 1: a revisão em [contexto/so-nordtool.md](contexto/so-nordtool.md). Ela cruza cada programa do inventário da E015 com a etapa em que entra e a situação dessa etapa no registro: já tem no NordTool, em andamento, ainda externo ou fora. Cada programa vem com o porquê, e uma lista separada traz os que o Nicolas pode decidir aposentar. Parte 2: o painel no NordTool, com a mesma revisão e um botão para abrir o programa externo que continua. A etapa fecha depois do passo 2 (rodada do Nicolas).

**Entrega da parte 1 (01/01, zzNICK):** [contexto/so-nordtool.md](contexto/so-nordtool.md) com 57 programas. 3 já têm a função no NordTool (CrystalDiskInfo, ISOs de Linux e DeskPins) e 4 estão em andamento, entre eles o WinRAR e o 7-Zip, porque a contenção de segurança da E019 desliga os compactados até as correções serem religadas. Outros 49 continuam externos (atalho ou etapa planejada) e 1 fica fora (RDP Wrapper). A lista para o Nicolas decidir o que aposentar traz o CrystalDiskInfo e o DeskPins, com a resposta pendente. A etapa segue em andamento até a parte 2 (painel) e o passo 2.

**Respostas (01/01, zzNICK):** pela autorização do Nicolas de 2026-12-18 ("Use as recomendações e continue"), repassada pelo Rodolfo, o CrystalDiskInfo e o DeskPins ficam aposentados no plano, porque o NordTool já tem as funções (E053 e E042). Nada foi desinstalado, e tirar os dois do PC fica com o Nicolas, quando ele quiser. A resposta está em [contexto/so-nordtool.md](contexto/so-nordtool.md), seção "Respostas do Nicolas (01/01)".

**Entrega da parte 2 (01/01, zzNICK):** frontend #691, mesclado (squash `800ba14`) com CI e Codex verdes. A tela Ferramentas > Só NordTool mostra a revisão em quatro grupos, com o porquê de cada programa, os dois aposentados primeiro e o botão para a tela do NordTool que faz a função. No Exe, mostra também Abrir o programa instalado. Os dados vêm de [contexto/so-nordtool.md](contexto/so-nordtool.md), e o arquivo `utils/soNordtoolDados.ts` do frontend é gerado dela e refeito quando a revisão mudar. Falta o passo 2 (rodada do Nicolas).

## E114 — Auto click no app Android: gestos, script, variação aleatória, Parar sempre visível e…

Auto click no app Android: gestos, script, variação aleatória, Parar sempre visível e serviço de acessibilidade só para gestos

**Fase:** Fase 5: backup, automação e periféricos. **Embalagem:** Apk.

**Execução:**

1. 👤 **Nicolas:** responder a P10 (auto click do Apk em jogos online) em [decisoes.md](decisoes.md). Conferir: a resposta está registrada com data e login. **Confirmado:** sim (2026-12-31, zzNICK)
2. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).
3. 🤖 Gerar o APK novo assinado pelo CI, como em toda mudança do app.
4. 👤 **Nicolas:** rodada no PC ou no celular dele com os arquivos reais, como manda o critério de pronto ao fim de cada fase. Conferir: rodada anotada no PR da etapa. **Confirmado:** pendente

**Ajuste (31/12, zzNICK):** pela P10, o auto click funciona em qualquer tela, sem desligar quando um jogo abre, e serve também para automações; o Parar continua sempre visível. Junta as funções da E062 (gravar, editar, repetir e reconhecer imagem) num programa só para o Apk e o Exe.

**Plano da entrega (02/01, zzNICK):** em partes. Parte 1: no Apk, o serviço de acessibilidade `ServicoAutoClick`, que só despacha gestos (não lê a tela nem recebe eventos, pela D4), roda um roteiro de toques, deslizes e esperas com repetições e variação aleatória de posição e tempo, e mostra o botão Parar sempre na tela; sem o Parar, o roteiro não começa. A ponte da página ganha `autoClickLigado`, `autoClickRodando`, `autoClickAbrirAjustes`, `autoClickIniciar` e `autoClickParar`, e o APK sobe para o versionCode 24. Parte 2: a tela Ferramentas > Auto click, que monta o roteiro e liga o serviço. Parte 3: marcar os pontos tocando na tela e gravar o que a pessoa faz. Parte 4: reconhecer uma imagem na tela para decidir a ação, junto com a E062 do Exe.

**Entrega das partes 1 e 2 (01/01, zzNICK):** a nota do plano da entrega acima é de 01/01 (UTC), não de 02/01. Parte 1: frontend #696, mesclado (squash `2559e2b`) com CI e Codex verdes; o APK 1.9.1.5 (versionCode 24) foi gerado e assinado pelo workflow "APK assinado" na branch, e o Java compilou no CI. Parte 2: frontend #699, mesclado (squash `745874a`) com CI e Codex verdes: a tela Ferramentas > Auto click monta o roteiro, mostra se o serviço está desligado e abre os Ajustes de acessibilidade. Ficam as partes 3 e 4 e o passo 4, a rodada no celular do Nicolas.

**Entrega da parte 3 (01/01, zzNICK):** frontend #701, mesclado (squash `f2ec33f`) com CI e Codex verdes, e o APK 1.9.2.8 (versionCode 25) gerado e assinado pelo CI. Em Ferramentas > Auto click, Marcar na tela põe uma camada por cima do app da vez: cada toque vira toque, cada arraste vira deslize e, se a pessoa quiser, o intervalo vira espera; Concluir volta ao NordTool com os passos no fim do roteiro. Enquanto marca, o app de baixo não recebe os toques, e o serviço segue sem ler a tela (D4). Gravar o que a pessoa faz no próprio app, com os toques passando para ele, pediria ler os eventos da tela e fica fora por causa da D4. Fica a parte 4 (reconhecer uma imagem na tela, junto com a E062) e o passo 4, a rodada no celular do Nicolas.

**Entrega da parte 4 (01/01, zzNICK):** frontend #702, mesclado (squash `52b178f`), com o APK 1.9.3.0 (versionCode 26) gerado e assinado pelo CI, e frontend #703, mesclado (squash `c73bdc6`), ambos com CI e Codex verdes. O roteiro ganha o passo Procurar imagem: o app procura o recorte de um print do celular na tela até um limite de tempo e, se achar com a semelhança pedida, toca no centro ou só segue; se não achar, segue ou para. Para ver a tela, o app usa a captura de tela do próprio Android, pedida a cada roteiro com imagem e com a notificação fixa enquanto roda, e não o serviço de acessibilidade, que continua só despachando gestos como manda a D4; os quadros ficam na memória, reduzidos e em tons de cinza. Recomendação da equipe, pela autorização de 18/12: manter esse pedido a cada roteiro, em vez de dar ao serviço de acessibilidade a permissão de ver a tela o tempo todo. A E114 fica com todas as partes entregues e espera o passo 4, a rodada no celular do Nicolas. Juntar isso à E062 do Exe fica para a E062.

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

## E115 — Uso offline no Web e no Apk: abrir sem internet, fila de mudanças, conflito com escolha e…

Uso offline no Web e no Apk: abrir sem internet, fila de mudanças, conflito com escolha e aviso na tela

**Fase:** Fase 0: fundação. **Embalagem:** Web e Apk.

**Execução:**

1. 🤖 Entregar a etapa por PR, em partes de até 500 linhas: código, testes e a embalagem e as permissões registradas (E002).

**Aceite:** o critério de pronto do [spec.md](spec.md): CI verde, um PR por etapa, embalagem e permissões registradas.

**Plano da entrega (01/01, zzNICK):** em partes, começando pelo que não muda como o NordTool guarda nada. Parte 1: o aviso na tela quando a internet cai (no Web, no Apk e no Exe), dizendo que as mudanças não vão ser gravadas até a conexão voltar, e o aviso de que ela voltou. Parte 2: abrir sem internet, com as telas guardadas pelo service worker que já existe para as notificações. Parte 3: a fila de mudanças e o conflito com escolha, que mexem no backend e pedem decisão de como cada tela resolve o conflito.

**Entrega da parte 1 (01/01, zzNICK):** frontend #677, mesclado (squash `11cb3ae`) com CI e Codex verdes. Uma faixa no topo avisa quando a internet cai (as mudanças não são gravadas até a conexão voltar) e, por 4 segundos, quando ela volta. A etapa segue em andamento até as partes 2 e 3.

**Entrega da parte 2 (01/01, zzNICK):** frontend #679, mesclado (squash `52f0dab`) com CI e Codex verdes, com o OK do Nicolas na conversa do mesmo dia. O service worker guarda a tela de abertura (rede primeiro, cópia só quando a rede falha) e os arquivos de `/assets/` já usados. Os arquivos antigos saem quando a página publicada muda, e API, outros sites e páginas estáticas ficam de fora. Configurações > Uso sem internet tem o botão para limpar o que ficou guardado. A etapa segue em andamento até a parte 3 (fila de mudanças e conflito com escolha).

**Parte 3, pendente de decisão do Nicolas (01/01, zzNICK):** a fila de mudanças feitas sem internet e o conflito com escolha dependem de ele decidir o que acontece em cada tela quando a mesma informação mudou no servidor enquanto o aparelho estava sem conexão. Até lá a parte 3 não começa, e a etapa segue em andamento. Recomendação da equipe, por grupo de telas:

- **Registros de campo que só somam** (diário de obra, pendências do canteiro e dos apartamentos, relatório fotográfico, FVS, bloco de notas, apontamentos de medição): entram na fila sem internet e são enviados na ordem em que foram feitos quando a conexão volta. Como cada um é um registro novo, não há conflito: os dois ficam, nada é sobrescrito.
- **Edição de um registro que outras pessoas também mexem** (cronograma semanal, vistoria de apartamento, demandas e SAC, cadastro da obra): entram na fila, e se o servidor mudou enquanto estava sem internet a tela mostra as duas versões lado a lado e a pessoa escolhe. Se ninguém escolher, vale a do servidor e a do aparelho fica guardada como rascunho.
- **O que não pode duplicar nem mexe com dinheiro ou acesso** (retirada e devolução de chaves, financeiro, caixinha, Pix, acessos, colaboradores, permissões e links de integração): sem fila. Sem internet o botão fica desligado e a tela avisa que precisa de conexão.
- **Telas só de leitura** (painéis, relatórios, visualizadores): nada muda, mostram o que foi aberto por último e a faixa de sem internet.

Se o Nicolas confirmar, a parte 3 começa pelo primeiro grupo (que não tem conflito) e precisa de um campo de identificação única por registro no backend, para o reenvio não duplicar.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E001 | `feature-spec-40-e001-<resumo>` |
| E002 | `feature-spec-40-e002-<resumo>` |
| E003 | `feature-spec-40-e003-<resumo>` |
| E115 | `feature-spec-40-e115-<resumo>` |
| E004 | `feature-spec-40-e004-<resumo>` |
| demais | `<tipo>-spec-40-eNNN-<resumo>`, com o número da etapa em três dígitos |

## Riscos

- Função do Windows que não existe no Web ou no Apk: aparece como painel, nunca fingindo funcionar (princípio 1).
- Motor externo com licença GPL ou AGPL: roda como programa separado, pela lista fechada conferida por hash (princípios 6 e 8).
- Programa proprietário do inventário: vira atalho ou função refeita pelo procedimento clean-room da E010, sem copiar código, ícone ou arquivo.
- Ação que pode estragar o PC: testada antes na máquina virtual do CI (E012).
- Auto click e macros em jogo online: desligados quando um jogo abre, até a resposta da P10.
- Auto click e macros em jogo online, depois da P10 (31/12): ligados em qualquer tela, por decisão do Nicolas; o risco de um jogo online bloquear a conta fica com ele.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta.
