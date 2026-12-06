# Drumcam

| | |
|---|---|
| Slug | `drumcam` |
| Status | ativa |
| Versão atual | [v9](v9.md) |
| Repositórios | nord-tool-backend, nord-tool-frontend |
| Onde no app | Estúdio (antigo Repertório) → Gravação, e o modo câmera dentro do app NordTool (6.0+) |

## O que faz

Um app Android (APK) que transforma um celular antigo em câmera fixa e outro celular em controle. A câmera fica parada no local, por exemplo na igreja, ligada na tomada e de tela apagada. Pelo controle, no mesmo Wi-Fi, a pessoa vê a prévia, manda gravar e parar, vê e baixa os vídeos. Também publica direto no YouTube, com título no padrão, descrição, tags, playlist e uma thumb escolhida da biblioteca salva. Quem envia o vídeo ao YouTube é o próprio celular-câmera, então o arquivo pesado não passa pelo celular do controle.

## Regras de negócio vigentes

> **Dois modos de câmera.** As regras RN-01 a RN-17 valem para a **câmera do app** (modo nativo da v1/v2: grava no celular e publica no YouTube, controlada no Wi-Fi com PIN ou pelo relé com a conta). A **câmera ao vivo** do Estúdio (RN-18 a RN-28, desde a v3) segue só as próprias regras: não exige o mesmo Wi-Fi nem PIN (a conta autoriza) e tem prévia ao vivo também durante a gravação.

