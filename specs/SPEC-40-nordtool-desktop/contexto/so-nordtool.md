# Modo "só NordTool": o que já foi substituído e o que continua externo (SPEC-40 E113, parte 1)

Revisão feita em 01/01/2027 cruzando o [inventário da E015](inventario-programas.md) com a situação de cada etapa no registro (`specs.mjs status SPEC-40`, develop da mesma data). Quando uma etapa muda de situação, esta revisão é feita de novo; o inventário continua sendo a fonte dos programas e das licenças.

Como ler: **já tem no NordTool** quer dizer que todas as etapas ligadas ao programa estão concluídas; **em andamento** quer dizer que pelo menos uma já entregou parte e alguma ainda falta (em geral a rodada no PC do Nicolas ou uma parte que depende de motor); **ainda externo** quer dizer que a etapa está planejada ou que o programa fica como atalho para a cópia oficial.

## Já tem no NordTool (3)

| Programa | Classificação na E015 | Situação e por quê |
|---|---|---|
| CrystalDiskInfo | integração | Já tem no NordTool: E053 concluída. |
| Imagens ISO de Linux | catálogo local, sem integrar | Já tem no NordTool: E102 concluída. |
| DeskPins | clean-room (resposta do Nicolas em 31/12, D6) | Já tem no NordTool: E042 concluída. |

## Em andamento (4)

| Programa | Classificação na E015 | Situação e por quê |
|---|---|---|
| 7-Zip | integração como motor separado | Em andamento no NordTool: E020 e E021 constam no registro, mas a função está desligada pela contenção de segurança da E019 ([e019-contencao-seguranca.md](e019-contencao-seguranca.md)) até as correções serem revisadas e religadas. Não aposentar antes disso. |
| VLC | integração como motor separado | Em andamento no NordTool: E072 em andamento, E073 planejada. |
| Redragon K624P, M711 e M913 | atalho; painel próprio em clean-room | Em andamento no NordTool: E065 planejada, E066 em andamento. |
| WinRAR | clean-room (7z e ZIP pelo 7-Zip) | Em andamento no NordTool: E020 consta no registro, mas a função está desligada pela contenção de segurança da E019 ([e019-contencao-seguranca.md](e019-contencao-seguranca.md)) até as correções serem revisadas e religadas. Não aposentar antes disso. |

## Continua externo (49)

