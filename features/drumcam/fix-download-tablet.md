# Correção: cópia da Galeria do Estúdio no Android

- **Data:** 2026-12-05
- **Branch:** `fix-drumcam-download-tablet`
- **Escopo:** copiar gravação existente da Galeria para Downloads, sem regravar, converter, renomear ou remover o original.

## Diagnóstico e decisão

O Estúdio grava no IndexedDB `nordtool-drumcam`, loja `galeria`, no perfil e domínio onde a gravação foi feita. Um vídeo que já toca na Galeria não depende do download para permanecer disponível. Chrome/Samsung Internet e a WebView do APK não compartilham esse banco. Uma gravação não finalizada pode estar só em memória; não se deve atualizar, desinstalar, limpar dados nem recarregar antes de localizar a gravação e tirar uma cópia verificável.

No app 14.0, o clique depende de uma interceptação de URL `blob:` e o app primeiro escreve no cache, depois copia para Downloads. Falha de interceptação, de escrita e falta de espaço são modos possíveis; sem acesso ao tablet, não se atribui o incidente a um deles. A tela não recebia a confirmação final do Android e a Galeria tratava falha de leitura como lista vazia.

## Comportamento da correção

- A Galeria lê diretamente o Blob e o envia em blocos de até 256 KiB, informa progresso e não altera o IndexedDB. Uma falha de leitura na Galeria tem aviso e tentativa de releitura.
- A nova ponte grava uma única cópia em Downloads. Em Android 10+, o arquivo fica pendente até receber todos os bytes e fechar normalmente, sem pedir acesso geral ao armazenamento. No Android 7 a 9, a ponte verifica a permissão de gravação antes de abrir o arquivo. Se o sistema pedir permissão, volte a tocar em **Baixar** depois de conceder; se não houver permissão, nenhuma cópia começa.
- Falha ou cancelamento limpam somente a cópia incompleta criada por essa tentativa. Na versão antiga do APK com a ponte em partes, cada tentativa usa um nome novo para não substituir cópias anteriores; a tela indica envio, não confirmação de gravação. Em navegador, indica solicitação e orienta verificar os downloads.
- Não muda o identificador do app, o domínio, o banco ou a estrutura das gravações existentes. O APK para instalação por cima deve ser gerado com a chave de assinatura original, sem publicá-la e sem exigir desinstalação. Antes de liberar, compare a assinatura com o APK anterior e atualize o código/nome da versão e o manifesto em conjunto com o binário.

## Validação

Testes cobrem envio byte a byte, falha no meio e no fim, preservação do Blob, ponte antiga e Blob vazio. A validação no tablet e a assinatura do APK são etapas distintas; testes de frontend não comprovam o estado ou a recuperação da gravação original.

Em navegador Chromium isolado, o botão real da Galeria exportou uma fixture de 830.000 bytes sem alterá-la no IndexedDB. Com a ponte JavaScript simulada, uma falha no segundo bloco foi seguida de nova tentativa e conferência de todos os bytes. Testes simulados adicionais cobrem ausência da permissão, nova tentativa e nomes distintos no APK anterior. O build do frontend e os 1.176 testes passaram; as fontes Java compilaram com as interfaces do SDK 35. Isso não equivale a testar o APK no aparelho.

Antes de publicar o APK, validar com gravação de teste em Android 9 sem permissão, negando e depois concedendo a gravação, e em uma atualização por cima do APK 14.0 em aparelho de teste. Confirmar conteúdo e reprodução da cópia e do original, sem sobrescrever um download anterior. A versão instalável continua pendente da assinatura original e do ensaio em Android; não promover apenas o código nativo.
