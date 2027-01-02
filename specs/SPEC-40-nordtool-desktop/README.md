# SPEC-40 — NordTool Desktop/Apk: Web, Apk e Exe · 31%

<!-- Ficha da spec. A tabela de etapas é o estado que o CI confere; não mude o nome das colunas. Regras em policies/specs.md. -->

| Campo | Valor |
|---|---|
| ID | SPEC-40 |
| Tipo | implementacao |
| Prioridade | P2 |
| Plano | aprovado 2026-12-31 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-01 (partes de até 500 linhas e autonomia), SPEC-20 (dados pessoais do inventário e da telemetria), SPEC-24 (documentação). Vem depois da fila das 320 etapas dos Games (SPEC-41), como o Nicolas pediu em 29/12. |
| Origem | Pedido do Nicolas (29/12/2026), plano cruzado com a Lívia e o parecer da Helena; nomes Web, Apk e Exe e uso offline pedidos em 30/12/2026 |

O NordTool Desktop junta num só produto, com o Web (site), o Apk (app Android) e o Exe (Windows), as funções dos programas que o Nicolas usa no dia a dia: 115 etapas em 12 fases, das funções de uso diário às mais sensíveis. Detalhes em [spec.md](spec.md), [plano.md](plano.md), [decisoes.md](decisoes.md), [clean-room](../../policies/clean-room.md), [embalagem-e-permissoes.md](embalagem-e-permissoes.md) e [contexto/](contexto/).

O título mostra o progresso em porcentagem (etapas concluídas sobre o total, sem as descartadas). Quem atualiza é o `node scripts/specs/specs.mjs catalogo`, que roda também no `pegar` e no `concluir`.

## Etapas

