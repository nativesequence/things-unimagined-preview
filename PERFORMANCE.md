# PERFORMANCE

## Phase 4 / 5 Real-Time Runtime Budgets & Measured Telemetry (`010-robot-web-v2`)

Measured across the full compression & verification pipeline (`production/m2/build_phase4_rig.py` → `production/m2/optimize_web_glb.py` → `production/m2/verify_glb.py` → `npm run verify` in Headless Chrome ANGLE SwiftShader WebGL2):

| Metric | Preliminary Static GLB (`010-robot`) | Uncompressed Runtime GLB (`010-robot-runtime`) | Compressed Web/Mobile GLB (`010-robot-web`) | Total Savings |
|---|---:|---:|---:|---|
| **GLB File Size** | `32.65 MB` | `13.76 MB` (`14,423,992` B) | **`2.95 MB`** (`3,088,028` B) | **-91.0%** vs static / **-78.6%** vs runtime |
| **Texture Payload** | `6.50 MB` (2K PNGs) | `6.50 MB` (15 PNGs) | **`~0.95 MB`** (1K max `EXT_texture_webp`) | **-85%** with zero visible loss |
| **Geometry & Rig** | `1,236,092` polys / `231` meshes | `182,350` polys / `104` meshes | **`182,350` polys / `104` meshes** (`KHR_draco_mesh_compression`) | **-85.2%** polys, **-55.0%** meshes |
| **Materials** | `39` | `39` | **`39`** (`M2_*` semantic PBR + ORM + emissive) | 100% preserved |
| **Skeletal Armature** | `0` bones | `26` bones | **`26` bones (`M2_Armature`)** | Full articulated robot + cloak/lantern/appendages |
| **Facial Morphs** | `1` static key | `7` morphs | **`7` synchronized morphs** | `blink_L/R`, `squint_L/R`, `mouth_close`, `mouth_o`, `smile_wide` |
| **Embedded Animations** | `0` clips | `6` clips | **`6` loopable NLA clips** | `Idle_Explorer`, `Discovery_Wonder`, `Greeting_Wave`, `Inspect_Scan`, `Spin_Twirl`, `Joy_Celebrate` |
| **External CDN Calls** | — | — | **`0`** (self-hosted `./draco/` `188 KB` WASM) | Works offline & on GitHub Pages |
| **Chrome Desktop (`1080×1080`)** | — | — | `237` calls / `363.5k` tris / `0` errors | 6/6 views (`549 KB`–`980 KB`) + 4/4 live frames (`~694 KB`) |
| **Chrome Mobile (`390×844 @2x`)** | — | — | `233` calls / `362.7k` tris / `0` errors | Portrait-adaptive FOV + zero HUD overlap (`741 KB`) |
| **WebGPU Readiness** | — | — | `navigator.gpu` + `requestAdapter()` probed; `three/webgpu` lazy-chunked | Seamless automatic WebGL2 fallback on non-adapter hosts |
