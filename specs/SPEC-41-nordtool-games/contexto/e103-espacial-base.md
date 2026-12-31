# E103 - Space Run: base, diagnostico e direcao de arte

Reserva [infra#536](https://github.com/nord-center-org/nord-center-infra-agent/pull/536), merge 8489bf4. Frontend Develop congelado em `802c8bb8c46e0bdeddfd9279be9985b742339ba7`; os modulos do Space Run sao identicos a `80da99f`. Decisao P2: preservar Develop e regras existentes. Esta entrega somente diagnostica, nao troca o motor, nao altera Copa ou outros jogos, nem executa DDL.

## Contrato a preservar

- ID espacial, nome Space Run, 1 a 8 vagas; Corrida, Asteroides e Coleta, nos tres setores Nebulosa, Cinturao e Sistema Binario. Motor puro 60 TPS, arena 32 x 18 com bordas conectadas, inercia, aceleracao/freio/giro, gravidade dos planetas, colisao e retorno da nave. Laser e bots por dificuldade permanecem.
- Corrida: dois circuitos de aneis na ordem, solo 75 s, multiplayer limite de 240 s e ordem de chegada. Asteroides/Coleta: 90 s; no solo 1500 pontos/25 cristais; demais por pontuacao. Preservar desempates, premios e regras de Copa, vagas e controles centralizados.
- Visual Three.js com HUD canvas e fallback 2D, sem alterar o estado da simulacao. Nenhuma nova integracao/servico/custo; propostas divergentes da ficha ficam para etapa/decisao adequada.

## Evidencias da base (31/12)

- Suite espacial existente: 5/5; matriz deterministica semente 93, 3 setores x 3 modos x 3 dificuldades x 1/3/8 bots = 81/81 partidas terminadas, sem estado nao finito. 27 corridas com todas as naves completando duas voltas (108 chegadas), 54 partidas dos demais modos. Nao substitui teste de input humano/rede.
- Motor real importado em harness Chromium/SwiftShader isolado, 140 ticks, quatro vistas (8/8/3/8 bots). 4/4 sem pageerror, arena dentro do viewport e zero canvas apos destruir. Corrida 3D/2D tem estado serializado byte-identico SHA256 `9f89f335429f5a979667c8ac1c578cf0756fdfdaa9e9cbd0e3a766d886d6a025`. Sem API real, sem autenticar, e nao representa FPS fisico.
- [PC 3D](provas-e103-base/desktop-corrida.png) 1280x800 (arena 1272x715.5); [fallback 2D](provas-e103-base/desktop-corrida-2d.png); [Coleta retrato](provas-e103-base/mobile-coleta.png) 390x740 (arena 382x214.875); [Asteroides paisagem](provas-e103-base/landscape-asteroides.png) 800x390. Inspecao visual: planetas e aneis reconheciveis, mas padrao de geometria simples e grande vazio no retrato; usar como comparativo, nao como aceite de acabamento.
- Reproducao isolada: dois lasers cruzam a mesma rocha grande r=1.1 no mesmo tick. Primeiro evento r=1.1 vale 20; segundo evento sobre tombstone r=0 vale 100 indevidos. Coleta simultanea gera um unico cristal/20 pontos; anel fora de ordem nao avanca. Conservar os dois ultimos comportamentos.

## Lacunas e direcao por etapa

1. E104: corrigir duplo premio por rocha destruida, mantendo a possibilidade de atingir um fragmento vivo; provar com teste de lasers coincidentes e regressao dos tres modos. Preservar regras existentes/P2; revisar ficha completa, nao criar modo divergente.
2. E105: planetas com atmosferas distintas, nebulosa procedural legivel e iluminacao do genero; perfil de qualidade e comparativo mesma semente, sem mudar gravidade nem colisao. E106: silhueta, materiais e modelos originais das naves/rochas/cristais/aneis, variedade real, clareza por setor, sem IP de terceiros.
3. E107: melhor aproveitamento do retrato, camera, animacoes e transicao; revisar dimensoes minimas quando container oculto e movimento visual em pausa (pontos de auditoria, ainda sem reproducao). Preservar visao global e a topologia da arena, sem cortar elementos essenciais.
4. E108: rastros, impactos e som original por evento com orcamento adaptativo, preservar clareza; verificar limite de fila dos efeitos quando evento em lote, sem influenciar simulacao. E109: revisar validacao do snapshot de espelho, 1/3/8 entradas, reconexao, sem quebrar Copa; E110: teste real de ordem de aneis/coleta sob carga de particulas, comparativo, metricas fisicas e aceite quando disponiveis.

A auditoria nao confirma regressao de Copa porque nao modificou nenhum arquivo executavel; cada lote posterior exige regressao de Copa e teste do aceite proprio. O teste fisico, rede real, performance e acabamento final ficam para suas etapas, nao sao declarados concluidos aqui.
