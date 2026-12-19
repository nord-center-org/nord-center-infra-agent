# Controle Bluetooth do PC

| | |
|---|---|
| Slug | `controle-bluetooth` |
| Status | em revisão |
| Versão atual | [v1](v1.md) |
| Repositórios | nord-tool-frontend (app Android) |
| Onde no app | App Android > Nord Games > Configurações > Sistema > Controle Bluetooth do PC |

## O que faz

No app Android, o celular vira um controle de videogame Bluetooth do computador. O Windows o reconhece como um gamepad comum, sem driver, e a Steam o usa pelo Steam Input como qualquer controle genérico. A tela tem dois analógicos, direcional, A B X Y, LB/RB, LT/RT, Select, Start, guia, L3 e R3.

## Regras de negócio vigentes

- **RN-01** Só no app Android 16.0+ e no Android 9 ou mais novo (perfil Bluetooth HID Device). No app antigo, o Nord Games pede para atualizar; no navegador, o botão não aparece. _(v1)_
- **RN-02** O controle só funciona com a tela aberta: fechar ou sair desconecta do PC. A tela fica deitada, em tela cheia e com a tela do celular sempre acesa. _(v1)_
- **RN-03** Parear: "Parear" deixa o celular visível por 2 minutos e a pessoa adiciona o celular no Bluetooth do PC. Se o celular já estava pareado com o PC, é preciso remover e parear de novo com a tela aberta. _(v1)_
- **RN-04** Ao abrir, a tela volta sozinha para o último PC conectado; "Conectar" escolhe outro aparelho pareado. _(v1)_
- **RN-05** Celular sem o perfil HID Device (alguns fabricantes desligam) ou sem permissão "Dispositivos por perto" vê o aviso e nada é registrado. _(v1)_
- **RN-06** Gatilhos LT/RT são digitais (soltos 0, apertados 255) nesta versão. _(v1)_

## Onde está no código

- **Frontend (app Android):** `android/app/src/main/java/br/com/nordtool/app/controle/` (`Gamepad`, `ControleBluetooth`, `PainelGamepad`, `GamepadActivity`), a ponte `abrirControleBluetooth()` na `MainActivity` e a tela no `AndroidManifest.xml`.
- **Frontend (site):** `utils/controleBluetooth.ts` e o botão em `pages/Games.tsx` (configurações do Nord Games).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-19 | Celular como gamepad Bluetooth do PC (app 16.0) | `feature-controle-bluetooth` | [frontend#411](https://github.com/nord-center-org/nord-tool-frontend/pull/411), [frontend#412](https://github.com/nord-center-org/nord-tool-frontend/pull/412), [frontend#413](https://github.com/nord-center-org/nord-tool-frontend/pull/413), [infra#341](https://github.com/nord-center-org/nord-center-infra-agent/pull/341) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- [app-android](../app-android/README.md): app 16.0, com as permissões do Bluetooth e a tela nova (registrado lá como v13).
- [games](../games/README.md): o botão fica nas configurações do Nord Games, ao lado de "Controle do celular".
