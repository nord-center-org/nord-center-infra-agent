# E105 — Space Run: luz, clima e atmosfera

Reserva #549, squash 252c682. Candidato frontend a049e04f75e186a3785f99988d19f55d2b2eb062, branch test-spec-41-e105-espacial-luz-prep, sobre E104 39a766a. Evidência parcial, não publicada.

## Alteração visual
- Cenário em espaço profundo: três nebulosas procedurais distintas por setor (FBM com sementes de arte 17/43/71), luz e recorte próprios, atmosfera suave no limbo dos planetas, sem imagem externa. A luz direcional e sombra dos planetas são visuais; colisões, raio físico e gravidade não mudam.
- NordRender com orçamento adaptativo, quatro perfis por aparelho, pós discreto e bloom nas qualidades altas; menor detalhe de gás e pós desligado na baixa. Preserva todos os objetos, percurso, HUD, simulação e fallback Canvas 2D. Contexto perdido oculta o 3D, render direto se o pós falhar; destruição encerra recursos e contexto. Não altera propulsão, rastro existente, regras ou áudio.
- 1 arquivo, 54 inserções/28 remoções. Não mexe no checkout ativo, não aciona serviços externos.

## Validação
- Suite integral 1796/1796, TZ UTC; lint 0 erros/10 avisos existentes; TSC e build Vite verdes; orçamento Space Run 648/219 KiB gzip (limites 1200/300); Gitleaks 0.
- Chromium/SwiftShader motor real isolado, semente 93, 140 ticks, 4/4 vistas e modos: hash Corrida 3D e 2D 9f89f335429f5a979667c8ac1c578cf0756fdfdaa9e9cbd0e3a766d886d6a025 igual à E104. Coleta e Asteroides preservados, teste de impacto simultâneo 20/50 passou. Sem pageerror/erros shader, arena inteira, zero canvas após destruir.
- Comparação mesma semente: [antes](provas-e104-jogabilidade/desktop-corrida.png) / [depois](provas-e105-luz/desktop-corrida.png), [Coleta retrato](provas-e105-luz/mobile-coleta.png), [Asteroides paisagem](provas-e105-luz/landscape-asteroides.png), [fallback 2D](provas-e105-luz/desktop-corrida-2d.png). Visuais conferidos.
- Perfis independentes (4 jogadores, mesma semente): [Baixa](provas-e105-luz/perfil-baixa.png) 81.748/520.000 pixels; Média 507.300/850.000; Alta 1.129.349/1.130.000; [Ultra](provas-e105-luz/perfil-ultra.png) 2.397.465/2.400.000; automático com 75 quadros sintéticos 45 ms reduziu para Baixa 93.203/520.000. Hash igual nos cinco, 3d ativo, gl.getError=0; nenhuma perda de elementos. Tempos locais de submissão do desenho não equivalem a FPS em aparelho físico.

Aceite formal mantém pendências: E104 integrada/publicada, revisão do código, validação Develop e FPS nos três aparelhos físicos. Sem DDL, conta ou custo. Não contabilizar E105 como concluída por prova simulada. Próximo candidato E106 pode encadear sobre este sem publicar antes das dependências.

## Promoção de candidato — 31/12 20h58 BRT

O candidato foi recuperado sem alterações de conteúdo: blob `c251d7b22745515b41f6979b51e11c695b842e7c`, base original E104 `bca3edbf65bedf91af9aa2d8ef2bf9a30de01444` idêntica ao Develop e ao candidato integral #556. PR FE #576, head `418ccdeba97def9145a9d2584b4e8f767bd7fdb7`. Registro histórico e capturas já presentes na infra; esta atualização documenta o PR de promoção, que segue aguardando CI, revisão e CD. E105 permanece em andamento; não há medição física.

## Publicação parcial — 31/12 21h09 BRT

FE #576 head `418ccdeba97def9145a9d2584b4e8f767bd7fdb7` com CI e revisão Codex exatos verdes; primeira tentativa do Pipeline 53058389614 falhou por conexão npm ci no Docker, rerun verde. Documentação 53058389707 e Limite 53058389576 verdes. Revalidação atual 1846/1846 testes UTC com base E018 e blob exato. Squash `e0eab1fe9bcb64518aab91f75342b4adf4936a4b`; Pipeline push 53059213830 completo verde, CD Railway. Lote visual publicado; E105 continua em andamento, FPS físico ainda não aferido. Não contabilizar como conclusão.
