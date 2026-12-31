# Inventário dos programas do PC do Nicolas (SPEC-40 E015)

Levantado em 31/12/2026 numa sessão de Remote Control no PC Lugia, só leitura, na pasta de referências que o Nicolas indicou em 30/12 (`13 - Programas`, dentro dos Documentos do OneDrive). Nada foi baixado, aberto como programa ou copiado.

## Como ler esta tabela

- **Versão:** quase todos os arquivos estão só na nuvem do OneDrive, então a versão vem do nome da pasta ou do instalador. Só o AnyDesk e o Discord tiveram a versão lida no próprio arquivo.
- **Licença:** vem do que se sabe de cada programa, não de um arquivo de licença lido no PC. Antes de integrar qualquer item, a E009 confere a licença na fonte oficial do projeto.
- **Classificação** (pedido da etapa e `policies/clean-room.md`):
  - **integração:** licença aberta e compatível. O NordTool usa o programa como motor pelo contrato da E011. Motor GPL, LGPL, MPL ou AGPL roda só como programa separado, nunca com o código copiado para dentro (princípio 6 do spec).
  - **clean-room:** o NordTool faz a função por conta própria, sem olhar o código nem copiar a tela do programa, pelo procedimento da E010.
  - **atalho:** programa proprietário que continua instalado. O NordTool só abre a cópia oficial, sem integrar nem imitar.
- A coluna **Etapa** diz onde o item entra no plano.

## Licença permissiva

| Programa | Versão | Licença | Classificação | Etapa |
|---|---|---|---|---|
| CrystalDiskInfo | 8.12.3 | MIT | integração | E053 |
| CrystalDiskMark | 8.0.3 | MIT | integração | E054 |
| DBeaver Community | 24.0.4 | Apache 2.0 | integração (referência para o cliente SQL próprio) | E094 |
| Insomnia | 12.3.0 | Apache 2.0 | atalho (ferramenta de desenvolvimento) | E099 |
| scrcpy | 2.0 | Apache 2.0 | integração | E084 |
| sndcpy | 1.1 | MIT | integração | E084 |
| Node.js | 24.13.0 | MIT | integração (ambiente de desenvolvimento) | E098 |
| PostgreSQL | 17.10-2 | PostgreSQL License | integração | E096 |
| Python | 3.11.9 | PSF | integração (ambiente de desenvolvimento) | E098 |
| RDP Wrapper | 1.6.2 | Apache 2.0 | **fora**: muda o comportamento licenciado do Windows, não integrar nem recomendar | — |

## Licença aberta com restrição (GPL, LGPL, MPL, SSPL)

| Programa | Versão | Licença | Classificação | Etapa |
|---|---|---|---|---|
| 7-Zip | — | LGPL (parte com restrição unRAR) | integração como motor separado | E020, E021 |
| FileZilla | 3.67.1 | GPL | clean-room (cliente FTP e SFTP próprio) | E025 |
| Firefox | — | MPL 2.0 | atalho | — |
| Git | 2.52.0 | GPL 2 | integração como motor separado | E097 |
| Lively Wallpaper | — | GPL 3 | clean-room | E046 |
| MicroSIP | — | GPL | integração como motor separado | E093 |
| MongoDB | 8.2.3 | SSPL | atalho (servidor local instalado à parte) | E096 |
| MySQL | 8.0.33 | GPL 2 | atalho (servidor local instalado à parte) | E096 |
| OBS Studio e VirtualCam | 27.2.4 e 2.0.5 | GPL 2 | integração com o OBS instalado | E075, E076 |
| OpenVPN | 2.6.0 | GPL 2 | integração como motor separado | E090 |
| Rufus | 4.15 | GPL 3 | integração como motor separado | E103, E104 |
| TranslucentTB | — | GPL 3 | clean-room | E044 |
| Veyon | 4.8.2.0 | GPL 2 | atalho (etapa própria depois da confirmação) | E112 |
| VirtualBox | 7.0.6 | GPL 2 | integração com o instalado | E100 |
| VLC | — | GPL 2 e LGPL | integração como motor separado | E072, E073 |
| WampServer | 3.3.0 | GPL | atalho | E096 |
| XAMPP | 8.2.12 | GPL e outras | atalho | E096 |
| Imagens ISO de Linux | — | várias, de cada distribuição | catálogo local, sem integrar | E102 |

## Proprietários

