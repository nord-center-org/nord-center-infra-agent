# E002 — Skill de jogos e pasta GameDev

Decisão P13 aprovada em 31/12. Os PRs infra #379 (bibliotecas especializadas, b969e6d) e #381 (ferramentas obrigatórias, d1a2bdc) estão mesclados; a mesma skill mantém as referências e os dez commits fixados.

## Entrega e prova

- O checkout de ferramentas da infra no disco D fica fora do OneDrive. A pasta física GameDev foi movida no mesmo volume para dentro desse checkout, sem copiar nem apagar conteúdo. O caminho anterior D:\GameDev é um junction de compatibilidade para o destino.
- Antes e depois: 79.899 arquivos, 11,64 GiB e 13 entradas na raiz. Os dez repositórios JoltPhysics, Terrain3D, Effekseer, godot_voxel, recastnavigation, material-maker, ozz-animation, meshoptimizer, FastNoiseLite e Hazel resolvem, pelo caminho antigo e pelo novo, exatamente os commits do lock.
- O .gitignore recusa a pasta inteira. O status do Git mostrou apenas arquivos de documentação, script e lock; nenhum clone, executável, cache, asset, segredo ou material externo foi incluído.
- Em checkout fora do OneDrive, o script padrão resolve GameDev na raiz da infra; a variável NORD_GAMEDEV e o alias Windows anterior continuam aceitos. Em skill instalada fora do checkout, usa o alias local ou a variável. Caminhos dentro do OneDrive e pastas arbitrárias dentro da infra são recusados. A opção -ConferirPasta somente valida e imprime o caminho, sem baixar ou instalar.
- Verificação: testar-caminho-gamedev.ps1 (6/6, inclusive OneDrive corporativo), validação das 44 features e 41 specs/740 etapas, sem instalação de ferramentas ou execução de motor externo. A prova de uso completo de cada ferramenta continua nas etapas da respectiva área, não nesta organização.

O checkout de ferramentas agora contém dados locais de desenvolvimento e não deve ser removido junto com worktrees temporárias. Nenhum ativo de terceiros entrou nos jogos nesta etapa.
