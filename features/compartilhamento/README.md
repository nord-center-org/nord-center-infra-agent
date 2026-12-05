# Compartilhamento de arquivos

| | |
|---|---|
| Slug | `compartilhamento` |
| Status | em implementação: fase 1 (caderno) integrada ao develop; planilhas, documentos, mapas, design e Fluxo ainda planejados |
| Versão atual | [v1](v1.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Bloco de notas (`/bloco`), Ferramentas > Mapas mentais, Ferramentas > Design livre, Fluxo de atividades |

## O que faz

Hoje, cadernos e arquivos do Bloco de notas, mapas mentais e designs do Design livre só podem ser vistos por quem os criou. Esta feature acrescenta o botão **Compartilhar**, que os publica para pessoas, para uma equipe da obra ou para a obra inteira, nos níveis Ver ou Editar. Também acrescenta o painel **"Quem tem acesso"**, com o histórico de mudanças, e a aba **"Compartilhados comigo"**. O Design livre passa a poder ser salvo na conta, e o Fluxo de atividades passa a respeitar a obra.

## Regras de negócio vigentes

Na fase 1, RN-01 a RN-04 e RN-07 a RN-09 valem para o caderno; as demais continuam planejadas ([v1](v1.md)):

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

Fase 1 (caderno) e o que falta (ver [v1](v1.md)):

- **SQL:**
  - `arquivo_compartilhamento` e `arquivo_compartilhamento_historico`;
  - `design_arquivo` e `design_imagem`;
  - `mapa_mental.id_obra`.
- **Backend:**
  - `service/compartilhamento/CompartilhamentoService`;
  - `/compartilhamentos/...` e `/design/...`;
  - `CompartilhamentoServiceImpl`, `CompartilhamentoRead/WriteController`, `NivelArquivo` (fase 1);
  - `BlocoNotasServiceImpl` com o nível de acesso e `GET /blocos-notas?escopo=comigo` (fase 1);
  - `escopo=comigo` em arquivos do Bloco e Mapas (próximas fases).
- **Frontend:**
  - `components/compartilhamento/PainelCompartilhar.tsx`;
  - filtro "Meus arquivos · Compartilhados comigo" e modo só ver em `EditorCaderno`/`DocumentoCaderno` (fase 1);
  - `utils/compartilhamentoArquivo.ts`, `services/CompartilhamentoService.ts`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-05 | Especificação: compartilhar com pessoa, equipe ou obra, "Quem tem acesso", Design livre na conta e Fluxo por obra | `feature-compartilhamento` | [infra#175](https://github.com/nord-center-org/nord-center-infra-agent/pull/175) (spec); fase 1: [sql#102](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/102), [backend#171](https://github.com/nord-center-org/nord-tool-backend/pull/171), [frontend#305](https://github.com/nord-center-org/nord-tool-frontend/pull/305) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- [Bloco de notas](../bloco-notas/README.md): os cadernos, planilhas e documentos ganham o compartilhamento.
- [Placas](../placas/README.md): o Design livre passa a ser salvo na conta, no mesmo JSON `{ livre: true, design }`.
- [Cronograma semanal](../cronograma-semanal/README.md): é o modelo de compartilhamento seguido (`cronograma_compartilhamento`).
- `documento-unificado`: depende desta feature.
