# SPEC-27 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Fila local com idempotência e sem sobrescrever em silêncio

- **Decisão:** vistorias, pendências, fotos e contagens registradas sem internet, numa fila no aparelho, com chave de idempotência por registro e envio em lote; conflito nunca sobrescreve nada em silêncio.
- **Por quê:** o canteiro nem sempre tem sinal (rodada 2, q07).
- **Alternativas descartadas:** exigir internet nas telas de campo.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — A chave segue o padrão da Caixinha

- **Decisão:** a chave gerada no aparelho segue o que a Caixinha já faz com o `cdRequisicao`: o mesmo valor devolve o resultado já criado.
- **Por quê:** é um padrão que já roda no NordTool e é o que a SPEC-15 propõe.
- **Alternativas descartadas:** deduplicar pelo conteúdo do registro.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Quais telas de campo entram na primeira versão sem internet?

- **Contexto:** a spec cita vistorias, pendências, fotos e contagens. No app, isso é a Entrega (vistorias), o Mapeamento de pendências, o Relatório fotográfico e as Contagens e quantitativos.
- **Recomendação:** começar pela vistoria da Entrega e pelo Mapeamento de pendências, que são as telas mais usadas no canteiro; Relatório fotográfico e Contagens entram numa etapa seguinte, com o mesmo padrão.
- **Decidir em:** antes da aprovação
- **Resposta:** começar pela vistoria da Entrega e pelo Mapeamento de pendências, que são as telas mais usadas no canteiro; Relatório fotográfico e Contagens entram numa etapa seguinte, com o mesmo padrão. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Em conflito, quem resolve?

- **Contexto:** a spec diz que o último editor resolve na tela. Pode acontecer de o último editor não ter acesso para decidir sobre a mudança do outro.
- **Recomendação:** o último editor resolve; se ele não tiver acesso de edição ao registro, o conflito vai para quem tem ADMIN no módulo.
- **Decidir em:** E02
- **Resposta:** pendente

### P3 — Quanto tempo o registro pode ficar no aparelho sem subir?

- **Contexto:** um registro esquecido no aparelho por semanas pode chegar depois que a obra já mudou.
- **Recomendação:** até 7 dias; depois disso, a tela pede para enviar ou descartar, sem apagar sozinho.
- **Decidir em:** E03
- **Resposta:** pendente
