# E087 - Corridas e cidade: base, regras congeladas e direção

Base: frontend Develop `73c8d93023fd3e17d6553ad85a02884641c6c6c0` (após Kart Natal #494). Reserva infra #500. A ficha histórica da SPEC usa “Fast and Furious”; preservar ID estável `caos`, nome oficial do catálogo e identidade própria, sem marcas ou personagens de franquia. Esta unidade é diagnóstico, não altera regras nem publica o jogo.

## Regras congeladas

- 1–8 vagas; Centro, Porto e Cidade à noite. Cidade procedural em grade de 7×7 quadras, ruas de largura 10, praças abertas e prédios sólidos. Aceleração automática, esquerda/direita viram, baixo freia/ré, A nitro com recarga, B freio de mão/drift; pausa na plataforma. Preservar teclado, toque e controles existentes.
- Fuga Policial: estrelas a cada 30 segundos, novas viaturas, prisão quando parado junto de polícia por 2,5 s; solo sobrevive 120 s, sala 180 s com pontos pelo tempo livre e bônus de sobrevivência.
- Entrega Expressa: recolhe pacote ao passar e entrega no destino, pontos por rapidez; solo seis entregas em 180 s, sala por pontos e entregas.
- Derby de Demolição: colisão reduz lataria, vence último carro (ou maior lataria ao prazo; empate possível). Solo seis sucatas em 120 s.
- Corrida de Rua: oito postos ordenados; solo cumpre meta temporal; sala aguarda últimas chegadas ou prazo após a primeira. Pontuação e término únicos mantidos para Copa.
- Não alterar IDs, saves, sala, pontuação comum nem reintroduzir fim prematuro de rodada. Divergências de jogabilidade seguem a P2 registrada; melhorias de arte não alteram colisão.

## Provas reproduzíveis da base

- Node: `node --experimental-strip-types --test src/react-app/utils/games/caos.test.ts src/react-app/utils/games/copa.test.ts` — 13/13 (6 Caos, 7 Copa), incluindo término e pontuação, entrega, prédio sólido, fuga, derby, oito vagas e modos válidos na Copa.
- Ensaio puro com `novaPartidaCaos`, `passoCaos` e `pontosCaos` do módulo `src/react-app/utils/games/caos.ts`: produto das 3 cidades, 4 modos, 1/2/4/8 vagas, fácil/médio/difícil, semente 93; repetição adicional semente 401 nas oito vagas. Para cada caso, entrada neutra dos bots, até 18.000 ticks a 60 Hz, verificar coordenadas/velocidade/ângulo/nitro/lataria finitos e pontos finitos com comprimento igual às vagas, centro do carro ativo fora de todos os prédios (todos os ticks em oito vagas, a cada 30 nos demais).
- 180/180 partidas terminaram; nenhuma inválida, nenhum centro de carro dentro de prédio nas amostras. 45/45 corridas alcançaram o oitavo posto (36/36 multiplayer); 45/45 Entregas tiveram pelo menos uma entrega. Isto não demonstra ausência de interseção por toda a geometria nem equivalência online.
- Chromium/WebGL (software, semente 93), motor real: 12 combinações desktop 960×540, duas vagas; quatro modos Noite em 390×844, oito vagas. Render nos ticks 135 e 270, sem pageerror; 14/16 pares de capturas mudaram. Dois pares Fuga Centro/Noite com duas vagas repetiram hash mesmo com ticks avançados: investigar visual/câmera no E091, não afirmar animação aprovada. Sem FPS ou aparelho físico.

## Lacunas para as próximas unidades

- Entrega solo: nas nove combinações cidade/dificuldade com semente 93, bots fizeram 3–4 entregas em 180 s em vez de seis. Corrida solo: todas as nove chegaram ao oitavo posto, mas após o limite de vitória. São derrotas legítimas pela regra atual, sinal de balanceamento a investigar em E088 (não mascarar vitória ou baixar metas sem prova). Fuga e Derby permitem derrota/empate; não contar vencedor ausente como falha por si só.
- E088/E093: colisão adversarial reproduzível apesar da varredura sem falhas: na semente 93, Corrida Centro, quatro carros humanos, colocar junto à lateral x0 do primeiro prédio em x = x0 - 1 - 0,1*i, z = centro da face, ângulo PI/2 e velocidade zero; um tick neutro empurra dois centros para dentro da construção (x=5,5375 e 5,00625; x0=5). A resolução carro-carro ocorre depois da resolução com prédios; corrigir e testar contato entre carros e paredes/limites sem modificar pontuação.
- E089: preset noturno com iluminação legível, neon original, rua molhada (material/roughness e reflexo com fallback por qualidade), chuva opcional. A base usa céu/fog e luz simples, não tem sombras/reflexos trabalhados. Medir antes/depois mesma semente, três aparelhos; não confundir software com Android.
- E090: modelagem de silhuetas próprias da cidade, carros e fachadas; Centro com cruzamentos, Porto com guindastes/água, Noite com letreiros luminosos. Hoje prédios são caixas simples e a diferenciação é sobretudo cor. LOD/instancing, orçamento e procedência original; RN01/E005 antes de distribuir ativos.
- E091: câmara de perseguição 55° atualmente fixa em FOV e sem tratamento explícito de oclusão por prédio; suavizar guinada e antecipação, nitro com FOV moderado, tremor reduzível, rodas/suspensão reagindo ao estado real. Reproduzir os dois pares Fuga estáticos antes e depois.
- E092–E094: nitro/drift/impactos/sirene originais, leitura sem poluição, multitap/online e 8 vagas sem atravessar prédios; medir custo real no Android e obter aceite visual de Nicolas. Nada desses aceites é fechado nesta unidade.

**Direção de arte:** madrugada urbana autoral, asfalto com contraste molhado, neon recortando volumes, carros com silhueta própria e sinais de dano, Porto com identidade de cais e Centro com quadras coerentes. Manter legibilidade da rota e dos perseguidores desde o celular e sem copiar franquias.
