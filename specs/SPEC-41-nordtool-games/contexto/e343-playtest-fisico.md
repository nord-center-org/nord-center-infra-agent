# E343 — Playtest físico: roteiro e pendências

Reserva #897 squash `6557ef4b01cc290f121ed9286410a6a47631251e`. Verificação 01/01/2027 20h10 BRT: computador Lugia indisponível para execução nesta sessão; nenhum celular, tablet, TV ou controle físico conectado e verificável. Esta anotação satisfaz o registro de pendência, mas **não declara playtest físico realizado** nem encerra a etapa. Usar o kit já disponível, sem compra (P6, [E008](e008-aparelhos.md)).

## Matriz a executar na primeira janela de acesso ao kit

| Equipamento | Ensaio | Estado |
| --- | --- | --- |
| Lugia + TV | Abrir Develop ou APK/EXE efetivamente publicado; tela de jogo, modo fullscreen, duas resoluções reais, áudio e navegação | Pendente: PC desconectado, TV não observável |
| Dois controles físicos | Parear antes e durante partida, registrar reconhecimento automático, eixos/gatilhos, deadzone e soltar ao desconectar; trocar USB/Bluetooth quando disponível | Pendente: não há controles físicos acessíveis |
| Dois celulares (principal e Android mais antigo disponível) | Cada qual entra por QR/convite e ocupa vaga distinta; toque/analógico dinâmico configurável, retorno de background e reconexão sem comando fantasma | Pendente: modelos/versões só no local, sem simular como físico |
| Tablet | Retrato/paisagem, redimensionar sem corte, touch e gamepad; não perder sessão ao mudar orientação | Pendente: aparelho físico não observável |
| Sessão cheia | 8 vagas preenchidas com dispositivos/controles disponíveis, 9ª recusada, entrada/saída e transferência de host conforme modo | Pendente: não substituir 8 participantes físicos por bots ou 8 contextos do navegador |
| Estabilidade | Pelo menos 20 min contínuos e 3 reaberturas; anotar temperatura quando observável, FPS, latência, quadro perdido, rede, perda/reconexão e bateria | Pendente: métricas reais não coletadas |

## Sequência de 20 minutos (repetir por piloto)

1. Antes do início: versão exibida, SHA de publicação, jogo e seed fixos, modo, resolução, perfil gráfico, navegador/SO/APK assinado efetivamente instalado. Não copiar números de série, MAC, nome de conta ou segredos.
2. 0–5 min: criar sala pela entrada comum; conectar dois controles e dois celulares; confirmar vagas/nome, touchscreen sobre jogo sem rolagem e nenhum controle duplo. Preencher as oito vagas apenas com kit disponível; se não houver, anotar quantidade real.
3. 5–10 min: desconectar um controle Bluetooth, soltar entradas, parear novamente, devolver mesma vaga; alternar um celular em background e orientação do tablet sem pausar os demais. Validar saída limpa da sala e não registrar vitória indevida.
4. 10–20 min: jogar de forma contínua, avaliar frame pacing, temperatura e estabilidade, registrar falha com horário/seed/teste mínimo reproduzível. Reabrir três vezes e verificar que o progresso local permanece; nunca limpar dados do site nem movimentar saldo/ranking real para testar.
5. Repetir no perfil Android fraco e no modo de compatibilidade quando o kit permitir. SNES/PS2 somente homebrew original autorizado, sem BIOS/ROMs externas. E336 e E338 separam portas lógicas e compatibilidade de hardware.

## Folha de registro (preencher apenas com medidas reais)

| Campo | Valor atual |
| --- | --- |
| SHA/publicação, piloto/seed/versão | Pendente: capturar no aparelho na execução |
| Aparelhos e controles realmente presentes | Pendente |
| Vagas físicas / 8 e 9ª tentativa | Pendente |
| 20 min, 3 reaberturas | Pendente |
| FPS (média, mínimos, condições); latência por dispositivo e tipo de conexão | Pendente |
| Temperatura/bateria nos intervalos de 5 min, se observável | Pendente |
| Regressões observadas / PR ou reprodução | Pendente |
| Resultado por perfil (passou/falhou/não medido) | Não medido |

Os testes atuais do serviço 100 salas (E341), WebGL e mobile simulados, WASM e matrizes de emulação são evidências distintas. Não preencher FPS, calor, latência ou teste Bluetooth físico com números sintéticos. A etapa permanece em andamento até a janela de hardware.
