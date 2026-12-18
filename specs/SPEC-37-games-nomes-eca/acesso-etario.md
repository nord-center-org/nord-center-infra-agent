# SPEC-37 E03 — Mapa de acesso etário e moderação

Diagnóstico conferido em `develop` em 2026-12-18 (backend `9bb3865`, frontend `1772444`). Esta etapa não muda o público atual (P2), não declara conformidade com o ECA Digital e não traz detalhe restrito de segurança nem dado de pessoas. As regras ficam com a Helena e as telas com o Bento; a revisão jurídica (item 4 da spec) e a decisão de liberar público (E05) são do Nicolas.

## O que existe hoje

| Fluxo | Hoje | Dono |
|---|---|---|
| Conta | Não guarda data de nascimento nem vínculo com responsável, e não há verificação de idade. O acesso ao NordTool é de contas aprovadas pela equipe; não existe cadastro aberto ao público dos Games. | Regras: Helena (backend). Telas: Bento. |
| Jogos do catálogo próprio | Rodam no navegador. Não há loja, compra, sorteio pago nem moeda comprável: as "moedas" do modo Moedas do Bombardeio são pontos da partida. O único pagamento do app é a doação por Pix no botão de ajuda, sem contrapartida nos jogos. | Bento (telas e jogos). |
| Salas multiplayer | Entrada por código ou link da sala. As mensagens da sala só levam controle de jogo: não há chat de texto nem voz nas salas dos Games. O espelho de tela no celular troca só imagem e comandos, pela rede local ou pela sala. | Regras: Helena (sala no backend). Telas: Bento. |
| Voz | Existe só na Sala de Voz do DrumCam: áudio direto entre os aparelhos, com as salas abertas listadas para quem usa o DrumCam. Não há regra de idade, denúncia, bloqueio nem expulsão. | Regras: Helena. Telas: Bento. |
| Denúncia e moderação | Não existem nos Games nem na voz. Não há banimento temporário, recurso nem fila de revisão. | Regras: Helena. Telas: Bento. |
| Emulação (SNES e PS2) | Roda no navegador. O app não traz cartucho, disco ou BIOS no pacote. Os jogos chegam por três caminhos: arquivo no próprio aparelho; cópia guardada na conta do próprio usuário; e o catálogo compartilhado, que a administração dos Games publica para todos depois de marcar "Tenho autorização para disponibilizar este jogo aos usuários". O servidor guarda o arquivo publicado, mas não confere o conteúdo, e a emulação não é restrita a usuários liberados. | Regras: Helena. Telas: Bento. Conteúdo do catálogo: Nicolas. |

## O que não foi verificado

- O conteúdo dos jogos já publicados no catálogo compartilhado e nas contas: a conferência não lê dados de produção.
- Quantas pessoas menores de idade usam o NordTool hoje: não há dado sobre idade.
- Se os jogos do catálogo próprio têm conteúdo que exija classificação indicativa: precisa da revisão da E01 (nomes e arte) e da revisão jurídica.
- A conformidade com o ECA Digital: a ausência de loja ou chat não prova conformidade; a revisão jurídica decide.

## Lacunas para a E04

1. **Idade e responsável.** Guardar a data de nascimento e o vínculo do perfil de menor com o responsável é dado pessoal novo: entra pelo inventário e pelo aceite da SPEC-20 (privacidade). A verificação de idade sem autodeclaração, onde a lei exigir, costuma depender de um provedor externo, e a regra é não ter custo adicional: a E04 compara as opções sem custo antes de propor qualquer provedor, e o que tiver custo volta ao Nicolas.
2. **Voz.** Para menor, desligar a voz com quem não é contato dele. A E04 define "contato" (mesma equipe, convite aceito) e aplica a regra no servidor, na entrada da sala, e não só escondendo o botão.
3. **Denúncia, recurso e banimento temporário.** Denunciar a partir da sala de jogo e da sala de voz; banir por tempo; recorrer. A moderação automática (spec) começa por limites objetivos (denúncias repetidas, palavras proibidas no nome) e mantém a revisão por pessoa.
4. **Emulação e catálogo compartilhado.** Restringir a emulação a usuários liberados, como a spec pede, e revisar o que já está publicado no catálogo; a marcação de autorização sozinha não impede publicar jogo comercial.
5. **Regra no servidor.** Toda regra de idade, voz, banimento e emulação vale na API e na entrada da sala, inclusive para quem chega por link direto, código de sala ou aba antiga; a tela só reflete a resposta.

## Telas (Bento)

| Estado | Onde aparece | O que mostra |
|---|---|---|
| Indisponível para a idade | Ficha do jogo, link direto, código de sala, Sala de Voz | O motivo em linguagem simples e o caminho para pedir liberação ao responsável. |
| Aguardando responsável | Conta do menor | O que falta e quem pode liberar. |
| Denúncia enviada | Sala de jogo e de voz | Confirmação, sem expor quem denunciou. |
| Banido até uma data | Entrada no Games ou na voz | Até quando, o motivo resumido e o botão de recurso. |
| Emulação não liberada | Biblioteca e catálogo | Que a emulação precisa de liberação e quem libera. |

## Como testar (perfis fictícios)

Os testes da E04 usam só perfis fictícios criados no ambiente de teste, sem dado de pessoa real, e cada regra é conferida pela tela e direto na API.

| Perfil | Catálogo próprio | Sala por link ou código | Sala de Voz | Emulação | Denunciar |
|---|---|---|---|---|---|
| Adulto liberado | Abre | Entra | Entra | Abre | Pode |
| Menor com responsável | Abre o permitido para a idade | Entra só em jogo permitido | Só com contatos | Não abre sem liberação | Pode |
| Menor sem responsável | Aguardando responsável | Recusada, também por link | Recusada | Recusada | Pode |
| Banido temporariamente | Recusado até a data | Recusada, também por link | Recusada | Recusada | Recurso |
| Adulto sem liberação de emulação | Abre | Entra | Entra | Recusada | Pode |

**Aceite da E03:** este mapa, com o que existe, o que não foi verificado, o dono de cada fluxo e a forma de provar a regra também por link direto e por sala. O público atual continua o mesmo.
