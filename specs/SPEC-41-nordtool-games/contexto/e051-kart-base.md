# E051 — Nord Kart Deluxe: base e direção

**Estado:** preparação técnica; não é aceite concluído nem publicação. Base frontend Develop 73c8d93, incluindo o merge Natal #494. Preservar trabalho da Helena e da Copa.

## Regras congeladas
- ID kart; 1–8 vagas. GP de três voltas, Arena de Balões e Copa existente; solo/bots, multitap e sala conforme contrato.
- GP: ordem de chegada real, pontos 10/8/6/5/4/3/2/1. Arena: três balões, alvos no solo. Drift, turbo em níveis, itens e colisões de altura preservados.
- Oito pistas: Verde, Deserto, Neon, Praia, Neve, Vulcão, Doces, Espaço. Cinco modelos e seus atributos não mudam.
- Controles existentes teclado, toque, controle e celular. Não alterar catálogo, saves, espelho natal-v2 ou Copa.

## Diagnóstico e correção
Na matriz semente 93, oito bots, oito pistas e três dificuldades, 23/24 provas chegaram com todos; Neon/médio encerrou aos 5.793 passos, com dois bots ainda na terceira volta. Causa: limite de 15 segundos após primeiro cruzamento.

GP exclusivamente de bots ainda incompleto ao atingir prazo original estende até 45 segundos após primeira chegada. Continua simulação normal, sem fabricar voltas/tempos/posições. No limite máximo, encerra com DNF verdadeiro. Com humanos, preserva prazo original e finalização quando todos os humanos chegam.

## Evidência local
- Matriz 72 corridas (8 pistas × 3 dificuldades × sementes 93, 146, 2026), oito bots por corrida: 576/576 cruzamentos reais, zero DNF.
- Regressão hashes de geometria/replays das oito pistas do Natal, incluindo curvas e colisão vertical, preservada. Focais 3/3: janela limitada, encerramento humano, equivalência.
- Não afirmar medição térmica, rede física ou 8 aparelhos físicos. Copa e integração Develop precisam repetir no head de publicação; autonomia e fila frontend #496 permanecem.

## Direção artística e pendências
Kart party 3D original: silhuetas legíveis, pista com microtextura e resposta à luz, entardecer com exposição consistente, cenário reconhecível por pista. Preservar geometrias, volumes, túnel, saltos, itens e colisões de Natal. E053–E056 refinam iluminação/clima, materiais/modelos, movimento/câmera, som/efeitos sem modificar regras ou hitboxes. E052 compara ficha completa e P2 antes de alterar modo/controle; E057–E058 exigem entrada real, replay/latência/temperatura e aprovação visual Nicolas.

Integrar E051 por revisão e CI no head correto; só então registrar aceite no painel.