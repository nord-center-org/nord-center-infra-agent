---
name: criacao-avatares
description: "Cria e revisa avatares originais para apps e jogos, inclusive a partir de foto ou ilustração: identidade, silhueta, rosto, modelagem estilizada, rig, pesos, expressões, animação, retargeting e entrega em GLB ou VRM. Use para personagens, mascotes, pilotos 2D/3D animados e editores anatômicos com geração procedural local; para modelagem geral de objetos e cenas, use a skill correspondente."
metadata:
  version: "1.3.0"
---

# Criação de avatares

Objetivo: entregar um personagem reconhecível em repouso e em movimento, editável na origem e igual ao que a pessoa verá no destino. Uma imagem bonita ou um arquivo que abre não comprovam isso.

## Roteamento

- [Bancada local de produção](references/bancada-producao.md): instalar ferramentas, validar o GLB e produzir o avatar e a primeira caminhada em etapas.

- [Identidade e pré-produção](references/identidade.md): briefing, consentimento, reconhecimento e quando usar 2D.
- [Personagem 3D, rig e movimento](references/personagem-3d.md): forma, rosto, deformação, expressões, retarget e animação.
- [Entrega e integração](references/integracao.md): formato, ferramentas, runtime, desempenho, acessibilidade e licenças.
- [Piloto e aprovação](references/piloto.md): caso sintético completo, matriz observável e modelos de entrega.
- [Foto ou ilustração para avatar](references/foto-para-avatar.md): autorização, teste de identidade, rota 2D/3D e API opcional.
- [Pipeline local e perfil 3D da equipe](references/pipeline-local-e-central.md): preparo, forma, pintura, rig, auditoria e critérios do visualizador; use só quando a tarefa pedir esse pipeline.

- [Direção visual da Central](references/direcao-visual-central.md): régua de cartoon 3D isométrico, escala e aprovação em movimento.

- [Editor 3D e geração procedural local](references/estudio-3d-local.md): realismo, seleção 3D, gerador sem cota e testes do Estúdio.

## Fluxo e decisões

1. **Encontre o destino real.** Liste telas, câmeras, tamanho aparente em pixels, dispositivo mais fraco, estilo, ações, expressões e prazo. Veja o personagem anterior no próprio app, se houver. Decida 2D, 2,5D ou 3D pelo valor para quem usa; não escolha 3D só pelo efeito.
2. **Congele um contrato visual e técnico.** Uma ficha com três traços reconhecíveis, três poses e expressões essenciais, materiais, permissões de uso, unidades/rig, contrato de nomes de clipes e orçamento do destino. Separe exigência de hipótese. Em redesign autorizado, conserve o original como baseline.
3. **Produza um piloto só.** Aprove silhueta e rosto na escala de uso antes de texturizar; depois teste rig, expressões e transições. Trabalhe de frente, perfil e três quartos, em câmera e luz controladas. Não replique o personagem para o elenco enquanto o piloto falhar.
4. **Compare origem, export e app.** Teste o arquivo importado em cena limpa, no visualizador e no componente real, com os mesmos enquadramento e clipes. Se a mesma falha ocorre antes da exportação, corrija a fonte. Se aparece só no visualizador ou no app, isole importação, material, escala, track ou regra de transição antes de remendar a malha.
5. **Entregue com evidência.** Arquive fonte editável, export versionado, fallback 2D, manifesto de nomes/metadados, licenças e comparação frente/perfil/movimento. Declare gates passou/falhou/não medido e o que permanece provisório. Não publique nem troque um personagem existente só porque o piloto foi criado.

## Invariantes

- Não use foto, semelhança ou dados biométricos de pessoa real sem base de uso e autorização adequadas ao escopo; não publique fontes ou fotos privadas. Aparência, voz, textura, animação e marca têm proveniências próprias.
- Não esconda deformação com câmera, roupa ou frames selecionados. Se rosto ou proporção ainda não funcionam em escala real, volte à forma, não à decoração.
- Nome, função, notificações e ação continuam disponíveis em texto mesmo se o 3D falhar, estiver desligado ou houver preferência por menos movimento.
