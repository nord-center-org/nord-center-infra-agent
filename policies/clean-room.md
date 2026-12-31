# Clean-room

Regra da SPEC-40, etapa 10, registrada em 2026-12-31. Vale para todos os agentes e para quem refaz no NordTool a função de outro programa. Origem: princípio 7 do [spec da SPEC-40](../specs/SPEC-40-nordtool-desktop/spec.md).

> A função de um programa é refeita a partir do comportamento observado. Código, ícone, arte, texto e arquivos do programa original nunca entram no NordTool.

## Quem faz o quê

| Papel | Quem | O que faz | O que não faz |
|---|---|---|---|
| **Observador** | o Nicolas ou quem ele indicar | usa o programa original e descreve o que ele faz, numa ficha de observação | não escreve o código da função |
| **Escritor** | o agente ou a pessoa que implementa | escreve a função só a partir da ficha, da documentação pública e dos padrões abertos | não abre o programa original, os arquivos dele nem o código dele |
| **Revisor** | outra pessoa ou agente, no PR | confere que nada do original entrou | não aprova PR sem a ficha |

Observador e escritor são pessoas ou agentes diferentes. Quando só houver um agente, ele escreve a partir da ficha que o Nicolas aprovou e não pesquisa o programa original além da documentação pública.

## Ficha de observação

Uma por programa, antes da primeira linha de código. Fica junto da feature, em `features/<slug>/`, e só descreve comportamento:

- **Programa e versão:** nome, versão e licença, como registrados no inventário da E015.
- **O que a pessoa faz com ele:** as tarefas, em passos, na linguagem de quem usa.
- **Entradas e saídas:** formatos de arquivo, atalhos, opções e resultados esperados.
- **Limites e erros vistos:** o que ele recusa, como avisa e o que acontece quando falha.
- **O que fica de fora:** funções que o NordTool não vai refazer, e o porquê.

A ficha não leva prints, ícones, textos copiados nem trechos de manual do programa. Prints que o Nicolas mandar servem para o observador escrever a ficha e ficam fora do repositório, que é público.

## O que pode entrar

- A ficha de observação.
- Documentação pública de formatos e padrões abertos (ZIP, 7z, PDF, glTF, DXF, IFC, SMART, protocolos de rede).
- APIs documentadas do Windows e do Android.
- Bibliotecas e motores com licença conferida na E009, pelo contrato da E011. Motor GPL ou AGPL roda só como programa separado (princípio 6).

## O que não pode entrar

- Código-fonte, binário, DLL, recurso ou arquivo de configuração do programa original, inteiro ou em parte.
- Resultado de descompilar, desmontar ou inspecionar o programa.
- Ícones, logos, arte, sons, telas copiadas, nomes de marca e textos da interface ou do manual.
- Chaves de licença, ativadores ou formas de contornar a licença do original.
- Código de projeto aberto copiado para dentro do NordTool quando a licença não permite (GPL, AGPL, sem licença).

## No PR da etapa

1. Link para a ficha de observação, aprovada pelo observador.
2. Nomes, textos, ícones e arte próprios do NordTool.
3. Licença de cada biblioteca ou motor novo, registrada no relatório da E009.
4. A linha "Clean-room: segui `policies/clean-room.md`; nada do programa original entrou" na seção "Decisões".

O revisor confere os quatro itens. Se algo do original tiver entrado, o PR volta e o trecho sai antes do merge. Se só for percebido depois, a correção é um `fix-` com prioridade, e o caso entra no histórico da feature.

## Programas proprietários sem função refeita

Quando a função não pode ser refeita sem copiar, o NordTool só abre o programa instalado (atalho) ou mostra o painel de integração, como manda o princípio 3.
