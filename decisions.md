# Registro de decisões

> **Regra:** toda decisão de arquitetura vira um ADR aqui, no mesmo conjunto de PRs que a aplica, com o próximo número livre e uma linha correspondente em `architecture.md`. Decisão que não é de arquitetura fica na seção "Decisões" do PR e no `vN.md` ou `decisoes.md` da entrega (SPEC-01, item 11).

## ADR-001: MCP independente de agentes

O servidor expõe ferramentas pelo protocolo MCP sem dependência de Codex, Claude Code, Cursor, Gemini ou outro cliente.

## ADR-002: TypeScript/Node.js

O primeiro servidor será local e implementado em TypeScript/Node.js.

## ADR-003: GitHub como fonte remota de verdade

Operações GitHub consultam os repositórios remotos; alterações locais permanecem no workspace do projeto consumidor.

## ADR-004: Instruções versionadas

Skills, steering, policies e perfis de projeto são mantidos neste repositório compartilhado.

## ADR-005: Segredos fora do Git

Credenciais vêm de variáveis de ambiente ou secret managers e nunca são versionadas.

## ADR-006: Automação de alterações somente para develop

Qualquer projeto consumidor (backend, frontend, scripts SQL ou outro perfil adicionado futuramente) poderá receber uma solicitação de alteração por um agente. O agente aplica a mudança em uma branch de trabalho criada a partir de `develop`, cria o commit e pode mesclar automaticamente somente para `develop`, após as validações configuradas. `master` espelha produção; sua promoção segue um fluxo de release separado. `develop` pode continuar como branch padrão do GitHub. As proteções de branch nativas eram opcionais; desde o ADR-014 são obrigatórias nos repositórios públicos, e o MCP continua aplicando seus bloqueios. `main`, se existir, fica fora do fluxo automático. Se `develop` não existir, houver conflito ou as validações falharem, o processo deve parar sem escolher outro destino.

## ADR-007: Perfis por repositório

Cada consumidor possui um arquivo em `projects/` com stack e convenções verificadas nos arquivos disponíveis, revisável conforme os repositórios evoluem.

## ADR-008: Alterações de interface iniciadas pelo frontend

O frontend é a interface para solicitar alterações em qualquer repositório configurado. A solicitação deve identificar o projeto, a alteração desejada e o escopo; o agente prepara a mudança e só integra automaticamente em `develop` quando as verificações forem aprovadas.

## ADR-009: Skills e steering isoladas por projeto

Skills e steering ficam em diretórios nomeados pelo repositório consumidor (`skills/<projeto>/` e `steering/<projeto>/`). O agente seleciona o conjunto pelo projeto alvo e não mistura instruções específicas entre projetos. Policies de segurança e branch permanecem globais.

## ADR-010: Transporte HTTP remoto isolado por cliente

O MCP mantém o transporte `stdio` para clientes locais e adiciona Streamable HTTP para clientes remotos. Cada sessão pertence à credencial autenticada e só publica ferramentas e recursos dos projetos autorizados para ela. O token de cliente é separado de `GITHUB_TOKEN`. O servidor valida Host e Origin, pode exigir HTTPS atrás de proxy confiável, limita chamadas e não grava tokens ou corpos em log. As sessões ficam em memória nesta primeira versão.

## ADR-011: Promoção para master com aprovação humana

`master` representa produção e fica fora das ferramentas de escrita e merge automático. A promoção exige um PR de release revisto e integrado manualmente por um owner da organização, conforme `policies/release.md`.

## ADR-012: Registro de funcionalidades por feature e versão

Cada funcionalidade do NordTool tem um slug fixo e uma pasta em `features/<slug>/`, com a ficha do estado atual (`README.md`) e um arquivo por versão (`v1.md`, `v2.md`…) contendo a especificação técnica e o porquê de cada decisão, principalmente das tomadas por agentes. Uma melhoria de uma feature existente é uma nova versão, não uma feature nova. O slug aparece no nome da branch (`feature-<slug>` ou `feature-<slug>-vN`, com até 50 caracteres e o mesmo em todos os repositórios da entrega) e no título do squash commit (`feat(<slug>-vN): …`), o que liga código, PRs e documentação. A documentação fica centralizada nesta infra porque uma feature costuma atravessar SQL, backend e frontend. O MCP só cria branches nesse padrão. As regras estão em `policies/features.md`.

## ADR-013: Registro de specs com reserva de etapas

