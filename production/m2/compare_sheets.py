"""Assemble direct side-by-side comparison sheets against the locked 1448 px M2 concept sheet."""
from __future__ import annotations

import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
REF_PNG = ROOT / "references" / "original" / "M2-Rebirth-1448.png"
SCALE = 1448.0 / 1280.0

REF_BOXES_1280 = {
    "hero": (4, 44, 551, 682),
    "front": (584, 42, 716, 197),
    "threequarter": (728, 42, 861, 197),
    "side": (874, 42, 992, 197),
    "back": (1014, 42, 1132, 197),
    "threequarterback": (1140, 42, 1257, 197),
    "faceclose": (175, 82, 465, 372),
}


def _crop_ref(sheet: Image.Image, key: str, target_size: tuple[int, int]) -> Image.Image:
    x0, y0, x1, y1 = REF_BOXES_1280[key]
    box = (int(round(x0 * SCALE)), int(round(y0 * SCALE)), int(round(x1 * SCALE)), int(round(y1 * SCALE)))
    crop = sheet.crop(box).convert("RGB")
    # Preserve aspect ratio inside target_size with dark border pad
    tw, th = target_size
    cw, ch = crop.size
    ratio = min(tw / cw, th / ch)
    nw, nh = int(round(cw * ratio)), int(round(ch * ratio))
    resized = crop.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", target_size, "#1d1a22")
    canvas.paste(resized, ((tw - nw) // 2, (th - nh) // 2))
    return canvas


def build_comparisons(revision: str) -> list[Path]:
    sheet = Image.open(REF_PNG).convert("RGB")
    renders = ROOT / "assets" / "mote" / "renders"
    out_dir = ROOT / "assets" / "mote" / "comparisons"
    out_dir.mkdir(parents=True, exist_ok=True)
    font = ImageFont.load_default(size=18)
    outputs: list[Path] = []

    # 1. Five-Angle Turnaround Contact Sheet (Reference top row, Cycles bottom row)
    angles = [
        ("front", "FRONT"),
        ("threequarter", "3/4 FRONT"),
        ("side", "SIDE"),
        ("back", "BACK"),
        ("threequarterback", "3/4 BACK"),
    ]
    avail = [(k, lbl, renders / f"{revision}-{k}.png") for k, lbl in angles if (renders / f"{revision}-{k}.png").is_file()]
    if avail:
        sample_img = Image.open(avail[0][2]).convert("RGB")
        cw, ch = sample_img.size
        pad = 12
        header_h = 34
        board_w = len(avail) * cw + (len(avail) + 1) * pad
        board_h = 2 * ch + 3 * pad + header_h * 2
        board = Image.new("RGB", (board_w, board_h), "#17141c")
        draw = ImageDraw.Draw(board)
        for idx, (k, lbl, rpath) in enumerate(avail):
            x = pad + idx * (cw + pad)
            ref_tile = _crop_ref(sheet, k, (cw, ch))
            ren_tile = Image.open(rpath).convert("RGB").resize((cw, ch), Image.Resampling.LANCZOS)
            board.paste(ref_tile, (x, pad))
            draw.text((x + 6, pad + ch + 6), f"REF  {lbl}", font=font, fill="#e8e1d8")
            y2 = pad * 2 + ch + header_h
            board.paste(ren_tile, (x, y2))
            draw.text((x + 6, y2 + ch + 6), f"REV {revision}  {lbl}", font=font, fill="#f6c77a")
        p_turn = out_dir / f"{revision}-turnaround-comparison.png"
        board.save(p_turn, optimize=True)
        outputs.append(p_turn)

    # 2. Facial Close-Up Side-by-Side
    face_p = renders / f"{revision}-faceclose.png"
    if face_p.is_file():
        ren = Image.open(face_p).convert("RGB")
        w, h = ren.size
        ref = _crop_ref(sheet, "faceclose", (w, h))
        board = Image.new("RGB", (w * 2 + 24, h + 56), "#17141c")
        board.paste(ref, (8, 8))
        board.paste(ren, (16 + w, 8))
        draw = ImageDraw.Draw(board)
        draw.text((14, h + 20), "LOCKED M2 REFERENCE (1448 PX)", font=font, fill="#e8e1d8")
        draw.text((w + 22, h + 20), f"REV {revision}  CYCLES + OIDN FACE CLOSE-UP", font=font, fill="#f6c77a")
        p_face = out_dir / f"{revision}-face-comparison.png"
        board.save(p_face, optimize=True)
        outputs.append(p_face)

    # 3. Hero Side-by-Side (Cinematic or Neutral)
    for prefix, label in [("cinematic-hero", "CINEMATIC HERO"), ("hero", "NEUTRAL STUDIO HERO")]:
        hp = renders / f"{revision}-{prefix}.png"
        if hp.is_file():
            ren = Image.open(hp).convert("RGB")
            w, h = ren.size
            ref = _crop_ref(sheet, "hero", (w, h))
            board = Image.new("RGB", (w * 2 + 24, h + 56), "#17141c")
            board.paste(ref, (8, 8))
            board.paste(ren, (16 + w, 8))
            draw = ImageDraw.Draw(board)
            draw.text((14, h + 20), "LOCKED M2 HERO REFERENCE", font=font, fill="#e8e1d8")
            draw.text((w + 22, h + 20), f"REV {revision}  {label}", font=font, fill="#f6c77a")
            p_hero = out_dir / f"{revision}-{prefix}-comparison.png"
            board.save(p_hero, optimize=True)
            outputs.append(p_hero)

    return outputs


def build_robot_comparisons(revision: str, baseline: str = "009") -> list[Path]:
    """Build direct side-by-side comparisons against the user-supplied Robot concept sheet and baseline Revision."""
    robot_ref = Image.open(ROOT / "references" / "variants" / "M2-Robot-Concept.png").convert("RGB")
    renders = ROOT / "assets" / "mote" / "renders"
    out_dir = ROOT / "assets" / "mote" / "comparisons"
    out_dir.mkdir(parents=True, exist_ok=True)
    font = ImageFont.load_default(size=18)
    outputs: list[Path] = []

    angles = [
        ("front", "FRONT"),
        ("threequarter", "3/4 FRONT"),
        ("side", "SIDE"),
        ("back", "BACK"),
        ("threequarterback", "3/4 BACK"),
    ]
    avail = [(k, lbl, renders / f"{revision}-{k}.png") for k, lbl in angles if (renders / f"{revision}-{k}.png").is_file()]
    if avail:
        sample_img = Image.open(avail[0][2]).convert("RGB")
        cw, ch = sample_img.size
        pad = 12
        header_h = 34
        board_w = len(avail) * cw + (len(avail) + 1) * pad
        # Top row: user's robot concept sheet scaled cleanly to board_w
        ref_w, ref_h = robot_ref.size
        scaled_ref_h = int(round(ref_h * (board_w - 2 * pad) / ref_w))
        ref_banner = robot_ref.resize((board_w - 2 * pad, scaled_ref_h), Image.Resampling.LANCZOS)
        board_h = scaled_ref_h + ch + 3 * pad + header_h * 2
        board = Image.new("RGB", (board_w, board_h), "#17141c")
        draw = ImageDraw.Draw(board)
        board.paste(ref_banner, (pad, pad))
        draw.text((pad + 6, pad + scaled_ref_h + 6), "USER-SUPPLIED ROBOT TARGET REFERENCE", font=font, fill="#e8e1d8")
        y2 = pad * 2 + scaled_ref_h + header_h
        for idx, (k, lbl, rpath) in enumerate(avail):
            x = pad + idx * (cw + pad)
            ren_tile = Image.open(rpath).convert("RGB").resize((cw, ch), Image.Resampling.LANCZOS)
            board.paste(ren_tile, (x, y2))
            draw.text((x + 6, y2 + ch + 6), f"3D BLENDER {revision.upper()}  {lbl}", font=font, fill="#f6c77a")
        p_turn = out_dir / f"{revision}-turnaround-comparison.png"
        board.save(p_turn, optimize=True)
        outputs.append(p_turn)

    # Face Close-Up: Baseline Organic vs Robot 3D
    face_rob = renders / f"{revision}-faceclose.png"
    face_org = renders / f"{baseline}-faceclose.png"
    if face_rob.is_file() and face_org.is_file():
        im_r = Image.open(face_rob).convert("RGB")
        w, h = im_r.size
        im_o = Image.open(face_org).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
        board = Image.new("RGB", (w * 2 + 24, h + 56), "#17141c")
        board.paste(im_o, (8, 8))
        board.paste(im_r, (16 + w, 8))
        draw = ImageDraw.Draw(board)
        draw.text((14, h + 20), f"REV {baseline} ORGANIC MASTER (FACE CLOSE-UP)", font=font, fill="#e8e1d8")
        draw.text((w + 22, h + 20), f"REV {revision.upper()} (FACE CLOSE-UP)", font=font, fill="#f6c77a")
        p_face = out_dir / f"{revision}-vs-{baseline}-face-comparison.png"
        board.save(p_face, optimize=True)
        outputs.append(p_face)

    # Cinematic Hero: Baseline Organic vs Robot 3D
    hero_rob = renders / f"{revision}-cinematic-hero.png"
    hero_org = renders / f"{baseline}-cinematic-hero.png"
    if hero_rob.is_file() and hero_org.is_file():
        im_r = Image.open(hero_rob).convert("RGB")
        w, h = im_r.size
        im_o = Image.open(hero_org).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
        board = Image.new("RGB", (w * 2 + 24, h + 56), "#17141c")
        board.paste(im_o, (8, 8))
        board.paste(im_r, (16 + w, 8))
        draw = ImageDraw.Draw(board)
        draw.text((14, h + 20), f"REV {baseline} ORGANIC CINEMATIC HERO", font=font, fill="#e8e1d8")
        draw.text((w + 22, h + 20), f"REV {revision.upper()} CINEMATIC HERO", font=font, fill="#f6c77a")
        p_hero = out_dir / f"{revision}-vs-{baseline}-hero-comparison.png"
        board.save(p_hero, optimize=True)
        outputs.append(p_hero)

    return outputs


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("revision")
    parser.add_argument("--robot-ref", action="store_true")
    parser.add_argument("--baseline", default="009")
    args = parser.parse_args()
    out_paths = build_robot_comparisons(args.revision, baseline=args.baseline) if args.robot_ref else build_comparisons(args.revision)
    for p in out_paths:
        print(f"Saved comparison: {p.relative_to(ROOT)}")
