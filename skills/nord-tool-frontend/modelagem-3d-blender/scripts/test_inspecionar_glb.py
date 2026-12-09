import contextlib
import io
import json
from pathlib import Path
import struct
import tempfile
import unittest

from inspecionar_glb import inspecionar, main


def chunk(tipo, dados):
    return struct.pack("<I4s", len(dados), tipo) + dados


def glb(doc, *extras):
    dados = json.dumps(doc).encode("utf-8")
    corpo = chunk(b"JSON", dados + b" " * (-len(dados) % 4)) + b"".join(extras)
    return struct.pack("<4sII", b"glTF", 2, 12 + len(corpo)) + corpo


class InspectGlbTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.arquivo = Path(tmp.name) / "asset.glb"
        self.doc = {
            "asset": {"version": "2.0"},
            "accessors": [{"count": 6}, {"count": 4}],
            "meshes": [{"primitives": [
                {"indices": 0, "attributes": {"POSITION": 1}},
                {"mode": 5, "attributes": {"POSITION": 1}},
                {"mode": 6, "attributes": {"POSITION": 1}},
                {"mode": 1, "attributes": {"POSITION": 1}},
            ]}],
            "nodes": [{"mesh": 0}, {"mesh": 0}],
        }

    def test_geometria_declarada_sem_multiplicar_instancias(self):
        self.arquivo.write_bytes(glb(self.doc, chunk(b"BIN\x00", b"ABCD")))
        dados = inspecionar(self.arquivo)
        self.assertEqual(dados["triangulos_unicos_declarados"], 6)
        self.assertEqual(dados["primitivas_nao_triangularizadas"], 1)

    def test_limite_inclusivo_e_regressao(self):
        self.arquivo.write_bytes(glb(self.doc))
        with contextlib.redirect_stdout(io.StringIO()) as out:
            self.assertEqual(main([str(self.arquivo), "--max-triangulos", "6"]), 0)
        self.assertEqual(json.loads(out.getvalue())["falhas_de_orcamento"], [])
        with contextlib.redirect_stdout(io.StringIO()) as out:
            self.assertEqual(main([str(self.arquivo), "--max-triangulos", "5"]), 1)
        self.assertEqual(len(json.loads(out.getvalue())["falhas_de_orcamento"]), 1)

    def test_uris_contadas_sem_abrir(self):
        self.doc["images"] = [{"uri": "../nao-ler.png"}, {"uri": "data:image/png;base64,AA=="}]
        self.arquivo.write_bytes(glb(self.doc))
        self.assertEqual(inspecionar(self.arquivo)["referencias_externas_contadas"], 1)
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(main([str(self.arquivo), "--sem-uris-externas"]), 1)

    def test_truncado_e_duplicado(self):
        dados = glb(self.doc)
        for invalido in (dados[:-1], glb(self.doc, chunk(b"JSON", b"{}  "))):
            self.arquivo.write_bytes(invalido)
            with contextlib.redirect_stderr(io.StringIO()):
                self.assertEqual(main([str(self.arquivo)]), 2)

    def test_indice_inexistente_e_parcial(self):
        self.doc["meshes"][0]["primitives"][0]["indices"] = -1
        self.arquivo.write_bytes(glb(self.doc))
        with self.assertRaisesRegex(ValueError, "índice"):
            inspecionar(self.arquivo)


if __name__ == "__main__":
    unittest.main()
