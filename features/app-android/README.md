# App Android

| | |
|---|---|
| Slug | `app-android` |
| Status | ativa |
| Versão atual | [v19](v19.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Menu lateral > Baixar app Android (no iPhone/iPad, Instalar no iPhone) |

## O que faz

App Android (APK) que abre o NordTool publicado numa WebView. O APK é baixado pelo botão no rodapé do menu lateral e instalado fora da loja. Desde a v2, a sessão não cai e o app fica ativo em segundo plano, mostrando os avisos do NordTool nas notificações do celular.

## Regras de negócio vigentes

- **RN-01** O botão "Baixar app Android" aparece no rodapé do menu lateral, menos dentro do próprio app (user agent com `NordToolAndroid`) e no iPhone/iPad. _(v1)_
- **RN-02** O APK é servido pelo próprio frontend em `/app/nordtool.apk`, sem hospedagem extra. _(v1)_
- **RN-03** O app abre o endereço publicado do NordTool. Links de outros sites abrem no navegador do celular. _(v1)_
- **RN-04** Os downloads feitos no app, inclusive os gerados no navegador (PDF, planilhas, imagens), vão para a pasta Downloads do celular. _(v1)_
- **RN-05** A chave de assinatura nunca vai para o repositório. Toda atualização do APK é assinada com a mesma chave, senão o Android não instala por cima. _(v1)_

- **RN-06** Quem baixa o app recebe sempre todas as funções atuais: as mudanças do site chegam sozinhas pela WebView, e toda mudança no próprio app gera um APK novo no mesmo PR, assinado com a mesma chave ([policies/app-android.md](../../policies/app-android.md)). _(v1)_
- **RN-07** No app, a sessão não cai. Ao entrar com a senha, o aparelho é registrado e passa a abrir sessões novas sozinho: ao reabrir, sem atividade, no fim da sessão e depois de um 401. _(v2)_
- **RN-08** O aparelho é desconectado (e pede a senha de novo) quando a pessoa sai da conta, troca a senha, o administrador encerra as sessões ou reseta a senha, a conta é desativada ou o app fica 60 dias sem uso. Cada pessoa tem no máximo 10 aparelhos. _(v2)_
- **RN-09** Com o app fechado, os avisos novos da caixa de notificações aparecem nas notificações do celular, conferidos por uma tarefa agendada do Android a cada 15 minutos (só com internet), sem notificação fixa; a tarefa segue depois de reiniciar o celular. _(v2, alterada na v18; até a v17 era um serviço com o aviso fixo "NordTool ativo" a cada 30 segundos)_
- **RN-10** O token do aparelho fica só no armazenamento privado do app; no servidor fica só o hash. A ponte com a página só responde com o NordTool aberto. _(v2)_
- **RN-11** Ao abrir o app, ele confere `/app/versao.json`. Havendo versão nova, baixa o APK sozinho e mostra a confirmação de instalação do Android; a pessoa só autoriza. A primeira vez pede a permissão "Instalar apps desconhecidos". _(v3)_
- **RN-12** `public/app/versao.json` acompanha sempre o `versionCode`/`versionName` do APK publicado; um teste do frontend falha se não acompanhar o `build.gradle` ou se o `public/app/nordtool.apk` não for essa versão (lida de dentro do APK). _(v3, reforçada na correção `fix-app-android-versao-apk`)_
- **RN-13** A sessão que não cai depende do acesso "Manter conectado no app" (feature [acessos](../acessos/README.md)). Sem ele, o app pede a senha como o navegador. _(acessos v2)_
- **RN-14** Dentro do app, Configurações → App Android mostra a versão instalada e a publicada e o botão "Verificar atualizações", que confere na hora e sempre responde: baixa a versão nova e pede a autorização, avisa que já está na mais nova ou que está sem conexão. App anterior ao 5.0 (sem a ponte nova) vê "Baixar atualização", que baixa o APK para instalar por cima. Fora do app a seção não aparece. _(v4)_
- **RN-15** O app (6.0+) tem o modo câmera do Drumcam: câmera, microfone e serviço de câmera em primeiro plano, achado no Wi-Fi e conectado ao relé do NordTool com a conta do app ([drumcam](../drumcam/README.md) RN-14 a RN-16). HTTP liberado só porque o painel da câmera é servido no IP local. _(v5)_
- **RN-16** A logo oficial do NordTool é o N branco com a seta do norte em âmbar, sobre o azul do app. Ela é o ícone do navegador (aba, tela inicial e PWA), do iPhone e, a partir do próximo APK, do app Android. No iPhone e no ícone maskable o fundo é cheio, sem transparência. _(v6, alterada na v19)_
- **RN-17** O app (8.0+) libera câmera e microfone para a página do próprio NordTool (só ela, e só esses dois recursos, depois da permissão do Android). No 8.0, mantém a tela ligada enquanto o aparelho é câmera ao vivo; desde o 9.0, vale a RN-18. _(v7, alterada na v8)_
- **RN-18** O app (9.0+) mantém a câmera ao vivo da página no ar com a tela apagada ou em segundo plano: serviço em primeiro plano de câmera e microfone com a notificação "Câmera ao vivo no ar", CPU e Wi-Fi seguros e a página tratada como visível só enquanto transmite ([drumcam](../drumcam/README.md) RN-30). _(v8)_
- **RN-19** No app 10.0, a câmera ao vivo não parava ao fechar o app (página guardada). Substituída pela RN-21 no app 11.0. _(v9, substituída na v10)_
- **RN-20** Configurações → App Android tem "Instalar a última versão": baixa o APK publicado e pede a confirmação do Android, mesmo que seja a versão já instalada (versão mais velha não); em app anterior ao 10.0, baixa o APK para instalar por cima. _(v9)_
- **RN-21** (app 11.0+) "Ser câmera" liga a câmera em segundo plano, num serviço do app: o celular continua livre para usar o NordTool, fechar o app não a para (fica só a notificação "Câmera ao vivo no ar", que abre Estúdio → Gravação) e ela só desliga em "Desligar câmera" no próprio celular ou pelo Monitoramento. _(v10)_
- **RN-22** Ao ligar, o app pede câmera, microfone e notificações e sugere "Aparecer sobre outros apps" (só para segurar a câmera com o app fechado; nada aparece na tela). Sem essa permissão a câmera liga mesmo assim, e a faixa avisa que alguns celulares podem desligá-la com o app fechado. _(v10)_
- **RN-23** No Monitoramento, a tela cheia de uma câmera ao vivo tem "Desligar" (com confirmação): ela sai do ar (no app 11.0, o serviço desliga; no navegador ou app antigo, a tela da câmera fecha). Para voltar, alguém liga de novo no aparelho dela. _(v10)_
- **RN-24** (app 13.0+) O app tem a permissão `MODIFY_AUDIO_SETTINGS`, que o WebView exige para abrir o microfone pelo WebRTC: a câmera ao vivo manda o som junto com a imagem ([drumcam](../drumcam/README.md) RN-38). _(v11)_
- **RN-25** No iPhone e no iPad (inclusive o iPad que se apresenta como Mac), o menu lateral mostra "Instalar no iPhone" no lugar do APK, com o passo a passo Safari → Compartilhar → Adicionar à Tela de Início. Some quando o NordTool já está aberto pelo ícone. _(v12)_
- **RN-26** Pelo ícone da Tela de Início, o NordTool abre em tela cheia e sempre na versão publicada (o `sw.js` não guarda páginas). Avisos no iPhone a partir do iOS 16.4, ativados em Configurações. App nativo de iOS e Play Store ficam de fora (contas pagas). _(v12)_
- **RN-27** (app 16.0+) O app tem a tela do controle Bluetooth do PC e as permissões `BLUETOOTH_CONNECT` e `BLUETOOTH_ADVERTISE` (pedidas só ao abrir o controle) ([controle-bluetooth](../controle-bluetooth/README.md)). _(v13)_
- **RN-25** (app 14.0+) Downloads gerados na página (blob/data) chegam à ponte em pedaços de 1 MB (`inicioArquivo`, `parteArquivo`, `fimArquivo`), vão para um arquivo no cache e depois são copiados por stream para Downloads; vídeos grandes não estouram a memória. Apps antigos seguem no `salvar` de uma vez. _(v12)_
- **RN-28** Quem tem o app anterior ao 16.0 vê no topo do app a faixa "Instale o app de novo, uma única vez", com o botão "Baixar o app novo": desinstala o antigo, instala o novo e entra de novo na conta. A faixa só aparece depois que o 16.0 está publicado e pode ser adiada até a próxima abertura do app. Em Configurações → App Android, a situação diz o mesmo. _(correção `fix-app-android-chave-nova`)_
- **RN-29** O nome da versão do app (`versionName`) são os dígitos do total de PRs mesclados nos quatro repositórios do NordTool (frontend, backend, SQL e infra), contado quando o APK é gerado, com um ponto entre cada dígito: 1100 PRs viram `1.1.0.0`. O `versionCode` continua subindo um a um, e o app compara as versões só por ele. Um teste do frontend falha se o nome não tiver quatro números separados por pontos. _(v15, alterada na v16; de 19 a 20 o nome seguia `0.0.0.N`)_
- **RN-30** (app 0.0.0.1+) Um campo de foto da página com câmera (`<input capture>`, como "Tirar foto" no relatório fotográfico, no Diário de Obra e nos comprovantes) abre o app da câmera do celular, como no navegador. Na primeira vez o app pede a permissão da câmera; negada, ou sem app de câmera, abre a escolha de arquivos. A foto fica no cache privado do app (apagada depois de um dia) e volta para a página como arquivo escolhido. Campos sem `capture` continuam na escolha de arquivos. _(correção `fix-app-android-camera-foto`)_
- **RN-31** O link do NordTool compartilhado no WhatsApp e nas redes mostra a imagem de 1200x630 com o símbolo, o nome e a frase do app (`og:image` e `twitter:image` com endereço absoluto). _(v19)_

## Onde está no código

- **Frontend:**
  - `android/`: projeto Gradle, `MainActivity.java` (WebView e ponte), `ServicoSegundoPlano.java`, `Inicializacao.java`, `Atualizador.java`, `Api.java`, `Armazenamento.java` e `ProvedorFotos.java` (foto da câmera para os campos de foto);
  - `services/sessaoApp.ts` e `components/AuthProvider.tsx`: a sessão pelo aparelho;
  - `public/app/nordtool.apk` e `public/app/versao.json`: APK publicado e a versão dele;
  - `utils/appAndroid.ts`: regra do botão e do guia do iPhone;
  - `components/appAndroid/InstalarIphone.tsx`: o guia "Instalar no iPhone";
  - `public/icones/`, `public/favicon.ico` e `public/compartilhar/nordtool-1200x630.jpg`: a logo e a imagem de compartilhamento, geradas de `marca/` por `marca/gerar.cjs` (teste em `utils/marcaNordTool.test.ts`);
  - o botão no rodapé de `components/Layout.tsx`.
- **Backend:** `/auth/aparelho*` em `AuthWriteController` e `AuthServiceImpl`, `AppAparelhoRepositoryImpl`, `query/app-aparelho.properties`.
- **SQL:** `DDL/76.app_android_atividade_ddl.sql` (`app_aparelho`).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-11-18 | APK em WebView e botão de download no menu lateral | `feature-app-android` | [frontend#206](https://github.com/nord-center-org/nord-tool-frontend/pull/206), [infra#77](https://github.com/nord-center-org/nord-center-infra-agent/pull/77) |
| [v2](v2.md) | 2026-11-18 | Sessão que não cai, app em segundo plano com avisos e alterações com quem fez | `feature-app-android-v2` | [sql#79](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/79), [backend#130](https://github.com/nord-center-org/nord-tool-backend/pull/130), [frontend#207](https://github.com/nord-center-org/nord-tool-frontend/pull/207), [infra#78](https://github.com/nord-center-org/nord-center-infra-agent/pull/78) |
| [v3](v3.md) | 2026-11-18 | O app se atualiza sozinho (baixa e só pede para confirmar) | `feature-app-android-v3` | [frontend#208](https://github.com/nord-center-org/nord-tool-frontend/pull/208), [infra#79](https://github.com/nord-center-org/nord-center-infra-agent/pull/79) |
| [v4](v4.md) | 2026-11-21 | Botão "Verificar atualizações" nas Configurações (app 5.0) | `feature-app-android-v4` | frontend (link no PR), infra (este PR) |
| [v6](v6.md) | 2026-11-23 | Logo oficial no navegador e no app (APK 7.0) | `feature-app-android-v6` | frontend (link no PR), infra (este PR) |
| [v19](v19.md) | 2026-12-30 | Logo nova (o N com a seta do norte), favicon e imagem de compartilhamento do WhatsApp | `feature-app-android-v19` | frontend (link no PR), infra (este PR) |
| [v18](v18.md) | 2026-12-28 | Avisos com o app fechado sem a notificação fixa "NordTool ativo": tarefa agendada a cada 15 minutos (app 1.2.0.1, versionCode 23) | `feature-app-android-v18` | frontend (link no PR), infra (este PR) |
| v17 | 2026-12-24 | Controle Bluetooth com menos atraso e chave de assinatura nova (app 1.1.9.3, versionCode 22; quem tem o app anterior reinstala uma vez); detalhes em [controle-bluetooth v4](../controle-bluetooth/v4.md) | `feature-controle-bluetooth-v4` | ver controle-bluetooth v4 |
| [v16](v16.md) | 2026-12-24 | Versão do app pelo total de PRs mesclados nos quatro repositórios, com pontos (RN-29): app 1.1.0.0, versionCode 21 | `feature-app-android-v16` | frontend (link no PR), infra (este PR) |
| v15 | 2026-12-20 | Versão do app no formato 0.0.0.0 (RN-29) e a ponte `abrirControleBluetoothComNome()` (app 0.0.0.0); detalhes em [controle-bluetooth v3](../controle-bluetooth/v3.md) | `feature-controle-bluetooth-v3` | ver controle-bluetooth v3 |
| v14 | 2026-12-19 | Controle Bluetooth com botões personalizáveis (app 17.0); detalhes em [controle-bluetooth v2](../controle-bluetooth/v2.md) | `feature-controle-bluetooth-v2` | ver controle-bluetooth v2 |
| v13 | 2026-12-19 | Controle Bluetooth do PC: tela nativa de gamepad, permissões do Bluetooth e a ponte `abrirControleBluetooth()` (app 16.0); detalhes em [controle-bluetooth v1](../controle-bluetooth/v1.md) | `feature-controle-bluetooth` | ver controle-bluetooth v1 |
| v12 | 2026-12-03 | Download em pedaços de 1 MB (vídeos grandes sem estourar a memória, app 14.0); detalhes em [drumcam v7](../drumcam/v7.md) | `feature-drumcam-v7` | ver drumcam v7 |
| v11 | 2026-12-02 | Som do microfone na câmera ao vivo (permissão `MODIFY_AUDIO_SETTINGS`, app 13.0); detalhes em [drumcam v6](../drumcam/v6.md) | `feature-drumcam-v6` | ver drumcam v6 |
| [v12](v12.md) | 2026-12-03 | NordTool no iPhone pela Tela de Início (guia "Instalar no iPhone"), tela cheia e sempre atualizado; metatags do NordTool | `feature-app-android-v12` | [frontend#284](https://github.com/nord-center-org/nord-tool-frontend/pull/284), infra (este PR) |
| [v10](v10.md) | 2026-11-23 | Câmera ao vivo em segundo plano de verdade (página própria no serviço; celular livre; não para ao fechar) e desligar pelo Monitoramento (app 11.0) | `feature-app-android-v10` | frontend (link no PR), infra (este PR) |
| [v9](v9.md) | 2026-11-23 | Câmera ao vivo não para ao fechar o app; botão "Instalar a última versão" (app 10.0) | `feature-app-android-v9` | frontend (link no PR), infra (este PR) |
| v8 | 2026-11-23 | Câmera ao vivo com a tela apagada e em segundo plano (app 9.0); detalhes em [drumcam v4](../drumcam/v4.md) | `feature-drumcam-v4` | ver drumcam v4 |
| v7 | 2026-11-23 | Câmera e microfone para a página (Estúdio ao vivo) e tela ligada (app 8.0); detalhes em [drumcam v3](../drumcam/v3.md) | `feature-drumcam-v3` | ver drumcam v3 |
| v5 | 2026-11-23 | Modo câmera do Drumcam e relé pela internet (app 6.0); detalhes em [drumcam v2](../drumcam/v2.md) | `feature-drumcam-v2` | ver drumcam v2 |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-11-18 | `fix-app-android-barra-status` | No Android 15 a barra de horário ficava por cima da página (o app ocupa a tela toda com targetSdk 35). A página agora fica entre as barras: faixa azul em cima e o espaço da navegação e do teclado embaixo. APK 4.0, entregue pela atualização automática da v3. | [frontend#209](https://github.com/nord-center-org/nord-tool-frontend/pull/209), [infra#80](https://github.com/nord-center-org/nord-center-infra-agent/pull/80) |
| 2026-12-07 | `fix-app-android-copia-galeria` | O código Android do frontend#311 (cópia da gravação da Galeria direto para Downloads, com acesso ao Downloads no Android antigo) foi mesclado sem APK novo, e quem baixava o app não recebia essa parte. APK 15.0 assinado com a chave original (mesmo certificado do 14.0), entregue pela atualização automática. | [frontend#325](https://github.com/nord-center-org/nord-tool-frontend/pull/325), [infra#199](https://github.com/nord-center-org/nord-center-infra-agent/pull/199) |
| 2026-12-19 | `fix-app-android-versao-apk` | O teste da RN-12 só comparava o `versao.json` com o `build.gradle`. Um PR podia anunciar a versão nova com o APK antigo em `public/app/`, e o app instalado baixaria a mesma versão em loop (caso do controle Bluetooth, versão 16.0 anunciada com o APK 15.0). O teste agora lê a versão de dentro do APK publicado e falha se não for a anunciada. Sem APK novo. | [frontend#414](https://github.com/nord-center-org/nord-tool-frontend/pull/414) |
| 2026-12-19 | `fix-app-android-chave-nova` | O app 16.0 não atualiza por cima das versões anteriores. Quem tem o app anterior vê no topo a faixa para reinstalar uma única vez (RN-28); os dados continuam na conta. O APK passa a ser gerado pelo workflow "APK assinado" do frontend. | [frontend#415](https://github.com/nord-center-org/nord-tool-frontend/pull/415), [frontend#413](https://github.com/nord-center-org/nord-tool-frontend/pull/413) |
| 2026-12-21 | `fix-app-android-camera-foto` | No app, o botão de tirar foto do relatório fotográfico abria só a galeria. O app entregava o campo com `capture` ao Android só como escolha de arquivos, e as versões novas do Android abrem direto a galeria. Agora o app abre a câmera (RN-30). App 0.0.0.1 (versionCode 20). | [frontend#419](https://github.com/nord-center-org/nord-tool-frontend/pull/419), infra (este PR) |

| 2026-12-28 | `fix-app-android-apk-download` | O botão "Baixar app Android" entregava o APK como `nordtool.zip`: o Caddy do site publicado não conhece a extensão `.apk` e o servia como `application/zip` (o APK é um zip por dentro). O site passa a mandar `application/vnd.android.package-archive` com `Content-Disposition: attachment` (Caddyfile e nginx.conf), e o celular salva `nordtool.apk`. Sem APK novo. | [frontend#447](https://github.com/nord-center-org/nord-tool-frontend/pull/447), [infra#434](https://github.com/nord-center-org/nord-center-infra-agent/pull/434) |
| 2027-01-02 | `fix-app-android-icone-logo-nova` | O ícone do app no celular continuava com a logo antiga: os `ic_launcher` de mdpi a xxxhdpi eram de 23/11/2026, e a logo nova (v19, N branco e seta do norte âmbar) entrou só no site em 30/12 (frontend#479). Os cinco ícones agora saem da mesma logo do site, e o app sobe para 2.0.6.6 (versionCode 27), com o APK assinado pelo CI em `public/app/nordtool.apk`. Pedido do Nicolas em 02/01. O frontend#756, com a mesma mudança, foi fechado porque o nome da branch não seguia `fix-<slug>-…`. | frontend#757 |

## Chave de assinatura

- **Rotação de 2026-12-28 (decisão do Nick):** a chave anterior (certificado `1b3d7826…a86d`) não estava nos segredos, e nenhum APK podia ser gerado pelo workflow "APK assinado". Foi gerada uma chave nova (RSA 3072, alias `nordtool`), com o certificado SHA-256 `5832aa76eaf04ec0b893c2e92c3a1d25e3fcd7329ac67eca5ef3196294bc6c2b`, que o workflow confere. O primeiro APK com ela é o `1.1.9.3` (`versionCode` 22): **quem tem o app anterior desinstala e instala de novo uma vez**; depois disso as atualizações voltam a chegar sozinhas. Uma nova rotação só com decisão explícita do Nick, registrada aqui.

## Dependências e impactos

Nenhuma dependência nova no frontend. O build do APK precisa do Android SDK (35) e do JDK 17 ou mais novo, só na máquina de quem gera o APK. O app depende do endereço publicado do NordTool: se o domínio mudar, gere um novo APK com `-PenderecoNordTool=<url>`.
