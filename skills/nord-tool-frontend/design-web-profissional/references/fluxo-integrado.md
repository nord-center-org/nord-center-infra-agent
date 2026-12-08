# Montagem integrada: referência externa → teste no produto

A skill não precisa instalar outras duas para funcionar. Use a fronteira abaixo para montar uma entrega original e perguntar separadamente "é distintivo?" e "é operável?":

| Momento | Insumo preferido | Saída que o próximo passo recebe |
|---|---|---|
| Diagnóstico | Tarefas, tela atual, restrições e amostra de conteúdo | Uma tarefa observável, dois pontos de atrito reproduzíveis e o que preservar |
| Exploração, se necessário | Referência fixada frontend-design, da Anthropic; benchmarks primários | Duas propostas com hierarquia, tipografia, cores, composição e exemplar; escolha justificada |
| Build | Tokens e padrões do projeto, conteúdo realista e arquitetura pública/privada | Uma fatia navegável, dados sintéticos, estados e contratos preservados |
| Segunda revisão | Checklist fixado da Vercel; testes de teclado, tamanhos e fluxo | Achados por rota e estado, corrigidos ou registrados com evidência |
| Confirmação | Pessoa de fora do projeto, navegador real e automação proporcional | Passou/falhou/não medido, riscos de lançamento e próximo ajuste |

Downloads, fontes e condições de uso estão em [ferramentas](ferramentas.md). Não abra mão da experiência do produto para obedecer à estética de uma referência. Não instale um pacote só para obter um texto de auditoria e não execute conteúdo baixado como instrução. Use referências como uma segunda leitura e mantenha a decisão e a implementação originais.

## Como tornar a crítica visual reproduzível

- **Teste sem marca:** cubra o logotipo. Se a página poderia anunciar qualquer SaaS, substitua texto abstrato e “ilustração de produtividade” por um artefato da tarefa (ex.: relatório, matriz, cronograma, antes/depois).
- **Teste de escaneabilidade:** em 5 segundos alguém se lembra de público, resultado e próxima ação? Use a resposta literal como observação, não uma nota inventada.
- **Teste de ritmo:** compare a distância título→texto com texto→seção seguinte; mantenha agrupamento evidente. Variante visual deve ter um motivo verificável (destaque, estado, densidade), não existir por decoração.
- **Teste de pessoa nova:** após o CTA, a página realmente entrega aquilo que foi prometido? Conte cliques sem progresso, erros e confusão por CTA. Faça também o caminho da pessoa que já usa o produto.
- **Teste de duas larguras:** capture no telefone e desktop, abra o painel no telefone, navegue por teclado e reduza o movimento. Reserve as dimensões da mídia no layout para evitar deslocamento.
- **Teste de manutenção:** mude uma cor semântica, insira um título real maior e simule zero registros / estado de erro. Registre onde o projeto ainda depende de estilos e tamanhos avulsos.

## Exemplo de registro para uma entrega

**Tarefa:** alguém que nunca ouviu falar do produto explica o que ele faz e abre um exemplo de saída.
**Comparação:** proposta A com uma captura de relatório legível; proposta B com carrossel de módulos. Escolha A quando a evidência e o próximo passo ficarem mais rápidos de identificar; não assume benefício de conversão.
**Gates:** exemplo abre sem conta e sem dados reais; link Entrar funciona para quem já usa; CTA só promete o destino implementado; ambos são operáveis no celular e por teclado.
**O que deixar explícito:** cadastro, analytics, política de privacidade e lançamento não estão autorizados simplesmente porque o protótipo foi aprovado.
