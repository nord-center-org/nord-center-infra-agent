# Skills por projeto

Escolha primeiro o repositório alvo e carregue skills somente de seu diretório. As regras de permissão em `../policies/` são globais.

- `nord-tool-backend/`
  - [Criar um endpoint](nord-tool-backend/endpoint/SKILL.md): SQL, repository, service com teste, controller, rota e doc, nessa ordem.
- `nord-tool-frontend/`
  - [Design web profissional](nord-tool-frontend/design-web-profissional/SKILL.md): landing pages, design system, auditoria e estudo de caso do NordTool público.
  - [Modelagem 3D com Blender](nord-tool-frontend/modelagem-3d-blender/SKILL.md): objetos, cenas, materiais, validação e exportação.
  - [Criação de avatares](nord-tool-frontend/criacao-avatares/SKILL.md): identidade, rig, animação, integração e aprovação.
  - [Projetos de engenharia](nord-tool-frontend/projetos-engenharia/SKILL.md): projeto civil, CAD/BIM, memorial, coordenação e emissão.
  - [Desenvolvimento de jogos](nord-tool-frontend/desenvolvimento-jogos/SKILL.md): do primeiro protótipo aos testes e à publicação.
  - [Desenvolvimento móvel e APK](nord-tool-frontend/desenvolvimento-movel-apk/SKILL.md): experiência no celular, arquitetura, empacotamento, testes e distribuição.
- `nord-tool-scripts-sql/`
  - [Migração SQL](nord-tool-scripts-sql/migracao-sql/SKILL.md): do DDL repetível ao pipeline do Railway.

Nos três projetos:

- `parte-incremental`: dividir uma entrega acima de 500 linhas em partes da branch mãe ([procedimento](../policies/references/parte-incremental.md)).
- `revisao-seguranca`: checklist genérico antes de abrir ou aprovar um PR ([checklist](../policies/references/revisao-seguranca.md)).

Antes do push, rode `scripts/verificar.sh` no repositório: ele roda localmente os gates do CI.
