# SPEC-37 E01 — Inventário e triagem de nomes e artes

Matriz dos 19 títulos da spec, conferida no frontend `develop` em `1772444` e no buscador de marcas do INPI em 2026-12-18.

**Isto é triagem, não autorização de uso.** Não encontrar nada na busca não quer dizer que a marca esteja livre. Encontrar um registro também não quer dizer que haja conflito: isso depende de a atividade coincidir, e quem decide é uma pessoa (P1).

## Como a busca foi feita

- **Onde:** [pePI do INPI](https://busca.inpi.gov.br/pePI/) → Marcas → Pesquisa por classe, na entrada anônima, sem login. O roteiro seguiu o [guia básico de marcas](https://www.gov.br/inpi/pt-br/servicos/marcas/guia-basico).
- **Classes de Nice:**
  - **9:** software e jogos eletrônicos;
  - **41:** entretenimento e jogos on-line;
  - **28:** jogos e brinquedos, que inclui jogo de tabuleiro e de cartas.
- **Modos:**
  - pesquisa **exata** do nome candidato em cada uma das três classes;
  - nos dois prioritários (Arka-Nord e Apex Run), também pesquisa **por radical** de `ARKA` e `APEX` e pesquisa exata de `ARKANOID`.
- **Limite:** o filtro de classe do pePI também devolve classes nacionais antigas (por exemplo `09 : 35`), que não equivalem às classes de Nice. Esses resultados aparecem quando o titular e o status importam.
- **Dados pessoais:** quando o titular é pessoa física, a tabela diz só "pessoa física". O número do processo basta para conferir no próprio INPI.

## Matriz

Colunas:
- **ID:** o ID estável no catálogo. Não muda: saves, salas e links usam esse valor (D1).
- **Superfícies:** onde o nome antigo aparece hoje, além de `utils/games/catalogo.ts`.
- **Capa:** sempre `public/games-player/capas/<ID>.jpg`. Todas entraram no commit `23eb087` (2026-12-07), sem registro de procedência.

| # | ID | Nome exibido hoje | Candidato | Superfícies do nome antigo | Busca INPI (exata, classes 9 / 41 / 28) | Arte | Situação |
|---|---|---|---|---|---|---|---|
| 1 | `cartas` | UNO | Four Colors | `utils/games/cartas.ts`; `jogos/cartas/` (motor e tela); `central/ConfigPartida.tsx`; `comum/estadoSlotNativo.ts`; `novidades.ts` | nada / nada / nada | Cartas coloridas genéricas, sem logotipo. Procedência não registrada. | Liberável |
| 2 | `encaixe` | Tetris | Blockline | `utils/games/encaixe.ts`; `jogos/encaixe/`; `novidades.ts` | **9: BLOCKLINE em vigor**, proc. 818037962, empresa comercial, classe nacional `09 : 35` / nada / nada | **Atenção:** tetraminós coloridos na capa lembram o visual do jogo de origem. Procedência não registrada. | **Inconclusivo** |
| 3 | `torres` | Worms | Trench | `utils/games/torres.ts`; `jogos/torres/`; `novidades.ts` | **9: TRENCH em vigor**, proc. 831215771, pessoa física, NCL 9 (outro processo, 006803032, está extinto) / nada / **28: TRENCH em vigor**, proc. 831215798, mesmo titular | Castelo e arqueiros genéricos. Procedência não registrada. | **Inconclusivo** |
| 4 | `cozinha` | Overcooked | Chaotic Kitchen | `utils/games/cozinha.ts`; `jogos/cozinha/`; `novidades.ts` | nada / nada / nada | Cozinheiros ilustrados genéricos. Procedência não registrada. | Liberável |
| 5 | `ritmo` | Guitar hero | Fire Pick | `utils/games/ritmo.ts`; `jogos/ritmo/`; `novidades.ts` | nada / nada / nada | Palco e notas musicais, sem marca. Procedência não registrada. | Liberável |
| 6 | `arkanoid` | Arkanoid | Arka-Nord | `jogos/arkanoid/motorArkanoid.ts`; `novidades.ts`; o próprio ID tem o nome antigo, mas não aparece na tela | nada / nada / nada (também `ARKA NORD`). Radical `ARKA`: só marcas de outras atividades (construção, calçados, tarô). `ARKANOID` exato: um pedido **arquivado** na 41 (proc. 827771002, pessoa física) | Blocos e energia, sem marca. Procedência não registrada. | **Inconclusivo:** busca limpa, mas a spec aponta a semelhança do prefixo com um jogo estrangeiro conhecido. Decisão humana; a alternativa Quebra-Tijolos não entra sozinha (P1). |
| 7 | `fighter` | Metal Slug | Stray Bullet | `novidades.ts` | nada / nada / nada | Soldados genéricos. A spec pede para trocar também personagens e veículos: ainda falta conferir no jogo. Procedência não registrada. | Liberável (nome); arte do jogo a revisar na E02 |
| 8 | `futebol` | Fifa Street | Street Soccer | `jogos/futebol/MotorFutebol.ts`; `novidades.ts` | só registros **extintos** (proc. 820470546 e 820470554) / nada / os mesmos extintos | Futebol de rua genérico, sem escudo. Procedência não registrada. | Liberável (nome descritivo) |
| 9 | `micro` | Fórmula 1 | Nord Grand Prix | `jogos/micro/MotorMicro.ts` | nada / nada / nada | Carros de fórmula genéricos, sem patrocínio. Procedência não registrada. | Liberável |
| 10 | `tycoon` | Banco imobiliário | New Business | `jogos/tycoon/VisualTycoon.ts`; `novidades.ts` | nada / nada / nada | Tabuleiro com prédios e trilha própria. A spec pede para trocar também tabuleiro e cartas: falta conferir no jogo. Procedência não registrada. | Liberável (nome); tabuleiro a revisar na E02 |
| 11 | `caos` | Fast and Furious | Apex Run | `utils/games/caos.ts`; `jogos/caos/`; `novidades.ts` | nada / nada / nada para `APEX RUN`. `APEX` exato e por radical: **APEX LEGENDS em vigor na 41** (proc. 919096387, de uma editora de jogos), além de vários APEX em outras atividades e de dois pedidos APEX em exame na 41 e na 28 | Carro e cidade genéricos. Procedência não registrada. | **Inconclusivo:** marca de jogo com "APEX" em vigor na mesma classe |
| 12 | `fps` | Krunker | Pixel Shot | `utils/games/fps.ts`; `jogos/fps/`; `novidades.ts` | nada / nada / nada | Voxels abstratos. Procedência não registrada. | Liberável |
| 13 | `horda` | Call of zombie | Last Horde | `utils/games/horda.ts`; `jogos/horda/`; `novidades.ts` | nada / nada / nada | Silhuetas e lanterna, sem marca. Procedência não registrada. | Liberável |
| 14 | `kart` | Nord Kart Deluxe | Nord Kart | `utils/games/kart.ts`; `jogos/kart/`; `novidades.ts` | nada / nada / nada | Kart e piloto genéricos, sem personagem conhecido. Procedência não registrada. | Liberável |
| 15 | `mineracao` | Dynamike Rush | Dinamite Rush | `utils/games/mineracao.ts`; `jogos/mineracao/`; `novidades.ts` | nada / nada / nada | Carrinho de mina, sem personagem na capa. A spec pede para trocar o personagem do jogo: falta conferir. Procedência não registrada. | Liberável (nome); personagem a revisar na E02 |
| 16 | `chefao` | Big Boss | Great Colossus | `utils/games/chefao.ts`; `jogos/chefao/`; `novidades.ts` | nada / nada / nada | Monstro e heróis genéricos. Procedência não registrada. | Liberável |
| 17 | `run` | 1945 | 1945 (mantém) | `utils/games/runGun.ts`; `jogos/runGun/`; `central/MenuArcade.tsx`; `novidades.ts` | nada / nada / nada | `run.jpg` e `1945-esquadrao.svg`: aviões genéricos. O plano manda manter a capa original aceita, mas a procedência dela também não está registrada. | Liberável (nome) |
| 18 | `bombas` | **Bomberman** (de `utils/games/nomeBombas.ts`; a spec chama o jogo de "Bombas") | Bombardeio | `nomeBombas.ts`; `utils/games/bombas.ts`; `utils/games/pontuacao.ts`; `jogos/bombas/`; `pages/Games.tsx`; `novidades.ts` | nada / nada / nada | Arena com caixas e bomba, sem personagem. A spec pede personagens próprios: falta conferir no jogo. Procedência não registrada. | Liberável (nome). **Prioridade:** a tela mostra hoje o nome de um jogo de terceiro. |
| 19 | `hexagonos` | Splef | Splef Paf | `utils/games/hexagonos.ts`; `jogos/hexagonos/`; `novidades.ts` | nada / nada / nada | Mascote robô próprio. Procedência não registrada. | Liberável |

## Resumo para a P1

- **Liberáveis para o primeiro lote da E02 (15):** Four Colors, Chaotic Kitchen, Fire Pick, Stray Bullet, Street Soccer, Nord Grand Prix, New Business, Pixel Shot, Last Horde, Nord Kart, Dinamite Rush, Great Colossus, 1945, Bombardeio e Splef Paf.
  - Em Stray Bullet, New Business, Dinamite Rush e Bombardeio, a spec também pede para trocar personagens, veículos ou tabuleiro dentro do jogo. A E02 confere isso antes de dar o lote por pronto.
- **Inconclusivos, fora do lote até decisão humana (4):**
  - **Apex Run:** APEX LEGENDS está em vigor na classe 41.
  - **Blockline:** BLOCKLINE em vigor numa classe nacional antiga equivalente à 9.
  - **Trench:** TRENCH em vigor nas classes 9 e 28.
  - **Arka-Nord:** a busca veio limpa, mas o prefixo lembra o jogo de origem.

  Enquanto isso, esses quatro jogos continuam com o nome atual. A troca de nome não vira automaticamente para a alternativa (P1).

## Achados para a E02

- **`novidades.ts` mostra os nomes antigos.** As entradas antigas das novidades repetem os nomes de origem e aparecem na tela inicial. O aceite da E02 ("sem voltar a exibir nomes antigos") precisa decidir o que fazer com elas: reescrever o texto das entradas antigas pelo ID ou deixar de exibi-las.
- **Os recentes guardam o nome.** `jogosRecentes.ts` salva `{ chave: "nativo-<id>", nome }` em `nord-games-recentes-v1:<conta>`, então quem jogou antes continuaria vendo o nome antigo. A E02 resolve o nome atual pelo ID na hora de mostrar, sem migrar a chave, como diz o plano.
- **IDs com o nome antigo:** só `arkanoid`. Ele não aparece na tela e não muda (D1).
- **Procedência das capas:** nenhuma das 31 capas tem registro de origem. Recomendação para a E02: um arquivo `public/games-player/capas/PROCEDENCIA.md` com a origem de cada capa (criada pela equipe, gerada por ferramenta e qual, ou licença), preenchido por quem conhece a origem. Isso é decisão do dono e não segura o lote de nomes.
