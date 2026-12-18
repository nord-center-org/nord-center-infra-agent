# SPEC-21 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

A spec vira 14 etapas, no padrão expandir e depois contrair: primeiro o modelo de conta, depois a coluna da conta nas tabelas, o filtro na aplicação, a contração e o RLS como rede de segurança. Só então vêm os papéis, o cadastro self-service e os limites por plano. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md)).

**Escopo de tabelas.** A conta vale para os módulos de empresa (Obras e os cadastros que eles usam: obra, empresas, colaboradores, apartamentos, vistorias, pendências, FVS, medição, diário, SAC e afins). Os módulos pessoais já são por usuário (`id_usuario_dono`, lotes 110 e 111 do `nord-tool-scripts-sql` e as tabelas de treino, acadêmico, mapa mental, cronograma pessoal e caixinha individual) e continuam assim (P1). A primeira parte da E02 produz a lista fechada, tabela por tabela.

| Etapa | Itens da spec | Repositórios | Estimativa | Depende de |
|---|---|---|---|---|
| E01 Conta, `usuario_conta` e conta ativa no token | 1 | sql, backend | 16–20 h | — |
| E02 Expandir: coluna da conta e preenchimento | 2.1 e 2.2 | sql | 16–24 h | E01 |
| E03 Guarda de isolamento entre contas | 11 (guarda) | backend | 8–12 h | E01 e o ADR de testes (SPEC-01 E05) |
| E04 Filtro da conta nas queries | 3 | backend | 40–56 h | E02 e E03 |
| E05 Contrair: `NOT NULL`, chaves e unicidade por conta | 2.3 | sql | 12–16 h | E04 |
| E06 RLS por conta | 4 e 11 (Testcontainers) | sql, backend | 16–20 h | E05 |
| E07 Arquivos, cache e logs por conta | 5 | backend | 12–16 h | E04 |
| E08 Papéis e backoffice com acesso de suporte | 6 | sql, backend | 16–20 h | E04 |
| E09 Cadastro da empresa e convites | 7 | sql, backend | 20–28 h | E08, e-mail conforme P5, aceite dos termos (SPEC-20) |
| E10 Módulos, flags e limites por conta | 8 e 9 | sql, backend | 12–16 h | E04 |
| E11 Exportar, excluir e restaurar uma conta | 10 | backend, sql | 12–16 h | E06 |
| E12 Telas: troca de conta, administrador da conta e acesso de suporte | 1 e 6 (front) | frontend | 12–16 h | E01 e E08 |
| E13 Telas: cadastro da empresa, convites e assistente da primeira obra | 7 (front) | frontend | 16–20 h | E09 |
| E14 Telas: módulos e limites por conta | 8 e 9 (front) | frontend | 6–8 h | E10 |

**Total:** 214 a 288 horas, perto dos 200 a 264 da spec mais as telas.

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E04 ──► E05 ──► E06 ──► E11
   └──► E03 ──┘  ├──► E07
                 ├──► E08 ──► E09 ──► E13
                 └──► E10 ──► E14
