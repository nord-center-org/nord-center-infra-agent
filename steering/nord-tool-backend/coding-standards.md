# Backend: padrões de código

Antes de criar ou alterar uma classe, leia o padrão do tipo dela em [`padroes/`](padroes/README.md) (controller, form, DTO, domínio, repository, service, exceção e conversão). Pelo MCP, os arquivos vêm no índice `sobDemanda` e são lidos com `get_project_document`.

- Use o Java e as dependências do `pom.xml` (Java 21 desde a SPEC-03 E01). Recursos novos da linguagem (records, `switch` com seta, text blocks) só quando o código vizinho já usa, para a migração do framework (SPEC-03 E03 e E04) não misturar estilo com versão.
- Siga convenções de nomes, organização de pacotes e tratamento de erros já presentes.
- Valide entrada HTTP com mecanismos Spring existentes e use logs sem segredos ou dados sensíveis.
- Evite dependências e refatorações não relacionadas ao pedido.

## Serviços: interface `*Service` e implementação `*ServiceImpl`

- Todo tipo com sufixo `Service` é uma **interface**. Nunca crie classe concreta com sufixo `Service`.
- A implementação se chama `<Nome>ServiceImpl`, é anotada com `@Service` e implementa `<Nome>Service`. Exemplo: `FinanceiroService` → `FinanceiroServiceImpl`.
- Quando houver mais de uma implementação da mesma interface (estratégia por provedor), use `<Nome><Variante>ServiceImpl`. Exemplo: `ArmazenamentoService` → `ArmazenamentoPostgresServiceImpl`, `ArmazenamentoS3ServiceImpl`.
- Local: interfaces em `service/` e implementações em `service/impl/`. Infraestrutura de segurança e de armazenamento mantém interface e implementação juntas no próprio pacote (`security/`, `storage/`), com a mesma regra de nomes.
- Controllers, filtros e outros serviços dependem da **interface**, nunca da `*ServiceImpl`.
- Regra de negócio fica em `*ServiceImpl`, porque é a única classe com teste automatizado permitido (`steering/nord-tool-backend/testing.md`). O teste se chama `<NomeDaImplementacao>Test` e precisa de uma classe com esse nome em `src/main`.

## Classes de apoio que não são serviço

- Não use o sufixo `Service` para o que não é serviço. Sufixos aceitos:
  - `*Calculator`: funções puras de cálculo, sem estado e sem I/O, chamadas por um `*ServiceImpl`;
  - `*Provider` / `*Client`: adaptadores de integração externa (HTTP, APIs de terceiros), atrás de uma interface;
  - `*Repository` / `*RepositoryImpl`: persistência;
  - `*Validador`, `*Handler`, `*Builder`: apoio já existente no projeto.
- Essas classes não têm teste próprio. O comportamento delas é verificado pelo `*ServiceImplTest` do serviço que as usa, com as dependências de I/O (provider, repository, `Clock`) simuladas.

## Injeção de dependências

- Somente por construtor (`@RequiredArgsConstructor` com campos `final`, ou construtor explícito). Não use `@Autowired`, `@Inject` nem `@Resource` em campo: o PMD reprova (regra `InjecaoEmCampo`).

## Fronteira HTTP, nomes e comentários

- **DTO obrigatório:** o controller recebe `*Form` e devolve `*Dto`; nunca expõe entidade de `domain/` nem a linha do banco. A conversão segue [`padroes/mapper.md`](padroes/mapper.md), sem MapStruct (ADR-017).
- **Nomes em pt-br** para classes, métodos, variáveis e mensagens, como o código atual. Ficam em inglês só os sufixos do padrão (`Service`, `ServiceImpl`, `Repository`, `Dto`, `Form`) e os nomes vindos de bibliotecas.
- **Comentário só quando necessário:** diga o porquê que o código não mostra (regra de negócio, limite externo, armadilha). Não repita o que o nome já diz nem deixe código comentado.

## SOLID na prática

- Uma responsabilidade por classe: `*ServiceImpl` grande demais vira dois serviços ou ganha um `*Calculator`.
- Dependa de interfaces (`*Service`, `*Provider`), nunca da implementação.
- Comportamento novo por estratégia nova (outra `*ServiceImpl` da mesma interface), não por `if` de tipo espalhado.

## O que é verificado automaticamente

`config/pmd/regras.xml` do backend, rodado no CI e no `scripts/verificar.sh` (SPEC-01 E10):

| Regra | Efeito |
|---|---|
| `InjecaoEmCampo` (`@Autowired`/`@Inject`/`@Resource` em campo) | reprova o build |
| Ruleset padrão do `maven-pmd-plugin` | reprova o build |
| `GodClass`, `CyclomaticComplexity`, `CouplingBetweenObjects` | só no relatório `target/pmd.xml`. Em 2026-12-18 eram 28, 142 e 28 apontamentos; não aumente esses números |

DTO obrigatório, nomes e comentários ficam com a revisão do PR (checklist do Revisor, SPEC-02).
