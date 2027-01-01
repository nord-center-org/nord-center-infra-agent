# E005 — Fallback das capas e selos sem substituir a arte publicada

Retoma a reserva E005 de Bento. Candidato histórico 6337728 previa fallback procedural, mas `CapaJogo.tsx` mudou no #525 com a capa e selo Recomp aprovados. A base atual 69a7525 e o pin #556 coincidem nos cinco arquivos tocados; os quatro restantes do candidato são aplicados byte a byte. Ajuste em CapaJogo mantém **exatamente** a imagem Wilddraw, a máscara/recorte e o selo Recomp dourado (`wilddraw-portal.jpg`, `recomp-gold.jpg`) em condição normal; em falha de arquivo, monta canvas autoral já existente, e texto no mesmo slot para cada selo. Outros cartões e menus 1945/Kart aplicam fallback sem substituir arquivos nem alterar o catálogo. Sem novas mídias, sem mudar pin integral, sem retirar capa aprovada ou declarar sua origem comprovada.

FE branch `57334d9` sobre 69a7525, 32 inserções/15 remoções, cinco arquivos, TSC e ESLint focais verdes. Chromium SwiftShader em 1280×800 e celular simulado 390×844: imagens reais Wilddraw e selo Recomp carregadas no estado normal (nenhum canvas substituto), interceptação 404 de recursos do player gerou canvas não vazio para Wilddraw/Kart/1945, fallback textual de ambos os selos, fallback no menu 1945 e na vitrine Kart com WebGL indisponível, zero pageerror nos dois perfis. Reexecutar testes/CI no head candidato atual, não prometer aparelho físico. Ainda não é aprovação de origem, não concluir E005.

## Ampliação de E005 — cache por SHA-256 e todos os cartões (31/12 23h03 BRT)

Candidato FE `79a716775c3f8127feb71b65ca07c020af9bee1f` sobre E005 procedência #591 `6cf8e7b`, preserva alteração anterior e agrega `arteComVersao` com mapa de SHA256 integral das 33 mídias ativas (31 capas e dois selos). Todos os consumidores de capa: biblioteca, entrada 1945, vitrine Kart e roleta/vinheta da Copa. CSS/render normal e bytes das imagens aprovadas não alterados; fallback original/canvas ou texto só em erro. URL desconhecida recusada, teste compara SHA de todos 33 arquivos reais com URL. Não versionar paths legados sem uso. Manifesto registra 33 cacheHash/fallback/carregamento/prova, **nenhuma promoção a comprovada**.

11/11 focais catálogo e 1882/1882 suíte UTC, TSC/lint focal verdes. Chromium 1280×800 e 390×844: 31/31 capas normais carregadas com ?v=SHA256, 31/31 canvas não vazio em 404, selo Recomp dourado e máscara Wilddraw intactos no normal, ambos selos textuais na falha, menus 1945/Kart (WebGL indisponível) e Copa, zero pageerror. Build --manifest API QA e scanner no checkout cumulativo: 48/48 paths/hash/bytes/consumidores iguais, 4.017.542 bytes, zero erros, 33 cache/fallback, diagnóstico mantido. Nenhuma mídia nova, não aprovar direitos/arte nem concluir E005. Após #591 integrada, confirmar head/merge-tree e teste atual antes PR.

## Head final — 31/12 23h07 BRT

`423cd6d8ea67cf2061ea76dc04c0e78e0124ccc0` sobre Develop `2adb281` (#591). Todos nove arquivos base iguais ao candidato anterior; árvore integral idêntica a `79a7167` (git diff --quiet). Diff 131 inserções/55 remoções em 9 arquivos. Reexecutados 11/11 focais, 1882/1882 suíte UTC, build/TSC --manifest e scanner: 48/48 registros/hashes/bytes/consumidores exatos, 33 com cacheHash/fallback, nenhuma aprovação RN-01. Prova WebGL/404 anterior vale para árvore integral idêntica; publicação aguarda CI/Codex e CD predecessor.


## Integração verificada
Frontend #592 mesclado em Develop (`41929872288e8bd25339c83efb9466fb9f0b7a0d`), CI e Codex exatos verdes, pipeline de push [53074240233](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53074240233) com seis jobs concluídos, inclusive CD Railway. Entrega parcial; E005 mantém pendências de proveniência/direitos, peso integral e gate.
