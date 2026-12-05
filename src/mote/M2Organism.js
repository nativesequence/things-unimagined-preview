import * as THREE from 'three';
import { BehaviorEngine } from './BehaviorEngine.js';
import { M2GlbLoader } from './M2GlbLoader.js';
import { M2CosmicEffects } from './M2CosmicEffects.js';
import { buildM2StandIn } from './M2StandInBuilder.js';

const _tmpEuler = new THREE.Euler(0, 0, 0, 'XYZ');
const _tmpQuat = new THREE.Quaternion();

/** Critically/under-damped 1D harmonic spring for organic cloak, lantern & cosmic tendril overlap */
class Spring1D {
  constructor(stiffness = 28, damping = 6.5) {
    this.value = 0;
    this.velocity = 0;
    this.stiffness = stiffness;
    this.damping = damping;
  }

  impulse(deltaVel) {
    this.velocity += deltaVel;
  }

  step(target, dt) {
    const safeDt = Math.min(Math.max(dt, 0.001), 0.05);
    const accel = (target - this.value) * this.stiffness - this.velocity * this.damping;
    this.velocity += accel * safeDt;
    this.value += this.velocity * safeDt;
    return this.value;
  }
}

const POSE_ORDER = [
  'Idle_Explorer',
  'Discovery_Wonder',
  'Greeting_Wave',
  'Inspect_Scan',
  'Spin_Twirl',
  'Joy_Celebrate',
];

const VISOR_PRESETS = {
  joy:       { archL: 1.0, archR: 1.0, scaleL: [1.00, 1.00], scaleR: [1.00, 1.00], lidL: 0.0,  lidR: 0.0,  smile: 1.0, width: 1.00, o: 0.0, pens: 0.0 },
  delight:   { archL: 1.0, archR: 1.0, scaleL: [1.08, 1.08], scaleR: [1.08, 1.08], lidL: 0.0,  lidR: 0.0,  smile: 1.0, width: 1.32, o: 0.0, pens: 0.0 },
  wonder:    { archL: 0.0, archR: 0.0, scaleL: [1.04, 1.08], scaleR: [1.04, 1.08], lidL: 0.0,  lidR: 0.0,  smile: 0.0, width: 1.00, o: 1.0, pens: 0.0 },
  surprise:  { archL: 0.0, archR: 0.0, scaleL: [0.98, 1.18], scaleR: [0.98, 1.18], lidL: 0.0,  lidR: 0.0,  smile: 0.0, width: 1.00, o: 1.0, pens: 0.0 },
  curiosity: { archL: 0.0, archR: 0.0, scaleL: [1.10, 1.06], scaleR: [0.84, 0.84], lidL: 0.0,  lidR: 0.0,  smile: 1.0, width: 0.86, o: 0.0, pens: 0.0 },
  thinking:  { archL: 0.0, archR: 0.0, scaleL: [1.02, 0.82], scaleR: [1.02, 0.82], lidL: 0.42, lidR: 0.24, smile: 0.0, width: 1.00, o: 0.0, pens: 1.0 },
  wink:      { archL: 0.0, archR: 1.0, scaleL: [1.02, 1.04], scaleR: [1.04, 1.02], lidL: 0.0,  lidR: 0.0,  smile: 1.0, width: 1.12, o: 0.0, pens: 0.0 },
};

/**
 * M2Organism — Production controller for MOTE M2 — The Explorer (Revision 011-visor).
 *
 * Drives our rigged, Draco/WebP compressed Blender GLB (`public/models/mote-m2.glb`):
 * - 60 FPS real-time procedural GPU OLED visor face shader (7 expressions, cursor gaze shift, natural blinking, stardust)
 * - Fallback support for legacy sculpted morph targets & Eye/Brow bones (Rev 010-robot)
 * - Smooth crossfade across 6 embedded skeletal NLA clips (Idle, Discovery, Wave, Scan, Twirl, Celebrate)
 * - Real-time damped spring-physics secondary motion on Cloak_Skirt, Lantern_Swing, and Appendage_0..3
 * - Audio-reactive visor LEDs, amber leg rings, lantern glow & floating star-sphere resonance
 */
export class M2Organism {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'MoteM2Organism';

    this.rig = new THREE.Group();
    this.root.add(this.rig);

    this.behavior = new BehaviorEngine();
    this.glbLoader = new M2GlbLoader();
    this.effects = new M2CosmicEffects();
    this.root.add(this.effects.root);

