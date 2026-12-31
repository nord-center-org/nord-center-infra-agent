# E104 - Space Run: jogabilidade preservada e premio de asteroides

Reserva #547 (600fff1), E103 concluida em #545. Candidato frontend 39a766a4389affba7ae330e3702451ae74f0648c, branch test-spec-41-e104-espacial-jogabilidade-prep, base Develop 7738523. Esta entrega e parcial: nao foi integrada/publicada.

## Regra e decisao
P2 aprovada por Nicolas: preserva Develop e Preservar. Corrida (2 voltas, aneis na ordem), Asteroides (90 s, pontos de rocha), Coleta (90 s, cristais), inercia, laser, gravidade, respawn, modo solo/bots, regras de Copa, entradas e oito vagas ficam intactos. Turbo, sobrevivencia divergente, camera atras da nave e outros formatos da ficha ficam como propostas, nao substituem modos atuais. Acabamento, animacoes e desempenho das etapas E105-E110 nao foram antecipados.

Bug reproduzido: dois lasers no mesmo tick podiam atingir a rocha com raio zero, depois da destruicao, entregando 100 pontos indevidos. Agora ignora raio <= 0 na deteccao, sem impedir que o laser restante acerte fragmento vivo. Nao modifica pesos de dano, premios normais, contagem de voltas, colecionaveis, slots ou rede. Diff: 2 arquivos, 48 insercoes/1 remocao.

## Provas
- Antes da correcao, 2 novos testes vermelhos (pequena: 100/100 em vez de 100/0; grande: 20/100 em vez de 20/50). Depois 8/8 focais, segunda rocha viva pode quebrar; cristal simultaneo unico e anel fora da ordem nao avanca.
- Suite integral 1796/1796 com TZ=UTC. Primeira execucao em fuso local falhou apenas no teste XLSX preexistente de data UTC; sem modificar XLSX. Lint 0 erros/10 avisos existentes, tsc/Vite build (API relativa ficticia, sem conexao), orcamento manifest Space Run 637/208 KiB gzip, limites 1200/300, Gitleaks 0.
- Matriz 81/81 semente93: 3 setores x 3 modos x 3 dificuldades x 1/3/8 bots; sem numero invalido nem evento de rocha morta. Comparacao da serializacao final: 54/54 Corrida/Coleta byte identicas e 27/27 Asteroides iguais nas partidas normais dessa semente; casos de colisao simultanea focal comprovam a diferenca.
- Chromium/SwiftShader em motor real isolado: 4 vistas em 140 ticks, evento simultaneo testado no navegador (20/50), 3D/2D estado corrida SHA256 9f89f335429f5a979667c8ac1c578cf0756fdfdaa9e9cbd0e3a766d886d6a025 igual a E103; sem pageerror, arena dentro da tela e zero canvas apos destruir. [Desktop 3D](provas-e104-jogabilidade/desktop-corrida.png), [fallback 2D](provas-e104-jogabilidade/desktop-corrida-2d.png), [retrato Coleta](provas-e104-jogabilidade/mobile-coleta.png), [paisagem Asteroides](provas-e104-jogabilidade/landscape-asteroides.png).

Nao e teste fisico, de ranking ou de ambiente publicado. Reverter somente o pequeno diff dos dois arquivos se necessario; sem dados/DDL ou mudanca de save. Integrar com CI verde no nivel permitido e confirmar Develop antes de concluir E104.

## Retomada 31/12 18h49 BRT

Com nível 3 ativo, reaplicação exata do candidato 39a766a sobre Develop FE 2c2515c6 (após E112 e E096), dois blobs idênticos, sem conflitos nem alteração de outros jogos; 8/8 focais repetidos. Aguardando suíte geral/CI/revisão e publicação antes do aceite oficial. Nenhuma reimplementação ou mudança de modo.

FE #563, head 454c861cd3a24ff16ec716f56ad261758eefec95. Instalação pelo lockfile na nuvem falhou uma vez por timeout transitório do proxy do onnxruntime-node; repetição sem alterar dependências passou. Suite atual TZ=UTC 1824/1824, zero falhas. Codex sem apontamentos no head exato; aguardando CI e publicação. Não confundir com infra #563 (paridade integral).

## Publicacao verificada

FE #563 mesclado 96facd87208398259d905b3763704d2bb9abad48. Pipeline push 53044611805 falhou apenas na instalacao onnxruntime-node (timeout de rede); repeticao dos jobs falhos ficou toda verde, checkout exato e Deploy complete 19h05 BRT. Smoke publico 19h17: rota, app, Games e motorEspacial-Y7mjt4SA.js HTTP 200; novo guard de rocha com raio <= 0 confirmado no JavaScript entregue, antes da pontuacao. Sem acesso a sala autenticada ou dispositivo fisico.
