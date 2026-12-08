# Build, licenças, loja e portal

## Antes de empacotar

- Registre commit, versão de engine/export templates, dependências fixadas, comando de build, flags de produção, alvo, portas e arquivos de saída. Gere diretório limpo; inspecione o pacote para ausência de chaves, dados reais, arquivos de editor e sourcemaps não intencionais. Não coloque segredos no cliente.
- Preserve projeto, fontes editáveis e créditos; export não é fonte. Faça build reproduzível onde a toolchain permitir. Anote checksums ou identifique o build com ID verificável; smoke sempre no mesmo pacote que será distribuído.
- Para códigos, texturas, fontes, sons, músicas, plugins, modelos e dados de demonstração: registre autor, URL, licença/versão, custo/recibo se aplicável, atribuição e permissão para redistribuição/comercialização. Verifique se a licença cobre a arte, não só o código do repositório. Não trate conteúdo “grátis para baixar”, fan art ou ROM como licença. Em produção comercial ou incerteza, peça revisão adequada em vez de fazer afirmação jurídica.

## Web: do build ao portal

1. Rode o build servido por HTTP/HTTPS no caminho que vai receber o jogo, não via arquivo solto ou servidor dev. Teste subpasta, links diretos, case de arquivos, assets ausentes, CORS e 404. Baseline: nova sessão → clique/toque inicial → rodada → pausa → fim → retorno ao portal.
2. Se usar WASM, confirme MIME, compressão/bytes e carregamento no host alvo. Se um export com threads exigir isolamento cross-origin, confirme cabeçalhos e compatibilidade com o iframe e recursos externos antes de escolhê-lo. Se o portal não comportar, use build sem threads quando suportado ou outro caminho explícito; não altere cabeçalhos globais sem teste de integração. Consulte a documentação da versão de export.
3. Não force autoplay; inicialize/retome áudio na ação do jogador e ofereça mute/volume. Em pausa, aba oculta ou saída, desative input e áudio quando aplicável. Se o navegador não oferecer fullscreen ou armazenamento no contexto final, deixe o jogo utilizável e explique a limitação.
4. Ao embutir: dê título ao iframe, valide resize, orientação, foco, política de navegação e permissões mínimas. Integrações com host (por exemplo estado de pausa) usam mensagens estritamente verificadas por origem e formato; não embarque credenciais ou APIs administrativas. O jogo isolado deve abrir sem acoplar-se a toda a página.
5. Assets com hash e entrada com estratégia de atualização coerente: teste atualização a partir de cache de versão anterior sem misturar HTML e pacotes WASM/JS incompatíveis. Use migrações de save e mantenha caminho de retorno para build anterior se não quebrar schema.
6. **Portais terceiros:** só adote SDK, anúncios, login e métricas após confirmar exigência e autorização. Use uma camada adaptadora; preserve modo local sem o SDK. Em itch.io, confirme o ponto de entrada e requisitos de arquivos/zip na documentação. Em CrazyGames, revalide requisitos técnicos e de preview do momento; não imponha as mesmas regras a portais diferentes.

## Desktop e mobile nativo

- **Desktop:** exporte para arquitetura e sistema definidos; declare requisitos, instalação/portable, persistência por usuário e controles. Teste pacote em máquina limpa sem Node, editor ou assets do repo. Confirme launcher, abrir offline, fullscreen/janela, idioma, controle USB/Bluetooth, atualização, desinstalação e eventual assinatura/notarização no destino.
- **Android:** separe APK de teste do artefato exigido pela loja. Confira identificador, arquitetura/ABI, versões mínimas, assinatura/keystore sem expor segredos, permissões, faixa interna e upgrade a partir da versão anterior. Teste navegação de sistema, área segura, teclado, pausa na volta do app e bateria/aquecimento.
- **iOS:** planeje toolchain e assinatura exigidas pela plataforma, aparelho real, áreas seguras e distribuição de teste. Compare requisitos da App Store e do pacote da versão; não prometa lançamento só por rodar no navegador ou simulador.
- **Loja:** reconfirme políticas atuais do destino, faixa de testes e materiais na documentação primária. Metadados, classificação, privacidade e compatibilidade devem descrever o que o produto faz; não anunciar funcionalidades não testadas. Abra homologação e execute smoke antes de produção. Publicação só com autorização para aquele destino.

## Entrega e rollback

Monte um quadro: **ID do build | plataformas | primeiro ciclo | save/upgrade | licenças | regressões conhecidas | caminho de rollback**. Mantenha catálogo/rota localizados se integrado a portal e confirme que outros jogos seguem acessíveis. Guardar o build anterior não resolve rollback se a nova versão escreveu save incompatível: trate downgrade na migração ou documente recuperação.

Fontes: [Godot Web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html), [Godot Android](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html), [Godot iOS](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_ios.html), [MDN autoplay](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay), [itch.io HTML5](https://itch.io/docs/creators/html5), [CrazyGames: requisitos técnicos](https://docs.crazygames.com/requirements/technical/), [Google Play: requisitos oficiais](https://developer.android.com/distribute/best-practices/develop/target-sdk), [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/).