    this.standIn = buildM2StandIn();
    // Keep procedural stand-in hidden while canonical mote-m2.glb downloads (eliminates initial stand-in flash)
    this.standIn.root.visible = false;
    this.rig.add(this.standIn.root);

    this.glbAsset = null;
    this.glbRotY = 0;
    this.glbReveal = 1.0;
    this.isLoadingBundled = true;
    this.showGlb = false;
    this.turntable = false;
    this.turntableAngle = 0;
    this.manualPoseClip = null;
    this.hitTargets = [];

    // Secondary-motion damped harmonic springs
    this.prevFloatY = 0;
    this.prevYaw = 0;
    this.springs = {
      cloakPitch: new Spring1D(26, 5.2),
      cloakRoll: new Spring1D(22, 4.8),
      lanternPitch: new Spring1D(18, 3.4),
      lanternRoll: new Spring1D(16, 3.1),
      appendages: [
        new Spring1D(24, 4.4),
        new Spring1D(20, 4.0),
        new Spring1D(17, 3.7),
        new Spring1D(15, 3.5),
      ],
    };
  }

  async tryAutoLoadBundledGlb(url = './models/mote-m2.glb') {
    this.isLoadingBundled = true;
    try {
      const asset = await this.glbLoader.tryLoadFromUrl(url);
      this.isLoadingBundled = false;
      if (asset) {
        this._mountGlbAsset(asset);
        return asset;
      }
      // Only show procedural stand-in if the bundled GLB genuinely failed to load
      this.setUseGlb(false);
      return null;
    } catch {
      this.isLoadingBundled = false;
      this.setUseGlb(false);
      return null;
    }
  }

  async loadGlbFile(file) {
    const asset = await this.glbLoader.loadFromFile(file);
    this.isLoadingBundled = false;
    this._mountGlbAsset(asset);
    return asset;
  }

  _mountGlbAsset(asset) {
    if (this.glbAsset) {
      this.rig.remove(this.glbAsset.container);
    }
    this.glbAsset = asset;
    this.glbRotY = 0;
    this.glbReveal = this.behavior.calm ? 1.0 : 0.0;
    this.glbAsset.container.rotation.y = this.glbRotY;
    this.rig.add(this.glbAsset.container);
    this.setUseGlb(true);
  }

  setUseGlb(useGlb) {
    if (!this.glbAsset) {
      this.showGlb = false;
      this.standIn.root.visible = !this.isLoadingBundled;
      this.hitTargets = this.standIn.root.visible ? [...this.standIn.hitTargets] : [];
      return false;
    }
    this.showGlb = Boolean(useGlb);
    this.glbAsset.container.visible = this.showGlb;
    this.standIn.root.visible = !this.showGlb;
    this.hitTargets = this.showGlb ? [...this.glbAsset.hitTargets] : [...this.standIn.hitTargets];
    return this.showGlb;
  }

  setAnimationClip(clipName, fadeSec = 0.42) {
    if (!this.glbAsset?.actions || !this.glbAsset.actions[clipName]) return false;
    if (this.glbAsset.activeClipName === clipName) return true;
    const prev = this.glbAsset.actions[this.glbAsset.activeClipName];
    const next = this.glbAsset.actions[clipName];
    next.reset().setEffectiveTimeScale(1.0).setEffectiveWeight(1.0).play();
    if (prev && prev !== next) {
      prev.crossFadeTo(next, fadeSec, false);
    }
    this.glbAsset.activeClipName = clipName;
    this._impulseSecondarySprings(0.35);
    return true;
  }

  cyclePoseClip() {
    if (!this.glbAsset?.clipNames?.length) return null;
    const order = POSE_ORDER.filter((n) => this.glbAsset.actions[n]);
    if (!order.length) return null;
    const idx = order.indexOf(this.glbAsset.activeClipName);
    const nextName = order[(idx + 1) % order.length];
    this.manualPoseClip = nextName;
    this.setAnimationClip(nextName, 0.38);
    return nextName;
  }

  rotateGlbQuarterTurn() {
    if (!this.glbAsset) return 0;
    this.glbRotY = (this.glbRotY + Math.PI * 0.5) % (Math.PI * 2);
    this.glbAsset.container.rotation.y = this.glbRotY;
    this._impulseSecondarySprings(0.65);
    return Math.round((this.glbRotY * 180) / Math.PI);
  }

  setLiveFxEnabled(enabled) {
    this.glbLoader.setFxEnabled(enabled);
    this.effects.setVisible(enabled);
  }

  setTurntable(enabled) {
    this.turntable = Boolean(enabled);
  }

  setBackdropDarkness(darkAmount) {
    if (this.standIn?.materials?.plushMat?.uniforms?.uDarkMode) {
      this.standIn.materials.plushMat.uniforms.uDarkMode.value = darkAmount;
    }
  }

  _impulseSecondarySprings(strength = 0.6) {
    this.springs.cloakPitch.impulse(-1.4 * strength);
    this.springs.cloakRoll.impulse(1.1 * strength);
    this.springs.lanternPitch.impulse(2.2 * strength);
    this.springs.lanternRoll.impulse(-1.8 * strength);
    this.springs.appendages.forEach((s, i) => s.impulse((1.6 - i * 0.22) * strength));
  }

  emitInteractionBurst(worldPoint, count = 20, speed = 1.0) {
    this.effects.emitBurst(worldPoint, count, speed);
    this._impulseSecondarySprings(Math.min(1.2, 0.45 * speed));
  }

  getAssetStatus() {
    if (this.glbAsset && this.showGlb) {
      const label = this.glbAsset.isAuthoredM2
        ? this.glbAsset.hasVisor
          ? 'M2 Rev 011-Visor Master'
          : 'M2 Rev 010-Robot Rigged Master'
        : this.glbAsset.sourceLabel;
      return {
        mode: 'glb',
        source: label,
        hasVisor: Boolean(this.glbAsset.hasVisor),
        meshes: this.glbAsset.meshCount,
        triangles: this.glbAsset.triangleCount,
        bones: this.glbAsset.boneCount,
        morphs: this.glbAsset.morphTargetNames,
        animations: this.glbAsset.animationCount,
        clipNames: this.glbAsset.clipNames,
        activeClip: this.glbAsset.activeClipName,
      };
    }
    if (this.isLoadingBundled) {
      return {
        mode: 'loading',
        source: 'Waking MOTE · M2 Rev 011-Visor...',
        hasVisor: true,
        meshes: 0,
        triangles: 0,
        bones: 0,
        morphs: [],
        animations: 0,
        clipNames: [],
        activeClip: null,
      };
    }
    return {
      mode: 'stand-in',
      source: 'M2 Explorer Stand-In (drop mote-m2.glb to upgrade)',
      hasVisor: false,
      meshes: this.standIn.hitTargets.length,
      triangles: 0,
      bones: 0,
      morphs: [],
      animations: 0,
      clipNames: [],
      activeClip: null,
    };
  }

  _updateVisorFace(dt, time, pose, audioEnergy = 0) {
    const vu = this.glbLoader.visorUniforms;
    const exprId = this.behavior.expressionId;
    const target = VISOR_PRESETS[exprId] || VISOR_PRESETS.joy;
    const k = 1.0 - Math.exp(-Math.max(dt, 0.001) * 11.0);

    vu.uVisorTime.value = time;
    vu.uVisorLook.value.set(pose.lookX, pose.lookY);
    vu.uVisorArch.value.x += (target.archL - vu.uVisorArch.value.x) * k;
    vu.uVisorArch.value.y += (target.archR - vu.uVisorArch.value.y) * k;

    // Natural smooth blink on open-oval moods (keep Joy/Delight happy arches crisp!)
    const blinkL = target.archL > 0.5 ? 0.0 : THREE.MathUtils.clamp(pose.blinkL, 0, 1);
    const blinkR = target.archR > 0.5 ? 0.0 : THREE.MathUtils.clamp(pose.blinkR, 0, 1);
    vu.uVisorBlink.value.set(blinkL, blinkR);

    vu.uVisorEyeScaleL.value.x += (target.scaleL[0] - vu.uVisorEyeScaleL.value.x) * k;
    vu.uVisorEyeScaleL.value.y += (target.scaleL[1] - vu.uVisorEyeScaleL.value.y) * k;
    vu.uVisorEyeScaleR.value.x += (target.scaleR[0] - vu.uVisorEyeScaleR.value.x) * k;
    vu.uVisorEyeScaleR.value.y += (target.scaleR[1] - vu.uVisorEyeScaleR.value.y) * k;
    vu.uVisorTopLid.value.x += (target.lidL - vu.uVisorTopLid.value.x) * k;
    vu.uVisorTopLid.value.y += (target.lidR - vu.uVisorTopLid.value.y) * k;

    vu.uVisorMouthSmile.value += (target.smile - vu.uVisorMouthSmile.value) * k;
    vu.uVisorMouthWidth.value += (target.width - vu.uVisorMouthWidth.value) * k;
    vu.uVisorMouthO.value += (target.o - vu.uVisorMouthO.value) * k;
    vu.uVisorMouthPensive.value += (target.pens - vu.uVisorMouthPensive.value) * k;
    vu.uVisorBlush.value = THREE.MathUtils.clamp(pose.blush, 0, 1);
    vu.uVisorEnergy.value = THREE.MathUtils.clamp(pose.energy + audioEnergy * 0.65, 0, 1.4);
  }

  _applyGlbExpressionsAndRig(dt, time, pose, audioEnergy = 0) {
    const asset = this.glbAsset;
    if (!asset) return;

    // 1. Auto-select matching skeletal animation clip based on expression unless user manually pinned one
    if (!this.manualPoseClip && asset.actions) {
      const exprId = this.behavior.expressionId;
      let desired = 'Idle_Explorer';
      if (this.behavior.hopTime < 1.35 && asset.actions.Joy_Celebrate) {
        desired = 'Joy_Celebrate';
      } else if ((exprId === 'wonder' || exprId === 'surprise') && asset.actions.Discovery_Wonder) {
        desired = 'Discovery_Wonder';
      } else if (exprId === 'curiosity' && asset.actions.Inspect_Scan) {
        desired = 'Inspect_Scan';
      } else if (exprId === 'wink' && asset.actions.Greeting_Wave) {
        desired = 'Greeting_Wave';
      }
      if (asset.actions[desired] && asset.activeClipName !== desired) {
        this.setAnimationClip(desired, 0.45);
      }
    }

    if (asset.mixer) {
      asset.mixer.update(this.behavior.calm ? dt * 0.22 : dt);
    }

    // 2A. Drive 60 FPS GPU Cosmic Visor Face shader when 011-visor GLB is mounted!
    if (asset.hasVisor) {
      this._updateVisorFace(dt, time, pose, audioEnergy);
    }

    // 2B. Drive sculpted facial morph targets when 010-robot (or arbitrary morph GLB) is mounted!
    const exprId = this.behavior.expressionId;
    const isDelight = exprId === 'delight';
    const isWink = exprId === 'wink';
    const audioMouthLift = audioEnergy * 0.24;

    const morphWeights = {
      blink_L: isDelight ? 0.0 : THREE.MathUtils.clamp(pose.blinkL, 0, 1),
      blink_R: isDelight ? 0.0 : THREE.MathUtils.clamp(pose.blinkR, 0, 1),
      squint_L: isDelight ? THREE.MathUtils.clamp(pose.blinkL, 0, 1) : isWink ? 0.16 : 0.0,
      squint_R: isDelight ? THREE.MathUtils.clamp(pose.blinkR, 0, 1) : 0.0,
      mouth_close: THREE.MathUtils.clamp(1.0 - (pose.mouthOpen + audioMouthLift) * 1.15, 0, 1),
      mouth_o: THREE.MathUtils.clamp(pose.mouthRound * pose.mouthOpen + audioEnergy * 0.18, 0, 1),
      smile_wide: THREE.MathUtils.clamp(
        (isDelight ? 0.85 : exprId === 'joy' ? 0.35 : isWink ? 0.45 : 0.0) + audioEnergy * 0.14,
        0,
        1
      ),
    };

    for (const mesh of asset.morphMeshes) {
      const dict = mesh.morphTargetDictionary;
      const infl = mesh.morphTargetInfluences;
      for (const [key, val] of Object.entries(morphWeights)) {
        if (key in dict) {
          infl[dict[key]] = val;
        }
      }
    }

    // 3. Additive procedural Head expression tilt, live cursor Eye gaze & expressive Eyebrows!
    const headBone = asset.bones.head || asset.bones.mixamorighead;
    if (headBone) {
      _tmpEuler.set(pose.headPitch * 0.65, pose.headYaw * 0.72, pose.headRoll * 0.65, 'XYZ');
      _tmpQuat.setFromEuler(_tmpEuler);
      headBone.quaternion.multiply(_tmpQuat);
    }

    for (const sideKey of ['eye_l', 'eye_r']) {
      const eyeBone = asset.bones[sideKey];
      const rest = asset.boneRest[sideKey];
      if (eyeBone && rest) {
        const gazeYaw = THREE.MathUtils.clamp(pose.lookX * 0.24, -0.26, 0.26);
        const gazePitch = THREE.MathUtils.clamp(-pose.lookY * 0.18, -0.20, 0.20);
        _tmpEuler.set(gazePitch, gazeYaw, 0, 'XYZ');
        _tmpQuat.setFromEuler(_tmpEuler);
        eyeBone.quaternion.copy(rest.quaternion).multiply(_tmpQuat);
      }
    }

    const browL = asset.bones.brow_l;
    const browR = asset.bones.brow_r;
    if (browL && asset.boneRest.brow_l) {
      const restL = asset.boneRest.brow_l;
      const liftL = (pose.browRaise - 0.25) * 0.026 + pose.browTilt * 0.012 + audioEnergy * 0.006;
      browL.position.copy(restL.position);
      browL.position.y += liftL;
      _tmpEuler.set(0, 0, -pose.browTilt * 0.22, 'XYZ');
      _tmpQuat.setFromEuler(_tmpEuler);
      browL.quaternion.copy(restL.quaternion).multiply(_tmpQuat);
    }
    if (browR && asset.boneRest.brow_r) {
      const restR = asset.boneRest.brow_r;
      const liftR = (pose.browRaise - 0.25) * 0.026 - pose.browTilt * 0.012 + audioEnergy * 0.006;
      browR.position.copy(restR.position);
      browR.position.y += liftR;
      _tmpEuler.set(0, 0, pose.browTilt * 0.22, 'XYZ');
      _tmpQuat.setFromEuler(_tmpEuler);
      browR.quaternion.copy(restR.quaternion).multiply(_tmpQuat);
    }

    // 4. Real-time damped spring-physics secondary overlap on Cloak_Skirt, Lantern_Swing & Appendage_0..3!
    const safeDt = Math.max(dt, 0.001);
    const vy = THREE.MathUtils.clamp((pose.floatY - this.prevFloatY) / safeDt, -2.5, 2.5);
    const curYaw = this.rig.rotation.y;
    const yawVel = THREE.MathUtils.clamp((curYaw - this.prevYaw) / safeDt, -4.0, 4.0);
    this.prevFloatY = pose.floatY;
    this.prevYaw = curYaw;

    const motionScale = this.behavior.calm ? 0.25 : 1.0;
    const cloakP = this.springs.cloakPitch.step((-vy * 0.14 - Math.abs(yawVel) * 0.08) * motionScale, safeDt);
    const cloakR = this.springs.cloakRoll.step((-yawVel * 0.10 - pose.bodySwayZ * 0.9) * motionScale, safeDt);
    if (asset.bones.cloak_skirt) {
      _tmpEuler.set(
        THREE.MathUtils.clamp(cloakP, -0.22, 0.22),
        0,
        THREE.MathUtils.clamp(cloakR, -0.22, 0.22),
        'XYZ'
      );
      _tmpQuat.setFromEuler(_tmpEuler);
      asset.bones.cloak_skirt.quaternion.multiply(_tmpQuat);
    }

    const lantP = this.springs.lanternPitch.step((vy * 0.22 + Math.sin(time * 2.1) * 0.03) * motionScale, safeDt);
    const lantR = this.springs.lanternRoll.step((-yawVel * 0.20 + pose.bodySwayZ * 1.4) * motionScale, safeDt);
    if (asset.bones.lantern_swing) {
      _tmpEuler.set(
        THREE.MathUtils.clamp(lantP, -0.34, 0.34),
        0,
        THREE.MathUtils.clamp(lantR, -0.34, 0.34),
        'XYZ'
      );
      _tmpQuat.setFromEuler(_tmpEuler);
      asset.bones.lantern_swing.quaternion.multiply(_tmpQuat);
    }

    for (let i = 0; i < 4; i++) {
      const appBone = asset.bones[`appendage_${i}`];
      if (!appBone) continue;
      const targetWave =
        (Math.sin(time * 2.3 - i * 0.65) * 0.045 - vy * (0.10 + i * 0.03) + audioEnergy * 0.06) * motionScale;
      const springVal = this.springs.appendages[i].step(targetWave, safeDt);
      _tmpEuler.set(
        THREE.MathUtils.clamp(springVal, -0.26, 0.26),
        THREE.MathUtils.clamp(-yawVel * (0.06 + i * 0.025) * motionScale, -0.24, 0.24),
        0,
        'XYZ'
      );
      _tmpQuat.setFromEuler(_tmpEuler);
      appBone.quaternion.multiply(_tmpQuat);
    }

    // 5. Reactive LED glow on robot cheek bars, ear-pods/shins/heels, and flickering star lantern!
    const ledPulse = 0.92 + 0.08 * Math.sin(time * 2.4);
    for (const m of asset.ledMaterials.cheek) {
      m.emissiveIntensity = (1.35 + pose.blush * 0.72 + pose.energy * 0.35 + audioEnergy * 0.85) * ledPulse;
    }
    for (const m of asset.ledMaterials.amber) {
      m.emissiveIntensity = (1.65 + pose.energy * 0.45 + audioEnergy * 0.95) * (0.94 + 0.06 * Math.sin(time * 3.1));
    }
    const lanternFlicker = 0.90 + 0.10 * Math.sin(time * 5.8) * Math.cos(time * 3.4);
    for (const m of asset.ledMaterials.lantern) {
      const baseInt = m.name === 'M2_Lantern_Star' ? 2.4 : 1.15;
      m.emissiveIntensity = (baseInt + audioEnergy * 0.65) * lanternFlicker;
    }

    this.glbLoader.update(time, Math.min(1.0, pose.energy + audioEnergy * 0.45), pose.blush);
  }

  update(dt, time, camera, audioEnergy = 0) {
    const pose = this.behavior.update(dt, time);

    if (this.turntable && !this.behavior.calm) {
      this.turntableAngle += dt * 0.48;
    }

    if (this.glbAsset && this.showGlb && this.glbReveal < 1.0) {
      this.glbReveal = Math.min(1.0, this.glbReveal + Math.max(dt, 0.016) * 3.2);
    }
    const revealEase = this.glbAsset && this.showGlb ? 1.0 - Math.pow(1.0 - this.glbReveal, 3.0) : 1.0;
    const revealScale = 0.93 + 0.07 * revealEase;

    this.rig.position.y = pose.floatY;
    this.rig.scale.set(pose.squashXZ * revealScale, pose.squashY * revealScale, pose.squashXZ * revealScale);
    this.rig.rotation.z = pose.bodySwayZ;
    // Keep front dead-on +Z when authored M2 GLB is mounted so turnaround camera presets align cleanly!
    const baseYaw = this.glbAsset?.isAuthoredM2 && this.showGlb ? 0.0 : 0.24;
    this.rig.rotation.y = baseYaw + pose.bodyTurnY + this.turntableAngle;

    this.effects.root.rotation.y = this.turntableAngle;

    if (this.glbAsset && this.showGlb) {
      this._applyGlbExpressionsAndRig(dt, time, pose, audioEnergy);
    }

    if (this.standIn.root.visible) {
      this.standIn.headPivot.rotation.set(pose.headPitch, pose.headYaw, pose.headRoll);
      this.standIn.leftArm.rotation.z = pose.armRaiseL;
      this.standIn.lantern.rotation.z = Math.sin(time * 2.2) * 0.06 * (this.behavior.calm ? 0.2 : 1.0);

      const m = this.standIn.materials;
      m.tendrilMat.uniforms.uTime.value = time;
      m.tendrilMat.uniforms.uSway.value = this.behavior.calm ? 0.2 : 1.0;
      m.tendrilMat.uniforms.uEnergy.value = pose.energy;

      m.bellyGalaxyMat.uniforms.uTime.value = time;
      m.bellyGalaxyMat.uniforms.uSpinSpeed.value = (0.34 + pose.energy * 0.32) * (this.behavior.calm ? 0.25 : 1.0);
      m.goggleLensMat.uniforms.uTime.value = time;

      const fu = m.faceMat.uniforms;
      fu.uTime.value = time;
      fu.uBlinkL.value = pose.blinkL;
      fu.uBlinkR.value = pose.blinkR;
      fu.uMouthOpen.value = pose.mouthOpen;
      fu.uMouthRound.value = pose.mouthRound;
      fu.uBrowRaise.value = pose.browRaise;
      fu.uBrowTilt.value = pose.browTilt;
      fu.uBlush.value = pose.blush;
      fu.uLook.value.set(pose.lookX, pose.lookY);
    }

    this.effects.update(dt, time, camera, {
      floatY: pose.floatY,
      energy: pose.energy,
      calm: this.behavior.calm,
    });
  }
}
