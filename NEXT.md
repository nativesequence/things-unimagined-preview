# Next Production Task

1. **STOP FOR USER ARTISTIC APPROVAL**: Review `assets/mote/comparisons/009-turnaround-comparison.png`, `assets/mote/comparisons/009-face-comparison.png`, and `assets/mote/comparisons/009-cinematic-hero-comparison.png` with the user.
2. **If targeted static refinements are requested**: Apply adjustments in `production/m2/` (e.g., taller hood crown peak, deeper warm amber core on the cosmic belly/hero orb, crisper cheek freckles/nostrils, or optional closed-smile turnaround toggle), save Revision `010`, re-render, and re-compare.
3. **Once the user explicitly approves the Static Master**: Advance to **Phase 4 — Runtime Production & Living Character** using an economical model (`GPT-6.2 Sol High/Extra High` in Codex or economical Gemini tier in Antigravity):
   - Retopologize deformation-ready runtime mesh (~35K–60K tris) from `M2-master-009.blend` and bake 2K PBR + normal + AO + emission atlases.
   - Build skeletal rig + 7 locked facial shape keys (`joy`, `wonder`, `surprise`, `curiosity`, `delight`, `thinking`, `playful_wink`) + secondary overlap bones for cloak, scarf, lantern, and cosmic appendages.
   - Integrate into the WebGPU + Three.js TSL runtime with live GPU-driven celestial torso and appendage shaders.
