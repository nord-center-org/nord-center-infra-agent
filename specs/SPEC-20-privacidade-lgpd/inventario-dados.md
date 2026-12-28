# Inventário de dados pessoais (SPEC-20 E01)

**Versão 1 — 2026-12-18.** Gerado a partir dos DDL do `nord-tool-scripts-sql` (`DDL/` e `MIGRACAO/`, 147 tabelas) e do código do backend e do front em `develop` nesta data, e revisado à mão. Sem nenhum dado real: só nomes de tabela e, quando ajudam, de coluna. A base legal e a retenção são **propostas** para a revisão de produto (P1) e só valem depois dela.

Bases legais citadas (LGPD, art. 7º e 11):
- **contrato:** execução de contrato ou de procedimentos preliminares a pedido do titular (art. 7º, V);
- **obrigação legal:** cumprimento de obrigação legal (art. 7º, II), como a guarda de registros de acesso do Marco Civil da Internet (Lei 12.965/2014, art. 15: 6 meses);
- **legítimo interesse:** art. 7º, IX, com o teste de balanceamento registrado na E09;
- **consentimento:** art. 7º, I, ou art. 11, I, para dado sensível.

Colunas da exportação e da exclusão: **Exp.** = entra em "Exportar meus dados" (E04); **Excl.** = apagado ou anonimizado em "Solicitar exclusão" (E05), com o prazo da P4.

## Grupos de dados