| Programa | Versão | Classificação | Etapa |
|---|---|---|---|
| Adobe Acrobat | 2019 | atalho | E067 |
| Adobe Photoshop | CS6 | atalho | E071 |
| AutoCAD | 2025.1 | atalho e sincronizar revisões | E083 |
| Autodesk Revit | 2023 | atalho | E083 |
| DWG TrueView | 2026 | atalho | E078 |
| ZWCAD | 2020 Beta | atalho e sincronizar revisões | E083 |
| SketchUp | 2021 | atalho e sincronizar revisões | E083 |
| Microsoft Office | 2021 | atalho | E069 |
| AnyDesk | 9.8.4 | atalho; acesso remoto próprio em clean-room | E087, E088 |
| TeamViewer | — | atalho; acesso remoto próprio em clean-room | E087, E088 |
| Radmin VPN | — | atalho | E090 |
| Discord | 1.0.9269 | atalho | E108 |
| Ftool | 4.00 | clean-room (etapa própria) | E112 |
| Housoft | — | atalho (etapa própria depois da confirmação) | E112 |
| ASTER Pro | — | atalho (etapa própria depois da confirmação) | E112 |
| NitroSense | 3.1 | atalho | E057 |
| Redragon K624P, M711 e M913 | — | atalho; painel próprio em clean-room | E065, E066 |
| Intelbras SIM Next | 1.18.26 | atalho | — |
| IntelliJ IDEA e PyCharm | — | atalho | E099 |
| Visual Studio Code | 1.128.0 | atalho (abrir o projeto) | E099 |
| WinRAR | 7.00 | clean-room (7z e ZIP pelo 7-Zip) | E020 |
| VueScan | 9.7.87 | atalho | — |
| TinyTask | — | clean-room | E061, E062 |
| GS Auto Clicker | — | clean-room | E061 |
| Macro Recorder | 3.0.47 | clean-room | E062 |

A lista completa dos proprietários tem cerca de 55 itens. Os que não aparecem acima ficam como atalho até alguém os tirar dessa classe.

## A confirmar com o Nicolas

| Item | O que falta |
|---|---|
| DeskPins 1.30 | confirmar a licença; a função vira clean-room na E042 |
| SharpKeys | confirmar a licença; a função vira clean-room na E064 |
| WinSplit | confirmar a licença; a função vira clean-room na E043 |
| YUMI | confirmar a licença; serve de referência para a E104 |
| Lugia Nexus (v7) | é projeto do Nicolas: decidir na E112 o que entra no NordTool |
| Programas internos e robôs de automação na pasta | dizer o que cada um faz antes de classificar |
| Aplicativos Android (APKs) na pasta | dizer quais entram na E085 |
| Drivers (FL2000, ADB, TL-WN821N, Synaptics) | ficam fora do NordTool; a E105 só faz backup dos drivers instalados |
| Opera GX, Strap e uma pasta de robô de extração | as pastas estão vazias; a E112 do Strap não tem arquivo de referência |

## Respostas do Nicolas (31/12)

Respostas ao questionário de pendências; os itens da tabela acima ficam como estavam, e estas valem por cima deles.

| Item | Resposta |
|---|---|
| DeskPins, SharpKeys, WinSplit e YUMI | recriar todas as funções de cada um em função própria do NordTool, no nicho Desktop/Apk (D6), pelo clean-room da E010; nenhum é integrado nem redistribuído, por isso a licença deles não trava as etapas |
| Lugia Nexus (v7) | é o Nexus Bridge: executável separado que vai junto com o NordTool, liga o servidor do localhost e dá acesso remoto por VPN (D7, E112) |
| Programas internos e robôs de automação | são os arquivos que a automação de auto click e macro gera para repetir o que foi gravado: entram como formato da E062 e da E114, não como programa à parte (P10) |
| Aplicativos Android (APKs) | ficam para depois, com a mesma regra do Windows: as funções entram no Apk, no nicho Desktop/Apk (D9, E085) |
| Strap e Ftool | análise estrutural refeita no nicho de obras, clean-room (D8, E112) |

## Cuidados

- Itens que não são cópia oficial do fabricante ficam como **atalho para a cópia oficial**, sem integrar, imitar ou redistribuir. A lista desses itens fica só com o Nicolas, fora deste repositório.
- Chaves, senhas e dados de ativação guardados na pasta não entram no repositório, nem os nomes desses arquivos.
- O plano chama de "Ftoo" o programa cuja pasta se chama **Ftool**; os dois nomes são o mesmo item da E112.
