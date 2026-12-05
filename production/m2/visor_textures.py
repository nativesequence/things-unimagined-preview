#!/usr/bin/env python3
"""
High-resolution 2D glowing cosmic OLED/LED visor face textures for MOTE M2 — Revision 011-visor.

Inspired directly by `references/variants/M2-Robot-Visor-Concept.jpeg`:
- Deep midnight-indigo cosmic visor backing with delicate stardust & warm golden-amber lower rim glow
- Warm cream-peach glowing LED expressive eyes & sweet curved smile (zero uncanny valley!)
- Generates all 7 canonical expressions:
    joy (happy ^ ◡ ^ arches matching reference), wonder, surprise, curiosity, delight, thinking, wink
"""
from __future__ import annotations

import math
from pathlib import Path
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
TEX_DIR = ROOT / "assets" / "mote" / "textures"

W, H = 1536, 1024


def _make_cosmic_backing() -> np.ndarray:
    """Deep midnight-indigo optical visor background with subtle warm lower bounce & delicate stardust."""
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx / (W - 1)) * 2.0 - 1.0  # -1..+1
    ny = (yy / (H - 1)) * 2.0 - 1.0  # -1 (top) .. +1 (bottom)
    r = np.sqrt((nx * 0.88) ** 2 + (ny * 1.05) ** 2)

    # Rich deep obsidian-indigo core -> subtle royal midnight blue near outer rim (never milky grey!)
    base_r = 0.007 + 0.014 * np.clip(r ** 1.7, 0.0, 1.0)
    base_g = 0.007 + 0.012 * np.clip(r ** 1.7, 0.0, 1.0)
    base_b = 0.022 + 0.032 * np.clip(r ** 1.5, 0.0, 1.0)

    # Subtle warm peach-amber reflection pool along the bottom inner bezel (signature IMG_1133 look!)
    bot_glow = np.exp(-((ny - 0.92) / 0.34) ** 2) * np.exp(-(nx / 0.85) ** 2) * 0.16
    side_warm = np.exp(-((np.abs(nx) - 0.90) / 0.24) ** 2) * np.clip((ny + 0.25) * 0.7, 0.0, 1.0) * 0.08
    # Soft nebula wisp in deep background
    neb = (
        0.5
        + 0.5 * np.sin(nx * 3.1 + ny * 2.2) * np.cos(nx * 1.8 - ny * 3.4)
    ) * np.exp(-(r * 1.15) ** 2) * 0.035

    img = np.zeros((H, W, 3), dtype=np.float32)
    img[:, :, 0] = base_r + bot_glow * 0.95 + side_warm * 0.85 + neb * 0.65
    img[:, :, 1] = base_g + bot_glow * 0.48 + side_warm * 0.45 + neb * 0.22
    img[:, :, 2] = base_b + bot_glow * 0.24 + side_warm * 0.28 + neb * 1.15

    # Delicate sparse golden & icy-violet pinpoint micro-stardust inside the dark visor glass
    rng = random.Random(1133)
    for _ in range(95):
        sx = rng.uniform(0.08 * W, 0.92 * W)
        sy = rng.uniform(0.10 * H, 0.90 * H)
        rad = rng.uniform(1.2, 3.0)
        bright = rng.uniform(0.12, 0.42)
        tint = rng.choice([(1.0, 0.82, 0.56), (0.76, 0.72, 1.0), (1.0, 0.68, 0.78)])
        x0, x1 = max(0, int(sx - rad * 3)), min(W, int(sx + rad * 3) + 1)
        y0, y1 = max(0, int(sy - rad * 3)), min(H, int(sy + rad * 3) + 1)
        dy = (np.arange(y0, y1)[:, None] - sy) / rad
        dx = (np.arange(x0, x1)[None, :] - sx) / rad
        g = np.exp(-(dx * dx + dy * dy)) * bright
        for c in range(3):
            img[y0:y1, x0:x1, c] += g * tint[c]

    return img


