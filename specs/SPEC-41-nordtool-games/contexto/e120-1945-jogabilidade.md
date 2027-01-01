# E120 — 1945: jogabilidade e lacunas (P2)

Reserva #615 integrada (`5388dee83f9eb16782b6f52ddc08d359791b82ef`), E119 concluída. Candidato FE `4b3a4318af0635f2a1af3788e66190ea391006eb`, base Develop `e928eb9cf51e21862736da43f82390f0e011cc34`. Seis blobs comparados com a árvore local e pin: base do motor, regras e testes idêntica ao pin integral, três conflitos históricos na lista de testes preservados; única linha nova fora dos conflitos.

## Entrega
- HUD das naves usa a identidade de exibição já compartilhada pelo NordGames: nome compacto, sobrenome quando houver colisão, limites laterais, sem P1/P8 nem login/e-mail, resultado final sanitizado. O nome completo permanece na vaga/placar. Contador de combo por segundos, multiplicador e barrinha de expiração por nave; placar individual apresenta o mesmo estado. Constante 320 ticks apenas centralizada (mesmo valor), não muda progressão, sorteio, combate, física, duração, modos ou saves.
- Nenhum ativo novo no app, nenhuma alteração de protocolo. 16/16 testes focais, 1892/1892 suíte UTC, TypeScript `tsc -b` e lint focais verdes no candidato sem arquivos de ensaio. Regressão de partidas integrais: oito bots médios seed 1945, Copa 7200 ticks/um setor/um chefe, Campanha 14400 ticks/três setores/três chefes. Repetição determinística igual. Demais 54 cenários e regras congelados em [E119](e119-1945-base.md).

## Prova visual (simulada, não hardware)
Motor real, oito vagas QA, seed1945, 180 ticks; snapshot sintético para expor combo ×3, 6 s. Dois perfis, estado serializado idêntico antes/depois e em 3 resizes cada, WebGL, nomes iguais distintos, login e índice recusados, resultado seguro, placar com combo, zero pageerror/teardown. PNGs em [provas-e120-hud](provas-e120-hud/). Não publicar dados pessoais: nomes de amostra fictícios.

```text
1945-1280x800-antes.png 571884 021c33c9ceabc9cdedd821c438ba1b58f8bed0ef604c42e7bbb6e621fcb5b3ce
1945-1280x800-depois.png 574589 0017aa79521ea529796e52012cb8334421ec36072c8aac376c09a25ce584f91c
1280 800 antes/depois estado byte a byte, nomes, combo, resultado seguro, 3 resizes, teardown zero pageerror
1945-390x844-antes.png 206178 37e9ab3296e931ac3fd9a58865e33865f0d783371d37eb4793838d33de2403e4
1945-390x844-depois.png 209416 37013589b67deb2a94ef2cd6c459e8bcbabc6b79817323cc0dabdedf44b387e3
390 844 antes/depois estado byte a byte, nomes, combo, resultado seguro, 3 resizes, teardown zero pageerror
```

## Conferência da ficha e resolução P2 (Develop prevalece)
| Critério | Regra conferida / decisão |
|---|---|
| Enredo/objetivo e modos | Esquadrão, sobreviver/score, Copa 120 s e campanha 240 s, três setores fixos; fim antecipado se todas vidas zeram. Novos modos, narrativa, desbloqueio e estrelas persistentes ficam como propostas, não mudar baseline. |
| Naves, poderes, controles | Três naves com velocidade/recarga/dano/especiais diferentes, 3 vidas individuais, 3 pulsos iniciais e teto 5, nível de disparo 1–3; teclado/controle via entrada normalizada, disparo manual, pulso atual. Propostas de tiro automático, troca entre setores, novas opções/escudo/ímã e um pulso por vida divergem do código; conservar Develop. |
| Câmera/colisão | Corredor vertical numérico, resize não altera estado, parallax visual existente. Arte e câmera refinadas nas unidades E121–E123. |
| Loop, progressão e balanceamento | Pontuação, coleta, perda de nível, renascimento se restam vidas, combo até ×5, pressão pelos pontos e HP chefe pelo nº de vagas; preservados e testados. Regra de retorno após 3ª vida, densidade por grupo, chefes por fases, quase atingido e outras mecânicas da ficha são propostas P2. |
| HUD | Identidade, ordem de vidas/pulsos/pontos, combo e expiração visíveis sem alterar regras. |
| Multiplayer, latência, salvamento | Estado de espelho e slot já existem; prova de controle móvel, latência, sala e retomada em E125/E126 (não afirmar rede ou aparelho físico). Pacote de espelho V2 não conserva dono de disparos (visual remoto usa primeiro jogador); avaliar compatibilidade/versão na E125 sem romper clientes. |
| Onboarding e rejogabilidade | Tutorial novo, setor diário e replay competitivo ficam como propostas, sem inventar modos oficiais. |

## Integração verificada
Frontend #596 mesclado em Develop (`b4e7803609d6fcbc9f3e728f0449a0d90e3a0787`), CI e Codex exatos verdes, pipeline de push [53077660395](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53077660395) com seis jobs concluídos, inclusive CD Railway. Aceite E120 após integração documental; não confundir com conclusão das unidades de arte, rede e hardware.
