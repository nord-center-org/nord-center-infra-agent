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
- **Resposta:** pendente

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
- **Resposta:** pendente
