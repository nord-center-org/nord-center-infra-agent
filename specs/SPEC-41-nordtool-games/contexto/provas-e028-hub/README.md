# E028 — Hub de dispositivos: identidade, resposta e vibração

Candidato frontend `2cea2381a5ae84c247743a85320af295a1ccaa62`, árvore `db2485646ae95c0d4de6123645d568bcf317cc37`, base Develop `49a219329fd14f89acbc0afeb28b75e2ec168c6f`. Publicado no Develop pelo [PR #748](https://github.com/nord-center-org/nord-tool-frontend/pull/748), squash `9a578b9b6e343e9da2562ee28ae58f9c713342f7`. Pipeline pós-merge [53295148881](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53295148881) 6/6 concluído com sucesso, incluindo CD Railway, verificado 02/01 09h15 BRT. Os 10 blobs foram testados na base anterior #745 (2336/2336 UTC, TypeScript/lint/build verdes) e reaplicados sobre #746 sem sobreposição de caminhos. A etapa já tinha reserva; o candidato histórico não foi aplicado cegamente, pois conflitava com E033 e E035.

## Contrato
- O token por aparelho/vaga existente continua o mesmo; a geração da conexão muda ao reconectar, trocar índice ou layout. Start/eixos retidos até neutro não disparam outra ação. Duas identidades de modelo distinto trocam índice sem trocar vaga; modelo idêntico ambíguo permanece sem entrada até confirmação.
- A no controle pendente exige pressionar e soltar depois de ser observado e selecionar a vaga ausente quando houver mais de uma. Pressão já retida ao aparecer não reivindica; pressão concorrente não escolhe silenciosamente.
- Curva radial linear/suave/rápida, salva neste aparelho junto das configurações. Zona morta recalibra magnitude, D-pad continua digital, o analógico direito não interfere na direção e o joystick de toque mantém base dinâmica por padrão com preferência fixa explícita respeitada.
- Feedback haptic direcionado ao token confirmado e conectado, nunca ao índice antigo; fallback do navegador somente para jogador local. Respeita as duas preferências (conta e aparelho), não envia feedback de vaga remota nem de bot.
- Sem mudança de regras, ranking, saves, modo de jogo, login, protocolo de sala, produção ou custos.

## Ensaios
21/21 focais: curvas, área morta, preservação preferência fixa, entrada digital/analógica, tokens/generation e distribuidor 1/2/4/8. Suíte 2336/2336 também no head exato 2cea2381, build exato verde; lint dos arquivos alterados verde na implementação. 
1. Chromium desktop com Gamepad API sintética: LeitorDaPartida real recebe dois controles Azul/Vermelho, troca de índice não troca vaga; Start retido em reconexão de mesmo índice e hot-swap de layout não gera pausa; após neutro a entrada volta. Rumble registrado somente em Vermelho, desconectado não toca outro. Somente eixo direito = neutro. Curvas 0,333 / 0,138 / 0,490 com mesma posição .5; configuradas na interface e persistência após reload. Zero erros e externas. entrada.txt, curvas.webp.
2. Chromium mobile simulado, interface real VinculosLocais com dois HIDs do mesmo modelo: A retido ao conectar não reivindica; escolha explícita vaga1 e soltar A no índice1, depois vaga2 no índice0; tokens restaurados sem troca silenciosa. Zero erros e externas. reivindicacao.txt.
3. Motor real Tank war, mobile simulado, duas vagas HUD distintas, partida após contagem e canvas visível; dois comandos de movimento do HID simulado, sem erro/external. tank.txt, tank-2-pads.webp. A simulação não é teste Bluetooth/USB físico; o hardware e FPS real seguem separados.
 
## Reprodução
Copiar QA html/tsx temporários na raiz do frontend; instalar dependências e playwright-core + @sparticuz/chromium numa pasta externa. Rodar Vite local 127.0.0.1 nas portas dos scripts (4195 entrada, 4193 reivindicação, 4196 Tank) e executar cada runner separado. Criar /tmp/e028-proof. Não versionar harness no frontend. Usar Gamepad API sintética no local, não simular prova física. 
