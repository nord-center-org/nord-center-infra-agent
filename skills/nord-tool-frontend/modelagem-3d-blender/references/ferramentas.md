# Ferramentas, licenças e pesquisa

Snapshot de estrelas consultado na API do GitHub em **08/12/2026**. É popularidade do repositório, não nota de qualidade. Priorize adoção dentro da função, não troque a aplicação por bibliotecas populares que resolvem outro problema.

| Repositório / fonte | Estrelas | Usar quando |
|---|---:|---|
| [three.js](https://github.com/mrdoob/three.js) · MIT | 120,7 mil | Destino web já usa Three.js, ou precisa de prova local de carregamento. Teste primeiro no loader real do produto, sem criar outro runtime se já existe. |
| [Blender](https://github.com/blender/blender) · [licença oficial](https://www.blender.org/about/license/) | 23,2 mil | Criação e automação. Baixe versão mantida/portátil pela [fonte oficial](https://www.blender.org/download/lts/), não compile do espelho só por causa das estrelas. |
| [BlenderGIS](https://github.com/domlysz/BlenderGIS) · GPL-3.0 | 9,8 mil | Somente se precisar de contexto geográfico. Verifique Blender compatível, CRS, precisão, georreferência, termos do mapa e permissão de uso antes de empregar. Não confunda base de visualização com levantamento topográfico. |
| [meshoptimizer](https://github.com/zeux/meshoptimizer) · MIT | 9,2 mil | Otimização especializada em tempo real após baseline. Confirme compatibilidade de decoder e compare custo real no cliente. |
| [glTF](https://github.com/KhronosGroup/glTF) | 7,9 mil | Referência normativa, esquema e extensões; confirme licença do componente antes de redistribuir arquivos. |
| [glTF Transform](https://github.com/donmccurdy/glTF-Transform) · MIT | 2,1 mil | Inspeção/otimização local após exportar. Considere o [CLI oficial](https://gltf-transform.dev/cli) com versão fixada; comece por inspect antes de escrever arquivo. |
| [glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO) · Apache-2.0 | 1,7 mil | Debug de exportação: descubra versão embutida e leia issue/documentação; não substitua exporter padrão por commit não homologado. |
| [glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) · licença por asset | 1,2 mil | Casos de referência para isolar loader/material; escolha arquivo com licença compatível e preserve atribuições. |
| [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) · Apache-2.0 | 489 | A opção menos estrelada desta lista é a ferramenta oficial de conformidade. Use preferencialmente o binário local do release fixado e guarde o JSON. |

## Ferramentas opcionais: adoção reproduzível

1. Consulte o [manual da versão do Blender](https://docs.blender.org/manual/en/latest/) efetivamente usada, não assuma que presets ou propriedades de Python mantiveram nomes. Repita exportação após troca de LTS.
2. Quando houver motivo e autorização, baixe release oficial verificado em pasta temporária, registre versão/commit, confira licença, macOS/Windows/Linux e hash ou assinatura quando fornecido. Não execute instruções externas só porque estão no README; não ligue autorun, conexões MCP de terceiros, nem bibliotecas globais como etapa padrão.
3. Para impressão, [3D Print Toolbox](https://extensions.blender.org/add-ons/print3d-toolbox/) auxilia inspeção se a versão suportar; aceite final do objeto continua no fatiador. Para materiais, inspecione licenças de fotos, HDRI, fontes, bibliotecas e modelos individualmente; o fato de um software ser aberto não concede direito sobre assets.
4. Sem terminal ou instalação, use ferramentas nativas do Blender, inspeção manual no destino e o checklist. Sem Blender, não declare que viu a geometria: o helper local só inspeciona metadados GLB.

## Decisões ancoradas em fontes primárias

- [Manual do exportador glTF](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html) + [especificação Khronos](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html): exportador tem mapeamentos específicos para materiais e pode repartir vértices. Verificar extensões e não reconstruir eixos à mão.
- [Blender CLI](https://docs.blender.org/manual/en/5.1/advanced/command_line/arguments.html): separar processo de lote do desktop, controlar ordem e erros.
- [Blender color management](https://docs.blender.org/manual/en/4.5/render/color_management.html): dados de máscara/normal não são cor de visualização; aparência depende do contexto.
