import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { createVisorUniforms, injectVisorFaceShader } from './shaders/visorFace.js';

/**
 * Production Phase 4/5 GLB Loader & Real-Time Shader Upgrader for MOTE M2 — The Explorer.
 *
 * Specifically upgrades every authored semantic material from Blender Revisions 011-visor & 010-robot
 * (`M2_Visor_Screen`, `M2_Visor_Glass`, `M2_Robot_Ceramic_*`, `M2_Cosmic_Appendage`,
 * `M2_Robot_Galaxy_Core`, `M2_Galaxy_Veil`, `M2_Torso_Membrane`, `M2_Eye_Cornea`,
 * `M2_Robot_LED_*`, `M2_Hood_Velvet`, `M2_Cloak_Velvet`, `M2_Lantern_*`) into studio-grade
 * real-time physical PBR + skinned GPU shaders while preserving full compatibility with
 * arbitrary drag-and-drop GLBs.
 */
export class M2GlbLoader {
  constructor({ dracoPath = './draco/' } = {}) {
    this.loader = new GLTFLoader();
    this.loader.setMeshoptDecoder(MeshoptDecoder);

    const draco = new DRACOLoader();
    draco.setDecoderPath(dracoPath);
    this.dracoLoader = draco;
    this.loader.setDRACOLoader(draco);

    this.liveUniforms = {
      uM2Time: { value: 0 },
      uM2Energy: { value: 0.35 },
      uM2Blush: { value: 0.82 },
      uM2FxEnabled: { value: 1.0 },
    };
    this.visorUniforms = createVisorUniforms();
  }