def _draw_thick_arc(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    rx: float,
    ry: float,
    ang_start: float,
    ang_end: float,
    width: int,
    tilt_deg: float = 0.0,
    steps: int = 48,
) -> None:
    """Draw a smooth rounded-cap glowing crescent arc (matching IMG_1133.jpeg's adorable ^ ^ eyes & smile!)."""
    tilt = math.radians(tilt_deg)
    ct, st = math.cos(tilt), math.sin(tilt)
    pts: list[tuple[float, float]] = []
    for k in range(steps + 1):
        a = math.radians(ang_start + (ang_end - ang_start) * (k / steps))
        lx = rx * math.cos(a)
        ly = ry * math.sin(a)
        px = cx + lx * ct - ly * st
        py = cy + lx * st + ly * ct
        pts.append((px, py))
    draw.line(pts, fill=255, width=width, joint="curve")
    r_cap = width * 0.5
    for px, py in (pts[0], pts[-1]):
        draw.ellipse((px - r_cap, py - r_cap, px + r_cap, py + r_cap), fill=255)


def _draw_glowing_oval(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    rx: float,
    ry: float,
    cut_bottom: float = 0.0,
    cut_top: float = 0.0,
    sparkle_cut: bool = True,
) -> None:
    """Draw a Pixar EVE / Astro Bot luminous rounded-oval LED eye with optional upper/lower lid mask."""
    draw.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=255)
    if cut_bottom > 0.0:
        y_cut = cy + ry * (1.0 - cut_bottom)
        draw.rectangle((cx - rx - 8, y_cut, cx + rx + 8, cy + ry + 8), fill=0)
    if cut_top > 0.0:
        y_cut = cy - ry * (1.0 - cut_top)
        draw.rectangle((cx - rx - 8, cy - ry - 8, cx + rx + 8, y_cut), fill=0)


