# Backend: Java e Spring

- Siga o Java e o Spring Boot do `pom.xml` (Java 21, Boot 2.7.18). A migração do Spring Boot é a SPEC-03 E03 e E04; não troque versões fora delas.
- Siga o desenho existente entre controller, service e repository; evite lógica de negócio em controllers.
- Nomes obrigatórios: `*Service` é sempre interface e `*ServiceImpl` é a implementação (`@Service`); classes de apoio usam `*Calculator`, `*Provider`/`*Client` etc., nunca `*Service`. Detalhes em `steering/nord-tool-backend/coding-standards.md`.
- Use forms/DTOs e validação nas fronteiras HTTP; não exponha diretamente modelos de persistência ou projections sem seguir o contrato existente.
- Trate erros sem revelar stack traces, credenciais ou dados pessoais.
- Consulte `pom.xml` antes de propor dependências e valide com Maven.
- Política obrigatória de testes: crie e mantenha testes automatizados somente para classes `*ServiceImpl`, com classes de teste nomeadas `*ServiceImplTest`. Exercite os métodos públicos da implementação e cubra regras de negócio, validação, autorização aplicada no serviço, erros e interações relevantes com dependências.
- Não crie testes automatizados para controllers, DTOs/forms, entidades, repositories, handlers, configuração, filtros de segurança, utilitários ou outras classes. Não use `@WebMvcTest`, `@SpringBootTest` nem testes de integração para ampliar a suíte. Se uma mudança não puder ser verificada por um teste de `*ServiceImpl`, registre a lacuna e descreva uma verificação manual objetiva, sem criar outra categoria de teste.
- Exceção única: as duas classes de guarda de segurança em `guard/` (`RotasProtegidasGuardTest` e `ContratoSegurancaGuardTest`), descritas em `steering/nord-tool-backend/testing.md`. Mantenha-as atualizadas quando mudar rotas públicas ou o contrato de erro de segurança; não crie outras.
- Use JUnit 5 e Mockito. Instancie a implementação testada com dependências simuladas; mantenha os testes determinísticos e independentes de banco, rede, relógio real e estado compartilhado.
