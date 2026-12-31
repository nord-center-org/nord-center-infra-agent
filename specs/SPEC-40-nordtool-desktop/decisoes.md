# SPEC-40 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Um núcleo, três embalagens

- **Decisão:** o Exe e o Apk são cascas finas sobre o Web; o Exe usa Tauri 2 sobre a WebView2 do Windows.
- **Por quê:** um código só para manter, instalador de 10 a 20 MB e motores da camada 2 baixados só quando a função é ligada.
- **Alternativas descartadas:** Electron (instalador e memória maiores) e app nativo separado (dois códigos).
- **Decidido por:** zzNICK (cruzamento dos planos aprovado em 29/12/2026)

### D2 — Nomes Web, Apk e Exe

- **Decisão:** Web é o site, Apk é o app Android e Exe é o programa do Windows.
- **Por quê:** pedido do Nicolas em 30/12/2026, para ficar mais fácil de se localizar.
- **Alternativas descartadas:** —
- **Decidido por:** zzNICK

### D3 — Offline no Web e no Apk (etapa 115)

- **Decisão:** o Web e o Apk abrem e deixam trabalhar sem internet depois do primeiro acesso, com fila de mudanças e conflito escolhido pela pessoa.
- **Por quê:** pedido do Nicolas em 30/12/2026; na obra a internet falha.
- **Alternativas descartadas:** copiar a tela para dentro do APK (exigiria APK novo a cada deploy).
- **Decidido por:** zzNICK

### D4 — Auto click no Apk (etapa 114)

- **Decisão:** gestos por serviço de acessibilidade que só despacha gestos, sem root e sem internet, ligado à mão pela pessoa.
- **Por quê:** pedido do Nicolas em 30/12/2026, com os prints de referência; clean-room pela E010.
- **Alternativas descartadas:** —
- **Decidido por:** zzNICK

## Tomadas durante o planejamento e a implementação

### D5 — Etapas com três dígitos

- **Decisão:** as etapas desta spec usam E001 a E115, com o mesmo número do guia.
- **Por quê:** o guia tem mais de 99 etapas e as decisões citam os números do guia (61, 66, 106, 114).
- **Alternativas descartadas:** renumerar em E01 a E99 com sub-etapas, que quebraria as referências.
- **Decidido por:** agente (Claude Code, Helena)

### D6 — Nicho Desktop/Apk

- **Decisão:** as funções que só existem no Windows ou no Android ficam num nicho próprio do NordTool, o Desktop/Apk, que só aparece no Exe e no Apk. A interface própria do desktop vem depois; até lá, cada função entra como tela desse nicho. Uma função que existe nos dois (por exemplo, auto click) é um programa só, adaptado para as duas plataformas.
- **Por quê:** resposta do Nicolas ao questionário de pendências em 31/12 (itens 5 e 7): recriar as funções dos programas que ele usa, um a um, dentro do NordTool.
- **Alternativas descartadas:** —
- **Decidido por:** zzNICK

### D7 — Nexus Bridge como executável separado

- **Decisão:** o Lugia Nexus passa a ser o **Nexus Bridge**, um executável separado que vai junto com o NordTool e aparece no nicho Desktop/Apk. Ele liga o servidor do localhost e as funções dele, e dá acesso remoto a esse localhost por VPN, reaproveitando a VPN que já existe (Tailscale, P9), sem servidor novo. O nome do item no nicho ainda será escolhido. Fica na E112.
- **Por quê:** resposta do Nicolas ao questionário de pendências em 31/12 (item 8).
- **Alternativas descartadas:** integrar o Nexus dentro do Exe do NordTool.
- **Decidido por:** zzNICK

### D8 — Cálculo estrutural no nicho de obras

- **Decisão:** as funções de análise estrutural do Strap e do Ftool (modelar a estrutura, apoios, rótulas, cargas e os cálculos) são refeitas dentro do nicho de obras do NordTool, como parte da esteira que vai da venda ao pós-venda condominial e passa pela elaboração do projeto. O refazer é clean-room pela E010: a lógica vem da teoria de estruturas e de normas, sem copiar código, arquivo ou tela dos dois programas. Fica na E112.
- **Por quê:** resposta do Nicolas ao questionário de pendências em 31/12 (item 9).
- **Alternativas descartadas:** abrir o Strap ou o Ftool por atalho.
- **Decidido por:** zzNICK

### D9 — Programas do celular

- **Decisão:** os APKs da pasta ficam para depois e seguem a mesma regra do Windows: as funções de gerenciamento que hoje vêm de vários apps entram no Apk do NordTool, no nicho Desktop/Apk (D6). Fica na E085.
- **Por quê:** resposta do Nicolas ao questionário de pendências em 31/12 (item 7).
- **Alternativas descartadas:** —
- **Decidido por:** zzNICK

## Perguntas ao responsável

### P1 — Aprovar o plano com as 115 etapas como estão?

- **Contexto:** o guia veio do cruzamento aprovado em 29/12 e ganhou as etapas 114 e 115 em 30/12. A ficha lista todas como planejadas.
- **Recomendação:** aprovar como está; a E003 é marcada como concluída logo depois, porque o código já está na develop.
- **Decidir em:** antes da aprovação
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P2 — Onde fica o código do Exe?

