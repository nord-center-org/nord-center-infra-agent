# SPEC-07 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Tirar backend, frontend e MCP do Railway para um cluster Kubernetes, com infraestrutura como código, deploy por pipeline e ambientes separados. A Helena faz a spec inteira, e o Bento revisa. O plano segue a recomendação da spec (k3s em VPS) e põe a escolha do provedor no ADR da E01.

As rodadas decidiram "custo zero até o primeiro cliente pagar" e que o Railway atual vira a produção ([plano unificado](../plano-unificado/README.md), "Estratégia e escopo"). Por isso a virada para a VPS não tem data: o plano deixa tudo pronto e ensaiado, e a contratação e a virada só acontecem quando o responsável decidir (P1). O ADR e o código das E01 a E06 não custam nada.

Hoje o backend publica no Railway pelo job `railway up` do `pipeline-dev.yml`, só a partir de `develop`; os arquivos ficam no próprio Postgres (`ArmazenamentoPostgresServiceImpl`), e o MCP remoto ainda não tem deploy.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 ADR do provedor, da região e do custo | 1 | infra | Helena | 8–12 h | P1, P2 |
| E02 Infraestrutura como código e máquinas endurecidas | 2, VPS | infra | Helena | 24–32 h | E01 |
| E03 Manifests do backend, do frontend e do MCP | 3 | infra | Helena | 16–20 h | E02, SPEC-06 E01 |
| E04 Entrada com TLS e segredos fora dos manifests | 4, 5 | infra | Helena | 12–16 h | E03, SPEC-04 |
| E05 Ambientes e deploy pelo pipeline | 6, 7, 8 | backend, frontend, infra | Helena | 20–26 h | E04 |
| E06 Arquivos no armazenamento de objetos | 9 | sql, backend | Helena | 20–26 h | E02 |
| E07 Backup contínuo e versionamento do bucket | herdado da SPEC-11 | infra | Helena | 12–16 h | E06, SPEC-11 |
| E08 Ensaio, virada e saída do Railway | 10, aceite | backend, frontend, infra | Helena | 24–32 h | E05 a E07 |

**Total:** 136 a 180 horas, dentro do prazo da spec (160 a 200 horas).

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E03 ──► E04 ──► E05 ──┐
          └──► E06 ──► E07 ───────────┴──► E08