As specs do plano de evolução do NordTool (SPEC-01 a SPEC-24) ficam em `specs/`, com o painel `specs/todas-as-specs.md` (situação 🟢 🟡 🔴 e progresso de cada spec, calculados pelas fichas) e uma pasta por spec com ficha e spec; plano, decisões e contexto por repositório entram quando a spec começa. Cada spec é dividida em etapas, e cada etapa tem responsável, branch e status. O status em `develop` é a fonte da verdade: a reserva de uma etapa entra por PR antes do código, e uma etapa concluída aparece como implementada ou corrigida para quem chegar depois. O script `scripts/specs/specs.mjs` consulta, reserva e conclui etapas, e o workflow `Specs` recusa em todo PR formato inválido, painel divergente das fichas, mudança em etapa concluída, troca de dono de etapa em andamento e reserva da mesma etapa em outro PR aberto. As regras estão em `policies/specs.md`.

## ADR-014: Proteção nativa obrigatória com rulesets

Substitui o "opcional" do ADR-006. Nos repositórios públicos (`nord-tool-backend` e `nord-tool-frontend`), `develop` e `master` têm rulesets nativos do GitHub: PR com 1 aprovação, descarte da aprovação a cada push, aprovação do último push, checks obrigatórios, merge só por squash em `develop` e só por merge commit em `master` (a promoção, que assim preserva os commits de `develop`; SPEC-01, P8) e bloqueio de force push e de exclusão, sem bypass para ninguém, nem admin nem a identidade do agente. O bloqueio do MCP sozinho não impede push feito fora dele, e a SPEC-01 mostrou que uma camada só não basta. As definições ficam versionadas em `config/rulesets/` e o arquivo de importação é gerado por `scripts/rulesets/gerar.mjs`, para que a regra aplicada no GitHub e a documentada não divirjam. Repositórios privados ficam fora porque o plano gratuito não oferece ruleset neles (SPEC-01, resposta P2); entram se a organização mudar de plano. O passo a passo está em `policies/protected-branches.md`.

## ADR-015: Política de testes do backend com quatro exceções fechadas

O backend testa só `*ServiceImpl`, mais quatro exceções aprovadas na SPEC-01 (E05), com nomes e pastas da resposta P6: guardas de segurança em `guard/*GuardTest.java`; entidades e objetos de valor em `domain/**/*Test.java`; integração com Testcontainers em `repository/**/*IT.java`, só para repository, RLS e concorrência (RLS e concorrência testados pelo repository que os exercita), rodando pelo Failsafe; e benchmarks JMH em `src/jmh/java/**/*Benchmark.java`, no pacote da classe medida e no profile `jmh`. O script confere a pasta e a classe correspondente de cada exceção; não consegue conferir o assunto de um `*IT` dentro de `repository/`, e isso fica com a revisão do PR. Cada exceção cobre um risco que o teste de serviço com mocks não enxerga (contrato de segurança, invariante do domínio, comportamento real do banco, desempenho), e a lista fechada impede a volta dos testes de controller, DTO e configuração que a política tirou. O `scripts/verificar-politica-testes.sh` do backend aplica a regra no CI e tem teste próprio. O ADR substitui a "exceção única" das guardas fixas; o resto da política continua em `steering/nord-tool-backend/testing.md`.

## ADR-016: Padrões e referências sob demanda no contexto do projeto

`get_project_context` devolve inteiros só os documentos que valem para qualquer tarefa: policies, catálogos, perfil, steerings e `SKILL.md`. As pastas `padroes/` das steerings e `references/` das skills e das policies entram como índice (`sobDemanda`: caminho, título e tamanho), e o agente lê o arquivo da tarefa com `get_project_document`, que só aceita caminhos desse índice. Motivo: o contexto tem limite de 100 mil caracteres, e as `references/` do frontend sozinhas somavam 168 mil, de modo que o contexto do frontend falhava; os padrões por tipo de classe da SPEC-01 E08 levariam o backend ao mesmo ponto. Subir o limite só adiaria o problema e gastaria a janela do agente com material que a maioria das tarefas não usa. Alternativa descartada: resumir as referências, que perderia o detalhe que as skills mandam consultar.

## ADR-017: MapStruct adiado para a SPEC-09

O backend continua convertendo entre camadas à mão: fábrica `de(...)` no DTO, `converter(...)` no `*ServiceImpl` e `BeanPropertyRowMapper` nas queries ([`padroes/mapper.md`](steering/nord-tool-backend/padroes/mapper.md)). O MapStruct não entra agora (SPEC-01, P5, resposta do dono de 2026-12-01). Motivo: o pacote `builder` tem uma classe só, a conversão manual é explícita e testada pelos `*ServiceImplTest`, e a SPEC-09 vai redesenhar os módulos e com eles os pontos de conversão. Adotar antes seria refazer os mapeadores na reorganização. Mexer no `pom.xml` agora também competiria com a migração para Java 21 da SPEC-03. A SPEC-09 reavalia e registra a adoção num ADR novo, se for o caso. Até lá, a dependência e as classes `*Mapper` ficam fora, e o MapStruct sai dos requisitos da SPEC-01.

