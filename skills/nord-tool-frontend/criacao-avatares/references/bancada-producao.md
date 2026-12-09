# Bancada local para avatares 3D do NordTool

Este é o fluxo de produção do avatar editável. O piloto automatizado é apenas um ensaio técnico: não é corpo de produção, nem ciclo de caminhada final. Não use o avatar procedural antigo como fonte para corrigir anatomia.

## Ferramentas escolhidas

| Ferramenta | Uso | Regra de licença e distribuição |
| --- | --- | --- |
| [Blender LTS](https://www.blender.org/download/lts/) + [Rigify](https://docs.blender.org/manual/en/latest/addons/rigify/index.html) | Escultura, retopologia, pesos, controles IK/FK, animação e exportação. Rigify já veio no Blender testado. | Ferramentas locais; exporte a arte, não os programas. |
| [MPFB](https://extensions.blender.org/add-ons/mpfb/) | Ponto de partida anatômico com topologia humana e pesos iniciais, não o resultado final. | Add-on GPL-3.0-or-later; [ativos centrais MakeHuman CC0](https://www.makehumancommunity.org/about/license.html). Não presuma a mesma licença para pacotes de terceiros. |
| [CMU Graphics Lab: sujeito 35, tomada 01](https://mocap.cs.cmu.edu/search.php?subjectnumber=35) | Referência de caminhada real: 358 quadros a 120 Hz. Os arquivos ASF/AMC precisam de conversão e retargeting. | [Termos oficiais](https://mocap.cs.cmu.edu/): incorporação comercial permitida; não revenda os dados brutos ou convertidos como pacote. Registre o crédito ao CMU Graphics Lab Motion Capture Database, NSF EIA-0196217. |
| [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator) + [glTF Transform](https://github.com/donmccurdy/glTF-Transform) | Verificação do GLB e inspeção de malhas, rig e clipes. | Rodam na bancada, não como dependências do NordTool. |
| [meshoptimizer](https://github.com/zeux/meshoptimizer) | Opcional, se o perfil de desempenho indicar gargalo de tamanho. | Só introduzir após medir e verificar novamente rig, alvos de deformação e animações no navegador. |

Priorize projetos oficiais mantidos e adoção pública para desempatar. Por exemplo, meshoptimizer é popular, mas não corrige anatomia. [FreeMoCap](https://docs.freemocap.org/start/) é uma alternativa para captura própria, não instalada neste ensaio. Não envie fotos ou malhas a serviços externos sem autorização. Os downloads de ferramentas e mocap ficam fora do Git.

## Instalação no Windows e ensaio

Tenha Node.js/npm no PATH e o Blender oficial na versão indicada no [manifesto de versões e integridade](../scripts/avatar-toolchain.lock.json). A partir desta pasta da skill, em PowerShell:

```powershell
.\scripts\preparar-bancada-avatar.ps1 -Blender 'C:\caminho\blender.exe' -ComMocap
```

Omitir `-ComMocap` prepara apenas as ferramentas. `-Pasta` escolhe um diretório fora do repositório; o padrão é `~/nord-work/avatar-toolchain`. O script usa perfil separado do Blender, valida SHA-256 dos downloads e integridade das dependências npm, gera rig humano com Rigify, testa MPFB com pesos, anima o antebraço e exporta o ensaio em GLB. Não há conta, chave de API ou token pago. O ensaio é salvo em `smoke/` junto ao arquivo Blender; nenhum deles é editável pelo usuário final nesta etapa.

Para inspecionar uma exportação de produção, execute `node ./scripts/validar-glb.cjs <pasta-gltf-tools> <modelo.glb> --rig`. Erros e ausência de malha, esqueleto ou clipe bloqueiam. Leia os avisos um a um. A aprovação final é visual e funcional, não automática.

## Ordem de trabalho e critérios de aprovação

1. **Forma antes de movimento.** Use referências fotográficas autorizadas de adultos, idealmente frente, perfil e costas no mesmo nível de câmera. Separe comparação de proporção de cópia de identidade. Acerte primeiro os volumes de caixa torácica, pelve e pernas. Use MPFB só como ponto de partida; ajuste ombro/deltoide, axila, cotovelo e punho na malha, sem sobrepor cilindros. Acompanhe a silhueta de frente, perfil e ¾. Preserve proporções e mãos já aprovadas se o objetivo é corrigir outra área.
2. **Uma fonte editável.** A mesma malha-mestra do Blender gera o GLB. Nomeie ossos e morfos; não replique anatomia em geometria procedural no app. Guarde roupas/cabelo como peças separadas, transferindo pesos e corrigindo recortes em várias poses. A interface aplica as opções sobre esse corpo; não substitui a malha durante a edição.
3. **Deformação antes do clipe.** Monte o rig em pose neutra apropriada ao esqueleto. Compare lado a lado repouso natural, braço elevado e cotovelo flexionado a 45° e 90°. Rejeite lacunas, cruzamentos, pinçamento grave, mão deslocada, ombro sem rotação ou perda de volume. Revise loops e pesos locais; use correções de pose só após acertar topologia e pesos.
4. **Primeira animação: andar.** Use o ASF para o esqueleto original e o AMC para o movimento; C3D serve à conferência de marcadores e amostragem. Mapeie o quadril, coxas, tíbias, pés e pontas dos pés; valide eixos e unidades com uma pose antes de transferir. Ajuste contato do calcanhar, transferência de peso e saída dos dedos. Compare frente/perfil e reproduza três repetições. Rejeite deslize do pé de apoio, joelho invertido, atravessamentos, salto no loop ou braços cruzando o tronco. Separe o clipe no lugar do deslocamento do personagem. Grave o movimento no esqueleto de exportação; não dependa de controladores ou restrições do Blender no runtime.
5. **Só depois integre e peça revisão.** Mostre vídeos e imagens do mesmo modelo Blender/GLB; rode a prévia na aba Avatar em desktop e celular. Verifique enquadramento inicial, zoom, troca de roupa, edição e clipe, sem tocar na Central da Equipe. Não faça merge/deploy com base no ensaio técnico.

## Ensaio de referência (09/12/2026)

Blender 5.2.5 + MPFB 2.0.18: Rigify gerou o rig humano, e o GLB do ensaio MPFB saiu com 1 malha, 53 juntas, 1 clipe de antebraço e zero erros no validador. O Khronos apontou `NODE_SKINNED_MESH_NON_ROOT`: transformações do nó pai não movem essa malha. O Blender também avisou que reduz os pesos às 4 maiores influências por vértice. Antes da entrega, confira o movimento da raiz pelo esqueleto (não pelo nó pai da malha) e revise a deformação com os pesos exportados. A caminhada capturada foi baixada e verificada, não aplicada ao rig.
