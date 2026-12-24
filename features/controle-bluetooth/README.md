# Controle Bluetooth do PC

| | |
|---|---|
| Slug | `controle-bluetooth` |
| Status | ativa |
| Versão atual | [v4](v4.md) |
| Repositórios | nord-tool-frontend (app Android) |
| Onde no app | App Android > Nord Games > Configurações > Sistema > Controle Bluetooth do PC |

## O que faz

No app Android, o celular vira um controle de videogame Bluetooth do computador. O Windows o reconhece como um gamepad comum, sem driver, e a Steam o usa pelo Steam Input como qualquer controle genérico. A tela tem dois analógicos, direcional, A B X Y, LB/RB, LT/RT, Select, Start, guia, L3 e R3, e a pessoa muda o lugar, o tamanho, a cor e a transparência de cada botão.

## Regras de negócio vigentes

- **RN-01** Só no app Android 16.0+ e no Android 9 ou mais novo (perfil Bluetooth HID Device). No app antigo, o Nord Games pede para atualizar; no navegador, o botão não aparece. _(v1)_
- **RN-02** O controle só funciona com a tela aberta: fechar ou sair desconecta do PC. A tela fica deitada, em tela cheia e com a tela do celular sempre acesa. _(v1)_
- **RN-03** Parear: "Parear" deixa o celular visível por 2 minutos e a pessoa adiciona o celular no Bluetooth do PC. Se o celular já estava pareado com o PC, é preciso remover e parear de novo com a tela aberta. _(v1)_
- **RN-04** Ao abrir, a tela volta sozinha para o último PC conectado; "Conectar" escolhe outro aparelho pareado. _(v1)_
- **RN-05** Celular sem o perfil HID Device (alguns fabricantes desligam) ou sem permissão "Dispositivos por perto" vê o aviso e nada é registrado. _(v1)_
- **RN-06** Gatilhos LT/RT são digitais e vão como botões (12 = LT, 13 = RT), para a Steam mapeá-los no "Definir layout"; os eixos Z e Rz ficam em 0. _(v1, corrigida em `fix-controle-bluetooth-gatilhos`)_
- **RN-07** "Editar" abre o modo de edição: arrastar move um botão, pinçar ou "Menor"/"Maior" muda o tamanho, "Cor" pinta, "Transparência" alterna 100%, 75% e 50%. Sem botão escolhido, tamanho e cor valem para todos. Nesse modo nada vai para o PC (tudo é solto ao entrar). _(v2)_
- **RN-08** "Salvar" guarda o layout só neste celular; "Cancelar" (ou o voltar do Android) desfaz; "Padrão" volta ao layout original até a pessoa salvar. _(v2)_
- **RN-09** A Steam não reconhece o controle sozinha: o Android não deixa o app escolher o fabricante e o modelo (VID/PID) que o celular anuncia. A pessoa define o layout uma vez na Steam ("Suporte a configuração de controle genérico" e "Definir layout"); depois disso a Steam entrega aos jogos um controle Xbox virtual, inclusive aos que só aceitam XInput. A Ajuda da tela traz esse passo a passo. _(v2)_
- **RN-10** No PC, o controle aparece com o nome da pessoa logada: "<nome> Gamepad" (por exemplo, "Nicolas Gustavo Gamepad"), com até 50 caracteres. Sem nome, ou no app anterior ao 0.0.0.0, continua "Controle NordTool". O Windows guarda o nome do pareamento: para ver o nome novo, remova o celular no Bluetooth do PC e pareie de novo. _(v3)_
- **RN-11** O celular manda ao PC no máximo um relatório a cada 8 ms, sempre o mais novo, e pede ao PC um canal de baixa latência (menos atraso). _(v4)_

## Onde está no código

- **Frontend (app Android):** `android/app/src/main/java/br/com/nordtool/app/controle/` (`Gamepad`, `ControleBluetooth`, `PainelGamepad`, `GamepadActivity`), a ponte `abrirControleBluetooth()` na `MainActivity` e a tela no `AndroidManifest.xml`.
- **Frontend (site):** `utils/controleBluetooth.ts` e o botão em `pages/Games.tsx` (configurações do Nord Games).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v4](v4.md) | 2026-12-24 | Menos atraso no envio para o PC (app 1.1.0.2) | `feature-controle-bluetooth-v4` | frontend (link no PR), infra (este PR) |
| [v3](v3.md) | 2026-12-20 | Controle com o nome da pessoa e app 0.0.0.0 | `feature-controle-bluetooth-v3` | frontend (link no PR), infra (este PR) |
| [v2](v2.md) | 2026-12-19 | Botões personalizáveis e passo a passo da Steam (app 17.0) | `feature-controle-bluetooth-v2` | frontend (link no PR), infra (este PR) |
| [v1](v1.md) | 2026-12-19 | Celular como gamepad Bluetooth do PC (app 16.0) | `feature-controle-bluetooth` | [frontend#411](https://github.com/nord-center-org/nord-tool-frontend/pull/411), [frontend#412](https://github.com/nord-center-org/nord-tool-frontend/pull/412), [frontend#413](https://github.com/nord-center-org/nord-tool-frontend/pull/413), [infra#341](https://github.com/nord-center-org/nord-center-infra-agent/pull/341) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-12-20 | `fix-controle-bluetooth-gatilhos` | LT e RT não apareciam no "Definir layout" da Steam (iam como eixo Z/Rz de 0 a 255); agora vão como botões 12 e 13 (app 18.0) | frontend (link no PR), infra (este PR) |

## Dependências e impactos

- [app-android](../app-android/README.md): app 0.0.0.0 (v3, registrado lá como v15); app 17.0 (v2, registrado lá como v14); app 16.0, com as permissões do Bluetooth e a tela nova (registrado lá como v13).
- [games](../games/README.md): o botão fica nas configurações do Nord Games, ao lado de "Controle do celular".
