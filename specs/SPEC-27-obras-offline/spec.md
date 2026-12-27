# SPEC-27 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 6, rodada 2 (q07).

**O que é:** Vistorias, pendências, fotos e contagens registradas sem internet, numa fila local no aparelho, com chave de idempotência por registro e envio em lote quando a conexão volta. A tela mostra o que ainda não subiu, e conflito nunca sobrescreve nada em silêncio.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Service worker e fila em IndexedDB nas telas de campo.
2. Chave de idempotência gerada no aparelho e aceita pelo backend (padrão da SPEC-15).
3. Conflito guarda as duas versões; o último editor resolve na tela.
4. Registro pendente sobrevive à queda de sessão (sessão única) e sobe depois do novo login.

**Critérios de aceite:**

- Registro feito offline aparece uma vez só no servidor, mesmo com reenvio.
- Anexo pendente aparece como pendente até subir.
- Teste em campo de rascunho, conflito e evidência antes de anunciar offline.

**Depende de:** SPEC-21, SPEC-09.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Service worker e fila local | não existe | `public/sw.js` só recebe notificações push; não guarda cache nem intercepta requisições, de propósito. O registro está em `main.tsx`. |
| Chave de idempotência | em parte | Só a Caixinha tem envio idempotente (`cdRequisicao` no anexo do comprovante, `CaixinhaService`). As rotas de campo gravam direto. |
| Telas de campo | sim | Entrega (vistorias), Mapeamento de pendências, Relatório fotográfico e Contagens e quantitativos, todas pedindo rede. |
| Sessão única | não existe | Chega com a SPEC-12; a fila da E03 precisa sobreviver a ela. |
