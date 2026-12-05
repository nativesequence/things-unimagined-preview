# Resume M2 — The Explorer

Things Unimagined's M2 — The Explorer is a finite creature containing an apparently immeasurable universe — approved by the user in its **Luxury Porcelain-Ceramic & Brushed-Gold Robot Edition (`010-robot`)** while keeping the **Organic Static Master (`009`)** 100% preserved untouched.

The locked visual authorities are:
- Original organic concept sheet: `references/original/M2-Rebirth-1448.png` (1448 × 1086 lossless PNG, SHA-256 `63a82cb6e8ee6144431c0c691d4cb0ab5aa3f0933f140981c373cbd6a587e477`)
- Approved robot variant reference: `references/variants/M2-Robot-Concept.png`

## Current Status — Phase 4 & 5 Complete (2.95 MB 6-Clip Living Master Live on Preview)

- **Current Development Phase**: **Phase 4 & 5 — COMPLETE** (Phases 0–5 complete and independently verified across Blender 4.3.2 Cycles, Draco+WebP glTF 2.0 reimport, desktop & mobile Headless Chrome WebGL2, and live `things-unimagined-preview` integration).
- **Approved Canonical Variant**: **Revision `010-robot`** (explicitly approved by the user; Organic Revision `009` remains 100% preserved untouched).
- **Live Preview Deployment**: Pushed to `nativesequence/things-unimagined-preview` `main` (`1b8ff45772bfa52d1ffc3b8b5343a3c00a12b0cd`) → `https://nativesequence.github.io/things-unimagined-preview/mote/` (linked from `EXHIBITS · MOTE · CONTACT` nav pill).
- **Latest Completed Milestones**:
  1. **26-Bone Mechanical Skeleton (`M2_Armature`) + Damped Spring Physics**: Rigid joints + smooth vertex-gradient `Cloak_Skirt` weights + real-time `Spring1D` harmonic oscillators on `Cloak_Skirt`, `Lantern_Swing`, and `Appendage_0..3`.
  2. **7 Sculpted Facial Morph Targets**: `blink_L`, `blink_R`, `squint_L`, `squint_R`, `mouth_close`, `mouth_o`, `smile_wide` synchronized across Head, Lashes, Tooth Arc, and Tongue + WebAudio `CosmicAudio` resonance.
  3. **6 Embedded Loopable glTF NLA Clips**: `Idle_Explorer`, `Discovery_Wonder`, `Greeting_Wave`, `Inspect_Scan`, `Spin_Twirl`, and `Joy_Celebrate` (verified in Cycles `010-robot-poses-sheet.png` and live browser).
  4. **Mobile & Fast-Load Compression (`production/m2/optimize_web_glb.py`)**: Draco (`KHR_draco_mesh_compression`) + `EXT_texture_webp` (`1024px` max) + self-hosted `./draco/` WASM shrank `mote-m2.glb` from `13.76 MB` → **`2.95 MB`** (`-78.6%`, `-91.0%` vs static GLB) with zero visible loss and zero external CDN requests.
  5. **Desktop + Mobile (`390×844`) + WebGPU Probe Verification**: `npm run build && npm run verify` passes with **0 console errors**, `6` desktop views + `1` portrait mobile view + `4` live animation frames verified.

## Authoritative Assets & Retrieval

- **Phase 4/5 Rigged & Compressed Masters (`010-robot`)**:
  - Editable Rigged Blender Master: `assets/mote/source/M2-master-010-robot-rigged.blend` (Git LFS)
  - Uncompressed Runtime GLB: `assets/mote/exports/M2-master-010-robot-runtime.glb` (Git LFS, `13.76 MB`)
  - Compressed Web/Mobile GLB: `assets/mote/exports/M2-master-010-robot-web.glb` (Git LFS, **`2.95 MB`** / `3,088,028` bytes; verified Blender 4.3.2 reimport: `104` meshes, `39` materials, `26` bones, `7` morphs, `6` clips)
  - Deployed Viewer Bundle Copy: `public/models/mote-m2.glb` (identical SHA-256 to `M2-master-010-robot-web.glb`) + self-hosted `public/draco/` WASM.
- **Static Master Sources (`010-robot` & Preserved `009` Organic)**:
  - Robot Static Masters: `assets/mote/source/M2-master-010-robot.blend`, `assets/mote/source/M2-master-010-robot-hero.blend`, `assets/mote/exports/M2-master-010-robot-preliminary.glb`
  - Organic Static Masters (100% preserved untouched): `assets/mote/source/M2-master-009.blend`, `assets/mote/source/M2-master-009-hero.blend`, `assets/mote/exports/M2-master-009-preliminary.glb`
- **Production Scripts**:
  - Static master pipeline: `production/m2/{textures,materials,anatomy,robot_parts,costume,studio,build_master,compare_sheets}.py`
  - Phase 4 rigging/morphs/6-clip animations: `production/m2/build_phase4_rig.py`
  - Phase 4/5 Draco+WebP web/mobile compressor: `production/m2/optimize_web_glb.py`
  - Portability & rig verifier: `production/m2/verify_glb.py`
  - Automated Desktop + Mobile Chrome verifier: `scripts/verify-visual.mjs`
  - Manifest & SHA-256 generator: `production/m2/checkpoint_m2.py`

### Repository & Synchronization

- **Preview Site (`nativesequence/things-unimagined-preview`)**: Synchronized & pushed live on `origin/main` (`1b8ff45772bfa52d1ffc3b8b5343a3c00a12b0cd`).
- **Character Repo (`nativesequence/mote`)**:
  - Active branch: `rebirth/m2-the-explorer`
  - Latest remote commit (`origin/rebirth/m2-the-explorer`): `758316851c659bf75567c43466dfdfaebaf2d2a4`
  - Local commits (`HEAD`): Cleanly committed, `Git LFS fsck OK`, and `100%` `sha256sum -c production/assets.sha256` verified. **Remote push returned HTTP 403** because `nativesequence/mote` is not yet attached to this VM's scoped GitHub token. Attach `nativesequence/mote` to project resources and run `git push origin rebirth/m2-the-explorer`.

### Reproducible Phase 4 & 5 Commands

```sh
# 1. Rebuild 6-clip rigged master, runtime GLB, and Cycles proof sheets:
/home/antigravity/.local/blender-4.3.2-linux-x64/blender -b -t 0 --python-exit-code 1 \
  -P production/m2/build_phase4_rig.py -- --samples 26

# 2. Compress to 2.95 MB Draco + EXT_texture_webp GLB & deploy to public/models/mote-m2.glb:
/home/antigravity/.local/blender-4.3.2-linux-x64/blender -b -t 0 --python-exit-code 1 \
  -P production/m2/optimize_web_glb.py

# 3. Verify compressed GLB reimport, 26 bones, 7 morphs & 6 clips:
/home/antigravity/.local/blender-4.3.2-linux-x64/blender -b -t 0 --python-exit-code 1 \
  -P production/m2/verify_glb.py -- assets/mote/exports/M2-master-010-robot-web.glb

# 4. Build & verify Desktop + Mobile (390x844) + 4 live animation frames in Chrome:
npm run build && npm run verify
```

## Preserved Visual Proofs

- Cycles 7-Expression Proof Sheet: `assets/mote/renders/010-robot-expressions-sheet.png`
- Cycles Articulated Rig Pose Test (`Discovery_Wonder`): `assets/mote/renders/010-robot-rig-pose-test.png`
- Live Browser Showcase Proofs: `assets/mote/renders/browser-010-robot-{hero-sanctuary,front-turnaround,back-turnaround,face-wonder,gallery-delight,sanctuary-wink}.png`
