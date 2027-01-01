# E137 — Pixel Shot: jogabilidade preservada e aplicação sem WebGL

Reserva #629 integrada `c5178855432014e9c07df2c87234b1136e6403d2`, E136 concluída. Candidato FE [#600](https://github.com/nord-center-org/nord-tool-frontend/pull/600) head `7e4f6418e06d38cfed6719b530674010ab7b96ef`, base `8805e7d7d758232a703452b6577f17650ba5cc9e`, dois arquivos modificados e novo renderizador 2D. Base dos dois blobs igual ao pin e nenhum conflito ou repin, lista de testes inalterada.

## Correção e P2
- E136 reproduziu falha fatal de criação WebGL. Agora NordRender comum, teto 1,13 Mpx, sem alterar tom da cena 3D até E138. Em falha inicial ou perda do contexto, a mesma simulação desenha em mapa 2D toda a arena, pedestais, bandeira, colina, atores/vida, direção e munição/tempo. Retorno WebGL preserva estado e inputs; sem novos assets ou dependências. Nomes de vaga sanitizados (homônimos preservados) e encaixe de rótulos, linhas-guia quando deslocados. Máscara de dano some quando passa a observar após derrota.
- Em primeira pessoa/privada viva, fallback não mostra atores, tiros ou bandeira carregada por alguém fora da visão conservadora (cone frontal e teste de visibilidade existente). Tela coletiva e observador derrotado preservam visão geral, igual ao motor vigente. Não é segurança autoritativa; não habilitar classificação online por este QA.
- P2: preservar 4 modos, solo, 3 mapas, quatro armas fictícias, recarga, colina, bandeira, respawn, slide/bunny hop e placar. Nova câmera/tela lateral, sobrevida/arena encolhendo, arma aleatória, meta de progressão, desafios semanais, novas regras de respawn e balanceamento ficam proposta. Sem alterar simulação. Sincronização, compensação de lag, troca por bot em desconexão e validação de comando/resultado no servidor E142/E143; materiais e identidade de mapa E138–139, câmera e animação E140. Não confundir esta correção de compatibilidade com arte final.

## Provas locais
12/12 focais (inclui mapa inteiro, oito rótulos agrupados e recusa de alvo escondido/fora da direção), 1897/1897 suíte UTC, tsc -b/lint. Motor real Chromium, 3 mapas × com/sem GPU, 390×844 touch simulado e 240 ticks ativos (giro, movimento, tiro e pulo), 3/3 pares de estado inicial/final idênticos; 18/18 resizes sem mudar estado, 3/3 perdas/restaurações sem mudança, 8 vagas, zero pageerror, buffer <=1,13 Mpx dentro da margem de arredondamento do teste. Falha da criação WebGL foi capturada e fallback real desenhou. Capturas após 240 ticks (o humano morreu e passou a observar; nomes separados) e uma da vista viva inicial. Sem rede, controle físico ou medição física de FPS. [Capturas](provas-e137-fallback/).

```text
templo True 8 vagas, 240 ticks ativos, 3 resizes iguais, teardown 94597 f6b3b71c38a48fbb9f7d6baf0ed815f891c26cad30ce05fbd0ef5a3b384eafd6
templo False 8 vagas, 240 ticks ativos, 3 resizes iguais, teardown 83812 568dec0709bf4cacc426e382a677bed95a4ab5e348cb0525e69aa0d21b145a3b
templo 3D/2D início e final idênticos; perda/recuperação preservou estado
fabrica True 8 vagas, 240 ticks ativos, 3 resizes iguais, teardown 92138 9a62c94c6d3d237bb9cb5a6425d7a5c027495b5fa1593dceaef8dd17d55afaf2
fabrica False 8 vagas, 240 ticks ativos, 3 resizes iguais, teardown 82557 5dad4dbbc995356de3ef93b6a0a5dd29badd3dac438e25c6ac96498687e72c67
fabrica 3D/2D início e final idênticos; perda/recuperação preservou estado
gelo True 8 vagas, 240 ticks ativos, 3 resizes iguais, teardown 94799 cc5da936eb4600d5bf5ecca016a1f1bd1f2c10e11d115994061dc2fbde1b44fb
gelo False 8 vagas, 240 ticks ativos, 3 resizes iguais, teardown 84686 49d65620c289fbe77b2761738c8684992801523d997eab577bf684ce876d0baa
gelo 3D/2D início e final idênticos; perda/recuperação preservou estado
0238df0cd5ab0f19ff2dc1b6eb1070d1a728efa1348118e0399b3725bc17655d  nordgames-cloud/e137-capturas/templo-fallback-inicio.png
```

FE #600 integrado em `2befd4344029f69c4b229e6f42297e8fb51c73e4`, revisão Codex no head exato sem apontamentos, Pipeline/limite/documentação verdes (documentação reexecutada após criação da branch de provas). CD Railway [53083584013](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53083584013) seis jobs verdes. 3 blobs integrados exatamente iguais aos validados: motor `516634c9efce031eb6dc791798f24c029890cc35`, mapa `f7d69ee6e2d6488dd33085678d6a2586bb769d40`, teste `79725cd186dc17f0d6847e3daa4ff61945fd33bb`. Nenhuma afirmação de entrega física/competitiva.
