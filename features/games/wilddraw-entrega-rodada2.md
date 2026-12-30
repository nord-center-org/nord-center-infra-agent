# Wilddraw — portão de entrega da rodada 2 (Q120)

Estado: preparação local em 29/12/2026. Não é publicação, aprovação ou autorização de merge. A ordem de Nicolas é finalizar as 120 respostas, validar o lote inteiro e só então integrar ao Develop. Produção fora do escopo.

## Bases e escopo

| Repositório | Base Develop consultada | Candidato local |
| --- | --- | --- |
| SQL | 877018afffe0a9779517afab10b617c040e9b7d9 | fe1ee50, migrações 140–157 (rever conflitos antes de publicar) |
| Backend | cf03bc47ab9b205202903364685a6074451e0dd7 | 70680fe + reconciliação da moderação canônica |
| Frontend | 23d99ce94dc3dcac37f5635f57505bd90c1172ce | 7b7d377 + reconciliação do catálogo, suíte, dependências e novidades |
| Infra | 399f3cad91ca7d76d41e8e9d45f0ab7c347d75b5 | e4a9f26 + comprovações de áudio e entrega |

As bases devem ser consultadas novamente imediatamente antes de cada PR; não fazer push de históricos divergentes, substituir trabalho de outros agentes ou editar a pasta ativa do proprietário. O candidato consolidado não é um único PR: o limite SPEC-01 e a política de autonomia nível 0 prevalecem.

## Evidências e gates

- [ ] Registro das 120 respostas com aceites individuais; nenhuma parcial apresentada como concluída. Q58 foi adiada expressamente.
- [ ] Diffs limitados ao Wilddraw e infraestrutura indispensável, sem Android/Kart/Helena, e comparação de arquivos do candidato; escanear segredos e vulnerabilidades.
- [ ] SQL: DDL 140–157 não colidem com Develop; aplicação na ordem numa base PostgreSQL isolada, invariantes e idempotência; conferir pré-requisito de backup, sem acesso a base real. Se bloqueado, registrar antes de qualquer migração.
- [ ] Backend: compilar/testar com a versão da plataforma, preservar moderação/sala e versões de tokens, simuladores congelados e flags desligadas; testes JDBC, HTTP e WS em QA isolada.
- [ ] Frontend: build, suíte registrada unindo canônica e local em TZ=UTC, lint e limites; testar integração, offline, carregamento, save, partidas, controle e recuperação. Nenhum dado real de conta.
- [ ] Revisar critérios da matriz [de qualidade](wilddraw-portao-qualidade-rodada2.md), distinguir browser de aparelhos físicos; nenhum atalho que desative proteção.
- [ ] Dividir mudanças em partes funcionais compiláveis dentro do limite de linhas da SPEC-01; dependências antes do consumidor; cada parte com gate e revisão cruzada; não usar a branch de testes como PR gigante. Mãe recebe partes e só depois abre PR para Develop.
- [ ] Ordem das mães: SQL → backend → frontend → infra. Merge nível 0 por humano; não fazer merge por outro mecanismo ou em nome dele. CI verde da cabeça efetiva e sem achados bloqueantes.
- [ ] Após merges, verificar a publicação Railway Develop, rodar smoke de navegação, partida e controles; recurso autoritativo só após configuração explicitamente autorizada. Reversão por versão/flag, sem apagar saves, dados, carteiras ou moedas.
- [ ] Comunicar PRs, SHA, evidência local, estado do deploy, link para teste e limites físicos honestamente. Não alegar 120/120 publicado antes da validação real. Depois retomar fila unificada de 320 com Helena; a cada sete etapas verificadas, reportar conjunto.

## Áudio autorizado

Composição local original foi escolhida por Nicolas em 29/12 às 16:41 BRT. Há três faixas originais de 32 compassos (hub, combate, chefe) e banco de 372 efeitos; WAV determinístico, sem amostras externas. Reprodução, transição e controles foram verificados via WebAudio real de navegador, não avaliação auditiva de alto-falantes físicos.

## Evidencias da integracao local (30/12, 14h10 BRT)

