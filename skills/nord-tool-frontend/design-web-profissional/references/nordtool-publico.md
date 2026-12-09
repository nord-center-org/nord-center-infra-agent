# NordTool público: plano aplicado (hipóteses, não mudanças no app)

## Posicionamento recomendado para testar

**Abrir para qualquer equipe sem tentar vender tudo para qualquer pessoa.** Começaria por pequenas equipes de obra e profissionais independentes que hoje alternam entre planilhas, WhatsApp e fotos soltas. É um público inicial, não restrição de acesso nem demanda comprovada. O diferencial não é “tem 36 rotas”, é sair de uma visita com pendência registrada, evidência e próximo responsável.

Primeiro texto a testar:

> Da visita ao relatório, a obra em ordem.
>
> Planeje a semana, registre o que aconteceu em campo e reúna as evidências num só lugar.

**CTA enquanto cadastro público não existe:** “Ver exemplo de obra”, somente depois de criar um exemplo navegável ou equivalente estático. “Entrar” permanece um link secundário para quem já usa. “Criar conta” só aparece quando um novo visitante puder se cadastrar, entrar e operar de verdade. Não use “grátis” sem oferta confirmada.

## Três superfícies e dois conceitos visuais

| Superfície | O que entra | O que fica fora |
|---|---|---|
| Site público | Início, demonstração, soluções por tarefa, ajuda e informações de contato/políticas confirmadas. | Não lista todos os módulos; sem painel interno, dados de obra real, nome, logo ou ativos de clientes na vitrine. |
| App / espaço de trabalho | Núcleo de obra; navegação setorizada; ferramentas avulsas descobertas após a primeira tarefa, com catálogo por área. | Não força usuários de obra a passar por Jogos, Casamento ou áreas pessoais. Nada é apagado só por não estar na vitrine. |
| Operação específica | Recursos, catálogos e fluxos próprios de cada organização, com permissões e dados isolados. | Não derive permissão de uma aba oculta. Nada interno acessível a visitante ou a outra organização. |

**A, recomendo testar primeiro: “Caderno de campo contemporâneo”.** Fundo mineral claro, texto grafite, acento único de marca (escolher tonalidade por contraste), imagens que parecem página de relatório e grade inspirada em projeto. Mostre um fluxo Cronograma → ocorrência com foto → relatório de demonstração. Um diagrama ou recorte legível no celular; nada 3D bloqueando conteúdo.
**B, alternativa: “Central de operações”.** Fundo escuro e demonstração recortada do painel com dados sintéticos, acento de status e estrutura mais densa. Pode valorizar controle e operação, mas se ficar indistinta de SaaS genérico ou esconder evidência sob contraste baixo, descarte. Reuse ritmo, contraste e tokens no app sem forçar o mesmo fundo da vitrine.

## Frentes e marcos

1. **Mapa e preservação.** Auditar menu recente e rotas legadas; classificar cada módulo como núcleo público, ferramenta independente, pessoal/lazer ou operação específica. Rastrear dependências de organização em nomes, status, formulários, modelo de dados, arquivos, exportação, papéis e opções fixas. Salvar baseline de login, rotas, favoritos e permissões antes de mover a entrada.
2. **Vitrine em preview.** No React/Vite, avaliar pré-renderização/HTML estático para as rotas que precisam ser encontradas, sem trocar stack por padrão; não fazer o visitante baixar o app logado só para ler a página. Design e URL em preview separado ou rota isolada e reversível; manter a entrada que os usuários atuais já usam antes da migração. Demonstração com arquivo fictício: “Obra Horizonte”, uma frente atrasada, registro de foto sintética e relatório de exemplo. Cortar recursos ainda não sustentados pelo app.
3. **Primeiro valor.** Testar fluxo visitante → demo → primeiro espaço/projeto (quando disponível) → primeira tarefa ou relatório. Ajudar sem impor tour; incluir estado para profissional trabalhando sozinho. Faça testes moderados com profissionais de fora e registre onde buscam o primeiro passo. Mantenha link para login de usuários atuais.
4. **Porta para público real.** Antes de abrir cadastro/acesso, validar separação de espaços no servidor, papéis, convites, arquivos e exportações, ambientes e banco, recuperação e suporte. Usar contas sintéticas de organizações A/B em teste e verificar que só seus próprios registros e arquivos são exibidos. Remover ativos específicos da vitrine e checar títulos, imagem social, cache e política de indexação; segurança e privacidade são gates separados do design.
5. **Lançamento gradual, quando autorizado.** Verificar tarefas usuais e ligações antigas nos navegadores/alvos reais; manter rollback de rotas e monitorar conclusão da primeira tarefa e erros. Não confundir visita, clique ou exposição do preview com abertura do produto.

**Primeira entrega recomendada:** protótipo navegável da home pública em branch de preview, com as duas direções testadas em 390/1440 e a demonstração de uma única obra fictícia. Valide se quem nunca usou identifica público, benefício e próximo passo sem explicação. Não publicar o app, trocar login, dados, acesso ou marca automaticamente.
