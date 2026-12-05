"""Feature-film PBR materials and shader networks for MOTE M2 — The Explorer."""
from __future__ import annotations

from pathlib import Path
import bpy

ROOT = Path(__file__).resolve().parents[2]
TEX_DIR = ROOT / "assets" / "mote" / "textures"


def _load_image(filename: str, colorspace: str = "sRGB") -> bpy.types.Image:
    path = (TEX_DIR / filename).resolve()
    img = bpy.data.images.load(str(path), check_existing=True)
    img.colorspace_settings.name = colorspace
    try:
        img.pack()
    except RuntimeError:
        pass
    return img


def _new_mat(name: str) -> tuple[bpy.types.Material, bpy.types.NodeTree, bpy.types.ShaderNode]:
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    return mat, nt, bsdf


def build_materials() -> dict[str, bpy.types.Material]:
    """Create the complete library of feature-film materials for M2."""
    mats: dict[str, bpy.types.Material] = {}

    # 1. Face Skin — warm peach-ivory plush velvet with SSS, painted cheek blush & soft freckles
    mat, nt, bs = _new_mat("M2_Skin_Face")
    mat.diffuse_color = (0.85, 0.58, 0.44, 1.0)
    vcol = nt.nodes.new("ShaderNodeVertexColor")
    vcol.layer_name = "Complexion"
    nt.links.new(vcol.outputs["Color"], bs.inputs["Base Color"])
    bs.inputs["Roughness"].default_value = 0.58
    bs.inputs["Specular IOR Level"].default_value = 0.28
    bs.inputs["Subsurface Weight"].default_value = 0.18
    bs.inputs["Subsurface Radius"].default_value = (0.75, 0.26, 0.14)
    bs.inputs["Subsurface Scale"].default_value = 0.028
    bs.inputs["Sheen Weight"].default_value = 0.48
    bs.inputs["Sheen Roughness"].default_value = 0.54
    bs.inputs["Sheen Tint"].default_value = (1.0, 0.85, 0.72, 1.0)
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 420.0
    noise.inputs["Detail"].default_value = 6.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.065
    bump.inputs["Distance"].default_value = 0.0010
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bs.inputs["Normal"])
    mats["skin_face"] = mat

    # 2. Body Plush Fur — warm peach-ivory velvety plush for limbs, hands & torso surround
    mat, nt, bs = _new_mat("M2_Body_Plush")
    mat.diffuse_color = (0.78, 0.54, 0.40, 1.0)
    vcol_b = nt.nodes.new("ShaderNodeVertexColor")
    vcol_b.layer_name = "BodyTint"
    mix_b = nt.nodes.new("ShaderNodeMix")
    mix_b.data_type = "RGBA"
    mix_b.inputs["Factor"].default_value = 0.90
    mix_b.inputs["A"].default_value = (0.74, 0.48, 0.34, 1.0)
    nt.links.new(vcol_b.outputs["Color"], mix_b.inputs["B"])
    nt.links.new(mix_b.outputs["Result"], bs.inputs["Base Color"])
    bs.inputs["Roughness"].default_value = 0.74
    bs.inputs["Subsurface Weight"].default_value = 0.12
    bs.inputs["Subsurface Radius"].default_value = (0.65, 0.24, 0.13)
    bs.inputs["Subsurface Scale"].default_value = 0.022
    bs.inputs["Sheen Weight"].default_value = 0.72
    bs.inputs["Sheen Roughness"].default_value = 0.55
    bs.inputs["Sheen Tint"].default_value = (1.0, 0.88, 0.76, 1.0)
    noise_b = nt.nodes.new("ShaderNodeTexNoise")
    noise_b.inputs["Scale"].default_value = 320.0
    noise_b.inputs["Detail"].default_value = 8.0
    bump_b = nt.nodes.new("ShaderNodeBump")
    bump_b.inputs["Strength"].default_value = 0.18
    bump_b.inputs["Distance"].default_value = 0.0025
    nt.links.new(noise_b.outputs["Fac"], bump_b.inputs["Height"])
    nt.links.new(bump_b.outputs["Normal"], bs.inputs["Normal"])
    mats["body_plush"] = mat

    # 3. Peach Fuzz Hair Fibers
    mat, nt, bs = _new_mat("M2_Peach_Fuzz")
    bs.inputs["Base Color"].default_value = (0.82, 0.56, 0.40, 1.0)
    bs.inputs["Roughness"].default_value = 0.68
    bs.inputs["Sheen Weight"].default_value = 0.85
    bs.inputs["Subsurface Weight"].default_value = 0.20
    bs.inputs["Subsurface Scale"].default_value = 0.014
    mats["peach_fuzz"] = mat

    # 4. Facial Details — lashes, brows, mouth interior, tongue, teeth
    mat, nt, bs = _new_mat("M2_Lash_Umber")
    bs.inputs["Base Color"].default_value = (0.012, 0.005, 0.009, 1.0)
    bs.inputs["Roughness"].default_value = 0.40
    bs.inputs["Sheen Weight"].default_value = 0.18
    mats["lash"] = mat

    mat, nt, bs = _new_mat("M2_Brow_Velvet")
    bs.inputs["Base Color"].default_value = (0.22, 0.105, 0.075, 1.0)
    bs.inputs["Roughness"].default_value = 0.74
    bs.inputs["Sheen Weight"].default_value = 0.50
    mats["brow"] = mat

    mat, nt, bs = _new_mat("M2_Mouth_Interior")
    bs.inputs["Base Color"].default_value = (0.048, 0.008, 0.012, 1.0)
    bs.inputs["Roughness"].default_value = 0.65
    mats["mouth"] = mat

    mat, nt, bs = _new_mat("M2_Tongue")
    bs.inputs["Base Color"].default_value = (0.62, 0.15, 0.12, 1.0)
    bs.inputs["Roughness"].default_value = 0.36
    bs.inputs["Subsurface Weight"].default_value = 0.20
    bs.inputs["Subsurface Scale"].default_value = 0.014
    mats["tongue"] = mat

    mat, nt, bs = _new_mat("M2_Teeth")
    bs.inputs["Base Color"].default_value = (0.94, 0.88, 0.82, 1.0)
    bs.inputs["Roughness"].default_value = 0.24
    bs.inputs["Subsurface Weight"].default_value = 0.10
    mats["teeth"] = mat

    # 5. Eyes — Sclera, UV-mapped 1K Iris (deep dark plum-violet + luminous amber lower bounce!), Fresnel Cornea
    mat, nt, bs = _new_mat("M2_Eye_Sclera")
    bs.inputs["Base Color"].default_value = (0.90, 0.84, 0.83, 1.0)
    bs.inputs["Roughness"].default_value = 0.16
    bs.inputs["Specular IOR Level"].default_value = 0.42
    bs.inputs["Subsurface Weight"].default_value = 0.12
    bs.inputs["Subsurface Radius"].default_value = (0.5, 0.3, 0.3)
    bs.inputs["Subsurface Scale"].default_value = 0.014
    mats["sclera"] = mat

    mat, nt, bs = _new_mat("M2_Eye_Iris")
    tex_iris = nt.nodes.new("ShaderNodeTexImage")
    tex_iris.image = _load_image("iris_albedo.png", "sRGB")
    nt.links.new(tex_iris.outputs["Color"], bs.inputs["Base Color"])
    nt.links.new(tex_iris.outputs["Color"], bs.inputs["Emission Color"])
    # Controlled low emission so upper iris stays deeply shadowed & obsidian pupil stays pitch-black,
    # while the golden-amber lower crescent gleams warmly!
    bs.inputs["Emission Strength"].default_value = 0.14
    bs.inputs["Roughness"].default_value = 0.34
    bs.inputs["Specular IOR Level"].default_value = 0.03
    mats["iris"] = mat

    mat, nt, bs = _new_mat("M2_Eye_Cornea")
    nt.nodes.remove(bs)
    out = nt.nodes["Material Output"]
    fresnel = nt.nodes.new("ShaderNodeFresnel")
    fresnel.inputs["IOR"].default_value = 1.44
    trans = nt.nodes.new("ShaderNodeBsdfTransparent")
    gloss = nt.nodes.new("ShaderNodeBsdfGlossy")
    gloss.inputs["Color"].default_value = (1.0, 0.99, 0.97, 1.0)
    gloss.inputs["Roughness"].default_value = 0.018
    mix_sh = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(fresnel.outputs["Fac"], mix_sh.inputs["Fac"])
    nt.links.new(trans.outputs["BSDF"], mix_sh.inputs[1])
    nt.links.new(gloss.outputs["BSDF"], mix_sh.inputs[2])
    nt.links.new(mix_sh.outputs["Shader"], out.inputs["Surface"])
    mats["cornea"] = mat

    # 6. Lilac Side Hair Locks & Forehead Tuft (rich iridescent violet-lilac with warm rose-gold shimmer)
    mat, nt, bs = _new_mat("M2_Lilac_Hair")
    bs.inputs["Base Color"].default_value = (0.34, 0.14, 0.62, 1.0)
    bs.inputs["Roughness"].default_value = 0.34
    bs.inputs["Sheen Weight"].default_value = 0.78
    bs.inputs["Sheen Tint"].default_value = (0.95, 0.70, 1.0, 1.0)
    bs.inputs["Subsurface Weight"].default_value = 0.28
    bs.inputs["Subsurface Radius"].default_value = (0.65, 0.28, 0.90)
    bs.inputs["Subsurface Scale"].default_value = 0.028
    bs.inputs["Coat Weight"].default_value = 0.42
    bs.inputs["Coat Roughness"].default_value = 0.16
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.32
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.35
    ramp.color_ramp.elements[0].color = (0.06, 0.02, 0.14, 1.0)
    ramp.color_ramp.elements[1].position = 0.90
    ramp.color_ramp.elements[1].color = (0.96, 0.62, 0.88, 1.0)
    nt.links.new(lw.outputs["Facing"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bs.inputs["Emission Color"])
    bs.inputs["Emission Strength"].default_value = 0.36
    mats["lilac_hair"] = mat

    # 7. Embroidered Deep Royal Plum-Violet Velvet — Hood & Cloak
    def _make_embroidered_velvet(name: str, alb_file: str, mask_file: str, bump_file: str) -> bpy.types.Material:
        m, tree, p = _new_mat(name)
        m.diffuse_color = (0.18, 0.06, 0.28, 1.0)
        t_alb = tree.nodes.new("ShaderNodeTexImage")
        t_alb.image = _load_image(alb_file, "sRGB")
        t_msk = tree.nodes.new("ShaderNodeTexImage")
        t_msk.image = _load_image(mask_file, "Non-Color")
        t_bmp = tree.nodes.new("ShaderNodeTexImage")
        t_bmp.image = _load_image(bump_file, "Non-Color")

        tree.links.new(t_alb.outputs["Color"], p.inputs["Base Color"])

        mul_met = tree.nodes.new("ShaderNodeMath")
        mul_met.operation = "MULTIPLY"
        mul_met.inputs[1].default_value = 0.88
        tree.links.new(t_msk.outputs["Color"], mul_met.inputs[0])
        tree.links.new(mul_met.outputs["Value"], p.inputs["Metallic"])

        mr = tree.nodes.new("ShaderNodeMapRange")
        mr.inputs["From Min"].default_value = 0.0
        mr.inputs["From Max"].default_value = 1.0
        mr.inputs["To Min"].default_value = 0.78
        mr.inputs["To Max"].default_value = 0.24
        tree.links.new(t_msk.outputs["Color"], mr.inputs["Value"])
        tree.links.new(mr.outputs["Result"], p.inputs["Roughness"])

        inv_sh = tree.nodes.new("ShaderNodeMapRange")
        inv_sh.inputs["To Min"].default_value = 0.62
        inv_sh.inputs["To Max"].default_value = 0.04
        tree.links.new(t_msk.outputs["Color"], inv_sh.inputs["Value"])
        tree.links.new(inv_sh.outputs["Result"], p.inputs["Sheen Weight"])
        p.inputs["Sheen Tint"].default_value = (0.76, 0.36, 0.92, 1.0)
        p.inputs["Sheen Roughness"].default_value = 0.56

        p.inputs["Emission Color"].default_value = (1.0, 0.62, 0.14, 1.0)
        mul_em = tree.nodes.new("ShaderNodeMath")
        mul_em.operation = "MULTIPLY"
        mul_em.inputs[1].default_value = 0.55
        tree.links.new(t_msk.outputs["Color"], mul_em.inputs[0])
        tree.links.new(mul_em.outputs["Value"], p.inputs["Emission Strength"])

        bmp = tree.nodes.new("ShaderNodeBump")
        bmp.inputs["Strength"].default_value = 0.30
        bmp.inputs["Distance"].default_value = 0.0045
        tree.links.new(t_bmp.outputs["Color"], bmp.inputs["Height"])
        tree.links.new(bmp.outputs["Normal"], p.inputs["Normal"])
        return m

    mats["hood_velvet"] = _make_embroidered_velvet(
        "M2_Hood_Velvet",
        "hood_embroidery_albedo.png",
        "hood_embroidery_mask.png",
        "hood_embroidery_bump.png",
    )
    mats["cloak_velvet"] = _make_embroidered_velvet(
        "M2_Cloak_Velvet",
        "cloak_embroidery_albedo.png",
        "cloak_embroidery_mask.png",
        "cloak_embroidery_bump.png",
    )

    # 8. Deep Plum Hood Interior Lining
    mat, nt, bs = _new_mat("M2_Hood_Lining")
    bs.inputs["Base Color"].default_value = (0.045, 0.014, 0.075, 1.0)
    bs.inputs["Roughness"].default_value = 0.86
    bs.inputs["Sheen Weight"].default_value = 0.35
    mats["hood_lining"] = mat

    # 9. Starry Cosmic Cloak Inner Lining
    mat, nt, bs = _new_mat("M2_Cloak_Lining")
    t_lin = nt.nodes.new("ShaderNodeTexImage")
    t_lin.image = _load_image("cloak_lining_emissive.png", "sRGB")
    nt.links.new(t_lin.outputs["Color"], bs.inputs["Base Color"])
    nt.links.new(t_lin.outputs["Color"], bs.inputs["Emission Color"])
    bs.inputs["Emission Strength"].default_value = 1.15
    bs.inputs["Roughness"].default_value = 0.52
    bs.inputs["Sheen Weight"].default_value = 0.35
    mats["cloak_lining"] = mat

    # 10. Antique Brushed Gold & Braided Gold Trim
    mat, nt, bs = _new_mat("M2_Gold_Brass")
    bs.inputs["Base Color"].default_value = (0.88, 0.52, 0.12, 1.0)
    bs.inputs["Metallic"].default_value = 0.94
    bs.inputs["Roughness"].default_value = 0.24
    bs.inputs["Coat Weight"].default_value = 0.18
    n_g = nt.nodes.new("ShaderNodeTexNoise")
    n_g.inputs["Scale"].default_value = 180.0
    n_g.inputs["Detail"].default_value = 5.0
    b_g = nt.nodes.new("ShaderNodeBump")
    b_g.inputs["Strength"].default_value = 0.07
    b_g.inputs["Distance"].default_value = 0.001
    nt.links.new(n_g.outputs["Fac"], b_g.inputs["Height"])
    nt.links.new(b_g.outputs["Normal"], bs.inputs["Normal"])
    mats["gold_brass"] = mat

    mat, nt, bs = _new_mat("M2_Gold_Piping")
    bs.inputs["Base Color"].default_value = (0.90, 0.54, 0.14, 1.0)
    bs.inputs["Metallic"].default_value = 0.74
    bs.inputs["Roughness"].default_value = 0.34
    bs.inputs["Sheen Weight"].default_value = 0.22
    bs.inputs["Emission Color"].default_value = (0.95, 0.56, 0.14, 1.0)
    bs.inputs["Emission Strength"].default_value = 0.18
    mats["gold_piping"] = mat

    # 11. Rich Terracotta / Rust-Orange Woven Scarf (scarf-clasp.png!)
    mat, nt, bs = _new_mat("M2_Scarf_Rust")
    bs.inputs["Base Color"].default_value = (0.44, 0.115, 0.028, 1.0)
    bs.inputs["Roughness"].default_value = 0.84
    bs.inputs["Sheen Weight"].default_value = 0.55
    bs.inputs["Sheen Tint"].default_value = (0.92, 0.42, 0.16, 1.0)
    t_fb = nt.nodes.new("ShaderNodeTexImage")
    t_fb.image = _load_image("fabric_weave_bump.png", "Non-Color")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (8.0, 8.0, 8.0)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], t_fb.inputs["Vector"])
    bf = nt.nodes.new("ShaderNodeBump")
    bf.inputs["Strength"].default_value = 0.30
    bf.inputs["Distance"].default_value = 0.0035
    nt.links.new(t_fb.outputs["Color"], bf.inputs["Height"])
    nt.links.new(bf.outputs["Normal"], bs.inputs["Normal"])
    mats["scarf_rust"] = mat

    # 12. Clasp Recessed Terracotta Disc
    mat, nt, bs = _new_mat("M2_Clasp_Enamel")
    bs.inputs["Base Color"].default_value = (0.36, 0.085, 0.030, 1.0)
    bs.inputs["Roughness"].default_value = 0.30
    bs.inputs["Coat Weight"].default_value = 0.45
    mats["clasp_enamel"] = mat

    # 13. Cosmic Goggle Lens
    mat, nt, bs = _new_mat("M2_Goggle_Lens")
    t_gl = nt.nodes.new("ShaderNodeTexImage")
    t_gl.image = _load_image("goggle_lens_cosmic.png", "sRGB")
    nt.links.new(t_gl.outputs["Color"], bs.inputs["Base Color"])
    nt.links.new(t_gl.outputs["Color"], bs.inputs["Emission Color"])
    bs.inputs["Emission Strength"].default_value = 0.62
    bs.inputs["Roughness"].default_value = 0.03
    bs.inputs["Coat Weight"].default_value = 1.0
    bs.inputs["Coat Roughness"].default_value = 0.02
    bs.inputs["Specular IOR Level"].default_value = 0.85
    mats["goggle_lens"] = mat

    # 14. Leather — Boots, Backpack, Straps, Treaded Soles
    def _make_leather(name: str, col: tuple[float, float, float], rough: float, bump_str: float) -> bpy.types.Material:
        m, tree, p = _new_mat(name)
        p.inputs["Base Color"].default_value = (*col, 1.0)
        p.inputs["Roughness"].default_value = rough
        p.inputs["Specular IOR Level"].default_value = 0.38
        p.inputs["Coat Weight"].default_value = 0.08
        t_lb = tree.nodes.new("ShaderNodeTexImage")
        t_lb.image = _load_image("leather_grain_bump.png", "Non-Color")
        tc_l = tree.nodes.new("ShaderNodeTexCoord")
        mp_l = tree.nodes.new("ShaderNodeMapping")
        mp_l.inputs["Scale"].default_value = (6.0, 6.0, 6.0)
        tree.links.new(tc_l.outputs["Object"], mp_l.inputs["Vector"])
        tree.links.new(mp_l.outputs["Vector"], t_lb.inputs["Vector"])
        bl = tree.nodes.new("ShaderNodeBump")
        bl.inputs["Strength"].default_value = bump_str
        bl.inputs["Distance"].default_value = 0.0025
        tree.links.new(t_lb.outputs["Color"], bl.inputs["Height"])
        tree.links.new(bl.outputs["Normal"], p.inputs["Normal"])
        return m

    mats["leather_boot"] = _make_leather("M2_Leather_Boot", (0.17, 0.085, 0.048), 0.48, 0.20)
    mats["leather_strap"] = _make_leather("M2_Leather_Strap", (0.105, 0.050, 0.028), 0.42, 0.16)
    mats["leather_sole"] = _make_leather("M2_Leather_Sole", (0.070, 0.036, 0.022), 0.72, 0.24)
    mats["leather_pack"] = _make_leather("M2_Leather_Pack", (0.20, 0.095, 0.048), 0.50, 0.22)

    # 15. Plush Cream Boot Fleece Cuff
    mat, nt, bs = _new_mat("M2_Boot_Fleece")
    bs.inputs["Base Color"].default_value = (0.72, 0.55, 0.42, 1.0)
    bs.inputs["Roughness"].default_value = 0.88
    bs.inputs["Sheen Weight"].default_value = 0.85
    nf = nt.nodes.new("ShaderNodeTexNoise")
    nf.inputs["Scale"].default_value = 120.0
    nf.inputs["Detail"].default_value = 8.0
    bf2 = nt.nodes.new("ShaderNodeBump")
    bf2.inputs["Strength"].default_value = 0.38
    bf2.inputs["Distance"].default_value = 0.006
    nt.links.new(nf.outputs["Fac"], bf2.inputs["Height"])
    nt.links.new(bf2.outputs["Normal"], bs.inputs["Normal"])
    mats["boot_fleece"] = mat

    # 16. Rolled Parchment Map & Dark Plum Bedroll
    mat, nt, bs = _new_mat("M2_Parchment_Map")
    t_pm = nt.nodes.new("ShaderNodeTexImage")
    t_pm.image = _load_image("parchment_map.png", "sRGB")
    nt.links.new(t_pm.outputs["Color"], bs.inputs["Base Color"])
    bs.inputs["Roughness"].default_value = 0.78
    bs.inputs["Sheen Weight"].default_value = 0.18
    mats["parchment"] = mat

    mat, nt, bs = _new_mat("M2_Bedroll_Plum")
    bs.inputs["Base Color"].default_value = (0.15, 0.055, 0.14, 1.0)
    bs.inputs["Roughness"].default_value = 0.84
    bs.inputs["Sheen Weight"].default_value = 0.45
    mats["bedroll"] = mat

    # 17. Golden Star Lantern (warm amber glass + incandescent 5-point star core)
    mat, nt, bs = _new_mat("M2_Lantern_Glass")
    bs.inputs["Base Color"].default_value = (1.0, 0.66, 0.20, 1.0)
    bs.inputs["Roughness"].default_value = 0.12
    bs.inputs["Transmission Weight"].default_value = 0.72
    bs.inputs["IOR"].default_value = 1.45
    bs.inputs["Emission Color"].default_value = (1.0, 0.56, 0.12, 1.0)
    bs.inputs["Emission Strength"].default_value = 1.8
    mats["lantern_glass"] = mat

    mat, nt, bs = _new_mat("M2_Lantern_Star")
    bs.inputs["Base Color"].default_value = (1.0, 0.96, 0.76, 1.0)
    bs.inputs["Emission Color"].default_value = (1.0, 0.88, 0.48, 1.0)
    bs.inputs["Emission Strength"].default_value = 18.0
    mats["lantern_star"] = mat

    # 18. Cosmic Appendages — Jewel-Tone Translucent Nebula Lobes + Radiant Golden-Peach Edges!
    mat, nt, bs = _new_mat("M2_Cosmic_Appendage")
    nt.nodes.remove(bs)
    out = nt.nodes["Material Output"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    neb = nt.nodes.new("ShaderNodeTexNoise")
    neb.inputs["Scale"].default_value = 3.8
    neb.inputs["Detail"].default_value = 6.0
    neb.inputs["Distortion"].default_value = 1.6
    nt.links.new(tc.outputs["Object"], neb.inputs["Vector"])

    # Deep saturated jewel-tone cosmic palette (indigo -> royal violet -> vivid orchid -> sapphire cyan)
    cr_neb = nt.nodes.new("ShaderNodeValToRGB")
    e0 = cr_neb.color_ramp.elements[0]
    e0.position, e0.color = 0.20, (0.10, 0.04, 0.44, 1.0)
    e1 = cr_neb.color_ramp.elements[1]
    e1.position, e1.color = 0.82, (0.92, 0.22, 0.64, 1.0)
    e_mid = cr_neb.color_ramp.elements.new(0.46)
    e_mid.color = (0.44, 0.08, 0.80, 1.0)
    e_cy = cr_neb.color_ramp.elements.new(0.64)
    e_cy.color = (0.16, 0.38, 0.94, 1.0)
    nt.links.new(neb.outputs["Fac"], cr_neb.inputs["Fac"])

    # Fine procedural cosmic stardust pinpoint sparkle directly inside the nebula!
    vor = nt.nodes.new("ShaderNodeTexVoronoi")
    vor.inputs["Scale"].default_value = 42.0
    nt.links.new(tc.outputs["Object"], vor.inputs["Vector"])
    cr_st = nt.nodes.new("ShaderNodeValToRGB")
    cr_st.color_ramp.elements[0].position = 0.0
    cr_st.color_ramp.elements[0].color = (1.0, 1.0, 1.0, 1.0)
    cr_st.color_ramp.elements[1].position = 0.075
    cr_st.color_ramp.elements[1].color = (0.0, 0.0, 0.0, 1.0)
    nt.links.new(vor.outputs["Distance"], cr_st.inputs["Fac"])

    mix_neb_st = nt.nodes.new("ShaderNodeMix")
    mix_neb_st.data_type = "RGBA"
    nt.links.new(cr_st.outputs["Color"], mix_neb_st.inputs["Factor"])
    nt.links.new(cr_neb.outputs["Color"], mix_neb_st.inputs["A"])
    mix_neb_st.inputs["B"].default_value = (1.0, 0.88, 0.62, 1.0)

    # Radiant warm golden-peach luminous edge outline along silhouette (appendages.png!)
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.42
    cr_rim = nt.nodes.new("ShaderNodeValToRGB")
    cr_rim.color_ramp.elements[0].position = 0.36
    cr_rim.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    cr_rim.color_ramp.elements[1].position = 0.80
    cr_rim.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    nt.links.new(lw.outputs["Facing"], cr_rim.inputs["Fac"])

    tr_c = nt.nodes.new("ShaderNodeBsdfTransparent")
    tr_c.inputs["Color"].default_value = (0.72, 0.46, 0.90, 1.0)

    em_neb = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(mix_neb_st.outputs["Result"], em_neb.inputs["Color"])
    em_neb.inputs["Strength"].default_value = 1.45

    em_rim = nt.nodes.new("ShaderNodeEmission")
    em_rim.inputs["Color"].default_value = (1.0, 0.66, 0.24, 1.0)
    em_rim.inputs["Strength"].default_value = 4.20

    mix_body = nt.nodes.new("ShaderNodeMixShader")
    mix_body.inputs["Fac"].default_value = 0.66
    nt.links.new(tr_c.outputs["BSDF"], mix_body.inputs[1])
    nt.links.new(em_neb.outputs["Emission"], mix_body.inputs[2])

    mix_edge = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(cr_rim.outputs["Color"], mix_edge.inputs["Fac"])
    nt.links.new(mix_body.outputs["Shader"], mix_edge.inputs[1])
    nt.links.new(em_rim.outputs["Emission"], mix_edge.inputs[2])
    nt.links.new(mix_edge.outputs["Shader"], out.inputs["Surface"])
    mats["cosmic_appendage"] = mat

    # 19. Internal Suspended Star Sparkles
    mat, nt, bs = _new_mat("M2_Star_Spark")
    bs.inputs["Base Color"].default_value = (1.0, 0.92, 0.68, 1.0)
    bs.inputs["Emission Color"].default_value = (1.0, 0.82, 0.38, 1.0)
    bs.inputs["Emission Strength"].default_value = 12.0
    mats["star_spark"] = mat

    mat, nt, bs = _new_mat("M2_Star_Cyan")
    bs.inputs["Base Color"].default_value = (0.70, 0.90, 1.0, 1.0)
    bs.inputs["Emission Color"].default_value = (0.48, 0.80, 1.0, 1.0)
    bs.inputs["Emission Strength"].default_value = 10.0
    mats["star_cyan"] = mat

    # 20. Cosmic Torso — Multi-layer Deep Spiral Galaxy Core + Clear Low-Glare Pearlescent Rim Membrane
    mat, nt, bs = _new_mat("M2_Galaxy_Core")
    t_gal = nt.nodes.new("ShaderNodeTexImage")
    t_gal.image = _load_image("galaxy_torso.png", "sRGB")
    nt.links.new(t_gal.outputs["Color"], bs.inputs["Base Color"])
    nt.links.new(t_gal.outputs["Color"], bs.inputs["Emission Color"])
    bs.inputs["Emission Strength"].default_value = 1.75
    bs.inputs["Roughness"].default_value = 0.55
    bs.inputs["Specular IOR Level"].default_value = 0.02
    mats["galaxy_core"] = mat

    mat, nt, bs = _new_mat("M2_Galaxy_Veil")
    nt.nodes.remove(bs)
    out = nt.nodes["Material Output"]
    t_gv = nt.nodes.new("ShaderNodeTexImage")
    t_gv.image = _load_image("galaxy_torso.png", "sRGB")
    em_v = nt.nodes.new("ShaderNodeEmission")
    em_v.inputs["Strength"].default_value = 1.15
    nt.links.new(t_gv.outputs["Color"], em_v.inputs["Color"])
    tr_v = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix_v = nt.nodes.new("ShaderNodeMixShader")
    mix_v.inputs["Fac"].default_value = 0.28
    nt.links.new(tr_v.outputs["BSDF"], mix_v.inputs[1])
    nt.links.new(em_v.outputs["Emission"], mix_v.inputs[2])
    nt.links.new(mix_v.outputs["Shader"], out.inputs["Surface"])
    mats["galaxy_veil"] = mat

    # Crystal-clear window center with subtle pearlescent violet rim ONLY at grazing angles (zero milky glare!)
    mat, nt, bs = _new_mat("M2_Torso_Membrane")
    nt.nodes.remove(bs)
    out = nt.nodes["Material Output"]
    lw_m = nt.nodes.new("ShaderNodeLayerWeight")
    lw_m.inputs["Blend"].default_value = 0.16
    cr_m = nt.nodes.new("ShaderNodeValToRGB")
    cr_m.color_ramp.elements[0].position = 0.45
    cr_m.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    cr_m.color_ramp.elements[1].position = 0.95
    cr_m.color_ramp.elements[1].color = (0.55, 0.55, 0.55, 1.0)
    nt.links.new(lw_m.outputs["Facing"], cr_m.inputs["Fac"])
    tr_m = nt.nodes.new("ShaderNodeBsdfTransparent")
    tr_m.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    gl_m = nt.nodes.new("ShaderNodeBsdfGlossy")
    gl_m.inputs["Color"].default_value = (0.92, 0.72, 1.0, 1.0)
    gl_m.inputs["Roughness"].default_value = 0.18
    mix_m = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(cr_m.outputs["Color"], mix_m.inputs["Fac"])
    nt.links.new(tr_m.outputs["BSDF"], mix_m.inputs[1])
    nt.links.new(gl_m.outputs["BSDF"], mix_m.inputs[2])
    nt.links.new(mix_m.outputs["Shader"], out.inputs["Surface"])
    mats["torso_membrane"] = mat

    # 21. Hero Floating Discovery Orb (incandescent golden-magenta miniature galaxy — never stark white!)
    mat, nt, bs = _new_mat("M2_Hero_Orb_Core")
    t_orb = nt.nodes.new("ShaderNodeTexImage")
    t_orb.image = _load_image("galaxy_torso.png", "sRGB")
    nt.links.new(t_orb.outputs["Color"], bs.inputs["Base Color"])
    nt.links.new(t_orb.outputs["Color"], bs.inputs["Emission Color"])
    bs.inputs["Emission Strength"].default_value = 2.6
    mats["hero_orb_core"] = mat

    mat, nt, bs = _new_mat("M2_Hero_Orb_Ring")
    bs.inputs["Base Color"].default_value = (1.0, 0.62, 0.16, 1.0)
    bs.inputs["Emission Color"].default_value = (1.0, 0.54, 0.12, 1.0)
    bs.inputs["Emission Strength"].default_value = 3.2
    mats["hero_orb_ring"] = mat

    # -----------------------------------------------------------------------
    # 22. Luxury Ceramic & Brushed-Gold Robot Materials (Revision 010 Robot Variant)
    # -----------------------------------------------------------------------
    # Warm pearlescent satin-matte porcelain faceplate (creamy warm ivory-blush, WALL-E/EVE tactile warmth!)
    mat, nt, bs = _new_mat("M2_Robot_Ceramic_Face")
    mat.diffuse_color = (0.86, 0.74, 0.68, 1.0)
    vcol_rf = nt.nodes.new("ShaderNodeVertexColor")
    vcol_rf.layer_name = "Complexion"
    nt.links.new(vcol_rf.outputs["Color"], bs.inputs["Base Color"])
    bs.inputs["Roughness"].default_value = 0.27
    bs.inputs["Specular IOR Level"].default_value = 0.48
    bs.inputs["Coat Weight"].default_value = 0.36
    bs.inputs["Coat Roughness"].default_value = 0.11
    bs.inputs["Subsurface Weight"].default_value = 0.055
    bs.inputs["Subsurface Radius"].default_value = (0.88, 0.48, 0.32)
    bs.inputs["Subsurface Scale"].default_value = 0.014
    n_rf = nt.nodes.new("ShaderNodeTexNoise")
    n_rf.inputs["Scale"].default_value = 650.0
    n_rf.inputs["Detail"].default_value = 4.0
    b_rf = nt.nodes.new("ShaderNodeBump")
    b_rf.inputs["Strength"].default_value = 0.012
    b_rf.inputs["Distance"].default_value = 0.0005
    nt.links.new(n_rf.outputs["Fac"], b_rf.inputs["Height"])
    nt.links.new(b_rf.outputs["Normal"], bs.inputs["Normal"])
    mats["robot_ceramic_face"] = mat

    # Matching warm pearlescent satin ceramic chassis for torso, arms, hands, legs & boot collar
    mat, nt, bs = _new_mat("M2_Robot_Ceramic_Body")
    mat.diffuse_color = (0.84, 0.72, 0.66, 1.0)
    bs.inputs["Base Color"].default_value = (0.76, 0.61, 0.54, 1.0)
    bs.inputs["Roughness"].default_value = 0.28
    bs.inputs["Specular IOR Level"].default_value = 0.48
    bs.inputs["Coat Weight"].default_value = 0.34
    bs.inputs["Coat Roughness"].default_value = 0.12
    bs.inputs["Subsurface Weight"].default_value = 0.04
    bs.inputs["Subsurface Scale"].default_value = 0.012
    n_rb = nt.nodes.new("ShaderNodeTexNoise")
    n_rb.inputs["Scale"].default_value = 550.0
    n_rb.inputs["Detail"].default_value = 4.0
    b_rb = nt.nodes.new("ShaderNodeBump")
    b_rb.inputs["Strength"].default_value = 0.014
    b_rb.inputs["Distance"].default_value = 0.0006
    nt.links.new(n_rb.outputs["Fac"], b_rb.inputs["Height"])
    nt.links.new(b_rb.outputs["Normal"], bs.inputs["Normal"])
    mats["robot_ceramic_body"] = mat

    # Subtle secondary champagne-taupe ceramic accent plates (pelvis/palm/ear-hub)
    mat, nt, bs = _new_mat("M2_Robot_Ceramic_Accent")
    bs.inputs["Base Color"].default_value = (0.56, 0.44, 0.39, 1.0)
    bs.inputs["Metallic"].default_value = 0.24
    bs.inputs["Roughness"].default_value = 0.28
    bs.inputs["Coat Weight"].default_value = 0.30
    mats["robot_ceramic_accent"] = mat

    # Dark anodized satin bronze-gunmetal mechanical joints & panel groove interiors
    mat, nt, bs = _new_mat("M2_Robot_Joint_Dark")
    bs.inputs["Base Color"].default_value = (0.11, 0.090, 0.096, 1.0)
    bs.inputs["Metallic"].default_value = 0.88
    bs.inputs["Roughness"].default_value = 0.30
    bs.inputs["Coat Weight"].default_value = 0.14
    n_rj = nt.nodes.new("ShaderNodeTexNoise")
    n_rj.inputs["Scale"].default_value = 260.0
    n_rj.inputs["Detail"].default_value = 5.0
    b_rj = nt.nodes.new("ShaderNodeBump")
    b_rj.inputs["Strength"].default_value = 0.045
    b_rj.inputs["Distance"].default_value = 0.0008
    nt.links.new(n_rj.outputs["Fac"], b_rj.inputs["Height"])
    nt.links.new(b_rj.outputs["Normal"], bs.inputs["Normal"])
    mats["robot_joint_dark"] = mat

    # Brushed champagne-gold trim rings, cosmic bezel, ear-pod bezels & joint collars
    mat, nt, bs = _new_mat("M2_Robot_Gold_Trim")
    bs.inputs["Base Color"].default_value = (0.86, 0.58, 0.24, 1.0)
    bs.inputs["Metallic"].default_value = 0.94
    bs.inputs["Roughness"].default_value = 0.21
    bs.inputs["Coat Weight"].default_value = 0.24
    n_rg = nt.nodes.new("ShaderNodeTexNoise")
    n_rg.inputs["Scale"].default_value = 220.0
    n_rg.inputs["Detail"].default_value = 4.0
    b_rg = nt.nodes.new("ShaderNodeBump")
    b_rg.inputs["Strength"].default_value = 0.04
    b_rg.inputs["Distance"].default_value = 0.0006
    nt.links.new(n_rg.outputs["Fac"], b_rg.inputs["Height"])
    nt.links.new(b_rg.outputs["Normal"], bs.inputs["Normal"])
    mats["robot_gold_trim"] = mat

    # Sleek satin sculpted metallic-taupe eyebrows harmonizing with porcelain faceplate
    mat, nt, bs = _new_mat("M2_Robot_Brow")
    bs.inputs["Base Color"].default_value = (0.30, 0.19, 0.17, 1.0)
    bs.inputs["Metallic"].default_value = 0.38
    bs.inputs["Roughness"].default_value = 0.26
    bs.inputs["Coat Weight"].default_value = 0.38
    mats["robot_brow"] = mat

    # Warm glowing peach-coral-amber LED cheek bars (luminous & heartwarming!)
    mat, nt, bs = _new_mat("M2_Robot_LED_Cheek")
    bs.inputs["Base Color"].default_value = (1.0, 0.68, 0.36, 1.0)
    bs.inputs["Emission Color"].default_value = (1.0, 0.52, 0.18, 1.0)
    bs.inputs["Emission Strength"].default_value = 5.5
    bs.inputs["Roughness"].default_value = 0.08
    bs.inputs["Coat Weight"].default_value = 0.70
    mats["robot_led_cheek"] = mat

    # Crisp golden-amber indicator LED rings (ear pods, shin/hip/wrist seams, boot heels)
    mat, nt, bs = _new_mat("M2_Robot_LED_Amber")
    bs.inputs["Base Color"].default_value = (1.0, 0.76, 0.32, 1.0)
    bs.inputs["Emission Color"].default_value = (1.0, 0.58, 0.14, 1.0)
    bs.inputs["Emission Strength"].default_value = 6.2
    bs.inputs["Roughness"].default_value = 0.08
    bs.inputs["Coat Weight"].default_value = 0.60
    mats["robot_led_amber"] = mat

    # Rich jewel-contrast deep-violet cosmic belly core for robot viewport (zero washed AgX highlights!)
    mat, nt, bs = _new_mat("M2_Robot_Galaxy_Core")
    t_rgal = nt.nodes.new("ShaderNodeTexImage")
    t_rgal.image = _load_image("galaxy_torso.png", "sRGB")
    gam = nt.nodes.new("ShaderNodeGamma")
    gam.inputs["Gamma"].default_value = 1.38
    hsv = nt.nodes.new("ShaderNodeHueSaturation")
    hsv.inputs["Saturation"].default_value = 1.24
    hsv.inputs["Value"].default_value = 0.92
    nt.links.new(t_rgal.outputs["Color"], gam.inputs["Color"])
    nt.links.new(gam.outputs["Color"], hsv.inputs["Color"])
    nt.links.new(hsv.outputs["Color"], bs.inputs["Base Color"])
    nt.links.new(hsv.outputs["Color"], bs.inputs["Emission Color"])
    bs.inputs["Emission Strength"].default_value = 1.55
    bs.inputs["Roughness"].default_value = 0.50
    bs.inputs["Specular IOR Level"].default_value = 0.02
    mats["robot_galaxy_core"] = mat

    return mats

