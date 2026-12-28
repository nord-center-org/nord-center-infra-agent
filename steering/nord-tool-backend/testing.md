# Backend: validação e política obrigatória de testes

## Escopo permitido da suíte automatizada

- Testes automatizados do backend devem cobrir somente classes de implementação `*ServiceImpl`. O arquivo de teste deve se chamar `<NomeDaClasse>Test`, por exemplo `FinanceiroServiceImplTest`.
- Teste os métodos públicos do `ServiceImpl` e concentre a cobertura em regras de negócio, validação, autorização decidida no serviço, idempotência, transições de estado, resultados e erros esperados, além das interações relevantes com as dependências.
- Use JUnit 5 e Mockito. Instancie a implementação sob teste com dependências simuladas; não simule a própria classe testada. Injete `Clock` controlável quando a regra depender de tempo.
- Mantenha os testes determinísticos, isolados e rápidos. Não dependa de banco de dados, rede, contexto Spring, estado global ou relógio real.

## Categorias proibidas para novos testes

- Não crie testes automatizados para controllers/endpoints, DTOs, forms, handlers, configuração, filtros/cadeia de segurança, utilitários ou mapeadores. Entidades, repositories e integração só nas exceções abaixo.
- Não use `@WebMvcTest`, `@SpringBootTest`, banco de teste ou ferramenta de teste HTTP para contornar essa regra, fora das exceções abaixo.
- Se a mudança ocorrer fora de um `ServiceImpl` e não puder ser observada por um caso de uso de serviço, não crie uma nova categoria de teste. Registre a lacuna e descreva uma verificação manual reproduzível, especialmente para configuração HTTP e infraestrutura de segurança.

## Exceções fechadas (ADR-015)

A política acima tem quatro exceções, e só elas. Cada uma tem nome e pasta fixos (resposta P6 da SPEC-01), e `scripts/verificar-politica-testes.sh` recusa qualquer outra coisa:

| Categoria | Onde e como | Para quê |
|---|---|---|
| **Guardas de segurança** | `src/test/java/br/com/nord_tool_backend/guard/*GuardTest.java`; podem usar `@WebMvcTest`/`@SpringBootTest`. | Regressões de autenticação e autorização que nenhum `ServiceImpl` observa. Hoje: `RotasProtegidasGuardTest`, `ContratoSegurancaGuardTest`, `DadosPorDonoGuardTest` e `CqrsGuardTest` (separação entre leitura e escrita, SPEC-18 E04). |
| **Domínio** | `domain/**/*Test.java`, espelhando uma classe existente do pacote `domain`. JUnit puro, sem Spring, banco ou rede. | Invariantes de entidades e objetos de valor. |
| **Integração com Testcontainers** | `repository/**/*IT.java`, no pacote espelhado da classe testada (ex.: `repository/UsuarioRepositoryIT.java`); `*IT` fora de `repository/` é recusado. Rodam no `mvn verify` pelo Failsafe, fora do Surefire. | Só repository, RLS e concorrência, onde o banco real é o que se testa. RLS e concorrência são testados pelo repository que os exercita. |
| **Benchmarks JMH** | `src/jmh/java/**/*Benchmark.java`, no pacote espelhado da classe medida (ex.: `service/impl/CaixinhaServiceImplBenchmark.java`), só no profile Maven `jmh`; fora do `mvn verify` padrão. | Medir desempenho antes e depois de uma mudança, nunca como gate. |

Regras das exceções:

- As guardas verificam o contrato de segurança, não regras de negócio. Não acrescente nelas casos de controller, DTO ou fluxo funcional. Ao criar ou alterar rota pública, atualize a allowlist de `RotasProtegidasGuardTest` no mesmo PR e justifique a rota na descrição.
- O primeiro `*IT` traz no mesmo PR o Failsafe e o Testcontainers no `pom.xml`; o primeiro benchmark traz o profile `jmh`. Até lá o `mvn verify` não roda nenhuma das duas categorias.
- Teste de domínio, `*IT` e benchmark precisam de uma classe correspondente em `src/main`; o script recusa os órfãos.
- Classes de apoio sem `@Test` (fixtures, builders, dados de exemplo) ficam em `src/test/java/br/com/nord_tool_backend/support/` e são permitidas.
- `scripts/verificar-politica-testes.test.sh` testa o script com um exemplo aceito de cada categoria e as categorias proibidas recusadas; roda no CI.

## Cobertura mínima e gates do pipeline

- A cobertura de **linhas** do conjunto das classes `*ServiceImpl` deve ficar em **no mínimo 90%**. O JaCoCo mede só essas classes (as únicas que a política permite testar) e o `jacoco:check` falha o `mvn verify` abaixo do mínimo, definido na propriedade `cobertura.minima` do `pom.xml`.
- O gate roda no job **Build & Testes** do `pipeline-dev.yml`, tanto na checagem do PR para `develop` quanto no pipeline do merge; com ele falhando, o PR não deve ser mesclado e o deploy no Railway não acontece.
- Todo `ServiceImpl` novo ou alterado deve vir com testes no `*ServiceImplTest` correspondente que mantenham a cobertura total acima do mínimo. Não reduza `cobertura.minima`, não amplie exclusões do JaCoCo e não crie testes artificiais sem asserções para atingir o número.
- A cobertura de branches aparece no resumo do run apenas como informação, sem gate; ao mexer em um `ServiceImpl`, cubra também os caminhos de decisão das regras alteradas.
- No mesmo job, `scripts/verificar-politica-testes.sh` valida esta política. O job **Qualidade de Código** roda `mvn compile pmd:check spotbugs:check` e também bloqueia: não deixe apontamentos novos do PMD ou do SpotBugs.

## Suíte legada e execução

- A regra vale para todo teste novo ou alterado. Testes já existentes fora do padrão são legados; não os apague incidentalmente durante uma feature ou correção. Uma migração que os remova deve ser uma tarefa explícita, revisar o que deixará de ser verificado e atualizar o gate Maven para impedir o retorno dessas categorias.
- Comandos Maven documentados: `mvn clean`, `mvn install`, `mvn test` e `mvn verify`. Antes de abrir PR, rode `mvn verify` (testes e gate de cobertura; o relatório fica em `target/site/jacoco/index.html`) e `mvn compile pmd:check spotbugs:check`, que reproduzem os gates do CI; `mvn test` sozinho não verifica a cobertura.
- Informe quais comandos e testes foram executados, quais falharam e quais lacunas foram verificadas manualmente. Nunca afirme uma validação que não ocorreu.
