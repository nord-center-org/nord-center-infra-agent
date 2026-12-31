# E082 — Perfil e avatar (preparação parcial)

Reserva #497 integrada. FE 654c229d87b2730d8204f7807c5f83dcbdc97c69, test-spec-41-e082-perfil-prep, base canônica 73c8d93023fd3e17d6553ad85a02884641c6c6c0.

## Entrega verificada
- Cabeçalho da Central abre Meu perfil, nome completo, cor de fundo do avatar, corpo atual (mesma função avatarDaVaga que P1 e Copa), atalho oficial para editar avatar NordTool e seletor de jogo com vitórias, partidas e recorde.
- Dados vêm do endpoint de resumo filtrado por jogo, não da soma do histórico limitado. Valida inteiros não negativos e vitórias ≤ partidas, falha explícita sem inventar zero. Consultas abortáveis/no-store, seleção nova descarta a anterior. Avatar de outra conta nunca é exibido: id do titular conferido antes de render, fallback determinístico próprio, requisição abortada e diálogo remonta na troca.
- Chromium local API simulada 390×844 e 1280×800, contas QA7/QA8 distintas. Cartas 17 e 28 vitórias, azul e verde respectivamente. Kart atrasado não sobrepôs Cartas, HTTP503 não mostrou números antigos; mudança de conta com request pendente não reusou informações antigas. Sem overflow/pageerrors, apenas GETs. 3/3 focais, 1744/1744 regressão, lint 0 erros/10 avisos preexistentes, build/orçamento/Gitleaks0; revisão independente aprovada.

## Aceite restante
O modelo atual e a identidade são compartilhados, mas os motores usam apresentações diferentes e a partida pode congelar o fallback se iniciada antes da consulta. Não afirmar avatar cartoon Wilddraw universal nem equivalência pixel a pixel. Após integração integral 120/120, portar o modelo aprovado conservando dados da conta, validar todos os 33 jogos, identidade e equipamentos, incluindo hardware físico. Só concluir depois do PR de implementação e aceite. Sem edição automática de avatar, custo ou produção.