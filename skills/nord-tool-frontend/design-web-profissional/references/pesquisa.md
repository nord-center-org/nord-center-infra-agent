# Pesquisa: de onde vêm as decisões

Referências verificadas em 08/12/2026. Norma, guia e benchmark têm pesos diferentes: **norma** define critério; **guia** orienta método; **benchmark** sugere hipótese, não prova conversão.

| Evidência | O que mudou na skill |
|---|---|
| [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) e [ARIA APG](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/) | Critérios explícitos de toque, foco e contraste; dar preferência à semântica nativa e conferir comportamento manual. |
| [Google web.dev Web Vitals](https://web.dev/articles/vitals) e [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) | Separar laboratório de campo; tratar HTML, links e respostas HTTP como parte da entrega pública em React. |
| [USWDS](https://designsystem.digital.gov/design-tokens/) e [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) | Tokens por intenção e mapeamento por tema; intercâmbio com ferramentas só se houver benefício. DTCG é um relatório de grupo comunitário, não uma Recommendation W3C. |
| [GOV.UK: início de serviço](https://design-system.service.gov.uk/patterns/start-using-a-service/) e [teste moderado](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) | Explicar requisitos e o próximo passo; avaliar tarefas e palavras reais sem induzir a resposta. |
| [Playwright](https://playwright.dev/docs/accessibility-testing), [Storybook](https://storybook.js.org/docs/writing-tests/accessibility-testing) e [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Verificação em três níveis: jornada real, componentes/estados e regressão de performance. |
| [Agent Skills](https://agentskills.io/specification) | Um arquivo curto de entrada com referências especializadas e sem dependência de um fornecedor. |

## Benchmark das páginas oficiais

- **[Linear](https://linear.app/):** título define um público e o trabalho; já na abertura, interface com tarefas, atividade e um exemplo. Adotar a prática de mostrar a ação e o resultado cedo; não imitar o visual escuro ou densidade por reflexo.
- **[Basecamp](https://basecamp.com/):** põe um tour e exemplos concretos de projetos junto da proposta. Adotar um exemplo narrado com dados sintéticos; evitar multiplicar segmentos na primeira visita.
- **[Procore](https://www.procore.com/):** organiza entradas por necessidades da construção e combina demonstração com navegação de soluções. Adotar agrupamento por tarefa; não importar escala de catálogo ou vocabulário corporativo de uma plataforma maior.

**Síntese própria:** promessa específica + prova em uma tarefa + um próximo passo claro. Essas observações foram feitas sobre as páginas públicas, não sobre números de conversão, auditoria de acessibilidade ou avaliação autoral de seus sistemas internos.