- **RN-01** Um único APK com dois modos, escolhidos na primeira abertura e lembrados: câmera ou controle. _(v1)_
- **RN-02** (Câmera do app, controle local.) Os dois celulares precisam estar no mesmo Wi-Fi. A câmera se anuncia na rede (NSD `_drumcam._tcp`) e o controle a acha sozinho; também dá para digitar o endereço `IP:porta` mostrado na câmera. _(v1)_
- **RN-03** (Câmera do app, controle local.) Todo comando exige o PIN de 6 dígitos mostrado na tela e na notificação da câmera. Depois de 10 PINs errados, o IP fica bloqueado por 5 minutos. O PIN pode ser trocado pelo painel. _(v1)_
- **RN-04** A câmera fica ativa em segundo plano (serviço com notificação fixa), segurando CPU e Wi-Fi, e tenta voltar sozinha quando o celular reinicia. _(v1)_
- **RN-05** (Câmera do app.) A prévia só existe fora da gravação. A câmera se fecha sozinha 20 s depois do último pedido de prévia, para economizar bateria e evitar calor. _(v1)_
- **RN-06** A gravação é em 1080p, ou 720p quando o aparelho não tem 1080p ou a pessoa escolhe, com vídeo até 12 Mbit/s e áudio AAC de 192 kbit/s. O celular pode ficar em pé ou deitado. O áudio vem do microfone ativo (o iRig, quando ligado), e há a opção "sem processamento" para não comprimir a bateria. _(v1)_
- **RN-07** Perto de 3,8 GB, abaixo do limite de 4 GB do MP4 de muitos aparelhos, a gravação continua num arquivo novo (`-p2`, `-p3`…). _(v1)_
- **RN-08** O título vem do modelo `{evento} - {musica} - Drumcam {data}`, editável. A data é a da gravação; o último evento usado vem preenchido. Descrição e tags também têm modelo. _(v1)_
- **RN-09** As thumbs ficam salvas no celular-câmera, reduzidas no controle para no máximo 1280×720 e 2 MB, o limite do YouTube. Na publicação a pessoa escolhe uma ou nenhuma. _(v1)_
- **RN-10** O login no YouTube usa o fluxo de dispositivo do Google: a câmera mostra um código, e a pessoa confirma em google.com/device. As credenciais OAuth (tipo "TVs e dispositivos de entrada limitada") são criadas pelo dono do canal e ficam só no celular-câmera. O painel nunca devolve o segredo. _(v1)_
- **RN-11** O envio é retomável. Se a rede cair, a câmera pergunta ao YouTube até onde chegou e continua de lá. Ao religar o serviço, os envios pendentes recomeçam. Thumb e playlist são aplicadas depois; se falharem, o vídeo fica publicado com um aviso. _(v1)_
- **RN-12** A visibilidade padrão é privada. Enquanto o projeto da API não passar pela auditoria do YouTube, o YouTube força privado em qualquer escolha. _(v1)_
- **RN-13** Não dá para apagar nem publicar o vídeo que está sendo gravado, nem apagar um vídeo no meio do envio. _(v1)_
- **RN-14** O Drumcam faz parte do app NordTool (6.0+): em Repertório → Drumcam, dentro do app, "Usar este celular como câmera" liga o modo câmera e "Controlar no Wi-Fi" acha a câmera e abre o painel completo. O app Drumcam separado (`drumcam.apk`) deixa de ser necessário. _(v2)_
- **RN-15** Pela internet, de qualquer lugar: a câmera fica conectada ao relé do NordTool com a conta do app (aparelho registrado), e Repertório → Drumcam lista as câmeras da mesma conta e abre o painel ali mesmo. Só a mesma pessoa alcança as próprias câmeras; o PIN não é pedido porque a conta já autoriza. _(v2)_
- **RN-16** Pela internet passam comandos, estado, prévia e thumbs (até 1 MB por resposta; thumbs enviadas pela internet até 900 KB). O vídeo não desce pela internet: baixar só no mesmo Wi-Fi; publicar no YouTube continua indo direto da câmera. _(v2)_
- **RN-17** No computador, no mesmo Wi-Fi, Repertório → Drumcam abre o endereço da câmera (`IP:porta`) no navegador, com o PIN. _(v2)_
- **RN-18** A sub-aba Drumcam do Repertório passa a se chamar Estúdio na v3 e **Gravação** na v4 (`?aba=gravacao`; os links antigos `?aba=estudio` e `?aba=drumcam` continuam abrindo), com visual de mesa de transmissão e quatro partes: Mesa (o antigo Estúdio), Monitoramento, Galeria e Câmeras. _(v3, alterada na v4)_
- **RN-19** Câmera ao vivo: qualquer aparelho da conta (celular no app NordTool 8.0+ ou no navegador, ou um notebook com webcam) vira câmera em "Ser câmera". A imagem e o som vão por WebRTC direto para cada painel; o relé só passa o sinal (oferta, resposta e candidatos), sempre entre aparelhos da mesma conta. Até 9 câmeras por conta. A câmera mostra quantos estão vendo, mantém a tela ligada e pode escurecer a tela sem parar. _(v3)_
- **RN-20** A qualidade da transmissão segue o uso: baixa na grade do monitoramento (fluida, com pouca banda), média no estúdio e alta na tela cheia; quando duas telas usam a mesma câmera, vale a maior. _(v3)_
- **RN-21** Estúdio: escolher quais câmeras entram no vídeo (Fontes), a cena (lado a lado, janelinha, destaque, grade, empilhado, uma câmera) e o formato (16:9, 9:16, 1:1); arrastar e redimensionar cada câmera no programa (com ou sem manter a proporção), mudar a ordem, esconder, espelhar, preencher ou caber, cantos arredondados e posição numérica. _(v3)_
- **RN-22** Filtros por câmera: brilho, contraste, saturação, temperatura, matiz, preto e branco, sépia, desfoque e vinheta, com predefinições (Vívido, Palco, P&B, Sépia, Quente, Frio, Cinema); duplo clique volta ao padrão. _(v3)_
- **RN-23** Mixer de áudio: volume de cada câmera (até +6 dB) com medidor, mudo, solo, pan e volume mestre; dá para ouvir a mistura neste aparelho (desligado por padrão, para não microfonar). _(v3)_
- **RN-24** Gravação "Rápido": grava o programa ao vivo (até 1080p, 30 fps, MP4 quando o navegador grava MP4; senão WebM). "Alta qualidade": cada câmera também grava no próprio aparelho (8 Mbit/s, em partes guardadas no aparelho); ao parar, os arquivos vêm pelo WebRTC e o NordTool monta o vídeo com a mesma cena, filtros e volumes, alinhando as câmeras pelo relógio; leva o tempo do vídeo. A versão rápida fica salva de qualquer forma. _(v3)_
- **RN-25** Galeria: vídeos, clipes e fotos ficam neste aparelho e tocam ali mesmo, sem baixar; dá para renomear, baixar e apagar. Ao terminar uma gravação, a Galeria abre direto no vídeo. _(v3)_
- **RN-26** Monitoramento: todas as câmeras ao vivo em grade (automática, 2×2 ou 3×3) com nome, situação, bateria, gravando e data e hora; tocar numa abre a tela cheia, com zoom por pinça, rodinha ou botões (0,5×, 1×, 2×…; 0,5× e o tele trocam de lente, e sem zoom próprio o zoom é digital), duplo toque volta a 1×, foto na resolução cheia, clipe de 30 s, ouvir, lanterna, microfone, lente, resolução (até 4K) e renomear a câmera. _(v3)_
- **RN-27** Detecção de movimento (neste aparelho, com a tela aberta): compara quadros pequenos de cada câmera; com movimento em quadros seguidos, a câmera pisca em vermelho e entra na lista de Eventos, com bipe, notificação do aparelho (opcional) e clipe de 15 s na Galeria (opcional); sensibilidade de 1 a 10 e no máximo um aviso a cada 10 s por câmera. _(v3)_
- **RN-28** A câmera do app da v1/v2 (grava no celular, publica no YouTube, Wi-Fi com PIN) continua em Estúdio → Câmeras. _(v3)_
- **RN-29** Repertório passa a se chamar **Estúdio** no menu, no título, no tutorial e em Acessos (a rota `/gestao/repertorio` e o módulo `REPERTORIO` continuam). A área da tela fica escura, num ambiente de estúdio musical, com o tema claro ou escuro, como os Games; Músicas, Criar, o player e as cifras seguem o mesmo estilo (a aba Recebidas saiu na v5, RN-37). _(v4, alterada na v5)_
- **RN-30** No app NordTool 9.0+, a câmera ao vivo continua no ar com a tela apagada ou com o app em segundo plano, com a notificação "Câmera ao vivo no ar" enquanto transmite. Ela liga ao tocar em "Ser câmera" e, desde o app 10.0, só desliga no botão Parar da tela da câmera, mesmo fechando o app, e desde o app 11.0 roda em segundo plano com o celular livre, desligando também pelo Monitoramento ([app-android](../app-android/README.md) RN-21 a RN-23). _(v4, alterada no app-android v9 e v10)_
- **RN-31** No navegador (ou em app anterior ao 9.0), a câmera ao vivo só segue com a tela ligada; a tela da câmera avisa disso. _(v4)_
- **RN-32** Na Galeria, clicar num vídeo abre o editor; o olho assiste, renomeia, baixa e apaga. O editor:
  - divide, apaga, apara e muda a ordem dos trechos;
  - põe transições (escurecer ou clarear) e legendas, títulos e textos (importa e baixa SRT);
  - muda a cor por câmera e o formato (16:9, 9:16, 1:1);
  - desfaz e refaz;
  - salva o projeto sozinho no aparelho;
  - exporta, em tempo real, um vídeo novo na Galeria ("(editado)"), sem mexer no original.

  _(v5)_
