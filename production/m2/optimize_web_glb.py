#!/usr/bin/env python3
"""
Phase 4/5 Web & Mobile GLB Compressor for MOTE M2 — The Explorer.

Produces a fast-loading (~2-4 MB) web/mobile glTF 2.0 binary from the canonical
uncompressed runtime GLB (`assets/mote/exports/M2-master-010-robot-runtime.glb`):
  1. Re-exports geometry with Blender 4.3.2 Draco compression (`KHR_draco_mesh_compression`)
     preserving all 26 bones, 7 morph targets, 6 NLA clips, and 39 semantic `M2_*` materials.
  2. Re-encodes embedded PNG textures to crisp 1024px max WebP (`EXT_texture_webp`)
     using Pillow 13 LANCZOS resampling + 4-byte aligned GLB buffer repacking.
  3. Deploys the compressed GLB to `public/models/mote-m2.glb`.

Usage:
  /home/antigravity/.local/blender-4.3.2-linux-x64/blender -b -t 0 --python-exit-code 1 \
      -P production/m2/optimize_web_glb.py
"""
from __future__ import annotations

import argparse
import io
import json
import shutil
import struct
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def _repack_glb_textures_webp(in_glb: Path, out_glb: Path, max_dim: int = 1024) -> None:
    """Invoke system python3 (with Pillow 13 WebP support) to transcode embedded GLB PNGs to EXT_texture_webp."""
    py_script = f"""
import io, json, struct
from pathlib import Path
from PIL import Image

in_path = Path({json.dumps(str(in_glb))})
out_path = Path({json.dumps(str(out_glb))})
max_dim = {int(max_dim)}

raw = in_path.read_bytes()
magic, version, length = struct.unpack("<III", raw[:12])
assert magic == 0x46546C67 and version == 2, "Not a valid glTF 2.0 binary"

json_len, json_type = struct.unpack("<II", raw[12:20])
assert json_type == 0x4E4F534A
gltf = json.loads(raw[20:20 + json_len].decode("utf-8"))

bin_offset = 20 + json_len
bin_len, bin_type = struct.unpack("<II", raw[bin_offset:bin_offset + 8])
assert bin_type == 0x004E4942
bin_data = raw[bin_offset + 8:bin_offset + 8 + bin_len]

bviews = gltf.get("bufferViews", [])
images = gltf.get("images", [])
textures = gltf.get("textures", [])
img_bv_indices = {{im["bufferView"] for im in images if "bufferView" in im}}

new_bin = bytearray()
bv_map = {{}}

def _append_chunk(chunk: bytes) -> tuple[int, int]:
    while len(new_bin) % 4 != 0:
        new_bin.append(0)
    off = len(new_bin)
    new_bin.extend(chunk)
    return off, len(chunk)

# Copy all non-image bufferViews byte-for-byte first
for idx, bv in enumerate(bviews):
    if idx in img_bv_indices:
        continue
    start = bv.get("byteOffset", 0)
    end = start + bv["byteLength"]
    off, blen = _append_chunk(bin_data[start:end])
    bv["byteOffset"] = off
    bv["byteLength"] = blen

total_before = 0
total_after = 0

for im_idx, im in enumerate(images):
    bv_idx = im.get("bufferView")
    if bv_idx is None:
        continue
    bv = bviews[bv_idx]
    start = bv.get("byteOffset", 0)
    src_bytes = bin_data[start:start + bv["byteLength"]]
    total_before += len(src_bytes)

    pil = Image.open(io.BytesIO(src_bytes))
    if pil.mode not in ("RGB", "RGBA"):
        pil = pil.convert("RGB")
    if max(pil.size) > max_dim:
        pil.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

    nm = (im.get("name") or "").lower()
    quality = 94 if ("orm" in nm or "bump" in nm or "normal" in nm) else 88
    buf = io.BytesIO()
    pil.save(buf, format="WEBP", quality=quality, method=6)
    webp_bytes = buf.getvalue()
    total_after += len(webp_bytes)

    off, blen = _append_chunk(webp_bytes)
    bv["byteOffset"] = off
    bv["byteLength"] = blen
    im["mimeType"] = "image/webp"
    print(f"  tex {{im_idx:2d}} {{im.get('name','?'):30s}} {{pil.size[0]:4d}}x{{pil.size[1]:<4d}} {{len(src_bytes)/1024:6.1f}} KB -> {{len(webp_bytes)/1024:5.1f}} KB (q={{quality}})")

# Wire EXT_texture_webp cleanly on every texture entry per glTF 2.0 spec
for tex in textures:
    if "source" in tex:
        src = tex["source"]
        exts = tex.setdefault("extensions", {{}})
        exts["EXT_texture_webp"] = {{"source": src}}

used = gltf.setdefault("extensionsUsed", [])
if "EXT_texture_webp" not in used:
    used.append("EXT_texture_webp")

while len(new_bin) % 4 != 0:
    new_bin.append(0)
gltf["buffers"][0]["byteLength"] = len(new_bin)

json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
while len(json_bytes) % 4 != 0:
    json_bytes += b" "

total_len = 12 + 8 + len(json_bytes) + 8 + len(new_bin)
out_buf = bytearray()
out_buf.extend(struct.pack("<III", 0x46546C67, 2, total_len))
out_buf.extend(struct.pack("<II", len(json_bytes), 0x4E4F534A))
out_buf.extend(json_bytes)
out_buf.extend(struct.pack("<II", len(new_bin), 0x004E4942))
out_buf.extend(new_bin)
out_path.write_bytes(out_buf)
print(f"WebP texture compression: {{total_before/1024/1024:.2f}} MB -> {{total_after/1024/1024:.2f}} MB")
print(f"Final Web/Mobile GLB: {{out_path}} ({{len(out_buf)/1024/1024:.2f}} MB)")
"""
    subprocess.run(["python3", "-c", py_script], check=True)


