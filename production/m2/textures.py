"""Generate high-resolution procedural and painted textures for MOTE M2 — The Explorer.

All textures are deterministic and saved as lossless PNGs under assets/mote/textures/
so they can be packed into the master .blend file and inspected independently.
"""
from __future__ import annotations

import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
TEX_DIR = ROOT / "assets" / "mote" / "textures"


def _save(arr: np.ndarray, name: str, mode: str | None = None) -> Path:
    TEX_DIR.mkdir(parents=True, exist_ok=True)
    path = TEX_DIR / name
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode=mode)
    img.save(path, optimize=True)
    return path


def _fbm(h: int, w: int, octaves: int = 5, base_freq: int = 4, seed: int = 42) -> np.ndarray:
    """Tileable multi-octave value noise via bilinear upsampling."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 1.0
    total = 0.0
    for oct_i in range(octaves):
        freq = base_freq * (2 ** oct_i)
        gh = max(2, min(h, freq))
        gw = max(2, min(w, freq))
        grid = rng.random((gh, gw), dtype=np.float32)
        im = Image.fromarray((grid * 255).astype(np.uint8), mode="L").resize(
            (w, h), Image.Resampling.BICUBIC
        )
        acc += (np.asarray(im, dtype=np.float32) / 255.0) * amp
        total += amp
        amp *= 0.5
    return acc / total


def make_iris_texture(size: int = 1024) -> Path:
    """Rich Pixar-caliber M2 iris: deep obsidian pupil, velvety dark plum-violet upper stroma,
    luminous warm amber-gold & rose lower crescent, crisp dark limbal ring."""
    y, x = np.mgrid[0:size, 0:size].astype(np.float32)
    nx = (x + 0.5) / size * 2.0 - 1.0
    ny = (y + 0.5) / size * 2.0 - 1.0  # +ny is down
    r = np.sqrt(nx * nx + ny * ny)
    theta = np.arctan2(ny, nx)

    # Organic fine radial fibrous stroma + subtle organic noise
    rng = np.random.default_rng(108)
    angular_bins = 512
    ang_noise = rng.normal(0.0, 1.0, angular_bins).astype(np.float32)
    kernel = np.array([0.08, 0.16, 0.26, 0.26, 0.16, 0.08], dtype=np.float32)
    ang_noise = np.convolve(np.pad(ang_noise, 3, mode="wrap"), kernel, mode="valid")[:angular_bins]
    ang_idx = ((theta + math.pi) / (2 * math.pi) * angular_bins).astype(np.int32) % angular_bins
    fine_noise = _fbm(size, size, octaves=4, base_freq=10, seed=109)
    fibers = (
        0.68
        + 0.10 * np.sin(54.0 * theta + 3.5 * r)
        + 0.08 * np.cos(89.0 * theta - 2.5 * r)
        + 0.14 * ang_noise[ang_idx]
        + 0.14 * (fine_noise - 0.5)
    )
    fibers = np.clip(fibers, 0.35, 1.20)

    # Pupil occupies r < 0.54 with crisp organic feathered edge
    pupil_mask = np.clip((r - 0.52) / 0.055, 0.0, 1.0)
    limbal_mask = 1.0 - np.clip((r - 0.79) / 0.15, 0.0, 1.0)

    # Lower crescent direction (+ny is bottom of eye)
    sin_down = ny / np.maximum(r, 1e-4)
    lower_dir = np.clip((sin_down + 0.05) / 1.05, 0.0, 1.0) ** 1.55
    crescent_band = np.exp(-((r - 0.71) / 0.14) ** 2) * lower_dir

    # Strong upper eyelid shadow inside top half of iris (matches face.png velvety dark upper iris!)
    upper_shadow = 1.0 - 0.80 * np.clip((-sin_down + 0.06) / 1.06, 0.0, 1.0) ** 1.10

    # Deep rich velvety espresso-plum upper & mid stroma (linear space!)
    base_r = 0.048 * fibers
    base_g = 0.008 * fibers
    base_b = 0.092 * fibers

    # Rich jewel plum-magenta mid crescent
    mid_rose = np.exp(-((r - 0.72) / 0.15) ** 2) * (0.18 + 0.82 * lower_dir)
    base_r += 0.24 * mid_rose * fibers
    base_g += 0.025 * mid_rose * fibers
    base_b += 0.28 * mid_rose * fibers

    # Fiery luminous golden-amber lower bounce crescent (exact MOTE signature in face.png!)
    amber_focus = crescent_band * np.clip((sin_down - 0.26) / 0.74, 0.0, 1.0) ** 1.2
    base_r += 1.25 * amber_focus * (0.72 + 0.28 * fibers)
    base_g += 0.44 * amber_focus * (0.72 + 0.28 * fibers)
    base_b += 0.03 * amber_focus * (0.72 + 0.28 * fibers)

    rgb = np.stack([base_r, base_g, base_b], axis=-1)
    rgb *= upper_shadow[..., None]
    rgb *= (0.02 + 0.98 * limbal_mask)[..., None]

    # True obsidian-plum pitch-dark pupil
    pupil_col = np.array([0.0018, 0.0007, 0.0032], dtype=np.float32)
    rgb = pupil_col * (1.0 - pupil_mask[..., None]) + rgb * pupil_mask[..., None]

    outer_blend = np.clip((r - 0.93) / 0.07, 0.0, 1.0)
    limbal_col = np.array([0.008, 0.0025, 0.012], dtype=np.float32)
    rgb = rgb * (1.0 - outer_blend[..., None]) + limbal_col * outer_blend[..., None]

    srgb = np.power(np.clip(rgb, 0.0, 1.0), 1.0 / 2.2) * 255.0
    return _save(srgb, "iris_albedo.png", "RGB")


def _draw_spiral_galaxy(
    draw_glow: ImageDraw.ImageDraw,
    draw_core: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    radius: float,
    turns: float = 2.35,
    arms: int = 2,
    line_width: float = 10.0,
    phase: float = 0.0,
) -> None:
    """Draw an ornate embroidered golden spiral galaxy with curling tendrils and star dots."""
    steps = 220
    for arm in range(arms):
        arm_offset = phase + arm * math.pi
        pts = []
        for s in range(steps):
            t = s / (steps - 1)
            ang = arm_offset + t * turns * 2.0 * math.pi
            rad = radius * (0.03 + 0.97 * (t ** 1.12))
            px = cx + rad * math.cos(ang)
            py = cy + rad * math.sin(ang)
            pts.append((px, py))
        for s in range(len(pts) - 1):
            t = s / (len(pts) - 1)
            w_core = max(2, int(line_width * (1.30 - 0.88 * t)))
            w_glow = max(4, int(w_core * 2.3))
            val = int(255 * (1.0 - 0.22 * t))
            draw_glow.line([pts[s], pts[s + 1]], fill=val, width=w_glow)
            draw_core.line([pts[s], pts[s + 1]], fill=val, width=w_core)

    r0 = radius * 0.11
    draw_glow.ellipse([cx - r0 * 2.0, cy - r0 * 2.0, cx + r0 * 2.0, cy + r0 * 2.0], fill=255)
    draw_core.ellipse([cx - r0, cy - r0, cx + r0, cy + r0], fill=255)


def _draw_star4(draw: ImageDraw.ImageDraw, cx: float, cy: float, r_out: float, r_in: float, fill: int = 255, rot: float = 0.0) -> None:
    pts = []
    for i in range(8):
        ang = rot + i * math.pi / 4.0
        r = r_out if i % 2 == 0 else r_in
        pts.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
    draw.polygon(pts, fill=fill)


def _draw_filigree_band(dc: ImageDraw.ImageDraw, dg: ImageDraw.ImageDraw, length: int, y_mid: float, half_h: float, cycles: int, vertical: bool = False) -> None:
    """Draw graceful interlocking celestial vine-and-leaf embroidery along a border band."""
    # Outer and inner fine trim lines
    for offset, w in [(-half_h, 9), (half_h, 6)]:
        p0 = (y_mid + offset, 0) if vertical else (0, y_mid + offset)
        p1 = (y_mid + offset, length) if vertical else (length, y_mid + offset)
        dc.line([p0, p1], fill=240, width=w)
        dg.line([p0, p1], fill=200, width=w + 8)

    # Double intertwined scrolling vines
    for phase_off in (0.0, math.pi):
        pts = []
        for i in range(0, length, 3):
            t = i / length
            v = y_mid + (half_h * 0.62) * math.sin(t * cycles * 2.0 * math.pi + phase_off)
            pts.append((v, i) if vertical else (i, v))
        dc.line(pts, fill=230, width=6)
        dg.line(pts, fill=185, width=13)

    # Delicate diamond-star nodes & curled tendrils at each cycle
    for k in range(cycles):
        pos = (k + 0.5) * length / cycles
        cx, cy = (y_mid, pos) if vertical else (pos, y_mid)
        _draw_star4(dc, cx, cy, half_h * 0.42, half_h * 0.14, fill=250)
        _draw_star4(dg, cx, cy, half_h * 0.56, half_h * 0.22, fill=200)


def make_hood_embroidery_textures(size: int = 2048) -> tuple[Path, Path, Path]:
    """2K UV-mapped deep royal plum-violet velvet + ornate golden celestial embroidery for the hood."""
    weave_u = np.sin(np.linspace(0, 480 * math.pi, size, dtype=np.float32))[None, :]
    weave_v = np.sin(np.linspace(0, 480 * math.pi, size, dtype=np.float32))[:, None]
    weave = 0.5 + 0.25 * weave_u * weave_v
    macro = _fbm(size, size, octaves=5, base_freq=6, seed=71)

    # Deep sumptuous royal violet-plum velvet in linear RGB
    cloth_r = 0.115 + 0.042 * macro + 0.012 * weave
    cloth_g = 0.036 + 0.016 * macro + 0.006 * weave
    cloth_b = 0.195 + 0.055 * macro + 0.016 * weave

    v_grad = np.linspace(0.0, 1.0, size, dtype=np.float32)[:, None]
    cloth_r += 0.032 * v_grad
    cloth_b += 0.025 * v_grad

    mask_core = Image.new("L", (size, size), 0)
    mask_glow = Image.new("L", (size, size), 0)
    dc = ImageDraw.Draw(mask_core)
    dg = ImageDraw.Draw(mask_glow)

    # 1) Ornate celestial vine filigree band along the front hood border (V = 0.03..0.15)
    _draw_filigree_band(dc, dg, size, size * 0.09, size * 0.045, cycles=20, vertical=False)

    # 2) Large iconic golden spiral galaxies on BOTH side panels (U=0.25, 0.75) AND seamless back crown (U=0.50)
    # UV convention: U=0.0/1.0 is bottom-center throat (hidden under scarf), U=0.50 is top-center back crown!
    _draw_spiral_galaxy(dg, dc, size * 0.25, size * 0.44, size * 0.135, turns=2.3, arms=2, line_width=13, phase=0.4)
    _draw_spiral_galaxy(dg, dc, size * 0.75, size * 0.44, size * 0.135, turns=2.3, arms=2, line_width=13, phase=2.7)
    _draw_spiral_galaxy(dg, dc, size * 0.50, size * 0.60, size * 0.165, turns=2.45, arms=2, line_width=14, phase=0.8)

    # 3) Signature 4-pointed golden stars
    star_spots = [
        (0.18, 0.26, 38), (0.34, 0.28, 30), (0.30, 0.61, 34), (0.15, 0.57, 26),
        (0.82, 0.26, 38), (0.66, 0.28, 30), (0.70, 0.61, 34), (0.85, 0.57, 26),
        (0.42, 0.36, 36), (0.58, 0.36, 36), (0.46, 0.24, 28), (0.54, 0.24, 28),
        (0.36, 0.74, 26), (0.64, 0.74, 26), (0.50, 0.80, 30),
    ]
    for su, sv, sr in star_spots:
        _draw_star4(dc, su * size, sv * size, sr, sr * 0.24, fill=255)
        _draw_star4(dg, su * size, sv * size, sr * 1.4, sr * 0.42, fill=220)

    rng = np.random.default_rng(314)
    for _ in range(320):
        du = rng.uniform(0.0, 1.0) * size
        dv = rng.uniform(0.16, 0.92) * size
        dr = rng.uniform(2.5, 6.5)
        dc.ellipse([du - dr, dv - dr, du + dr, dv + dr], fill=int(rng.uniform(180, 255)))
        dg.ellipse([du - dr * 1.9, dv - dr * 1.9, du + dr * 1.9, dv + dr * 1.9], fill=165)

    mask_glow_blur = mask_glow.filter(ImageFilter.GaussianBlur(radius=10))
    core_arr = np.asarray(mask_core, dtype=np.float32) / 255.0
    glow_arr = np.asarray(mask_glow_blur, dtype=np.float32) / 255.0

    gold_r, gold_g, gold_b = 0.96, 0.64, 0.16
    amber_r, amber_g, amber_b = 0.72, 0.30, 0.08

    halo = np.clip(glow_arr * 0.48, 0.0, 0.55)
    albedo_r = (cloth_r * (1.0 - halo) + amber_r * halo) * (1.0 - core_arr) + gold_r * core_arr
    albedo_g = (cloth_g * (1.0 - halo) + amber_g * halo) * (1.0 - core_arr) + gold_g * core_arr
    albedo_b = (cloth_b * (1.0 - halo) + amber_b * halo) * (1.0 - core_arr) + gold_b * core_arr

    albedo_srgb = np.power(np.clip(np.stack([albedo_r, albedo_g, albedo_b], axis=-1), 0.0, 1.0), 1.0 / 2.2) * 255.0
    emb_mask = np.clip(core_arr * 255.0, 0, 255)
    bump = np.clip((0.35 + 0.18 * weave + 0.47 * core_arr) * 255.0, 0, 255)

    p_alb = _save(albedo_srgb, "hood_embroidery_albedo.png", "RGB")
    p_msk = _save(emb_mask, "hood_embroidery_mask.png", "L")
    p_bmp = _save(bump, "hood_embroidery_bump.png", "L")
    return p_alb, p_msk, p_bmp


def make_cloak_embroidery_textures(size: int = 2048) -> tuple[Path, Path, Path, Path]:
    """2K UV-mapped split cosmic cloak outer velvet + gold embroidery AND inner starry lining."""
    weave_u = np.sin(np.linspace(0, 480 * math.pi, size, dtype=np.float32))[None, :]
    weave_v = np.sin(np.linspace(0, 480 * math.pi, size, dtype=np.float32))[:, None]
    weave = 0.5 + 0.25 * weave_u * weave_v
    macro = _fbm(size, size, octaves=5, base_freq=6, seed=93)

    cloth_r = 0.105 + 0.038 * macro + 0.010 * weave
    cloth_g = 0.032 + 0.014 * macro + 0.005 * weave
    cloth_b = 0.185 + 0.050 * macro + 0.014 * weave

    mask_core = Image.new("L", (size, size), 0)
    mask_glow = Image.new("L", (size, size), 0)
    dc = ImageDraw.Draw(mask_core)
    dg = ImageDraw.Draw(mask_glow)

    # 1) Gold border filigree along bottom hem
    _draw_filigree_band(dc, dg, size, size * 0.905, size * 0.042, cycles=18, vertical=False)

    # 2) Gold filigree along BOTH split front opening edges
    _draw_filigree_band(dc, dg, size, size * 0.068, size * 0.030, cycles=14, vertical=True)
    _draw_filigree_band(dc, dg, size, size * 0.932, size * 0.030, cycles=14, vertical=True)

    # 3) Signature bold golden scroll + star motif on BOTH front cloak lapels (cloak-embroidery.png!)
    _draw_spiral_galaxy(dg, dc, size * 0.155, size * 0.67, size * 0.085, turns=1.85, arms=1, line_width=14, phase=0.2)
    _draw_spiral_galaxy(dg, dc, size * 0.845, size * 0.67, size * 0.085, turns=1.85, arms=1, line_width=14, phase=2.9)
    _draw_star4(dc, size * 0.17, size * 0.80, 46, 10, fill=255, rot=0.2)
    _draw_star4(dg, size * 0.17, size * 0.80, 62, 16, fill=230, rot=0.2)
    _draw_star4(dc, size * 0.83, size * 0.80, 46, 10, fill=255, rot=-0.2)
    _draw_star4(dg, size * 0.83, size * 0.80, 62, 16, fill=230, rot=-0.2)

    for su, sv, sr in [(0.35, 0.72, 30), (0.50, 0.74, 36), (0.65, 0.72, 30), (0.28, 0.54, 24), (0.72, 0.54, 24)]:
        _draw_star4(dc, su * size, sv * size, sr, sr * 0.24, fill=245)
        _draw_star4(dg, su * size, sv * size, sr * 1.4, sr * 0.4, fill=200)

    rng = np.random.default_rng(512)
    for _ in range(260):
        du = rng.uniform(0.08, 0.92) * size
        dv = rng.uniform(0.10, 0.84) * size
        dr = rng.uniform(2.5, 5.5)
        dc.ellipse([du - dr, dv - dr, du + dr, dv + dr], fill=int(rng.uniform(175, 250)))

    glow_arr = np.asarray(mask_glow.filter(ImageFilter.GaussianBlur(radius=10)), dtype=np.float32) / 255.0
    core_arr = np.asarray(mask_core, dtype=np.float32) / 255.0

    gold_r, gold_g, gold_b = 0.96, 0.64, 0.16
    amber_r, amber_g, amber_b = 0.72, 0.30, 0.08
    halo = np.clip(glow_arr * 0.45, 0.0, 0.52)

    albedo_r = (cloth_r * (1 - halo) + amber_r * halo) * (1 - core_arr) + gold_r * core_arr
    albedo_g = (cloth_g * (1 - halo) + amber_g * halo) * (1 - core_arr) + gold_g * core_arr
    albedo_b = (cloth_b * (1 - halo) + amber_b * halo) * (1 - core_arr) + gold_b * core_arr

    albedo_srgb = np.power(np.clip(np.stack([albedo_r, albedo_g, albedo_b], axis=-1), 0.0, 1.0), 1.0 / 2.2) * 255.0
    emb_mask = np.clip(core_arr * 255.0, 0, 255)
    bump = np.clip((0.35 + 0.18 * weave + 0.47 * core_arr) * 255.0, 0, 255)

    # Starry cosmic inner lining (rich deep plum-violet fading into glowing magenta-gold hem!)
    neb1 = _fbm(1024, 1024, octaves=5, base_freq=5, seed=201)
    neb2 = _fbm(1024, 1024, octaves=5, base_freq=9, seed=202)
    v_lin = np.linspace(0.0, 1.0, 1024, dtype=np.float32)[:, None]
    hem_glow = np.clip((v_lin - 0.30) / 0.70, 0.0, 1.0) ** 1.35
    lr = 0.06 + 0.58 * hem_glow * neb1 + 0.25 * neb2 * hem_glow
    lg = 0.015 + 0.16 * hem_glow * neb2 + 0.22 * (hem_glow ** 2.2) * neb1
    lb = 0.12 + 0.56 * hem_glow * (0.4 + 0.6 * neb1)
    lining_img = Image.fromarray(
        (np.power(np.clip(np.stack([lr, lg, lb], axis=-1), 0, 1), 1 / 2.2) * 255).astype(np.uint8),
        "RGB",
    )
    ld = ImageDraw.Draw(lining_img)
    rng_s = np.random.default_rng(777)
    for _ in range(480):
        sx = rng_s.uniform(0, 1024)
        sy = rng_s.uniform(200, 1020)
        sr = rng_s.uniform(1.2, 4.5)
        col = (255, 235, 175) if rng_s.random() < 0.7 else (210, 232, 255)
        ld.ellipse([sx - sr, sy - sr, sx + sr, sy + sr], fill=col)

    p_alb = _save(albedo_srgb, "cloak_embroidery_albedo.png", "RGB")
    p_msk = _save(emb_mask, "cloak_embroidery_mask.png", "L")
    p_bmp = _save(bump, "cloak_embroidery_bump.png", "L")
    p_lin = TEX_DIR / "cloak_lining_emissive.png"
    lining_img.save(p_lin, optimize=True)
    return p_alb, p_msk, p_bmp, p_lin


def make_galaxy_torso_texture(size: int = 1024) -> Path:
    """Incandescent fiery golden spiral galaxy swirling into vivid magenta and deep indigo space."""
    y, x = np.mgrid[0:size, 0:size].astype(np.float32)
    nx = (x + 0.5) / size * 2.0 - 1.0
    ny = (y + 0.5) / size * 2.0 - 1.0
    r = np.sqrt(nx * nx + ny * ny)
    theta = np.arctan2(ny, nx)

    neb1 = _fbm(size, size, octaves=6, base_freq=5, seed=404)
    neb2 = _fbm(size, size, octaves=5, base_freq=11, seed=405)

    # Tight, crisp incandescent logarithmic spiral arms (matches torso.png!)
    twist = 7.8 * np.power(np.maximum(r, 0.008), 0.65) + 0.55 * (neb1 - 0.5)
    arm_sharp = (0.5 + 0.5 * np.cos(2.0 * theta - twist)) ** 6.0
    arm_wide = (0.5 + 0.5 * np.cos(2.0 * theta - twist)) ** 2.2
    arm_sub = (0.5 + 0.5 * np.cos(3.0 * theta - twist * 1.15 + 1.0)) ** 4.5

    radial_falloff = np.exp(-((r / 0.76) ** 2.0))
    core_burst = np.exp(-((r / 0.14) ** 1.7))

    # Deep rich cosmic indigo-violet space backdrop (linear!)
    bg_r = 0.022 + 0.14 * neb2 * radial_falloff
    bg_g = 0.008 + 0.032 * neb1 * radial_falloff
    bg_b = 0.085 + 0.28 * neb1 * radial_falloff

    # Vibrant magenta-purple nebula outer halo
    mag_mask = (arm_wide * 0.75 + arm_sub * 0.45) * np.exp(-((r - 0.42) / 0.30) ** 2)
    # Fiery golden-orange filaments hugging the spiral ridge
    gold_filament = (arm_sharp * 1.45 + arm_wide * 0.35) * np.exp(-((r / 0.62) ** 1.55))

    cr = bg_r + 0.72 * mag_mask + 1.55 * gold_filament + 1.85 * core_burst
    cg = bg_g + 0.10 * mag_mask + 0.72 * gold_filament + 1.45 * core_burst
    cb = bg_b + 0.82 * mag_mask + 0.08 * gold_filament + 0.65 * core_burst

    # Subtle sapphire/cyan nebula wisps
    cyan_knot = np.clip((neb2 - 0.60) * 3.0, 0.0, 1.0) * radial_falloff * np.clip(r * 2.0, 0.0, 1.0)
    cr += 0.06 * cyan_knot
    cg += 0.30 * cyan_knot
    cb += 0.68 * cyan_knot

    rgb = np.stack([cr, cg, cb], axis=-1)
    rgb = rgb / (1.0 + 0.48 * rgb)
    base_img = Image.fromarray((np.power(np.clip(rgb, 0.0, 1.0), 1.0 / 2.2) * 255.0).astype(np.uint8), "RGB")

    # Add glowing star halos + crisp pinpoints along the spiral arms
    star_layer = Image.new("RGB", (size, size), (0, 0, 0))
    sd = ImageDraw.Draw(star_layer)
    rng = np.random.default_rng(909)
    for _ in range(560):
        sr_pos = rng.uniform(0.04, 0.92)
        sa = rng.uniform(0, 2 * math.pi)
        if rng.random() < 0.76:
            sa = (7.8 * (sr_pos ** 0.65) + (0 if rng.random() < 0.5 else math.pi)) / 2.0 + rng.normal(0, 0.22)
        sx = (0.5 + 0.5 * sr_pos * math.cos(sa)) * size
        sy = (0.5 + 0.5 * sr_pos * math.sin(sa)) * size
        rad = rng.uniform(1.0, 3.8)
        if sr_pos < 0.52:
            col = (255, 225, 130)
        elif rng.random() < 0.55:
            col = (255, 175, 235)
        else:
            col = (185, 225, 255)
        sd.ellipse([sx - rad, sy - rad, sx + rad, sy + rad], fill=col)

    glow_stars = star_layer.filter(ImageFilter.GaussianBlur(radius=4))
    out_arr = np.clip(
        np.asarray(base_img, dtype=np.float32)
        + np.asarray(glow_stars, dtype=np.float32) * 0.95
        + np.asarray(star_layer, dtype=np.float32) * 0.85,
        0,
        255,
    ).astype(np.uint8)
    path = TEX_DIR / "galaxy_torso.png"
    Image.fromarray(out_arr, "RGB").save(path, optimize=True)
    return path


def make_goggle_lens_texture(size: int = 512) -> Path:
    """Deep cosmic nebula glass reflection texture for the convex brass explorer goggles."""
    y, x = np.mgrid[0:size, 0:size].astype(np.float32)
    nx = (x + 0.5) / size * 2.0 - 1.0
    ny = (y + 0.5) / size * 2.0 - 1.0
    r = np.sqrt(nx * nx + ny * ny)
    neb1 = _fbm(size, size, octaves=5, base_freq=4, seed=601)
    neb2 = _fbm(size, size, octaves=4, base_freq=8, seed=602)

    # Diagonal golden-magenta cosmic sunburst + deep sapphire-violet outer sky
    sun = np.exp(-(((nx - 0.16) ** 2 + (ny - 0.18) ** 2) / 0.13))
    band = np.exp(-((nx * 0.7 - ny * 0.7 + 0.1 * (neb1 - 0.5)) / 0.30) ** 2)
    cr = 0.025 + 0.45 * band * neb1 + 1.15 * sun
    cg = 0.025 + 0.12 * band * neb2 + 0.65 * sun
    cb = 0.16 + 0.48 * neb1 * (1.0 - 0.35 * r) + 0.25 * sun

    rgb = np.stack([cr, cg, cb], axis=-1)
    rgb = rgb / (1.0 + 0.35 * rgb)
    img = Image.fromarray((np.power(np.clip(rgb, 0, 1), 1 / 2.2) * 255).astype(np.uint8), "RGB")
    draw = ImageDraw.Draw(img)
    rng = np.random.default_rng(603)
    for _ in range(180):
        sx, sy = rng.uniform(0, size), rng.uniform(0, size)
        rad = rng.uniform(0.9, 3.0)
        draw.ellipse([sx - rad, sy - rad, sx + rad, sy + rad], fill=(255, 245, 225))
    path = TEX_DIR / "goggle_lens_cosmic.png"
    img.save(path, optimize=True)
    return path


def make_parchment_map_texture(size: int = 1024) -> Path:
    """Warm aged parchment with hand-drawn sepia celestial star-map lines and compass ticks."""
    grain = _fbm(size, size, octaves=5, base_freq=8, seed=811)
    r = 0.78 + 0.10 * grain
    g = 0.66 + 0.09 * grain
    b = 0.48 + 0.07 * grain
    img = Image.fromarray((np.power(np.clip(np.stack([r, g, b], axis=-1), 0, 1), 1 / 2.2) * 255).astype(np.uint8), "RGB")
    draw = ImageDraw.Draw(img)
    ink = (96, 60, 38)
    # Celestial orbital rings and route lines
    for cx, cy, rad in [(260, 320, 150), (680, 560, 190), (500, 240, 110), (300, 740, 130)]:
        draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], outline=ink, width=4)
        draw.ellipse([cx - rad * 0.55, cy - rad * 0.55, cx + rad * 0.55, cy + rad * 0.55], outline=ink, width=2)
    # Constellation connecting segments
    rng = np.random.default_rng(812)
    nodes = [(rng.uniform(80, size - 80), rng.uniform(80, size - 80)) for _ in range(28)]
    for i in range(len(nodes) - 1):
        if math.hypot(nodes[i][0] - nodes[i + 1][0], nodes[i][1] - nodes[i + 1][1]) < 340:
            draw.line([nodes[i], nodes[i + 1]], fill=ink, width=3)
    for nx_p, ny_p in nodes:
        draw.ellipse([nx_p - 6, ny_p - 6, nx_p + 6, ny_p + 6], fill=ink)
    path = TEX_DIR / "parchment_map.png"
    img.save(path, optimize=True)
    return path


def make_surface_bumps(size: int = 512) -> tuple[Path, Path]:
    """Tileable leather grain and fine woven fabric micro-bump maps."""
    leather = _fbm(size, size, octaves=6, base_freq=18, seed=901)
    y, x = np.mgrid[0:size, 0:size].astype(np.float32)
    fabric = 0.5 + 0.25 * np.sin(x * 0.85) * np.sin(y * 0.85) + 0.22 * (_fbm(size, size, 4, 12, 902) - 0.5)
    p_l = _save(leather * 255.0, "leather_grain_bump.png", "L")
    p_f = _save(fabric * 255.0, "fabric_weave_bump.png", "L")
    return p_l, p_f


def generate_all() -> dict[str, Path]:
    hood_alb, hood_msk, hood_bmp = make_hood_embroidery_textures()
    cloak_alb, cloak_msk, cloak_bmp, cloak_lin = make_cloak_embroidery_textures()
    leather_bmp, fabric_bmp = make_surface_bumps()
    return {
        "iris_albedo": make_iris_texture(),
        "hood_albedo": hood_alb,
        "hood_mask": hood_msk,
        "hood_bump": hood_bmp,
        "cloak_albedo": cloak_alb,
        "cloak_mask": cloak_msk,
        "cloak_bump": cloak_bmp,
        "cloak_lining": cloak_lin,
        "galaxy_torso": make_galaxy_torso_texture(),
        "goggle_lens": make_goggle_lens_texture(),
        "parchment_map": make_parchment_map_texture(),
        "leather_bump": leather_bmp,
        "fabric_bump": fabric_bmp,
    }


if __name__ == "__main__":
    paths = generate_all()
    for k, p in paths.items():
        print(f"{k}: {p.relative_to(ROOT)} ({p.stat().st_size // 1024} KB)")