```

- **E01** pode sair a qualquer momento: é texto e não custa nada.
- **E02 a E07** escrevem código e configuração; só os passos 👤 de contratação gastam dinheiro.
- **E06** anda em paralelo às E03 a E05, porque mexe no backend e não no cluster.
- Na ficha, todas as etapas ficam `bloqueada` pelas SPEC-03, 04, 06 e 11 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — ADR do provedor, da região e do custo

**O que fazer:** o ADR com o provedor, a região (latência para o Brasil) e a estimativa mensal de cluster, nós, Postgres, armazenamento de objetos, registry e tráfego, comparada com o custo atual do Railway. A recomendação da spec é k3s em VPS, um nó no começo e três com etcd embutido quando precisar de alta disponibilidade (P2).

**Execução:**

1. 🤖 ADR novo em `decisions.md`, com a tabela de custos refeita com os preços da data.

**Aceite:** critério 5 da spec começa aqui: o ADR tem a estimativa que a E08 confere.

## E02 — Infraestrutura como código e máquinas endurecidas

**O que fazer:** OpenTofu para as VPS, o DNS, o bucket e o registry; Ansible (ou cloud-init) para o sistema e o k3s. Endurecimento: SSH só por chave e sem root, firewall com só 80 e 443 abertos (a API do k3s e o SSH só por VPN), atualizações automáticas de segurança e fail2ban ou CrowdSec. Tudo num repositório novo e privado de infraestrutura.

**Execução:**

1. 👤 **Nicolas (dono):** criar o repositório privado de infraestrutura na organização e liberar o acesso dos agentes. Conferir: o repositório aparece na organização com o acesso liberado. **Confirmado:** pendente
2. 🤖 Módulos do OpenTofu e os playbooks, testados contra uma máquina local (Vagrant ou contêiner), sem contratar nada.

**Aceite:** critério 1 da spec, em ensaio local: o `tofu plan` descreve o ambiente inteiro e o playbook endurece uma máquina do zero.

## E03 — Manifests do backend, do frontend e do MCP

**O que fazer:** Helm (ou Kustomize) por aplicação, com `requests` e `limits` coerentes com o `-Xmx512m`, as probes da SPEC-06, `securityContext` não root com `readOnlyRootFilesystem` e PodDisruptionBudget. O MCP fica com uma réplica, como o ADR-010 exige.

**Execução:**

1. 🤖 Charts e o teste de cada um num cluster local (k3d ou kind) no CI do repositório de infraestrutura.

**Aceite:** as três aplicações sobem no cluster local, passam nas probes e rodam como não root.

## E04 — Entrada com TLS e segredos fora dos manifests

**O que fazer:** Gateway API (ou Ingress) com TLS automático pelo cert-manager e os headers da SPEC-04; segredos por Sealed Secrets (ou External Secrets, se o provedor tiver gerenciador), sem nenhum segredo em manifest.

**Execução:**

1. 🤖 Entrada, cert-manager e segredos selados, com uma checagem no CI que falha num segredo aberto.

**Aceite:** no cluster local, a entrada responde com TLS e os headers, e o CI recusa um manifest com segredo aberto.

## E05 — Ambientes e deploy pelo pipeline

**O que fazer:** namespaces `develop` e `prod`; o GitHub Actions gera a imagem, publica com digest e faz o deploy (`prod` só a partir de `master`, com aprovação humana, como pede `policies/release.md`). Os scripts do `nord-tool-scripts-sql` rodam como Job antes do rollout do backend, na ordem SQL, backend, front. O rollback volta para a versão anterior num comando.

**Execução:**

1. 🤖 Workflows novos de deploy nos três repositórios, ao lado do `railway up`, que continua até a E08.

**Aceite:** critérios 2 e 3 da spec, no cluster local: o merge publica no namespace `develop`, `prod` pede aprovação e o rollback funciona num comando.

## E06 — Arquivos no armazenamento de objetos

**O que fazer:** `ArmazenamentoS3ServiceImpl` atrás da interface `ArmazenamentoService` que já existe, com URL assinada para download. O arquivo sobe como pendente, a linha é gravada e o arquivo é confirmado; um job limpa os órfãos (o dual-write que a SPEC-15 deixou para cá). A migração do conteúdo de `arquivo_armazenado` para o bucket roda em lotes, com conferência de hash.

**Execução:**

1. 🤖 Implementação e testes contra um armazenamento compatível com S3 local (MinIO).
2. 🤖 DDL da situação do arquivo (pendente ou confirmado) e entrada no `filelist.txt`.
3. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente

**Aceite:** os arquivos novos vão para o bucket local nos testes, e a migração confere o hash de cada arquivo.

## E07 — Backup contínuo e versionamento do bucket

**O que fazer:** o que a SPEC-11 deixou para quando o banco saísse do Railway: PITR com arquivamento contínuo de WAL (pgBackRest, WAL-G ou o recurso do Postgres gerenciado), com RPO de 15 minutos, e o bucket de arquivos com versionamento e réplica.

**Execução:**

1. 🤖 Configuração do arquivamento e do versionamento, com um ensaio de restauração num ponto do tempo no cluster local.

**Aceite:** critério 4 da spec, em ensaio: o banco volta a um ponto do tempo escolhido.

## E08 — Ensaio, virada e saída do Railway

**O que fazer:** subir o ambiente novo em paralelo, migrar o banco numa janela curta (dump e restore), trocar o DNS e manter o Railway parado por duas semanas como rollback. Depois de duas semanas estáveis e de um teste de restauração, sair do Railway: tirar os jobs `railway up`, os secrets e o perfil `railway` do backend.

**Execução:**

1. 👤 **Nicolas (dono):** contratar as VPS, o armazenamento de objetos e o que mais o ADR listar, no provedor escolhido, e guardar as credenciais como secrets do repositório de infraestrutura. Conferir: o `tofu apply` cria as máquinas no provedor. **Confirmado:** pendente
2. 🤖 `tofu apply`, o playbook, o deploy e o ensaio completo da virada com os dados de `develop`.
3. 👤 **Nicolas (dono):** marcar a janela da virada de produção e avisar os usuários. Conferir: o aviso publicado com a data. **Confirmado:** pendente
4. 🤖 Virada, conferência e, duas semanas depois, a saída do Railway num PR por repositório.
5. 👤 **Nicolas (dono):** apagar o projeto no Railway depois da saída. Conferir: nenhuma cobrança do Railway no mês seguinte. **Confirmado:** pendente

**Aceite:** os cinco critérios da spec, com o custo real do primeiro mês dentro da estimativa do ADR.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-07-e01-provedor` |
| E02 | `chore-spec-07-e02-iac` |
| E03 | `chore-spec-07-e03-manifests` |
| E04 | `chore-spec-07-e04-entrada-segredos` |
| E05 | `ci-spec-07-e05-deploy` |
| E06 | `feature-spec-07-e06-armazenamento-s3` |
| E07 | `chore-spec-07-e07-pitr` |
| E08 | `chore-spec-07-e08-virada` |

## Riscos

- **Operar o cluster:** com k3s em VPS, upgrades, backup do datastore e segurança das máquinas ficam com o time. O playbook da E02 recria uma máquina perdida em minutos, e o DOKS fica como alternativa se a operação pesar.
- **Perda de dados na virada:** a janela é curta, o Railway fica parado por duas semanas como rollback e a restauração é testada antes de sair.
- **Custo antes do primeiro cliente:** nada é contratado antes do passo 👤 da E08.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Quando o NordTool sai do Railway? (decidir antes da aprovação)
- P2 — Qual provedor e qual região? (decidir na E01)
- P3 — O Postgres fica gerenciado ou numa VPS própria? (decidir na E01)
