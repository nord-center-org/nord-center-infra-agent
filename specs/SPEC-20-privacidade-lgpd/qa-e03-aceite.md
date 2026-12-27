# SPEC-20 E03 — roteiro de aceite das telas públicas

Preparação de QA, sem implementação nem reserva. A E03 só começa após a aprovação humana dos textos da E01 e a integração da reserva. A E02 já fornece o contrato de aceite. Use exclusivamente dados fictícios e respostas simuladas; o aceite em Android é uma verificação separada.

## Contrato conferido e pontos de integração

- `App.tsx`: colocar as três páginas públicas no mesmo nível de `/login` e `/cadastro`, fora de `RotaProtegida`. Linkar no rodapé do login e em Configurações. O aviso autenticado não pode impedir a abertura dos textos nem a saída da conta.
- `GET /publico/documentos`: fornece pares `{ documento, versao }`, não o conteúdo nem a data. A página deve exibir texto, versão e data da mesma revisão aprovada. Se o frontend ainda não tiver essa revisão disponível, não rotular o texto anterior com a versão nova nem oferecer seu aceite; mostrar indisponibilidade e recuperação. A fonte do conteúdo versionado precisa ser acertada na implementação, inclusive para a política de cookies, sem inventar campos na API atual.
- `POST /auth/cadastro`: enviar juntos `versaoPrivacidade` e `versaoTermosUso` efetivamente lidas. O backend mantém compatibilidade com clientes antigos que omitem ambas; portanto, no frontend novo, o envio fica indisponível se faltar aceite ou se uma versão não puder ser confirmada. A política de cookies é informativa e os termos de assinatura ficam fora deste cadastro.
- `GET /auth/me`: consultar `documentosPendentes` da conta autenticada. Não concluir que não há pendências a partir do token salvo ou de um erro de rede. Para cada texto exigido, `POST /conta/aceites` envia `{ documento, versao }`; reconsultar `/auth/me` antes de liberar o app. Manter saída e leitura acessíveis em falha ou pendência.
- `Cadastro.tsx` mantém seus campos em estado local. A leitura dos textos durante o cadastro deve preservar esse estado na volta, inclusive via botão Voltar no Android. Não gravar a senha em URL, armazenamento do navegador, logs ou telemetria.

## Cenários de QA

| Cenário | Resultado esperado |
|---|---|
| Navegação anônima | As três rotas abrem direto e pelo rodapé; versão e data correspondem ao texto exibido. Nenhuma redireciona ao login. |
| Sem aceite ou sem resposta de versões | Nenhum POST de cadastro; mensagem clara, nova tentativa e links continuam acessíveis. Termos de assinatura não aparecem como requisito. |
| Cadastro aceito | Um único POST envia as duas versões reais do cenário. Simular confirmação de cadastro sem entregar e-mail. |
| Versão mudou entre leitura e envio | Simular 409 `VERSAO_DESATUALIZADA`; reconsultar documentos, invalidar o aceite anterior e pedir nova leitura. Os campos continuam preenchidos. O reenvio só acontece por ação da pessoa. |
| API já anuncia versão que a página ainda não consegue exibir | Não oferecer aceite nem aproveitar a caixa marcada para outra revisão; orientar nova tentativa sem apagar os campos. |
| Sessão existente com dois textos pendentes | Aviso leva à versão vigente e exige os dois; se o primeiro for aceito e o segundo falhar, reconsulta mostra apenas a pendência restante. Só libera quando a API confirma que não há pendências. Após recarga, o estado vem da API. |
| Timeout ou falha ao consultar pendências | Exibir falha e opção de reconsulta, não simular lista vazia; saída da conta e leitura pública continuam disponíveis. |
| Ida e volta por teclado e no Android | Abrir cada link a partir do formulário preenchido; voltar pelo controle do app e pelo botão do sistema; conferir preservação dos campos e foco no controle acionado. Registrar navegador, viewport e se houve teste no APK físico. |

Não aprova texto, não muda a E01, não escreve no painel e não publica nada no NordTool.