- **RN-33** A gravação Rápido da Mesa guarda também cada câmera ao vivo separada (opção ligada por padrão, que dá para desligar), e a Alta qualidade guarda o arquivo de cada câmera alinhado; as trocas de layout feitas ao vivo vão junto. Só esses vídeos permitem refazer a posição das câmeras no editor. _(v5)_
- **RN-34** Layout por trecho: cada intervalo da gravação (marcado com I/O ou o trecho atual) pode ter um layout próprio, com as câmeras arrastadas, redimensionadas, escondidas, em janela num canto ou num layout pronto. Fora dos intervalos vale o layout geral. Cenas, destaques e textos ficam presos ao tempo da gravação: cortar não os desloca. _(v5)_
- **RN-35** Destaque de áudio por trecho: no intervalo, a câmera escolhida sobe de 0 a 18 dB e as outras descem de 0 a 40 dB, com rampa de 0 a 2 s (0,3 s por padrão) na entrada e na saída; fora dele, volta à mixagem normal (volume, mudo e pan por câmera). _(v5)_
- **RN-36** Tratamento do áudio no mestre: corte de ronco (80 Hz), corte de chiado (12 kHz), EQ de graves, médios e agudos (±12 dB), compressor, ganho final (−12 a +18 dB) e limitador em −1 dB. Áudio externo (mesa ou live, inclusive dentro de um vídeo): ao importar, sincroniza sozinho pela correlação dos ataques com a câmera de referência e mostra a qualidade do encaixe. O ajuste fino é em ms; tem volume próprio e a opção de usar só ele (as câmeras ficam mudas). Fica no aparelho junto do projeto. _(v5)_
- **RN-37** O Estúdio não tem mais a aba "Recebidas": as cifras compartilhadas com a pessoa aparecem em Músicas, na seção "Compartilhadas com você" (só quando há alguma), e o número de novas fica na aba Músicas. `?aba=recebidas` abre Músicas. _(v5)_
- **RN-38** A câmera ao vivo manda o som do microfone junto com a imagem; no app Android isso exige o app 13.0 ([app-android](../app-android/README.md) v11). Se o pedido de vídeo e som juntos falhar, a câmera tenta o som à parte. Sem som, a Mesa avisa no mixer ("Sem som", com o motivo, ou "Mic desligado", com o botão para ligar), e a tela da câmera e a faixa da câmera em segundo plano também avisam. _(v6)_
- **RN-39** Mesa → **Música de fundo**: escolhe uma música do Repertório (do aparelho e da conta) ou envia uma. O envio é o mesmo da aba Músicas, então a música aparece nos dois lugares. Tem tocar, pausar, voltar ao começo, posição e volume (0 a 150%). "Entra na gravação" (ligado) põe a música no mestre. "Tocar no alto-falante deste aparelho" (desligado) avisa do eco. "Tocar ao iniciar a gravação" (ligado) começa a música junto com a gravação. A última música escolhida reabre sozinha. _(v6)_
- **RN-40** Enquanto a música toca, o painel mostra o acorde de agora e o próximo, com quanto falta. Os acordes vêm da cifra sincronizada da música (com o transpor e a notação escolhidos) ou, sem cifra, da análise. Sem nenhum dos dois, o painel orienta a analisar ou escrever a cifra no Repertório. _(v6)_
- **RN-41** A gravação guarda a música e onde ela estava no início, desde que tenha tocado direto, sem pausa nem pulo depois de começar. A montagem em alta qualidade inclui a música no mesmo ponto. No editor da Galeria, o vídeo abre com ela como áudio importado, já sincronizado, com o volume usado. Apagar o vídeo apaga a cópia da música. _(v6)_
- **RN-42** Cada câmera tem **Girar 90°** e **Espelhar**, no Monitoramento (tela de foco) e na Mesa. O ajuste fica guardado pelo nome da câmera no aparelho que monitora e vale na prévia e na gravação: o compositor gira antes de recortar. _(v7)_
- **RN-43** Com zoom digital maior que 1×, um dedo ou o mouse arrasta a imagem para qualquer lado, sem sair da borda; duplo clique volta a 1×. _(v7)_
- **RN-44** Não há mais aba Câmeras. O conteúdo dela (este aparelho como câmera, câmeras da conta, câmera do app) é a seção recolhível **Ligar câmeras** no fim do Monitoramento, e a aba salva antiga abre o Monitoramento. Substitui o local da RN-28. _(v7)_
- **RN-45** Na Galeria, clicar num vídeo abre só a prévia, com Editar, Renomear, Baixar e Apagar; a claquete no canto abre o editor direto. Substitui a RN-32 nesse ponto. **Baixar** salva com nome limpo e a extensão real do formato. No app 14.0, o arquivo vai em pedaços de 1 MB para os Downloads, sem estourar a memória com vídeos grandes. _(v7)_
- **RN-46** Estúdio → **Call / Sala de Voz**: criar uma sala (código de 6 letras e números) ou entrar com um código, para até 8 músicos conversarem em áudio. O áudio vai direto entre os aparelhos (WebRTC); o servidor só apresenta os participantes e repassa o sinal, com bilhete de uso único. Trocar de aba não derruba a call. _(v8)_
- **RN-47** Na call: mutar, ensurdecer (também muta), indicador de quem está falando e volume de cada participante (0 a 200%). Quem cai aparece como "reconectando" por até 45 s e volta sozinho com o mesmo lugar; quem sai pelo botão some na hora; sala vazia acaba em 2 min. Só STUN por padrão; um TURN próprio pode ser somado por `VITE_ICE_SERVERS`, sem serviço pago. _(v8)_
- **RN-48** Com a Mesa aberta, a call recebe a mistura do Estúdio, e a gravação guarda a voz de cada participante numa trilha separada (inclusive quem entra no meio, no ponto certo), apagada junto com a gravação. A trilha do metrônomo só existe quando ele está ligado. No editor, cada trilha tem volume, mudo e solo, além do master; gravações antigas abrem como antes. _(v8)_
- **RN-49** Sincronia com as câmeras: a Mesa mede a latência das câmeras e atrasa a música e o metrônomo só no caminho da gravação, para o som bater com a imagem; há o modo Auto e o ajuste manual (0 a 1500 ms, salvo no aparelho). A alta qualidade, alinhada pelo relógio, não usa esse atraso. _(v8)_
- **RN-50** Editor da Galeria: a prévia segue o vídeo de referência ajustando a velocidade (sem saltos que pixelavam a imagem), e o áudio importado pode ser trocado por qualquer música do Repertório ou voltar para a música da gravação. _(v8)_

