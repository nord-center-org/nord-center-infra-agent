---
name: desenvolvimento-jogos
description: "Projeta, implementa, testa e prepara jogos 2D e 3D para web, desktop e mobile. Use com game design, motor de jogo, protótipo jogável, vertical slice, coop local, controles, gameplay, performance, regressão ou empacotamento de jogos. Não use para modelagem 3D ou criação de avatar isolada."
metadata:
  version: "1.1.0"
---

# Desenvolvimento de jogos

Leia somente as referências que mudam a decisão:
- [Design, protótipo e vertical slice](references/design-e-vertical-slice.md): experiência, dificuldade, conteúdo, exemplo inteiro de uma entrega.
- [Arquitetura, simulação e controles](references/arquitetura-e-controles.md): motor, timestep, colisões, input, coop e multiplayer.
- [QA, performance e acessibilidade](references/qa-e-performance.md): matriz de testes, métricas por plataforma e travas de regressão.
- [Empacotar e publicar](references/empacotamento-e-publicacao.md): navegador, desktop, mobile, portais, ativos e validações.
- [Pesquisa e ferramentas](references/pesquisa-e-ferramentas.md): curadoria por adoção e documentação.

## Padrões para Nord Games

Aplique quando o gênero e o modo justificarem. Confirme as exceções no briefing de cada jogo; não transforme uma decisão de um título em regra geral.

- **Hub interativo:** quando houver modos, eventos ou progressão persistente, use um ponto de entrada para escolher o que jogar, retomar a campanha e gerenciar itens ou melhorias, se existirem. O hub não é lobby obrigatório: mantenha o caminho direto para uma partida e não force quatro vagas; não mude o fluxo geral do catálogo ou das salas por causa de um jogo.
- **Tela individual e tela principal opcional:** em partidas com dispositivos próprios, cada jogador vê a sua perspectiva em tela cheia. Quando houver tela principal conectada, permita vinculá-la pelo hub ou menu e use uma grade com as perspectivas autorizadas; nunca exponha informação privada de jogadores. A grade é para assistir, não para substituir a tela de quem joga. Não exija uma tela principal para começar.
- **Analógico virtual configurável:** quando o jogo usar analógico no toque, herde as configurações gerais do Nord Games para alternar entre fixo e dinâmico. No dinâmico, a origem acompanha o ponto inicial do toque na área de movimento. Prefira o dinâmico como padrão em jogos pensados para celular, respeitando a escolha salva; não force o controle em gêneros de toque direto.
- **Fluidez antes de efeitos:** teste o build distribuível em PC e Android físico de configuração intermediária quando forem alvos, com teclado, toque e gamepad conforme o suporte prometido. Em salas, teste também entrada, reconexão e a tela opcional na capacidade prometida pelo jogo. Registre dispositivo, duração, tempo de quadro e travamentos; reduza efeitos opcionais antes de comprometer resposta dos controles ou a leitura da cena.

## Sequência de trabalho

1. Descubra quem joga, por quanto tempo, em quais dispositivos e qual decisão/player fantasy dá identidade ao jogo. Escreva o ciclo curto: verbo → obstáculo → feedback → escolha seguinte. Defina condição de vitória/derrota e reinício. Não comece por catálogo de fases, inventário ou multiplayer online.
2. Inspecione o jogo existente e rode a entrada que a pessoa usa. Trave em teste o comportamento que deve ficar (salvamento, rotas, controles, integração no portal). Escolha o menor motor compatível ou mantenha a tecnologia atual; teste a incerteza principal com uma cena descartável antes de migrar.
3. Entregue um corte vertical jogável: início, controles explicáveis, uma fase ou partida, falha/sucesso, pausa e novo começo. Use arte provisória própria/licenciada quando a dúvida for mecânica. Para validar portabilidade, inclua um aparelho real de menor capacidade e teste teclado, touch e controle só quando prometidos.
4. Separe simulação, entradas, apresentação e salvamento. Aplique testes de regras e reproduções determinísticas quando viável; automação do navegador não substitui playtest nem teste físico de toque e gamepad.
5. Meça orçamento e qualidade no build distribuível. Corrija causa antes de baixar qualidade global. Trate instalação, download, perda de foco, retorno ao jogo, áudio bloqueado, persistência e atualização como parte do jogo.
6. Entregue compilação reproduzível, instruções e controles, ativos e créditos, matriz de testes, defeitos com gravidade e evidência, limitações e rollback quando aplicável. Só publique na plataforma e ambiente autorizados; não altere jogos vizinhos ou o portal sem necessidade.

**Bloqueiam entrega:** primeiro ciclo impossível de concluir no dispositivo-alvo; input preso; progressão/salvamento perdidos; travamento significativo; arte ou música sem direitos comprovados. Não declare “pronto” se o teste só cobriu menu, modo desenvolvimento ou uma máquina potente.

Jogos inspirados em obras existentes devem ter identidade, assets, níveis, sons, textos e expressão visual próprios ou comprovadamente licenciados; trocar só nomes/texturas não é prova de direitos. Não integre scripts ou ativos externos de forma automática só porque o repositório é popular.
