# Controle Bluetooth do PC — frontend (nord-tool-frontend)

| | |
|---|---|
| Feature | [`controle-bluetooth`](../README.md) |
| Atualizado na versão | [v1](../v1.md) |

## Rotas e telas

| Rota | Página | Quem vê | O que mostra |
|---|---|---|---|
| `/gestao/games` (configurações > Sistema) | `src/react-app/pages/Games.tsx` | quem abre o Nord Games no app Android 16.0+ | botão "Controle Bluetooth do PC"; no app antigo, aviso para atualizar |
| tela nativa | `android/.../controle/GamepadActivity.java` | app Android | o gamepad de toque e a barra Parear, Conectar, Ajuda e Sair |

## Componentes

- `android/.../controle/Gamepad.java`: descritor HID e relatório.
- `android/.../controle/ControleBluetooth.java`: perfil HID Device, registro, conexão e envio.
- `android/.../controle/PainelGamepad.java`: desenho e toque do gamepad.
- `src/react-app/utils/controleBluetooth.ts`: situação da ponte e abertura da tela.

## Services e chamadas de API

Nenhuma: tudo roda no celular, entre ele e o PC.

## Estados da tela

- **Carregando:** "Preparando o controle…".
- **Vazio:** "Pronto. Toque em Parear…" quando nenhum PC foi conectado ainda.
- **Erro:** sem Bluetooth, Bluetooth desligado, sem permissão, Android abaixo do 9 ou sem perfil HID, cada um com sua mensagem.
- **Sucesso:** "Conectado a <nome do PC>", em ciano.

## Cuidados

Toda mudança em `android/` gera APK novo assinado pelo workflow "APK assinado" ([app-android](../../../policies/app-android.md)). A conexão vive só com a tela aberta.