def main() -> None:
    import bpy

    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--input",
        default=str(ROOT / "assets" / "mote" / "exports" / "M2-master-010-robot-runtime.glb"),
    )
    parser.add_argument(
        "--output",
        default=str(ROOT / "assets" / "mote" / "exports" / "M2-master-010-robot-web.glb"),
    )
    parser.add_argument(
        "--deploy",
        default=str(ROOT / "public" / "models" / "mote-m2.glb"),
    )
    parser.add_argument("--max-tex", type=int, default=1024)
    args = parser.parse_args(argv)

    in_path = Path(args.input)
    out_path = Path(args.output)
    tmp_draco = out_path.with_suffix(".draco_tmp.glb")

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(in_path))

    # Re-export with Blender Draco mesh compression (preserves 26 bones, 7 morphs, 6 NLA clips!)
    bpy.ops.export_scene.gltf(
        filepath=str(tmp_draco),
        export_format="GLB",
        export_apply=False,
        export_skins=True,
        export_morph=True,
        export_morph_normal=True,
        export_animations=True,
        export_nla_strips=True,
        export_def_bones=False,
        export_image_format="AUTO",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
        export_draco_color_quantization=10,
        export_draco_generic_quantization=12,
    )
    print(f"Draco intermediate GLB: {tmp_draco.stat().st_size / 1024 / 1024:.2f} MB (from {in_path.stat().st_size / 1024 / 1024:.2f} MB)")

    _repack_glb_textures_webp(tmp_draco, out_path, max_dim=args.max_tex)
    tmp_draco.unlink(missing_ok=True)

    if args.deploy:
        deploy_path = Path(args.deploy)
        deploy_path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(out_path, deploy_path)
        print(f"Deployed compressed web GLB: {deploy_path} ({deploy_path.stat().st_size / 1024 / 1024:.2f} MB)")


if __name__ == "__main__":
    main()
