# Interface, ciclo de vida, permissões e offline

## UX que se valida no aparelho

| Situação | Ação e teste obrigatório quando aplicável |
|---|---|
| Toque | Ações nativas principais com alvo de pelo menos 48dp segundo as recomendações Android; no conteúdo web, use unidades CSS responsivas e teste no aparelho (não iguale dp a CSS px). Nomeie controles; não dependa de hover, cor ou gesto exclusivo. Mantenha ação alternativa para drag. |
| IME e insets | Diferencie barras do sistema, recorte e teclado; trate insets na camada apropriada (nativa ou web, sem padding em dobro). Abra o último campo, mude teclado/tipo, passe para próximo, cole valor e confirme que erro e botão não ficaram escondidos. Não aumente o zoom para mascarar altura do teclado. |
| Layout | Selecione por largura de janela, inclua split screen e retrato/paisagem. Use layout único em celular e painel em dois espaços quando a largura permite, preservando sequência e foco. Não fixe orientação como correção de layout; confira as mudanças para telas grandes do target adotado. |
| Voltar e deep links | Feche primeiro diálogo/menu, depois o estado navegável; valide topo e gesto do SO. Com formulário sujo use a proteção definida no fluxo, sem prender a pessoa. Teste link externo e salto para rota interna autenticada com sessão válida e expirada. |
| Ciclo de vida | Enquanto digita ou anexa imagem, mande o app ao fundo, volte, rotacione e reproduza retomada após processo morto. Estado precisa sobreviver conforme contrato; não presuma que tudo é preservado em memória ou pelo WebView. |
| Acessibilidade | Verifique TalkBack, ordem de foco, semântica, tamanho do texto, contraste, movimento reduzido e teclado externo em tablet. O anúncio de erro deve dizer o que corrigir. Skeleton não é substituto de status útil. |

Para WebView, só use solução com medições de viewport e insets que funcione no WebView mínimo suportado. Barra de sistema, teclado do SO e viewport visual da página são camadas diferentes. No Android nativo, use APIs de insets e navegação modernas conforme a stack adotada. [Diretrizes adaptativas](https://developer.android.com/develop/adaptive-apps/quality-guidelines/adaptive-app-quality), [orientação e redimensionamento](https://developer.android.com/develop/adaptive-apps/guides/app-orientation-aspect-ratio-resizability), [edge-to-edge em Views](https://developer.android.com/develop/ui/views/layout/edge-to-edge), [predictive back](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture).

## Foto, PDF e compartilhamento

- Prefira [Photo Picker](https://developer.android.com/training/data-storage/shared/photo-picker) para mídia já existente e [Storage Access Framework](https://developer.android.com/training/data-storage/shared/documents-files) para documento escolhido/exportado; não peça acesso amplo à galeria/arquivos só por uma foto. Se usa captura, escolha integração de câmera conforme o fluxo, com justificativa e alternativa quando negada. Permissões variam por versão e integração; não invente requisitos, verifique API mínima/atual.
- Trate URI concedida pelo SO, não converta a texto de caminho às cegas. Diferencie permissão temporária de persistente quando suportada e realmente necessária. Após permissão negada, não recoloque o prompt em loop; explique alternativa e ajuste em configurações apenas quando aplicável.
- Para upload, valide tipo/tamanho no ponto adequado e no servidor, considere compressão sem perder legibilidade, limite memória, cuidado com orientação EXIF e proteção de metadados desnecessários. Mostre seleção/cancelamento, envio, sucesso e recuperação de erro; arquivos com nome longo, extensão incoerente e fontes como armazenamento remoto merecem teste.
- No download veja MIME/nome e abra/compartilhe pelos contratos do SO com acesso mínimo. Não exponha caminhos internos, pastas de todo o dispositivo ou URLs privadas em logs.

## Offline e sincronização

Defina o que é **somente consulta**, **rascunho local**, **reenvio pendente** ou **não utilizável offline**. Mostre origem/idade dos dados quando importa. Se há escrita offline, mantenha identificador idempotente para deduplicação no servidor e ordem/confecção de conflitos explicitamente; retries com backoff e possibilidade de cancelamento. Preserve cópia local de anexo autorizado enquanto pendente e dê opção de remover. Sem idempotência e estratégia de conflito, mantenha rascunho sem prometer sincronização automática. Nunca marque como enviado sem confirmação real.

Teste desligar internet antes de abrir, durante envio, trocar rede, perder sessão/ter permissão revogada, fechar e abrir, repetir toques, voltar online e resolver atualização concorrente. Isole rascunhos por perfil e organização; defina o que limpar ou proteger ao sair. Veja [Android offline-first](https://developer.android.com/topic/architecture/data-layer/offline-first).
