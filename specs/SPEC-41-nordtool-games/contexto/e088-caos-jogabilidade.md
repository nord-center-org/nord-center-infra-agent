# E088 - Caos: preparação de colisão e navegação

Reserva infra #503, após diagnóstico E087 #501/#502. Base frontend Develop 73c8d93023fd3e17d6553ad85a02884641c6c6c0. Candidato preservado no GitHub: test-spec-41-e088-caos-prep, commit inicial 78eba6e97fdfac085ce56a42a42f9461a866863b; HUD em 62f441a3b0eb0db753a599ad05e1e41577a92c50 (head atual). Este registro é parcial: não muda a ficha para concluída, nem publica no Develop.

## Correção

- Quando contato carro-carro desloca um carro para dentro de parede ou além da cidade/arena, reaplicar projeção física nos carros separados, sem duplicar eventos de impacto/dano. Se o centro estiver dentro da caixa, usar face mais próxima em vez de atravessar o prédio.
- Calibrar direção dos bots jogadores apenas nos modos Corrida/Entrega: drift para curvas moderadas em vez de frear repetidamente, freio para curva fechada. Preservar física dos comandos humanos, objetivos de oito postos e seis entregas, prazos, pontos, modos, polícia e direção Fuga/Derby. A primeira tentativa de calibração geral foi rejeitada porque tornou Fuga mais difícil.
- Não introduzir novos modos, garagem/itens, nem modificar IDs ou saves. E089–E094 e integração continuam dependentes do aceite e da ordem.

## Evidência da preparação

- Focais Caos+Copa 15/15; regressão adversarial 3 cidades × 6 posições (quatro faces do prédio, borda e arena), 8 carros × 20 ticks: centro e raio fora do prédio, cidade e arena respeitadas. Revisor independente reexecutou 15/15, sem P1/P2. Verificou afastamento da arena das construções em 100 sementes × 360 ângulos.
- Ensaio dos 180 casos de E087 no candidato final: 180/180 terminados, zero valores inválidos, zero centros dentro de prédio nas amostras, 45/45 corridas com chegada e 45/45 entregas com progresso.
- Centro, 5 sementes de diagnóstico × 3 dificuldades, bots solo: Corrida de 0 para 15/15 vitórias; Entrega de 1 para 12/15. Holdout 30 sementes novas por dificuldade (100–129): Corrida de 28 para 87/90; Entrega de 17 para 77/90. Tempo médio da corrida candidato fácil/médio/difícil 71,19/66,58/64,16 s; Entrega 138,02/131,92/123,34 s. Não implica garantia de todas as sementes nem vitória humana.
- Holdout Fuga final 19→24/90 vitórias; Derby 90/90 antes e depois. Lataria média Derby diminuiu com a correção física (não declarar equivalência de balanço; avaliar com pessoas). A tentativa de ajuste geral havia reduzido Fuga a 8/90; descartada.
- Gate final: 1.743/1.743 testes, lint 0 erros (10 avisos preexistentes), build e orçamento games verdes, Gitleaks sem achados. Chromium/WebGL real em Centro/Porto/Noite, 1 humano simulado + 1 bot, frames 135/270 distintos, estado avançou, zero pageerror; não mede FPS em hardware.
- Pendências: integração após fila/desbloqueio de PR frontend; tutorial interativo, rota por ruas (hoje indica alvo e distância direta), validação humana/Android real (não confundir com simulação). Não declarar E088 completa.

## Segunda parte — HUD individual e minimapa

- Velocidade em km/h do jogo, ré, nitro, lataria, procurado ou direção/distância direta do alvo atual (posto, coleta ou destino); minimapa com ruas, prédios, rivais e polícia. Derivado do estado real, sem mutar RNG, entradas, roteiro ou pontuação, somente na vista individual. Atualização por ticks e descarte na saída; painel não recebe toques.
- Focais 17/17. Motor real 8/8 (quatro modos em retrato mobile 390×844 e desktop 960×540); leitura e minimapa confirmados, sem pageerror.
- Revisão apontou sobreposição potencial com placar real. Corrigido: marcador local de arena/placar, cálculo responsivo de espaço e ResizeObserver desconectado ao destruir. Prova com Moldura e TelaEspelho reais com oito vagas, retrato 390×844, paisagem 844×390 e desktop 1280×800: 6/6 casos HUD começa a 6 px do fim do placar, sem sobreposição, sem overflow, sem receber eventos de ponteiro e desmontado ao sair. Espelho recebeu quadros simulados do motor local (não servidor real). Re-revisão independente sem P1/P2.
- Gate final do candidato completo 1.745/1.745 testes, lint sem erros (10 avisos), build/orçamento games verdes, Gitleaks 0. Não publicar enquanto fila frontend e aceite real pendentes.