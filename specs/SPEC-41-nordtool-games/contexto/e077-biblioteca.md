# E077 — Biblioteca e navegação (candidato)

Reserva #492 integrada. Frontend candidato 8b9a3735ecbc098eab18bf199c5b2fbe5afc9c9b, branch test-spec-41-e077-biblioteca-prep, base 73c8d93. Não publicado.

## Correções
- Diagnóstico reproduziu favorito da conta 7 permanecendo visível após troca para conta 8, sem GET da nova conta. Cache global não tinha dono. Agora cache por conta; legado sem dono não é copiado; GET/PUT são verificados contra conta da sessão, cancelam respostas antigas e serializam somente intenções locais sobre a lista do servidor. Pendências offline preservadas. Não altera backend nem promete CAS para mesma conta em abas/aparelhos simultâneos (PUT de lista inteira existente).
- Filtro de conexão local/offline após carregamento e sala online, combinado com gênero, jogadores, dimensão, favoritos e recentes. SNES online somente catálogo compartilhado; PS2 e ROM local não prometem sala. Permissões, catálogo de 31 visíveis + 2 ocultos e ações de download preservados. Não afirma que login/carga inicial sejam offline.
- Favoritos e recentes por conta; acesso Continuar ao menu do último jogo (ou ficha importada), sem afirmar restauração automática de save. Cards mostram faixa real de vagas, não rótulo fixo.
- Sem alterações em jogo, saves, ROMs, economia ou servidor.

## Evidência
17/17 testes focais, tsc0. GamesPage real Chromium com duas contas fictícias e API simulada: três tamanhos 390×844, 768×1024, 1280×800. Antes 3/3 reproduzem vazamento; depois 3/3 sem vazamento, GET nova conta e PUT somente conta8, conta7 intacta. Segundo ensaio 3/3 filtro composto gênero Cartas / 4 / sala online / recentes, abre jogo via ficha e via Continuar, sem overflow ou pageerror. Unitários cobrem importado compartilhado vs local, lote de alterações durante GET/PUT e reconexão offline. Revisão independente sem P1/P2. Gate lint/build/orçamento/1745 testes, Gitleaks zero.

## Pendências
Fila FE #496, integração/revisão CI e merge humano, smoke de Develop e teste real de PC, celular e tablet; não concluir pela simulação. Restauração de slots pertence a E036 e CAS concorrente entre aparelhos não é escopo resolvido aqui.
