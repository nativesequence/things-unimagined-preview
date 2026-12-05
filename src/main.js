import * as THREE from 'three';
import './style.css';
import { resolveRuntimeConfig } from './engine/QualityTier.js';
import { SceneManager } from './engine/SceneManager.js';
import { CameraRig } from './engine/CameraRig.js';
import { M2Organism } from './mote/M2Organism.js';
import { CosmicAudio } from './audio/CosmicAudio.js';
import { MuseumControls } from './ui/MuseumControls.js';

function boot() {
  const canvas = document.getElementById('mote-canvas');
  const fallback = document.getElementById('webgl-fallback');
  const config = resolveRuntimeConfig();

  let sceneMgr;
  try {
    sceneMgr = new SceneManager(canvas, config);
  } catch (err) {
    console.error('[Project MOTE M2] Failed to initialize WebGL2 renderer:', err);
    fallback.hidden = false;
    return;
  }

  const cameraRig = new CameraRig(sceneMgr.camera, canvas);
  const mote = new M2Organism();
  const audio = new CosmicAudio();

  mote.behavior.setExpression(config.expression);
  mote.behavior.setCalm(config.calm);
  mote.setLiveFxEnabled(config.fx);

  const initialEnv = sceneMgr.setEnvironment(config.env);
  mote.setBackdropDarkness(initialEnv.darkMode);

  sceneMgr.scene.add(mote.root);

  function renderFrozenStep() {
    mote.behavior.blinkTimer = 9.0;
    mote.behavior.blinkPhase = -1;
    mote.behavior.autoBlink = 0;
    for (let i = 0; i < 18; i++) {
      mote.behavior.blinkTimer = 9.0;
      mote.update(0.12, 0.0, sceneMgr.camera);
    }
    sceneMgr.updateShadowForHeight(mote.rig.position.y);
    sceneMgr.render();
    controls.updateDiagnostics(60, sceneMgr.sceneStats);
  }

  // Show subtle return breadcrumb when embedded inside Things Unimagined Preview
  const returnLink = document.getElementById('museum-return');
  if (
    returnLink &&
    (window.location.pathname.includes('/things-unimagined-preview/') ||
      new URLSearchParams(window.location.search).get('from') === 'museum')
  ) {
    returnLink.hidden = false;
  }

  const controls = new MuseumControls({
    initialExpression: config.expression,
    initialEnv: config.env,
    initialCalm: config.calm,
    initialFx: config.fx,
    initialDebug: config.debug,
    tier: config.tier,
    onExpressionChange: (id) => {
      mote.behavior.setExpression(id);
      if (config.freeze) renderFrozenStep();
    },
    onCameraPreset: (presetId) => {
      cameraRig.flyToPreset(presetId);
    },
    onSpinToggle: (enabled) => {
      mote.setTurntable(enabled);
    },
    onEnvChange: (envId) => {
      const env = sceneMgr.setEnvironment(envId);
      mote.setBackdropDarkness(env.darkMode);
      if (config.freeze) renderFrozenStep();
    },
    onGlbFileSelected: async (file) => {
      try {
        await mote.loadGlbFile(file);
        controls.setAssetStatus(mote.getAssetStatus());
        mote.emitInteractionBurst(new THREE.Vector3(0, 1.0, 0.2), 28, 1.1);
        audio.playJoyChime(0.8);
        if (config.freeze) renderFrozenStep();
      } catch (err) {
        console.error('[Project MOTE M2] Failed to load dropped .glb:', err);
      }
    },
    onCyclePose: () => {
      const clip = mote.cyclePoseClip();
      if (clip) audio.playPoseChime();
      if (config.freeze) renderFrozenStep();
      return clip;
    },
    onRotateGlb: () => {
      mote.rotateGlbQuarterTurn();
      if (config.freeze) renderFrozenStep();
    },
    onFxToggle: (enabled) => {
      mote.setLiveFxEnabled(enabled);
      if (config.freeze) renderFrozenStep();
    },
    onSoundToggle: () => audio.toggle(),
    onCalmToggle: (calm) => mote.behavior.setCalm(calm),
  });

  controls.setAssetStatus(mote.getAssetStatus());

  // Automatically mount canonical bundled rigged robot master (`public/models/mote-m2.glb`) when present
  const readyPromise = mote.tryAutoLoadBundledGlb('./models/mote-m2.glb').then((asset) => {
    if (asset) {
      controls.setAssetStatus(mote.getAssetStatus());
      if (config.freeze) renderFrozenStep();
    }
    return mote.getAssetStatus();
  });

  // Programmatic handle for automated verification & future Things Unimagined embedding
  window.__projectMote = {
    readyPromise,
    setExpression: (id) => {
      controls.setActiveExpression(id);
      mote.behavior.setExpression(id);
      if (config.freeze) renderFrozenStep();
    },
    setPose: (clipName) => {
      mote.manualPoseClip = clipName;
      mote.setAnimationClip(clipName, 0.0);
      controls.setPoseLabel(clipName);
      if (config.freeze) renderFrozenStep();
    },
    setEnvironment: (id) => {
      controls.setActiveEnv(id);
      const env = sceneMgr.setEnvironment(id);
      mote.setBackdropDarkness(env.darkMode);
      if (config.freeze) renderFrozenStep();
    },
    snapCamera: (presetId) => {
      controls.setActiveCamera(presetId);
      cameraRig.snapToPreset(presetId);
      if (config.freeze) renderFrozenStep();
    },
    triggerJoy: () => {
      mote.behavior.triggerJoyHop();
      mote.emitInteractionBurst(null, 24, 1.0);
      audio.playJoyChime(0.8);
      if (config.freeze) renderFrozenStep();
    },
    toggleChrome: () => controls.toggleChrome(),
    renderNow: () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => {
          if (config.freeze) {
            sceneMgr.render();
          }
          requestAnimationFrame(() => resolve(true));
        });
      }),
    getStats: () => ({
      expression: mote.behavior.expressionId,
      env: sceneMgr.envId,
      tier: config.tier,
      renderer: sceneMgr.rendererLabel,
      webgpuAvailable: Boolean(navigator.gpu),
      webgpuStatus: sceneMgr.webgpuStatus,
      asset: mote.getAssetStatus(),
      calls: sceneMgr.sceneStats.calls,
      triangles: sceneMgr.sceneStats.triangles,
    }),
  };

  // Pointer raycasting for tactile petting, gaze tracking, and joyful click chimes
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0 };
  let lastPetEmit = 0;

  function updatePointerCoords(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  canvas.addEventListener('pointermove', (e) => {
    updatePointerCoords(e);
    mote.behavior.setPointer(pointer.x, pointer.y, true);

    raycaster.setFromCamera(pointer, sceneMgr.camera);
    const hits = raycaster.intersectObjects(mote.hitTargets, false);
    const hovering = hits.length > 0;
    canvas.classList.toggle('is-hovering', hovering);

    if (hovering && e.buttons === 0) {
      const speed = Math.hypot(e.movementX || 0, e.movementY || 0);
      if (speed > 2.5) {
        mote.behavior.registerPet(Math.min(0.14, speed * 0.004));
        const now = performance.now();
        if (now - lastPetEmit > 140) {
          lastPetEmit = now;
          mote.emitInteractionBurst(hits[0].point, 4, 0.55);
          audio.playPetSparkle();
          controls.fadeHint();
        }
      }
    }
  });

  canvas.addEventListener('pointerleave', () => {
    mote.behavior.setPointer(0, 0, false);
    canvas.classList.remove('is-hovering');
  });

  canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    controls.fadeHint();
  });

  canvas.addEventListener('pointerup', (e) => {
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moved > 8) return;

    updatePointerCoords(e);
    raycaster.setFromCamera(pointer, sceneMgr.camera);
    const hits = raycaster.intersectObjects(mote.hitTargets, false);
    if (hits.length > 0) {
      mote.behavior.triggerJoyHop();
      mote.emitInteractionBurst(hits[0].point, 24, 1.05);
      audio.playJoyChime();
    }
  });

  window.addEventListener('resize', () => {
    sceneMgr.resize(window.innerWidth, window.innerHeight);
    if (config.freeze) renderFrozenStep();
  });

  let lastTime = performance.now();
  let elapsed = 0;
  let fpsFrames = 0;
  let fpsAccum = 0;
  let currentFps = 60;

  function tick(now) {
    requestAnimationFrame(tick);
    const rawDt = (now - lastTime) * 0.001;
    lastTime = now;
    const dt = Math.max(0, Math.min(rawDt, 0.05));
    elapsed += dt;

    const audioEnergy = audio.getEnergy(dt);
    cameraRig.update(dt);
    mote.update(dt, elapsed, sceneMgr.camera, audioEnergy);
    sceneMgr.updateShadowForHeight(mote.rig.position.y);
    sceneMgr.render();

    fpsFrames++;
    fpsAccum += rawDt;
    if (fpsAccum >= 0.5) {
      currentFps = fpsFrames / fpsAccum;
      controls.updateDiagnostics(currentFps, sceneMgr.sceneStats);
      fpsFrames = 0;
      fpsAccum = 0;
    }
  }

  if (config.freeze) {
    renderFrozenStep();
  } else {
    mote.update(0.016, 0.0, sceneMgr.camera, 0);
    sceneMgr.render();
    controls.updateDiagnostics(60, sceneMgr.sceneStats);
    requestAnimationFrame(tick);
  }
}

boot();
