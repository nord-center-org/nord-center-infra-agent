# Modelos, critérios de aceite e teste de raciocínio

## Matriz para iniciar e fechar

| Campo | Exemplo preenchido (fictício) |
|---|---|
| Produto/fase | Quantitativo geométrico preliminar do conjunto A. Não é liberação para execução. |
| Revisões de entrada | Estrutural S-07 / R02, corte C2 e planta E1; detalhes 1–3 do conjunto A. |
| Fonte e método | Cota escrita em mm, convertida para m antes de calcular; arquivo de trabalho congelado. |
| Aceite | IDs únicos, fórmula por peça, regra de propriedade da interseção, soma independente e revisão responsável. |
| Interface | P-01/P-02 recebem o trecho de viga embutido nas faces; outro trecho não entra. |
| Pendência | Sem conferência de campo ou critério contratual: número geométrico, não quantidade faturável. |
| Preparador/revisor/status | Preencher com os responsáveis reais no uso; para o exemplo: exercício, sem responsável técnico. |

### Campos mínimos da consulta técnica

ID, etapa e disciplina; revisão/folha/elemento afetados; expectativa e evidência observada; impacto em execução, orçamento ou prazo; responsável, prazo e status; resposta aprovada; documentos impactados. Uma planilha simples serve. Não qualifique uma resposta como definitiva sem versão aprovada ou aceitação documentada.

## Exemplo numérico sintético: dois prismas e uma viga

Apenas geometria, sem dimensionamento, cargas, material, armação, obra real ou intenção executiva. Pranchas e IDs também são fictícios.

- P-01 e P-02: cada qual 400 × 300 × 3.000 mm; volume individual 0,4 × 0,3 × 3,0 = **0,360 m³**. O conjunto tem **0,720 m³**.
- V-01: seção 200 × 500 mm; comprimento de centro a centro 4.200 mm. O eixo atravessa a dimensão de 400 mm dos apoios, 200 mm em cada lado; os prismas cobrem integralmente a seção da viga nos trechos comuns. A viga fica verticalmente dentro do intervalo contabilizado dos prismas.
- Comprimento livre entre faces: 4,2 − 0,2 − 0,2 = **3,8 m**. Viga líquida: 0,2 × 0,5 × 3,8 = **0,380 m³**. Total sem duplicidade: 0,720 + 0,380 = **1,100 m³**.
- Contraprova: viga bruta 0,420 m³ + apoios 0,720 m³ − duas interseções de 0,020 m³ = **1,100 m³**. Somar brutos retornaria 1,140 m³, ou 0,040 m³ a mais. Se 4.200 mm fosse comprimento **entre faces**, a dedução não se aplicaria: explicite a origem e não trate as situações como equivalentes.
- Não extrapole a outras peças. Outro elemento sobreposto exigiria revisar a partição. Aditivos, sobra de compra e percentual de avanço não fazem parte desse exemplo.

## Três testes para usar a skill

1. **PDF escaneado com cota em X, nenhuma em Y:** não confirmar dimensão no segundo eixo; listar o que dá para medir e pedir base de controle precisa.
2. **IFC abre, mas está deslocado do modelo de arquitetura:** checar controles, unidade, norte e datum antes da planilha de clashes; não resolver por arrastar a geometria sem registro.
3. **Responsável pede pacote executivo com pendência relevante em passagem na estrutura:** preparar pacote identificando a pendência como bloqueio, manter status para revisão e encaminhar a decisão ao responsável técnico; nunca marcar para execução.
