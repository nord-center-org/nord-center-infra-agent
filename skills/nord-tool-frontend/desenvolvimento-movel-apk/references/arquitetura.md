# Arquitetura e ambiente Android

## Decisão pelo produto

| Opção | Use quando | Não presuma |
|---|---|---|
| Web/PWA | A instalação no navegador, links públicos e atualizações web bastam; acesso a funções do aparelho está confirmado na combinação navegador/OS. | Instalável não implica uso offline; service worker e APIs opcionais pedem origem segura e verificação de suporte. |
| Empacotar web com Capacitor | Há app web a preservar, mas são necessários artefato Android, integração nativa ou canal Play. Contrate funcionalidades da ponte com interfaces simples e alternativas web. | Um template genérico de WebView não resolve sessão, downloads, teclado, seletor de arquivo, navegação ou cookies sozinho. |
| Android nativo | As tarefas dependem intensamente de APIs nativas, desempenho, trabalho em segundo plano, acessibilidade ou UI complexa específica. | A migração compensa por si; compare custo de manter duas experiências e teste uma fatia real antes. |
| Multiplataforma com interface própria | Existe necessidade sustentada de Android + iOS e o time pode operar ferramenta/pipeline diferentes. | Reutilizar UI web existente sem esforço; prototipe a tarefa licenciada que mais depende da plataforma. |

Para manutenção de Android em app web existente: leia lockfile, scripts, Gradle Wrapper, plugins, flavor/variant, manifest mesclado, webDir e código da Activity. Separe endpoint HTTPS público/privado, ambiente de teste e preview do servidor de desenvolvimento. Em Capacitor empacotado, o bundle web vai para o app; API pode estar remota. “Abre no navegador via IP” não quer dizer que o APK chamou a mesma origem ou atualizou os assets. Inspecione a configuração efetiva e o resultado instalado.

## Capacidades e serviços

- Defina contrato da capacidade (tirar foto, selecionar PDF, abrir link, persistir rascunho) e mapa web/Android. Detecte suporte antes de chamar plugin; trate cancelamento e erro como resultados diferentes. Não leia telemetria sensível nem introduza plugin se seletor do sistema atende.
- Agrupe sessão/rede na camada de API; evite regras de autorização divergentes entre web e app. Downloads, callbacks de login e links profundos devem funcionar mesmo após retomada/process death, quando aplicável.
- Garanta que assets/versionamento correspondem à mesma revisão. Após build web, sincronize nativo com as ferramentas fixadas do projeto. Se servir web remota for uma escolha real, trate indisponibilidade, compatibilidade de versão e fallback; não use servidor de desenvolvimento no release.
- Em apps próximos ao NordTool, escolha um módulo com entrada no navegador, formulários e arquivos para verificar paridade. Preserve roteamento de desktop e lançamento via APK; não presuma que conteúdo privado atrás de login passa a ser público.

## Curadoria por adoção e encaixe

GitHub API, 08/12/2026; estrelas aproximadas do repositório. Licenças das ferramentas, não de plugins/ativos. Não instale só porque está na lista.

| Repositório | Estrelas | Licença | Papel |
|---|---:|---|---|
| [Flutter](https://github.com/flutter/flutter) | 181,7 mil | BSD-3-Clause | Interface própria multiplataforma quando justificada. |
| [React Native](https://github.com/react/react-native) | 127,1 mil | MIT | Interface nativa via React; não é encapsulamento DOM de uma SPA. |
| [Android Architecture Samples](https://github.com/android/architecture-samples) | 45,9 mil | Apache-2.0 | Referência para responsabilidade de camadas/testes. |
| [Appium](https://github.com/appium/appium) | 22,3 mil | Apache-2.0 | E2E quando a equipe já tem drivers/infra para apps nativos/híbridos. |
| [Now in Android](https://github.com/android/nowinandroid) | 22,2 mil | Apache-2.0 | Amostra oficial Android, útil para decisões em código nativo. |
| [Capacitor](https://github.com/ionic-team/capacitor) | 17,2 mil | MIT | Ponte pragmática para UI web existente. |
| [Maestro](https://github.com/mobile-dev-inc/Maestro) | 16,7 mil | Apache-2.0 | Smoke declarativo na interface móvel, quando dá para repetir em CI/dispositivo. |

Para adicionar ferramenta: confirme números/atividade, licença e compatibilidade, fixe a versão e use fonte oficial; não execute instaladores copiados de issues. Ferramentas são opcionais: Android Studio, SDK/ADB e o Gradle do projeto já permitem o fluxo básico.

Fontes: [instalação PWA](https://web.dev/learn/pwa/installation), [Android no Capacitor](https://capacitorjs.com/docs/android), [workflow Capacitor](https://capacitorjs.com/docs/basics/workflow).
