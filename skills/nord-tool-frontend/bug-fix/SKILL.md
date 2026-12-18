# Frontend: corrigir bug

1. Reproduza o problema e identifique rota, componente e estado envolvidos.
2. Confira console, chamadas de rede e comportamento em tamanhos de tela relevantes.
3. Corrija a causa sem alterar fluxos não relacionados e preserve acessibilidade.
4. Atualize ou adicione teste focado quando houver cobertura adequada.
5. Rode lint/build/testes aplicáveis. Antes do push, rode `scripts/verificar.sh`; se a entrega passar de 500 linhas contadas, use a skill `parte-incremental`. Siga as policies globais de Git, com a branch nomeada `fix-<slug>-<resumo>` conforme `policies/features.md`. Publique a branch, abra PR para `develop` e siga o nível de autonomia do projeto (`policies/autonomia.md`): no nível 0 o agente abre o PR e para, e uma pessoa mescla. Se o defeito estiver numa feature registrada, acrescente a correção ao `README.md` dela em `features/<slug>/`.
