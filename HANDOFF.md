# Resume M2 — The Explorer

Things Unimagined's M2 — The Explorer is a finite creature containing an apparently immeasurable universe — approved and deployed live in its **Cosmic Optical Visor Robot Edition (`011-visor`)** while keeping both the **Sculpted Robot Edition (`010-robot`)** and the **Organic Static Master (`009`)** 100% preserved untouched.

The locked visual authorities are:
- Original organic concept sheet: `references/original/M2-Rebirth-1448.png` (1448 × 1086 lossless PNG, SHA-256 `63a82cb6e8ee6144431c0c691d4cb0ab5aa3f0933f140981c373cbd6a587e477`)
- Preserved sculpted robot reference: `references/variants/M2-Robot-Concept.png`
- Approved cosmic visor helmet reference: `references/variants/M2-Robot-Visor-Concept.jpeg`

## Current Status — Revision `011-visor` Complete (`2.20 MB` Living Visor Master Live on Preview)

- **Current Development Phase**: **Phase 4 & 5 — COMPLETE (Revision `011-visor` Canonical)** — independently verified across Blender 4.3.2 Cycles, Draco+WebP glTF 2.0 reimport, desktop & mobile Headless Chrome WebGL2, and live `things-unimagined-preview` integration.
- **Approved Canonical Variant**: **Revision `011-visor`** (explicitly approved by the user; Revisions `010-robot` and `009` Organic remain 100% preserved untouched).
- **Live Preview Deployment**: Pushed to `nativesequence/things-unimagined-preview` `main` (`7a8877abe6c01eb06704a5fe7ee2cef1a466931f`) → `https://nativesequence.github.io/things-unimagined-preview/mote/` (linked from `EXHIBITS · MOTE · CONTACT` nav pill across all 7 preview pages).
- **Latest Completed Milestones**:
  1. **Porcelain Cosmic Visor Helmet (`production/m2/{visor_head,visor_textures}.py`)**: Smooth warm satin cream-porcelain helmet (`M2_Robot_Ceramic_Body`), recessed rounded squircle bezel, curved OLED panel (`M2_Visor_Screen`), convex optical glass dome (`M2_Visor_Glass`), and glowing gold-ringed ear-pods — eliminating uncanny valley while keeping 100% of MOTE's costume, cosmic anatomy, and craftsmanship intact.
  2. **26-Bone Mechanical Skeleton (`M2_Armature`) + 6 Embedded Loopable glTF NLA Clips**: `Idle_Explorer`, `Discovery_Wonder`, `Greeting_Wave`, `Inspect_Scan`, `Spin_Twirl`, and `Joy_Celebrate` (verified in Cycles `011-visor-poses-sheet.png` and live browser).
  3. **60 FPS Real-Time Procedural GPU Visor Shader (`src/mote/shaders/visorFace.js`)**: Resolution-independent SDF warm peach-cream LED eyes, smile, digital blush, live cursor-tracking gaze shift inside the curved glass, natural blinking, animated internal cosmic stardust, and WebAudio `CosmicAudio` LED/mouth resonance across all 7 moods (`Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Wink`).
  4. **Damped Spring Secondary Physics**: Real-time `Spring1D` harmonic oscillators driving `Cloak_Skirt`, `Lantern_Swing`, and `Appendage_0..3`.
  5. **Ultra-Light Mobile & Fast-Load Compression (`production/m2/optimize_web_glb.py`)**: Draco (`KHR_draco_mesh_compression`) + `EXT_texture_webp` (`1024px` max) + self-hosted `./draco/` WASM shrank `M2-master-011-visor-runtime.glb` (`12.51 MB`) → **`2.20 MB`** (`2,305,356` bytes, **`-82.4%`** vs runtime, **`-25.3%`** vs `010-robot-web.glb`) with zero visible loss and zero external CDN calls.
  6. **Desktop + Mobile (`390×844 @2x`) + Live Frame Chrome Verification**: `npm run build && npm run verify` passes with **0 console errors**, `hasVisor: true`, `26` bones, `6` clips, `7` views + `4` live animation frames visually verified clean.

## Authoritative Assets & Retrieval

