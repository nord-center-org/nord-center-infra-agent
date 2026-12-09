"""Synthetic, local-only QA: python -B -m unittest discover -s scripts -p test_pipeline.py."""
import io
import json
from pathlib import Path
import struct
import tempfile
import unittest

from PIL import Image, ImageDraw
from auditar_glb import BONES, audit
from preparar import preparar


def fixture(path, *, omit_bone=False):
    tex = io.BytesIO()
    Image.new("RGB", (8, 8), "orange").save(tex, format="PNG")
    png = tex.getvalue()
    names = sorted(BONES)
    if omit_bone:
        names.pop()
    doc = {
        "asset": {"version": "2.0"},
        "nodes": [{"mesh": 0, "skin": 0}] + [{"name": b} for b in names],
        "skins": [{"joints": list(range(1, len(names) + 1))}],
        "materials": [{"pbrMetallicRoughness": {"baseColorTexture": {"index": 0}}}],
        "textures": [{"source": 0}],
        "images": [{"bufferView": 0, "mimeType": "image/png"}],
        "bufferViews": [{"buffer": 0, "byteLength": len(png)}],
    }
    j = json.dumps(doc).encode()
    j += b" " * (-len(j) % 4)
    png += b"\x00" * (-len(png) % 4)
    chunks = struct.pack("<I4s", len(j), b"JSON") + j + struct.pack("<I4s", len(png), b"BIN\x00") + png
    path.write_bytes(struct.pack("<4sII", b"glTF", 2, 12 + len(chunks)) + chunks)


class TestPipeline(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.root = Path(work.name)

    def test_rgba_wide_input_preserves_aspect_and_fits(self):
        src, out = self.root / "src.png", self.root / "out.png"
        im = Image.new("RGBA", (300, 120))
        ImageDraw.Draw(im).rectangle((10, 20, 289, 99), fill="orange")
        im.save(src)
        preparar(src, out)
        with Image.open(out) as result:
            self.assertEqual(result.size, (1024, 1024))
            l, t, r, b = result.getchannel("A").getbbox()
            self.assertEqual((r-l, b-t), (900, 257))
        with self.assertRaises(FileExistsError):
            preparar(src, out)

    def test_reject_opaque_and_empty_images(self):
        src, out = self.root / "src.png", self.root / "out.png"
        for col in ("orange", (0, 0, 0, 0)):
            Image.new("RGBA", (50, 50), col).save(src)
            with self.assertRaises(ValueError):
                preparar(src, out)
            self.assertFalse(out.exists())

    def test_checks_skin_joint_contract(self):
        valid = self.root / "valid.glb"
        fixture(valid)
        self.assertTrue(audit(valid))
        invalid = self.root / "missing.glb"
        fixture(invalid, omit_bone=True)
        self.assertFalse(audit(invalid))
        bad = self.root / "bad.glb"
        bad.write_bytes(b"not a GLB")
        with self.assertRaises(ValueError):
            audit(bad)
