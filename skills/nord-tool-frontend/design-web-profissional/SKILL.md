---
name: design-web-profissional
description: "Projeta e revisa landing pages, sites públicos, interfaces SaaS e design systems. Use para redesign visual, direção de arte, navegação, conversão, protótipos responsivos, componentes e preparação de um app interno para lançamento público. Use também com os termos landing page, website redesign e design system."
metadata:
  version: "1.0.0"
---

# Design web profissional

Uma interface profissional deixa claro o que é, para quem serve e o que fazer em seguida. A identidade visual deve reforçar isso; não esconder um problema de produto.

## Escolha o modo

- **Landing/site público:** [Mensagem, composição e descoberta](references/landing-e-direcao-visual.md).
- **App, componentes ou revisão de sistema:** [Design system e interface de produto](references/design-system.md).
- **Revisão/entrega:** [Verificação e testes](references/verificacao.md). Use também nas implementações; dimensione ao risco.
- **Montagem prática:** [Da direção visual à revisão no produto](references/fluxo-integrado.md).
- **Apoio externo:** [Ferramentas e skills complementares](references/ferramentas.md), apenas se agregar valor. A skill funciona sem rede, Figma ou instaladores.
- **NordTool público:** [Plano aplicado](references/nordtool-publico.md), hipótese de produto e migração, não regra para outros projetos.
- **Iniciar/avaliar uma entrega:** [Brief e ficha de revisão](references/modelos.md).
- **Rastrear decisões até fontes:** [Pesquisa e benchmark](references/pesquisa.md).

## Fluxo

1. **Enquadre.** Identifique público, situação, tarefa, chamada principal, evidência disponível, superfície e restrições. Separe hipótese de fato. Confira entrada real, dados, rotas e componentes existentes. Só pergunte se a resposta puder mudar o rumo; para decisões reversíveis, avance com premissa explícita.
2. **Separe promessa de operação.** Site público explica e demonstra; app autenticado ajuda a concluir tarefas; administração interna não é parte da vitrine. Organize pelo que as pessoas querem fazer, preservando contratos, permissões e links. Se a tarefa for somente auditar, não edite.
3. **Defina a direção antes do detalhe.** Para um redesign, esboce duas composições realmente diferentes e escolha pelo público e pela ação principal. Use conteúdo plausível sem inventar clientes, números ou preços; marque dados simulados. Prove a ideia numa tela e num fluxo, em celular e desktop, antes de espalhar o padrão.
4. **Implemente fatias pequenas.** Reutilize componentes/tokens; mantenha a stack e as bibliotecas atuais salvo benefício demonstrado. Declare estados vazios, erro, carregamento, sucesso e permissões, conforme aplicável. Prefira HTML nativo; animações e imagens são complementares, nunca necessárias para operar.
5. **Revise no navegador.** Compare a promessa com o que acontece após o clique. Confira teclado, legibilidade, reflow, resoluções, texto longo, pedidos lentos, links e resultados. Registre o que passou e o que não foi medido. Não trate Lighthouse/axe como auditoria completa nem protótipo como produto disponível.

## Decisões que não podem passar despercebidas

- Um CTA dominante por momento decisório. Se não existe cadastro, não use “Começar grátis”; use o destino que existe, por exemplo “Ver demonstração”.
- A página de marketing não depende de permissões ou dados do app; o app não depende do marketing para funcionar. Links antigos, sessão e navegação devem continuar funcionando onde já estavam autorizados.
- Não use dados reais de clientes, capturas com informação privada, marcas de terceiros sem autorização ou telemetria com conteúdo pessoal por padrão. Não torne ambientes privados públicos como efeito colateral.
- Uma entrega deve dizer: público/tarefa, escolha visual com motivo, mudanças e compatibilidade, evidência de testes, riscos e próximo passo. Em auditoria, priorize problemas com local, impacto, correção e critério de aceite.
