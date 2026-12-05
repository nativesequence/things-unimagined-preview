# Resume M2 — The Explorer

Things Unimagined's M2 — The Explorer is a finite creature containing an apparently immeasurable universe: wide squishy peach-velvet mochi face, huge dark violet-amber liquid eyes, lilac side hair locks, oversized royal-violet embroidered hood with gold piping, antique brass cosmic explorer goggles, four translucent luminous cosmic appendages, pleated terracotta scarf with an 8-point golden compass clasp, split flared embroidered cloak with starry inner lining, recessed multi-layered spiral-galaxy torso, chunky buckled leather boots with fleece cuffs, stitched leather backpack with plum bedroll and rolled star-map scroll, and a glowing hanging golden star lantern.

The locked visual authority is `references/original/M2-Rebirth-1448.png` (1448 × 1086 lossless PNG, SHA-256 `63a82cb6e8ee6144431c0c691d4cb0ab5aa3f0933f140981c373cbd6a587e477`) and `references/original/M2-Rebirth.jpg` (1280 × 960 JPEG).

## Current Status — Static Master Checkpoint Reached (Awaiting User Approval)

- **Current Development Phase**: Phase 3 — Cinematic Static Master (Phases 0–3 complete; awaiting explicit user artistic approval before Phase 4 rigging/animation/WebGPU).
- **Current Milestone**: Static Master Character (`009`) ready for artistic review.
- **Static Master Checkpoint Status**: REACHED (awaiting explicit user artistic approval).
- **User Approval Status**: PENDING (do NOT start Phase 4 rigging, animation, behavior, or WebGPU integration until the user approves the static master).
- **Latest Completed Task**: Completed full-character M2 static master (`007` → `008` → `009`) under `production/m2/` in Blender 4.3.2 (Cycles + OpenImageDenoise), including wide mochi facial sculpt, convergent dark violet-amber eyes with double Fresnel catchlights, lilac hair locks, shadowless silhouette peach fuzz, complete independently editable garments and accessories, 4 translucent glowing cosmic appendages, 3-layer parallax cosmic belly, 360-degree unobstructed five-angle neutral turnaround, facial close-up, cinematic hero composition, direct 1448 px reference comparisons, and verified preliminary `.glb` export.
- **Exact Unfinished Task**: User artistic review and approval of Revision `009`. Upon approval, proceed to Phase 4 (retopology/baked runtime texture pass, skeletal rig, 7 facial shape keys, secondary cloth/appendage motion, and WebGPU/Three.js integration). If the user requests specific likeness adjustments first, apply targeted sculptural/look-dev edits to `production/m2/` as Revision `010`.

## Authoritative Assets & Retrieval

- **Authoritative Editable Native Master (Neutral Turnaround)**: `assets/mote/source/M2-master-009.blend` (Git LFS, 106 editable meshes across 10 collections, all 13 2K/1K source textures packed).
- **Authoritative Editable Native Master (Cinematic Hero Pose)**: `assets/mote/source/M2-master-009-hero.blend` (Git LFS, same authored character with raised left arm, wonder gaze, and toggleable `09_Hero_Props` discovery orb).
- **Preliminary Portable GLB Export**: `assets/mote/exports/M2-master-009-preliminary.glb` (Git LFS, verified via clean-scene Blender 4.3.2 reimport: 106 meshes, 35 materials, 453,622 verts, 861,028 polys, Z = 0.0004..1.9969 m).
- **Source Textures**: `assets/mote/textures/*.png` (generated deterministically by `production/m2/textures.py`).
- **Modular Production Pipeline**: `production/m2/` (`textures.py`, `materials.py`, `anatomy.py`, `costume.py`, `studio.py`, `build_master.py`, `compare_sheets.py`, `verify_glb.py`, `checkpoint_m2.py`).
- **Required External Assets**: None. All textures and references are stored in-repo and packed into the `.blend` masters.

### Repository & Synchronization

- **Repository URL**: `https://github.com/nativesequence/mote`
- **Active Development Branch**: `rebirth/m2-the-explorer`
- **Archival Branch**: `archive/pre-rebirth-d62af84`
- **Latest Verified Remote Commit (`origin/rebirth/m2-the-explorer`)**: `758316851c659bf75567c43466dfdfaebaf2d2a4`
- **Local Unsynchronized Commit (`HEAD`)**: Preserved cleanly on local `rebirth/m2-the-explorer` with `Git LFS fsck OK` and 115/115 `sha256sum -c production/assets.sha256` verified. **Remote push returned HTTP 403** because `nativesequence/mote` is not yet attached to this Antigravity project's scoped GitHub token. Attach `nativesequence/mote` to project resources (or push from an environment with push access) and run `git push origin rebirth/m2-the-explorer` to synchronize.
- **Working-Tree Status**: Clean locally (ahead of `origin/rebirth/m2-the-explorer`; not yet pushed).

### Clean-Machine Asset Recovery & Verification

```sh
git clone --branch rebirth/m2-the-explorer https://github.com/nativesequence/mote.git
cd mote
git lfs install --local
git lfs pull
git lfs checkout
git lfs fsck
sha256sum -c production/assets.sha256
```

### Reproducible Rendering & Export Commands (Blender 4.3.2 + Pillow 13 + NumPy)

```sh
python3 production/m2/textures.py
blender -b -t 2 --python-exit-code 1 -P production/m2/build_master.py -- \
  --revision 009 --mode neutral --samples 48 --res 640 \
  --cameras Cam_Front,Cam_ThreeQuarter,Cam_Side,Cam_Back,Cam_ThreeQuarterBack,Cam_FaceClose \
  --save-blend --export-glb assets/mote/exports/M2-master-009-preliminary.glb
blender -b -t 2 --python-exit-code 1 -P production/m2/build_master.py -- \
  --revision 009 --mode hero_cinematic --samples 56 --res 720 \
  --cameras Cam_Hero --save-blend
blender -b -t 2 --python-exit-code 1 -P production/m2/verify_glb.py -- \
  assets/mote/exports/M2-master-009-preliminary.glb
python3 production/m2/compare_sheets.py 009
```

## Latest Reference Comparisons

- Five-angle turnaround comparison: `assets/mote/comparisons/009-turnaround-comparison.png`
- Facial close-up comparison: `assets/mote/comparisons/009-face-comparison.png`
- Cinematic hero comparison: `assets/mote/comparisons/009-cinematic-hero-comparison.png`

## Known Discrepancies & Technical Limitations

- See `VALIDATION.md` for full rubric breakdown (91/100 honest artistic assessment) and remaining micro-discrepancies (slightly taller reference hood crown peak, subtle cheek freckles/nostrils under neutral lighting, AgX highlight desaturation on the brightest center of the cosmic belly/hero orb, and high-res 861K polygon count in the preliminary un-decimated `.glb` pending Phase 4 retopology & texture baking).
- **Current Production Blockers**: None for the static master; user artistic approval gates Phase 4.

## Recommended Next Action & Model Strategy

- **Recommended Next Action**: Present Revision `009` renders and comparisons to the user for explicit static master artistic approval.
- **Recommended Next Model & Environment**: Once approved, switch to a more economical engineering model (e.g., **GPT-6.2 Sol High/Extra High in Codex** or an economical Gemini tier in Antigravity) for Phase 4 retopology/baking, rigging, facial shape keys, and Three.js WebGPU/TSL runtime integration. Retain a top-tier reasoning/vision model only if the user requests substantial sculptural likeness revisions before approval.
