# E111 — Tank war: base, diagnóstico e direção de arte (parcial)

Reserva #566 integrada em 4ab1c461. Base de frontend Develop congelada em b4c03ce5a9d4ff151001cd6657dd5f050da7c844. Diagnóstico independente de E109 (Space Run), que conserva trabalho local no Lugia offline. Nenhum arquivo executável alterado.

## Contrato a preservar

- ID `tanques`, 1–8 vagas, Mata-Mata e Times; solo com 10 alvos/90 s; multiplayer até 180 s, vitória por último tanque/time restante ou maior blindagem no tempo, empate sem vencedor.
- Três arenas Deserto, Neve e Fábrica; grade 21×21, 60 TPS, bordas/pilares de pedra e caixotes simétricos. Preservar caixotes de duas vidas, ricochetes no muro (máx. 2), tiros anuláveis e minas. Controles frente/ré/giro; torre automática, disparo A e mina B. Preservar ID, slots, Copa, regras existentes e saves. Propostas que mudem regra aguardam P2.
- Direção de arte para as etapas 113–116: silhueta lúdica original com esteiras legíveis, chassis distinguíveis por vaga/time, marcas de desgaste e rachaduras nos caixotes, chão com identidade por arena; iluminação lê projéteis, minas e limites. Preservar visão da arena inteira, contraste sem excesso de efeitos; LOD/instancing/descartar recursos. Usar ferramentas obrigatórias da skill por necessidade, sem alterar física ou importar ativos protegidos.

## Evidência em 31/12

- `node --test src/react-app/utils/games/tanques.test.ts`: 6/6, incluindo borda, ricochete de volta, caixote, mina, torre, times e solo.
- Matriz pura de semente 93: 3 arenas × 2 modos × 3 dificuldades × 1/3/8 bots = 54/54 terminadas e estados finitos; 18/18 solos com vitória; 4.722 tiros, 24 ricochetes, 966 eventos de caixote, 27 minas, 12 explosões; 54 fins. Não confundir com rede real, hardware ou teste visual.
- Dependências do frontend instaladas via lockfile em clone isolado na nuvem. Chromium do sistema não tinha binário; tentativa de instalar headless shell falhou por ECONNRESET. O teste visual e o fluxo real ficam pendentes; não declarar E111 concluída.
- Reproduzível em estado isolado: duas vagas vivas na coordenada (21,21) numa célula vazia; após um passo sem entrada a distância continua exatamente 0. A separação atual só trata d>0. Propor desempate determinístico no E112, sem mudar hitbox ou controles.
- Auditoria sem reprodução visual: renderer 3D criado diretamente, sem fallback explícito; reiniciar rodada remove faíscas sem descartar material; espelho valida apenas arrays grade/tanques. Investigar respectivamente nas etapas de apresentação, efeitos e rede/entrada, sem mudar regras por suposição.

## Pendências

Capturas reais em desktop/mobile simulado e verificação de ciclo/teardown visual, seguidas de regressão Copa. Nenhuma aferição de FPS físico, rede real ou hardware concluída.