  async tryLoadFromUrl(url) {
    try {
      const head = await fetch(url, { method: 'HEAD' });
      if (!head.ok) return null;
      const contentType = (head.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html')) return null;

      const gltf = await this.loader.loadAsync(url);
      return this._prepareLoadedAsset(gltf, url);
    } catch {
      return null;
    }
  }

  async loadFromFile(file) {
    const objectUrl = URL.createObjectURL(file);
    try {
      const gltf = await this.loader.loadAsync(objectUrl);
      return this._prepareLoadedAsset(gltf, file.name);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  _prepareLoadedAsset(gltf, sourceLabel) {
    const model = gltf.scene || gltf.scenes[0];
    if (!model) throw new Error('GLB file contained no scene.');

    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const targetHeight = 1.72;
    const maxDim = Math.max(size.y, 0.001);
    const scale = targetHeight / maxDim;

    const container = new THREE.Group();
    container.name = 'M2GlbNormalizedRoot';

    model.scale.setScalar(scale);
    model.position.set(
      -center.x * scale,
      -box.min.y * scale,
      -center.z * scale
    );
    container.add(model);

    const hitTargets = [];
    const morphMeshes = [];
    const bones = {};
    const boneRest = {};
    const ledMaterials = { cheek: [], amber: [], lantern: [] };
    const upgradedMats = new Map();
    let meshCount = 0;
    let triangleCount = 0;
    let isAuthoredM2 = false;
    let hasVisor = false;

    // First pass: detect whether this is our authored M2 master GLB & whether it uses the 011-visor head
    model.traverse((node) => {
      if (node.isMesh) {
        const mats = Array.isArray(node.material) ? node.material : [node.material];
        for (const m of mats) {
          if (m?.name && m.name.startsWith('M2_')) {
            isAuthoredM2 = true;
          }
          if (m?.name === 'M2_Visor_Screen') {
            hasVisor = true;
          }
        }
      }
    });

    model.traverse((node) => {
      if (node.isBone) {
        const key = node.name.toLowerCase();
        bones[key] = node;
        boneRest[key] = {
          position: node.position.clone(),
          quaternion: node.quaternion.clone(),
          rotation: node.rotation.clone(),
        };
      }
      if (!node.isMesh) return;
      meshCount++;
      if (node.geometry?.index) {
        triangleCount += Math.round(node.geometry.index.count / 3);
      } else if (node.geometry?.attributes?.position) {
        triangleCount += Math.round(node.geometry.attributes.position.count / 3);
      }

      // Skip raycast hits on transparent shells so pointer hits solid surfaces cleanly
      const primaryMatName = (Array.isArray(node.material) ? node.material[0]?.name : node.material?.name) || '';
      const isTransparentShell =
        primaryMatName === 'M2_Eye_Cornea' ||
        primaryMatName === 'M2_Visor_Glass' ||
        primaryMatName === 'M2_Torso_Membrane' ||
        primaryMatName === 'M2_Galaxy_Veil';

      node.castShadow = !isTransparentShell && primaryMatName !== 'M2_Cosmic_Appendage';
      node.receiveShadow = !isTransparentShell;
      if (!isTransparentShell) {
        hitTargets.push(node);
      }

      if (
        primaryMatName === 'M2_Eye_Cornea' ||
        primaryMatName === 'M2_Visor_Glass' ||
        primaryMatName === 'M2_Torso_Membrane'
      ) {
        node.renderOrder = 6;
      } else if (primaryMatName === 'M2_Galaxy_Veil') {
        node.renderOrder = 4;
      } else if (primaryMatName === 'M2_Cosmic_Appendage') {
        node.renderOrder = 5;
      }

      if (node.morphTargetDictionary && node.morphTargetInfluences) {
        morphMeshes.push(node);
      }

      if (Array.isArray(node.material)) {
        node.material = node.material.map((m) =>
          this._processMaterial(m, isAuthoredM2, upgradedMats, ledMaterials)
        );
      } else if (node.material) {
        node.material = this._processMaterial(node.material, isAuthoredM2, upgradedMats, ledMaterials);
      }
    });

    // Embedded glTF AnimationClips mapped by name
    let mixer = null;
    const actions = {};
    const clipNames = [];
    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(model);
      for (const clip of gltf.animations) {
        const action = mixer.clipAction(clip);
        actions[clip.name] = action;
        clipNames.push(clip.name);
      }
      // Start smoothly on Idle_Explorer (or first clip)
      const initialClip = actions.Idle_Explorer || actions[clipNames[0]];
      if (initialClip) {
        initialClip.reset().play();
      }
    }

    return {
      sourceLabel,
      isAuthoredM2,
      hasVisor,
      container,
      model,
      hitTargets,
      morphMeshes,
      bones,
      boneRest,
      ledMaterials,
      mixer,
      actions,
      clipNames,
      activeClipName: actions.Idle_Explorer ? 'Idle_Explorer' : clipNames[0] || null,
      meshCount,
      triangleCount,
      boneCount: Object.keys(bones).length,
      morphTargetNames: morphMeshes[0] ? Object.keys(morphMeshes[0].morphTargetDictionary) : [],
      animationCount: clipNames.length,
    };
  }

  _processMaterial(mat, isAuthoredM2, cache, ledMaterials) {
    if (!mat) return mat;
    if (cache.has(mat.uuid)) return cache.get(mat.uuid);

    if (mat.map) {
      mat.map.colorSpace = THREE.SRGBColorSpace;
      mat.map.anisotropy = 8;
    }
    if (mat.emissiveMap) {
      mat.emissiveMap.colorSpace = THREE.SRGBColorSpace;
      mat.emissiveMap.anisotropy = 8;
    }

    if (!isAuthoredM2) {
      this._enhanceGenericMaterial(mat);
      cache.set(mat.uuid, mat);
      return mat;
    }

    const name = mat.name || '';
    let outMat = mat;

    // 0. Revision 011-visor Curved Cosmic OLED Screen + Crystal-Clear Optical Glass Dome!
    if (name === 'M2_Visor_Screen') {
      outMat = new THREE.MeshStandardMaterial({
        name,
        color: new THREE.Color('#060410'),
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 1.0,
        roughness: 0.92,
        metalness: 0.0,
        envMapIntensity: 0.04,
      });
      injectVisorFaceShader(outMat, this.visorUniforms);
    } else if (name === 'M2_Visor_Glass') {
      outMat = new THREE.MeshPhysicalMaterial({
        name,
        color: new THREE.Color('#000000'),
        roughness: 0.10,
        metalness: 0.0,
        clearcoat: 0.62,
        clearcoatRoughness: 0.11,
        ior: 1.38,
        reflectivity: 0.52,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        envMapIntensity: 0.34,
      });
    } else if (name === 'M2_Visor_InnerRim') {
      outMat.color?.set('#12101a');
      outMat.roughness = 0.26;
      outMat.metalness = 0.72;
      outMat.envMapIntensity = 0.85;
    }
    // 1. Creamy Satin Porcelain Faceplate & Chassis (warm tactile clearcoat PBR, zero white wash!)
    else if (name === 'M2_Robot_Ceramic_Face' || name === 'M2_Robot_Ceramic_Body') {
      outMat = this._toPhysical(mat, {
        roughness: name === 'M2_Robot_Ceramic_Face' ? 0.28 : 0.30,
        metalness: 0.02,
        clearcoat: 0.34,
        clearcoatRoughness: 0.14,
        envMapIntensity: 0.72,
      });
      if (outMat.normalScale) outMat.normalScale.set(0.12, 0.12);
    }
    // 2. Royal Velvet Hood & Cloak with Metallic Gold Embroidery ORM + Deep Royal Violet Sheen!
    else if (name === 'M2_Hood_Velvet' || name === 'M2_Cloak_Velvet') {
      outMat = this._toPhysical(mat, {
        color: new THREE.Color('#cfc2ff'),
        sheen: 0.58,
        sheenColor: new THREE.Color('#7040f5'),
        sheenRoughness: 0.58,
        emissiveIntensity: 0.36,
        envMapIntensity: 0.72,
      });
      if (outMat.normalScale) outMat.normalScale.set(0.28, 0.28);
    }
    // 3. Smooth Tactile Scarf & Grained Explorer Leather (eliminate noisy bump aliasing!)
    else if (name === 'M2_Scarf_Rust' || name.startsWith('M2_Leather_')) {
      outMat.envMapIntensity = 0.62;
      if (outMat.normalScale) outMat.normalScale.set(0.18, 0.18);
    }
    // 4. Crystal-Clear Additive Specular Eye Cornea (jet-black obsidian pupils + FP16-safe crisp catchlights!)
    else if (name === 'M2_Eye_Cornea') {
      outMat = new THREE.MeshPhysicalMaterial({
        name,
        color: new THREE.Color('#000000'),
        roughness: 0.085,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.085,
        ior: 1.46,
        reflectivity: 0.98,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        envMapIntensity: 1.85,
      });
    }
    // 5. Deep Soulful Violet-Amber Iris & Sclera
    else if (name === 'M2_Eye_Iris') {
      outMat.roughness = 0.32;
      outMat.emissiveIntensity = 0.16;
      outMat.envMapIntensity = 0.28;
    } else if (name === 'M2_Eye_Sclera') {
      outMat.roughness = 0.22;
      outMat.envMapIntensity = 0.45;
    }
    // 6. Translucent Golden-Rimmed Cosmic Appendages (Skinned GPU Nebula + Internal Twinkling Stardust!)
    else if (name === 'M2_Cosmic_Appendage') {
      outMat = new THREE.MeshStandardMaterial({
        name,
        color: new THREE.Color('#5a24c8'),
        emissive: new THREE.Color('#5a24c8'),
        emissiveIntensity: 0.85,
        roughness: 0.24,
        metalness: 0.0,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        side: THREE.FrontSide,
      });
      this._injectCosmicAppendageShader(outMat);
    }
    // 7. Rotating Deep Jewel-Violet Spiral Galaxy Belly Core + Parallax Veil + Clear Fresnel Dome!
    else if (name === 'M2_Robot_Galaxy_Core' || name === 'M2_Galaxy_Core') {
      outMat.roughness = 0.42;
      outMat.emissiveIntensity = 1.05;
      outMat.envMapIntensity = 0.25;
      this._injectRotatingGalaxyShader(outMat, 0.22, 1.48);
    } else if (name === 'M2_Galaxy_Veil') {
      outMat.transparent = true;
      outMat.opacity = 0.32;
      outMat.depthWrite = false;
      outMat.blending = THREE.AdditiveBlending;
      outMat.emissiveIntensity = 0.62;
      this._injectRotatingGalaxyShader(outMat, -0.34, 1.35);
    } else if (name === 'M2_Torso_Membrane') {
      outMat = new THREE.MeshPhysicalMaterial({
        name,
        color: new THREE.Color('#d8b4ff'),
        roughness: 0.09,
        metalness: 0.0,
        clearcoat: 0.85,
        clearcoatRoughness: 0.09,
        transparent: true,
        opacity: 0.06,
        depthWrite: false,
        envMapIntensity: 1.15,
      });
    }
    // 8. Reactive Glowing Peach Cheek LEDs & Golden Amber Robot Tech LEDs
    else if (name === 'M2_Robot_LED_Cheek') {
      outMat.color.set('#ffa660');
      outMat.emissive.set('#ff7e2c');
      outMat.emissiveIntensity = 1.85;
      outMat.roughness = 0.14;
      ledMaterials.cheek.push(outMat);
    } else if (name === 'M2_Robot_LED_Amber') {
      outMat.color.set('#ffc050');
      outMat.emissive.set('#ff921c');
      outMat.emissiveIntensity = 2.15;
      outMat.roughness = 0.14;
      ledMaterials.amber.push(outMat);
    }
    // 9. Glowing Star Lantern Core & Warm Amber Glass
    else if (name === 'M2_Lantern_Star' || name === 'M2_Lantern_Glass') {
      if (name === 'M2_Lantern_Star') {
        outMat.emissive.set('#ffd268');
        outMat.emissiveIntensity = 2.6;
      } else {
        outMat.transparent = true;
        outMat.opacity = 0.72;
        outMat.emissive.set('#ff8e1e');
        outMat.emissiveIntensity = 1.25;
      }
      ledMaterials.lantern.push(outMat);
    }
    // 10. Brushed Gold, Goggle Lenses, Starry Cloak Lining, Iridescent Lilac Hair
    else if (name === 'M2_Robot_Gold_Trim' || name === 'M2_Gold_Brass' || name === 'M2_Gold_Piping') {
      outMat.envMapIntensity = 1.25;
      if (outMat.normalScale) outMat.normalScale.set(0.14, 0.14);
    } else if (name === 'M2_Goggle_Lens') {
      outMat = this._toPhysical(mat, {
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.09,
        emissiveIntensity: 0.55,
        envMapIntensity: 1.35,
      });
    } else if (name === 'M2_Cloak_Lining') {
      outMat.emissiveIntensity = 0.78;
      outMat.envMapIntensity = 0.45;
    } else if (name === 'M2_Lilac_Hair') {
      outMat = this._toPhysical(mat, {
        roughness: 0.32,
        clearcoat: 0.35,
        sheen: 0.55,
        sheenColor: new THREE.Color('#e898ff'),
        emissive: new THREE.Color('#5a2298'),
        emissiveIntensity: 0.18,
        envMapIntensity: 0.85,
      });
    } else if ('envMapIntensity' in outMat) {
      outMat.envMapIntensity = 0.78;
      if (outMat.normalScale) outMat.normalScale.set(0.20, 0.20);
    }

    cache.set(mat.uuid, outMat);
    return outMat;
  }

  _toPhysical(src, overrides) {
    const p = new THREE.MeshPhysicalMaterial({
      name: src.name,
      color: src.color?.clone() || new THREE.Color('#ffffff'),
      map: src.map || null,
      normalMap: src.normalMap || null,
      normalScale: src.normalScale?.clone() || new THREE.Vector2(1, 1),
      roughnessMap: src.roughnessMap || null,
      metalnessMap: src.metalnessMap || null,
      aoMap: src.aoMap || null,
      emissive: src.emissive?.clone() || new THREE.Color('#000000'),
      emissiveMap: src.emissiveMap || null,
      emissiveIntensity: src.emissiveIntensity ?? 1.0,
      roughness: src.roughness ?? 0.5,
      metalness: src.metalness ?? 0.0,
      vertexColors: src.vertexColors ?? false,
      side: src.side ?? THREE.FrontSide,
      ...overrides,
    });
    return p;
  }

  _injectCosmicAppendageShader(mat) {
    const liveUniforms = this.liveUniforms;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uM2Time = liveUniforms.uM2Time;
      shader.uniforms.uM2Energy = liveUniforms.uM2Energy;
      shader.uniforms.uM2FxEnabled = liveUniforms.uM2FxEnabled;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vCosWorldPos;
          varying vec3 vCosLocalPos;
          `
        )
        .replace(
          '#include <worldpos_vertex>',
          /* glsl */ `
          #include <worldpos_vertex>
          vCosLocalPos = transformed;
          vCosWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vCosWorldPos;
          varying vec3 vCosLocalPos;
          uniform float uM2Time;
          uniform float uM2Energy;
          uniform float uM2FxEnabled;

          float cosHash(vec3 p) {
            p = fract(p * 0.1031);
            p += dot(p, p.zyx + 31.32);
            return fract((p.x + p.y) * p.z);
          }
          float cosNoise(vec3 p) {
            vec3 i = floor(p);
            vec3 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(cosHash(i), cosHash(i + vec3(1,0,0)), f.x),
                  mix(cosHash(i + vec3(0,1,0)), cosHash(i + vec3(1,1,0)), f.x), f.y),
              mix(mix(cosHash(i + vec3(0,0,1)), cosHash(i + vec3(1,0,1)), f.x),
                  mix(cosHash(i + vec3(0,1,1)), cosHash(i + vec3(1,1,1)), f.x), f.y),
              f.z
            );
          }
          `
        )
        .replace(
          '#include <emissivemap_fragment>',
          /* glsl */ `
          #include <emissivemap_fragment>
          vec3 Nv = normalize(normal + vec3(0.0, 0.0, 1e-5));
          vec3 Vv = normalize(vViewPosition + vec3(0.0, 0.0, 1e-5));
          float ndv = clamp(dot(Nv, Vv), 0.0, 1.0);
          float fres = pow(max(1.0 - ndv, 1e-4), 2.15);

          vec3 np = vCosLocalPos * 4.2 + vec3(0.0, uM2Time * 0.14, -uM2Time * 0.10);
          float n1 = cosNoise(np);
          float n2 = cosNoise(np * 2.1 + vec3(n1 * 1.5));

          vec3 cIndigo = vec3(0.10, 0.04, 0.42);
          vec3 cViolet = vec3(0.36, 0.09, 0.74);
          vec3 cCyan   = vec3(0.14, 0.44, 0.88);
          vec3 cOrchid = vec3(0.76, 0.22, 0.58);
          vec3 cGoldRim = vec3(1.55, 0.96, 0.36);

          vec3 neb = mix(cIndigo, cViolet, smoothstep(0.18, 0.78, n1));
          neb = mix(neb, cCyan, smoothstep(0.35, 0.85, n2) * 0.52);
          neb = mix(neb, cOrchid, smoothstep(0.50, 0.90, n1 * n2 * 1.6) * 0.58);

          // Fine twinkling stardust suspended inside the translucent cosmic lobes
          vec3 sc = floor(vCosLocalPos * 34.0);
          vec3 sl = fract(vCosLocalPos * 34.0) - 0.5;
          float rnd = cosHash(sc);
          float star = smoothstep(0.15, 0.0, length(sl)) * step(0.83, rnd);
          float twk = 0.65 + 0.35 * sin(uM2Time * (2.5 + rnd * 4.5) + rnd * 28.0);
          vec3 starCol = mix(vec3(0.65, 0.88, 1.3), vec3(1.45, 1.15, 0.68), fract(rnd * 17.3));

          vec3 finalCol = neb * (0.74 + 0.18 * uM2Energy) + starCol * star * twk * 1.15;
          finalCol += cGoldRim * fres * (0.95 + 0.25 * uM2Energy) * uM2FxEnabled;
          diffuseColor.rgb = neb * 0.50;
          diffuseColor.a = clamp(0.70 + fres * 0.28, 0.66, 0.96);
          totalEmissiveRadiance = clamp(finalCol, vec3(0.0), vec3(2.4));
          `
        );
    };
    mat.customProgramCacheKey = () => 'mote-m2-cosmic-appendage-v3';
    mat.needsUpdate = true;
  }

  _injectRotatingGalaxyShader(mat, spinSpeed, contrastGamma) {
    const liveUniforms = this.liveUniforms;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uM2Time = liveUniforms.uM2Time;
      shader.uniforms.uM2Energy = liveUniforms.uM2Energy;
      shader.uniforms.uM2FxEnabled = liveUniforms.uM2FxEnabled;
      shader.uniforms.uSpinSpeed = { value: spinSpeed };
      shader.uniforms.uContrastGamma = { value: contrastGamma };

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          uniform float uM2Time;
          uniform float uM2Energy;
          uniform float uM2FxEnabled;
          uniform float uSpinSpeed;
          uniform float uContrastGamma;
          `
        )
        .replace(
          '#include <map_fragment>',
          /* glsl */ `
          #ifdef USE_MAP
            vec2 gUv = vMapUv - vec2(0.5);
            float gAng = uM2Time * uSpinSpeed * uM2FxEnabled;
            float gc = cos(gAng);
            float gs = sin(gAng);
            vec2 rotUv = vec2(gUv.x * gc - gUv.y * gs, gUv.x * gs + gUv.y * gc) + vec2(0.5);
            vec4 sampledDiffuseColor = texture2D(map, rotUv);
            sampledDiffuseColor.rgb = pow(max(sampledDiffuseColor.rgb, vec3(1e-4)), vec3(uContrastGamma));
            diffuseColor *= sampledDiffuseColor;
          #endif
          `
        )
        .replace(
          '#include <emissivemap_fragment>',
          /* glsl */ `
          #ifdef USE_EMISSIVEMAP
            vec2 eUv = vEmissiveMapUv - vec2(0.5);
            float eAng = uM2Time * uSpinSpeed * uM2FxEnabled;
            float ec = cos(eAng);
            float es = sin(eAng);
            vec2 rotEUv = vec2(eUv.x * ec - eUv.y * es, eUv.x * es + eUv.y * ec) + vec2(0.5);
            vec4 emissiveColor = texture2D(emissiveMap, rotEUv);
            emissiveColor.rgb = pow(max(emissiveColor.rgb, vec3(1e-4)), vec3(uContrastGamma));
            float pulse = 0.92 + 0.14 * sin(uM2Time * 2.1) + 0.25 * uM2Energy;
            totalEmissiveRadiance *= emissiveColor.rgb * pulse;
          #endif
          `
        );
    };
    mat.customProgramCacheKey = () => `mote-m2-rotating-galaxy-${spinSpeed.toFixed(2)}`;
    mat.needsUpdate = true;
  }

  _enhanceGenericMaterial(mat) {
    if (mat.userData?.__m2Enhanced) return;
    mat.userData = mat.userData || {};
    mat.userData.__m2Enhanced = true;
    if ('envMapIntensity' in mat) {
      mat.envMapIntensity = Math.max(mat.envMapIntensity ?? 1.0, 1.15);
    }
  }

  update(time, energy = 0.35, blush = 0.82) {
    this.liveUniforms.uM2Time.value = time;
    this.liveUniforms.uM2Energy.value = energy;
    this.liveUniforms.uM2Blush.value = blush;
  }

  setFxEnabled(enabled) {
    this.liveUniforms.uM2FxEnabled.value = enabled ? 1.0 : 0.0;
    this.visorUniforms.uVisorFxEnabled.value = enabled ? 1.0 : 0.0;
  }
}
