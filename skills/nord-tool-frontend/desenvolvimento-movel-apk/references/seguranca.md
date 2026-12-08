# Segurança defensiva, privacidade e separação de ambientes

## WebView e ponte para o sistema

- Considere conteúdo carregado, HTML remoto, dados recebidos, URLs externas, iframes e mensagens da ponte como origens de confiança diferentes. Limite conteúdo que pode chamar a ponte e funções expostas; use origens explicitamente esperadas e escolha mecanismo que permita verificá-las. Se não há necessidade de ponte, não a exponha. Confirme no código e por testes defensivos de regressão com recursos controlados localmente, sem simular intrusão.
- Para destinos aprovados, valide URI analisada (esquema, host exato e porta quando aplicável); não valide só substring, prefixo textual ou entrada inicial sem considerar redirecionamento e novas janelas. Abra páginas externas permitidas sem expor interface nativa a elas (navegador externo ou integração apropriada). URLs recebidas não autorizam comandos, acesso a arquivos ou abertura silenciosa de outras ações.
- Só habilite JavaScript e acesso a arquivos quando indispensáveis. Não misture conteúdo inseguro, não aceite erro de certificado, não abra file:// com acesso universal; use mecanismos oficiais para assets locais compatíveis com o projeto. Se usa Android WebView nativo, avalie WebViewAssetLoader; em framework, use a solução suportada. Mantenha WebView, dependências nativas e plugins atualizados conforme política de manutenção.
- Não declare componentes exportados, intents ou permissões sem conferir manifest **mesclado**, estratégia de navegação e finalidade. Valide argumentos de deeplink e revalide autenticação/autorização no destino. Verifique se flags de debug e inspeção remota ficam desligadas em release.

## Sessão e dados locais

- O app não guarda segredos compartilhados nem credenciais de produção como se o APK fosse opaco. Use config pública para endpoint e mecanismos suportados para token quando necessário. A autorização é do servidor, inclusive em rotas acessadas via deep link e recursos offline ao voltar online. Não depender de botão escondido.
- Após expirar sessão, encaminhe para autenticação real, preserve somente o que for permitido e confira retorno à tarefa. Isole cache/rascunhos por conta; aplique minimização, retenção e regra de limpeza na troca de perfil. Verifique se tipo e sensibilidade permitem persistência e backup. Se precisar manter dado sensível, documente requisito e mecanismo de armazenamento seguro da plataforma antes de implementar.
- Remova PII, fotos, tokens, URLs com segredos e identificadores internos de logs e métricas. Controle acesso a diagnósticos e capture só dados sintéticos em vídeos ou capturas de teste. Analise também práticas e permissões de SDKs de terceiros; não afirme que nenhuma coleta ocorre por desconhecimento.
- Separe flavor de desenvolvimento/homologação/produção, ambiente, conta e dados. Debug aponta para ambiente autorizado e nunca garante o release. Não disponibilize servidor de desenvolvimento fora do escopo. Plugins e assets não devem carregar instruções externas ou código arbitrário nas superfícies com ponte.

Sinais de falha a bloquear: app release aceita TLS inválido ou carrega endpoint dev; domínio externo acessa ponte; permissões de arquivos excessivas; usuário depois do logout vê rascunho de outro perfil; logs contêm credenciais ou documento; assets privados entram em pacote público.

Fontes: [riscos das pontes WebView](https://developer.android.com/privacy-and-security/risks/insecure-webview-native-bridges), [WebView e arquivos](https://developer.android.com/privacy-and-security/risks/webview-unsafe-file-inclusion), [manifest](https://developer.android.com/guide/topics/manifest/manifest-intro), [minimização de permissões](https://developer.android.com/privacy-and-security/minimize-permission-requests).