- Q79/Q80 validados: FE 7b7d377, QA 2995/2995 em TZ UTC, build e navegador; ledger 4839ee2 declara 119/120, somente Q120 pendente.
- Frontend canônico tsc/Vite concluído com API exclusivamente local. Primeira suíte canônica 3028 testes, 3025 passou, 3 falhas: atlas original e guardiões legados de Surto/Selo. Correção preserva comportamento do Develop sem mudar replay oficial V3; teste do atlas exige caminho e SHA específicos (não libera assets de terceiros). 23/23 focais passaram. Repetir suíte e build no candidato corrigido.
- Backend canônico compila com Java release 21 (JBR25 local): atualização Jakarta/Jackson3 scoped, parsing estrito de JSON, Mockito explícito; 152 testes focais, 132 executados sem falha, 20 opt-in isolados pulados. Catálogos e replays pinados preservados byte por byte, regra LF no .gitattributes. Verificação completa e QA PostgreSQL ainda pendentes; CI runtime Java21 separado.
- SQL candidato criado da base exata 877018a; 18 DDL, filelist ordenado. PRs SQL #140/#141 usam DDL129/130, não conflitam. Proteção transacional de reaplicação com ledger por migração, sem alteração de dados reais. Teste inicial confirmou rollback da migração 153; revalidar 18 x2 numa base sintética isolada e provar versão mais nova preservada. Backup #130 continua aberto: nenhum deploy de DDL antes de restauração recuperável comprovada.
- Plano de integração: candidato contém 55.447 linhas contadas no frontend (mínimo teórico 111 partes), 11.051 backend (mínimo 23), 1.122 SQL (mínimo 3), sem MD/test/binários. Não subir candidato como PR gigante. Organizar módulos de dependência/ativos gerados e extrair alterações funcionais dos arquivos >500; exceção mecânica só para geração reproduzível, com comando, nunca código manual. Usar branch mãe versionada inédita após conferir o registro da feature; cada parte revisada e CI verde, Squash segundo autonomia. Não publicar Wilddraw incompleto. #452 avatar separado deve ser preservado; não apagar alterações concorrentes.
### Checagem 14h21 BRT

- Candidato FE final: 3028/3028 testes (1634+175+657+562) e build final Vite concluídos; zero falhas. Última verificação de navegador e lint em execução. Build alerta sobre chunks grandes; não alegar orçamento/FPS de aparelho físico.
- Backend: `mvn verify` completo, 1413/1413 testes sem falhas/erros/skips e JaCoCo passou (JBR25 compilando release 21). Suíte focal 132 efetivamente executados, 20 opt-in pulados. Três testes JDBC/HTTP em PostgreSQL17 isolado novo, sem skips, todos verdes: comércio/taxas/identidade, economia e retomada, save/lease/concorrrência; Jackson3 preserva payloads e pins.
- SQL: PostgreSQL17 isolado `wilddraw_release_qa`, 18 migrações duas vezes, ledger idempotente e versão V4 preservada. PGlite repetiu o mesmo cenário; nenhum banco real tocado. 3 partes locais (437, 361, 324 linhas) b068860, 597ac8d e ec6d12c reproduzem exatamente árvore candidata, ainda não publicadas. Backup #130 requer comprovação antes de migrar Develop.
- Catálogo V3 gerado novamente por `node scripts/wilddraw-catalogo-economia-v3.ts <saida>` (70 fichas, 20 receitas); SHA256 idêntico ao pin 54f286c095decb552527e24782a42be5276fb696f6583cb72f4525859ffeec39. Artefato gerado pode ter parte mecânica documentada sem alterar regras/pins.
### Aceite local 14h50 BRT (30/12)