| # | Grupo | Tabelas | Dados pessoais | Finalidade | Base legal proposta | Acesso e compartilhamento | Retenção proposta | Exp. | Excl. |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Conta e acesso** | `usuario`, `perfil`, `usuario_permissao`, `cargo_permissao`, `usuario_fase`, `email_confirmacao`, `senha_redefinicao`, `app_aparelho`, `integracao_token` | nome, e-mail, celular, empresa, cargo, senha protegida, aparelhos conectados, datas de acesso | criar e manter a conta, entrar, recuperar senha, permissões | contrato | a própria pessoa e os administradores da empresa; hospedagem (Railway) | enquanto a conta existir; códigos de confirmação e redefinição até expirarem | sim (sem segredos) | sim |
| 2 | **Cadastro legado** | `users`, `empresas`, `cargos`, `permissoes` | nome, celular, empresa, cargo | vínculo com o cadastro anterior ao atual | contrato | administradores; hospedagem | até a migração para `usuario` terminar (SPEC-21) | sim | sim |
| 3 | **Registros de acesso e auditoria** | `atividade`, `acesso_auditoria`, `arquivo_compartilhamento_historico`, `bloco_versao`, `apartamento_vistoria_historico` | quem fez o quê e quando: método e caminho acessados, mudanças de permissão e de compartilhamento, autor de versões | segurança, prova de alterações e guarda legal | obrigação legal (acesso); legítimo interesse (auditoria) | administradores; hospedagem | `atividade`: 6 meses; auditoria e histórico: 2 anos | sim | anonimizado (autor vira "usuário removido") |
| 4 | **Preferências e personalização** | `usuario_avatar`, `usuario_menu_favorito`, `notificacao_preferencia`, `game_favorito`, `configuracao_sistema` (só o autor da mudança) | avatar, favoritos, preferências de aviso | lembrar as escolhas da pessoa | contrato | a própria pessoa; hospedagem | enquanto a conta existir | sim | sim |
| 5 | **Notificações** | `push_inscricao`, `notificacao_enviada`, `notificacao_caixa` | endereço de push do navegador, nome do aparelho, avisos recebidos | enviar avisos pedidos pela pessoa | contrato | serviços de push do navegador (Google, Mozilla, Apple); hospedagem | inscrição: até sair ou falhar; avisos: 90 dias | sim | sim |
| 6 | **Arquivos enviados** | `arquivo_armazenado` e as tabelas de anexo que apontam para ela (fotos, PDFs, comprovantes, imagens) | conteúdo dos arquivos, que pode conter pessoas e documentos | guardar o que a pessoa envia | contrato | quem tem acesso ao recurso; hospedagem | o mesmo do recurso a que o arquivo pertence | sim | sim, com o recurso |
| 7 | **Compartilhamento** | `arquivo_compartilhamento`, `cronograma_compartilhamento`, `relatorio_compartilhamento` | com quem cada item foi compartilhado | dar acesso a outras pessoas | contrato | as pessoas com acesso | enquanto o item existir | sim | sim |
| 8 | **Obras e operação** | `obra`, `fase`, `apartamento_vistoria`, `apartamento_termo_*`, `cronograma_semanal*`, `cronograma_equipe*`, `requisicoes_chaves`, `ferramentas`, `medicao`, `relatorio_*`, `mapeamento*`, `escadinha_*`, `placa*`, `diario_obra*`, `pendencia_*`, `lote_ceramica`, `projeto_entrega`, `fv_*`, `cubicagem` | autor e responsável de cada registro; fotos do canteiro; razão social de contratadas; observações livres | gestão de obras da empresa cliente | contrato (com a empresa); legítimo interesse (autoria) | equipe da empresa com permissão; hospedagem | enquanto a empresa for cliente (SPEC-21 E11) | só o que a pessoa criou | autoria anonimizada; o registro fica com a empresa |
| 9 | **Treinamentos de funcionários** | `treinamento_modelo`, `treinamento_registro` | nome, função, empresa e documento de funcionários de obra | controle de treinamentos exigidos na obra | contrato (com a empresa, que é a controladora desses dados) | equipe da empresa; hospedagem | enquanto a empresa for cliente | não (dado de terceiro) | pela empresa |
| 10 | **Financeiro pessoal** | `financeiro_*`, `caixinha_*` | lançamentos, saldos, investimentos, nomes de pessoas da família ou responsáveis; extrato bancário anexado (SPEC-39: lido só em memória, o arquivo não é guardado; fica o resumo da importação com o hash do arquivo, as datas e as contagens em `financeiro_importacao`, e os lançamentos criados); regras de categoria aprendidas com trechos de descrição do extrato (`financeiro_regra_categoria`); respostas do perfil de investidor (`financeiro_perfil_investidor`) | organizar as finanças da pessoa | contrato | a própria pessoa e quem ela incluir; hospedagem; cotações, séries do Banco Central e taxas do Tesouro Direto sem dado pessoal | enquanto a conta existir | sim | sim |
| 11 | **Casamento** | `casamento_*` | convidados (nome, telefone, relação, mesa), fornecedores e contatos | organizar o casamento da pessoa | contrato (a pessoa é controladora dos dados dos convidados) | a própria pessoa e quem ela incluir; hospedagem | enquanto a conta existir | sim | sim |
| 12 | **Saúde e treino** | `treino*`, `treino_medida`, `treino_dieta_*` | medidas corporais, peso, dieta, treinos | acompanhar treino e dieta | **consentimento específico** (dado sensível de saúde, art. 11, I) | só a própria pessoa; hospedagem | enquanto a conta existir ou até retirar o consentimento | sim | sim |
| 13 | **Estudos e notas** | `academico_*`, `bloco_*`, `mapa_mental*` | cursos, professores, notas, cadernos e textos livres | organizar estudos e anotações | contrato | a própria pessoa e quem ela incluir; hospedagem | enquanto a conta existir | sim | sim |
| 14 | **Música e gravações** | `repertorio_*`, `estudio_gravacao*` | músicas, cifras, mensagens entre usuários, gravações de voz e áudio | repertório e estúdio | contrato | a própria pessoa e o destinatário da cifra; hospedagem | enquanto a conta existir | sim | sim |
| 15 | **Games** | `game_partida`, `game_conquista`, `game_copa`, `game_carreira`, `davi_job_pontuacao`, `game_cartucho_catalogo` (só quem publicou) | partidas, pontos, conquistas, progresso | jogar e mostrar ranking | contrato | a própria pessoa; ranking visível a outros usuários; hospedagem | enquanto a conta existir | sim | sim |
| 16 | **Assistente de IA (Lugia)** | `lugia_conversa`, `lugia_mensagem`, `lugia_configuracao` | conversas, o que a pessoa escreve e envia, contagem de uso | responder às perguntas da pessoa | contrato | **provedores de IA** (lista em "Suboperadores"); hospedagem | 12 meses sem uso, ou até a pessoa apagar | sim | sim |
| 17 | **Atendimento** | `sac_chamado*` | descrição do problema, tela, imagens enviadas, mensagens | suporte e melhoria do produto | contrato | equipe do NordTool; hospedagem | 2 anos depois de fechado | sim | anonimizado |
| 18 | **Marketing e redes sociais** | `marketing_*`, `central_*`, `casamento_arte` | contas conectadas (nome, foto, tokens de acesso), publicações, capturas de tela, voz e imagem em vídeos, termo de consentimento de imagem | publicar conteúdo nas redes da pessoa e do NordTool | contrato (conta conectada); **consentimento** (voz e imagem de quem aparece) | redes sociais conectadas (YouTube/Google, Instagram/Meta, TikTok); hospedagem | conta conectada: até desconectar; material com consentimento: até a retirada | sim (sem tokens) | sim |
| 19 | **Integrações da equipe** | `central_integrante`, `central_evento`, chaves de integração da Central | perfis e eventos da equipe, vínculo com contas do GitHub | entregas da equipe e integração com o GitHub | legítimo interesse | GitHub; hospedagem | enquanto a pessoa estiver na equipe | sim | sim |
| 20 | **Aceite dos textos** (E02) | a criar na E02 | versão aceita, data e o que a P3 decidir | provar o aceite | obrigação legal e legítimo interesse | hospedagem | enquanto a conta existir + 5 anos | sim | não (prova) |
| 21 | **Moderação de games** (SPEC-37 E04) | `games_denuncia`, `games_banimento`, `games_recurso` | quem denunciou e quem foi denunciado, onde (sala de jogo ou de voz e o código da sala), motivo e detalhe livre, situação e revisor; período do banimento, motivo, autor e revogação; texto do recurso, resposta e quem decidiu; datas de criação, revisão, início e fim, revogação e decisão | proteger quem joga e decidir denúncias com revisão humana | legítimo interesse (segurança das salas); obrigação legal (proteção de crianças e adolescentes) | só os administradores dos Games; a própria pessoa vê o banimento e o recurso dela; hospedagem | **pendente, antes de liberar o fluxo:** 2 anos depois da decisão da denúncia, do fim do banimento ou da decisão do recurso, removendo também os textos livres (detalhe, recurso e resposta), não só os vínculos (regra a incluir na rotina de retenção da E08); hoje não há rotina para essas tabelas | **pendente, antes de liberar o fluxo:** exportar o que é da própria pessoa sem a identidade do denunciante; hoje a exportação não inclui essas tabelas | **hoje (DDL 123):** na exclusão efetiva da conta, o banimento e o recurso da pessoa saem em cascata; as denúncias contra ela também saem em cascata; nas que ela fez, só o vínculo vira nulo e o detalhe que escreveu continua. **Pendente:** remover esse detalhe na exclusão e tirá-lo da contagem de denúncias repetidas. Manter o banimento depois da exclusão é requisito ainda não implementado, a reconciliar com a regra de exclusão |

