# Wilddraw — portão de qualidade de entrega (Q118–120)

## Regra
Uma questão só entra no contador de 120 após implementação e teste do aceite individual. Um documento, um cadastro de teste ou uma tela de exemplo não equivale a uma funcionalidade entregue. As decisões de monetização adiadas permanecem explícitas. Não há publicação em produção; o pacote integrado em Develop exige os 120 aceites locais, integração sem conflito, revisão cruzada e CI verde.

### Checklist por lote (Q118)
- Registrar pergunta e comportamento esperado, repositórios, dependências e commits exatos.
- Identificar efeitos em save, migrações, compatibilidade de replays, economia, segurança, entrada e telas.
- Verificar o diff contra a base e preservar outras frentes; sem mudanças manuais em cópia do usuário, sem apagar dados de QA.
- Rodar testes focados (incluindo negativos, concorrência e resposta perdida quando pertinentes); suíte canônica integral, TypeScript, lint e build sem erro.
- Em localhost: fluxo pelo menu real, desktop e mobile; tablet/landscape para interface responsiva. Teclado/toque/gamepad em navegador são provas simuladas; não substituir validação física.
- Para motor: comparar a mesma semente, paridade de versão/replay, pelo menos uma partida com desfecho, cada modalidade e seus próprios efeitos/dificuldade, mudança de capítulo, temporização e pausa sem regressão.
- Para arte: examinar captura e animação real; ausência de corte, flutuação, decalques desconectados, ruído visual e vazamento de recursos; medir perfis/tempo de quadro.
- Para rede: sessão real Java HTTP/WS, 1/2/4/8 vagas conforme modalidade, entrada segura, host, reconexão, bot temporário, transferência, perda/atraso e estado sem crédito duplicado.
- Para economia: PostgreSQL isolado, migrações em sequência, recusa de cliente desatualizado, reenvio idempotente, recibo, carteira e inventário; nenhuma conta ou saldo do usuário tocados.
- Guardar identificador/revisão de prova, resultados numéricos, falhas e itens físicos/externos que não foram verificados.
- Repetir o gate final com todas as dependências e o candidato a integração. Nenhuma exceção para um teste vermelho.

### Ordem de execução (Q119)
1. Campanha, capítulos, história, cenários, combate, poderes e progressão.
2. Save único, economia autoritativa, replay e reconciliação; não importar saldo local não validado.
3. Multiplayer seguro: sessão por conta, privacidade, retomar, grupos, modos competitivos e rankings.
4. Loja, inventário, serviços, trocas, mercado e proteção contra abuso.
5. Polimento transversal (avatar, texturas, partículas, áudio, interface e acessibilidade); perfis gráficos e controles.
6. QA final e entrega; extensões e monetização posteriores preservam as dependências.

A ordem permite ciclos pequenos independentes, nunca ignora um pré-requisito. Validar cada etapa antes de iniciar outra que dependa dela.

### Integração (Q120)
- Conferir worktrees, branch remota Develop e alterações já mescladas pela equipe. Não incluir arquivos sujos alheios ou duplicar outra frente.
- Reservar branches/PRs separados quando houver SQL, backend, frontend e documentação; integrar nessa ordem, com dependências e flags documentadas. Migrations precisam de revisão e backup compatível; não ativar recursos que dependam de conta, secret ou custo sem dono.
- Testar a árvore integrada localmente, anexar evidência e solicitar revisão independente. CI verde não substitui revisão de segurança/compatibilidade.
- Só fechar o lote após a confirmação do merge autorizado; se merge for nível 0, informar clique pendente. Não tentar outro caminho para contornar regra.
- Após integração, confirmar pipeline Railway e smoke em Develop sem acessar conta real sem autorização; registrar ambiente, SHA publicado e itens para validação física (Android, controle real, tablet, TV).
- Rollback: preservar dados/saves e permitir desabilitar flags; não promover para produção automaticamente.

## Estado desta preparação
Checklist de execução e prioridade (Q119) implementado e validado localmente. Q118 foi verificada no lote local mais recente; Q120 ainda depende da preparação e validação do candidato final. A matriz abaixo exige repetição dos gates pertinentes após concluir as questões de áudio e ajustar a base para integração.