- **Canonical Revision `011-visor` Masters**:
  - Editable Rigged Blender Master: `assets/mote/source/M2-master-011-visor-rigged.blend` (Git LFS)
  - Static & Hero Blender Masters: `assets/mote/source/M2-master-011-visor.blend`, `assets/mote/source/M2-master-011-visor-hero.blend`
  - Uncompressed Runtime GLB: `assets/mote/exports/M2-master-011-visor-runtime.glb` (Git LFS, `12.51 MB`)
  - Compressed Web/Mobile GLB: `assets/mote/exports/M2-master-011-visor-web.glb` (Git LFS, **`2.20 MB`** / `2,305,356` bytes; verified Blender 4.3.2 reimport: `92` meshes, `31` materials, `26` bones, `6` clips)
  - Deployed Viewer Bundle Copy: `public/models/mote-m2.glb` (identical SHA-256 to `M2-master-011-visor-web.glb`) + self-hosted `public/draco/` WASM.
  - Cycles OLED Visor Texture Set: `assets/mote/textures/visor_face_{joy,wonder,surprise,curiosity,delight,thinking,wink}.png`
- **Preserved Earlier Revisions (100% Untouched)**:
  - Sculpted Robot (`010-robot`): `assets/mote/source/M2-master-010-robot{,-hero,-rigged}.blend`, `assets/mote/exports/M2-master-010-robot-{preliminary,runtime,web}.glb`
  - Organic Static Master (`009`): `assets/mote/source/M2-master-009{,-hero}.blend`, `assets/mote/exports/M2-master-009-preliminary.glb`
- **Production Scripts**:
  - Master & Visor pipeline: `production/m2/{textures,materials,anatomy,robot_parts,visor_textures,visor_head,costume,studio,build_master,compare_sheets}.py`
  - Rigging & 6-clip animations: `production/m2/build_phase4_rig.py` (`--variant robot_visor` or `--variant robot`)
  - Draco+WebP web/mobile compressor: `production/m2/optimize_web_glb.py`
  - Portability & rig verifier: `production/m2/verify_glb.py`
  - Automated Desktop + Mobile Chrome verifier: `scripts/verify-visual.mjs`
  - Manifest & SHA-256 generator: `production/m2/checkpoint_m2.py`

### Repository & Synchronization

- **Preview Site (`nativesequence/things-unimagined-preview`)**: Synchronized & pushed live on `origin/main` (`7a8877abe6c01eb06704a5fe7ee2cef1a466931f`).
- **Character Repo (`nativesequence/mote`)**:
  - Active branch: `rebirth/m2-the-explorer`
  - Latest remote commit (`origin/rebirth/m2-the-explorer`): `758316851c659bf75567c43466dfdfaebaf2d2a4`
  - Local commits (`HEAD`): Cleanly committed, `Git LFS fsck OK`, and `100%` `sha256sum -c production/assets.sha256` verified. **Remote push returned HTTP 403** because `nativesequence/mote` is not yet attached to this VM's scoped GitHub token. Attach `nativesequence/mote` to project resources and run `git push origin rebirth/m2-the-explorer`.

### Reproducible Revision `011-visor` Commands

```sh
# 1. Regenerate 7 Cycles visor OLED textures:
python3 production/m2/visor_textures.py

# 2. Rebuild 6-clip rigged 011-visor master, runtime GLB, and 4-pose Cycles proof sheet:
/home/antigravity/.local/blender-4.3.2-linux-x64/blender -b -t 0 --python-exit-code 1 \
  -P production/m2/build_phase4_rig.py -- --variant robot_visor --samples 26

# 3. Compress to 2.20 MB Draco + EXT_texture_webp GLB & deploy to public/models/mote-m2.glb:
/home/antigravity/.local/blender-4.3.2-linux-x64/blender -b -t 0 --python-exit-code 1 \
  -P production/m2/optimize_web_glb.py -- \
  --input assets/mote/exports/M2-master-011-visor-runtime.glb \
  --output assets/mote/exports/M2-master-011-visor-web.glb \
  --deploy public/models/mote-m2.glb

# 4. Verify compressed GLB reimport, 26 bones, visor materials & 6 clips:
/home/antigravity/.local/blender-4.3.2-linux-x64/blender -b -t 0 --python-exit-code 1 \
  -P production/m2/verify_glb.py -- assets/mote/exports/M2-master-011-visor-web.glb

# 5. Build & verify Desktop + Mobile (390x844) + 4 live animation frames in Chrome:
npm run build && npm run verify
```

## Preserved Visual Proofs

- Cycles 4-Pose Rigged Sheet: `assets/mote/renders/011-visor-poses-sheet.png`
- Cycles Hero & Comparison Boards: `assets/mote/renders/011-visor-cinematic-hero.png`, `assets/mote/comparisons/011-visor-vs-010-robot-comparison.png`, `assets/mote/comparisons/011-visor-expressions-preview.png`
- Live Browser Showcase Proofs: `assets/mote/renders/browser-011-visor-{hero-sanctuary,front-turnaround,back-turnaround,face-wonder,gallery-delight,sanctuary-wink-wave,mobile-wave}.png`
