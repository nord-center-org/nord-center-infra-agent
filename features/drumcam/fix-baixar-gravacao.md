# Correção: Baixar da Galeria do Estúdio no app 14.0

| | |
|---|---|
| Data | 2026-12-06 |
| Branch | `fix-drumcam-baixar-gravacao` |
| PRs | [frontend#313](https://github.com/nord-center-org/nord-tool-frontend/pull/313), infra (este) |
| Pedido por | Nicolas (via Rodolfo) |
| Agente | Claude Code (Lugia Cipher) |
| Relacionado | frontend#311 (`fix-drumcam-download-tablet`, Bento): ponte nova e APK |

## Pedido

No tablet, em Estúdio → Gravação → Galeria, o botão Baixar mostra "Não foi possível baixar o arquivo." e o vídeo não
é salvo. O Nicolas precisa dos vídeos, e eles não podem ser perdidos.

## Diagnóstico

- O Baixar do Estúdio → Gravação é o da Galeria (`GaleriaDrumcam.tsx`): o mesmo caminho que o frontend#311 corrige.
  Não existe outro Baixar de vídeo no Estúdio.
- Na develop, esse Baixar cria um link `blob:` e clica nele. No app 14.0, um script do app intercepta o clique e lê o
  link com `fetch`:
  - se a leitura falha, o script chama `NordAndroid.falhou()`;
  - essa é a única origem da mensagem "Não foi possível baixar o arquivo.";
  - as falhas ao gravar o arquivo mostram outra mensagem ("Não foi possível salvar o arquivo.").
- Portanto, o erro acontece antes de o app receber qualquer byte. Ainda não se sabe por que a leitura do link falha no
  tablet, porque não temos o aparelho para inspecionar.

## Correção

- A Galeria não usa mais o link `blob:`. Ela lê o vídeo e entrega a cópia ao app em partes de 256 KiB, pela ponte que
  o app 14.0 já tem (`inicioArquivo`, `parteArquivo`, `fimArquivo`).
- A tela mostra o progresso. Se der erro, mostra o motivo, o que também ajuda a diagnosticar.
- O vídeo original na Galeria não é alterado.
- O código é a parte web do frontend#311 (`exportarGaleria.ts`, teste e `GaleriaDrumcam.tsx`), separada para sair sem
  esperar o APK:
  - com o app 14.0, usa a ponte em partes;
  - com o APK do #311, passa a usar a ponte nova, que confirma a gravação.
- Mais uma novidade e o texto do Baixar no tutorial do Estúdio.

## Riscos e limites

- **Android 9 ou anterior:** o app 14.0 grava em Downloads sem pedir permissão de armazenamento e pode falhar no fim,
  com "Não foi possível salvar o arquivo.". Isso só o APK do #311 resolve.
- **Vídeo ilegível no aparelho:** se a leitura falhar ali, a tela mostra o erro e o original fica onde está.
- **Espaço:** o app 14.0 grava primeiro no cache e depois copia para Downloads, então precisa de espaço livre para o
  vídeo duas vezes.

## Validação

- `tsc`, `vite build`.
- `npm test`: 1176 testes, 0 falhas, incluindo os 6 de `exportarGaleria`.
- Playwright local, com a ponte do app 14.0 simulada e um vídeo de 3.158.073 bytes na Galeria:
  - Baixar mostra "Cópia enviada ao Android";
  - a cópia tem os mesmos bytes do original;
  - o caminho que dava "Não foi possível baixar o arquivo" não é chamado;
  - o original continua inteiro na Galeria.
- Falta ainda o teste no tablet.

## Cuidados com o vídeo (👤)

Até a cópia aparecer em Downloads:
- não desinstale o app;
- não limpe os dados nem o cache do app;
- não instale um APK que peça para desinstalar o anterior.

O vídeo está só na Galeria do app, no tablet. Depois do deploy, não é preciso atualizar o app:
1. Antes de fechar ou reabrir o app, confira que o vídeo já aparece em Estúdio → Gravação → Galeria. O que está na
   Galeria fica guardado; uma gravação que ainda não apareceu lá pode estar só na memória.
2. Feche e abra o app, para ele carregar o site novo.
3. Estúdio → Gravação → Galeria → abrir o vídeo → Baixar.
4. Espere o "Salvo em Downloads" do app.
