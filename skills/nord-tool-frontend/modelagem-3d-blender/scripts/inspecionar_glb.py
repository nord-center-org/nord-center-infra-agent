"""Inspeciona cabeçalho/metadados GLB 2.0 e budgets sem carregar recursos."""
import argparse
import json
import os
from pathlib import Path
import struct
import sys

# Um guardrail de memória local, não um limite da especificação GLB.
MAX_JSON_BYTES = 16 * 1024 * 1024


def lista(obj, campo):
    valor = obj.get(campo, [])
    if not isinstance(valor, list):
        raise ValueError(f"{campo} deve ser uma lista")
    return valor


def inteiro(valor, campo, minimo=0):
    if type(valor) is not int or valor < minimo:
        raise ValueError(f"{campo} inválido")
    return valor


def registro(valor, campo):
    if not isinstance(valor, dict):
        raise ValueError(f"{campo} deve ser um objeto")
    return valor


def constante_invalida(valor):
    raise ValueError(f"constante JSON inválida: {valor}")


def ler_glb(caminho):
    with caminho.open("rb") as arquivo:
        tamanho = os.fstat(arquivo.fileno()).st_size
        cab = arquivo.read(12)
        if len(cab) != 12:
            raise ValueError("cabeçalho GLB truncado")
        magic, versao, declarado = struct.unpack("<4sII", cab)
        if magic != b"glTF" or versao != 2 or declarado != tamanho:
            raise ValueError("magic, versão ou tamanho do cabeçalho GLB inválido")
        documento = None
        tem_bin = False
        while arquivo.tell() < tamanho:
            secao = arquivo.read(8)
            if len(secao) != 8:
                raise ValueError("cabeçalho de chunk truncado")
            comprimento, tipo = struct.unpack("<I4s", secao)
            if comprimento % 4 or comprimento > tamanho - arquivo.tell():
                raise ValueError("comprimento/alinhamento de chunk inválido")
            if documento is None:
                if tipo != b"JSON" or comprimento > MAX_JSON_BYTES:
                    raise ValueError("primeiro chunk precisa ser JSON de até 16 MiB")
                documento = registro(
                    json.loads(arquivo.read(comprimento), parse_constant=constante_invalida),
                    "glTF",
                )
            else:
                if tipo == b"JSON" or (tipo == b"BIN\x00" and tem_bin):
                    raise ValueError("chunk JSON/BIN duplicado")
                tem_bin = tem_bin or tipo == b"BIN\x00"
                arquivo.seek(comprimento, os.SEEK_CUR)
        if documento is None:
            raise ValueError("GLB sem documento JSON")
    return tamanho, documento


def inspecionar(caminho):
    tamanho, doc = ler_glb(Path(caminho))
    ativo = registro(doc.get("asset"), "asset")
    if ativo.get("version") != "2.0":
        raise ValueError("asset.version diferente de 2.0")
    acessores = lista(doc, "accessors")
    malhas = lista(doc, "meshes")

    def contar_acessor(indice):
        idx = inteiro(indice, "índice de accessor")
        if idx >= len(acessores):
            raise ValueError("referência de accessor inexistente")
        return inteiro(registro(acessores[idx], "accessor").get("count"), "count", 1)

    triangulos = primitivas = outras_primitivas = 0
    for malha in malhas:
        for entrada in lista(registro(malha, "malha"), "primitives"):
            primitiva = registro(entrada, "primitiva")
            modo = inteiro(primitiva.get("mode", 4), "mode")
            if modo > 6:
                raise ValueError("mode desconhecido")
            primitivas += 1
            if modo not in (4, 5, 6):
                outras_primitivas += 1
                continue
            atributos = registro(primitiva.get("attributes", {}), "attributes")
            contagem = contar_acessor(primitiva.get("indices", atributos.get("POSITION")))
            if modo == 4:
                if contagem % 3:
                    raise ValueError("modo TRIANGLES requer contagem múltipla de 3")
                triangulos += contagem // 3
            else:
                if contagem < 3:
                    raise ValueError("TRIANGLE_STRIP/FAN requerem pelo menos 3 elementos")
                triangulos += contagem - 2
    uris_externas = 0
    for campo in ("buffers", "images"):
        for entrada in lista(doc, campo):
            uri = registro(entrada, campo).get("uri")
            if uri is not None:
                if not isinstance(uri, str) or not uri:
                    raise ValueError("uri inválida")
                if not uri.lower().startswith("data:"):
                    uris_externas += 1
    return {
        "bytes": tamanho,
        "malhas": len(malhas),
        "primitivas": primitivas,
        "triangulos_unicos_declarados": triangulos,
        "primitivas_nao_triangularizadas": outras_primitivas,
        "materiais": len(lista(doc, "materials")),
        "texturas": len(lista(doc, "textures")),
        "referencias_externas_contadas": uris_externas,
        "extensoes_usadas": lista(doc, "extensionsUsed"),
        "extensoes_exigidas": lista(doc, "extensionsRequired"),
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("arquivo", type=Path)
    parser.add_argument("--max-bytes", type=int)
    parser.add_argument("--max-triangulos", type=int)
    parser.add_argument("--sem-uris-externas", action="store_true")
    args = parser.parse_args(argv)
    if any(n is not None and n < 0 for n in (args.max_bytes, args.max_triangulos)):
        parser.error("limites não podem ser negativos")
    try:
        dados = inspecionar(args.arquivo)
    except (OSError, ValueError, RecursionError) as erro:
        print(f"Não foi possível inspecionar GLB: {erro}", file=sys.stderr)
        return 2
    falhas = []
    if args.max_bytes is not None and dados["bytes"] > args.max_bytes:
        falhas.append("tamanho excede --max-bytes")
    if args.max_triangulos is not None and dados["triangulos_unicos_declarados"] > args.max_triangulos:
        falhas.append("contagem excede --max-triangulos")
    if args.sem_uris_externas and dados["referencias_externas_contadas"]:
        falhas.append("há referências externas em buffers ou imagens")
    dados["falhas_de_orcamento"] = falhas
    print(json.dumps(dados, ensure_ascii=True, indent=2))
    return int(bool(falhas))


if __name__ == "__main__":
    sys.exit(main())
