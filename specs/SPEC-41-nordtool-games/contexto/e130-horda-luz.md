# E130 — Last Horde: luz, clima e bruma procedural

Reserva #633 integrada `dfe6a24de7177d7109c2663cffe8ddff544bbada`, E129 concluída. Candidato FE `4baa083e1030c15c6e15aa4b6c733c9a4bd488ab`, base atual `2befd4344029f69c4b229e6f42297e8fb51c73e4`; quatro arquivos. Árvore dos arquivos modificados idêntica ao ensaio anterior na base 8805e7d. Entrega parcial até medição física.

## Técnica
- Rua sob a lua: ambiente azul frio e lanterna quente; Bruma de lavoura: névoa púrpura mais densa, exterior recortado em âmbar, interior quente; Vigília de emergência: azul petróleo e acentos verde-água, lanterna fria. Exposição, cor, luz ambiente, lua, recorte e interior próprios; alternância suave no intervalo/onda, clarão limitado ao evento existente.
- FastNoiseLite reutilizado, 2 variantes determinísticas de bruma por cenário (128×64 RGBA, duas escalas FBm e borda transparente). Quatro faixas baixas fora da casa com deriva discreta, sem bloquear inimigos ou criar colisão. A camada some na Baixa; neblina de distância continua. Representação visual em camadas, não simulação 3D de volume real.
- NordRender comum, resolução dinâmica e perfil do aparelho, sombras de estrutura estática e contato procedural dos atores. Pós adaptativo comum (baixa sem pós, média cor/AA/leve vinheta, alta bloom discreto), sem foco desfocando perigo. Máximo de render 1,13 Mpx e shadow map 1024, HUD/2D 2 Mpx; contexto perdido retorna ao mapa tático e recupera 3D. Sem mexer na lógica, câmera, entradas, regras, saves ou RNG; geometria e materiais existentes conservados para E131, rig E132, efeitos E133. Nenhum asset distribuído novo, sem webcam, E005/RN01 preservados.

## Provas
13/13 focais (3 climas, densidade/clarão e máscaras determinísticas), base dos blobs conferida: CenaFpsHorda igual pin, MotorHorda e horda.test preservam as correções E129, pin histórico igual à base anterior; lista de testes não alterada.
Motor real Chromium em 2 perfis simulados, 8 vagas QA e seed1945, 180 ticks neutros. Fixture sintética controlada desloca a primeira vaga ao exterior, sem regra real alterada, para comparar cenário. Seis pares antes/depois: estado inicial e fixture idênticos, frames diferentes, 2/2 contexto perdido/recuperado no bairro, zero pageerror e teardown. Dois perfis explícitos adicionais (Baixa/Alta, paisagem) com estado idêntico e orçamento observado. [Capturas](provas-e130-luz/).
```text
bairro-desktop-antes.png 100014 1703b60347b4540254e8e8d8eb05944ae72b5a970060a9702f98919973e85f00
bairro desktop attrs [{'clima': None, 'qualidade': None, 'pixels': 988344}, {'clima': 'Rua sob a lua', 'qualidade': 'media', 'pixels': 849136}, {'clima': None, 'qualidade': None, 'pixels': 1007424}]
bairro-desktop-depois.png 156488 0e02b03ed7f93f97f0d9f023080f4fa6b6250ec438da184cd208afe358a200c0
bairro desktop estado igual e frame diferente
bairro-mobile-antes.png 116754 b356cc2307ab754c6b75723666c4894dad6a5f36ad6b4868e84cb69aa6ab8cf5
bairro mobile attrs [{'clima': None, 'qualidade': None, 'pixels': 356788}, {'clima': 'Rua sob a lua', 'qualidade': 'media', 'pixels': 498465}, {'clima': None, 'qualidade': None, 'pixels': 1277408}]
bairro-mobile-depois.png 152648 cc81e8e475b4a5126d0277381adc2c23441492fbe4a9102d6caa663c0cb0afcb
bairro mobile estado igual e frame diferente
fazenda-desktop-antes.png 103370 1ae33eb5040f337999b5621e6d5ee0840b4fd59bd6c9d9b7b272f5d17cc95d38
fazenda desktop attrs [{'clima': None, 'qualidade': None, 'pixels': 988344}, {'clima': 'Bruma de lavoura', 'qualidade': 'media', 'pixels': 849136}, {'clima': None, 'qualidade': None, 'pixels': 1007424}]
fazenda-desktop-depois.png 167714 26766eaad80aad184fcf848196bceac3f1e523c735625ed2632eb8cd2fb8bbe2
fazenda desktop estado igual e frame diferente
fazenda-mobile-antes.png 121219 e8a5822bf641de8e5f59b8e25d93e30c2f4accc72dcc13001688b9bdcf1081d5
fazenda mobile attrs [{'clima': None, 'qualidade': None, 'pixels': 356788}, {'clima': 'Bruma de lavoura', 'qualidade': 'media', 'pixels': 498465}, {'clima': None, 'qualidade': None, 'pixels': 1277408}]
fazenda-mobile-depois.png 162420 910aef20a1a24f60824537f256a263fe56b62abee8d5308b8ab5635eb70cf43c
fazenda mobile estado igual e frame diferente
hospital-desktop-antes.png 98791 de0ba1beaf37765e6532961ebae5a02f29e555effa1a4660527d04601f4ca4e2
hospital desktop attrs [{'clima': None, 'qualidade': None, 'pixels': 988344}, {'clima': 'Vigília de emergência', 'qualidade': 'media', 'pixels': 849136}, {'clima': None, 'qualidade': None, 'pixels': 1007424}]
hospital-desktop-depois.png 159690 a517792954842e418d0c80332301a3499ec148396bd44a70fd5cb997c0e0beec
hospital desktop estado igual e frame diferente
hospital-mobile-antes.png 117720 6d3adc2d8946a36f93658eacd40187cc83ee0ec30b49e236cc05bbb907b9c5b9
hospital mobile attrs [{'clima': None, 'qualidade': None, 'pixels': 356788}, {'clima': 'Vigília de emergência', 'qualidade': 'media', 'pixels': 498465}, {'clima': None, 'qualidade': None, 'pixels': 1277408}]
hospital-mobile-depois.png 156965 2f0c7b85720d8d427890b9f6f07c31ee6eeeba99c6eb03b84f889997e2a73c8d
hospital mobile estado igual e frame diferente
baixa [{'clima': None, 'qualidade': None, 'pixels': 955000}, {'clima': 'Bruma de lavoura', 'qualidade': 'baixa', 'pixels': 319352}, {'clima': None, 'qualidade': None, 'pixels': 1277408}]
alta [{'clima': None, 'qualidade': None, 'pixels': 955000}, {'clima': 'Bruma de lavoura', 'qualidade': 'alta', 'pixels': 718542}, {'clima': None, 'qualidade': None, 'pixels': 1277408}]
2/2 perfis explícitos, estado igual, zero pageerror
```

Suíte final 1898/1898 UTC, `tsc -b` e lint focais verdes na árvore atual (referência E137 já integrada); 4 blobs locais/remotos idênticos. FE [#601](https://github.com/nord-center-org/nord-tool-frontend/pull/601) integrado em `5f7688ee8f8038ac64304ba24da172115e8597d3`, CI/Codex exatos verdes e CD Railway [53084926100](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53084926100) seis jobs verdes. Quatro blobs integrados iguais aos validados. Pendente medir FPS nos três aparelhos físicos. Capturas não representam modelos finais; ainda há superfícies/figuras geométricas e identidade arquitetônica a refinar em E131, sem prometer acabamento final. 
