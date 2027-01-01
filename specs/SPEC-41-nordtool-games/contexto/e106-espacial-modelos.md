# E106 — Space Run: materiais e modelos

Reserva #551, squash 0c3d570. Candidato frontend 2acbd2eaa1ee94b7dd1b2ee2ce8f53766889cf59, branch test-spec-41-e106-espacial-modelos-prep, sobre E105 a049e04. Evidência parcial, não publicada.

## Alteração visual
- Naves de fuselagem curva modelada em oito seções, asa dupla, motor, cabine e respiradores; preserva a identificação por cor e decal do jogador. Metal escovado e pedra com mapas procedurais de normal e rugosidade da biblioteca compartilhada, semente por setor, 128 px, 5 texturas compartilhadas por cena com mipmaps e descarte no encerramento. Origem: geometria e algoritmo autorais no próprio repositório, sem ativos externos.
- Planetas gasosos com turbulência e faixas distintas; os rochosos têm continentes, nuvens e calotas procedurais, mapas 256x128, atmosfera da E105 preservada. Asteroides têm três silhuetas orgânicas, veios integrados e materiais de pedra, sem alterar raio ou física.
- 1 arquivo, 62 inserções/24 remoções. Sem custo, serviço externo ou alteração da jogabilidade, efeitos de propulsão ou áudio.

## Validação
- Suite integral 1796/1796 UTC, lint 0 erros/10 avisos existentes, TSC, Vite build e Gitleaks 0. Orçamento Space Run 650/221 KiB gzip (limite 1200/300, +2/+2 ante E105).
- Motor real isolado Chromium, semente 93, 140 ticks, quatro cenários: hash Corrida 3D/2D 9f89f335429f5a979667c8ac1c578cf0756fdfdaa9e9cbd0e3a766d886d6a025 igual E104/E105, Coleta 08d0e460 e Asteroides 1a49f37a; pontuação simultânea 20/50 validada. Zero pageerrors/erros shader, nenhum recorte do campo, zero canvas após destruir.
- [Antes E105](provas-e105-luz/desktop-corrida.png) / [depois E106](provas-e106-modelos/desktop-corrida.png), [Coleta retrato](provas-e106-modelos/mobile-coleta.png), [Asteroides paisagem](provas-e106-modelos/landscape-asteroides.png), [fallback 2D](provas-e106-modelos/desktop-corrida-2d.png). Capturas conferidas.
- Perfis 5/5: [Baixa](provas-e106-modelos/perfil-baixa.png) 81.748/520.000 pixels, Média 507.300/850.000, Alta 1.129.349/1.130.000, [Ultra](provas-e106-modelos/perfil-ultra.png) 2.397.465/2.400.000, automático baixa 93.203/520.000 após dt sintético. Hash de estado igual, gl.getError=0, limpeza dos canvas. Não equivale ao benchmark físico.

Aceite formal depende de E104/E105, revisão/merge autorizado, Develop e validação de desempenho nos aparelhos físicos. Não contabilizar como concluída ou publicada.

## Recuperação para promoção parcial — 31/12 21h05 BRT

CenaSpaceRun.ts da E106 recuperada exatamente (blob `ca37a7006e760d24536e3f5db958d40cca906935`), sobre o blob E105 `c251d7b22745515b41f6979b51e11c695b842e7c` já integrado em `e0eab1fe9bcb64518aab91f75342b4adf4936a4b`. O candidato integral #556 não alterou o blob inicial da E104; não se altera seu pin. Promoção somente após CD anterior, CI e revisão exata, mantendo E106 parcial até E105/aceites finais. Capturas e procedência acima foram preservadas, nenhuma nova imagem externa.

## Publicação parcial — 31/12 21h17 BRT

FE #577 head `93ebec28ee0faea558aa42573bf795adf7f9d234`, Pipeline 53059481687, Documentação 53059481647, Limite 53059481643 e Codex exatos verdes. Squash `ea289c5b9eea53d692c54cdb7dcce321f9113175`; Pipeline push 53060209018 completo verde, CD Railway. Lote de materiais e modelos publicado, sem alteração de regra ou física. E106 segue em andamento por dependência/aceite físico; não contabilizar oficialmente como concluída.
