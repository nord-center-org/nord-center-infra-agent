# E107 — Space Run: movimento, animação e câmera

Reserva #553, squash afd6d71. Candidato frontend 92ee35bd58a787f35bb44d9165c22974db7d512d, branch test-spec-41-e107-espacial-movimento-prep, sobre E106 2acbd2e. Evidência parcial, não publicada.

## Alteração visual
- Interpolação 3D/2D pelo deslocamento mais curto do mapa toroidal; transição nas extremidades sem atravessar o centro, correção abrupta de rede/respawn sem arrasto. Inicia a nave mirando a direção real, inclinação responde à mudança angular e desacelera; rastro reinicia na borda. Simulação, estado no espelho e saves não mudam.
- HUD recuperado: ResizeObserver anterior limpava o canvas mesmo sem mudança de dimensões (reproduzido no print antes). Buffer só muda quando necessário; HUD explicitamente acima do 3D. Nome real do jogador/bot em ambas apresentações, rótulo ajustado à largura e distribuição vertical das sobreposições. Mantém visão integral da arena, sem câmera que esconda jogadores ou perigos.
- 5 arquivos, 84 inserções/22 remoções. Sem custo, serviços externos ou alterações em entradas, sons ou recompensas.

## Validação
- 4/4 focais para movimento normal, bordas diagonais em ambos os sentidos, salto de rede e rotação por arco curto. Suite integral 1800/1800 UTC, 0 falhas, lint 0 erros/10 avisos existentes, TSC/Vite build, Gitleaks0. Orçamento Space Run 651/221 KiB gzip (1200/300).
- Chromium motor real isolado, semente 93, 140 ticks: 4/4 vistas, mesmo hash de Corrida 3D e 2D 9f89f335429f5a979667c8ac1c578cf0756fdfdaa9e9cbd0e3a766d886d6a025 da E106; Coleta e Asteroides também iguais. Nomes QA capturados nas quatro vistas; simulou quadro espelhado passando pelos dois eixos de W/H, nome permanece na borda em vez do centro; restaurou estado original. Teste de pixel confirma HUD renderizado após dois RAF/ResizeObserver; zero pageerror/shader e zero canvas após destruir.
- [Antes E106](provas-e106-modelos/desktop-corrida.png) / [depois E107](provas-e107-movimento/desktop-corrida.png), [Coleta retrato](provas-e107-movimento/mobile-coleta.png), [Asteroides paisagem](provas-e107-movimento/landscape-asteroides.png), [fallback 2D](provas-e107-movimento/desktop-corrida-2d.png). Capturas conferidas; nomes e cronômetro legíveis.
- Perfis 5/5: [Baixa](provas-e107-movimento/perfil-baixa.png) 81.748/520.000, Média 507.300/850.000, Alta 1.129.349/1.130.000, [Ultra](provas-e107-movimento/perfil-ultra.png) 2.397.465/2.400.000, automático baixa 93.203/520.000 pixels. Hash igual, gl.getError=0, sem canvas residual. Não equivale ao benchmark físico.

Aceite depende de E104–E106, revisão/merge autorizado, Develop e validação física. Não contabilizar como concluída antes do aceite.

## Recuperação controlada — 31/12 21h11 BRT

E107 candidato 92ee35b: CenaSpaceRun, motorEspacial e arquivos movimentoSpaceRun novos, preservando blobs originais. A lista de testes atual e o pin integral divergiram desde a prova antiga; não copiar a lista antiga. Acrescentar só `src/react-app/components/games/jogos/espacial/movimentoSpaceRun.test.ts` junto de `espacial.test.ts`, no contexto idêntico de Develop e #556, e comprovar merge-tree sem conflito adicional no arquivo. Validar testes no estado atual antes PR, manter E107 parcial até dependências/aceite físico.

## Publicação parcial — 31/12 21h29 BRT

FE #579 head `e9099439232dd69ec0b040cfab9b24f8c615504c`, revalidação atual 4/4 focais e 1850/1850 suite UTC. `git merge-file` base 73c8d93, Develop ea289c5, pin #556: três conflitos preexistentes idênticos antes/depois, única diferença entrada do teste adicionada fora de conflito; não significa paridade livre. Pipeline 53060551728, Documentação 53060551769, Limite 53060551799 e Codex exatos verdes. Squash `d31e7384d958466e84ca12ee9c25e51d33c76bdf`; Pipeline push 53061455232 completo verde, CD Railway. E107 permanece em andamento por dependências/aceite físico; não contar como concluída.