Tabelas sem dado pessoal (fora do inventário): `dia_semana`, `status_vistoria`, `medicao_status`, `perfil_permissao`, `marketing_modulo`, `marketing_voz_termo`, `push_chave`, `relatorio_modelo*` (sem autor), `financeiro_categoria`, `financeiro_configuracao` e as tabelas de carga `stg_*`.

## Armazenamento no navegador (front)

- **`sessionStorage`** (10 arquivos): a sessão de login, por aba, e avisos já vistos. Some ao fechar a aba.
- **`localStorage`** (86 leituras e gravações em 53 arquivos): tema, filtros, preferências de tela, rascunhos e progresso dos games. Fica só no aparelho.
- **Cookies:** nenhum cookie próprio hoje (nenhum `document.cookie` no código). O cookie de sessão vem com a SPEC-12.
- **Analytics e publicidade:** nenhum.

## Suboperadores

| Suboperador | Para quê | Dados | País |
|---|---|---|---|
| Railway | hospedagem do site, do backend e do banco | todos os grupos | EUA |
| Provedor de e-mail (SMTP, hoje o Gmail; SPEC-38 troca) | confirmação de e-mail, recuperação de senha e avisos | nome, e-mail, conteúdo do aviso | EUA |
| Anthropic, OpenAI, Google (Gemini), Groq, OpenRouter, Mistral, NVIDIA | respostas da Lugia, conforme o modelo escolhido | o que a pessoa escreve e envia à Lugia | EUA; Mistral na França |
| Sentry (ADR-018) | captura de erros técnicos | nenhum dado pessoal: só a rota, a versão e o código de correlação (SPEC-06 D2) | Alemanha (região UE) |
| GitHub | integração da Central de entregas | conta do GitHub da pessoa da equipe | EUA |
| Google (YouTube), Meta (Instagram), TikTok | publicação nas redes conectadas | conteúdo publicado e identificação da conta | EUA (Google e Meta); TikTok a conferir no contrato |
| Serviços de push do navegador | entrega de notificações | endereço de push, conteúdo do aviso | depende do navegador (EUA) |
| brapi | cotações | nenhum dado pessoal (só o código do ativo) | Brasil |

A E07 conferiu a sede de cada um e o uso dos dados para treino nos provedores de IA; a lista versionada, com o que o código liga em cada provedor, está em [suboperadores.md](suboperadores.md). As cláusulas de transferência internacional seguem para a revisão jurídica (P1).

## Lacunas para as próximas etapas

- **P3 (aceite):** o que o registro de aceite guarda (E02).
- **P4 (exclusão):** prazo de arrependimento e o que fica guardado (E05).
- **P7 (banner):** sem analytics, a política explica o armazenamento local sem banner.
- **Retenção:** os prazos acima são propostas. O expurgo automático da E08 (backend #235) aplica os prazos dos grupos 1, 3 e 16 e da fila de e-mails, em simulação até o dono ligar.
- **Dados de terceiros** (convidados, funcionários de obra, familiares no financeiro): a pessoa ou a empresa que cadastra é a controladora; os termos dizem isso.
