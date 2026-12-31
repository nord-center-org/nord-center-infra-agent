# E019 — Contenção temporária de segurança

Em 31/12, revisão cruzada #566 (comentário 8266807833) apontou seleção antiga acionável durante troca de pasta, cópia com verificação não atômica e desfazer por caminho sem a autorização de lixeira/identidade. O #566 foi mesclado no head original 6e17540, sem esses ajustes. A E019 foi registrada como concluída no #579; isto **não representa aceite da escrita** enquanto a correção está pendente. Contenção reversível isolada: não altera arquivos do usuário, não executa lixeira, não altera configuração do banco ou serviços.

- Manter leitura, abas, prévia e abertura permitida via lista positiva; vincular resposta da pasta à aba/caminho/versão para impedir conteúdo antigo acionável durante carregamento.
- Pausar copiar/mover/renomear/lixeira e desfazer de arquivos na UI e no comando nativo; retirar temporariamente capability de ações; manter outros comandos de desfazer do Exe.
- A correção definitiva (Helena) deve implementar reserva atômica de destino, limpeza somente dos itens próprios, identidade do alvo, autorização específica de lixeira, serialização/seleção e regressão do painel sob resposta atrasada. Reativar escrita somente após revisão e CI/Windows verdes; E020 não deve ser promovida antes disso.
- Ação preventiva: não há evidência de perda de dados. Usuário orientado a não usar ações afetadas na versão anterior até atualização. Nenhum teste realiza ação sobre arquivos reais.

Rollback do hotfix somente depois da correção completa comprovada. Provas em andamento.

## Contenção candidata

8 arquivos, 73 inserções e 16 remoções. A página vincula a resposta de pasta à chave da aba/caminho/versão; as ações de escrita e atalhos não chamam a ponte, registro não oferece desfazer mover/cópia, e o Exe recusa a escrita/undo antes de acessar qualquer caminho; capability de ações removida. Outras funções de desfazer (atalho/início) ficam disponíveis. 11/11 testes focais.

Chromium + página real + ponte Tauri simulada: Docs→Fotos com atraso 5 s, item antigo some durante a troca, Delete/F2/F5/F6 não invocam escrita, histórico não mostra desfazer arquivo, atalho continua disponível, item novo abre após resposta. Zero pageerror e zero comandos de mutação; não tocou arquivos reais. CI/revisão e instalador Windows pendentes, sem declarar contenção já publicada.

FE #569, head c449536aa5297d9d927139071ba2b3decbd528d6. Local na base 8ff12150: suite TZ=UTC 1836/1836, TypeScript e ESLint focais verdes, revisão Codex sem apontamentos. CI Pipeline e Exe Windows em andamento. #568 e infra #580 foram colocados em draft para impedir promoção antes da correção de segurança. Nenhuma declaração de instalador novo antes de CI/CD e verificação. O ensaio em Chromium usa mock e página isolada, não avaliação visual final nem operação nativa real.

## 31/12, 20h03 BRT — ampliação de contenção

O head original do #569 ficou com todos os gates verdes, mas o FE #568 E020 parte 1 foi mesclado nesse intervalo (8459a728), embora estivesse em draft por segurança. Sincronização obrigatória no #569: preservar os arquivos e contratos E020, pausar também listagem/extração de compactados no front e no native, retirar ambas as capabilities de escrita/compactados; o guard de agir() continua impedindo extração antes de acessar paths, e a listagem não chama o tar (saída ilimitada). Desfazer de arquivo continua bloqueado, leitura/prévia normal mantida. Novo head exigirá CI/revisão completos. Não declarar contenção publicada antes dos gates/CD/instalador.

## 31/12, 20h08 BRT — validação do candidato atualizado

FE #569 head `98f204f5526b0e7dd567cf7fc72984e6fda2b561`, sobre `8459a728`. 9 arquivos alterados. 12/12 testes focais, 1837/1837 suite TZ=UTC, TypeScript e ESLint focal verdes; Codex deste head concluiu sem apontamentos. Chromium com Tauri simulado validou abertura do novo arquivo, seleção antiga descartada, quatro atalhos de escrita bloqueados, ZIP sem listagem tar/extração e desfazer de arquivos desativado, desfazer atalho preservado, zero pageerror. Evidência #569 comentário 8267663185. Nenhum arquivo real tocado. Pipeline 53052920018 e Exe Windows 53052919993 pendentes. #570/#582 parte 2 colocados em draft (comentários 8267655773/8267657093) pois seleção por homônimo e alterações parciais do registro precisam validação e E020 ainda não está segura. Não mesclar enquanto bloqueados. Aguardar CD/instalador antes de comunicar atualização.

## 31/12, 20h22 BRT — E020 parte 2 integrada durante CI

#569 head 98f204f passou os quatro workflows e revisão; #570 foi mesclado no head 8513e66 sem os ajustes de revisão (868d744), e #582 também (5854d1a). Novo conflito obrigou integrar E020 parte 2 sem reativar ações. FE #569 head `22408eed1e92bf5fd0c01a3742822826cf8b689f` sobre `868d744`: além dos bloqueios anteriores, desativa Menu do Windows e seu undo, chamada nativa ao registro, tratamento de argumento, evento de abertura e query automática. Capability de compactados continua removida, UI em somente leitura. 1838/1838 testes UTC, TSC, lint focais, Chromium Tauri simulado (query/evento ignorado, sem invoke menu/pendente/tar/I/O, seleção antiga ausente, novo arquivo abre, histórico bloqueia undo arquivo/menu, atalho mantém, zero pageerror). Evidência #569 comentário 8267907252. Nada em arquivos/registro reais. Pipeline 53054713654 e Exe Windows 53054713662 aguardam. Nicolas orientado a pausar merges E019/E020 até publicação da contenção; versão instalada ainda não protegida.

## 31/12, 20h43 BRT — contenção publicada no Exe

#569 head 22408ee (4 workflows e Codex verdes) mesclado `eeddd4610445fe930165289fcc6128539cf0f471`; Pipeline push 53055981454 verde. #571 E021 mesclado sem correções no mesmo head db50c04 (`9f69096d13f09a81e5810bddf4714c04401d3743`), cancelou Exe pós-merge anterior. Conferidos nesse novo Develop: flag de escrita false, capability de compactados/escrita ausente, toolbar inteira bloqueada, compactar passa por agir, menu/registro/undo/auto seleção permanecem protegidos. Testar ainda requer guard nativo, além de limites e concorrência, registrado comentário #571 8268141810. Exe Windows push 53056023705 **success**, testou, gerou instalador, publicou artefato nordtool-windows 18368295337 e pré-release exe-develop com sucesso. Pipeline desse mesmo head ainda em curso ao registrar. Nicolas foi avisado para atualizar o Exe, versão antiga instalada não protegida. #573 correção parcial da Helena mantém contenção e adiciona gate nativo de testar, mas marca agregada não é identidade e cleanup ainda por caminho, revisão 8268256971; não reativar até correção e regressões. A contenção não constitui aceite definitivo E019/E020/E021.
