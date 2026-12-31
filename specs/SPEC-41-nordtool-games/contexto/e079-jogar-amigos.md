# E079 — Jogar agora e jogar com amigos (preparação parcial)

Candidato FE a0ad4595fac082b87de65a21dcc174eaa5d3f4e6 na branch test-spec-41-e079-jogar-amigos-prep, sobre E078 ebf7bac. Reserva #494 integrada. Não entrou em Develop: fila anterior e merge humano.

## Entrega e correções
- Na Home, Jogar com amigos abre automaticamente a sala existente; QR, link selecionável e compartilhamento nativo (ou cópia) somente após aceite da vaga anfitriã. Convidado autenticado abre link do QR e entra automaticamente. Cabeçalho/diálogo acessíveis, opções avançadas recolhidas. Segundo clique começa a partida; não reinicia checkpoint de Bombardeio.
- Cancelamento, falha/retry e troca de rota/conta fecham a tentativa. Sala vinculada ao titular antes de render; callbacks antigos recusados pela identidade e tentativa. Troca de conta encerra sala e partida anteriores. Entradas remotas e trincos/analógico/comando privado são zerados na abertura/fechamento; remoção de vaga também neutraliza.

## Evidência local
- Dois Chromium, autenticação/API/WS simulados, QR/code real do componente e link real do fluxo de controle, host/guest em contas distintas. 390×844 dono 687 ms e convidado 1508 ms; 1280×800 dono 421 ms e convidado 2291 ms, após carregamento da Home. Um POST por host e guest, fase emPartida e checkpoint 4 preservado, sem pageerrors. Não representa latência de Railway ou rede física.
- Cancelamento antes do aceite, troca de conta e HTTP503/retry 3/3; compartilhar mock confirmou link sem enviar a terceiros. Após correção de titularidade: qa7 AB3K → qa8 CD4E, POSTs com identidades distintas, dois sockets, QR antigo zero após troca, sala antiga fechada, zero pageerrors. Clique Jogar agora regressão mobile HTTP503+retry e desktop normal mantém checkpoint 4.
- Focais sala+convite 19/19, incluindo trincos e comandos privados das sete vagas limpos; lint 0 erros/10 avisos preexistentes, build, orçamento JS/CSS, 1749/1749 suite completa, Gitleaks zero. Re-review independente sem P1/P2.

## Aceite restante
Integrar candidatos anteriores e validar a versão canônica, Reexecutar fluxo em servidor real, celular/PC/tablet e rede real sob 10 s; não alegar convidado sem conta (depende de bilhete/backend) nem teste físico. O usuário escolhe compartilhar o convite, não há comunicação automática. Concluir somente após PR de implementação aceito; sem alterações em produção ou serviços pagos.