# E341 — Carga de salas: medição do serviço integrado

Reserva #889 squash `6852bce9f5833bdea191154116a74b3f644fa994`. A implementação aprovada do teste de carga já está em Develop pelo [backend #275](https://github.com/nord-center-org/nord-tool-backend/pull/275) squash `70e9754687da5175bf3897e4c4436fce7b885292`, preservada no head backend `1de33ef360153073a344a372dcc5a4d988767f28`. Não duplicar o serviço nem os testes; conferir a prova atual.

## Resultado efetivamente executado no CI

[Pipeline 53015649238](https://github.com/nord-center-org/nord-tool-backend/actions/runs/53015649238), job [Build & Testes 164156046368](https://github.com/nord-center-org/nord-tool-backend/actions/runs/53015649238/job/164156046368) concluído em 31/12/2026, sucesso, 51/51 testes do serviço e 1437/1437 da suíte backend. Sete jobs do pipeline verdes, incluindo Railway; a carga foi executada **no teste do serviço**, não contra Railway. [Extrato do log](provas-e341-carga/ci-backend-extrato.txt).

| Ensaio | Carga | Medida registrada | Validação |
|---|---|---|---|
| Série, 100 salas de 8 ocupantes (tela + 7 controles) | 210.000 entradas; 30 envios/s por controle por 10 s de relógio simulado | 1.207 ms de processamento total, 5,8 µs por mensagem, **1,21 ms por sala por segundo simulado** | Conteúdo, ordem e número de sequência por vaga; nada perdido/repetido, 100 salas abertas e nenhuma tela fechada |
| Concorrente, 7 linhas, mesmas salas | 56.000 entradas (80 por controle, abaixo do teto de 90/s) | 228 ms de processamento total | Mesmos critérios por vaga, nenhuma sala/tela fechada |
| Limite de capacidade | 500 salas abertas | 501ª recusada com conflito | Teto de proteção respeitado |

[Fonte pinada do teste](https://github.com/nord-center-org/nord-tool-backend/blob/1de33ef360153073a344a372dcc5a4d988767f28/src/test/java/br/com/nord_tool_backend/service/impl/GameSalaServiceImplTest.java), métodos `cargaDeCemSalasCheiasSemPerderEntrada`, `cargaConcorrenteDeCemSalasMantemConteudoEOrdem`, `limiteDeSalasAbertasSegura` e `conferirEntradas`. Tempo de processamento medido por relógio monotônico. A primeira prova implica cerca de 0,121 s de processamento em série por segundo simulado de 100 salas no runner; isso **não** é utilização de CPU real do deploy, custo financeiro ou capacidade garantida de produção. A medida não é threshold de teste: depende da máquina. O custo computacional por sala é o indicador que #275 registrou para a etapa 308. Não extrapolar para fatura Railway sem perfil real de CPU/memória/tráfego e plano efetivo. Nenhuma cobrança ou carga externa gerada.

## Complemento frontend (sem duplicar E049)

Develop FE `c436e8f6dc54b58661616e77e3faced83f65e907`: [6/6 focais](provas-e341-carga/simulador-frontend.txt) no simulador de rede determinístico, perfis boa/média/ruim. Semente, atraso, perdas, reordenação e ausência de toques duplicados com sequência; na rede ruim pode haver toque perdido, explicitamente previsto no teste. Não contar simulação como WebSocket real ou teste de aparelho. E049 continua seu próprio aceite de latência e partida real, E343 físico separado. Nada altera regras, autoridade, ranking, política de testes ou dados.