E01 + E08 ──► E12
```

- **Helena:** E01 a E11, nessa ordem; E07, E08 e E10 podem andar em paralelo depois da E04.
- **Bento:** E12 a E14, cada uma depois da etapa de backend correspondente, e revisa as etapas da Helena.
- **SPEC-26 (hierarquia de Obras)** entra junto: as tabelas novas dela nascem com a coluna da conta e a migração das fases fixas acontece depois da E02, aproveitando a mesma janela de expansão.
- **Sem parada:** cada passo de banco é compatível com o backend publicado na hora (expandir antes, código depois, contrair por último), como já foi feito nos lotes 110 e 111.

## E01 — Conta, `usuario_conta` e conta ativa no token

**O que fazer:** tabelas `conta` (nome, CNPJ, status, plano, datas) e `usuario_conta` (usuário, conta, papel, status), com a conta interna "NordTool" semeada e todos os usuários atuais ligados a ela. O JWT passa a levar a conta ativa; um `ContaAtualProvider` lê a conta do token; o endpoint de troca de conta confere o vínculo e emite um token novo. Login de quem tem uma conta só segue igual.

**Execução:**

1. 🤖 DDL e DML de `conta` e `usuario_conta` no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 🤖 `ContaAtualProvider`, conta ativa no `JwtServiceImpl`, endpoint de troca de conta e testes no backend.

**Aceite:** todo usuário atual entra na conta interna sem mudança visível; um usuário com duas contas troca e recebe um token novo; um token sem vínculo com a conta é recusado.

## E02 — Expandir: coluna da conta e preenchimento

**O que fazer:** (1) inventário fechado das tabelas de empresa, registrado no `contexto/nord-tool-scripts-sql.md`; (2) coluna da conta opcional em cada uma; (3) preenchimento com a conta interna; (4) gatilho temporário que preenche a conta interna em linhas novas, para o backend publicado (que ainda não manda a conta) não gravar linha sem dono. Partes por grupo de módulos, cada uma com até 500 linhas.

**Execução:**

1. 🤖 Inventário das tabelas de empresa, só documentação (`contexto/nord-tool-scripts-sql.md`), sem SQL aplicado.
2. 👤 **Nicolas (dono):** antes do merge da parte 1, confirmar que o backup diário da SPEC-11 rodou no dia. O merge no `nord-tool-scripts-sql` aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Parte 1 (cadastros: obra, empresas, colaboradores, cargos, apartamentos).
4. 👤 **Nicolas (dono):** antes do merge de cada parte seguinte, confirmar de novo o backup do dia (uma confirmação por dia de merge). Conferir: run verde do `Backup` no dia de cada merge. **Confirmado:** pendente
5. 🤖 Partes seguintes (vistorias e pendências; FVS, medição e diário; SAC, chaves, placas e o restante).

**Aceite:** toda linha das tabelas do inventário tem a conta interna; o backend publicado continua lendo e gravando sem mudança.

## E03 — Guarda de isolamento entre contas

**O que fazer:** `IsolamentoContaGuardTest`: cria duas contas com dados parecidos e, para cada rota de leitura e escrita dos módulos de empresa, confere que o usuário da conta A recebe 404 ao pedir um recurso da conta B. Entra antes da E04 marcando as rotas ainda sem filtro como pendentes, numa lista que só pode diminuir; vira bloqueante quando a lista zera.

**Execução:**

1. 🤖 A guarda, a lista de pendências e o teste que impede a lista de crescer.

**Aceite:** a guarda roda no `mvn verify` e lista as rotas ainda sem filtro.

## E04 — Filtro da conta nas queries

**O que fazer:** toda query dos módulos de empresa em `src/main/resources/query/*.properties` (61 arquivos) ganha o filtro da conta, com o parâmetro vindo do `ContaAtualProvider`; os `INSERT` passam a gravar a conta. Um PR por grupo de módulos, cada um tirando rotas da lista da E03.

**Execução:**

1. 🤖 Um PR por grupo (cadastros; vistorias e pendências; FVS, medição e diário; SAC e o restante), cada um com os testes do grupo.

**Aceite:** a lista de pendências da E03 zerou e a guarda passou a bloquear.

## E05 — Contrair: `NOT NULL`, chaves e unicidade por conta

**O que fazer:** coluna da conta `NOT NULL`, chave estrangeira para `conta`, índices compostos começando pela conta e restrições de unicidade trocadas para dentro da conta (por exemplo, número do apartamento único na conta). Retirar o gatilho temporário da E02. Só depois de todas as instâncias publicadas rodarem a E04.

**Execução:**

1. 👤 **Nicolas (dono):** confirmar que o backend publicado é a versão com a E04 (nenhuma instância antiga) e que o backup da véspera rodou. Conferir: versão nos logs do Railway e run verde do `Backup`. **Confirmado:** pendente
2. 🤖 DDL da contração no `nord-tool-scripts-sql`.

**Aceite:** critério 5 da spec (dados atuais na conta interna, sem parada nem perda).

## E06 — RLS por conta

**O que fazer:** política por conta em cada tabela do inventário, com `FORCE ROW LEVEL SECURITY`; o backend define a conta da transação em cada conexão; o usuário com que a aplicação conecta deixa de ser dono das tabelas (P3). Teste com Testcontainers prova que uma query sem filtro não devolve linha de outra conta. O RLS por usuário dentro da conta continua na SPEC-13.

**Execução:**

1. 🤖 Configuração da conta por transação no backend e o teste com Testcontainers.
2. 👤 **Nicolas (dono):** criar no Postgres do Railway o usuário da aplicação sem ser dono das tabelas, com os grants que o PR lista, e trocar as variáveis de conexão do backend para ele. Conferir: o backend sobe e o teste de fumaça do PR passa no ambiente publicado. **Confirmado:** pendente
3. 🤖 DDL das políticas e do `FORCE ROW LEVEL SECURITY`.

**Aceite:** critério 2 da spec.

## E07 — Arquivos, cache e logs por conta

**O que fazer:** `arquivo_armazenado` ganha a conta (nas tabelas do inventário) e todo download confere a conta (`ArmazenamentoPostgresServiceImpl`, `ArmazenamentoService`); as chaves do `CacheServiceImpl`/`CacheConfig` incluem a conta; logs levam a conta no MDC. O rate limit por conta fica com a SPEC-17.

**Execução:**

1. 🤖 Armazenamento, cache e MDC, com testes.

**Aceite:** um arquivo da conta A não baixa com o token da conta B; a mesma chave de cache em duas contas não colide.

## E08 — Papéis e backoffice com acesso de suporte

**O que fazer:** papel de administrador da conta (usuários, perfis, assinatura); perfis e permissões de hoje (`perfil_permissao`, `usuario_permissao`) valendo dentro de cada conta; backoffice do NordTool separado dos clientes, que só abre dados de um cliente com um acesso de suporte autorizado pelo administrador, com prazo e registro (P4).

**Execução:**

1. 🤖 SQL e backend dos papéis, do acesso de suporte e da auditoria.

**Aceite:** um administrador gerencia só a sua conta; o backoffice não vê dados de cliente sem autorização vigente, e cada acesso fica registrado.

## E09 — Cadastro da empresa e convites

**O que fazer:** cadastro self-service (dados da empresa, administrador, e-mail confirmado, aceite dos termos da SPEC-20), convites por e-mail com token que expira, remover usuário e transferir a administração. A API devolve o estado do convite e do cadastro como campo próprio (`pendente`, `aceito`, `vencido`, `revogado`; confirmação de e-mail `pendente` ou `confirmada`), para a tela não deduzir o estado pela mensagem de erro. O `AdminBootstrapRunner` fica só para a conta interna. Os e-mails usam o serviço da SPEC-38 (P5).

**Execução:**

1. 🤖 SQL e backend do cadastro, da confirmação, dos convites e da transferência.

**Aceite:** critério 3 da spec, junto com a E13.

## E10 — Módulos, flags e limites por conta

**O que fazer:** módulos liberados por conta conforme o plano, com as flags de rollout no mesmo lugar (P2); serviço único de limites ("esta conta pode fazer X?") para usuários, obras, armazenamento e módulos, aplicado no backend e alimentado pela SPEC-22.

**Execução:**

1. 🤖 SQL e backend de módulos, flags e limites, com testes.

**Aceite:** critério 4 da spec no backend; um limite estourado é recusado pelo servidor mesmo com o front adulterado.

## E11 — Exportar, excluir e restaurar uma conta

**O que fazer:** exportação de todos os dados de uma conta (também atende à portabilidade da SPEC-20), exclusão da conta inteira e restauração de uma conta a partir do backup da SPEC-11 sem tocar nas outras (herdado da SPEC-11).

**Execução:**

1. 🤖 Exportação, exclusão e restauração por conta, com teste num banco descartável.

**Aceite:** uma conta de teste é exportada, excluída e restaurada, e as contagens das outras contas não mudam.

## E12 — Telas: troca de conta, administrador da conta e acesso de suporte

**Execução:**

1. 🤖 Seletor de conta no topo (só para quem tem mais de uma), telas de usuários e perfis do administrador e a tela de autorizar acesso de suporte, no `nord-tool-frontend`, com novidades conforme `policies/novidades.md`.

**Contrato da troca de conta (A → B):** a troca limpa a obra selecionada e todo dado em memória da conta A; respostas de A que chegarem depois da troca são descartadas; a tela só mostra B depois de carregar o contexto de B. Se a troca falhar, a tela continua em A, com mensagem, sem misturar dados.

**Aceite:** os fluxos das E01 e E08 funcionam pela interface; com duas contas fictícias de itens distintos, uma consulta de A atrasada de propósito não aparece em B, e uma troca que falha volta para A sem misturar dados; conferido no computador e no celular.

## E13 — Telas: cadastro da empresa, convites e assistente da primeira obra

**Execução:**

1. 🤖 Cadastro, confirmação de e-mail, aceite dos termos, convites e o assistente da primeira obra, com telas próprias para convite vencido, convite já aceito e confirmação de e-mail pendente, lidas do estado que a API da E09 devolve.

**Aceite:** critério 3 da spec: a empresa se cadastra, confirma o e-mail, convida um usuário e usa o sistema sem intervenção manual.

## E14 — Telas: módulos e limites por conta

**Execução:**

1. 🤖 Menu e telas respeitando os módulos da conta e os avisos de limite.

**Aceite:** critério 4 da spec pela interface; o endereço direto de um módulo não liberado mostra a tela de módulo indisponível (além de a entrada sumir do menu); um limite atingido aparece sem apagar o formulário já preenchido.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-21-e01-conta` |
| E02 | `feature-spec-21-e02-expandir` |
| E03 | `test-spec-21-e03-guarda-isolamento` |
| E04 | `feature-spec-21-e04-filtro-conta` |
| E05 | `feature-spec-21-e05-contrair` |
| E06 | `feature-spec-21-e06-rls` |
| E07 | `feature-spec-21-e07-arquivos-cache` |
| E08 | `feature-spec-21-e08-papeis` |
| E09 | `feature-spec-21-e09-cadastro` |
| E10 | `feature-spec-21-e10-modulos-limites` |
| E11 | `feature-spec-21-e11-dados-conta` |
| E12 | `feature-spec-21-e12-telas-conta` |
| E13 | `feature-spec-21-e13-telas-cadastro` |
| E14 | `feature-spec-21-e14-telas-modulos` |

## Riscos

- **Linha gravada sem conta durante a transição:** o gatilho temporário da E02 cobre o backend antigo até a E04; a E05 só entra com todas as instâncias novas.
- **Query esquecida:** a guarda da E03 e o RLS da E06 são duas redes independentes.
- **Nome da coluna:** o módulo de marketing já usa `id_conta` para a conta da rede social (`marketing_conta`, `MarketingFilaPrivadaRepository`). Usar o mesmo nome para a conta do cliente confunde as duas (P6).
- **Tamanho dos PRs mecânicos:** E02 e E04 tocam dezenas de tabelas e queries; partir por grupo de módulos mantém cada PR perto de 500 linhas.
- **Dependências externas:** E09 precisa de envio de e-mail (pela SPEC-38 ou pelo SMTP atual, conforme P5: a E09 é liberada assim que a P5 tiver resposta e o envio escolhido funcionar) e do aceite dos termos (SPEC-20); E08 usa o 2FA da SPEC-12 no backoffice (P4).

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Os módulos pessoais continuam por usuário, fora da conta? (decidir antes da aprovação)
- P2 — Quais módulos cada conta enxerga: só Obras (spec) ou os nichos do plano unificado? (decidir antes da aprovação)
- P3 — Usuário da aplicação sem ser dono das tabelas: junto com a SPEC-13? (decidir na E06)
- P4 — O backoffice espera o 2FA da SPEC-12? (decidir na E08)
- P5 — E-mails do cadastro pela SPEC-38 ou pelo SMTP que já existe? (decidir na E09)
- P6 — Nome da coluna da conta, já que o marketing usa `id_conta` (decidir antes da aprovação)
