# Resume M2 — The Explorer

Things Unimagined's M2 — The Explorer is a finite creature containing an apparently immeasurable universe — approved by the user in its **Luxury Porcelain-Ceramic & Brushed-Gold Robot Edition (`010-robot`)** while keeping the **Organic Static Master (`009`)** 100% preserved untouched.

The locked visual authorities are:
- Original organic concept sheet: `references/original/M2-Rebirth-1448.png` (1448 × 1086 lossless PNG, SHA-256 `63a82cb6e8ee6144431c0c691d4cb0ab5aa3f0933f140981c373cbd6a587e477`)
- Approved robot variant reference: `references/variants/M2-Robot-Concept.png`

## Current Status — Phase 4 Complete (Living Real-Time Interactive Master Verified)

- **Current Development Phase**: **Phase 4 — COMPLETE** (Phases 0–4 complete and independently verified across Blender 4.3.2 Cycles, glTF 2.0 reimport, and live Headless Chrome WebGL2 showcase).
- **Approved Canonical Variant**: **Revision `010-robot`** (explicitly approved by the user; Organic Revision `009` remains 100% preserved untouched).
- **Latest Completed Milestone**:
  1. **26-Bone Mechanical Skeleton (`M2_Armature`)**: `Root`, `Pelvis`, `Spine`, `Head`, `Eye_L/R`, `Brow_L/R`, `Appendage_0..3`, `UpperArm_L/R`, `Forearm_L/R`, `Hand_L/R`, `Cloak_Skirt` (smooth vertex-gradient skin weights), `Lantern_Swing`, `Thigh_L/R`, `Shin_L/R`, `Boot_L/R`.
  2. **7 Sculpted Facial Morph Targets**: `blink_L`, `blink_R`, `squint_L`, `squint_R`, `mouth_close`, `mouth_o`, `smile_wide` synchronized across `M2_Head_Sculpt`, `M2_Upper_Lash_L/R`, `M2_Upper_Tooth_Arc`, and `M2_Tongue` — driving all 7 canonical expressions (`Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Wink`) with zero crease or lip poke-through.
  3. **3 Loopable Embedded glTF NLA Animation Clips**: `Idle_Explorer`, `Discovery_Wonder` (iconic raised articulated robot left arm), and `Joy_Celebrate`.
  4. **Real-Time Optimization & ORM/Emissive Baking**: 85% runtime polygon reduction (`1,236,092` → `182,350` polys / `104` meshes / `13.64 MB` runtime GLB) + glTF-native ORM & emissive gold embroidery maps (`assets/mote/textures/{hood,cloak}_embroidery_{orm,emissive}.png`).
  5. **Real-Time Browser Showcase (`src/mote/M2GlbLoader.js`, `src/mote/M2Organism.js`, `src/engine/*`, `src/ui/MuseumControls.js`)**: Automatically mounts `public/models/mote-m2.glb` with studio physical PBR clearcoat porcelain, deep royal violet velvet sheen + metallic gold embroidery, skinned translucent golden-rimmed cosmic appendages with internal twinkling stardust, rotating parallax spiral-galaxy belly, FP16-safe additive cornea catchlights, reactive LED pulsing, live cursor binocular eye gaze, expressive eyebrows, smooth animation crossfading, and 3 curated studio lighting environments (`Sanctuary`, `Turnaround`, `Gallery`).
  6. **End-to-End Automated Visual Verification**: `npm run build && npm run verify` passes with **0 console errors**, all **6 curated views** (`542 KB`–`975 KB` each) and **4 consecutive live animation frames** (`~690 KB` each, zero flicker/blank frames) visually audited clean.

## Authoritative Assets & Retrieval

- **Phase 4 Rigged & Runtime-Optimized Masters (`010-robot`)**:
  - Editable Rigged Blender Master: `assets/mote/source/M2-master-010-robot-rigged.blend` (Git LFS)
  - Canonical Runtime GLB: `assets/mote/exports/M2-master-010-robot-runtime.glb` (Git LFS, `13.64 MB` / `14,303,764` bytes; verified Blender 4.3.2 clean reimport in `0.98s`: `104` meshes, `39` materials, `26` bones, `7` morph targets, `3` animation clips)
  - Deployed Viewer Bundle Copy: `public/models/mote-m2.glb` (identical SHA-256 to `M2-master-010-robot-runtime.glb`)
- **Static Master Sources (`010-robot` & Preserved `009` Organic)**:
  - Robot Static Masters: `assets/mote/source/M2-master-010-robot.blend`, `assets/mote/source/M2-master-010-robot-hero.blend`, `assets/mote/exports/M2-master-010-robot-preliminary.glb`
  - Organic Static Masters (100% preserved untouched): `assets/mote/source/M2-master-009.blend`, `assets/mote/source/M2-master-009-hero.blend`, `assets/mote/exports/M2-master-009-preliminary.glb`
- **Production Scripts**:
  - Static master pipeline: `production/m2/{textures,materials,anatomy,robot_parts,costume,studio,build_master,compare_sheets}.py`
  - Phase 4 rigging/morphs/animations/runtime export: `production/m2/build_phase4_rig.py`
  - Portability & rig verifier: `production/m2/verify_glb.py`
  - Automated Chrome visual verifier: `scripts/verify-visual.mjs`
  - Manifest & SHA-256 generator: `production/m2/checkpoint_m2.py`

### Repository & Synchronization

- **Repository URL**: `https://github.com/nativesequence/mote`
- **Active Development Branch**: `rebirth/m2-the-explorer`
- **Archival Branch**: `archive/pre-rebirth-d62af84`
- **Latest Verified Remote Commit (`origin/rebirth/m2-the-explorer`)**: `758316851c659bf75567c43466dfdfaebaf2d2a4`
- **Local Commits (`HEAD`)**: Preserved cleanly on local `rebirth/m2-the-explorer` with `Git LFS fsck OK` and 100% `sha256sum -c production/assets.sha256` verified. **Remote push returned HTTP 403** because `nativesequence/mote` is not yet attached to this VM's scoped GitHub token. Attach `nativesequence/mote` to project resources (or push from a machine with push access) and run `git push origin rebirth/m2-the-explorer`.

### Reproducible Phase 4 Commands

```sh
# Rebuild Phase 4 rigged master, runtime GLB, Cycles expression sheet & rig pose proof:
blender -b -t 0 --python-exit-code 1 -P production/m2/build_phase4_rig.py -- \
  --source assets/mote/source/M2-master-010-robot.blend \
  --save-blend assets/mote/source/M2-master-010-robot-rigged.blend \
  --export-glb assets/mote/exports/M2-master-010-robot-runtime.glb \
  --deploy-glb public/models/mote-m2.glb

# Verify GLB clean reimport, bones, morph targets & animation clips:
blender -b -t 0 --python-exit-code 1 -P production/m2/verify_glb.py -- \
  assets/mote/exports/M2-master-010-robot-runtime.glb

# Build production Three.js showcase & run 6-view + 4-live-frame Chrome verification:
npm run build && npm run verify
```

## Preserved Visual Proofs

- Cycles 7-Expression Proof Sheet: `assets/mote/renders/010-robot-expressions-sheet.png`
- Cycles Articulated Rig Pose Test (`Discovery_Wonder`): `assets/mote/renders/010-robot-rig-pose-test.png`
- Live Browser Showcase Proofs: `assets/mote/renders/browser-010-robot-{hero-sanctuary,front-turnaround,back-turnaround,face-wonder,gallery-delight,sanctuary-wink}.png`
