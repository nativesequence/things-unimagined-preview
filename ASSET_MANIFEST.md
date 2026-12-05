# Asset inventory

The user designates MOTE as original Things Unimagined IP. No third-party redistribution license has been established for its artwork. Rebirth original supplied directly by the project owner in this session. Retrieve through git clone.

| Asset | Source and use |
|---|---|
| references/original/M2-Rebirth.jpg | Locked user-supplied 1280 × 960 JPEG, SHA-256 d93b69d4b8a8847489022532aaa5355e3bc987a03222c2cae1ad14857f626a54 |
| docs/reference/MOTE_M2_SHEET.png | Superseded 1448 × 1086 earlier concept, SHA-256 ddbf33105cd1b0684b531fe8c03b4d1f655731f09109c0dbb6382a31cdc5a955 |
| docs/reference/turnaround/*.png | Six inherited derivative plates from the archived source, from the earlier design. Historical evidence only. |
| references/detail-studies/*.png | Unaltered pixel crops. All rectangles and names are in production/references.py. |
| references/proportion-guides/front-landmarks.png | Measured front-study landmarks, derived by the same script. |
| src/, scripts/, package-lock.json | Historical browser infrastructure, Three.js and Vite dependencies pinned in lockfile. Rejected stand-in is historical only. |
| assets/mote/source/M2-anatomy-*.blend | Versioned editable Blender studies, Git LFS, original project geometry generated with production/face_study.py at the respective Git revision. |
| assets/mote/renders/*.png | Offline Cycles evidence saved directly from the numbered source. Camera names and reproduction commands in ASSET_PIPELINE.md. |
| assets/mote/comparisons/*.png | Contact sheets of locked crop and actual render via production/compare.py. |
| production/assets.sha256 | Exact per-file integrity ledger for all rebirth art, native sources and outputs. |
| assets/mote/exports/diagnostics/M2-anatomy-004.glb | Geometry interchange test, reimported in Blender. No runtime or cinematic approval. Native source and shaders in the corresponding .blend. |
| production/facial_groom.py, production/hood_fit.py | Authored editable fibers and removable violet cowl silhouette fitting. Their geometry and materials are also embedded in the native scene. |
| references/original/M2-Rebirth-1448.png | The same locked sheet as supplied by the owner on 2026-12-04 at 1448 × 1086 lossless PNG, SHA-256 63a82cb6e8ee6144431c0c691d4cb0ab5aa3f0933f140981c373cbd6a587e477. Mean absolute difference against the 1280 × 960 JPEG after resampling is 3.6/255, so it is the same artwork at higher resolution. Use it for close study; JPEG pixel coordinates in production/references.py remain valid for the JPEG only. |
| assets/mote/renders/006-audit-sheet.png | Six-camera independent audit of revision 006 with denoising, rendered during recovery. |
| production/m2/*.py | Authoritative modular Blender 4.3.2 full-character production suite (`textures.py`, `materials.py`, `anatomy.py`, `costume.py`, `studio.py`, `build_master.py`, `compare_sheets.py`, `verify_glb.py`, `checkpoint_m2.py`). |
| assets/mote/textures/*.png | 13 deterministic 1K/2K source textures (radial iris stroma, hood & cloak velvet embroidery albedo/mask/bump, starry cloak lining, spiral galaxy torso, cosmic goggle lens, ink star-map parchment, leather grain & fabric weave bump). Also packed inside `.blend` masters. |
| assets/mote/source/M2-master-007.blend, 008*.blend | Iterative full-character editable Blender studies preserved in Git LFS. |
| assets/mote/source/M2-master-009.blend | Authoritative editable static master (neutral standing turnaround, 106 meshes across 10 collections, `Gentle_Turnaround_Smile` shape key, all textures packed, Git LFS). |
| assets/mote/source/M2-master-009-hero.blend | Authoritative editable cinematic hero pose master (same geometry with raised left arm, wonder gaze, and toggleable `09_Hero_Props` discovery orb, Git LFS). |
| assets/mote/exports/M2-master-009-preliminary.glb | Preliminary high-resolution portable GLB export (Git LFS, 27.19 MB, verified via clean Blender 4.3.2 reimport: 106 meshes, 35 materials, 861,028 polys). Native `.blend` remains authoritative; runtime decimation/baking occurs in Phase 4 after approval. |
| assets/mote/renders/007-*.png, 008-*.png, 009-*.png | Cycles CPU + OpenImageDenoise neutral 5-angle turnarounds, facial close-ups, and cinematic hero renders. |
| assets/mote/comparisons/007-*.png, 008-*.png, 009-*.png | Direct side-by-side comparison boards against the locked 1448 px concept sheet (`turnaround-comparison`, `face-comparison`, `cinematic-hero-comparison`). |

