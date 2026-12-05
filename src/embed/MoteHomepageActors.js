import * as THREE from 'three';
import { M2Organism } from '../mote/M2Organism.js';
import { CosmicAudio } from '../audio/CosmicAudio.js';

const DEFAULT_GLB_URL = '/exhibitions/mote/models/mote-m2.glb';
const DEFAULT_DRACO_PATH = '/exhibitions/mote/draco/';

const EMOTION_CYCLE = [
  { expr: 'joy', pose: 'Greeting_Wave' },
  { expr: 'delight', pose: 'Joy_Celebrate' },
  { expr: 'wonder', pose: 'Discovery_Wonder' },
  { expr: 'wink', pose: 'Greeting_Wave' },
  { expr: 'curiosity', pose: 'Inspect_Scan' },
  { expr: 'surprise', pose: 'Spin_Twirl' },
  { expr: 'thinking', pose: 'Idle_Explorer' },
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

function createTransparentStage(canvas, { fov = 36, maxDpr = 1.75 } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 80);

  // Instant zero-hitch 5-light Pixar studio rig (keeps ceramic armor, brass rings & obsidian visor gleaming with 0ms PMREM stall!)
  const hemi = new THREE.HemisphereLight(0xe4dcff, 0x3a2654, 1.35);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff1dc, 2.55);
  key.position.set(2.8, 4.6, 5.2);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xb89cff, 1.85);
  rim.position.set(-3.6, 2.4, -3.0);
  scene.add(rim);

  const glint = new THREE.DirectionalLight(0xffffff, 1.15);
  glint.position.set(-1.6, 3.8, 4.4);
  scene.add(glint);

  const fill = new THREE.PointLight(0xffb86c, 1.85, 18, 1.4);
  fill.position.set(-2.2, -0.8, 3.4);
  scene.add(fill);

  return { renderer, scene, camera, lights: { hemi, key, rim, glint, fill } };
}

function createMoteInstance(glbUrl, dracoPath) {
  const mote = new M2Organism();
  // Ensure Draco WASM always resolves cleanly from any homepage route
  if (mote.glbLoader?.dracoLoader) {
    mote.glbLoader.dracoLoader.setDecoderPath(dracoPath);
  }
  const loadPromise = mote.tryAutoLoadBundledGlb(glbUrl).then((asset) => {
    // Never fall back to procedural stand-in on homepage embeds
    if (!asset) {
      mote.standIn.root.visible = false;
    }
    return asset;
  });
  return { mote, loadPromise };
}