def _compose_led_expression(expr: str) -> Image.Image:
    """Render 1536x1024 sRGB visor image with multi-stage optical peach-rose-gold LED bloom."""
    bg = _make_cosmic_backing()

    core_mask = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(core_mask)

    blush_mask = Image.new("L", (W, H), 0)
    db = ImageDraw.Draw(blush_mask)

    # Canonical eye centers inside the squircle visor (wide, cute, high-appeal spacing matching IMG_1133!)
    lx, rx_c = W * 0.295, W * 0.705
    ey = H * 0.445
    mx, my = W * 0.500, H * 0.560

    # Soft digital peach-rose cheek glows tucked below outer eyes
    for bx in (W * 0.215, W * 0.785):
        db.ellipse((bx - 56, H * 0.595 - 24, bx + 56, H * 0.595 + 24), fill=215)

    if expr == "joy":
        # Exact IMG_1133.jpeg iconic happy ^ ◡ ^ glowing crescent eyes + delicate centered smile!
        _draw_thick_arc(d, lx, ey + 34, 134, 112, 200, 340, width=38, tilt_deg=-7.0)
        _draw_thick_arc(d, rx_c, ey + 34, 134, 112, 200, 340, width=38, tilt_deg=7.0)
        _draw_thick_arc(d, mx, my - 30, 82, 56, 22, 158, width=18, tilt_deg=0.0)
    elif expr == "delight":
        # Extra radiant joyful squinted arches + wider happy grin!
        _draw_thick_arc(d, lx, ey + 38, 144, 122, 196, 344, width=42, tilt_deg=-9.0)
        _draw_thick_arc(d, rx_c, ey + 38, 144, 122, 196, 344, width=42, tilt_deg=9.0)
        _draw_thick_arc(d, mx, my - 32, 102, 70, 18, 162, width=24, tilt_deg=0.0)
    elif expr == "wonder":
        # Large luminous soulful EVE-style glowing ovals + tiny awe-struck 'o' mouth!
        _draw_glowing_oval(d, lx, ey - 8, 98, 124)
        _draw_glowing_oval(d, rx_c, ey - 8, 98, 124)
        d.ellipse((mx - 30, my + 8, mx + 30, my + 66), fill=255)
        d.ellipse((mx - 15, my + 22, mx + 15, my + 52), fill=22)
    elif expr == "surprise":
        # Wide-open tall glowing ovals + bright little 'o'
        _draw_glowing_oval(d, lx, ey - 16, 92, 132)
        _draw_glowing_oval(d, rx_c, ey - 16, 92, 132)
        d.ellipse((mx - 34, my + 6, mx + 34, my + 74), fill=255)
        d.ellipse((mx - 16, my + 22, mx + 16, my + 58), fill=26)
    elif expr == "curiosity":
        # Playful asymmetric eyes (one larger inquisitive oval, one slightly smaller) + tiny tilted smile!
        _draw_glowing_oval(d, lx, ey - 10, 102, 118)
        _draw_glowing_oval(d, rx_c, ey + 4, 84, 96)
        _draw_thick_arc(d, mx + 8, my - 18, 66, 40, 28, 152, width=20, tilt_deg=-8.0)
    elif expr == "thinking":
        # Gentle half-lidded serene ovals + subtle thoughtful curve
        _draw_glowing_oval(d, lx, ey + 2, 96, 86, cut_top=0.38)
        _draw_glowing_oval(d, rx_c, ey + 2, 96, 86, cut_top=0.22)
        _draw_thick_arc(d, mx + 14, my + 4, 58, 26, 200, 340, width=18, tilt_deg=-6.0)
    elif expr == "wink":
        # Playful asymmetric wink: glowing bright left oval + happy curved right wink arch + cheeky smile!
        _draw_glowing_oval(d, lx, ey - 8, 96, 116)
        _draw_thick_arc(d, rx_c, ey + 34, 132, 108, 202, 338, width=38, tilt_deg=7.0)
        _draw_thick_arc(d, mx, my - 26, 86, 58, 20, 160, width=20, tilt_deg=-5.0)

    # Multi-radius optical LED bloom (warm luminous cream-peach core -> coral-peach halo -> soft rose aura!)
    m_core = np.asarray(core_mask.filter(ImageFilter.GaussianBlur(radius=3.0)), dtype=np.float32) / 255.0
    m_mid = np.asarray(core_mask.filter(ImageFilter.GaussianBlur(radius=22.0)), dtype=np.float32) / 255.0
    m_wide = np.asarray(core_mask.filter(ImageFilter.GaussianBlur(radius=62.0)), dtype=np.float32) / 255.0
    m_blush = np.asarray(blush_mask.filter(ImageFilter.GaussianBlur(radius=36.0)), dtype=np.float32) / 255.0

    # Warm cream-peach-rose OLED palette matched to IMG_1133.jpeg
    c_core = np.array([1.00, 0.87, 0.72], dtype=np.float32)   # Warm luminous peach-cream
    c_mid = np.array([1.00, 0.48, 0.36], dtype=np.float32)    # Coral-peach optical bloom
    c_wide = np.array([0.84, 0.24, 0.40], dtype=np.float32)   # Soft rose-amber scatter
    c_blush = np.array([0.92, 0.34, 0.44], dtype=np.float32)  # Delicate digital rosy cheek glow

    out = bg.copy()
    blush_amt = 0.24 if expr in ("delight", "joy", "wink") else 0.14
    out += m_blush[:, :, None] * c_blush * blush_amt
    out += m_wide[:, :, None] * c_wide * 0.48
    out += m_mid[:, :, None] * c_mid * 0.76
    out = out * (1.0 - m_core[:, :, None] * 0.70) + m_core[:, :, None] * c_core * 1.05

    out = np.clip(out, 0.0, 1.0)
    # Mild gamma polish for rich sRGB texture storage
    out_u8 = (np.power(out, 1.0 / 1.08) * 255.0).astype(np.uint8)
    return Image.fromarray(out_u8, mode="RGB")


def generate_all_visor_textures() -> dict[str, Path]:
    TEX_DIR.mkdir(parents=True, exist_ok=True)
    paths: dict[str, Path] = {}
    for expr in ("joy", "wonder", "surprise", "curiosity", "delight", "thinking", "wink"):
        p = TEX_DIR / f"visor_face_{expr}.png"
        _compose_led_expression(expr).save(p, optimize=True)
        paths[expr] = p
        print(f"Generated visor LED texture: {p.name}")
    return paths


if __name__ == "__main__":
    generate_all_visor_textures()