<!-- Status: planejada, bloqueada, em-andamento, concluida ou descartada. Use — nas células vazias. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E001 | Montar a casca do exe em Tauri 2, com o NordTool dentro e o login no cofre do Windows, e… | frontend | em-andamento | zzNICK | `feature-spec-40-e001-casca-exe` | — | 2026-12-31 |
| E002 | Registrar, para cada etapa, em que embalagem ela roda e de que permissões precisa | infra | concluida | zzNICK | `docs-spec-40-e002-embalagem` | [nord-center-infra-agent#453](https://github.com/nord-center-org/nord-center-infra-agent/pull/453) | 2026-12-31 |
| E003 | Dividir o arquivo principal do NordTool para cada tela carregar só quando for aberta | frontend | concluida | zzNICK | `docs-spec-40-e003-conclusao-e014-reserva` | [nord-tool-frontend#481](https://github.com/nord-center-org/nord-tool-frontend/pull/481), [nord-tool-frontend#469](https://github.com/nord-center-org/nord-tool-frontend/pull/469) | 2026-12-31 |
| E004 | Medir no CI o peso e o consumo de cada módulo em todo PR | infra | concluida | zzNICK | `feature-spec-40-e004-peso-modulos` | [nord-tool-frontend#502](https://github.com/nord-center-org/nord-tool-frontend/pull/502) | 2026-12-31 |
| E005 | Criar o instalador com atualização automática assinada, canais de desenvolvimento e… | frontend | em-andamento | zzNICK | `feature-spec-40-e005-botao-download` | — | 2026-12-31 |
| E006 | Ligar a bandeja do sistema, o início com o Windows (opcional) e o atalho global | frontend | concluida | zzNICK | `feature-spec-40-e006-bandeja` | [nord-tool-frontend#508](https://github.com/nord-center-org/nord-tool-frontend/pull/508) | 2026-12-31 |
| E007 | Criar a ponte segura entre a tela e o sistema: permissão por função, lista fechada de… | frontend | concluida | zzNICK | `feature-spec-40-e007-ponte` | [nord-tool-frontend#514](https://github.com/nord-center-org/nord-tool-frontend/pull/514) | 2026-12-31 |
| E008 | Criar o auxiliar de administrador: o exe roda sem privilégio, e cada ação que precisa de… | frontend | concluida | zzNICK | `feature-spec-40-e008-auxiliar-admin` | [nord-tool-frontend#519](https://github.com/nord-center-org/nord-tool-frontend/pull/519) | 2026-12-31 |
| E009 | Gerar o relatório de licenças, conferir cada motor e criar a tela de créditos | infra | concluida | zzNICK | `feature-spec-40-e009-licencas` | [nord-tool-frontend#499](https://github.com/nord-center-org/nord-tool-frontend/pull/499) | 2026-12-31 |
| E010 | Escrever o procedimento clean-room: quem observa, quem escreve e o que não pode entrar | infra | concluida | zzNICK | `docs-spec-40-e010-clean-room` | [nord-center-infra-agent#455](https://github.com/nord-center-org/nord-center-infra-agent/pull/455) | 2026-12-31 |
| E011 | Definir o contrato comum dos motores externos (entrada, progresso, cancelar, erro… | frontend | concluida | zzNICK | `feature-spec-40-e011-contrato-motores` | [nord-tool-frontend#500](https://github.com/nord-center-org/nord-tool-frontend/pull/500) | 2026-12-31 |
| E012 | Criar o job de CI no Windows, com máquina virtual descartável para testar as ações que… | infra | em-andamento | zzNICK | `ci-spec-40-e012-windows` | — | 2026-12-31 |
| E013 | Fazer o app Android companheiro: login, notificação nativa e controle das funções do exe | frontend (Apk) | concluida | zzNICK | `feature-spec-40-e013-apk-companheiro` | [nord-tool-frontend#515](https://github.com/nord-center-org/nord-tool-frontend/pull/515), [nord-tool-backend#291](https://github.com/nord-center-org/nord-tool-backend/pull/291), [nord-tool-frontend#518](https://github.com/nord-center-org/nord-tool-frontend/pull/518), [nord-center-infra-agent#528](https://github.com/nord-center-org/nord-center-infra-agent/pull/528), [nord-center-infra-agent#531](https://github.com/nord-center-org/nord-center-infra-agent/pull/531) | 2026-12-31 |
| E014 | Criar o painel “Meu computador” no site e no app, com presença, versão e aviso de versão… | backend, frontend | concluida | zzNICK | `feature-spec-40-e014-meu-computador` | [nord-tool-backend#281](https://github.com/nord-center-org/nord-tool-backend/pull/281), [nord-tool-frontend#506](https://github.com/nord-center-org/nord-tool-frontend/pull/506), [nord-center-infra-agent#522](https://github.com/nord-center-org/nord-center-infra-agent/pull/522) | 2026-12-31 |
| E015 | Fazer o inventário dos programas instalados no PC do Nicolas, cada um classificado como… | frontend | em-andamento | zzNICK | `docs-spec-40-e015-inventario` | — | 2026-12-31 |
| E016 | Paleta de comandos (Alt+Espaço) com apps, comandos do NordTool, calculadora e conversões | frontend | concluida | zzNICK | `feature-spec-40-e016-paleta` | [nord-tool-frontend#536](https://github.com/nord-center-org/nord-tool-frontend/pull/536), [nord-tool-frontend#538](https://github.com/nord-center-org/nord-tool-frontend/pull/538), [nord-center-infra-agent#544](https://github.com/nord-center-org/nord-center-infra-agent/pull/544), [nord-center-infra-agent#546](https://github.com/nord-center-org/nord-center-infra-agent/pull/546) | 2026-12-31 |
| E017 | Busca instantânea de arquivos por nome dentro da paleta | frontend | concluida | zzNICK | `feature-spec-40-e017-busca-arquivos` | [nord-tool-frontend#552](https://github.com/nord-center-org/nord-tool-frontend/pull/552), [nord-center-infra-agent#558](https://github.com/nord-center-org/nord-center-infra-agent/pull/558) | 2026-12-31 |
| E018 | Ranking por uso, favoritos e temas | frontend | concluida | zzNICK | `feature-spec-40-e018-ranking-favoritos` | [nord-tool-frontend#559](https://github.com/nord-center-org/nord-tool-frontend/pull/559), [nord-center-infra-agent#569](https://github.com/nord-center-org/nord-center-infra-agent/pull/569) | 2026-12-31 |
| E019 | Explorador de arquivos com abas, painel duplo e pré-visualização | frontend | concluida | zzNICK | `feature-spec-40-e019-explorador` | [nord-tool-frontend#562](https://github.com/nord-center-org/nord-tool-frontend/pull/562), [nord-tool-frontend#565](https://github.com/nord-center-org/nord-tool-frontend/pull/565), [nord-tool-frontend#566](https://github.com/nord-center-org/nord-tool-frontend/pull/566) | 2026-12-31 |
| E020 | Abrir e extrair ZIP, 7z, RAR e TAR pelo menu de contexto do Windows 11 | frontend | concluida | zzNICK | `feature-spec-40-e020-compactados` | [nord-tool-frontend#568](https://github.com/nord-center-org/nord-tool-frontend/pull/568), [nord-tool-frontend#570](https://github.com/nord-center-org/nord-tool-frontend/pull/570) | 2026-12-31 |
| E021 | Compactar em 7z e ZIP com senha AES-256, volumes e teste de integridade | frontend | em-andamento | zzNICK | `feature-spec-40-e021-compactar` | — | 2026-12-31 |
| E022 | Renomear em lote com prévia e desfazer | frontend | planejada | — | — | — | — |
| E023 | Achar duplicados por hash e mandar para a lixeira com seleção segura | frontend | planejada | — | — | — | — |
| E024 | Analisador de disco visual com mapa e maiores arquivos | frontend | concluida | zzNICK | `feature-spec-40-e024-analisador-disco` | [nord-tool-frontend#595](https://github.com/nord-center-org/nord-tool-frontend/pull/595), [nord-tool-frontend#597](https://github.com/nord-center-org/nord-tool-frontend/pull/597) | 2027-01-01 |
| E025 | Cliente FTP e SFTP com fila, retomada e favoritos | frontend | planejada | — | — | — | — |
| E026 | Sincronizar pastas com a nuvem do NordTool, com prévia do que copia e apaga | backend, frontend | planejada | — | — | — | — |
| E027 | Link de compartilhamento de arquivo ou pasta com prazo | backend, frontend | planejada | — | — | — | — |
| E028 | Pular para uma pasta recente nas janelas Abrir e Salvar (opcional) | frontend | planejada | — | — | — | — |
| E029 | Limpeza de cache e temporários com prévia item a item e registro | frontend | em-andamento | zzNICK | `feature-spec-40-e029-limpeza` | — | 2027-01-02 |
| E030 | Desinstalador com busca de resíduos revisável e em lote | frontend | em-andamento | zzNICK | `feature-spec-40-e030-desinstalador` | — | 2027-01-02 |
| E031 | Inicialização: atrasar em vez de só desativar, com descrição simples e desfazer | frontend | em-andamento | zzNICK | `feature-spec-40-e031-inicializacao` | — | 2027-01-02 |
| E032 | Atualizador de programas sobre o WinGet, com prévia | frontend | planejada | — | — | — | — |
| E033 | Ajustes e remoção de excessos do Windows com modo Seguro, ponto de restauração e desfazer | frontend | em-andamento | zzNICK | `feature-spec-40-e033-ajustes` | — | 2027-01-02 |
| E034 | Saúde do PC em uma tela: disco, inicialização, atualizações e Defender | frontend | em-andamento | zzNICK | `feature-spec-40-e034-saude-pc` | — | 2027-01-01 |
| E035 | Gerenciador de processos em linguagem simples, com prévia ao encerrar | frontend | em-andamento | zzNICK | `feature-spec-40-e035-processos` | — | 2027-01-01 |
| E036 | Clipboard com histórico pesquisável, fixar e etiquetar, cifrado, com prazo e sem guardar… | frontend | em-andamento | zzNICK | `feature-spec-40-e036-clipboard` | — | 2027-01-01 |
| E037 | Colar limpo ou formatado e atalhos de texto | frontend | em-andamento | zzNICK | `feature-spec-40-e037-colar-limpo` | — | 2027-01-01 |
| E038 | OCR de tela para o clipboard ou uma nota, sem internet | frontend | planejada | — | — | — | — |
| E039 | Captura de região ou janela com anotação | frontend | concluida | zzNICK | `feature-spec-40-e039-captura-anotada` | [nord-tool-frontend#645](https://github.com/nord-center-org/nord-tool-frontend/pull/645) | 2027-01-01 |
| E040 | Captura com rolagem, histórico e envio direto para a obra ou tarefa no NordTool | frontend | em-andamento | zzNICK | `feature-spec-40-e040-historico-captura` | — | 2027-01-01 |
| E041 | Gravação curta da tela em MP4 ou GIF | frontend | concluida | zzNICK | `feature-spec-40-e041-gravacao-tela` | [nord-tool-frontend#646](https://github.com/nord-center-org/nord-tool-frontend/pull/646) | 2027-01-01 |
| E042 | Fixar janela no topo com atalho | frontend | concluida | zzNICK | `feature-spec-40-e042-fixar-topo` | [nord-tool-frontend#616](https://github.com/nord-center-org/nord-tool-frontend/pull/616) | 2027-01-01 |
| E043 | Zonas de janela e áreas de trabalho que abrem um conjunto de apps | frontend | em-andamento | zzNICK | `feature-spec-40-e043-zonas` | — | 2027-01-02 |
| E044 | Barra de tarefas transparente por estado, opcional, que se desliga sozinha se o Windows… | frontend | planejada | — | — | — | — |
| E045 | Dock própria e grupos de ícones na área de trabalho | frontend | planejada | — | — | — | — |
| E046 | Papel de parede animado que pausa em jogo e na bateria, em vários monitores | frontend | planejada | — | — | — | — |
| E047 | Widgets na área de trabalho: relógio, clima e monitores | frontend | em-andamento | zzNICK | `feature-spec-40-e047-widgets` | — | 2027-01-01 |
| E048 | Perfis Modo Engenharia, Dev e Edição ligados às permissões do NordTool: abrem o conjunto… | frontend | em-andamento | zzNICK | `feature-spec-40-e048-perfis` | — | 2027-01-01 |
| E049 | Gerenciador de projetos e modelos das suítes pesadas, com prévia rápida de DWG, PDF e… | frontend | em-andamento | zzNICK | `feature-spec-40-e049-projetos` | — | 2027-01-01 |
| E050 | Launcher de contexto: buscar um programa ou projeto e abrir já no perfil certo | frontend | em-andamento | zzNICK | `feature-spec-40-e050-launcher` | — | 2027-01-01 |
| E051 | Painel de hardware com CPU, memória, placa e GPU | frontend | concluida | zzNICK | `feature-spec-40-e051-painel-hardware` | [nord-tool-frontend#609](https://github.com/nord-center-org/nord-tool-frontend/pull/609) | 2027-01-01 |
| E052 | Sensores em tempo real: temperaturas, ventoinhas e voltagens, com ícone na bandeja | frontend | planejada | — | — | — | — |
| E053 | Saúde SMART dos discos com alerta para fazer backup | frontend | concluida | zzNICK | `feature-spec-40-e053-smart` | [nord-tool-frontend#626](https://github.com/nord-center-org/nord-tool-frontend/pull/626) | 2027-01-01 |
| E054 | Teste de velocidade do disco com perfis | frontend | em-andamento | zzNICK | `feature-spec-40-e054-velocidade-disco` | — | 2027-01-01 |
| E055 | Inventário completo exportável em HTML e CSV | frontend | concluida | zzNICK | `feature-spec-40-e055-inventario` | [nord-tool-frontend#610](https://github.com/nord-center-org/nord-tool-frontend/pull/610) | 2027-01-01 |
| E056 | Sobreposição de desempenho e alertas de temperatura | frontend | planejada | — | — | — | — |
| E057 | Energia: planos, limite de bateria, “não dormir” e brilho por monitor | frontend | em-andamento | zzNICK | `feature-spec-40-e057-energia` | — | 2027-01-02 |
| E058 | Backup versionado e cifrado para HD externo ou NAS, com restauração testada | frontend | planejada | — | — | — | — |
| E059 | Sincronização contínua entre os PCs do Nicolas, sem nuvem central | frontend | planejada | — | — | — | — |
| E060 | Transferência local entre PC e celular, sem conta e sem cabo | frontend | planejada | — | — | — | — |
| E061 | Auto-clique com atalho para ligar e desligar | frontend | em-andamento | zzNICK | `feature-spec-40-e061-autoclique` | — | 2027-01-02 |
| E062 | Gravador de macros de mouse e teclado, com edição e repetição | frontend | em-andamento | zzNICK | `feature-spec-40-e062-macros` | — | 2027-01-02 |
| E063 | Atalhos globais e ações visuais sem código, com agendamento | frontend | em-andamento | zzNICK | `feature-spec-40-e063-atalhos-acoes` | — | 2027-01-02 |
| E064 | Remapear o teclado com backup e desfazer | frontend | em-andamento | zzNICK | `feature-spec-40-e064-teclado` | — | 2027-01-02 |
| E065 | Botões do mouse por programa, com camadas e macros | frontend | em-andamento | zzNICK | `feature-spec-40-e065-botoes-mouse` | — | 2027-01-02 |
| E066 | Painel de periféricos de mouse, teclado e headset | frontend | em-andamento | zzNICK | `feature-spec-40-e066-perifericos` | — | 2027-01-01 |
| E067 | Caixa de PDF sobre o editor atual: juntar, dividir, comprimir, converter, proteger e lote | frontend | em-andamento | zzNICK | `feature-spec-40-e067-caixa-pdf` | — | 2027-01-01 |
| E068 | OCR de PDF sem internet e assinatura simples | frontend | planejada | — | — | — | — |
| E069 | Visualizador de DOCX, XLSX e PPTX dentro do NordTool | frontend | concluida | zzNICK | `feature-spec-40-e069-visualizador-office` | [nord-tool-frontend#629](https://github.com/nord-center-org/nord-tool-frontend/pull/629) | 2027-01-01 |
| E070 | Exportar relatórios e planilhas em XLSX e PDF com acabamento | frontend | concluida | zzNICK | `feature-spec-40-e070-exportar-acabamento` | [nord-tool-frontend#654](https://github.com/nord-center-org/nord-tool-frontend/pull/654), [nord-tool-frontend#655](https://github.com/nord-center-org/nord-tool-frontend/pull/655) | 2027-01-01 |
| E071 | Editor de imagem com camadas, para anotar foto de obra e fazer capas | frontend | concluida | zzNICK | `feature-spec-40-e071-capas-imagem` | [nord-tool-frontend#649](https://github.com/nord-center-org/nord-tool-frontend/pull/649) | 2027-01-01 |
| E072 | Player de qualquer formato de mídia, com legendas e velocidade | frontend | em-andamento | zzNICK | `feature-spec-40-e072-player-midia` | — | 2027-01-01 |
| E073 | Conversor de mídia com predefinições e fila | frontend | planejada | — | — | — | — |
| E074 | Player de estudo: repetir trecho, velocidade fina, marcadores e captura de quadro | frontend | concluida | zzNICK | `feature-spec-40-e074-player-estudo` | [nord-tool-frontend#643](https://github.com/nord-center-org/nord-tool-frontend/pull/643) | 2027-01-01 |
| E075 | Gravador de tela, webcam e microfone, com cenas básicas e replay | frontend | planejada | — | — | — | — |
| E076 | Integração com o OBS instalado para o uso avançado | frontend | planejada | — | — | — | — |
| E077 | Visualizador DXF com camadas, zoom e medição de distância e área | frontend | concluida | zzNICK | `feature-spec-40-e077-visualizador-dxf` | [nord-tool-frontend#631](https://github.com/nord-center-org/nord-tool-frontend/pull/631) | 2027-01-01 |
| E078 | Leitura de DWG no mesmo visualizador | frontend | planejada | — | — | — | — |
| E079 | Anotar a planta com medidas, comentários e fotos, e exportar em PDF ligado à obra | frontend | concluida | zzNICK | `feature-spec-40-e079-anotar-planta` | [nord-tool-frontend#647](https://github.com/nord-center-org/nord-tool-frontend/pull/647), [nord-tool-frontend#648](https://github.com/nord-center-org/nord-tool-frontend/pull/648) | 2027-01-01 |
| E080 | Visualizador IFC com as propriedades dos elementos | frontend | concluida | zzNICK | `feature-spec-40-e080-visualizador-ifc` | [nord-tool-frontend#637](https://github.com/nord-center-org/nord-tool-frontend/pull/637) | 2027-01-01 |
| E081 | Comparar revisões de planta, sobrepondo versões e destacando a diferença | frontend | concluida | zzNICK | `feature-spec-40-e081-comparar-revisoes` | [nord-tool-frontend#633](https://github.com/nord-center-org/nord-tool-frontend/pull/633) | 2027-01-01 |
| E082 | Croqui 2D leve sobre a planta, para medição | frontend | concluida | zzNICK | `feature-spec-40-e082-croqui` | [nord-tool-frontend#635](https://github.com/nord-center-org/nord-tool-frontend/pull/635) | 2027-01-01 |
| E083 | Abrir no AutoCAD, ZWCad ou SketchUp instalado e sincronizar as revisões | frontend | planejada | — | — | — | — |
| E084 | Espelhar e controlar o Android no PC, com áudio e gravação | frontend | planejada | — | — | — | — |
| E085 | Gerenciar APKs e arquivos do celular: instalar, listar e transferir | frontend | planejada | — | — | — | — |
| E086 | Usar tablet ou celular como segundo monitor pela rede | frontend | planejada | — | — | — | — |
| E087 | Controle remoto de outro PC com consentimento e registro | frontend | planejada | — | — | — | — |
| E088 | Acesso aos PCs do Nicolas sem ninguém do outro lado, só com aparelhos pareados, dois… | frontend | planejada | — | — | — | — |
| E089 | Transferência de arquivos e chat dentro da sessão remota | frontend | planejada | — | — | — | — |
| E090 | Clientes OpenVPN e WireGuard com perfis importados e painel do Tailscale | frontend | planejada | — | — | — | — |
| E091 | Analisador de Wi-Fi: redes, sinal, canal, interferência e recomendação | frontend | concluida | zzNICK | `feature-spec-40-e091-wifi` | [nord-tool-frontend#613](https://github.com/nord-center-org/nord-tool-frontend/pull/613) | 2027-01-01 |
| E092 | Teste de rede com ping, velocidade, histórico e diagnóstico guiado | frontend | concluida | zzNICK | `feature-spec-40-e092-teste-rede` | [nord-tool-frontend#620](https://github.com/nord-center-org/nord-tool-frontend/pull/620), [nord-tool-frontend#623](https://github.com/nord-center-org/nord-tool-frontend/pull/623) | 2027-01-01 |
| E093 | Telefonia SIP embutida | frontend | planejada | — | — | — | — |
| E094 | Cliente SQL para MySQL e PostgreSQL, com navegação e editor com autocompletar | frontend | planejada | — | — | — | — |
| E095 | Importar e exportar CSV, diagrama de tabelas e usuários com prévia do SQL | frontend | em-andamento | zzNICK | `feature-spec-40-e095-csv-sql` | — | 2027-01-01 |
| E096 | Painel dos servidores MySQL e PostgreSQL locais: instalar, iniciar e parar | frontend | planejada | — | — | — | — |
| E097 | Git visual: status, commit, branch, histórico e diferenças | frontend | planejada | — | — | — | — |
| E098 | Terminal com perfis PowerShell e WSL e servidores SSH salvos | frontend | planejada | — | — | — | — |
| E099 | Editor de código leve e abrir o projeto no VS Code | frontend | em-andamento | zzNICK | `feature-spec-40-e099-editor-codigo` | — | 2027-01-01 |
| E100 | Painel de máquinas virtuais do VirtualBox, Hyper-V e WSL | frontend | planejada | — | — | — | — |
| E101 | Laboratório em um clique: máquina virtual descartável para testar arquivo ou programa | frontend | planejada | — | — | — | — |
| E102 | Catálogo local de ISOs com verificação de hash | frontend | concluida | zzNICK | `feature-spec-40-e102-catalogo-iso` | [nord-tool-frontend#644](https://github.com/nord-center-org/nord-tool-frontend/pull/644) | 2027-01-01 |
| E103 | Pendrive bootável a partir de ISO, com travas de segurança | frontend | planejada | — | — | — | — |
| E104 | Várias ISOs no mesmo pendrive | frontend | planejada | — | — | — | — |
| E105 | Mídia de recuperação do NordTool, com backup de drivers e arquivos e restauração guiada | frontend | planejada | — | — | — | — |
| E106 | Painel de monitor seguro: resolução, escala, frequência e perfis por monitor | frontend | em-andamento | zzNICK | `feature-spec-40-e106-monitores` | — | 2027-01-01 |
| E107 | Resolução personalizada, com backup e restauração | frontend | planejada | — | — | — | — |
| E108 | Voz e vídeo no chat da equipe do NordTool | backend, frontend | planejada | — | — | — | — |
| E109 | Compartilhar a tela em reunião da equipe a partir do exe | backend, frontend | planejada | — | — | — | — |
| E110 | IA local opcional para resumir notas e PDFs e responder sobre arquivos, sem custo por uso | frontend | planejada | — | — | — | — |
| E111 | Painéis de integração: Defender, cofre de senhas e contas conectadas | frontend | concluida | zzNICK | `feature-spec-40-e111-integracoes` | [nord-tool-frontend#666](https://github.com/nord-center-org/nord-tool-frontend/pull/666), [nord-tool-frontend#668](https://github.com/nord-center-org/nord-tool-frontend/pull/668) | 2027-01-01 |
| E112 | Lugia Nexus, Ftoo, Strap, AsterPro, Veyon e Adobe: etapas próprias, depois da confirmação… | frontend | planejada | — | — | — | — |
| E113 | Modo “só NordTool”: revisão do que já foi substituído, do que continua externo e por quê… | frontend | em-andamento | zzNICK | `docs-spec-40-e113-so-nordtool` | — | 2027-01-01 |
| E114 | Auto click no app Android: gestos, script, variação aleatória, Parar sempre visível e… | frontend (Apk) | em-andamento | zzNICK | `feature-spec-40-e114-autoclick` | — | 2027-01-01 |
| E115 | Uso offline no Web e no Apk: abrir sem internet, fila de mudanças, conflito com escolha e… | frontend | em-andamento | zzNICK | `feature-spec-40-e115-offline` | — | 2027-01-01 |
