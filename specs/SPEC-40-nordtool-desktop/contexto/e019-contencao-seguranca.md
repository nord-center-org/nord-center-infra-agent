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
