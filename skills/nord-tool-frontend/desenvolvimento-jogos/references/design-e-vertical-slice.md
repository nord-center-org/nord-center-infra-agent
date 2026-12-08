# Game design e corte vertical

## Do conceito ao que dá vontade de repetir

- **Pilares:** escreva dois ou três critérios que excluam ideias (“decisão legível em segundos”, “diversão com dois jogadores no sofá”). Um conceito precisa dizer quem joga, sessão típica e atividade, não só gênero e referências.
- **Ciclo em três escalas:** segundos para observar → escolher → agir → receber resposta; minutos para completar uma tarefa/fase; sessões para dominar, experimentar ou desbloquear. O último ciclo é opcional; não compense um primeiro ciclo fraco com recompensas.
- **Mapa de regras:** separe objetivos, restrições, custo de erro e feedback visível/sonoro. Teste ambiguidades (“o mesmo item pode ser coletado por dois?”), estados extremos, retorno a uma partida e desistência. Feedback distingue intenção recebida, ação aplicada, falha e recuperação.
- **Onboarding:** ensine com uma situação segura, demonstre apenas a próxima ação e reteste sem dar instrução oral. Exiba controles do dispositivo detectado, com alternativa manual; não esconda ajuda atrás de vencer a primeira fase.
- **Dificuldade:** troque uma variável por vez (tempo, densidade, complexidade, recuperação), use percentis de amostra com tamanho declarado e observe desistências. Diferencie desafio interessante de tarefa ilegível, input impreciso ou dependência de reflexo. Crie assistências coerentes com o modo, sem degradar acesso ao jogo completo.

## Exemplo: “Faróis de Papel”, jogo original de entrega em 2D

Hipótese: duplas casuais entendem as funções e completam pelo menos uma entrega em poucos minutos sem ajuda. Web responsiva, solo e coop local; sem conta, sem placar online, sem pedir câmera, microfone ou rede.

Corte vertical:
1. Tela de entrada com “Jogar solo”, “Jogar em dupla” e “Controles”. Solo usa setas/WASD; dupla aceita dois controles ou pares de teclas confirmados no aparelho; touch solo tem direção e ação simultâneas. Dupla touch no mesmo aparelho fica fora até provar espaço e legibilidade.
2. Sala de treino sem cronômetro punitivo: pegar o pacote, ver seta/símbolo da estação e entregar. Depois, uma rodada de três entregas com caminho alternativo; perder reinicia a rodada, não as opções.
3. Apresentação responde ao pedido no mesmo frame visual alcançável, sinaliza coleta e entrega sem depender da cor, e mostra o placar após a rodada. Pausa acessível a partir de todos os estados jogáveis. Troca de foco limpa controles e pausa.
4. Simule entrada e saída sem duplicar efeitos. Caso dois personagens tentem pegar o mesmo pacote no mesmo tick, resolva pela regra declarada (obter uma vez, desempate fixo), não pela ordem acidental de eventos do navegador.
5. Saídas verificáveis: build servido por HTTP, screenshot da tela inicial e da rodada em duas larguras, tabela de resultado de três dispositivos e replay de uma vitória e uma falha. O teste de desempate roda sem render.
6. Critérios iniciais para um piloto (não benchmark universal): primeira ação útil em até 30 s, pelo menos 4 de 5 pessoas completam a primeira entrega sem o moderador, nenhuma sessão alvo com input permanente após troca de foco. Registre qualidade e contexto individuais; amostra pequena orienta revisão, não comprova retenção.
7. Decisão após piloto: mantenha a mecânica se o jogador souber dizer o que faria diferente na próxima rodada. Se entender a regra mas errar pelo controle, ajuste touch/feedback; se não entender o objetivo, mude sinalização; se completar sem querer repetir, revise a escolha central antes de adicionar conteúdo.

## Critérios para protótipo, slice e lançamento

| Estágio | Decisão que se quer tomar | Evidência |
|---|---|---|
| Protótipo | Vale a pena investir na mecânica e na tecnologia? | Um cenário descartável e teste da maior incerteza. |
| Corte vertical | A experiência e a cadeia de entrega funcionam juntas? | Ciclo completo em build representativo, métrica e direitos dos ativos. |
| Produção | Cada lote de conteúdo agrega variação sem regressão? | Esquema/versionamento de conteúdo, caso de pior desempenho e teste repetível. |
| Pronto para subir | O destino instala/abre, roda e mantém progresso? | Smoke na entrada real, QA por plataforma, créditos, pacote final e reversão. |

Peça a pessoas compatíveis com o público para jogar sem condução, com autorização de observação. Perguntas úteis: “O que você achou que ia acontecer?”, “O que você tentaria agora?”, “O que faria repetir a rodada?”. Compare o comportamento observado, não só se disseram que gostaram. Não use cliques isolados como retenção nem atribua causalidade a comparações com amostra pequena.
