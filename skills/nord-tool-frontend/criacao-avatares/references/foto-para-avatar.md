# Foto ou ilustração → avatar: bifurcação 2D/3D

## G0: autorização e entrada

Determine se a pessoa é a própria usuária, terceiro identificável ou personagem fictício. Confirme autorização e usos efetivos: teste local, envio a provedor, retenção ou publicação são escopos diferentes. Sem base e permissão adequadas, use foto/ilustração sintética, não tente reconstituir a identidade por conta própria. Para qualquer material pessoal, trabalhe em pasta privada, sem commit, histórico público, captura com dados identificáveis, URLs persistentes nem logs com imagem. Remova metadados desnecessários de cópias, sem sobrescrever a fonte original, e trate imagem, acordo, asset derivado e voz como itens de autorização separados.

Para teste de entrada, confira rosto em foco, sem luz estourada, recorte suficientemente amplo, ausência de oclusão relevante e um só sujeito; peça outra vista apenas quando o que não está visível fizer diferença. Um rosto não se torna mais fiel só porque a imagem foi ampliada. Não infira costas, perfil ou forma anatômica como se fossem fatos observados. Reprove fonte com pessoa errada, rosto tapado, reflexo confuso, semelhança comprometida ou ausência de permissão.

## Rota A: avatar 2D para foto enviada

1. Crie candidato fiel no estilo combinado (recorte, tratamento fotográfico ou ilustração a partir da referência), sem trocar pessoa, faixa etária aparente, formato do rosto, cabelo, óculos recorrentes ou roupa sem solicitação. Não force ampliação de imagem ruim; compare primeiro a versão sem ampliação.
2. Compare fonte e candidato em escala real de uso e em detalhe com luz neutra; confira mandíbula, linha de olhos, cabelo, pose e recorte, sem porcentagens biométricas inventadas. Peça aceite da pessoa autorizada para semelhança perceptual; marque testes com personagem sintético como exercício, não prova sobre uma pessoa.
3. Teste arquivo na interface real e fallback: escolha/cancelamento, imagem PNG/JPEG/WebP conforme suporte, transparência/rotação, dimensão e peso permitidos, perda de rede e arquivo inválido. Não confunda “upload e recorte funcionaram” com “IA configurada e gerou ilustração”. Quando não houver gerador autorizado, mantenha foto recortada ou ilustração padrão claramente rotulada, conforme o requisito.
4. Entregue formatos acordados, nome acessível/fallback e evidência sem publicar foto. A rota termina aqui se só foi pedido um avatar 2D; não prometa GLB/VRM ou animação.

## Rota B: personagem 3D animável

1. Transforme a(s) vista(s) autorizada(s) em ficha de proporção e silhueta. Um único retrato é referência frontal, não escaneamento nem reconstrução fiel das áreas invisíveis. Prefira edição manual de uma base licenciada/mesh existente se só o rosto, roupa ou textura tiver defeito; mantenha rig e baseline já aprovados.
2. Se uma ferramenta imagem→3D for adequada, use-a para uma **forma provisória**. Retopologia, UV, texturas, peso/rig e clipes/gestos ainda precisam de validação. Evite projetar frente nas costas; confira preservação de identidade na frente, perfil, 3/4 e vista traseira.
3. Valide pose de descanso, giro de cabeça, membro extremo e animação real conforme a [matriz do piloto](piloto.md). No caso do visualizador de equipe, confira caminhada, virada, sentar/levantar e mãos acima da mesa conforme o repertório real; veja o [perfil de integração](pipeline-local-e-central.md). Um gerador pode exportar uma malha visualmente plausível sem qualquer rig compatível.

## Um provedor/API é opcional

Tente a abordagem local da skill, recorte ou modelagem manual quando forem suficientes. Se o pedido realmente exigir um serviço externo, deixe o envio de uma foto real desativado até verificar autorização específica, destino, termos, retenção, uso para treinamento, custo e expiração de link; prefira teste sintético em ambiente controlado permitido. Use credencial no servidor/ambiente seguro, nunca no cliente, arquivo, log ou console compartilhado. Valide tamanho/tipo na entrada e trate indisponibilidade, timeout, resposta inválida e cancelamento. Produção desabilitada ou credencial ausente é um resultado explícito, não incentivo para trocar de provedor ou baixar modelo sozinho. Não substitua o avatar atual sem autorização e aceite. Veja [proveniência e ficha visual](identidade.md).