- FE final **791d941**: 3028/3028 novamente, build local concluido, lint 0 erros e 22 avisos, Gitleaks sem achados. Backend final **9087c8c**: 1413/1413 novamente; JAR anterior causou falha de empacotamento (movido como reserva), pacote e cobertura JaCoCo verificados com a mesma execucao de testes. SQL 18 migracoes x2 e JDBC 3/3 verdes. 120/120 verificados localmente, nao publicados.
- Primeiro PR SQL [#142](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/142), draft, head c27c48e, base mae feature-games-v66. Arvore identica a b068860, 437 linhas, sem deploy. Partes SQL 002/003 aguardam ordem. Primeiras partes locais backend 167ea3f (282 linhas, compile e Gitleaks verdes), frontend cd791af (artes e atlas, 9/9 testes focais e Gitleaks verdes). Review/CI e gate de cada parte ainda necessarios. Nivel 0 e backup #130 permanecem.

### Preservacao remota (30/12, 15h30 BRT)

Os candidatos integrais localmente validados estao preservados no GitHub, sem PR gigante e sem publicacao:
- frontend, branch test-wilddraw-integracao-20261229, SHA 791d94174ae21780ca8aa71b1df85ee0312a8386;
- backend, branch test-wilddraw-back-preservacao-20261230, SHA f62db72bb3cae9477b3d36d1a247c337848086c7, arvore identica ao candidato final 9087c8c;
- SQL, branch test-wilddraw-sql-preservacao-20261230, SHA ec6d12cd4aba9220b11111a619573da6f0caf079.

SQLFluff 3.4.2 verificou as 18 DDL, filelist e reaplicacao PostgreSQL isolada. Primeiras partes em rascunho: SQL #142, backend #276, frontend #480; CI enfileirado. Estas branches de preservacao nao sao branches de entrega e jamais devem ser mescladas diretamente. A entrega em partes, revisao, politica nivel 0, backup/restauracao comprovados antes de migrar e validacao Develop continuam pendentes.

### Consolidação solicitada (30/12, 18h50 BRT)

A pedido de Nicolas, os PRs anteriores foram substituídos por um rascunho por repositório: SQL #143, backend #277, frontend #481 e infra #440. O histórico dos PRs originais e suas branches permanece preservado. Estes rascunhos não representam autorização para ignorar o limite de linhas, a revisão, os checks remotos ou a restauração de backup anterior à migração. Não houve publicação no Develop.

- Frontend modular Wilddraw `b3de118606f433f8ae3ef5e1183dbbda59805b5f`: 3030/3030 testes, build e lint aprovados; partida real em navegador desktop WebGL e em viewport móvel com fallback Canvas, sem teste de dispositivo físico. O candidato conjunto com Kart e as demais alterações está em regressão integral.
- SQL #143: 20 arquivos DDL, SQLFluff aprovado; nenhuma alteração em base real. Backup/restore permanece condição de publicação.
- Backend #277: regressão conjunta em curso, incluindo a preservação da moderação e entrada de espectadores. Não confundir prova da versão isolada com prova do lote consolidado.
- Infra: o registro de 120 respostas e o validador local passaram (4/4). As etapas de entrega dependentes de revisão/CI e backup continuam abertas.

### Resultado dos merges parciais e validação do restante (30/12)

Os quatro PRs consolidados foram mesclados no GitHub: SQL #143 (c1db4a0), backend #277 (18ec2c9), frontend #481 (a2fa7c3) e infra #440 (aa9c77a). A versão integral de Wilddraw/Kart ainda não entrou no Develop: os merges de código ocorreram antes da incorporação final. O pipeline SQL foi cancelado inclusive na etapa de aplicar ao Railway. A migração só pode ser retomada com confirmação de backup recuperável e autorização para o ambiente; nenhuma base real foi utilizada neste aceite.

Candidatos residuais preservados, não publicados:
- Frontend `7bb594db07a12e5a701f9c9fc123b3636a081c0c`: 3235/3235 testes, build e lint (zero erros); partida Wilddraw desktop WebGL e viewport móvel Canvas, corrida Kart desktop/móvel com estados e resultados equivalentes.
- Backend `0c0b7cb9403615d5e5cdde8781567ccc68f2ffc2`: 1439/1439 testes, 122/122 focais, dois testes de PostgreSQL isolado, empacotamento e JaCoCo; regressões da separação de leitura/escrita e da sala corrigidas. Nenhum acesso ao banco de usuários.
- As etapas de validação no Develop, revisão e integração incremental permanecem pendentes. Não declarar publicação, testar aparelho físico por inferência nem alterar os gates de qualidade.
