# Registro das operações de tratamento

> **Versão 1 — 2026-12-19** (SPEC-20 E09). Registro exigido pelo art. 37 da LGPD. Fonte: o [inventário de dados](../../specs/SPEC-20-privacidade-lgpd/inventario-dados.md), versão 1. Revisado a cada versão nova do inventário e, no mínimo, uma vez por ano. Sem revisão jurídica ainda (SPEC-20, P1).

## Identificação

- **Controlador:** NordTool, pelos dados da conta e do que a pessoa cria para uso próprio.
- **Operador:** NordTool, pelos dados de trabalho que a empresa cliente cadastra (obras, equipes, treinamentos). A empresa é a controladora (SPEC-21).
- **Encarregado:** Nicolas Gustavo (P2). O canal público sai junto com o domínio (SPEC-38).
- **Suboperadores:** a [lista versionada](../../specs/SPEC-20-privacidade-lgpd/suboperadores.md).

## Operações

O inventário já dá, para cada grupo, as tabelas, os dados, a finalidade, a base legal, o compartilhamento e a retenção. Esta tabela completa o que o art. 37 pede e o inventário não diz: o papel do NordTool, de quem são os dados, se há dado sensível, se há transferência internacional e como os dados são eliminados.

| # | Operação (grupo do inventário) | Papel | Titulares | Dado sensível | Transferência internacional | Eliminação |
|---|---|---|---|---|---|---|
| 1 | Conta e acesso | controlador | quem usa o NordTool | não | sim (hospedagem) | exclusão pelo titular (E05); códigos vencidos e aparelhos desconectados pelo expurgo (E08) |
| 2 | Cadastro legado | controlador | quem usa o NordTool | não | sim (hospedagem) | exclusão pelo titular (E05); fim da migração (SPEC-21) |
| 3 | Registros de acesso e auditoria | controlador | quem usa o NordTool | não | sim (hospedagem) | alterações em 90 dias (notificações); auditoria e histórico de compartilhamento em 2 anos (E08); autor anonimizado na exclusão (E05) |
| 4 | Preferências e personalização | controlador | quem usa o NordTool | não | sim (hospedagem) | exclusão pelo titular (E05) |
| 5 | Notificações | controlador | quem usa o NordTool | não | sim (hospedagem e push do navegador) | avisos em 30 dias (notificações); exclusão pelo titular (E05) |
| 6 | Arquivos enviados | controlador ou operador, conforme o recurso | quem envia e quem aparece nos arquivos | pode haver, conforme o conteúdo | sim (hospedagem) | com o recurso; exclusão pelo titular (E05) |
| 7 | Compartilhamento | controlador | quem usa o NordTool | não | sim (hospedagem) | com o item; exclusão pelo titular (E05) |
| 8 | Obras e operação | operador | equipes da empresa cliente e contratadas | não | sim (hospedagem) | pela empresa (SPEC-21 E11); autoria anonimizada na exclusão (E05) |
| 9 | Treinamentos de funcionários | operador | funcionários de obra (terceiros) | não | sim (hospedagem) | pela empresa (SPEC-21 E11) |
| 10 | Financeiro pessoal | controlador | quem usa o NordTool e as pessoas que ela inclui | não | sim (hospedagem) | exclusão pelo titular (E05) |
| 11 | Casamento | controlador (a pessoa controla os dados dos convidados) | quem usa o NordTool, convidados e fornecedores | não | sim (hospedagem) | exclusão pelo titular (E05) |
| 12 | Saúde e treino | controlador | quem usa o NordTool | **sim** (saúde, art. 11) | sim (hospedagem) | exclusão pelo titular (E05) ou retirada do consentimento |
| 13 | Estudos e notas | controlador | quem usa o NordTool | pode haver, no texto livre | sim (hospedagem) | exclusão pelo titular (E05) |
| 14 | Música e gravações | controlador | quem usa o NordTool | não | sim (hospedagem) | exclusão pelo titular (E05) |
| 15 | Games | controlador | quem usa o NordTool | não | sim (hospedagem) | exclusão pelo titular (E05) |
| 16 | Assistente de IA (Lugia) | controlador | quem usa o NordTool | pode haver, no que a pessoa escreve | sim (hospedagem e provedores de IA) | conversas paradas há 12 meses pelo expurgo (E08); exclusão pelo titular (E05) |
| 17 | Atendimento | controlador | quem abre o chamado | pode haver, no texto livre | sim (hospedagem) | exclusão pelo titular (E05); anonimização em 2 anos pendente (E08) |
| 18 | Marketing e redes sociais | controlador | quem conecta a conta e quem aparece nos vídeos | não | sim (hospedagem e redes sociais) | desconexão da conta; retirada do consentimento de imagem e voz |
| 19 | Integrações da equipe | controlador | pessoas da equipe | não | sim (hospedagem e GitHub) | saída da equipe; exclusão pelo titular (E05) |
| 20 | Aceite dos textos | controlador | quem usa o NordTool | não | sim (hospedagem) | guardado por 5 anos depois da conta, como prova (E02) |

**Erros técnicos:** o Sentry recebe só a rota, a versão e o código de correlação, sem dado pessoal (SPEC-06 E03 e E04). Por isso não é uma operação deste registro.

## Medidas de segurança

São medidas gerais, sem detalhe de configuração, porque este repositório é público:
- conexão criptografada;
- senhas guardadas só como hash;
- controle de acesso por permissão;
- cópias de segurança (SPEC-11);
- captura de erros sem dado pessoal (SPEC-06);
- varredura de segredos no código (Gitleaks) em todos os repositórios.

## Manutenção

- Uma tabela nova com dado pessoal entra no inventário e neste registro no mesmo conjunto de PRs que a cria.
- Um suboperador novo entra primeiro na [lista](../../specs/SPEC-20-privacidade-lgpd/suboperadores.md).
- A cada versão, o registro ganha a data e um resumo do que mudou.
