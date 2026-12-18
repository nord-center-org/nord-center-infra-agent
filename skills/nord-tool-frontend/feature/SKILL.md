# Frontend: implementar funcionalidade

1. Leia `projects/nord-tool-frontend.md` e `steering/nord-tool-frontend/`. Classifique o pedido e defina slug, versão e nome da branch conforme `policies/features.md`; se a feature já tiver pasta em `features/<slug>/`, leia a ficha e todas as versões.
2. Inspecione componentes, rotas, estado e chamadas de API existentes antes de editar.
3. Preserve React/TypeScript e os padrões de UI do projeto; considere estados de carregamento, vazio, erro e sucesso.
4. Mantenha acessibilidade e comportamento responsivo consistentes com as telas próximas.
5. Rode lint, build e testes aplicáveis conforme o steering do frontend. Antes do push, rode `scripts/verificar.sh`; se a entrega passar de 500 linhas contadas, use a skill `parte-incremental`.
6. Antes de escrever plano, código ou documentação, crie uma branch baseada no `develop` atualizado. Mantenha nela todo o trabalho até completar o plano e as verificações; não edite, commite, faça push ou integre diretamente em `develop`. Publique a branch, abra PR para `develop` e siga o nível de autonomia do projeto (`policies/autonomia.md`): no nível 0 o agente abre o PR e para, e uma pessoa mescla. Se aprovação humana for obrigatória, deixe o PR aberto. Registre a entrega em `features/<slug>/` no `nord-center-infra-agent`, numa branch com o mesmo nome, conforme `policies/features.md`.
