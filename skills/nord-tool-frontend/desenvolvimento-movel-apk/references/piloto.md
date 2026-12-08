# Piloto sintético: anexo de vistoria em app web empacotado

O produto fictício “Mapa de Campo” já tem formulário web. Objetivo: quem coleta apontamento em campo consegue registrar rascunho, anexar foto ou PDF e confirmar envio em celular, sem perder texto ao rotacionar ou voltar da câmera. Há login de teste, não há coleta de dados reais. Variante homologação recebe artefato separado; produção e loja fora do piloto.

## Passo a passo

1. Fixe baseline: versão instalada, tela no navegador, versão do wrapper e WebView. Confirme build web → assets do Android → variante efetiva; compare um marcador de revisão inofensivo para não testar cache ou pacote antigo.
2. Escolha o caminho existente: manter o formulário web e puxar seleção de foto/PDF pelo SO se a interface do navegador não atender no APK. Capacidade contratada: selecionar/cancelar/anexar, editar descrição, guardar rascunho onde permitido, confirmar envio quando servidor retorna. Se a câmera não estiver autorizada, permitir foto existente/retomar descrição; não mascarar falha como sucesso.
3. No aparelho: instalar do zero; login; descer ao último campo, abrir IME, escrever texto grande e salvar; abrir seletor e cancelar; anexar foto sintética e PDF com nome longo; rotacionar e sair para câmera. Repetir com seleção negada e gesto voltar. Rascunho tem de manter texto e estado previsto. A interface mostra por que a foto não entrou quando houve falha.
4. Interromper rede durante upload; mandar app ao fundo e retomar. Só mudar status após confirmação. Repetir toque duas vezes e recuperar sem criar dois registros, com chave idempotente se houver envio enfileirado. Revogar sessão e entrar com perfil B: confirmar que rascunho de A não fica visível/compartilhável. PDFs de teste não usam dados reais.
5. Gerar APK homologação assinado conforme canal e produzir relatório SHA-256 + assinatura/ID/versionCode. Testar atualização sobre versão homologação anterior compatível sem limpar dados; executar novamente fluxo crítico. Para caso Play fictício, gerar AAB e exercitar conjunto de APKs via bundletool em dispositivo de teste, sem enviar à loja. Quando distribuição for pedida, repetir gate correspondente.

## Matriz mínima para o piloto (adapte ao produto)

| Eixo | Cobertura de exemplo | Evidência |
|---|---|---|
| Dispositivo | Telefone físico, tablet físico ou emulador identificado, SDK mínimo em emulador e Android moderno suportado; aparelho real para câmera/gestos | Modelo, API, WebView, variante, janela e meios de entrada. Emulador não vira “tablet físico”. |
| Layout | Retrato, paisagem, split-screen, teclado aberto, gesto/emulação de botão Voltar; fontes ampliadas e TalkBack | Sem sobreposição com barras/IME; CTA alcançável, rascunho e semântica mantidos. |
| Conectividade | Online, offline antes de abrir, perda durante envio, retorno e sessão expirada | Estado exibido corresponde à fila/servidor; não perde ou duplica registro. |
| Distribuição | APK fresh e atualização; AAB via APK set ou trilha autorizada quando aplicável | ID/assinatura/versionCode corretos e fluxo crítico repetido. |
| Performance | Arranque frio e reabertura; 3 repetições com rede e dispositivo fixos | Registre mediana e pior tempo. Exemplo de meta de piloto: formulário utilizável em ≤ 3 s no aparelho escolhido, medido até poder interagir, não até splash. |

Use teste web para estado e regras, teste de integração para contratos de ponte e dispositivo para SO. Automatize fumaça de login/formulário quando estabilizar; faça seletor, permissões, IME e acessibilidade manualmente se a automação não reproduz. Não grave logcat com token, URI ou usuário real. Para regressão de arranque nativo, avalie [Macrobenchmark](https://developer.android.com/topic/performance/benchmarking/macrobenchmark-overview).

## Gates de saída

- **G0 Escopo:** distribuição autorizada, variante, versões, dispositivo alvo e baseline descritas.
- **G1 Funcional:** fazer e retomar tarefa em APK; ação, arquivos e estados corretos; web e desktop não regrediram se compartilhados.
- **G2 Sistema:** orientar/redimensionar, input/IME, volta/link e permissão/negação atendem a matriz; sem controle inacessível.
- **G3 Segurança:** release aponta para ambiente correto, ponte isolada, nenhum dado de outro perfil, opções de armazenamento/permissões revisadas.
- **G4 Artefato:** hash, ID, assinatura e versionCode conferidos, smoke em instalação e atualização; para Play, AAB/trilha/políticas verificados conforme escopo.
- **G5 Entrega:** status distinguido como gerado, instalado, enviado, em revisão ou disponível; declare qualquer gate não medido e como reproduzir.

Modelo: revisão | APK/AAB | variant | ID/versões | hash | device/API/WebView | instalação/atualização | resultado | limitações. Um piloto sem ambiente físico ou assinatura disponível pode ser entregue como preparação técnica, não como APK certificado ou release comprovado.
