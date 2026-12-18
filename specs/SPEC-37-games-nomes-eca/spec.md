# SPEC-37 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** nomes e artes (item 5 da [ordem de trabalho](../plano-unificado/divisao-do-trabalho.md)); controles etários, moderação e emuladores têm portão separado.

**Origem:** Cap. 10, rodadas 1, 4 e 5.

**O que é:** Troca dos 19 nomes e artes com risco de marca (tabela abaixo), proteções do ECA Digital para abrir a qualquer idade (sem caixa de recompensa, verificação de idade sem autodeclaração onde exigida, perfil de menor ligado a responsável, voz com desconhecidos desligada para menores), moderação automática com banimento temporário e emuladores só para usuários liberados, sem hospedar jogos comerciais.

**Nomes escolhidos nas rodadas:**

| Jogo hoje | Nome novo | Situação | Observação |
|---|---|---|---|
| UNO | Four Colors | OK | |
| Tetris | Blockline | OK | Escolhido na rodada 5 |
| Worms | Trench | OK | |
| Overcooked | Chaotic Kitchen | OK | |
| Guitar hero | Fire Pick | OK | |
| Arkanoid | Arka-Nord | Conferir | O prefixo Arka lembra Arkanoid; buscar no INPI antes. Alternativa: Quebra-Tijolos |
| Metal Slug | Stray Bullet | OK | Trocar também personagens e veículos |
| Fifa Street | Street Soccer | OK | Nome descritivo |
| Fórmula 1 (com Carreira) | Nord Grand Prix | OK | Grand Prix é termo genérico |
| Banco imobiliário | New Business | OK | Trocar também o tabuleiro e as cartas |
| Fast and Furious | Apex Run | Conferir | Escolhido na rodada 5; "Apex" também nomeia um jogo de outra empresa, entra na busca do INPI |
| Krunker | Pixel Shot | OK | |
| Call of zombie | Last Horde | OK | |
| Nord Kart Deluxe | Nord Kart | OK | |
| Dynamike Rush | Dinamite Rush | OK | Trocar o personagem |
| Big Boss | Great Colossus | OK | |
| 1945 | 1945 | OK | Mantém o nome, com artes próprias |
| Bombas | Bombardeio | OK | Artes e personagens próprios |
| Splef | Splef Paf | OK | |

Os demais títulos (Naval war, Dungeon Knight, Usurper, Space Run, Tower Defense, Deep fishing, Tank war, Truco, Dominó, Hot Potato, Parkour, Duelo ao Meio-Dia e Relíquias do Vórtice) usam nomes genéricos ou próprios e ficam como estão.

**Situação atual:** inventário inicial abaixo; “OK” na tabela acima é a anotação da rodada, não parecer de marca.

**O que fazer:**

1. Busca no INPI dos nomes escolhidos antes de trocar.
2. Renomear nomes públicos mantendo ids de save e de sala.
3. Controles de menor e de voz.
4. Revisão jurídica do ECA Digital antes de abrir.

**Critérios de aceite:**

- Nenhum nome ou arte com risco alto no ar.
- Nenhuma compra aleatória paga existe no Games.

**Depende de:** nada.

## Conferência inicial

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Catálogo e IDs | Sim, frontend `b6d5b90` | `utils/games/catalogo.ts` ainda exibe vários nomes de origem, como UNO (`cartas`), Tetris (`encaixe`) e Arkanoid (`arkanoid`). O ID é campo separado. |
| Capas | Sim no código | `catalogo.test.ts` cobra ativo local em `/games-player/capas/` para cada ID; procedência visual, personagens e tabuleiro ainda precisam de conferência individual. |
| Saves, histórico e salas | Parcial | `jogosRecentes.ts` guarda chave e nome; `Games.tsx` usa o ID da vitrine nos links e nas salas. O inventário deve confirmar as chaves de save de cada jogo e o nome exibido para registros antigos. |
| Controles etários, voz e moderação | Não verificado ponta a ponta | Não inferir ausência nem conformidade pela tela. E03 inventaria capacidades e caminhos reais; E04 não libera público antes de validação do responsável. |