- **Contexto:** a casca em Tauri 2 precisa de uma pasta própria (`src-tauri`) e de um job de CI no Windows (E012).
- **Recomendação:** dentro do repositório do frontend, para o Exe usar o mesmo build do Web; um repositório novo só se o build do Windows atrasar o CI do Web.
- **Decidir em:** E001
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P3 — Certificado de assinatura de código

- **Contexto:** sem certificado, o Windows avisa ao instalar e a atualização automática não tem assinatura reconhecida. O certificado tem custo anual.
- **Recomendação:** começar sem certificado, com atualização assinada pela chave própria do Tauri, e comprar o certificado antes de distribuir para fora da equipe.
- **Decidir em:** E005
- **Resposta:** pela recomendação: seguir sem certificado por enquanto, com a atualização assinada pela chave própria do Tauri e zero custo até a primeira venda; o certificado (a assinatura do nosso Exe, não a dos programas de terceiros) é comprado antes de distribuir para fora da equipe. O Nicolas autorizou usar as recomendações e continuar (rodada de 31/12, 12:45) (2026-12-31, zzNICK)

### P4 — Custo de armazenamento da nuvem e do sync

- **Contexto:** as etapas 26 e 27 guardam arquivos na nuvem do NordTool. O plano não cria custo novo sem decisão.
- **Recomendação:** usar só a estrutura atual com limite por conta até a primeira venda.
- **Decidir em:** E026
- **Resposta:** guardar os arquivos no OneDrive do Nicolas, usado como se fosse o servidor de arquivos, sem custo novo. A sincronização (E026) e os links (E027) passam pelo OneDrive dele, com a conta dele, e a nuvem do NordTool guarda só o índice e as preferências; o banco atual não recebe arquivos. Resposta do Nicolas ao questionário de pendências em 31/12: "Quero usar meu one drive pra armazenar os arquivos, como se fosse um servidor, precisamos fazer isso" (2026-12-31, zzNICK)

### P5 — Driver assinado de terceiros

- **Contexto:** sensores (52), teste de disco (56) e segundo monitor (86) ficam mais completos com driver de terceiros.
- **Recomendação:** ficar no que o Windows expõe e abrir exceção caso a caso.
- **Decidir em:** E052
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P6 — PC principal e ramal SIP

- **Contexto:** a energia (57) e a telefonia (93) dependem do aparelho e do uso de ramal.
- **Recomendação:** confirmar o Acer Nitro como PC principal e só fazer a E093 se houver ramal em uso.
- **Decidir em:** E057
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P7 — Programas cujo uso precisa de confirmação

- **Contexto:** Adobe, Ftoo, Strap, Housoft, Lugia Nexus, Redragon, Veyon, AsterPro, APKs e ISOs aparecem no inventário, mas o uso não foi confirmado.
- **Recomendação:** confirmar pelo inventário da E015 antes de cada etapa.
- **Decidir em:** E066
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)
- **Complemento:** o Nicolas detalhou o uso no questionário de 31/12: o Lugia Nexus é o **Nexus Bridge** (D7), o Strap e o Ftool viram o cálculo estrutural do nicho de obras (D8), os APKs da pasta entram depois pela mesma regra do Windows (D9) e os programas internos e robôs são os arquivos gerados pela automação de auto click e macro (P10). (2026-12-31, zzNICK)

### P8 — Licença de leitura de DWG e do editor Office

- **Contexto:** ler DWG (69) e editar Office (78) além de visualizar pode exigir biblioteca paga.
- **Recomendação:** ficar no visualizar, medir e anotar com bibliotecas de licença aberta.
- **Decidir em:** E069
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P9 — Servidor do controle remoto

- **Contexto:** o acesso remoto (87 a 89) pode passar pela estrutura atual ou ficar só na rede local e no Tailscale.
- **Recomendação:** só rede local e Tailscale no começo, sem servidor novo.
- **Decidir em:** E087
- **Resposta:** pela recomendação; o Nicolas aprovou os planos pelas recomendações em mensagem de 31/12 ("Pode aprovar") (2026-12-31, zzNICK)

### P10 — Auto click do Apk em jogos online

- **Contexto:** a variação aleatória pedida serve para o jogo não perceber, mas o critério de pronto desliga auto-clique e macro quando um jogo abre, e jogos online costumam proibir automação e podem banir a conta.
- **Recomendação:** manter desligado quando um jogo abre (padrão do plano); liberar só para jogos offline ou apps que não sejam jogos.
- **Decidir em:** E114
- **Resposta:** o auto click funciona em qualquer tela, sem desligar quando um jogo abre; serve também para automações. A E114 (Apk) e a E062 (Exe) juntam num só as funções dos programas de automação do inventário (TinyTask, Macro Recorder e afins): auto-clique, gravar macro, editar a macro e os pontos de clique, repetir e reconhecer uma imagem na tela para decidir a ação. O botão Parar continua sempre visível. Fica com o Nicolas o risco de um jogo online proibir automação e bloquear a conta. Resposta do Nicolas ao questionário de pendências em 31/12 (2026-12-31, zzNICK)