- **RN-51** Fechar o editor pelo botão ou por Esc grava a última edição no aparelho antes de sair. Se não for possível salvar, o editor permanece aberto e indica que a pessoa pode tentar novamente. _(v9)_
- **RN-52** Cancelar uma exportação interrompe o vídeo, encerra o gravador e descarta o arquivo parcial. Um novo envio só começa depois da limpeza. _(v9)_

## Onde está no código

- **Frontend:**
  - `drumcam/`: projeto Gradle separado do app NordTool (`br.com.nordtool.drumcam`, minSdk 21, sem bibliotecas), com:
    - `Gravador.java`: câmera e gravação;
    - `Servidor.java`: HTTP mínimo;
    - `ServicoCamera.java`: rotas do painel, PIN, NSD e travas;
    - `YouTube.java`: login e envio;
    - `Videos.java`: arquivos e metadados;
    - `ControleActivity.java`: descoberta e WebView;
    - `assets/painel.html`: painel servido pela câmera.
  - `public/app/drumcam.apk`: o APK publicado.
  - Editor de vídeo (v5): `src/react-app/components/drumcam/editor/` (`EditorVideo.tsx`, `motor.ts`) e as regras em `src/react-app/utils/editorVideo.ts` (com teste); as câmeras separadas e os projetos ficam nas lojas `faixas` e `edicoes` de `components/drumcam/armazenamento.ts`.
  - Som e música de fundo (v6):
    - `components/drumcam/MusicaDeFundo.tsx`;
    - `utils/musica/musicaDeFundo.ts`;
    - `adicionarMusica` em `components/repertorio/sincronizacao.ts`;
    - `compositor.musica()`;
    - `avisoDeAudio` em `utils/drumcamAoVivo.ts`, mostrado pelo `AvisoAudioCamera` da Mesa.
  - Sala de Voz (v8): `components/drumcam/voz/` (`SalaDeVoz.tsx`, `chamada.ts`, `ponteAudio.ts`), regras em `utils/salaDeVoz.ts`; trilhas por participante e atraso de sincronia em `compositor.ts`; `servidoresIce` e `atrasoDasEstatisticas` em `utils/drumcamAoVivo.ts`.
