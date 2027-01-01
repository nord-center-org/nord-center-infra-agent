# E349 — Viabilidade Web e decisão condicional Godot (prova parcial)

**Base publicada:** frontend Develop `0d3fdb0bf330e512583da35a7ed755d53850da74`, árvore `baa37df2d91670e6ba9b84d9e135b764d6abbebb`, CD 53215376008 verde. Reserva #900 integrada em `fbd0d01ee79fcb2061512be279fdb359ab9227bf`. Jogo candidato ID `caos` (referência histórica Fast and Furious), modo Fuga Policial, Cidade à noite, seed 93. Identidade própria, sem ativos externos.

## Método

Chromium 158.0.8127.0 headless com WebGL2 ANGLE SwiftShader (Vulkan software), Linux x86_64, 9 CPUs lógicas visíveis ao runner. Três perfis lógicos, uma vaga humana com entrada sintética versus uma humana e sete bots médios. Três repetições independentes por combinação, novas instâncias do navegador, 12 frames aquecidos e 60 frames medidos por ensaio. Sem áudio, rede externa, coleta de dados de usuários ou alterações no motor. Chamadas reais de `criarMotorCaos`, `iniciarRodada`, `passo`, `desenhar` e laço de 60 Hz `iniciarLaco`; seed aplicada somente à geração inicial; física segue motor. Medimos custo de CPU do passo e do envio do draw (não tempo exclusivo GPU), intervalos de quadros e draw calls reais por interceptação do WebGL2; heap JS aproximado, não RAM total. Não é uma partida completa nem teste de rede.

Os números abaixo são medianas das três repetições; P95 é a mediana do P95 de cada ensaio, não P95 global. FPS efetivo = 60 quadros / tempo observado; pode incluir compilação tardia, GC, agendamento e contenção do runner. As capturas são diagnóstico da base publicada, não aprovação visual.

| Perfil lógico | Vagas | Canvas px | FPS efetivo mediana [mín–máx] | P95 intervalo quadro (ms) | P95 passo (ms) | P95 envio WebGL (ms) | Draw calls mediana | Inicialização mediana (ms) | Heap JS aproximado (MB) | Maior intervalo (ms) |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| desktop | 1 | 1272×712 | 20.22 [15.66–24.63] | 52.8 | 0.3 | 4.6 | 30 | 68.4 | 19.3 | 1689.4 |
| desktop | 8 | 1272×712 | 12.78 [12.36–16.79] | 78.2 | 0.4 | 1.5 | 27 | 136.7 | 21.7 | 3541.0 |
| tablet | 1 | 1524×1140 | 12.90 [12.10–14.29] | 144.3 | 0.2 | 1.4 | 25 | 62.0 | 19.3 | 2784.5 |
| tablet | 8 | 1524×1140 | 9.66 [9.52–10.37] | 121.9 | 0.4 | 4.0 | 24 | 125.2 | 20.5 | 4270.2 |
| mobile | 1 | 764×1672 | 17.55 [15.61–17.73] | 74.7 | 0.2 | 1.4 | 22 | 50.8 | 19.3 | 2493.1 |
| mobile | 8 | 764×1672 | 12.90 [12.76–13.09] | 101.7 | 0.4 | 1.5 | 20 | 142.0 | 19.3 | 3033.0 |
| tablet-lowdpr | 8 | 1016×760 | 19.78 [19.07–40.17] | 32.3 | 0.6 | 4.3 | 27 | 166.8 | 20.5 | 2087.1 |
| mobile-lowdpr | 8 | 382×836 | 25.85 [25.85–26.64] | 21.6 | 0.6 | 2.7 | 20 | 127.1 | 19.3 | 1366.1 |

## Resultados

- 18 ensaios principais (1.080 quadros; 1960 passos medidos) e seis ensaios reduzindo DPR a 1 (360 quadros; 464 passos). Todos 24 sem pageerror, WebGL2 real por software, vagas vivas ao fim.
- Reduzindo apenas densidade de pixels, sem mudar o motor: tablet 8 vagas 9.66 → 19.78 FPS, celular 8 vagas 12.90 → 25.85. A amostra tem dispersão significativa; mostra sensibilidade à resolução no runner, não promessa de FPS.
- A física continua barata (P95 por passo abaixo de 1 ms na maioria dos ensaios; tablet DPR1 teve uma repetição a 1,6 ms). O gargalo observado é cadência de renderização/apresentação por software, com pausas longas. O ângulo da câmera atrás do carro deixa cenário muito escuro e o prédio ocupa grande parte da visão em algumas capturas: revisar E089/E091, não vender isso como polimento visual.
- Provas: [dados principais](provas-e349-web/resultados.json), [dados DPR1](provas-e349-web/mitigacao.json), [logs](provas-e349-web/execucao.txt), [logs mitigação](provas-e349-web/mitigacao.txt), [harness](provas-e349-web/benchmark.txt), [runner](provas-e349-web/runner.txt), [runner mitigação](provas-e349-web/runner-mitigacao.txt), [HTML](provas-e349-web/ensaio-html.txt), [Vite](provas-e349-web/vite.txt).
- Capturas reais do motor: [desktop 1](provas-e349-web/desktop-1.jpg), [desktop 8](provas-e349-web/desktop-8.jpg), [tablet 1](provas-e349-web/tablet-1.jpg), [tablet 8](provas-e349-web/tablet-8.jpg), [mobile 1](provas-e349-web/mobile-1.jpg), [mobile 8](provas-e349-web/mobile-8.jpg), [tablet DPR1](provas-e349-web/tablet-lowdpr-8.jpg), [mobile DPR1](provas-e349-web/mobile-lowdpr-8.jpg), [hashes](provas-e349-web/capturas.sha256).

## Custo, distribuição e decisão P9

| Caminho | Custo medido / impacto |
|---|---|
| Web atual | CPU por passo/envio WebGL e memória JS acima; execução no cliente. Nenhum serviço, conta, biblioteca ou pagamento novo para estes ensaios. Não é medição de fatura Railway nem custo total de produção. Reusa sala, saves, navegador e APK atuais. |
| Godot condicional | Sem instalar/exportar/build ou incorrer em custo. Não há FPS comparável medido, consumo, bytes ou custo de distribuição comprovados. Exigiria engine/exportação, ponte de sala/núcleo, IPC/controles e reconciliação de saves com testes próprios PC/Android/Web. Não presumir ganho nem estimar como preço. |

**Recomendação:** manter navegador primeiro conforme P9. O software rasterizador é deliberadamente limitado; uma queda abaixo da meta neste runner não prova insuficiência da GPU real. Não abrir E350–E353. Próximo ensaio: versão exata de Develop, PC Lugia, POCO X7 Pro, Android antigo e Tab S10 FE+ (E008), comparar DPR/presets e medir FPS/P95/temperatura, bytes de carga, 1/8 vagas pelo mesmo roteiro, após correções de luz/modelos/câmera E089–E092. Se a meta continuar falhando nos aparelhos reais após otimização, produzir comparação Godot controlada sob P9. Físico indisponível; E349 continua em andamento, nenhum incremento oficial por prova simulada.
