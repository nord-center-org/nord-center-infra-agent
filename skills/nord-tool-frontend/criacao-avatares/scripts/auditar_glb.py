"""Read-only audit of a Central da Equipe GLB. Requires Pillow."""
import argparse
import io
import json
from pathlib import Path
import struct
import sys

from PIL import Image

BONES = {"tronco", "cabeca"} | {
    part + side for part in ("ombro", "antebraco", "coxa", "canela", "pe") for side in "ED"
}


def audit(path):
    data = path.read_bytes()
    if len(data) < 20 or struct.unpack_from("<4sII", data) != (b"glTF", 2, len(data)):
        raise ValueError("invalid GLB 2.0 header")
    chunks = {}
    at = 12
    while at < len(data):
        size, kind = struct.unpack_from("<I4s", data, at)
        at += 8
        if at + size > len(data) or kind in chunks:
            raise ValueError("invalid GLB chunk")
        chunks[kind] = data[at:at + size]
        at += size

    gltf = json.loads(chunks[b"JSON"])
    nodes = gltf["nodes"]
    used_skins = {node["skin"] for node in nodes if "mesh" in node and "skin" in node}
    errors = []
    if not used_skins:
        errors.append("no mesh bound to a skin")
    for i in sorted(used_skins):
        names = [nodes[j].get("name", "") for j in gltf["skins"][i]["joints"]]
        missing = sorted(bone for bone in BONES if bone not in names)
        duplicated = sorted(bone for bone in BONES if names.count(bone) > 1)
        if missing or duplicated:
            errors.append(f"skin {i}: missing={missing}; duplicates={duplicated}")

    base_textures = {
        m["pbrMetallicRoughness"]["baseColorTexture"]["index"]
        for m in gltf.get("materials", [])
        if "baseColorTexture" in m.get("pbrMetallicRoughness", {})
    }
    if not base_textures:
        errors.append("no base-color texture")
    dimensions = []
    for index in sorted(base_textures):
        texture = gltf["textures"][index]
        source = texture.get("extensions", {}).get("EXT_texture_webp", {}).get("source", texture.get("source"))
        if source is None:
            errors.append(f"texture {index}: unsupported format for this audit")
            continue
        image = gltf["images"][source]
        if "bufferView" not in image:
            errors.append(f"texture {index}: not embedded in the GLB buffer")
            continue
        view = gltf["bufferViews"][image["bufferView"]]
        offset = view.get("byteOffset", 0)
        length = view["byteLength"]
        binary = chunks[b"BIN\0"]
        if view["buffer"] != 0 or offset < 0 or offset + length > len(binary):
            errors.append(f"texture {index}: invalid buffer view")
            continue
        payload = binary[offset:offset + length]
        with Image.open(io.BytesIO(payload)) as img:
            dimensions.append(f"{img.width}x{img.height} {img.format}")
            img.verify()

    print(f"{path.name}: {len(data):,} bytes; textures: {', '.join(dimensions) or 'none'}; "
          f"bound skins: {len(used_skins)}; embedded clips: {len(gltf.get('animations', []))}")
    if len(data) > 3_000_000:
        print("  WARN: exceeds 3 MB target")
    for error in errors:
        print(f"  FAIL: {error}", file=sys.stderr)
    return not errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="+", type=Path)
    ok = True
    for path in parser.parse_args().files:
        try:
            ok = audit(path) and ok
        except (ValueError, KeyError, IndexError, OSError, TypeError, struct.error) as exc:
            print(f"{path.name}: FAIL: {exc}", file=sys.stderr)
            ok = False
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
