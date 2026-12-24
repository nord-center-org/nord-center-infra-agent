# App Android — frontend (nord-tool-frontend)

| | |
|---|---|
| Feature | [`app-android`](../README.md) |
| Atualizado na versão | [v16](../v16.md) |

## Rotas e telas

| Rota | Página | Quem vê | O que mostra |
|---|---|---|---|
| menu lateral (rodapé) | `src/react-app/components/Layout.tsx` | quem usa o navegador no Android ou no iPhone | "Baixar app Android" ou "Instalar no iPhone" |
| `/configuracoes` (seção App Android) | `src/react-app/components/appAndroid/AppAndroidConfig.tsx` | quem está dentro do app | versão instalada e publicada, "Verificar atualizações" e "Instalar a última versão" |
| app nativo | `android/app/src/main/java/br/com/nordtool/app/MainActivity.java` | quem instalou o APK | o NordTool publicado numa WebView |

## Componentes

- `android/`: projeto Gradle do app (WebView, ponte com a página, serviço em segundo plano, atualizador, câmera do Drumcam, controle Bluetooth e `ProvedorFotos.java` para a câmera dos campos de foto).
- `components/appAndroid/InstalarIphone.tsx` e `components/appAndroid/AvisoReinstalarApp.tsx`: guia do iPhone e faixa de reinstalação.
- `utils/appAndroid.ts`: regra do botão, do guia e das versões.
- `public/app/nordtool.apk` e `public/app/versao.json`: APK publicado e a versão que o app instalado confere.

## Services e chamadas de API

- `services/sessaoApp.ts`: sessão do aparelho, pelas rotas `/auth/aparelho*` do backend.

## Versão do app

- `android/app/build.gradle` (`versionCode`, `versionName`) e `public/app/versao.json` andam juntos.
- Desde o `versionCode` 21, o `versionName` são os dígitos do total de PRs mesclados nos quatro repositórios, com pontos (RN-29): 1100 → `1.1.0.0`.
- `utils/appAndroidVersao.test.ts` confere o `versao.json` contra o `build.gradle` e contra a versão de dentro do APK publicado, e exige quatro números separados por pontos.

## Cuidados

Toda mudança em `android/` ou na versão gera um APK novo assinado com a chave do app no mesmo PR ([policies/app-android.md](../../../policies/app-android.md)).
