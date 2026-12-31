# E008 — Aparelhos de referência dos Games

Decisão P6 aprovada pelo Nicolas em 31/12/2026: para Android fraco, usar o aparelho Android mais antigo da família já disponível, sem comprar outro. A seleção de perfis fica fechada abaixo; o modelo/versão desse aparelho deve ser lido quando estiver disponível, sem inventar especificações. Esta etapa define os aparelhos, não declara medidas de FPS, temperatura, rede ou controle.

| Perfil de referência | Dispositivo | Evidência e limite |
|---|---|---|
| PC principal | Lugia, Windows 11 Home Single Language 10.0.26300; Intel Core i5-11400H (6/12), 25.521.610.752 bytes de RAM disponível ao sistema, GeForce GTX 1650 e Intel UHD, monitor 1920×1080. | Inventário local de CPU/GPU/RAM/SO em 31/12, Edge 159.0.4402.78. Não presume qual GPU o navegador seleciona: medir por sessão. |
| Android principal | POCO X7 Pro | Modelo da lista SPEC-41, sem aparelho conectado nesta sessão. Registrar versão Android/navegador/APK, memória, resolução física e modo de desempenho no primeiro ensaio. |
| Android fraco | Android mais antigo da família que ainda abra NordTool | P6 aprovada por recomendação; modelo físico, RAM, versão e navegador ainda não coletados. Não trocar por emulação ou inventar um modelo. Se não abrir, registrar o bloqueio/compatibilidade no E009 e no piloto. |
| Tablet | Samsung Galaxy Tab S10 FE+ | Modelo informado por Nicolas em contexto anterior; não medido nesta sessão. Registrar portrait/landscape, toque e controles no aparelho real. |
| iOS | Fora do conjunto atual | Incluir somente quando houver suporte e aparelho para reprodução, sem assumir paridade de APK Android. |

## Protocolo de ensaio que as etapas dependentes devem usar

- **Separar** três tipos de prova: PC físico; navegador simulado (viewport/CPU/rede); aparelho mobile físico. Uma não substitui outra.
- Antes de cada medição, anotar SHA do Develop/candidato, jogo/ID e seed, qualidade (perfil ou manual), dimensões, navegador/SO/APK, dispositivo de entrada e GPU realmente usada quando observável. Não publicar números de série nem identificadores pessoais.
- Usar 1920×1080 no PC, perfis lógicos 360×800 e 800×360 para regressão visual mobile, tablet retrato/paisagem conforme resolução real. A simulação valida legibilidade e overflow, mas não FPS/temperatura de hardware real.
- E009 registra as cinco capturas de cada jogo, tempo até jogar, RAM, rede, peso e render com semente repetível. Nas provas de unidade, registrar FPS no PC, FPS no celular e tamanho em bytes com definição da carga. Não preencher zero quando não medido; usar `pendente` com motivo. E006 mede latência física do controle com a versão assinada realmente instalada; sem relabel.
- Não há compra, alteração na configuração de hardware, login de terceiro, upload de ROM ou promoção para produção neste aceite.

**Aceite E008:** conjunto de aparelhos e regra de seleção do Android fraco decididos em P6, dados conferidos onde disponíveis, lacunas físicas declaradas para E009 e pilotos. O modelo exato do Android fraco deve ser registrado no ensaio; até lá não existe medição válida nesse perfil.
