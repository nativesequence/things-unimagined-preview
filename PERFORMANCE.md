# PERFORMANCE

## Revision `011-visor` Real-Time Runtime Budgets & Measured Telemetry (`011-visor-web-v1`, Current Canonical)

Measured across the full Blender → Draco+WebP → Chrome verification pipeline (`production/m2/build_phase4_rig.py --variant robot_visor` → `production/m2/optimize_web_glb.py` → `production/m2/verify_glb.py` → `npm run verify` in Headless Chrome ANGLE SwiftShader WebGL2):

| Metric | Preserved `010-robot-web` | Uncompressed Runtime GLB (`011-visor-runtime`) | Compressed Web/Mobile GLB (`011-visor-web`) | Savings vs `011-runtime` / `010-web` |
|---|---:|---:|---:|---|
| **GLB File Size** | `2.95 MB` (`3,088,028` B) | `12.51 MB` (`13,116,612` B) | **`2.20 MB`** (`2,305,356` B) | **-82.4%** vs runtime / **-25.3%** vs `010-robot-web` |
| **Texture Payload** | `~0.95 MB` (`EXT_texture_webp`) | `~6.1 MB` (PNGs) | **`~0.85 MB`** (`1K` max `EXT_texture_webp`) | Live GPU SDF visor eliminates multi-frame face sprite sheets |
| **Geometry & Rig** | `182,350` polys / `104` meshes | `177,284` polys / `92` meshes | **`177,284` polys / `92` meshes** (`KHR_draco_mesh_compression`) | Cleaner silhouette, `-12` meshes, `-5k` polys vs `010-robot` |
| **Materials** | `39` | `31` | **`31`** (`M2_*` semantic PBR + ORM + emissive + visor) | `-8` materials, lower shader bind overhead |
| **Skeletal Armature** | `26` bones | `26` bones | **`26` bones (`M2_Armature`)** | Full articulated robot + visor head + cloak/lantern/appendages |
| **Facial Animation** | `7` sculpted morphs | `60 FPS` GPU SDF Visor | **`60 FPS` Procedural GPU OLED Visor (`visorFace.js`)** | All 7 moods, cursor gaze shift, blink, stardust, audio resonance |
| **Embedded Animations** | `6` clips | `6` clips | **`6` loopable NLA clips** | `Idle_Explorer`, `Discovery_Wonder`, `Greeting_Wave`, `Inspect_Scan`, `Spin_Twirl`, `Joy_Celebrate` |
| **External CDN Calls** | `0` | — | **`0`** (self-hosted `./draco/` `188 KB` WASM) | Works 100% offline & on GitHub Pages |
| **Chrome Desktop (`1080×1080`)** | `237` calls / `363.5k` tris | — | **`210` calls / `352.6k` tris / `0` errors** | `-27` draw calls; 6/6 views (`550 KB`–`932 KB`) + 4/4 live frames (`~680 KB`) |
| **Chrome Mobile (`390×844 @2x`)** | `233` calls / `362.7k` tris | — | **`206` calls / `351.7k` tris / `0` errors** | Portrait-adaptive FOV (`34°→48°`) + zero HUD overlap (`724 KB`) |
| **WebGPU Readiness** | `navigator.gpu` probed | — | `navigator.gpu` + `requestAdapter()` probed; `three/webgpu` lazy-chunked | Seamless automatic WebGL2 ACES Filmic + HalfFloat Bloom fallback |

## Historical Baseline (`010-robot-web-v2`, Preserved Untouched)
- Static GLB `32.65 MB` (`1,236,092` polys / `231` meshes) → Runtime GLB `13.76 MB` (`182,350` polys / `104` meshes) → Compressed Web GLB `2.95 MB` (`3,088,028` B, `26` bones, `7` morphs, `6` clips).
