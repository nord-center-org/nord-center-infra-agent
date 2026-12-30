# Specs

O painel com todas as specs, a situação (🟢 concluída, 🟡 em aberto, 🔴 bloqueada) e o progresso de cada uma está em [todas-as-specs.md](todas-as-specs.md). Cada spec tem a sua pasta `SPEC-NN-<slug>/`; as regras estão em [policies/specs.md](../policies/specs.md).

**Percentual no título:** o título da ficha (`# SPEC-NN — <título> · NN%`) termina com a porcentagem de etapas concluídas sobre o total, sem as descartadas, arredondada para baixo (100% só com todas entregues). Spec sem plano não mostra percentual. O `catalogo`, o `pegar` e o `concluir` atualizam o percentual sozinhos, e o `validar` recusa título desatualizado.

**Etapas com três dígitos:** uma spec com mais de 99 etapas usa três dígitos em todas (E001, E002… E353), com o mesmo número do plano de origem, e as branches levam o mesmo número (`feature-spec-41-e052-kart-jogabilidade`).
