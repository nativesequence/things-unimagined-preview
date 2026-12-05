# PERFORMANCE

## Phase 4 Real-Time Runtime Budgets & Measured Telemetry (`010-robot-rigged`)

Measured on `public/models/mote-m2.glb` (`assets/mote/exports/M2-master-010-robot-runtime.glb`) built by `production/m2/build_phase4_rig.py` and verified by `production/m2/verify_glb.py` + `npm run verify` (Headless Chrome ANGLE SwiftShader WebGL2, 1080×1080 viewport, High tier):

| Metric | Preliminary Static GLB (`010-robot`) | Phase 4 Runtime GLB (`010-robot-runtime`) | Reduction / Notes |
|---|---:|---:|---|
| GLB File Size | `32.65 MB` | **`13.64 MB`** (`14,303,764` bytes) | **-58.2%** (textures embedded, lossless PNG ORM/normal/albedo) |
| Polygon / Triangle Count (GLB) | `1,236,092` polys | **`182,350` polys** (`182,270` tris in Three.js) | **-85.2%** silhouette-preserving optimization |
| Mesh Object Count | `231` meshes | **`104` meshes** (`107` incl. live FX) | **-55.0%** same-bone/same-material merges |
| Materials | `39` | `39` | Full semantic `M2_*` PBR + ORM + emissive fidelity |
| Skeletal Armature | Static (0 bones) | **`26` bones** (`M2_Armature`) | Full upper/lower body, eyes, brows, appendages, cloak skirt, lantern |
| Facial Morph Targets | 1 static smile key | **`7` sculpted morphs** across 5 meshes | `blink_L/R`, `squint_L/R`, `mouth_close`, `mouth_o`, `smile_wide` |
| Embedded Animations | 0 | **`3` loopable NLA clips** | `Idle_Explorer`, `Discovery_Wonder`, `Joy_Celebrate` |
| Blender 4.3.2 Clean Reimport | `3.16 s` | **`0.98 s`** | **3.2× faster** clean load |
| Browser Draw Calls (High Tier) | — | `237` (full hero) / `96` (face close-up) | ACES Filmic + HalfFloat Bloom (`UnrealBloomPass` + FP16 NaN firewall) |
| Production Vite Bundle | — | `211.9 kB` app (`60.6 kB` gzip) + `608.9 kB` Three.js (`153.3 kB` gzip) | Zero runtime errors, `webgpuAvailable: true` detected |

## Offline Cycles CPU Benchmarks (Blender 4.3.2 + OpenImageDenoise)

- Neutral Turnaround (640 px, 40 samples, OIDN): ~25–35 s/frame on CPU.
- Cinematic Hero (720 px, 52 samples, OIDN): ~48 s/frame on CPU.
- Phase 4 7-Expression Proof Sheet (7 × 420 px, 28 samples, OIDN) + Rig Pose Test (640 px, 36 samples, OIDN): ~110 s total.
