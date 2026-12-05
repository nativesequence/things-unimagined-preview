import * as THREE from 'three';

/**
 * 60 FPS Real-Time Procedural GPU Cosmic Visor Face Shader for MOTE M2 — Revision 011-visor.
 *
 * Injected via `onBeforeCompile` into `MeshStandardMaterial` so full Three.js skeletal
 * skinning (`Head` bone + all 6 NLA animation clips) works seamlessly while rendering
 * resolution-independent SDF glowing peach-cream LED eyes, sweet smile, digital blush,
 * cursor-tracking gaze shift, natural blinking, audio-reactive shimmer, and deep
 * midnight-indigo cosmic stardust depth behind the curved optical visor glass.
 */
export function createVisorUniforms() {
  return {
    uVisorTime: { value: 0 },
    uVisorLook: { value: new THREE.Vector2(0, 0) },
    uVisorArch: { value: new THREE.Vector2(1.0, 1.0) },       // x = viewer-left, y = viewer-right (1 = ^ arch, 0 = oval)
    uVisorBlink: { value: new THREE.Vector2(0.0, 0.0) },      // natural blink squash [0..1]
    uVisorEyeScaleL: { value: new THREE.Vector2(1.0, 1.0) },  // viewer-left eye (rx, ry)
    uVisorEyeScaleR: { value: new THREE.Vector2(1.0, 1.0) },  // viewer-right eye (rx, ry)
    uVisorTopLid: { value: new THREE.Vector2(0.0, 0.0) },     // serene half-lid cut for Thinking
    uVisorMouthSmile: { value: 1.0 },                         // sweet curved ◡ smile weight
    uVisorMouthWidth: { value: 1.0 },                         // smile width multiplier (wider for Delight)
    uVisorMouthO: { value: 0.0 },                             // awe-struck glowing 'o' weight (Wonder/Surprise)
    uVisorMouthPensive: { value: 0.0 },                       // gentle pensive curve weight (Thinking)
    uVisorBlush: { value: 0.82 },                             // soft rosy-peach cheek glow
    uVisorEnergy: { value: 0.35 },                            // excitement + WebAudio resonance
    uVisorFxEnabled: { value: 1.0 },
  };
}

