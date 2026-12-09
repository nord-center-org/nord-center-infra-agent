# Pesquisa, vigência e ferramentas opcionais

Fontes consultadas em **08/12/2026**. Reconfirme a vigência na data do caso e no local da obra. Portal de catálogo indica identificação/edição e não substitui a íntegra da norma; tabela abaixo não afirma que todos os documentos se aplicam a todo projeto.

| Fonte primária | Uso |
|---|---|
| [Lei 6.496/1977](https://www.planalto.gov.br/ccivil_03/leis/l6496.htm) • [Confea 1.137/2023](https://normativos.confea.org.br/Ementas/Visualizar?id=76099) • [Confea 1.160/2025](https://normativos.confea.org.br/Ementas/Visualizar?id=83001) | Base da ART e regras de procedimento com alteração oficial identificada. Consulte texto e atos posteriores e o CREA competente antes de orientar procedimento, etapa, atribuição ou prazo. Consulte o CAU quando a responsabilidade for de profissional desse sistema. |
| [Catálogo ABNT](https://www.abntcatalogo.com.br/) | Confirme edições, revisões e emendas; termos de busca exemplificativos: 6492 documentação arquitetônica, série 16636 serviços de projeto, 6118 estruturas de concreto, 9050 acessibilidade, 15575 desempenho habitacional. Leia o documento em fonte licenciada antes de afirmar requisito de cláusula. |
| [Lei 14.133/2021](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm) • [Estratégia BIM BR, decreto 11.888/2024](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d11888.htm) | Contexto de contratações públicas/gestão BIM; confirme edital, contrato, esfera, norma local, exceções e legislação aplicável ao caso. Estratégia nacional não transforma automaticamente todo projeto privado em obrigação de usar BIM. |
| [buildingSMART Standards](https://standards.buildingsmart.org/) • [IDS](https://www.buildingsmart.org/standards/bsi-standards/information-delivery-specification-ids/) • [ISO 19650-1](https://www.iso.org/standard/19650-1) | Identificar schema/protocolo de intercâmbio e gestão da informação. |
| [Autodesk: PDF underlay](https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-LT-MAC/files/GUID-7810C9B6-4AD6-4D0B-B2DC-7A41C68245DD.htm) • [PDFIMPORT](https://help.autodesk.com/cloudhelp/2022/ENU/AutoCAD-Core/files/GUID-ADEE1DE4-3CEF-432D-95F2-014F326E8B2A.htm) | Distinguir referência vinculada de geometria importada, e por que calibrar PDF importado sem supor que INSUNITS corrigiu a escala. |

## Curadoria por estrelas, com pertinência

Estrelas são do repositório (API pública do GitHub, 08/12/2026, arredondadas), não certificações. Priorize um projeto adotado para a função específica; o maior não substitui uma ferramenta especializada.

| Projeto | Estrelas | Licença indicada no GitHub | Uso preferido |
|---|---:|---|---|
| [FreeCAD](https://github.com/FreeCAD/FreeCAD) | 36,3 mil | LGPL-2.1 | Modelagem paramétrica local e verificação do fluxo de edição/exportação; não presuma fidelidade de DWG. |
| [QGIS](https://github.com/qgis/QGIS) | 15 mil | GPL-2.0 | Dados georreferenciados, mapas e conferência na implantação; confirme CRS e datum de origem. |
| [IfcOpenShell / Bonsai](https://github.com/IfcOpenShell/IfcOpenShell) | 3 mil | LGPL-3.0 | IFC local, auditoria de geometria/dados e IDS com IfcTester; preferir para esses fins mesmo abaixo dos demais em estrelas. |
| [ezdxf](https://github.com/mozman/ezdxf) | 1,6 mil | MIT | Auditar entidades, layers e unidades de DXF; não é leitor nativo de DWG. |
| [buildingSMART IDS](https://github.com/buildingSMART/IDS) | 336 | Verificar artefato; API não classificou | Especificação/artefatos oficiais, não alternativa escolhida pela popularidade. |

Para usar, confira licença da parte e release antes de baixar. Use documentação ou release oficial e mantenha origem, versão e licença no registro do projeto. Não instale extensões no ambiente de produção nem execute comandos copiados de terceiros sem inspeção e autorização. Não copie blocos CAD ou arquivos de demonstração sem verificar direitos. A entrega pode ser revisada sem instalação: use cotas documentadas, software já homologado, matriz de evidência e aprovação técnica.

Se uma validação local automatizada for necessária: use primeiro arquivo sintético do mesmo formato e unidades, confirme resultado esperado, depois execute sobre cópia autorizada. Passar no verificador de schema/IDS não prova que o modelo esteja coordenado ou o projeto esteja seguro.
