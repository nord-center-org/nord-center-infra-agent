# E022 — Rig de câmera

Reserva E022 existente na ficha. Retoma candidato 205e6e174f4de1566940ff7685d41143eafada0b; corrige duração inválida de transição e limite de FOV, sem alterar simulação, modais ou outros módulos. Os dois arquivos de base são idênticos em Develop 209632ad e candidata integral Wilddraw/Kart #556 (comparação dos blobs); promoção não conflita com a entrega integral.

## Provas
- Candidato original: 1743/1743 suite, build/lint/orçamento verdes, revisão histórica favorável. Revalidação ao recuperar Lugia 31/12 19h20: 9/9 focais no mesmo candidato, incluindo duração NaN/Infinity e FOV combinado não ultrapassando 150°.
- Registro da prova browser original na cena de teste NordRender, 54 quadros por viewport desktop 640×480 e retrato 390×844; primeira/última amostras coloridas e FOV 50,36→57,34, posição final [8,5.6,8.8], zero erro de página e canvas residual, sem tela preta. Pequeno medidor também visível; não alegar FPS físico (ensaio de software no PC).
- Capturas recuperadas do Lugia e inspecionadas: [desktop antes](provas-e022-camera/desktop-antes.png), [desktop depois](provas-e022-camera/desktop-depois-medidor.png), [retrato antes](provas-e022-camera/mobile-antes.png), [retrato depois](provas-e022-camera/mobile-depois-medidor.png).
- Código base reaplicado por blobs exatos, CI/revisão atual e publicação ainda a confirmar. Critério E022: transição sem quadro preto; não confundir com arte final de jogos ou aceite físico. Rollback isolado, sem dados.