| Programa | Classificação na E015 | Situação e por quê |
|---|---|---|
| CrystalDiskMark | integração | Ainda externo: a etapa que substitui está planejada (E054 planejada). |
| DBeaver Community | integração (referência para o cliente SQL próprio) | Ainda externo: a etapa que substitui está planejada (E094 planejada). |
| Insomnia | atalho (ferramenta de desenvolvimento) | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E099 em andamento. |
| scrcpy | integração | Ainda externo: a etapa que substitui está planejada (E084 planejada). |
| sndcpy | integração | Ainda externo: a etapa que substitui está planejada (E084 planejada). |
| Node.js | integração (ambiente de desenvolvimento) | Ainda externo: a etapa que substitui está planejada (E098 planejada). |
| PostgreSQL | integração | Ainda externo: a etapa que substitui está planejada (E096 planejada). |
| Python | integração (ambiente de desenvolvimento) | Ainda externo: a etapa que substitui está planejada (E098 planejada). |
| FileZilla | clean-room (cliente FTP e SFTP próprio) | Ainda externo: a etapa que substitui está planejada (E025 planejada). |
| Firefox | atalho | Continua externo: nenhuma etapa do plano faz o que ele faz. |
| Git | integração como motor separado | Ainda externo: a etapa que substitui está planejada (E097 planejada). |
| Lively Wallpaper | clean-room | Ainda externo: a etapa que substitui está planejada (E046 planejada). |
| MicroSIP | integração como motor separado | Ainda externo: a etapa que substitui está planejada (E093 planejada). |
| MongoDB | atalho (servidor local instalado à parte) | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E096 planejada. |
| MySQL | atalho (servidor local instalado à parte) | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E096 planejada. |
| OBS Studio e VirtualCam | integração com o OBS instalado | Ainda externo: a etapa que substitui está planejada (E075 planejada, E076 planejada). |
| OpenVPN | integração como motor separado | Ainda externo: a etapa que substitui está planejada (E090 planejada). |
| Rufus | integração como motor separado | Ainda externo: a etapa que substitui está planejada (E103 planejada, E104 planejada). |
| TranslucentTB | clean-room | Ainda externo: a etapa que substitui está planejada (E044 planejada). |
| Veyon | atalho (etapa própria depois da confirmação) | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E112 planejada. |
| VirtualBox | integração com o instalado | Ainda externo: a etapa que substitui está planejada (E100 planejada). |
| WampServer | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E096 planejada. |
| XAMPP | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E096 planejada. |
| Adobe Acrobat | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E067 em andamento. |
| Adobe Photoshop | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E071 concluída. |
| AutoCAD | atalho e sincronizar revisões | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E083 planejada. |
| Autodesk Revit | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E083 planejada. |
| DWG TrueView | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E078 planejada. |
| ZWCAD | atalho e sincronizar revisões | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E083 planejada. |
| SketchUp | atalho e sincronizar revisões | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E083 planejada. |
| Microsoft Office | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E069 concluída. |
| AnyDesk | atalho; acesso remoto próprio em clean-room | Ainda externo: a etapa que substitui está planejada (E087 planejada, E088 planejada). |
| TeamViewer | atalho; acesso remoto próprio em clean-room | Ainda externo: a etapa que substitui está planejada (E087 planejada, E088 planejada). |
| Radmin VPN | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E090 planejada. |
| Discord | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E108 planejada. |
| Ftool | clean-room (etapa própria) | Ainda externo: a etapa que substitui está planejada (E112 planejada). |
| Housoft | atalho (etapa própria depois da confirmação) | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E112 planejada. |
| ASTER Pro | atalho (etapa própria depois da confirmação) | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E112 planejada. |
| NitroSense | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E057 planejada. |
| Intelbras SIM Next | atalho | Continua externo: nenhuma etapa do plano faz o que ele faz. |
| IntelliJ IDEA e PyCharm | atalho | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E099 em andamento. |
| Visual Studio Code | atalho (abrir o projeto) | Continua externo como atalho: o NordTool só abre o programa instalado, sem refazer a função. Etapa ligada: E099 em andamento. |
| VueScan | atalho | Continua externo: nenhuma etapa do plano faz o que ele faz. |
| TinyTask | clean-room | Ainda externo: a etapa que substitui está planejada (E061 planejada, E062 planejada). |
| GS Auto Clicker | clean-room | Ainda externo: a etapa que substitui está planejada (E061 planejada). |
| Macro Recorder | clean-room | Ainda externo: a etapa que substitui está planejada (E062 planejada). |
| WinSplit | clean-room (resposta do Nicolas em 31/12, D6) | Ainda externo: a etapa que substitui está planejada (E043 planejada). |
| SharpKeys | clean-room (resposta do Nicolas em 31/12, D6) | Ainda externo: a etapa que substitui está planejada (E064 planejada). |
| YUMI | clean-room (resposta do Nicolas em 31/12, D6) | Ainda externo: a etapa que substitui está planejada (E104 planejada). |

## Fora do NordTool (1)

| Programa | Classificação na E015 | Situação e por quê |
|---|---|---|
| RDP Wrapper | **fora**: muda o comportamento licenciado do Windows, não integrar nem recomendar | Não entra no NordTool: muda o comportamento licenciado do Windows. |

## Para o Nicolas decidir

Nenhum programa é desinstalado nem desligado pelo NordTool. A decisão de aposentar é do Nicolas, programa por programa, e fica registrada aqui quando ele responder.

Estes já têm a função no NordTool e podem ser aposentados, se o Nicolas quiser:

- CrystalDiskInfo: aposentar ou manter? **Resposta:** pendente
- DeskPins: aposentar ou manter? **Resposta:** pendente

Os que estão em andamento só entram nesta lista quando a etapa fechar, porque a parte que falta costuma ser justamente a conferência no PC.

As imagens ISO não entram na lista: são os arquivos que o catálogo da E102 organiza, não um programa.

Os programas proprietários que ficam como atalho não são candidatos: o NordTool abre a cópia oficial, e aposentar um deles é tirar o atalho, não trocar por função própria.

## Respostas do Nicolas (01/01)

Respostas às perguntas acima; as linhas de cima ficam como estavam, e estas valem por cima delas.

| Programa | Resposta |
|---|---|
| CrystalDiskInfo | aposentar no plano: o NordTool substitui (Saúde dos discos, E053). Nada foi desinstalado; tirar do PC fica com o Nicolas, quando ele quiser. |
| DeskPins | aposentar no plano: o NordTool substitui (Fixar no topo, E042). Nada foi desinstalado; tirar do PC fica com o Nicolas, quando ele quiser. |