## Verificação executável do registro
Em qualquer checkout da infra, sem depender de conta, segredo ou rede:
```sh
node --test scripts/features/validar-wilddraw-rodada2.test.mjs
node scripts/features/validar-wilddraw-rodada2.mjs
node scripts/features/validar-wilddraw-rodada2.mjs --entrega
```
O último comando retorna código 2 se faltar algum dos 120 aceites locais, mesmo que as outras funções estejam prontas. A contagem declarada deve coincidir com as 120 linhas únicas e explícitas de aceites; uma indicação vaga, linha duplicada, pergunta ausente ou alteração da decisão sobre monetização não passa. A saída 0 não substitui a revisão, os checks de aplicação e o click humano. A política de autonomia em Develop foi conferida em 29/12/2026: frontend, backend, SQL e infra estão no nível 0.

Para a integração final, a base canônica do frontend em 29/12 era 23d99ce: a origem do checkout WIP é um fork antigo. Não mesclar sua história em bloco. Selecionar apenas arquivos Wilddraw, reconciliar interfaces compartilhadas com as mudanças de plataforma da Helena e dividir em partes compiláveis de até 500 linhas, na ordem SQL → backend → frontend → infra. Conferir novamente as quatro bases antes de qualquer PR. O último pacote validado é bf7a412 / 70680fe / fe1ee50, com FE 2993/2993, build/lint e JDBC 9/9 para o mercado.

## Matriz local de QA — 29/12/2026, lote bf7a412 / 70680fe / fe1ee50
| Área | Evidência verificada | Resultado |
|---|---|---|
| Código FE | Suíte canônica (1605 + 175 + 661 + 552), TSC/Vite, lint dos arquivos alterados; 11 hashes idênticos entre fonte e QA | 2993/2993, build/lint verdes |
| Biomas, poderes e modos | 20 famílias e 220 perfis, habilidades e efeitos próprios, testes de mapas válidos, seis modalidades com simulação e premiação, replays terminais; provas individuais vinculadas a Q12–40, Q61–78 e Q81–98 | Cobertura automatizada e testes por item, sem regressão na suíte |
| Rede/salas | Q107 real HTTP/WS e PG: 2 navegadores, retoma tick 274→373, aliado preservado, outra sala recusada; Q118 host Canvas e 7 clientes WS distintos | 8 vagas; 9ª recusada; todos receberam quadro real tick 430, motor avançou a 532 |
| Save e rede irregular | Q106: PUT de metadados perdido, retomada em outro navegador e união offline; Q108/Q109: replay e carteira verificados e entrada/latência sem vantagem | Idempotência e isolamento confirmados nos cenários locais |
| Economia e ranking | DDL140–157 em PG isolado; Q56/Q57 JDBC 9/9, dois compradores concorrentes, venda/desmontagem e mercado/permuta pelo menu real, resposta perdida e retomada | Saldo/item únicos, taxas e privacidade corretas |
| Interface responsiva | Q56/Q57 desktop 1366×768 e mobile 390×844; Q118 tablet 800×1024 em quatro biomas, largura do documento 800 e dock inteiro; Q111 já verificou cinco tamanhos | Sem overflow nas provas, capturas inspecionadas |
| Controles e performance | Q116–117 testes e avaliações em navegador; Q118 forçou Canvas para reduzir carga da máquina; Q107 verificou WebGL/Canvas e controle em segunda tela | Fallback e perfis testados; não implica FPS físico ou APK validado |
| Falhas durante QA | Primeiros ensaios de oito vagas não concluíram por proxy e interrupção do envio de escolhas de upgrade sem tempo. Quarto ensaio confirmou as escolhas continuamente, todas as vagas e progresso real. | Correção do harness de teste; sem alteração de comportamento do jogo para forçar aprovação |
| Entrega | 4 testes do validador de registro; as perguntas Q79/Q80 e Q120 ainda pendentes, portanto --entrega não passa | Nenhuma publicação, nenhum merge fora da ordem ou produção |

Esta matriz reúne provas locais feitas por lote. O teste de oito vagas é um smoke real de transporte e motor em execução, não uma partida completa com oito pessoas. Dispositivos físicos (celular, tablet, controles e TV), estabilidade prolongada em cada dispositivo e a execução na base final integrada permanecem explicitamente por verificar. Não se anuncia o candidato como publicado antes de revisão/CI/merge e confirmação do pipeline de Develop.
