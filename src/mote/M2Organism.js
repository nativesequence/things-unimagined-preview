import * as THREE from 'three';
import { BehaviorEngine } from './BehaviorEngine.js';
import { M2GlbLoader } from './M2GlbLoader.js';
import { M2CosmicEffects } from './M2CosmicEffects.js';
import { buildM2StandIn } from './M2StandInBuilder.js';

const _tmpEuler = new THREE.Euler(0, 0, 0, 'XYZ');
const _tmpQuat = new THREE.Quaternion();

/**
 * M2Organism — Production Phase 4 controller for MOTE M2 — The Explorer (Revision 010-robot).
 *
 * Drives our rigged, morph-targeted, real-time-optimized Blender GLB (`public/models/mote-m2.glb`):
 * - 7 canonical facial expressions + natural blinking via real sculpted glTF morph targets
 * - Live cursor gaze tracking on Eye_L / Eye_R bones and expressive Brow_L / Brow_R animation
 * - Smooth crossfade between 3 embedded skeletal NLA clips (Idle_Explorer, Discovery_Wonder, Joy_Celebrate)
 * - Reactive porcelain cheek LEDs, ear-pod/shin/boot amber LEDs, rotating parallax cosmic belly,
 *   translucent golden-rimmed nebula appendages, floating orbital star-sphere, and flickering star lantern.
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
    this.rig.add(this.standIn.root);

    this.glbAsset = null;
    this.glbRotY = 0;
    this.showGlb = false;
    this.turntable = false;
    this.turntableAngle = 0;
    this.manualPoseClip = null;
    this.hitTargets = [...this.standIn.hitTargets];
  }

  async tryAutoLoadBundledGlb(url = './models/mote-m2.glb') {
    const asset = await this.glbLoader.tryLoadFromUrl(url);
    if (asset) {
      this._mountGlbAsset(asset);
      return asset;
    }
    return null;
  }

  async loadGlbFile(file) {
    const asset = await this.glbLoader.loadFromFile(file);
    this._mountGlbAsset(asset);
    return asset;
  }

  _mountGlbAsset(asset) {
    if (this.glbAsset) {
      this.rig.remove(this.glbAsset.container);
    }
    this.glbAsset = asset;
    this.glbRotY = 0;
    this.glbAsset.container.rotation.y = this.glbRotY;
    this.rig.add(this.glbAsset.container);
    this.setUseGlb(true);
  }

  setUseGlb(useGlb) {
    if (!this.glbAsset) {
      this.showGlb = false;
      this.standIn.root.visible = true;
      this.hitTargets = [...this.standIn.hitTargets];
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
    return true;
  }

  cyclePoseClip() {
    if (!this.glbAsset?.clipNames?.length) return null;
    const order = ['Idle_Explorer', 'Discovery_Wonder', 'Joy_Celebrate'].filter((n) => this.glbAsset.actions[n]);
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

  emitInteractionBurst(worldPoint, count = 20, speed = 1.0) {
    this.effects.emitBurst(worldPoint, count, speed);
  }

  getAssetStatus() {
    if (this.glbAsset && this.showGlb) {
      return {
        mode: 'glb',
        source: this.glbAsset.isAuthoredM2 ? 'M2 Rev 010-Robot Rigged Master' : this.glbAsset.sourceLabel,
        meshes: this.glbAsset.meshCount,
        triangles: this.glbAsset.triangleCount,
        bones: this.glbAsset.boneCount,
        morphs: this.glbAsset.morphTargetNames,
        animations: this.glbAsset.animationCount,
        activeClip: this.glbAsset.activeClipName,
      };
    }
    return {
      mode: 'stand-in',
      source: 'M2 Explorer Stand-In (drop mote-m2.glb to upgrade)',
      meshes: this.standIn.hitTargets.length,
      triangles: 0,
      bones: 0,
      morphs: [],
      animations: 0,
      activeClip: null,
    };
  }

  _applyGlbExpressionsAndRig(dt, time, pose) {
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
      }
      if (asset.actions[desired] && asset.activeClipName !== desired) {
        this.setAnimationClip(desired, 0.45);
      }
    }

    if (asset.mixer) {
      asset.mixer.update(this.behavior.calm ? dt * 0.22 : dt);
    }

    // 2. Drive all 7 canonical facial morph targets smoothly across Head, Lashes, Tooth & Tongue!
    const exprId = this.behavior.expressionId;
    const isDelight = exprId === 'delight';
    const isWink = exprId === 'wink';

    const morphWeights = {
      blink_L: isDelight ? 0.0 : THREE.MathUtils.clamp(pose.blinkL, 0, 1),
      blink_R: isDelight ? 0.0 : THREE.MathUtils.clamp(pose.blinkR, 0, 1),
      squint_L: isDelight ? THREE.MathUtils.clamp(pose.blinkL, 0, 1) : isWink ? 0.16 : 0.0,
      squint_R: isDelight ? THREE.MathUtils.clamp(pose.blinkR, 0, 1) : 0.0,
      mouth_close: THREE.MathUtils.clamp(1.0 - pose.mouthOpen * 1.15, 0, 1),
      mouth_o: THREE.MathUtils.clamp(pose.mouthRound * pose.mouthOpen, 0, 1),
      smile_wide: isDelight ? 0.85 : exprId === 'joy' ? 0.35 : isWink ? 0.45 : 0.0,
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
      const liftL = (pose.browRaise - 0.25) * 0.026 + pose.browTilt * 0.012;
      browL.position.copy(restL.position);
      browL.position.y += liftL;
      _tmpEuler.set(0, 0, -pose.browTilt * 0.22, 'XYZ');
      _tmpQuat.setFromEuler(_tmpEuler);
      browL.quaternion.copy(restL.quaternion).multiply(_tmpQuat);
    }
    if (browR && asset.boneRest.brow_r) {
      const restR = asset.boneRest.brow_r;
      const liftR = (pose.browRaise - 0.25) * 0.026 - pose.browTilt * 0.012;
      browR.position.copy(restR.position);
      browR.position.y += liftR;
      _tmpEuler.set(0, 0, pose.browTilt * 0.22, 'XYZ');
      _tmpQuat.setFromEuler(_tmpEuler);
      browR.quaternion.copy(restR.quaternion).multiply(_tmpQuat);
    }

    // 4. Reactive LED glow on robot cheek bars, ear-pods/shins/heels, and flickering star lantern!
    const ledPulse = 0.92 + 0.08 * Math.sin(time * 2.4);
    for (const m of asset.ledMaterials.cheek) {
      m.emissiveIntensity = (1.35 + pose.blush * 0.72 + pose.energy * 0.35) * ledPulse;
    }
    for (const m of asset.ledMaterials.amber) {
      m.emissiveIntensity = (1.65 + pose.energy * 0.45) * (0.94 + 0.06 * Math.sin(time * 3.1));
    }
    const lanternFlicker = 0.90 + 0.10 * Math.sin(time * 5.8) * Math.cos(time * 3.4);
    for (const m of asset.ledMaterials.lantern) {
      const baseInt = m.name === 'M2_Lantern_Star' ? 2.4 : 1.15;
      m.emissiveIntensity = baseInt * lanternFlicker;
    }

    this.glbLoader.update(time, pose.energy, pose.blush);
  }

  update(dt, time, camera) {
    const pose = this.behavior.update(dt, time);

    if (this.turntable && !this.behavior.calm) {
      this.turntableAngle += dt * 0.48;
    }

    this.rig.position.y = pose.floatY;
    this.rig.scale.set(pose.squashXZ, pose.squashY, pose.squashXZ);
    this.rig.rotation.z = pose.bodySwayZ;
    // Keep front dead-on +Z when authored M2 GLB is mounted so turnaround camera presets align cleanly!
    const baseYaw = this.glbAsset?.isAuthoredM2 && this.showGlb ? 0.0 : 0.24;
    this.rig.rotation.y = baseYaw + pose.bodyTurnY + this.turntableAngle;

    this.effects.root.rotation.y = this.turntableAngle;

    if (this.glbAsset && this.showGlb) {
      this._applyGlbExpressionsAndRig(dt, time, pose);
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