export function injectVisorFaceShader(mat, visorUniforms) {
  mat.onBeforeCompile = (shader) => {
    for (const [k, u] of Object.entries(visorUniforms)) {
      shader.uniforms[k] = u;
    }

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        varying vec2 vVisorUv;
        `
      )
      .replace(
        '#include <uv_vertex>',
        /* glsl */ `
        #include <uv_vertex>
        vVisorUv = uv;
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        varying vec2 vVisorUv;
        uniform float uVisorTime;
        uniform vec2 uVisorLook;
        uniform vec2 uVisorArch;
        uniform vec2 uVisorBlink;
        uniform vec2 uVisorEyeScaleL;
        uniform vec2 uVisorEyeScaleR;
        uniform vec2 uVisorTopLid;
        uniform float uVisorMouthSmile;
        uniform float uVisorMouthWidth;
        uniform float uVisorMouthO;
        uniform float uVisorMouthPensive;
        uniform float uVisorBlush;
        uniform float uVisorEnergy;
        uniform float uVisorFxEnabled;

        float visorHash(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.5);
          return fract(p.x * p.y);
        }

        // Smooth upper crescent arch SDF (exact IMG_1133.jpeg iconic happy ^ eye!)
        float sdUpperArch(vec2 p, float rx, float ry, float halfAng, float thick) {
          // Work in normalized ellipse coordinates for uniform visual thickness
          vec2 q = vec2(p.x / max(rx, 1e-3), p.y / max(ry, 1e-3));
          float r = length(q);
          float ang = (r > 1e-4) ? atan(q.x, q.y) : 0.0; // 0 at top (+Y)
          float clampedAng = clamp(ang, -halfAng, halfAng);
          vec2 closest = vec2(sin(clampedAng) * rx, cos(clampedAng) * ry);
          return length(p - closest) - thick;
        }

        // Smooth lower crescent smile SDF (sweet ◡ mouth!)
        float sdLowerSmile(vec2 p, float rx, float ry, float halfAng, float thick) {
          return sdUpperArch(vec2(p.x, -p.y), rx, ry, halfAng, thick);
        }

        // Smooth rounded oval LED eye SDF with optional upper-lid cut (Thinking) & blink squash
        float sdGlowingEye(vec2 p, vec2 scale, float blink, float topLid) {
          float rx = 0.098 * scale.x;
          float ry = max(0.014, 0.122 * scale.y * (1.0 - blink * 0.88));
          vec2 q = vec2(p.x / rx, p.y / ry);
          float lenQ = max(length(q), 1e-4);
          float dOval = (lenQ - 1.0) * min(rx, ry);
          if (topLid > 0.01) {
            float cutY = ry * (1.0 - topLid * 1.15);
            dOval = max(dOval, p.y - cutY);
          }
          return dOval;
        }

        float evalEyeLed(vec2 p, vec2 center, float tiltRad, float archMix, vec2 scale, float blink, float topLid) {
          vec2 rel = p - center;
          float ct = cos(tiltRad);
          float st = sin(tiltRad);
          vec2 rot = vec2(rel.x * ct - rel.y * st, rel.x * st + rel.y * ct);

          // Iconic IMG_1133 happy ^ arch (centered slightly lower so peak sits cleanly at eye height)
          float dArch = sdUpperArch(rot + vec2(0.0, 0.048), 0.132 * scale.x, 0.102 * scale.y, 1.18, 0.0175);
          // Luminous EVE/Astro-Bot glowing rounded oval (blink seamlessly compresses oval to cozy closed line!)
          float dOval = sdGlowingEye(rot, scale, blink, topLid);

          // Smooth morph between oval and happy arch
          float effArch = clamp(archMix, 0.0, 1.0);
          float maskArch = smoothstep(0.012, -0.008, dArch);
          float maskOval = smoothstep(0.012, -0.008, dOval);
          return mix(maskOval, maskArch, effArch);
        }

        float evalEyeGlow(vec2 p, vec2 center, float tiltRad, float archMix, vec2 scale, float blink, float topLid, float spread) {
          vec2 rel = p - center;
          float ct = cos(tiltRad);
          float st = sin(tiltRad);
          vec2 rot = vec2(rel.x * ct - rel.y * st, rel.x * st + rel.y * ct);
          float dArch = max(0.0, sdUpperArch(rot + vec2(0.0, 0.048), 0.132 * scale.x, 0.102 * scale.y, 1.18, 0.0175));
          float dOval = max(0.0, sdGlowingEye(rot, scale, blink, topLid));
          float gArch = exp(-dArch * spread);
          float gOval = exp(-dOval * spread);
          return mix(gOval, gArch, clamp(archMix, 0.0, 1.0));
        }
        `
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        // glTF UV has v=0 at top, v=1 at bottom; convert to aspect-corrected visor coords (X: -0.8..+0.8, Y: -0.5..+0.5)
        vec2 vp = vec2(vVisorUv.x - 0.5, 0.5 - vVisorUv.y);
        vec2 q = vec2(vp.x * 1.59, vp.y);
        float rad = length(vec2(vp.x * 1.85, vp.y * 2.05));

        // 1. Deep velvety midnight-indigo cosmic visor backing + warm lower bezel reflection pool (IMG_1133 look!)
        vec3 bgCol = mix(vec3(0.008, 0.007, 0.026), vec3(0.022, 0.016, 0.056), clamp(pow(max(rad, 1e-4), 1.65), 0.0, 1.0));
        float botGlow = exp(-pow((vp.y + 0.45) / 0.15, 2.0)) * exp(-pow(vp.x / 0.42, 2.0)) * 0.13;
        float sideWarm = exp(-pow((abs(vp.x) - 0.45) / 0.13, 2.0)) * clamp((-vp.y + 0.12) * 1.4, 0.0, 1.0) * 0.055;
        bgCol += vec3(0.95, 0.44, 0.22) * (botGlow + sideWarm);

        // Subtle animated cosmic nebula depth + twinkling pinpoint stardust behind dark curved glass
        vec2 starDrift = q + uVisorLook * 0.035 + vec2(uVisorTime * 0.008, -uVisorTime * 0.005) * uVisorFxEnabled;
        vec2 sc = floor(starDrift * 21.0);
        vec2 sl = fract(starDrift * 21.0) - 0.5;
        float srnd = visorHash(sc);
        float starDot = smoothstep(0.15, 0.0, length(sl)) * step(0.85, srnd);
        float twk = 0.55 + 0.45 * sin(uVisorTime * (2.2 + srnd * 4.0) + srnd * 25.0);
        vec3 starTint = mix(vec3(0.75, 0.80, 1.20), vec3(1.15, 0.85, 0.52), fract(srnd * 13.7));
        bgCol += starTint * starDot * twk * 0.30 * uVisorFxEnabled;

        // 2. Live cursor-tracking gaze shift inside curved visor!
        vec2 gazeShift = vec2(clamp(uVisorLook.x, -1.0, 1.0) * 0.085, clamp(uVisorLook.y, -1.0, 1.0) * 0.048);
        vec2 qFace = q - gazeShift;

        // Viewer-left (character right) and Viewer-right (character left) eyes
        vec2 cEyeL = vec2(-0.315, 0.032);
        vec2 cEyeR = vec2( 0.315, 0.032);

        float coreL = evalEyeLed(qFace, cEyeL,  0.12, uVisorArch.x, uVisorEyeScaleL, uVisorBlink.x, uVisorTopLid.x);
        float coreR = evalEyeLed(qFace, cEyeR, -0.12, uVisorArch.y, uVisorEyeScaleR, uVisorBlink.y, uVisorTopLid.y);
        float midL  = evalEyeGlow(qFace, cEyeL,  0.12, uVisorArch.x, uVisorEyeScaleL, uVisorBlink.x, uVisorTopLid.x, 22.0);
        float midR  = evalEyeGlow(qFace, cEyeR, -0.12, uVisorArch.y, uVisorEyeScaleR, uVisorBlink.y, uVisorTopLid.y, 22.0);
        float wideL = evalEyeGlow(qFace, cEyeL,  0.12, uVisorArch.x, uVisorEyeScaleL, uVisorBlink.x, uVisorTopLid.x, 8.5);
        float wideR = evalEyeGlow(qFace, cEyeR, -0.12, uVisorArch.y, uVisorEyeScaleR, uVisorBlink.y, uVisorTopLid.y, 8.5);

        // 3. Sweet glowing mouth (smooth blend of ◡ smile, 'o' ring, and pensive curve + audio shimmer!)
        vec2 mPos = qFace - vec2(0.0, -0.052) + gazeShift * 0.35;
        float audioBoost = 1.0 + uVisorEnergy * 0.14;
        float dSmile = sdLowerSmile(mPos - vec2(0.0, 0.025), 0.088 * uVisorMouthWidth, 0.056 * audioBoost, 1.15, 0.0105);
        float dRingO = abs(length(mPos - vec2(0.0, -0.012)) - (0.032 * audioBoost)) - 0.0095;
        float dPens  = sdUpperArch(mPos - vec2(0.012, -0.048), 0.062, 0.026, 1.05, 0.0095);

        float mCore =
          smoothstep(0.009, -0.005, dSmile) * uVisorMouthSmile +
          smoothstep(0.009, -0.005, dRingO) * uVisorMouthO +
          smoothstep(0.009, -0.005, dPens)  * uVisorMouthPensive;
        float mMid =
          exp(-max(0.0, dSmile) * 24.0) * uVisorMouthSmile +
          exp(-max(0.0, dRingO) * 24.0) * uVisorMouthO +
          exp(-max(0.0, dPens)  * 24.0) * uVisorMouthPensive;
        float mWide =
          exp(-max(0.0, dSmile) * 9.5) * uVisorMouthSmile +
          exp(-max(0.0, dRingO) * 9.5) * uVisorMouthO +
          exp(-max(0.0, dPens)  * 9.5) * uVisorMouthPensive;

        // 4. Soft rosy-peach digital cheek blush pools tucked below outer eye corners
        float blushL = exp(-dot((qFace - vec2(-0.43, -0.095)) * vec2(5.4, 11.0), (qFace - vec2(-0.43, -0.095)) * vec2(5.4, 11.0)));
        float blushR = exp(-dot((qFace - vec2( 0.43, -0.095)) * vec2(5.4, 11.0), (qFace - vec2( 0.43, -0.095)) * vec2(5.4, 11.0)));
        float blush = (blushL + blushR) * uVisorBlush * (0.24 + 0.14 * uVisorEnergy);

        // 5. Composite warm cream-peach-rose optical OLED radiance (calibrated for ACES Filmic + HalfFloat Bloom!)
        float ledCore = clamp(max(max(coreL, coreR), mCore), 0.0, 1.0);
        float ledMid  = clamp(max(max(midL, midR), mMid), 0.0, 1.0);
        float ledWide = clamp(max(max(wideL, wideR), mWide), 0.0, 1.0);

        vec3 colCore  = vec3(1.42, 1.18, 0.92) * (0.96 + 0.14 * uVisorEnergy);
        vec3 colMid   = vec3(1.12, 0.44, 0.34);
        vec3 colWide  = vec3(0.58, 0.16, 0.30);
        vec3 colBlush = vec3(0.92, 0.30, 0.40);

        vec3 finalRad = bgCol;
        finalRad += colBlush * blush;
        finalRad += colWide * ledWide * 0.28;
        finalRad += colMid  * ledMid  * 0.50;
        finalRad = mix(finalRad, colCore, ledCore);

        diffuseColor.rgb = vec3(0.008, 0.006, 0.018);
        totalEmissiveRadiance = clamp(finalRad, vec3(0.0), vec3(2.4));
        `
      );
  };
  mat.customProgramCacheKey = () => 'mote-m2-cosmic-visor-face-v2';
  mat.needsUpdate = true;
}
