# Next Production Task

1. **Synchronize Local Commits to GitHub**: Attach `nativesequence/mote` to project resources (or run from an environment with push scope) and execute `git push origin rebirth/m2-the-explorer` to synchronize Revisions `009`, `010-robot`, and Phase 4 rigged/runtime deliverables + Git LFS assets.
2. **Optional Phase 5 — Things Unimagined Production Embedding**:
   - Embed `public/models/mote-m2.glb` + `src/mote/{M2GlbLoader,M2Organism,M2CosmicEffects,BehaviorEngine}.js` into the Things Unimagined interactive canvas when ready for public launch.
   - Optional WebGPU TSL node-material path (`three/webgpu` is already bundled in `three@0.187.0` and `webgpuAvailable` is probed live) alongside the verified WebGL2 ACES Filmic + HalfFloat Bloom renderer.
   - Optional further LOD / Meshopt + KTX2/Draco compression pass if an ultra-light mobile bundle (`< 4 MB`) is needed for slow mobile connections.
