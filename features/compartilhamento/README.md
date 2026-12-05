# Compartilhamento de arquivos

| | |
|---|---|
| Slug | `compartilhamento` |
| Status | planejada (só especificação; ainda não implementada) |
| Versão atual | [v1](v1.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Bloco de notas (`/bloco`), Ferramentas > Mapas mentais, Ferramentas > Design livre, Fluxo de atividades |

## O que faz

Hoje, cadernos e arquivos do Bloco de notas, mapas mentais e designs do Design livre só podem ser vistos por quem os criou. Esta feature acrescenta o botão **Compartilhar**, que os publica para pessoas, para uma equipe da obra ou para a obra inteira, nos níveis Ver ou Editar. Também acrescenta o painel **"Quem tem acesso"**, com o histórico de mudanças, e a aba **"Compartilhados comigo"**. O Design livre passa a poder ser salvo na conta, e o Fluxo de atividades passa a respeitar a obra.

## Regras de negócio vigentes

Ainda não implementadas. As regras planejadas estão em [v1](v1.md):

- **RN-01** Só o dono compartilha, muda alcance, tira acesso e exclui; o administrador remove acessos sem ver o conteúdo. _(v1)_
- **RN-02** Os alcances são pessoa, equipe da obra e obra inteira, e podem ser combinados. _(v1)_
- **RN-03** Os níveis são Ver e Editar; vale o maior entre os alcances. _(v1)_
- **RN-04** A permissão do módulo continua sendo exigida, e o backend confere tudo. _(v1)_
- **RN-05** O Fluxo de atividades passa a ser por obra. _(v1)_
- **RN-06** O Design livre ganha "Salvar na conta", e só o que foi salvo na conta se compartilha. _(v1)_
- **RN-07** Conflitos são resolvidos pela trava de versão (`nr_versao`). _(v1)_
- **RN-08** Toda mudança de acesso fica registrada no histórico. _(v1)_
- **RN-09** Excluir o arquivo ou o usuário limpa os compartilhamentos. _(v1)_

## Onde está no código

Planejado (ver [v1](v1.md)):

- **SQL:**
  - `arquivo_compartilhamento` e `arquivo_compartilhamento_historico`;
  - `design_arquivo` e `design_imagem`;
  - `mapa_mental.id_obra`.
- **Backend:**
  - `service/compartilhamento/CompartilhamentoService`;
  - `/compartilhamentos/...` e `/design/...`;
  - `escopo=meus|comigo|todos` nas listas do Bloco e dos Mapas.
- **Frontend:**
  - `components/compartilhamento/PainelCompartilhar.tsx`;
  - filtros "Meus · Compartilhados comigo".

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-05 | Especificação: compartilhar com pessoa, equipe ou obra, "Quem tem acesso", Design livre na conta e Fluxo por obra | `feature-compartilhamento` | [infra#175](https://github.com/nord-center-org/nord-center-infra-agent/pull/175) (spec) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- [Bloco de notas](../bloco-notas/README.md): os cadernos, planilhas e documentos ganham o compartilhamento.
- [Placas](../placas/README.md): o Design livre passa a ser salvo na conta, no mesmo JSON `{ livre: true, design }`.
- [Cronograma semanal](../cronograma-semanal/README.md): é o modelo de compartilhamento seguido (`cronograma_compartilhamento`).
- `documento-unificado`: depende desta feature.
