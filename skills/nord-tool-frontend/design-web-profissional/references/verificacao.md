# Verificação de UI, publicação e regressão

## Matriz mínima adaptável

| Eixo | Evidência que vale |
|---|---|
| Layout real | 320, 390, 768 e 1440 CSS px como pontos de partida, incluindo retrato/paisagem quando relevante. Teste a largura em que o layout quebra, zoom, texto longo e toque real quando disponível. |
| Acessibilidade | Meta WCAG 2.2 AA. Texto normal 4,5:1; texto grande 3:1; UI/gráficos essenciais 3:1 onde o critério 1.4.11 se aplica. Alvo de ponteiro de 24×24 CSS px ou uma exceção do critério 2.5.8; prefira 44×44 em ações principais de toque quando couber. |
| Teclado e leitura | Tab/Shift+Tab, Enter/Space onde aplicáveis, foco não totalmente escondido, fechamento e retorno de foco em modais, navegação e estado anunciados, textos alternativos. Teste manual com leitor de tela no fluxo crítico. Em reflow, 320 CSS px sem rolagem em duas direções salvo conteúdo que requeira isso. |
| Funcionalidade | CTA leva ao destino real; sucesso e recuperação de erro; reload, deep link, voltar; para app, membro sem acesso e sessão expirada. Só declarar permissões testadas se também houver evidência no servidor, quando relevante. |
| Performance | LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1, cada qual no p75 de dados de campo; separar mobile e desktop. Lighthouse local/CI é laboratório, não demonstra INP de campo; TBT é um diagnóstico diferente. |
| Descoberta | HTML de rotas públicas, title/description e status HTTP, canonical e sitemap se aplicável; não indexar preview legítimo; acesso autenticado real em conteúdo privado. |
| Honestidade e dados | Sem prova social inventada, nomes de cliente ou logs de produção em demos; link e política informam ações reais. |

## Ferramentas e interpretação

1. **Capturas Playwright:** compare mesma rota, viewport, dados de teste, fontes e browser/SO. Fixe relógio ou esconda apenas elementos voláteis irrelevantes. Não atualize baseline até revisar o diff visual. Se não houver infraestrutura, comece com 1 cenário real por fluxo crítico e 2 larguras.
2. **axe + manual:** escaneie página após o estado relevante estar visível, incluindo modal e formulário inválido. Guarde violações e justificativas de exceções específicas. Teste também foco, significado do texto, anúncios, zoom, preferência de movimento e leitor de tela; um resultado limpo não prova conformidade.
3. **Lighthouse CI:** execute sobre build de produção em preview estável, com várias coletas sob perfil fixo, não no Vite dev. Primeiro meça, depois imponha orçamento por rota e bloqueie regressões sustentadas. Em uma landing nova, proponha limites iniciais de peso e JavaScript conforme a composição, sem convertê-los em normas universais.
4. **Campo:** depois de haver tráfego e instrumentação permitida, use CrUX quando elegível ou coleta própria agregada. Sem volume, escreva “sem dados de campo” e mantenha laboratório como diagnóstico.
5. **Proteção do rollout:** scripts, APIs, robots e analytics do preview não operam em produção; lista de URLs/estados verificáveis; quando autorizado, lance por etapas e mantenha opção reversível de entrada/rota.

Para uma auditoria com prazo curto, priorize: P0 exposição de dados/quebra da tarefa; P1 falta de acesso, ação enganosa ou fluxo inutilizável; P2 hierarquia, inconsistência ou atrito comprovado; P3 polimento. Não “compense” um P0 com notas agregadas altas.

Fontes: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Web Vitals](https://web.dev/articles/vitals), [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots), [Playwright + axe](https://playwright.dev/docs/accessibility-testing), [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci).
