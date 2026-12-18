# Músicos: entrada do Estúdio

Proposta de interface para reaproveitar o Estúdio existente. Pode ser revisada sem o mapa geral dos nichos e não altera o aplicativo. A [SPEC-36](../SPEC-36-musicos-bandas/README.md) trata de banda, palco e VS, fora do MVP e bloqueada pela SPEC-25. Este documento não é o plano de implementação da SPEC-36.

## Primeira dobra

**Estúdio**  
Encontre suas cifras, crie uma música ou abra a mesa de gravação.

| Ação proposta | Destino atual | O que a pessoa encontra |
|---|---|---|
| **Abrir repertório** (principal) | `/gestao/repertorio` | Aba **Músicas**, com o repertório e as cifras recebidas. |
| **Criar música** | `/gestao/repertorio?aba=criar` | Aba **Criar**; ao enviar uma composição para o repertório, o fluxo existente retorna a **Músicas**. |
| **Abrir gravação** | `/gestao/repertorio?aba=gravacao` | Aba **Gravação**, sem começar a gravar nem abrir a câmera automaticamente por iniciativa da entrada. |

No desktop, ação principal com dois atalhos ao lado. No celular, as mesmas ações em uma coluna, com rótulos visíveis e sem depender de passar o mouse. Usar um card por destino, não três novos módulos. Marketing continua no próprio fluxo, mesmo que hoje apareça no mesmo grupo do menu. A abertura da entrada não carrega mídia para montar prévias.

## Estados e compatibilidade

- **Módulo indisponível:** o card não oferece abertura; link direto mantém o controle de acesso do aplicativo. Não substituir a verificação de permissão por esconder botões nem acrescentar cobrança ou regra de acesso.
- **Galeria:** manter distintas as gravações deste aparelho e os vídeos disponíveis na nuvem. Não anunciar que projetos de edição, faixas ou todos os vídeos aparecem em outro dispositivo. Em falha da nuvem, preservar a Galeria local e usar o retorno existente; em falha de download, não confundir falha da cópia com perda do original. Esta proposta não altera upload, retenção ou sincronização.
- **Link salvo:** `?aba=estudio` e `?aba=drumcam` continuam levando a **Gravação**; `?aba=recebidas` continua caindo em **Músicas**, onde estão as cifras recebidas. Novos atalhos usam o caminho canônico. Não trocar os favoritos nem alterar o histórico das abas para forçar a volta à Central.
- **Voltar no Android:** se houver uma prévia ou painel em cima da Galeria, o comportamento esperado é fechar essa camada primeiro. É critério a testar, não resultado confirmado.
- **Fora deste corte:** conta de banda, palco/VS, limites e venda de espaço, novos compartilhamentos e migração de dados. Nenhuma decisão do Nicolas é necessária para revisar este mapa de interface.

## Aceite ao implementar

1. Em desktop e celular, abrir cada ação com uma conta de teste autorizada; abrir e recarregar os três links legados. Confirmar título, aba e ação à vista nas duas larguras.
2. Usar teclado no desktop e toque no celular; cada ação é alcançável, o foco fica visível e o rótulo identifica o destino. O link de Gravação não inicia câmera, microfone ou envio.
3. Com vídeos fictícios, distinguir aparelho sem gravações, gravação só local e nuvem indisponível. Com a nuvem habilitada no ambiente de teste, verificar um vídeo disponível na mesma conta em dois dispositivos e invisível para outra conta. Nenhuma gravação real deve ser enviada ou removida para esse teste.
4. Abrir uma prévia e conferir o Voltar no Android; tentar abrir o Estúdio por link direto com perfil sem acesso e conferir que não aparecem conteúdo nem dados.

**Verificado no código de `develop` do frontend (`fb2c3f0`):** rota em `App.tsx`; rótulo atual no catálogo `navegacao.ts`; resolução de abas em `Repertorio.tsx`; separação de mídias em `GaleriaDrumcam.tsx` e `GravacoesNaNuvem.tsx`. Sem execução em navegador, APK, Railway ou dados reais.