- **Backend (v8):** `DrumcamVozWriteController`, `DrumcamVozServiceImpl` e `DrumcamVozWebSocketHandler` (`/drumcam/voz/salas` e `/drumcam/voz/ws`, em memória).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-11-22 | App câmera + controle no mesmo Wi-Fi, com publicação no YouTube | `feature-drumcam` | [frontend#232](https://github.com/nord-center-org/nord-tool-frontend/pull/232), [infra#103](https://github.com/nord-center-org/nord-center-infra-agent/pull/103) |
| [v2](v2.md) | 2026-11-23 | No Repertório e dentro do app NordTool 6.0, no Wi-Fi e pela internet (relé do NordTool) | `feature-drumcam-v2` | backend, frontend (links nos PRs), infra (este PR) |
| [v3](v3.md) | 2026-11-23 | Estúdio: várias câmeras ao vivo (WebRTC), cenas, filtros, mixer, gravação rápida e em alta qualidade, galeria e monitoramento | `feature-drumcam-v3` | backend, frontend (links nos PRs), infra (este PR) |
| [v4](v4.md) | 2026-11-23 | Repertório vira Estúdio (ambiente próprio, cifras no estilo musical); câmera ao vivo com a tela apagada no app 9.0 | `feature-drumcam-v4` | frontend (link no PR), infra (este PR) |
| [v5](v5.md) | 2026-11-24 | Editor de vídeo na Galeria: layout das câmeras e destaque de áudio por trecho, tratamento do áudio, áudio da mesa sincronizado sozinho; sem a aba Recebidas | `feature-drumcam-v5` | [frontend#250](https://github.com/nord-center-org/nord-tool-frontend/pull/250), infra (este PR) |
| [v6](v6.md) | 2026-12-02 | Som das câmeras (app 13.0) com aviso na Mesa; música de fundo na Mesa com os acordes da cifra, na gravação e no editor | `feature-drumcam-v6` | [frontend#256](https://github.com/nord-center-org/nord-tool-frontend/pull/256), infra (este PR) |
| [v7](v7.md) | 2026-12-03 | Girar e espelhar por câmera, arrastar o zoom, Ligar câmeras no Monitoramento e download grande no app 14.0 | `feature-drumcam-v7` | frontend#272 |
| [v8](v8.md) | 2026-12-03 | Sala de Voz (call em áudio até 8), trilha por participante na gravação, som sincronizado com as câmeras, editor sem saltos e troca de faixa | `feature-drumcam-v8` | [backend#163](https://github.com/nord-center-org/nord-tool-backend/pull/163), [frontend#289](https://github.com/nord-center-org/nord-tool-frontend/pull/289), infra (este PR) |

| [v9](v9.md) | 2026-12-04 | Cancelamento seguro e salvamento da edição ao fechar | `feature-drumcam-v9` | [frontend#295](https://github.com/nord-center-org/nord-tool-frontend/pull/295), infra (este PR) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-12-06 | `fix-drumcam-baixar-gravacao` | [Baixar da Galeria do Estúdio no app 14.0](fix-baixar-gravacao.md) ("Não foi possível baixar o arquivo.") | [frontend#313](https://github.com/nord-center-org/nord-tool-frontend/pull/313) |
| 2026-12-06 | `fix-drumcam-duracao-download` | [Duração WebM e aviso de cópia parcial](fix-duracao-download.md) | Frontend e este PR |

## Dependências e impactos

Desde a v2 depende do backend só para o relé (`/drumcam/bilhete` e o WebSocket `/drumcam/ws`, em memória, sem banco) e vive dentro do app NordTool ([app-android](../app-android/README.md) v5, APK 6.0, assinado com a chave do NordTool). O painel é um arquivo só (`public/drumcam/painel.html`), servido pela câmera no Wi-Fi e pelo NordTool no modo relé. O `drumcam/` da v1 continua no repositório, mas não precisa mais ser instalado.

## v10 em revisão

[Salas de voz abertas e ingresso sem código](v10.md). A listagem é restrita a quem já pode usar o Estúdio; não muda a mídia WebRTC.