// ============================================================================
// 1. TESSERACT FREE-FALL ACTOR (real 3D aerodynamic & zero-G physics after shatter)
// ============================================================================
export function mountTesseractMote({
  canvas,
  getState,
  calm,
  glbUrl = DEFAULT_GLB_URL,
  dracoPath = DEFAULT_DRACO_PATH,
} = {}) {
  if (!canvas || !getState) return null;

  let stage;
  try {
    stage = createTransparentStage(canvas, { fov: 54, maxDpr: 1.5 });
  } catch (err) {
    console.warn('[mote-tesseract] WebGL2 unavailable:', err);
    return null;
  }

  const { renderer, scene, camera, lights } = stage;
  camera.position.set(0, 0, 0);

  const holder = new THREE.Group();
  const spinNode = new THREE.Group();
  holder.add(spinNode);
  scene.add(holder);

  const { mote, loadPromise } = createMoteInstance(glbUrl, dracoPath);
  // Center MOTE around her torso center of mass (y ~ 0.92) so 3D zero-G tumbles rotate naturally!
  mote.root.position.set(0, -0.92, 0);
  mote.root.scale.setScalar(0.74);
  spinNode.add(mote.root);

  let ready = false;
  loadPromise.then((asset) => {
    ready = Boolean(asset);
    if (ready) {
      mote.setAnimationClip('Discovery_Wonder', 0.0);
      mote.behavior.setExpression('surprise');
    }
  });

  // Real 3D rigid-body free-fall physics state
  const phys = {
    launched: false,
    pos: new THREE.Vector3(0.35, 1.55, -1.6),
    vel: new THREE.Vector3(-0.6, -1.8, -5.2),
    quat: new THREE.Quaternion(),
    angVel: new THREE.Vector3(1.6, 2.2, -1.1),
    prevTr: 0,
    age: 0,
  };
  const tmpAxis = new THREE.Vector3();
  const tmpQ = new THREE.Quaternion();
  const tmpColor1 = new THREE.Color();
  const tmpColor2 = new THREE.Color();
  const homePos = new THREE.Vector3();

  let W = 0, H = 0, running = false, disposed = false, rafId = 0, lastNow = 0;

  function resize() {
    const rc = canvas.getBoundingClientRect();
    const w = Math.max(2, Math.round(rc.width));
    const h = Math.max(2, Math.round(rc.height));
    if (w !== W || h !== H) {
      W = w;
      H = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function resetLaunch(tr, aspect) {
    phys.launched = true;
    phys.age = 0;
    const xSign = Math.random() < 0.5 ? 1 : -1;
    const xSpread = Math.min(0.85, 0.45 * aspect);
    phys.pos.set(xSign * xSpread, 1.35, -1.85);
    phys.vel.set(-xSign * 1.15, -2.05, -4.8);
    phys.quat.setFromEuler(new THREE.Euler(0.35, -xSign * 0.55, xSign * 0.28));
    phys.angVel.set(1.9, xSign * 2.7, -xSign * 1.5);
    phys.prevTr = tr;
    if (ready) {
      mote.behavior.setExpression('surprise');
      mote.setAnimationClip('Discovery_Wonder', 0.22);
      mote.emitInteractionBurst(new THREE.Vector3(0, 0.9, 0.1), 22, 1.15);
    }
  }

  function stepPhysics(dt, st) {
    const h = Math.min(Math.max(dt, 0.004), 0.04);
    phys.age += h;
    const aspect = camera.aspect || 1.5;
    const tr = clamp(st.tr || 0, 0, 1);
    const fly = clamp(st.fly || 0, 0, 1);
    const warp = clamp(st.warp || 0, 0, 1);
    const stepSpeed = clamp(st.step || 0, -18, 18);
    const dTr = (tr - phys.prevTr) / h;
    phys.prevTr = tr;

    // Trigger burst launch right as the black-hole glass shatters!
    if (!phys.launched || (tr < 0.04 && phys.age > 0.6)) {
      if (fly > 0.04) resetLaunch(tr, aspect);
      else return;
    }

    // Dynamic free-fall corridor attractor (drifts along a cinematic S-curve down the beam tunnel)
    const t = phys.age;
    const targetZ = -4.25 - 1.15 * smoothstep(0.08, 0.72, tr) + 0.65 * smoothstep(0.75, 0.98, tr);
    const swayX = Math.sin(t * 1.05 + tr * 5.2) * Math.min(1.05, 0.62 * aspect);
    const swayY = Math.cos(t * 0.85 + tr * 4.1) * 0.42 - 0.12;
    homePos.set(
      swayX + (st.mx || 0) * 0.55,
      swayY + (st.my || 0) * 0.35,
      targetZ
    );

    // Real aerodynamic forces: spring corridor draft + scroll-coupled inertial thrust + curl turbulence + quadratic drag
    const kSpring = 2.6 + warp * 1.8;
    const ax = (homePos.x - phys.pos.x) * kSpring + Math.sin(t * 2.7 + phys.pos.y) * 0.85;
    const ay = (homePos.y - phys.pos.y) * kSpring + Math.cos(t * 2.3 + phys.pos.x) * 0.75 - 0.45 * (1 - warp);
    const az = (homePos.z - phys.pos.z) * (3.1 + warp * 2.0) - clamp(dTr * 2.4 + stepSpeed * 0.14, -7.5, 7.5);

    phys.vel.x += ax * h;
    phys.vel.y += ay * h;
    phys.vel.z += az * h;

    // Quadratic aerodynamic drag + gentle linear viscosity
    const speed = phys.vel.length();
    const dragFactor = Math.exp(-(1.35 + speed * 0.18) * h);
    phys.vel.multiplyScalar(dragFactor);
    phys.pos.addScaledVector(phys.vel, h);

    // Keep safely inside the tunnel corridor walls
    const maxX = Math.min(1.85, 0.95 * aspect);
    const maxY = 1.05;
    if (Math.abs(phys.pos.x) > maxX) {
      phys.pos.x = Math.sign(phys.pos.x) * maxX;
      phys.vel.x *= -0.55;
      phys.angVel.z -= Math.sign(phys.pos.x) * 1.4;
    }
    if (Math.abs(phys.pos.y) > maxY) {
      phys.pos.y = Math.sign(phys.pos.y) * maxY;
      phys.vel.y *= -0.55;
      phys.angVel.x += Math.sign(phys.pos.y) * 1.2;
    }
    phys.pos.z = clamp(phys.pos.z, -7.4, -1.65);

    // Real 3D angular momentum + aerodynamic righting/vortex torque!
    // Pitch tilts into fall velocity; 4D warp adds an exhilarating zero-G spiral spin!
    const wantRoll = -phys.vel.x * 0.24 + Math.sin(t * 1.4) * 0.18;
    const wantPitch = clamp(phys.vel.y * 0.18 - 0.18 + Math.sin(t * 1.1) * 0.12, -0.65, 0.65);
    const wantYaw = Math.sin(t * 0.9) * 0.45 + (st.mx || 0) * 0.45;
    tmpQ.setFromEuler(new THREE.Euler(wantPitch, wantYaw, wantRoll));

    // Soft aerodynamic restoring torque toward expressive free-fall orientation (lets tumbles finish naturally!)
    const qErr = tmpQ.clone().multiply(phys.quat.clone().invert());
    if (qErr.w < 0) qErr.set(-qErr.x, -qErr.y, -qErr.z, -qErr.w);
    const restoreK = 3.2 * (1 - 0.5 * warp);
    phys.angVel.x += qErr.x * restoreK * h + (stepSpeed * 0.04) * h;
    phys.angVel.y += qErr.y * restoreK * h + warp * 3.8 * h;
    phys.angVel.z += qErr.z * restoreK * h - warp * 2.1 * h;

    const angDrag = Math.exp(-1.75 * h);
    phys.angVel.multiplyScalar(angDrag);

    const omega = phys.angVel.length();
    if (omega > 1e-4) {
      tmpAxis.copy(phys.angVel).divideScalar(omega);
      tmpQ.setFromAxisAngle(tmpAxis, omega * h);
      phys.quat.premultiply(tmpQ).normalize();
    }

    holder.position.copy(phys.pos);
    spinNode.quaternion.copy(phys.quat);

    // Dynamic emotional acting & skeletal clip transitions along the fall!
    if (ready) {
      if (fly < 0.48 || speed > 4.2) {
        mote.behavior.setExpression('surprise');
        mote.setAnimationClip('Discovery_Wonder', 0.35);
      } else if (warp > 0.25) {
        mote.behavior.setExpression('delight');
        mote.setAnimationClip(warp > 0.55 ? 'Spin_Twirl' : 'Joy_Celebrate', 0.45);
      } else if (tr > 0.44) {
        mote.behavior.setExpression('joy');
        mote.setAnimationClip('Joy_Celebrate', 0.5);
      } else {
        mote.behavior.setExpression('wonder');
        mote.setAnimationClip('Discovery_Wonder', 0.45);
      }

      // Feed inertial velocity & pointer gaze into MOTE's visor + secondary spring physics!
      mote.behavior.setPointer(clamp((st.mx || 0) * 1.4, -1, 1), clamp((st.my || 0) * 1.4, -1, 1));
      mote.springs.cloakPitch.impulse(-phys.vel.y * 0.08 * h * 60);
      mote.springs.lanternRoll.impulse(-phys.vel.x * 0.11 * h * 60);
      mote.update(h, t, camera, clamp(speed * 0.14 + warp * 0.45, 0, 1));
    }
  }

  function frame(now) {
    if (disposed) return;
    const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
    lastNow = now;

    const st = getState();
    const isCalm = Boolean(calm?.on);
    const active = Boolean(st && st.active && st.tesseract && !isCalm && ready);

    if (!active) {
      if (st && !st.tesseract) phys.launched = false;
      canvas.style.opacity = '0';
      if (st && st.active && !isCalm) {
        rafId = requestAnimationFrame(frame);
      } else {
        running = false;
      }
      return;
    }

    resize();
    camera.fov = st.fov || 56;
    camera.rotation.set((st.my || 0) * 0.05, -(st.mx || 0) * 0.07, 0);
    camera.updateProjectionMatrix();

    // Sync MOTE's lighting live to TesseractTunnel's Lusion color palette!
    if (st.c1 && st.c2) {
      tmpColor1.copy(st.c1);
      tmpColor2.copy(st.c2);
      lights.key.color.copy(tmpColor2).lerp(new THREE.Color(0xfff4e6), 0.52);
      lights.rim.color.copy(tmpColor1).lerp(new THREE.Color(0xd8b4fe), 0.4);
      lights.fill.color.copy(tmpColor2);
    }

    stepPhysics(dt, st);

    // Appear cleanly right after glass cracks/flies and dissolve cleanly into the Bone white flash!
    const enterAlpha = smoothstep(0.03, 0.18, st.fly || 0);
    const exitAlpha = 1.0 - smoothstep(0.62, 0.95, st.white || 0);
    const alpha = clamp(enterAlpha * exitAlpha, 0, 1);
    canvas.style.opacity = alpha.toFixed(3);

    if (alpha > 0.005) {
      renderer.render(scene, camera);
    }
    rafId = requestAnimationFrame(frame);
  }

  function wake() {
    if (disposed || running) return;
    running = true;
    lastNow = 0;
    rafId = requestAnimationFrame(frame);
  }

  return {
    wake,
    loadPromise,
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      renderer.dispose();
    },
  };
}

// ============================================================================
// 2. TATTOO STICKER FINALE INTERACTIVE MOTE (real physics, jumping, emotions & sticker collisions!)
// ============================================================================
export function mountFinaleMote({
  root,
  canvas,
  stickers,
  calm,
  sound,
  onVerb,
  glbUrl = DEFAULT_GLB_URL,
  dracoPath = DEFAULT_DRACO_PATH,
} = {}) {
  if (!root || !canvas) return null;

  const CAM_Z = 10;
  const FOV_DEG = 34;
  const TAN = Math.tan((FOV_DEG * Math.PI) / 360);

  let stage;
  try {
    stage = createTransparentStage(canvas, { fov: FOV_DEG, maxDpr: 1.75 });
  } catch (err) {
    console.warn('[mote-finale] WebGL2 unavailable:', err);
    return null;
  }

  const { renderer, scene, camera } = stage;
  camera.position.set(0, 0, CAM_Z);
  camera.lookAt(0, 0, 0);

  const bodyGroup = new THREE.Group();
  const tiltGroup = new THREE.Group();
  bodyGroup.add(tiltGroup);
  scene.add(bodyGroup);

  const { mote, loadPromise } = createMoteInstance(glbUrl, dracoPath);
  const audio = new CosmicAudio();
  const MOTE_SCALE = 0.86;
  // Offset so bodyGroup.position is at MOTE's boot soles (makes floor contact & squash-and-stretch 100% physically exact!)
  mote.root.position.set(0, 0, 0);
  mote.root.scale.setScalar(MOTE_SCALE);
  tiltGroup.add(mote.root);

  let ready = false;
  loadPromise.then((asset) => {
    ready = Boolean(asset);
    if (ready) {
      mote.setAnimationClip('Greeting_Wave', 0.0);
      mote.behavior.setExpression('joy');
      wake();
    }
  });

  // Coordinate helpers matching stickers.js 1:1
  let W = 1, H = 1, aspect = 1;
  const halfH = (z = 0) => (CAM_Z - z) * TAN;
  const halfW = (z = 0) => halfH(z) * aspect;
  const toWorld = (px, py, z = 0) => {
    const nx = (px / W) * 2 - 1;
    const ny = 1 - (py / H) * 2;
    return [nx * halfW(z), ny * halfH(z)];
  };
  const toScreen = (x, y, z = 0) => {
    const dz = CAM_Z - z;
    const k = (H / 2) / (dz * TAN);
    return [W / 2 + x * k, H / 2 - y * k, k];
  };

  function resize() {
    const rc = canvas.getBoundingClientRect();
    const w = Math.max(2, Math.round(rc.width));
    const h = Math.max(2, Math.round(rc.height));
    if (w !== W || h !== H) {
      W = w;
      H = h;
      aspect = w / h;
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      if (!phys.placed) {
        phys.placed = true;
        const fx = Math.min(halfW(0) * 0.56, 2.85);
        const fy = -halfH(0) + 0.34;
        phys.pos.set(fx, fy + 1.4, 0.35);
        phys.vel.set(-0.6, 1.2, 0);
      }
    }
  }

  // Real 3D rigid-body + elastic bounce + squash-and-stretch physics
  const phys = {
    placed: false,
    pos: new THREE.Vector3(2.2, -1.8, 0.35),
    vel: new THREE.Vector3(0, 0, 0),
    rot: new THREE.Vector3(0, -0.32, 0),    // pitch, yaw, roll
    angVel: new THREE.Vector3(0, 0, 0),
    squash: 0,
    squashV: 0,
    grounded: false,
    held: false,
    emotionIdx: 0,
    nextAutoAct: 2.6,
    lastHitTime: -10,
    petHeat: 0,
    time: 0,
  };

  // Interactive pointer state (capture-phase so MOTE takes clean priority over stickers behind her while keeping .finale-link clickable!)
  const ptr = { x: -1e4, y: -1e4, downX: 0, downY: 0, vx: 0, vy: 0, t: 0, inside: false, hovering: false, dragging: false };
  const link = root.querySelector('.finale-link');

  function localXY(ev) {
    const rc = canvas.getBoundingClientRect();
    return [ev.clientX - rc.left, ev.clientY - rc.top];
  }

  function hitTestMote(px, py) {
    if (!ready) return false;
    const [sx, sy, k] = toScreen(phys.pos.x, phys.pos.y + 0.85 * MOTE_SCALE, phys.pos.z);
    const radiusPx = Math.max(54, 1.05 * MOTE_SCALE * k);
    return Math.hypot(px - sx, py - sy) < radiusPx;
  }

  function playSafeChime(kind = 'joy') {
    if (!sound?.on) return;
    if (kind === 'pose') audio.playPoseChime();
    else if (kind === 'bounce') audio.playHoverChime(0.65);
    else audio.playJoyChime(0.8);
  }

  function triggerHappyJump(cycleMood = true, boostX = 0) {
    if (cycleMood) {
      phys.emotionIdx = (phys.emotionIdx + 1) % EMOTION_CYCLE.length;
    }
    const { expr, pose } = EMOTION_CYCLE[phys.emotionIdx];
    mote.behavior.setExpression(expr);
    mote.setAnimationClip(pose, 0.25);
    mote.behavior.triggerJoyHop();

    // Real jump physics impulse + playful spin + stretch!
    phys.vel.y = Math.max(phys.vel.y, 0) + 6.8 + Math.random() * 1.4;
    phys.vel.x += boostX + (Math.random() - 0.5) * 1.6;
    phys.angVel.y += (Math.random() < 0.5 ? 1 : -1) * (pose === 'Spin_Twirl' ? 9.5 : 3.2);
    phys.angVel.z += (Math.random() - 0.5) * 1.8;
    phys.squashV += 3.8; // elastic launch stretch
    phys.grounded = false;

    mote.emitInteractionBurst(new THREE.Vector3(0, 0.95, 0.15), 24, 1.1);
    playSafeChime(pose === 'Spin_Twirl' ? 'pose' : 'joy');
  }

  // Capture-phase pointerdown: if touching MOTE (and not the center "Step inside" link), grab/tap MOTE!
  root.addEventListener(
    'pointerdown',
    (ev) => {
      if (ev.button > 0 || (link && link.contains(ev.target)) || calm?.on || !ready) return;
      const [x, y] = localXY(ev);
      if (!hitTestMote(x, y)) return;

      ev.stopImmediatePropagation();
      ptr.x = ptr.downX = x;
      ptr.y = ptr.downY = y;
      ptr.vx = ptr.vy = 0;
      ptr.t = performance.now();
      ptr.dragging = true;
      phys.held = true;
      phys.grounded = false;
      mote.behavior.setExpression('curiosity');
      mote.setAnimationClip('Discovery_Wonder', 0.2);
      onVerb?.('Fling MOTE');
      try {
        root.setPointerCapture(ev.pointerId);
      } catch {}
      wake();
    },
    { capture: true }
  );

  root.addEventListener(
    'pointermove',
    (ev) => {
      const [x, y] = localXY(ev);
      const now = performance.now();
      const dtMs = Math.max(8, now - (ptr.t || now - 16));
      if (ptr.inside || ptr.dragging) {
        ptr.vx = ptr.vx * 0.45 + ((x - ptr.x) / dtMs) * 16 * 0.55;
        ptr.vy = ptr.vy * 0.45 + ((y - ptr.y) / dtMs) * 16 * 0.55;
      }
      ptr.x = x;
      ptr.y = y;
      ptr.t = now;
      ptr.inside = true;

      if (ptr.dragging) {
        ev.stopImmediatePropagation();
        if (Math.hypot(ptr.vx, ptr.vy) > 9) {
          mote.behavior.setExpression('surprise');
        }
        wake();
        return;
      }

      if (!calm?.on && ready && ev.pointerType === 'mouse') {
        const over = hitTestMote(x, y);
        if (over !== ptr.hovering) {
          ptr.hovering = over;
          if (over) {
            onVerb?.('Pet / Fling MOTE');
            mote.behavior.setExpression('delight');
            mote.setAnimationClip('Greeting_Wave', 0.3);
            mote.emitInteractionBurst(new THREE.Vector3(0, 1.05, 0.15), 10, 0.7);
            playSafeChime('bounce');
          } else {
            onVerb?.('');
          }
        }
        if (over) {
          phys.petHeat = Math.min(1.0, phys.petHeat + 0.08);
          mote.behavior.onPetting(Math.min(1, Math.hypot(ptr.vx, ptr.vy) * 0.08));
        }
      }
      wake();
    },
    { capture: true }
  );

  function releaseMote(ev) {
    if (!ptr.dragging) return;
    ev?.stopImmediatePropagation?.();
    const dragDist = Math.hypot(ptr.x - ptr.downX, ptr.y - ptr.downY);
    ptr.dragging = false;
    phys.held = false;

    if (dragDist < 11) {
      // Quick tap / click -> Joyful physics jump + cycle real emotions & poses!
      triggerHappyJump(true, 0);
    } else {
      // Fling MOTE with real velocity & 3D spin!
      const [, , k] = toScreen(phys.pos.x, phys.pos.y, phys.pos.z);
      const vx = clamp((ptr.vx / k) * 3.4, -15, 15);
      const vy = clamp((-ptr.vy / k) * 3.4, -12, 16);
      phys.vel.set(vx, vy, 0);
      phys.angVel.set(clamp(-vy * 0.45, -7, 7), clamp(vx * 0.75, -10, 10), clamp(-vx * 0.65, -8, 8));
      mote.behavior.setExpression(Math.hypot(vx, vy) > 5.5 ? 'surprise' : 'delight');
      mote.setAnimationClip('Spin_Twirl', 0.25);
      mote.emitInteractionBurst(new THREE.Vector3(0, 0.9, 0.1), 18, 1.1);
      playSafeChime('pose');
    }
    onVerb?.(ptr.hovering ? 'Pet / Fling MOTE' : '');
  }

  root.addEventListener('pointerup', releaseMote, { capture: true });
  root.addEventListener('pointercancel', releaseMote, { capture: true });
  root.addEventListener('lostpointercapture', releaseMote, { capture: true });
  root.addEventListener('pointerleave', () => {
    if (!ptr.dragging) {
      ptr.inside = false;
      ptr.hovering = false;
    }
  });

  function stepPhysics(dt) {
    const h = Math.min(Math.max(dt, 0.004), 0.035);
    phys.time += h;
    const isCalm = Boolean(calm?.on);

    const floorY = -halfH(phys.pos.z) + 0.26;
    const ceilY = halfH(phys.pos.z) - 1.75 * MOTE_SCALE;
    const wallX = Math.max(1.2, halfW(phys.pos.z) - 0.85 * MOTE_SCALE);

    if (isCalm) {
      phys.pos.set(Math.min(wallX * 0.72, 2.75), floorY, 0.35);
      phys.vel.set(0, 0, 0);
      phys.rot.set(0, -0.35, 0);
      phys.squash = 0;
      mote.behavior.setCalm(true);
      mote.behavior.setExpression('joy');
      mote.setAnimationClip('Greeting_Wave', 0.4);
      mote.update(h, phys.time, camera, 0);
      bodyGroup.position.copy(phys.pos);
      tiltGroup.rotation.set(phys.rot.x, phys.rot.y, phys.rot.z);
      tiltGroup.scale.set(1, 1, 1);
      return;
    }
    mote.behavior.setCalm(false);

    // 2 physics substeps for rock-solid floor, wall & sticker collisions
    const sub = 2;
    const sh = h / sub;
    for (let sIdx = 0; sIdx < sub; sIdx++) {
      if (phys.held) {
        const [gx, gy] = toWorld(ptr.x, ptr.y, phys.pos.z);
        const targetY = gy - 0.85 * MOTE_SCALE;
        const k = 1 - Math.exp(-24 * sh);
        const nx = phys.pos.x + (gx - phys.pos.x) * k;
        const ny = phys.pos.y + (targetY - phys.pos.y) * k;
        phys.vel.set((nx - phys.pos.x) / sh, (ny - phys.pos.y) / sh, 0);
        phys.pos.set(nx, ny, 0.55);
        // Cute dangle tilt while held!
        phys.rot.z += (clamp(-phys.vel.x * 0.08, -0.55, 0.55) - phys.rot.z) * (1 - Math.exp(-12 * sh));
        phys.rot.x += (clamp(phys.vel.y * 0.05, -0.35, 0.35) - phys.rot.x) * (1 - Math.exp(-12 * sh));
        phys.rot.y += (Math.sin(phys.time * 4.0) * 0.22 - phys.rot.y) * (1 - Math.exp(-8 * sh));
      } else {
        // Real gravity & aerodynamic drag
        phys.vel.y -= 13.8 * sh;
        const airDrag = Math.exp(-0.55 * sh);
        phys.vel.x *= airDrag;
        phys.vel.y *= airDrag;
        phys.vel.z += (0.35 - phys.pos.z) * 5.0 * sh;
        phys.vel.z *= Math.exp(-4.0 * sh);

        phys.pos.addScaledVector(phys.vel, sh);

        // Floor bounce with real restitution + elastic squash-and-stretch!
        if (phys.pos.y <= floorY) {
          phys.pos.y = floorY;
          const impact = -phys.vel.y;
          if (impact > 2.4) {
            phys.vel.y = impact * 0.44;
            phys.vel.x *= 0.82;
            phys.squashV -= clamp(impact * 0.72, 1.4, 5.8);
            phys.grounded = false;
            mote.emitInteractionBurst(new THREE.Vector3(0, 0.12, 0.1), Math.min(16, Math.round(impact * 2)), 0.75);
            playSafeChime('bounce');
          } else {
            phys.vel.y = 0;
            phys.vel.x *= Math.exp(-6.5 * sh);
            if (!phys.grounded) {
              phys.grounded = true;
              // Happy landing expression recovery!
              if (mote.behavior.expressionId === 'surprise') {
                mote.behavior.setExpression('delight');
                mote.setAnimationClip('Greeting_Wave', 0.35);
              }
            }
          }
        } else {
          phys.grounded = false;
        }

        // Ceiling & side walls elastic bounce
        if (phys.pos.y > ceilY) {
          phys.pos.y = ceilY;
          phys.vel.y = -Math.abs(phys.vel.y) * 0.55;
          phys.angVel.z += phys.vel.x * 0.35;
        }
        if (phys.pos.x > wallX) {
          phys.pos.x = wallX;
          phys.vel.x = -Math.abs(phys.vel.x) * 0.62;
          phys.angVel.y -= 3.2;
          phys.angVel.z += 2.2;
          phys.squashV -= 1.6;
        } else if (phys.pos.x < -wallX) {
          phys.pos.x = -wallX;
          phys.vel.x = Math.abs(phys.vel.x) * 0.62;
          phys.angVel.y += 3.2;
          phys.angVel.z -= 2.2;
          phys.squashV -= 1.6;
        }

        // Upright PD torque when grounded or slow, free spin when airborne!
        const faceYaw = clamp(-phys.pos.x * 0.14, -0.45, 0.45);
        const kRight = phys.grounded ? 26.0 : 4.5;
        const dRight = phys.grounded ? 6.5 : 1.6;
        phys.angVel.x += (-phys.rot.x * kRight - phys.angVel.x * dRight) * sh;
        phys.angVel.z += (-phys.rot.z * kRight - phys.angVel.z * dRight) * sh;
        const dyaw = Math.atan2(Math.sin(faceYaw - phys.rot.y), Math.cos(faceYaw - phys.rot.y));
        phys.angVel.y += (dyaw * (phys.grounded ? 10.0 : 1.8) - phys.angVel.y * (phys.grounded ? 4.8 : 1.2)) * sh;

        phys.rot.x += phys.angVel.x * sh;
        phys.rot.y += phys.angVel.y * sh;
        phys.rot.z += phys.angVel.z * sh;
      }

      // Two-way elastic collisions between MOTE and every floating tattoo sticker!
      if (stickers?.list?.length) {
        const mx = phys.pos.x;
        const my = phys.pos.y + 0.85 * MOTE_SCALE;
        const mz = phys.pos.z;
        const mRad = 0.88 * MOTE_SCALE;
        for (const s of stickers.list) {
          if (s.pop < 0.4) continue;
          const dx = s.p[0] - mx;
          const dy = s.p[1] - my;
          const dz = (s.p[2] - mz) * 0.35;
          const rr = mRad + s.size * 0.42;
          const dist = Math.hypot(dx, dy, dz);
          if (dist < rr && dist > 1e-4) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = rr - dist;
            const rvx = s.v[0] - phys.vel.x;
            const rvy = s.v[1] - phys.vel.y;
            const relNorm = rvx * nx + rvy * ny;

            // Push sticker out & spin it joyfully!
            if (!s.held) {
              const push = Math.max(0, -relNorm) * 1.15 + overlap * 10.5;
              s.v[0] += nx * push * sh * 18;
              s.v[1] += ny * push * sh * 18;
              s.w[0] += ny * push * 0.6;
              s.w[1] -= nx * push * 0.6;
              s.w[2] += (nx * rvy - ny * rvx) * 0.35;
            }

            // If a thrown sticker hits MOTE fast, MOTE reacts with real knockback + Surprise expression!
            const stickerSpeed = Math.hypot(s.v[0], s.v[1]);
            if (!phys.held && stickerSpeed > 3.2 && phys.time - phys.lastHitTime > 0.45) {
              phys.lastHitTime = phys.time;
              phys.vel.x -= nx * clamp(stickerSpeed * 0.55, 1.8, 6.2);
              phys.vel.y += clamp(Math.abs(ny) * stickerSpeed * 0.45 + 2.8, 2.2, 6.5);
              phys.angVel.z += nx * 2.6;
              phys.squashV -= 2.2;
              mote.behavior.setExpression('surprise');
              mote.setAnimationClip('Discovery_Wonder', 0.22);
              mote.emitInteractionBurst(new THREE.Vector3(nx * 0.4, 0.9, 0.15), 14, 0.95);
              playSafeChime('bounce');
            }
          }
        }
      }
    }

    // Damped harmonic squash-and-stretch spring
    const sqAccel = -phys.squash * 110 - phys.squashV * 11.5;
    phys.squashV += sqAccel * h;
    phys.squash = clamp(phys.squash + phys.squashV * h, -0.24, 0.24);
    const sx = 1.0 - phys.squash * 0.62;
    const sy = 1.0 + phys.squash * 0.85;

    // Autonomous lively mascot acting when idle & grounded!
    if (phys.grounded && !phys.held && !ptr.hovering && phys.time > phys.nextAutoAct) {
      phys.nextAutoAct = phys.time + 3.4 + Math.random() * 2.8;
      const roll = Math.random();
      if (roll < 0.45) {
        // Cheerful little hop + wave toward visitor!
        const dir = phys.pos.x > 1.2 ? -1 : phys.pos.x < -1.2 ? 1 : (Math.random() < 0.5 ? 1 : -1);
        triggerHappyJump(true, dir * (1.2 + Math.random() * 1.4));
      } else if (roll < 0.78) {
        // Playful wink & wave from grounded stance
        mote.behavior.setExpression(Math.random() < 0.5 ? 'wink' : 'joy');
        mote.setAnimationClip('Greeting_Wave', 0.4);
      } else {
        // Curious inspection of the floating stickers
        mote.behavior.setExpression('curiosity');
        mote.setAnimationClip('Inspect_Scan', 0.4);
      }
    }

    // Live cursor gaze tracking inside MOTE's curved cosmic visor!
    if (ptr.inside && ready) {
      const [sxM, syM] = toScreen(phys.pos.x, phys.pos.y + 1.05 * MOTE_SCALE, phys.pos.z);
      const gx = clamp((ptr.x - sxM) / Math.max(180, W * 0.28), -1, 1);
      const gy = clamp((syM - ptr.y) / Math.max(140, H * 0.28), -1, 1);
      mote.behavior.setPointer(gx, gy);
    }

    phys.petHeat = Math.max(0, phys.petHeat - h * 0.4);

    if (ready) {
      // Feed real vertical & horizontal acceleration into MOTE's cloak, lantern & cosmic tendril springs!
      mote.springs.cloakPitch.impulse(-phys.vel.y * 0.045);
      mote.springs.lanternRoll.impulse(-phys.vel.x * 0.055);
      mote.update(h, phys.time, camera, clamp(Math.hypot(phys.vel.x, phys.vel.y) * 0.09 + phys.petHeat * 0.5, 0, 1));
    }

    bodyGroup.position.copy(phys.pos);
    tiltGroup.rotation.set(phys.rot.x, phys.rot.y, phys.rot.z);
    tiltGroup.scale.set(sx, sy, sx);
  }

  let visible = false, running = false, disposed = false, rafId = 0, lastNow = 0;

  function frame(now) {
    if (disposed) return;
    const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
    lastNow = now;
    resize();

    if (ready) {
      stepPhysics(dt);
      renderer.render(scene, camera);
    }
    if (visible && !document.hidden && !calm?.on) {
      rafId = requestAnimationFrame(frame);
    } else {
      running = false;
    }
  }

  function wake() {
    if (disposed || running || !visible || document.hidden) return;
    running = true;
    lastNow = 0;
    rafId = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = Boolean(entries[0]?.isIntersecting);
      if (visible) wake();
    },
    { threshold: [0, 0.05] }
  );
  io.observe(root);

  document.addEventListener('visibilitychange', wake);
  window.addEventListener('resize', wake, { passive: true });
  document.getElementById('calm-btn')?.addEventListener('click', () => setTimeout(wake, 0));

  return {
    wake,
    loadPromise,
    triggerJump: () => triggerHappyJump(true, 0),
    getState: () => ({
      ready,
      x: phys.pos.x,
      y: phys.pos.y,
      vx: phys.vel.x,
      vy: phys.vel.y,
      grounded: phys.grounded,
      expression: mote.behavior.expressionId,
      clip: mote.glbAsset?.activeClipName || null,
      hasVisor: Boolean(mote.glbAsset?.hasVisor),
    }),
    dispose() {
      disposed = true;
      io.disconnect();
      cancelAnimationFrame(rafId);
      renderer.dispose();
    },
  };
}
