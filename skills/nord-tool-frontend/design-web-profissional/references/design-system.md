# Design system e interface de produto

## Não comece por um catálogo infinito

Faça inventário por **função, visual, estado e divergência**. Escolha um fluxo principal e dois estados difíceis. Construa o menor núcleo que sustenta o fluxo e a próxima tela: botão/link, campo/erro, superfície, alerta, navegação e estado vazio. Só promova uma variante quando houver um segundo uso ou responsabilidade distinta. Registre o que foi mantido, consolidado e depreciado.

## Três níveis de tokens

1. **Primitivo:** valor independente de contexto, como cor azul 700 ou espaço 16. Fica na fundação; não é a API normal da tela.
2. **Semântico:** intenção, como texto principal, superfície elevada, foco, ação forte e erro. Mude o mapeamento por tema, não o nome pelo tom.
3. **Componente:** decisão que realmente precisa variar no componente, como altura compacta de botão ou padding de célula; evite duplicar um token semântico sem motivo.

Comece com cor, escala tipográfica (inclui altura de linha), espaçamento, raios, elevação, foco, movimento e camadas. Use CSS custom properties em base web existente; se Figma e código precisarem trocar valores em volume, avalie JSON compatível com DTCG e uma transformação versionada. Decida uma fonte de verdade e quem revisa mudanças. Não substitua o sistema atual só para adotar outro formato.

| Contrato do componente | Saiba responder |
|---|---|
| Intenção + API | Onde usar e onde não usar? A variante comunica ação ou só estética? |
| Estados | Normal, hover/foco, ativo, selecionado, desativado, carregando, erro, sucesso: apenas quando se aplicam. |
| Operação | Nome acessível, teclado, foco visível e restaurado quando cabível, feedback e instruções. |
| Resiliência | Texto longo, dados ausentes, item único, lista grande, reduz movimento, alto contraste, tema escuro quando oferecido. |
| Evidência | Story isolada ou equivalente, captura inserido no fluxo e teste da interação crítica. |

## Navegação e densidade

- Grupo por resultado no vocabulário de quem usa, não por schema/API. Teste rótulos com tarefas: “Onde você procuraria histórico de chaves?”. Use card sort para ouvir como agrupam; teste de árvore para ver se acham. Evite duplicar destinos no menu principal; atalhos/favoritos podem apontar para uma rota canônica.
- Site e app podem compartilhar tipografia, marca e semântica de botões, sem compartilhar a mesma densidade. Em app autenticado, cartões para objetos resumidos, listas para busca e tabelas para comparação multi-coluna. No celular, preserve leitura de cabeçalhos e funções; se rolagem horizontal for indispensável, limite ao componente, sinalize e ofereça tarefas principais fora da grade.
- Erros junto do campo com próximo passo e dados preservados quando seguro; resumo navegável para formulários longos. Estados vazios distinguem “não existe”, “nenhum filtro encontrou” e “sem acesso”; só mostre ação que pode ser executada.
- Prefira HTML nativo; recorra aos padrões APG quando o widget exigir interação composta. Arrastar deve ter alternativa sem arrastar para o resultado equivalente, inclusive controles por teclado.

## Evolução

Inventário atual → tokens/adaptadores sem refazer tudo → piloto → catálogo com exemplos e anti-exemplos → adoção a cada fluxo → depreciação com substituto. Versione quebras e documente migração. Storybook faz sentido quando a equipe precisa revisar estados e componentes fora do app; smoke no app continua obrigatório. Se já houver catálogo/monorepo, use-o. Primeiro simule textos, dados e permissões no ambiente de teste; não use capturas de conta real como documentação.

Fontes: [USWDS: tokens](https://designsystem.digital.gov/design-tokens/), [DTCG: formato](https://www.designtokens.org/tr/2025.10/format/), [W3C APG](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/).
