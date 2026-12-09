---
name: modelagem-3d-blender
description: "Planeja, modela, revisa e entrega objetos, props, cenários, maquetes e assets no Blender para web, jogos, renders ou impressão 3D. Use para hard surface, materiais PBR, UV, topologia, bake, performance, glTF/GLB e automação de exportação; avatares com rig e BIM executivo exigem o fluxo especializado."
metadata:
  version: "1.1.0"
---

# Modelagem 3D com Blender

A malha editável e o produto entregue têm objetivos diferentes. Modele uma fonte reutilizável e aprove a cópia exatamente no destino que a pessoa usa.

## Escolha o fluxo

- [Bancada de produção para avatares](../criacao-avatares/references/bancada-producao.md): modelo humano, rig, captura de movimento e testes GLB. Use a skill de avatares para a validação anatômica.

- [Produção de objetos e cenas](references/modelagem.md): brief, escala, hard surface, topologia, UV, materiais, iluminação.
- [Entrega por destino](references/entrega-e-qa.md): GLB, app/jogo, render, STL/3MF, lote e triagem de falhas.
- [Ferramentas, licenças e pesquisa](references/ferramentas.md): seleção por função, estrelas e fontes primárias; não depende de complementos.
- [Exemplo completo](references/exemplo-bancada.md): bancada modular para visualização web e correções de roteiro.
- [Inspeção local de GLB](scripts/inspecionar_glb.py): compara tamanho e orçamento geométrico simples, sem carregar o modelo num motor.

## Método

1. **Estabeleça contrato.** Anote destino, versão do Blender/visualizador, unidade, eixos, dimensão verificável, câmera/dispositivo, origem/pivô, arquivos finais e direitos dos insumos. Se o modelo ilustrar engenharia, marque geometria aproximada e não derive medidas executivas sem projeto técnico aprovado.
2. **Prove escala e silhueta em blockout.** Use proporções, dois pontos de vista e uma referência de tamanho; valide encaixes, posição de interação e contagem de módulos antes de detalhar.
3. **Separe fonte e derivação.** Mantenha coleções claras e pilhas editáveis no .blend; gere cópia de exportação quando precisar aplicar transformações, modificadores ou bake. Não simplifique destrutivamente o original, nem use “aplicar tudo” em hierarquia vinculada.
4. **Escolha detalhes pela leitura.** Modele silhueta e partes que se movem; transfira relevo pequeno para bake/material quando a câmera não o resolve. Tamanho de tela e repetição pautam o custo, não um número universal de polígonos.
5. **Inspecione no contexto.** Material correto no Blender não garante PBR correto no destino. Confira geometria, escala, pivô, UV, textura, iluminação, animação/câmera quando relevante, e custo observável no motor ou fatiador real.
6. **Entregue material verificável.** Liste fonte editável, arquivos de runtime, escala, revisão, licença, presets, orçamento e evidência de teste; não chame uma exportação analisada só pelo cabeçalho de “validado no app”.

## Decisões que mudam a saída

- Prioridade da malha: **render** favorece imagem e editabilidade; **tempo real** favorece desempenho e importação confiável; **impressão** favorece volume fechado, dimensão física e regras da impressora. Não use um mesmo preset sem verificar.
- Prefira uma textura já suportada antes de adotar compressão que exija decodificador no app. Faça baseline sem compressão e valide correspondência visual antes/depois.
- Abra arquivos e scripts de origem externa só com os recursos necessários, sem autorun, sem envio de conteúdo privado para validação em sites públicos e sem adicionar dependências ao projeto por padrão.
- Não duplique a especialidade de personagem ou BIM: use este fluxo para acessórios, objetos, ambientes e visualização; encaminhe rig/identidade ou documentação executiva à skill correspondente.
