# Obras: fluxo da Escadinha atual

Roteiro de tela e de teste, independente de migração e novas permissões. Não é o plano da [SPEC-26](../SPEC-26-obras-hierarquia/README.md); não cria cadastro de fases, troca de conta nem altera o aplicativo.

## Caminho principal

1. Em **Obras**, abrir a Escadinha pela rota existente `/organizacional/escadinha`. Identificar a obra já escolhida no seletor comum, sem duplicar o controle.
2. Ver a torre inteira. Escolher a torre e então o pavimento. A vista 3D existente usa um toque/clique para selecionar e outro para abrir; manter um caminho explícito por rótulo para quem não usa o 3D. A planta e o 3D devem identificar torre, pavimento e estado, sem trocar silenciosamente a seleção.
3. Ver os ciclos na grade ou voltar à torre. Voltar de um apartamento fecha primeiro a camada interna; trocar de torre volta à vista geral e limpa a seleção anterior. Validar mouse e toque, sem presumir que o botão Voltar do Android já cumpre esse fluxo.

## Estados que a tela precisa distinguir

| Caso | Hoje, conferido em código | Critério para a melhoria |
|---|---|---|
| Consulta bem-sucedida, sem torres | A tela usa uma torre de exemplo. | Dizer que não existem torres cadastradas; se mostrar exemplo, rotular **Exemplo**, sem apresentar como dado real da obra. |
| Falha de carregamento | Há aviso, **Tentar de novo** e torre de exemplo. | Preservar a diferença entre erro e lista vazia. O exemplo não substitui o estado confirmado nem deve ser confundido com uma torre salva. |
| Vista de consulta | A página já distingue ações de edição e configuração pelas permissões do módulo. | Leitura não apresenta controles para salvar; edição não pressupõe acesso administrativo. Manter os controles existentes, sem definir regras novas. |
| Navegação em tela estreita | Grade, vista de torre e planta são componentes da Escadinha. | Incluir retorno rotulado e manter o contexto da torre e do pavimento. Nenhuma ação essencial deve depender de passar o mouse. |

## Aceite proposto

- Em desktop e celular, usar uma obra fictícia com duas torres de nomes distintos. Selecionar Torre A → pavimento → planta/3D → apartamento; voltar em ordem e trocar para Torre B. A seleção antiga não aparece na nova torre.
- Em rede lenta, simular carregamento, resposta vazia e falha com nova tentativa. Conferir o rótulo do exemplo e que uma falha não é anunciada como “nenhuma torre”.
- Em perfis fictícios, contrastar leitura e edição, sem gravar em servidor real. No Android, pressionar Voltar com a planta aberta e conferir que a navegação não abandona a aba antes de fechar a camada.

Base: `pages/Escadinha.tsx` do frontend `develop` (`9f313ac`), onde aparecem seleção, troca de torre, carregamento e exemplo. Roteiro verificado em código, não executado em navegador ou aparelho.
