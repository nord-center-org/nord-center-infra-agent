# App Android sempre atualizado

O NordTool tem um app Android (feature [`app-android`](../features/app-android/README.md)), baixado pelo botão "Baixar app Android" no menu lateral. Pedido do Nick: **quem baixar o app tem que receber sempre todas as funções atuais.**

## Como isso é garantido

- O app é uma WebView do NordTool publicado. **Toda mudança do site** (frontend, backend, SQL) chega ao app sozinha, depois do deploy, sem novo APK. Quem já instalou também recebe tudo na hora.
- Desde a v3 o app instalado também se atualiza: ao abrir, confere `public/app/versao.json` e, havendo versão nova, baixa e pede a confirmação da instalação.
- O APK só precisa ser gerado de novo quando muda **o próprio app**: qualquer arquivo em `nord-tool-frontend/android/`, o endereço publicado do NordTool ou o ícone em `public/icones/`.

## Regras para toda entrega

1. **Mudou o app:** no mesmo PR do frontend,
   - aumente `versionCode` (+1) e `versionName` em `android/app/build.gradle`. Desde o `versionCode` 21, o `versionName` são os dígitos do total de PRs mesclados nos quatro repositórios do NordTool (frontend, backend, SQL e infra), contado quando o APK é gerado, com um ponto entre cada dígito (1100 PRs → `1.1.0.0`). O `versionCode` continua subindo um a um, porque o Android só atualiza por cima com um número maior;
   - atualize `public/app/versao.json` com o mesmo `versionCode` e `versionName` (o app instalado lê esse arquivo para se atualizar sozinho);
   - rode o workflow **APK assinado** do frontend na branch do PR (Actions → "APK assinado" → Run workflow). Ele gera o APK, confere o certificado e a versão, publica em `public/app/nordtool.apk` na própria branch e roda a Pipeline no commit novo;
   - o teste `appAndroidVersao.test.ts` falha se o `versao.json` não bater com o `build.gradle` ou com a versão de dentro do APK publicado.
2. **A chave de assinatura fica só nos segredos do repositório frontend**, usados pelo workflow "APK assinado". Ela nunca vai para um repositório nem para a pasta de trabalho de um agente. Nunca gere outra chave: o Android recusa instalar a atualização por cima, e todos teriam de reinstalar o app. Exceção: rotação de 2026-12-28, decisão do Nick ([app-android](../features/app-android/README.md), "Chave de assinatura").
3. **Nova função do site que o app não suporta:** adapte o app na mesma entrega e gere o APK novo. Exemplos: câmera, microfone, notificação, abrir arquivo, compartilhar.
4. **Domínio publicado mudou:** gere o APK com `-PenderecoNordTool=<novo endereço>` na mesma entrega.
5. Registre a mudança do app como versão nova ou correção da feature `app-android`.
