const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/three.webgpu-hIrp3jm4.js","assets/three-2JBxE6Pl.js"])))=>i.map(i=>d[i]);
import{M as E,O as Lt,B as ie,F as xe,S as N,U as Ne,V as C,W as Ce,H as Fe,N as Qt,T as Zt,C as P,a as M,A as Y,b as K,R as $t,c as ze,d as es,L as ts,e as ss,f as as,g as Ct,h as is,i as os,j as ns,P as rs,k as Ft,l as fe,D as le,m as Dt,n as ls,o as J,p as cs,q as Z,r as hs,s as De,t as j,u as ds,v as ve,w as ge,Q as Re,x as bt,y as us,z as ps,E as bs,G as tt,I as jt,J as Gt,K as ce,X as Be,Y as H,Z as $,_ as fs,$ as st,a0 as Ue,a1 as ms,a2 as ft,a3 as Ot,a4 as gs,a5 as vs,a6 as ae,a7 as It,a8 as Nt,a9 as zt,aa as ws,ab as xs,ac as ys,ad as at,ae as Bt,af as it,ag as Ts,ah as _s,ai as je,aj as Ye,ak as Ms,al as se,am as ks,an as Rs,ao as Ss,ap as Es,aq as Ps,ar as Ge,as as O,at as As,au as Ls,av as Cs,aw as Fs,ax as Ut,ay as mt,az as gt,aA as vt,aB as wt,aC as he,aD as Ds,aE as Ht,aF as js,aG as Gs,aH as Os,aI as te,aJ as Is,aK as Ns,aL as zs,aM as oe,aN as _e,aO as xt,aP as Bs,aQ as Us,aR as Hs,aS as qs}from"./three-2JBxE6Pl.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();function Ks(){const h=new URLSearchParams(window.location.search),e=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1,t=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||window.innerWidth<=540;let s=(h.get("tier")||"").toLowerCase();["high","balanced","low"].includes(s)||(s=t?"balanced":"high");const i={high:{maxDpr:2,bloom:!0,bloomStrength:.22,bloomRadius:.4,bloomThreshold:1.45,shadowMapSize:1024},balanced:{maxDpr:1.5,bloom:!0,bloomStrength:.18,bloomRadius:.36,bloomThreshold:1.5,shadowMapSize:512},low:{maxDpr:1,bloom:!1,bloomStrength:0,bloomRadius:0,bloomThreshold:1,shadowMapSize:512}},a=["joy","wonder","surprise","curiosity","delight","thinking","wink"],o=(h.get("expr")||h.get("mood")||"joy").toLowerCase(),r=a.includes(o)?o:"joy",n=["sanctuary","turnaround","gallery"],l=(h.get("env")||"sanctuary").toLowerCase(),c=n.includes(l)?l:"sanctuary",d=(h.get("renderer")||"auto").toLowerCase();return{tier:s,profile:i[s],calm:h.get("calm")==="1"||e,expression:r,env:c,fx:h.get("fx")!=="0",debug:h.get("debug")==="1",freeze:h.get("freeze")==="1",isMobile:t,rendererPref:["webgpu","webgl2","auto"].includes(d)?d:"auto"}}const Ws="modulepreload",Vs=function(h){return"/things-unimagined-preview/mote/"+h},yt={},Js=function(e,t,s){let i=Promise.resolve();if(t&&t.length>0){let o=function(l){return Promise.all(l.map(c=>Promise.resolve(c).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),n=r?.nonce||r?.getAttribute("nonce");i=o(t.map(l=>{if(l=Vs(l),l in yt)return;yt[l]=!0;const c=l.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":Ws,c||(u.as="script"),u.crossOrigin="",u.href=l,n&&u.setAttribute("nonce",n),document.head.appendChild(u),c)return new Promise((p,x)=>{u.addEventListener("load",p),u.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return i.then(o=>{for(const r of o||[])r.status==="rejected"&&a(r.reason);return e().catch(a)})},Oe={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Te{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ys=new Lt(-1,1,1,-1,0,1);class Xs extends ie{constructor(){super(),this.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xe([0,2,0,0,2,0],2))}}const Qs=new Xs;class rt{constructor(e){this._mesh=new E(Qs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ys)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Zs extends Te{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof N?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ne.clone(e.uniforms),this.material=new N({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rt(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Tt extends Te{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class $s extends Te{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ea{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new C);this._width=s.width,this._height=s.height,t=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zs(Oe),this.copyPass.material.blending=Qt,this.timer=new Zt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let i=0,a=this.passes.length;i<a;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){const r=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Tt!==void 0&&(o instanceof Tt?s=!0:o instanceof $s&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ta extends Te{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new P}render(e,t,s){const i=e.autoClear;e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const sa={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new P(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ye extends Te{constructor(e,t=1,s,i){super(),this.strength=t,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new C(e.x,e.y):new C(256,256),this.clearColor=new P(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(a,o,{type:Fe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Ce(a,o,{type:Fe,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Ce(a,o,{type:Fe,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),o=Math.round(o/2)}const r=sa;this.highPassUniforms=Ne.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new N({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new C(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ne.clone(Oe.uniforms),this.blendMaterial=new N({uniforms:this.copyUniforms,vertexShader:Oe.vertexShader,fragmentShader:Oe.fragmentShader,premultipliedAlpha:!0,blending:Y,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new P,this._oldClearAlpha=1,this._basic=new K,this._fsQuad=new rt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new C(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[n].uniforms.direction.value=ye.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=ye.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],s=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(s*s))/s);const i=[],a=[];for(let o=1;o<e;o+=2){const r=t[o],n=o+1<e?t[o+1]:0,l=r+n;i.push((o*r+(o+1)*n)/l),a.push(l)}return new N({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new N({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ye.BlurDirectionX=new C(1,0);ye.BlurDirectionY=new C(0,1);const Ae={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class aa extends Te{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ne.clone(Ae.uniforms),this.material=new $t({name:Ae.name,uniforms:this.uniforms,vertexShader:Ae.vertexShader,fragmentShader:Ae.fragmentShader}),this._fsQuad=new rt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===es&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ts?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ss?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===as?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ct?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===is?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===os?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ns&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function ia(h){const e=new rs(h);e.compileEquirectangularShader();const t=new Ft;t.background=new P("#2c2434");const s=new E(new fe(7,7),new K({color:new P(1.45,1.34,1.24),side:le}));s.position.set(-1.5,5.5,2.2),s.lookAt(0,1.2,0),t.add(s);const i=new E(new fe(3.2,6.5),new K({color:new P(.75,.7,.98),side:le}));i.position.set(-6,2.2,1.8),i.lookAt(0,1.2,0),t.add(i);const a=new E(new fe(3.8,6),new K({color:new P(1.35,.96,.72),side:le}));a.position.set(5.8,2.4,-.5),a.lookAt(0,1.2,0),t.add(a);const o=new E(new fe(14,14),new K({color:new P(.32,.26,.24),side:le}));o.position.set(0,-3.5,0),o.rotation.x=-Math.PI*.5,t.add(o);const r=e.fromScene(t,.04);return e.dispose(),r.texture}const Ie={sanctuary:{id:"sanctuary",label:"Sanctuary",caption:"Enchanted twilight-violet observatory with warm golden bounce (M2 sheet hero lighting)",topColor:"#100b1c",midColor:"#1e152c",floorColor:"#2c1d2e",horizonGlow:"#4d2842",shadowOpacity:.68,keyIntensity:1.45,fillIntensity:.62,rimIntensity:1.35,exposure:.86,darkMode:1,uiTheme:"dark"},turnaround:{id:"turnaround",label:"Turnaround",caption:"Neutral matte charcoal-plum sculpt studio (M2 turnaround inspection lighting)",topColor:"#191620",midColor:"#221d28",floorColor:"#2b2430",horizonGlow:"#372e40",shadowOpacity:.6,keyIntensity:1.5,fillIntensity:.72,rimIntensity:1.15,exposure:.88,darkMode:1,uiTheme:"dark"},gallery:{id:"gallery",label:"Gallery",caption:"Things Unimagined Bone limestone museum daylight vitrine",topColor:"#cdc5b9",midColor:"#ddd6cc",floorColor:"#e7e0d6",horizonGlow:"#f2ece2",shadowOpacity:.34,keyIntensity:1.35,fillIntensity:.68,rimIntensity:.9,exposure:.82,darkMode:0,uiTheme:"light"}},oa=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,na=`
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uFloorColor;
  uniform vec3 uHorizonGlow;

  varying vec3 vWorldPos;

  void main() {
    vec3 dir = normalize(vWorldPos - vec3(0.0, 1.0, 0.0));
    float h = dir.y;

    vec3 col = mix(uMidColor, uTopColor, smoothstep(-0.05, 0.62, h));
    col = mix(col, uFloorColor, smoothstep(0.05, -0.30, h));

    float dSpot = length(dir.xy - vec2(0.0, 0.02)) * 2.0;
    float backSpot = exp(-(dSpot * dSpot));
    col = mix(col, uHorizonGlow, backSpot * 0.28);

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), 1.0);
  }
`,ra=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,la=`
  uniform float uOpacity;
  uniform vec3 uShadowColor;
  uniform vec3 uBounceColor;
  uniform float uHoverFade;

  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    vec2 bootL = (p - vec2(-0.10, 0.02)) * vec2(4.0, 4.4);
    vec2 bootR = (p - vec2( 0.10, 0.02)) * vec2(4.0, 4.4);
    vec2 bodySoft = p * vec2(1.85, 2.05);

    float contact = exp(-dot(bootL, bootL) * 2.2) * 0.85 + exp(-dot(bootR, bootR) * 2.2) * 0.85;
    float penumbra = exp(-dot(bodySoft, bodySoft) * 1.65) * 0.55;
    // Warm amber ground light bounce from the dangling starlight lantern on M2's right side!
    vec2 lanternSpot = (p - vec2(-0.30, 0.06)) * 2.4;
    float lanternGlow = exp(-dot(lanternSpot, lanternSpot) * 1.8) * 0.32;

    float alpha = clamp((contact * uHoverFade + penumbra) * uOpacity, 0.0, 0.85);
    vec3 col = mix(uShadowColor, uBounceColor, lanternGlow);

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), alpha);
  }
`;class ca{constructor(e,t){this.canvas=e,this.config=t,this.envId=t.env||"sanctuary",this.sceneStats={calls:0,triangles:0},this.scene=new Ft,this.camera=new Dt(34,window.innerWidth/window.innerHeight,.1,60),this._updateCameraFov(window.innerWidth,window.innerHeight),this.renderer=new ls({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.freeze}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.profile.maxDpr)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Ct,this.renderer.toneMappingExposure=Ie[this.envId].exposure,this.renderer.outputColorSpace=J,this.renderer.info.autoReset=!1,this.rendererLabel="WebGL2 (ACES Filmic + HalfFloat Bloom)",this.webgpuStatus={apiPresent:!!navigator.gpu,adapterAvailable:!1,adapterInfo:null,active:!1},this.scene.environment=ia(this.renderer),this._buildCycloramaAndFloor(),this._buildStudioLights(),this._buildPostProcessing(),this.setEnvironment(this.envId),this._probeWebGPU()}async _probeWebGPU(){if(navigator.gpu)try{const e=await navigator.gpu.requestAdapter();e&&(this.webgpuStatus.adapterAvailable=!0,this.webgpuStatus.adapterInfo=e.info?.description||e.info?.architecture||"hardware-adapter",this.config.rendererPref==="webgpu"&&(await Js(()=>import("./three.webgpu-hIrp3jm4.js"),__vite__mapDeps([0,1])))?.WebGPURenderer&&(this.webgpuStatus.moduleReady=!0))}catch{this.webgpuStatus.adapterAvailable=!1}}_buildCycloramaAndFloor(){this.cycloramaMat=new N({uniforms:{uTopColor:{value:new P("#120d1f")},uMidColor:{value:new P("#241933")},uFloorColor:{value:new P("#362334")},uHorizonGlow:{value:new P("#61344d")}},vertexShader:oa,fragmentShader:na,side:cs,depthWrite:!1}),this.cyclorama=new E(new Z(28,32,24),this.cycloramaMat),this.cyclorama.renderOrder=-10,this.scene.add(this.cyclorama),this.shadowMat=new N({uniforms:{uOpacity:{value:.62},uShadowColor:{value:new P("#090612")},uBounceColor:{value:new P("#7a4522")},uHoverFade:{value:1}},vertexShader:ra,fragmentShader:la,transparent:!0,depthWrite:!1}),this.groundShadow=new E(new fe(3.2,3.2),this.shadowMat),this.groundShadow.rotation.x=-Math.PI*.5,this.groundShadow.position.set(0,.002,0),this.groundShadow.renderOrder=-2,this.scene.add(this.groundShadow)}_buildStudioLights(){this.hemiLight=new hs("#f2e2ff","#482e2a",.48),this.scene.add(this.hemiLight),this.keyLight=new De("#ffecd6",1.45),this.keyLight.position.set(2.6,3.8,3.6),this.scene.add(this.keyLight),this.fillLight=new De("#c4a8ff",1.25),this.fillLight.position.set(-3.4,2.2,2.4),this.scene.add(this.fillLight),this.rimLight=new De("#ffc488",2.15),this.rimLight.position.set(-1.4,2.8,-3.5),this.scene.add(this.rimLight)}_buildPostProcessing(){const{profile:e}=this.config,t=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float"));if(this.useBloom=e.bloom&&s,!this.useBloom){this.composer=null;return}const i=window.innerWidth,a=window.innerHeight,o=Math.min(window.devicePixelRatio||1,e.maxDpr);this.composer=new ea(this.renderer),this.composer.setPixelRatio(o),this.composer.setSize(i,a);const r=new ta(this.scene,this.camera);this.bloomPass=new ye(new C(i,a),e.bloomStrength,e.bloomRadius,e.bloomThreshold),this.bloomPass.materialHighPassFilter?.fragmentShader&&(this.bloomPass.materialHighPassFilter.fragmentShader=this.bloomPass.materialHighPassFilter.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel = texture2D( tDiffuse, vUv ); texel.r = (texel.r >= 0.0 && texel.r < 65000.0) ? min(texel.r, 12.0) : 0.0; texel.g = (texel.g >= 0.0 && texel.g < 65000.0) ? min(texel.g, 12.0) : 0.0; texel.b = (texel.b >= 0.0 && texel.b < 65000.0) ? min(texel.b, 12.0) : 0.0;"),this.bloomPass.materialHighPassFilter.needsUpdate=!0);const n=new aa;n.needsSwap=!1,n.material.depthTest=!1,n.material.depthWrite=!1,this.composer.addPass(r),this.composer.addPass(this.bloomPass),this.composer.addPass(n)}setEnvironment(e){const t=Ie[e]||Ie.sanctuary;return this.envId=t.id,this.cycloramaMat.uniforms.uTopColor.value.set(t.topColor),this.cycloramaMat.uniforms.uMidColor.value.set(t.midColor),this.cycloramaMat.uniforms.uFloorColor.value.set(t.floorColor),this.cycloramaMat.uniforms.uHorizonGlow.value.set(t.horizonGlow),this.shadowMat.uniforms.uOpacity.value=t.shadowOpacity,this.shadowMat.uniforms.uShadowColor.value.set(t.darkMode>.5?"#090612":"#42332d"),this.keyLight.intensity=t.keyIntensity,this.fillLight.intensity=t.fillIntensity,this.rimLight.intensity=t.rimIntensity,this.renderer.toneMappingExposure=t.exposure,this.bloomPass&&(this.bloomPass.threshold=t.darkMode>.5?this.config.profile.bloomThreshold:this.config.profile.bloomThreshold+.15,this.bloomPass.strength=t.darkMode>.5?this.config.profile.bloomStrength:this.config.profile.bloomStrength*.78),document.documentElement.dataset.theme=t.uiTheme,t}updateShadowForHeight(e){const t=j.clamp(1-e*2.4,.35,1);this.shadowMat.uniforms.uHoverFade.value=t;const s=1+e*.7;this.groundShadow.scale.set(s,s,1)}_updateCameraFov(e,t){const s=e/Math.max(t,1);this.camera.aspect=s,this.camera.fov=s<.75?Math.min(48,34+(.75-s)*44):34,this.camera.updateProjectionMatrix()}resize(e,t){this._updateCameraFov(e,t);const s=Math.min(window.devicePixelRatio||1,this.config.profile.maxDpr);this.renderer.setPixelRatio(s),this.renderer.setSize(e,t),this.composer&&(this.composer.setPixelRatio(s),this.composer.setSize(e,t),this.bloomPass.setSize(e,t))}render(){this.renderer.info.reset(),this.composer&&this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.sceneStats.calls=this.renderer.info.render.calls,this.sceneStats.triangles=this.renderer.info.render.triangles}}const _t={type:"change"},lt={type:"start"},qt={type:"end"},Le=new us,Mt=new ps,ha=Math.cos(70*j.DEG2RAD),G=new M,z=2*Math.PI,L={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xe=1e-6;class da extends ds{constructor(e,t=null){super(e,t),this.state=L.NONE,this.target=new M,this.cursor=new M,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ve.ROTATE,MIDDLE:ve.DOLLY,RIGHT:ve.PAN},this.touches={ONE:ge.ROTATE,TWO:ge.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new M,this._lastQuaternion=new Re,this._lastTargetPosition=new M,this._quat=new Re().setFromUnitVectors(e.up,new M(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bt,this._sphericalDelta=new bt,this._scale=1,this._panOffset=new M,this._rotateStart=new C,this._rotateEnd=new C,this._rotateDelta=new C,this._panStart=new C,this._panEnd=new C,this._panDelta=new C,this._dollyStart=new C,this._dollyEnd=new C,this._dollyDelta=new C,this._dollyDirection=new M,this._mouse=new C,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pa.bind(this),this._onPointerDown=ua.bind(this),this._onPointerUp=ba.bind(this),this._onContextMenu=ya.bind(this),this._onMouseWheel=ga.bind(this),this._onKeyDown=va.bind(this),this._onTouchStart=wa.bind(this),this._onTouchMove=xa.bind(this),this._onMouseDown=fa.bind(this),this._onMouseMove=ma.bind(this),this._interceptControlDown=Ta.bind(this),this._interceptControlUp=_a.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=L.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_t),this.update(),this.state=L.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;G.copy(t).sub(this.target),G.applyQuaternion(this._quat),this._spherical.setFromVector3(G),this.autoRotate&&this.state===L.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(s)&&isFinite(i)&&(s<-Math.PI?s+=z:s>Math.PI&&(s-=z),i<-Math.PI?i+=z:i>Math.PI&&(i-=z),s<=i?this._spherical.theta=Math.max(s,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+i)/2?Math.max(s,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(G.setFromSpherical(this._spherical),G.applyQuaternion(this._quatInverse),t.copy(this.target).add(G),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=G.length();o=this._clampDistance(r*this._scale);const n=r-o;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),a=!!n}else if(this.object.isOrthographicCamera){const r=new M(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=n!==this.object.zoom;const l=new M(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(r),this.object.updateMatrixWorld(),o=G.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Le.origin.copy(this.object.position),Le.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Le.direction))<ha?this.object.lookAt(this.target):(Mt.setFromNormalAndCoplanarPoint(this.object.up,this.target),Le.intersectPlane(Mt,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Xe||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xe||this._lastTargetPosition.distanceToSquared(this.target)>Xe?(this.dispatchEvent(_t),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?z/60*this.autoRotateSpeed*e:z/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){G.setFromMatrixColumn(t,0),G.multiplyScalar(-e),this._panOffset.add(G)}_panUp(e,t){this.screenSpacePanning===!0?G.setFromMatrixColumn(t,1):(G.setFromMatrixColumn(t,0),G.crossVectors(this.object.up,G)),G.multiplyScalar(e),this._panOffset.add(G)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;G.copy(i).sub(this.target);let a=G.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/s.clientHeight,this.object.matrix),this._panUp(2*t*a/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),i=e-s.left,a=t-s.top,o=s.width,r=s.height;this._mouse.x=i/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(z*this._rotateDelta.x/t.clientHeight),this._rotateUp(z*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(s,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(s,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(s*s+i*i);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),i=.5*(e.pageX+s.x),a=.5*(e.pageY+s.y);this._rotateEnd.set(i,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(z*this._rotateDelta.x/t.clientHeight),this._rotateUp(z*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(s,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(s*s+i*i);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new C,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function ua(h){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(h.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(h)&&(this._addPointer(h),h.pointerType==="touch"?this._onTouchStart(h):this._onMouseDown(h),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pa(h){this.enabled!==!1&&(h.pointerType==="touch"?this._onTouchMove(h):this._onMouseMove(h))}function ba(h){switch(this._removePointer(h),this._pointers.length){case 0:this.domElement.releasePointerCapture(h.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qt),this.state=L.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fa(h){let e;switch(h.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(h),this.state=L.DOLLY;break;case ve.ROTATE:if(h.ctrlKey||h.metaKey||h.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(h),this.state=L.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(h),this.state=L.ROTATE}break;case ve.PAN:if(h.ctrlKey||h.metaKey||h.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(h),this.state=L.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(h),this.state=L.PAN}break;default:this.state=L.NONE}this.state!==L.NONE&&this.dispatchEvent(lt)}function ma(h){switch(this.state){case L.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(h);break;case L.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(h);break;case L.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(h);break}}function ga(h){this.enabled===!1||this.enableZoom===!1||this.state!==L.NONE||(h.preventDefault(),this.dispatchEvent(lt),this._handleMouseWheel(this._customWheelEvent(h)),this.dispatchEvent(qt))}function va(h){this.enabled!==!1&&this._handleKeyDown(h)}function wa(h){switch(this._trackPointer(h),this._pointers.length){case 1:switch(this.touches.ONE){case ge.ROTATE:if(this.enableRotate===!1){this.state=L.NONE;break}this._handleTouchStartRotate(h),this.state=L.TOUCH_ROTATE;break;case ge.PAN:if(this.enablePan===!1){this.state=L.NONE;break}this._handleTouchStartPan(h),this.state=L.TOUCH_PAN;break;default:this.state=L.NONE}break;case 2:switch(this.touches.TWO){case ge.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(h),this.state=L.TOUCH_DOLLY_PAN;break;case ge.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(h),this.state=L.TOUCH_DOLLY_ROTATE;break;default:this.state=L.NONE}break;default:this.state=L.NONE}this.state!==L.NONE&&this.dispatchEvent(lt)}function xa(h){switch(this._trackPointer(h),this.state){case L.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(h),this.update();break;case L.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(h),this.update();break;case L.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(h),this.update();break;case L.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(h),this.update();break;default:this.state=L.NONE}}function ya(h){this.enabled!==!1&&h.preventDefault()}function Ta(h){h.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _a(h){h.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const be={hero:{id:"hero",label:"Hero 3/4",position:new M(-.72,1.18,4.15),target:new M(.02,.94,0)},front:{id:"front",label:"Front",position:new M(0,1.08,4.25),target:new M(0,.92,0)},side:{id:"side",label:"Side",position:new M(4.15,1.08,.35),target:new M(-.08,.92,0)},back:{id:"back",label:"Back",position:new M(-.35,1.14,-4.18),target:new M(0,.92,0)},closeup:{id:"closeup",label:"Face",position:new M(-.32,1.38,2.18),target:new M(.02,1.24,.08)}};class Ma{constructor(e,t){this.camera=e,this.controls=new da(e,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=1.45,this.controls.maxDistance=6.8,this.controls.minPolarAngle=.25,this.controls.maxPolarAngle=Math.PI*.54,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.82,this.transitioning=!1,this.goalPos=be.hero.position.clone(),this.goalTarget=be.hero.target.clone(),this.controls.addEventListener("start",()=>{this.transitioning=!1}),this.snapToPreset("hero")}snapToPreset(e){const t=be[e]||be.hero;this.camera.position.copy(t.position),this.controls.target.copy(t.target),this.goalPos.copy(t.position),this.goalTarget.copy(t.target),this.transitioning=!1,this.controls.update()}flyToPreset(e){const t=be[e]||be.hero;this.goalPos.copy(t.position),this.goalTarget.copy(t.target),this.transitioning=!0}update(e){if(this.transitioning){const t=1-Math.exp(-e*5.2);this.camera.position.lerp(this.goalPos,t),this.controls.target.lerp(this.goalTarget,t),this.camera.position.distanceTo(this.goalPos)<.01&&this.controls.target.distanceTo(this.goalTarget)<.01&&(this.transitioning=!1)}this.controls.update()}}const ke={joy:{id:"joy",label:"Joy",caption:"Bright open smile & sparkling explorer energy",blinkL:0,blinkR:0,mouthOpen:.85,mouthRound:0,browRaise:.25,browTilt:0,blush:.82,headRoll:-.04,headPitch:-.06,energy:.35},wonder:{id:"wonder",label:"Wonder",caption:"Wide starstruck gaze & soft gasp of awe",blinkL:0,blinkR:0,mouthOpen:.62,mouthRound:.95,browRaise:.72,browTilt:0,blush:.68,headRoll:.05,headPitch:-.14,energy:.72},surprise:{id:"surprise",label:"Surprise",caption:"Sudden cosmic discovery & lifted brows",blinkL:0,blinkR:0,mouthOpen:.88,mouthRound:1,browRaise:1,browTilt:0,blush:.74,headRoll:-.03,headPitch:-.1,energy:.88},curiosity:{id:"curiosity",label:"Curiosity",caption:"Inquisitive head tilt studying something unimaginable",blinkL:0,blinkR:0,mouthOpen:0,mouthRound:0,browRaise:.32,browTilt:.42,blush:.6,headRoll:.14,headPitch:-.04,energy:.42},delight:{id:"delight",label:"Delight",caption:"Happy squinted arches & radiant laugh",blinkL:.92,blinkR:.92,mouthOpen:.95,mouthRound:0,browRaise:.55,browTilt:0,blush:1,headRoll:-.08,headPitch:-.08,energy:.95},thinking:{id:"thinking",label:"Thinking",caption:"Pondering the cosmos with a warm knowing smile",blinkL:.18,blinkR:0,mouthOpen:0,mouthRound:0,browRaise:.15,browTilt:-.44,blush:.52,headRoll:-.11,headPitch:-.08,energy:.22},wink:{id:"wink",label:"Wink",caption:"Playful wink & mischievous companion grin",blinkL:0,blinkR:.95,mouthOpen:.08,mouthRound:0,browRaise:.35,browTilt:.25,blush:.88,headRoll:.1,headPitch:-.04,energy:.6}};class ka{constructor(){this.expressionId="joy",this.calm=!1,this.cur={blinkL:0,blinkR:0,mouthOpen:.85,mouthRound:0,browRaise:.25,browTilt:0,blush:.82,headRoll:-.04,headPitch:-.06,energy:.35},this.pointerTarget=new C(0,0),this.pointerSmooth=new C(0,0),this.pointerActive=!1,this.autoBlink=0,this.blinkTimer=3.1,this.blinkPhase=-1,this.petEnergy=0,this.hopTime=10,this.pose={floatY:0,breath:0,squashY:1,squashXZ:1,headPitch:0,headYaw:0,headRoll:0,bodyTurnY:0,bodySwayZ:0,armRaiseL:0,blinkL:0,blinkR:0,mouthOpen:.85,mouthRound:0,browRaise:.25,browTilt:0,blush:.82,lookX:0,lookY:0,energy:.35}}setExpression(e){ke[e]&&(this.expressionId=e,(e==="surprise"||e==="delight")&&(this.hopTime=Math.min(this.hopTime,.15)))}setCalm(e){this.calm=!!e}setPointer(e,t,s=!0){this.pointerTarget.set(j.clamp(e,-1,1),j.clamp(t,-1,1)),this.pointerActive=s}registerPet(e=.25){this.petEnergy=Math.min(1,this.petEnergy+e)}triggerJoyHop(){this.hopTime=0,this.petEnergy=Math.min(1,this.petEnergy+.72)}update(e,t){const s=ke[this.expressionId]||ke.joy,i=this.calm?.2:1,a=1-Math.exp(-e*5.4);this.petEnergy=Math.max(0,this.petEnergy-e*.45),this.hopTime+=e;const o=Math.max(s.blinkL,this.petEnergy>.35?.92:0),r=Math.max(s.blinkR,this.petEnergy>.35?.92:0),n=Math.min(1,s.mouthOpen+this.petEnergy*.45),l=Math.min(1,s.energy+this.petEnergy*.65);this.cur.blinkL+=(o-this.cur.blinkL)*a,this.cur.blinkR+=(r-this.cur.blinkR)*a,this.cur.mouthOpen+=(n-this.cur.mouthOpen)*a,this.cur.mouthRound+=(s.mouthRound-this.cur.mouthRound)*a,this.cur.browRaise+=(s.browRaise-this.cur.browRaise)*a,this.cur.browTilt+=(s.browTilt-this.cur.browTilt)*a,this.cur.blush+=(Math.min(1,s.blush+this.petEnergy*.3)-this.cur.blush)*a,this.cur.headRoll+=(s.headRoll-this.cur.headRoll)*a,this.cur.headPitch+=(s.headPitch-this.cur.headPitch)*a,this.cur.energy+=(l-this.cur.energy)*a;const c=this.pointerActive?this.pointerTarget.x:Math.sin(t*.42)*.18,d=this.pointerActive?this.pointerTarget.y:Math.cos(t*.31)*.09,u=1-Math.exp(-e*5.2);this.pointerSmooth.x+=(c-this.pointerSmooth.x)*u,this.pointerSmooth.y+=(d-this.pointerSmooth.y)*u,this.calm?this.autoBlink=0:this.blinkPhase>=0?(this.blinkPhase+=e*8.2,this.blinkPhase>=Math.PI?(this.blinkPhase=-1,this.autoBlink=0,this.blinkTimer=2.6+Math.random()*3.6):this.autoBlink=Math.sin(this.blinkPhase)):(this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkPhase=0));const p=(Math.sin(t*1.65)*.5+.5)*i;let x=0,g=0,y=1+p*.016,w=1-p*.008;if(this.hopTime<1.05&&!this.calm){const f=this.hopTime/1.05;x=Math.sin(f*Math.PI)*.22,g=Math.sin(f*Math.PI*2)*.18*(1-f);const v=Math.sin(f*Math.PI*2)*.045*(1-f);y+=v,w-=v*.5}const m=this.pose;return m.breath=p,m.floatY=x,m.squashY=y,m.squashXZ=w,m.headYaw=this.pointerSmooth.x*.24*i+Math.sin(t*.65)*.03*i,m.headPitch=this.cur.headPitch-this.pointerSmooth.y*.16*i,m.headRoll=this.cur.headRoll-this.pointerSmooth.x*.06*i+Math.sin(t*4.8)*.045*this.petEnergy*i,m.bodySwayZ=Math.sin(t*.85)*.02*i,m.bodyTurnY=this.pointerSmooth.x*.1*i+g,m.armRaiseL=Math.sin(t*1.55)*.05*i+this.cur.energy*.08,m.blinkL=Math.max(this.cur.blinkL,this.autoBlink),m.blinkR=Math.max(this.cur.blinkR,this.autoBlink),m.mouthOpen=this.cur.mouthOpen,m.mouthRound=this.cur.mouthRound,m.browRaise=this.cur.browRaise,m.browTilt=this.cur.browTilt,m.blush=this.cur.blush,m.lookX=this.pointerSmooth.x,m.lookY=this.pointerSmooth.y,m.energy=this.cur.energy,m}}function kt(h,e){if(e===bs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),h;if(e===tt||e===jt){let t=h.getIndex();if(t===null){const a=[],o=h.getAttribute("position");if(o!==void 0){for(let r=0;r<o.count;r++)a.push(r);h.setIndex(a),t=h.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),h}const s=t.count-2,i=[];if(e===tt)for(let a=1;a<=s;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<s;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));return i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),h.setIndex(i),h.clearGroups(),h}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),h}function Ra(h){const e=new Map,t=new Map,s=h.clone();return Kt(h,s,function(i,a){e.set(a,i),t.set(i,a)}),s.traverse(function(i){if(!i.isSkinnedMesh)return;const a=i,o=e.get(i),r=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=r.map(function(n){return t.get(n)}),a.bind(a.skeleton,a.bindMatrix)}),s}function Kt(h,e,t){t(h,e);for(let s=0;s<h.children.length;s++)Kt(h.children[s],e.children[s],t)}class Sa extends Gt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ca(t)}),this.register(function(t){return new Fa(t)}),this.register(function(t){return new Da(t)}),this.register(function(t){return new Ha(t)}),this.register(function(t){return new qa(t)}),this.register(function(t){return new Ka(t)}),this.register(function(t){return new Ga(t)}),this.register(function(t){return new Oa(t)}),this.register(function(t){return new Ia(t)}),this.register(function(t){return new Na(t)}),this.register(function(t){return new La(t)}),this.register(function(t){return new za(t)}),this.register(function(t){return new ja(t)}),this.register(function(t){return new Ua(t)}),this.register(function(t){return new Ba(t)}),this.register(function(t){return new Pa(t)}),this.register(function(t){return new Rt(t,A.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rt(t,A.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wa(t)})}load(e,t,s,i){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ce.extractUrlBase(e);o=ce.resolveURL(l,this.path)}else o=ce.extractUrlBase(e);this.manager.itemStart(e);const r=function(l){i?i(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},n=new Be(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setResponseType("arraybuffer"),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(l){try{a.parse(l,o,function(c){t(c),a.manager.itemEnd(e)},r)}catch(c){r(c)}},s,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,s,i){let a;const o={},r={},n=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(n.decode(new Uint8Array(e,0,4))===Wt){try{o[A.KHR_BINARY_GLTF]=new Va(e)}catch(d){i&&i(d);return}a=JSON.parse(o[A.KHR_BINARY_GLTF].content)}else a=JSON.parse(n.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ni(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const d=this.pluginCallbacks[c](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,o[d.name]=!0}if(a.extensionsUsed)for(let c=0;c<a.extensionsUsed.length;++c){const d=a.extensionsUsed[c],u=a.extensionsRequired||[];switch(d){case A.KHR_MATERIALS_UNLIT:o[d]=new Aa;break;case A.KHR_DRACO_MESH_COMPRESSION:o[d]=new Ja(a,this.dracoLoader);break;case A.KHR_TEXTURE_TRANSFORM:o[d]=new Ya;break;case A.KHR_MESH_QUANTIZATION:o[d]=new Xa;break;default:u.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(r),l.parse(s,i)}parseAsync(e,t){const s=this;return new Promise(function(i,a){s.parse(e,t,i,a)})}}function Ea(){let h={};return{get:function(e){return h[e]},add:function(e,t){h[e]=t},remove:function(e){delete h[e]},removeAll:function(){h={}}}}function D(h,e,t){const s=h.json.materials[e];return s.extensions&&s.extensions[t]?s.extensions[t]:null}const A={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Pa{constructor(e){this.parser=e,this.name=A.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let s=0,i=t.length;s<i;s++){const a=t[s];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,s="light:"+e;let i=t.cache.get(s);if(i)return i;const a=t.json,n=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const c=new P(16777215);n.color!==void 0&&c.setRGB(n.color[0],n.color[1],n.color[2],$);const d=n.range!==void 0?n.range:0;switch(n.type){case"directional":l=new De(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new st(c),l.distance=d;break;case"spot":l=new fs(c),l.distance=d,n.spot=n.spot||{},n.spot.innerConeAngle=n.spot.innerConeAngle!==void 0?n.spot.innerConeAngle:0,n.spot.outerConeAngle=n.spot.outerConeAngle!==void 0?n.spot.outerConeAngle:Math.PI/4,l.angle=n.spot.outerConeAngle,l.penumbra=1-n.spot.innerConeAngle/n.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+n.type)}return l.position.set(0,0,0),Q(l,n),n.intensity!==void 0&&(l.intensity=n.intensity),l.name=t.createUniqueName(n.name||"light_"+e),i=Promise.resolve(l),t.cache.add(s,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,s=this.parser,a=s.json.nodes[e],r=(a.extensions&&a.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(n){return s._getNodeRef(t.cache,r,n)})}}class Aa{constructor(){this.name=A.KHR_MATERIALS_UNLIT}getMaterialType(){return K}extendParams(e,t,s){const i=[];e.color=new P(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$),e.opacity=o[3]}a.baseColorTexture!==void 0&&i.push(s.assignTexture(e,"map",a.baseColorTexture,J))}return Promise.all(i)}}class La{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);return s===null||s.emissiveStrength!==void 0&&(t.emissiveIntensity=s.emissiveStrength),Promise.resolve()}}class Ca{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){const a=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new C(a,a)}return Promise.all(i)}}class Fa{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];return t.diffuseRoughness=s.diffuseRoughnessFactor!==void 0?s.diffuseRoughnessFactor:0,s.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",s.diffuseRoughnessTexture)),Promise.all(i)}}class Da{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_DISPERSION}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);return s===null||(t.dispersion=s.dispersion!==void 0?s.dispersion:0),Promise.resolve()}}class ja{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(i)}}class Ga{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_SHEEN}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];if(t.sheenColor=new P(0,0,0),t.sheenRoughness=0,t.sheen=1,s.sheenColorFactor!==void 0){const a=s.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],$)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",s.sheenColorTexture,J)),s.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(i)}}class Oa{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(i)}}class Ia{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_VOLUME}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;const a=s.attenuationColor||[1,1,1];return t.attenuationColor=new P().setRGB(a[0],a[1],a[2],$),Promise.all(i)}}class Na{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_IOR}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);return s===null||(t.ior=s.ior!==void 0?s.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class za{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_SPECULAR}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",s.specularTexture));const a=s.specularColorFactor||[1,1,1];return t.specularColor=new P().setRGB(a[0],a[1],a[2],$),s.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",s.specularColorTexture,J)),Promise.all(i)}}class Ba{constructor(e){this.parser=e,this.name=A.EXT_MATERIALS_BUMP}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(i)}}class Ua{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return D(this.parser,e,this.name)!==null?H:null}extendMaterialParams(e,t){const s=D(this.parser,e,this.name);if(s===null)return Promise.resolve();const i=[];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(i)}}class Ha{constructor(e){this.parser=e,this.name=A.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,s=t.json,i=s.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,o)}}class qa{constructor(e){this.parser=e,this.name=A.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,s=this.parser,i=s.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=i.images[o.source];let n=s.textureLoader;if(r.uri){const l=s.options.manager.getHandler(r.uri);l!==null&&(n=l)}return s.loadTextureImage(e,o.source,n)}}class Ka{constructor(e){this.parser=e,this.name=A.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,s=this.parser,i=s.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=i.images[o.source];let n=s.textureLoader;if(r.uri){const l=s.options.manager.getHandler(r.uri);l!==null&&(n=l)}return s.loadTextureImage(e,o.source,n)}}class Rt{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,s=t.bufferViews[e];if(s.extensions&&s.extensions[this.name]){const i=s.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(r){const n=i.byteOffset||0,l=i.byteLength||0,c=i.count,d=i.byteStride,u=new Uint8Array(r,n,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,d,u,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(c*d);return o.decodeGltfBuffer(new Uint8Array(p),c,d,u,i.mode,i.filter),p})})}else return null}}class Wa{constructor(e){this.name=A.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,s=t.nodes[e];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const i=t.meshes[s.mesh];for(const l of i.primitives)if(l.mode!==V.TRIANGLES&&l.mode!==V.TRIANGLE_STRIP&&l.mode!==V.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=s.extensions[this.name].attributes,r=[],n={};for(const l in o)r.push(this.parser.getDependency("accessor",o[l]).then(c=>(n[l]=c,n[l])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(l=>{const c=l.pop(),d=c.isGroup?c.children:[c],u=l[0].count,p=[];for(const x of d){const g=new Ue,y=new M,w=new Re,m=new M(1,1,1),f=new ms(x.geometry,x.material,u);for(let T=0;T<u;T++)n.TRANSLATION&&y.fromBufferAttribute(n.TRANSLATION,T),n.ROTATION&&w.fromBufferAttribute(n.ROTATION,T),n.SCALE&&m.fromBufferAttribute(n.SCALE,T),f.setMatrixAt(T,g.compose(y,w,m));let v=null;for(const T in n)if(T==="_COLOR_0"){const R=n[T];f.instanceColor=new ft(R.array,R.itemSize,R.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){const b=f.geometry;v=new ie,v.name=b.name;for(const k in b.attributes)v.setAttribute(k,b.attributes[k]);for(const k in b.morphAttributes)v.morphAttributes[k]=b.morphAttributes[k];b.index!==null&&v.setIndex(b.index),v.morphTargetsRelative=b.morphTargetsRelative;for(const k of b.groups)v.addGroup(k.start,k.count,k.materialIndex);b.boundingBox!==null&&(v.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(v.boundingSphere=b.boundingSphere.clone()),v.drawRange.start=b.drawRange.start,v.drawRange.count=b.drawRange.count,v.userData=Object.assign({},b.userData),f.geometry=v}const R=n[T];v.setAttribute(T,new ft(R.array,R.itemSize,R.normalized))}Ot.prototype.copy.call(f,x),this.parser.assignFinalMaterial(f),p.push(f)}return c.isGroup?(c.clear(),c.add(...p),c):p[0]}))}}const Wt="glTF",Me=12,St={JSON:1313821514,BIN:5130562};class Va{constructor(e){this.name=A.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Me),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wt)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Me,a=new DataView(e,Me);let o=0;for(;o<i;){const r=a.getUint32(o,!0);o+=4;const n=a.getUint32(o,!0);if(o+=4,n===St.JSON){const l=new Uint8Array(e,Me+o,r);this.content=s.decode(l)}else if(n===St.BIN){const l=Me+o;this.body=e.slice(l,l+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ja{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=A.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const s=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},n={},l={};for(const c in o){const d=ot[c]||c.toLowerCase();r[d]=o[c]}for(const c in e.attributes){const d=ot[c]||c.toLowerCase();if(o[c]!==void 0){const u=s.accessors[e.attributes[c]],p=we[u.componentType];l[d]=p.name,n[d]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(c){return new Promise(function(d,u){i.decodeDracoFile(c,function(p){for(const x in p.attributes){const g=p.attributes[x],y=n[x];y!==void 0&&(g.normalized=y)}d(p)},r,l,$,u)})})}}class Ya{constructor(){this.name=A.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const s=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*s,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*s,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Xa{constructor(){this.name=A.KHR_MESH_QUANTIZATION}}class Vt extends Ds{constructor(e,t,s,i){super(e,t,s,i)}copySampleValue_(e){const t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let o=0;o!==i;o++)t[o]=s[a+o];return t}interpolate_(e,t,s,i){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,n=r*2,l=r*3,c=i-t,d=(s-t)/c,u=d*d,p=u*d,x=e*l,g=x-l,y=-2*p+3*u,w=p-u,m=1-y,f=w-u+d;for(let v=0;v!==r;v++){const T=o[g+v+r],R=o[g+v+n]*c,b=o[x+v+r],k=o[x+v]*c;a[v]=m*T+f*R+y*b+w*k}return a}}const Qa=new Re;class Za extends Vt{interpolate_(e,t,s,i){const a=super.interpolate_(e,t,s,i);return Qa.fromArray(a).normalize().toArray(a),a}}const V={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},we={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Et={9728:Bt,9729:at,9984:ys,9985:xs,9986:ws,9987:zt},Pt={33071:_s,33648:Ts,10497:it},Qe={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ot={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ne={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$a={CUBICSPLINE:void 0,LINEAR:Ut,STEP:Fs},Ze={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ei(h){return h.DefaultMaterial===void 0&&(h.DefaultMaterial=new se({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:he})),h.DefaultMaterial}function pe(h,e,t){for(const s in t.extensions)h[s]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[s]=t.extensions[s])}function Q(h,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(h.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ti(h,e,t){let s=!1,i=!1,a=!1;for(let l=0,c=e.length;l<c;l++){const d=e[l];if(d.POSITION!==void 0&&(s=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(a=!0),s&&i&&a)break}if(!s&&!i&&!a)return Promise.resolve(h);const o=[],r=[],n=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];if(s){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):h.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):h.attributes.normal;r.push(u)}if(a){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):h.attributes.color;n.push(u)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(n)]).then(function(l){const c=l[0],d=l[1],u=l[2];return s&&(h.morphAttributes.position=c),i&&(h.morphAttributes.normal=d),a&&(h.morphAttributes.color=u),h.morphTargetsRelative=!0,h})}function si(h,e){if(h.updateMorphTargets(),e.weights!==void 0)for(let t=0,s=e.weights.length;t<s;t++)h.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(h.morphTargetInfluences.length===t.length){h.morphTargetDictionary={};for(let s=0,i=t.length;s<i;s++)h.morphTargetDictionary[t[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ai(h){let e;const t=h.extensions&&h.extensions[A.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$e(t.attributes):e=h.indices+":"+$e(h.attributes)+":"+h.mode,h.targets!==void 0)for(let s=0,i=h.targets.length;s<i;s++)e+=":"+$e(h.targets[s]);return e}function $e(h){let e="";const t=Object.keys(h).sort();for(let s=0,i=t.length;s<i;s++)e+=t[s]+":"+h[t[s]]+";";return e}function nt(h){switch(h){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ii(h){return h.search(/\.jpe?g($|\?)/i)>0||h.search(/^data\:image\/jpeg/)===0?"image/jpeg":h.search(/\.webp($|\?)/i)>0||h.search(/^data\:image\/webp/)===0?"image/webp":h.search(/\.ktx2($|\?)/i)>0||h.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const oi=new Ue;class ni{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ea,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,i=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const r=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(r)===!0;const n=r.match(/Version\/(\d+)/);i=s&&n?parseInt(n[1],10):-1,a=r.indexOf("Firefox")>-1,o=a?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||a&&o<98?(this.textureLoader=new gs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new vs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Be(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const s=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(o){const r={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:s,userData:{}};return pe(a,r,i),Q(r,i),Promise.all(s._invokeAll(function(n){return n.afterRoot&&n.afterRoot(r)})).then(function(){for(const n of r.scenes)n.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],s=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const o=t[i].joints;for(let r=0,n=o.length;r<n;r++)e[o[r]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(s[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,s){if(e.refs[t]<=1)return s;const i=s.clone(),a=(o,r)=>{const n=this.associations.get(o);n!=null&&this.associations.set(r,n);for(const[l,c]of o.children.entries())a(c,r.children[l])};return a(s,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let s=0;s<t.length;s++){const i=e(t[s]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const s=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&s.push(a)}return s}getDependency(e,t){const s=e+":"+t;let i=this.cache.get(s);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(s,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const s=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,o){return s.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],s=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[A.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,o){s.load(ce.resolveURL(t.uri,i.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(s){const i=t.byteLength||0,a=t.byteOffset||0;return s.slice(a,a+i)})}loadAccessor(e){const t=this,s=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Qe[i.type],r=we[i.componentType],n=i.normalized===!0,l=new r(i.count*o);return Promise.resolve(new ae(l,o,n))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(o){const r=o[0],n=Qe[i.type],l=we[i.componentType],c=l.BYTES_PER_ELEMENT,d=c*n,u=i.byteOffset||0,p=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let g,y;if(p&&p!==d){const w=Math.floor(u/p),m="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+w+":"+i.count;let f=t.cache.get(m);f||(g=new l(r,w*p,i.count*p/c),f=new It(g,p/c),t.cache.add(m,f)),y=new Nt(f,n,u%p/c,x)}else r===null?g=new l(i.count*n):g=new l(r,u,i.count*n),y=new ae(g,n,x);if(i.sparse!==void 0){const w=Qe.SCALAR,m=we[i.sparse.indices.componentType],f=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new m(o[1],f,i.sparse.count*w),R=new l(o[2],v,i.sparse.count*n);r!==null&&(y=new ae(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let b=0,k=T.length;b<k;b++){const _=T[b];if(y.setX(_,R[b*n]),n>=2&&y.setY(_,R[b*n+1]),n>=3&&y.setZ(_,R[b*n+2]),n>=4&&y.setW(_,R[b*n+3]),n>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=x}return y})}loadTexture(e){const t=this.json,s=this.options,a=t.textures[e].source,o=t.images[a];let r=this.textureLoader;if(o.uri){const n=s.manager.getHandler(o.uri);n!==null&&(r=n)}return this.loadTextureImage(e,a,r)}loadTextureImage(e,t,s){const i=this,a=this.json,o=a.textures[e],r=a.images[t],n=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[n])return this.textureCache[n];const l=this.loadImageSource(t,s).then(function(c){c.flipY=!1,c.name=o.name||r.name||"",c.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(c.name=r.uri);const u=(a.samplers||{})[o.sampler]||{};return c.magFilter=Et[u.magFilter]||at,c.minFilter=Et[u.minFilter]||zt,c.wrapS=Pt[u.wrapS]||it,c.wrapT=Pt[u.wrapT]||it,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Bt&&c.minFilter!==at,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[n]=l,l}loadImageSource(e,t){const s=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],r=self.URL||self.webkitURL;let n=o.uri||"",l=!1,c;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)c=s.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(p,x){t.parse(u,p,x)})});else{if(o.bufferView!==void 0)n=s.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const p=new Blob([u],{type:o.mimeType});return n=r.createObjectURL(p),n});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(n).then(function(u){return new Promise(function(p,x){let g=p;t.isImageBitmapLoader===!0&&(g=function(y){const w=new mt(y);w.needsUpdate=!0,p(w)}),t.load(ce.resolveURL(u,a.path),g,void 0,x)})})}const d=c.then(function(u){return l===!0&&r.revokeObjectURL(n),Q(u,o),u.userData.mimeType=o.mimeType||ii(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",n),u});return this.sourceCache[e]=d,d}assignTexture(e,t,s,i){const a=this;return this.getDependency("texture",s.index).then(function(o){if(!o)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(o=o.clone(),o.channel=s.texCoord),a.extensions[A.KHR_TEXTURE_TRANSFORM]){const r=s.extensions!==void 0?s.extensions[A.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const n=a.associations.get(o);o=a.extensions[A.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),a.associations.set(o,n)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let s=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+s.uuid;let n=this.cache.get(r);n||(n=new je,Ye.prototype.copy.call(n,s),n.color.copy(s.color),n.map=s.map,n.sizeAttenuation=!1,this.cache.add(r,n)),s=n}else if(e.isLine){const r="LineBasicMaterial:"+s.uuid;let n=this.cache.get(r);n||(n=new Ms,Ye.prototype.copy.call(n,s),n.color.copy(s.color),n.map=s.map,this.cache.add(r,n)),s=n}if(i||a||o){let r="ClonedMaterial:"+s.uuid+":";i&&(r+="derivative-tangents:"),a&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let n=this.cache.get(r);n||(n=s.clone(),a&&(n.vertexColors=!0),o&&(n.flatShading=!0),i&&(n.normalScale&&(n.normalScale.y*=-1),n.clearcoatNormalScale&&(n.clearcoatNormalScale.y*=-1)),this.cache.add(r,n),this.associations.set(n,this.associations.get(s))),s=n}e.material=s}getMaterialType(){return se}loadMaterial(e){const t=this,s=this.json,i=this.extensions,a=s.materials[e];let o;const r={},n=a.extensions||{},l=[];if(n[A.KHR_MATERIALS_UNLIT]){const d=i[A.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(r,a,t))}else{const d=a.pbrMetallicRoughness||{};if(r.color=new P(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],$),r.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(r,"map",d.baseColorTexture,J)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,r)})))}a.doubleSided===!0&&(r.side=le);const c=a.alphaMode||Ze.OPAQUE;if(c===Ze.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,c===Ze.MASK&&(r.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==K&&(l.push(t.assignTexture(r,"normalMap",a.normalTexture)),r.normalScale=new C(1,1),a.normalTexture.scale!==void 0)){const d=a.normalTexture.scale;r.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&o!==K&&(l.push(t.assignTexture(r,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==K){const d=a.emissiveFactor;r.emissive=new P().setRGB(d[0],d[1],d[2],$)}return a.emissiveTexture!==void 0&&o!==K&&l.push(t.assignTexture(r,"emissiveMap",a.emissiveTexture,J)),Promise.all(l).then(function(){const d=new o(r);return a.name&&(d.name=a.name),Q(d,a),t.associations.set(d,{materials:e}),a.extensions&&pe(i,d,a),d})}createUniqueName(e){const t=ks.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,s=this.extensions,i=this.primitiveCache;function a(r){return s[A.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(n){return At(n,r,t)})}const o=[];for(let r=0,n=e.length;r<n;r++){const l=e[r],c=ai(l),d=i[c];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[A.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=At(new ie,l,t),l.mode===V.TRIANGLE_STRIP?u=u.then(p=>kt(p,jt)):l.mode===V.TRIANGLE_FAN&&(u=u.then(p=>kt(p,tt))),i[c]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,s=this.json,i=this.extensions,a=s.meshes[e],o=a.primitives,r=[];for(let n=0,l=o.length;n<l;n++){const c=o[n].material===void 0?ei(this.cache):this.getDependency("material",o[n].material);r.push(c)}return r.push(t.loadGeometries(o)),Promise.all(r).then(async function(n){const l=n.slice(0,n.length-1),c=n[n.length-1],d=[];for(let p=0,x=c.length;p<x;p++){const g=c[p],y=o[p];let w;const m=l[p];if(y.mode===V.TRIANGLES||y.mode===V.TRIANGLE_STRIP||y.mode===V.TRIANGLE_FAN||y.mode===void 0){const f=a.isSkinnedMesh===!0,v=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");f&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),w=f&&v?new Rs(g,m):new E(g,m),w.isSkinnedMesh===!0&&w.normalizeSkinWeights()}else if(y.mode===V.LINES)w=new Ss(g,m);else if(y.mode===V.LINE_STRIP)w=new Es(g,m);else if(y.mode===V.LINE_LOOP)w=new Ps(g,m);else if(y.mode===V.POINTS)w=new Ge(g,m);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(w.geometry.morphAttributes).length>0&&si(w,a),w.name=t.createUniqueName(a.name||"mesh_"+e),Q(w,a),y.extensions&&pe(i,w,y),t.assignFinalMaterial(w),d.push(w)}for(let p=0,x=d.length;p<x;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return a.extensions&&pe(i,d[0],a),d[0];const u=new O;a.extensions&&pe(i,u,a),t.associations.set(u,{meshes:e});for(let p=0,x=d.length;p<x;p++)u.add(d[p]);return u})}loadCamera(e){let t;const s=this.json.cameras[e],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?t=new Dt(j.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(t=new Lt(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(t.name=this.createUniqueName(s.name)),Q(t,s),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],s=[];for(let i=0,a=t.joints.length;i<a;i++)s.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",t.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){const a=i.pop(),o=i,r=[],n=[];for(let l=0,c=o.length;l<c;l++){const d=o[l];if(d){r.push(d);const u=new Ue;a!==null&&u.fromArray(a.array,l*16),n.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new As(r,n)})}loadAnimation(e){const t=this.json,s=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,o=[],r=[],n=[],l=[],c=[];for(let d=0,u=i.channels.length;d<u;d++){const p=i.channels[d],x=i.samplers[p.sampler],g=p.target,y=g.node,w=i.parameters!==void 0?i.parameters[x.input]:x.input,m=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",y)),r.push(this.getDependency("accessor",w)),n.push(this.getDependency("accessor",m)),l.push(x),c.push(g))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(n),Promise.all(l),Promise.all(c)]).then(function(d){const u=d[0],p=d[1],x=d[2],g=d[3],y=d[4],w=[];for(let f=0,v=u.length;f<v;f++){const T=u[f],R=p[f],b=x[f],k=g[f],_=y[f];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const S=s._createAnimationTracks(T,R,b,k,_);if(S)for(let F=0;F<S.length;F++)w.push(S[F])}const m=new Ls(a,void 0,w);return Q(m,i),m})}createNodeMesh(e){const t=this.json,s=this,i=t.nodes[e];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(a){const o=s._getNodeRef(s.meshCache,i.mesh,a);return i.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let n=0,l=i.weights.length;n<l;n++)r.morphTargetInfluences[n]=i.weights[n]}),o})}loadNode(e){const t=this.json,s=this,i=t.nodes[e],a=s._loadNodeShallow(e),o=[],r=i.children||[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));const n=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([a,Promise.all(o),n]).then(function(l){const c=l[0],d=l[1],u=l[2];u!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(u,oi)});for(let p=0,x=d.length;p<x;p++)c.add(d[p]);if(c.userData.pivot!==void 0&&d.length>0){const p=c.userData.pivot,x=d[0];c.pivot=new M().fromArray(p),c.position.x-=p[0],c.position.y-=p[1],c.position.z-=p[2],x.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){const t=this.json,s=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],o=a.name?i.createUniqueName(a.name):"",r=[],n=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return n&&r.push(n),a.camera!==void 0&&r.push(i.getDependency("camera",a.camera).then(function(l){return i._getNodeRef(i.cameraCache,a.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){r.push(l)}),this.nodeCache[e]=Promise.all(r).then(function(l){let c;if(a.isBone===!0?c=new Cs:l.length>1?c=new O:l.length===1?c=l[0]:c=new Ot,c!==l[0])for(let d=0,u=l.length;d<u;d++)c.add(l[d]);if(a.name&&(c.userData.name=a.name,c.name=o),Q(c,a),a.extensions&&pe(s,c,a),a.matrix!==void 0){const d=new Ue;d.fromArray(a.matrix),c.applyMatrix4(d)}else a.translation!==void 0&&c.position.fromArray(a.translation),a.rotation!==void 0&&c.quaternion.fromArray(a.rotation),a.scale!==void 0&&c.scale.fromArray(a.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){const d=i.associations.get(c);i.associations.set(c,{...d})}return i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,s=this.json.scenes[e],i=this,a=new O;s.name&&(a.name=i.createUniqueName(s.name)),Q(a,s),s.extensions&&pe(t,a,s);const o=s.nodes||[],r=[];for(let n=0,l=o.length;n<l;n++)r.push(i.getDependency("node",o[n]));return Promise.all(r).then(function(n){for(let c=0,d=n.length;c<d;c++){const u=n[c];u.parent!==null?a.add(Ra(u)):a.add(u)}const l=c=>{const d=new Map;for(const[u,p]of i.associations)(u instanceof Ye||u instanceof mt)&&d.set(u,p);return c.traverse(u=>{const p=i.associations.get(u);p!=null&&d.set(u,p)}),d};return i.associations=l(a),a})}_createAnimationTracks(e,t,s,i,a){const o=[],r=e.name?e.name:e.uuid,n=[];function l(p){p.morphTargetInfluences&&n.push(p.name?p.name:p.uuid)}ne[a.path]===ne.weights?(l(e),e.isGroup&&e.children.forEach(l)):n.push(r);let c;switch(ne[a.path]){case ne.weights:c=vt;break;case ne.rotation:c=wt;break;case ne.translation:case ne.scale:c=gt;break;default:switch(s.itemSize){case 1:c=vt;break;case 2:case 3:default:c=gt;break}break}const d=i.interpolation!==void 0?$a[i.interpolation]:Ut,u=this._getArrayFromAccessor(s);for(let p=0,x=n.length;p<x;p++){const g=new c(n[p]+"."+ne[a.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const s=nt(t.constructor),i=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)i[a]=t[a]*s;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(s){const i=this instanceof wt?Za:Vt;return new i(this.times,this.values,this.getValueSize()/3,s)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ri(h,e,t){const s=e.attributes,i=new Ht;if(s.POSITION!==void 0){const r=t.json.accessors[s.POSITION],n=r.min,l=r.max;if(n!==void 0&&l!==void 0){if(i.set(new M(n[0],n[1],n[2]),new M(l[0],l[1],l[2])),r.normalized){const c=nt(we[r.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const r=new M,n=new M;for(let l=0,c=a.length;l<c;l++){const d=a[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],p=u.min,x=u.max;if(p!==void 0&&x!==void 0){if(n.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),n.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),n.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),u.normalized){const g=nt(we[u.componentType]);n.multiplyScalar(g)}r.max(n)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}h.boundingBox=i;const o=new js;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,h.boundingSphere=o}function At(h,e,t){const s=e.attributes,i=[];function a(o,r){return t.getDependency("accessor",o).then(function(n){h.setAttribute(r,n)})}for(const o in s){const r=ot[o]||o.toLowerCase();r in h.attributes||i.push(a(s[o],r))}if(e.indices!==void 0&&!h.index){const o=t.getDependency("accessor",e.indices).then(function(r){h.setIndex(r)});i.push(o)}return ze.workingColorSpace!==$&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ze.workingColorSpace}" not supported.`),Q(h,e),ri(h,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ti(h,e.targets,t):h})}const et=new WeakMap,li=new URL("/things-unimagined-preview/mote/assets/draco_decoder-C32yEggz.wasm",import.meta.url).toString(),ci=new URL("/things-unimagined-preview/mote/assets/draco_wasm_wrapper-DxJM36Ib.js",import.meta.url).toString(),hi=new URL("/things-unimagined-preview/mote/assets/draco_decoder-fzg4nYZr.js",import.meta.url).toString();new URL("/things-unimagined-preview/mote/assets/draco_wasm_wrapper-fZCQGLGb.js",import.meta.url).toString(),new URL("/things-unimagined-preview/mote/assets/draco_decoder-Z1_iN-Ht.wasm",import.meta.url).toString();class di extends Gt{constructor(e){super(e),this.decoderPaths={js:ci,wasm:li,dep_js:hi},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){const{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=ce.resolveURL("draco_wasm_wrapper.js",e),t.wasm=ce.resolveURL("draco_decoder.wasm",e),t.dep_js=ce.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,s,i){const a=new Be(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,o=>{this.parse(o,t,i)},s,i)}parse(e,t,s=()=>{}){this.decodeDracoFile(e,t,null,null,J,s).catch(s)}decodeDracoFile(e,t,s,i,a=$,o=()=>{}){const r={attributeIDs:s||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!s,vertexColorSpace:a};return this.decodeGeometry(e,r).then(t).catch(o)}decodeGeometry(e,t){const s=JSON.stringify(t);if(et.has(e)){const n=et.get(e);if(n.key===s)return n.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const a=this.workerNextTaskID++,o=e.byteLength,r=this._getWorker(a,o).then(n=>(i=n,new Promise((l,c)=>{i._callbacks[a]={resolve:l,reject:c},i.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(n=>this._createGeometry(n.geometry));return r.catch(()=>!0).then(()=>{i&&a&&this._releaseTask(i,a)}),et.set(e,{key:s,promise:r}),r}_createGeometry(e){const t=new ie;e.index&&t.setIndex(new ae(e.index.array,1));for(let s=0;s<e.attributes.length;s++){const{name:i,array:a,itemSize:o,stride:r,vertexColorSpace:n}=e.attributes[s];let l;if(o===r)l=new ae(a,o);else{const c=new It(a,r);l=new Nt(c,o,0)}i==="color"&&(this._assignVertexColorSpace(l,n),l.normalized=!(a instanceof Float32Array)),t.setAttribute(i,l)}return t}_assignVertexColorSpace(e,t){if(t!==J)return;const s=new P;for(let i=0,a=e.count;i<a;i++)s.fromBufferAttribute(e,i),ze.colorSpaceToWorking(s,J),e.setXYZ(i,s.r,s.g,s.b)}_loadLibrary(e,t){const s=new Be(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setResponseType(t),s.setWithCredentials(this.withCredentials),new Promise((i,a)=>{s.load(e,i,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:s}=this;if(e){if(s.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(s.dep_js,"text"))}else t.push(this._loadLibrary(s.js,"text")),t.push(this._loadLibrary(s.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{const a=i[0];e||(this.decoderConfig.wasmBinary=i[1]);const o=ui.toString(),r=["/* draco decoder */",a,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(a){const o=a.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,a){return i._taskLoad>a._taskLoad?-1:1});const s=this.workerPool[this.workerPool.length-1];return s._taskCosts[e]=t,s._taskLoad+=t,s})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function ui(){let h,e;onmessage=function(o){const r=o.data;switch(r.type){case"init":h=r.decoderConfig,e=new Promise(function(c){h.onModuleLoaded=function(d){c({draco:d})},DracoDecoderModule(h)});break;case"decode":const n=r.buffer,l=r.taskConfig;e.then(c=>{const d=c.draco,u=new d.Decoder;try{const p=t(d,u,new Int8Array(n),l),x=p.attributes.map(g=>g.array.buffer);p.index&&x.push(p.index.array.buffer),self.postMessage({type:"decode",id:r.id,geometry:p},x)}catch(p){console.error(p),self.postMessage({type:"error",id:r.id,error:p.message})}finally{d.destroy(u)}});break}};function t(o,r,n,l){const c=l.attributeIDs,d=l.attributeTypes;let u,p;const x=r.GetEncodedGeometryType(n);if(x===o.TRIANGULAR_MESH)u=new o.Mesh,p=r.DecodeArrayToMesh(n,n.byteLength,u);else if(x===o.POINT_CLOUD)u=new o.PointCloud,p=r.DecodeArrayToPointCloud(n,n.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!p.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+p.error_msg());const g={index:null,attributes:[]};for(const y in c){const w=self[d[y]];let m,f;if(l.useUniqueIDs)f=c[y],m=r.GetAttributeByUniqueId(u,f);else{if(f=r.GetAttributeId(u,o[c[y]]),f===-1)continue;m=r.GetAttribute(u,f)}const v=i(o,r,u,y,w,m);y==="color"&&(v.vertexColorSpace=l.vertexColorSpace),g.attributes.push(v)}return x===o.TRIANGULAR_MESH&&(g.index=s(o,r,u)),o.destroy(u),g}function s(o,r,n){const c=n.num_faces()*3,d=c*4,u=o._malloc(d);r.GetTrianglesUInt32Array(n,d,u);const p=new Uint32Array(o.HEAPF32.buffer,u,c).slice();return o._free(u),{array:p,itemSize:1}}function i(o,r,n,l,c,d){const u=n.num_points(),p=d.num_components(),x=a(o,c),g=p*c.BYTES_PER_ELEMENT,y=Math.ceil(g/4)*4,w=y/c.BYTES_PER_ELEMENT,m=u*g,f=u*y,v=o._malloc(m);r.GetAttributeDataArrayForAllPoints(n,d,x,m,v);const T=new c(o.HEAPF32.buffer,v,m/c.BYTES_PER_ELEMENT);let R;if(g===y)R=T.slice();else{R=new c(f/c.BYTES_PER_ELEMENT);let b=0;for(let k=0;k<u;k++){for(let _=0;_<p;_++)R[b+_]=T[k*p+_];b+=w}}return o._free(v),{name:l,count:u,itemSize:p,array:R,stride:w}}function a(o,r){switch(r){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var pi=(function(){var h="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?r(e):r(h),a,o=WebAssembly.instantiate(i,{}).then(function(w){a=w.instance,a.exports.__wasm_call_ctors()});function r(w){for(var m=new Uint8Array(w.length),f=0;f<w.length;++f){var v=w.charCodeAt(f);m[f]=v>96?v-97:v>64?v-39:v+4}for(var T=0,f=0;f<w.length;++f)m[T++]=m[f]<60?s[m[f]]:(m[f]-60)*64+m[++f];return m.buffer.slice(0,T)}function n(w,m,f,v,T,R,b){var k=w.exports.sbrk,_=v+3&-4,S=k(_*T),F=k(R.length),W=new Uint8Array(w.exports.memory.buffer);W.set(R,F);var X=m(S,v,T,F,R.length);if(X==0&&b&&b(S,_,T),f.set(W.subarray(S,S+v*T)),k(S-k(0)),X!=0)throw new Error("Malformed buffer data: "+X)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(w){var m={object:new Worker(w),pending:0,requests:{}};return m.object.onmessage=function(f){var v=f.data;m.pending-=v.count,m.requests[v.id][v.action](v.value),delete m.requests[v.id]},m}function x(w){for(var m="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+y.name+";"+n.toString()+y.toString(),f=new Blob([m],{type:"text/javascript"}),v=URL.createObjectURL(f),T=d.length;T<w;++T)d[T]=p(v);for(var T=w;T<d.length;++T)d[T].object.postMessage({});d.length=w,URL.revokeObjectURL(v)}function g(w,m,f,v,T){for(var R=d[0],b=1;b<d.length;++b)d[b].pending<R.pending&&(R=d[b]);return new Promise(function(k,_){var S=new Uint8Array(f),F=++u;R.pending+=w,R.requests[F]={resolve:k,reject:_},R.object.postMessage({id:F,count:w,size:m,source:S,mode:v,filter:T},[S.buffer])})}function y(w){var m=w.data;self.ready.then(function(f){if(!m.id)return self.close();try{var v=new Uint8Array(m.count*m.size);n(f,f.exports[m.mode],v,m.count,m.size,m.source,f.exports[m.filter]),self.postMessage({id:m.id,count:m.count,action:"resolve",value:v},[v.buffer])}catch(T){self.postMessage({id:m.id,count:m.count,action:"reject",value:T})}})}return{ready:o,supported:!0,useWorkers:function(w){x(w)},decodeVertexBuffer:function(w,m,f,v,T){n(a,a.exports.meshopt_decodeVertexBuffer,w,m,f,v,a.exports[l[T]])},decodeIndexBuffer:function(w,m,f,v){n(a,a.exports.meshopt_decodeIndexBuffer,w,m,f,v)},decodeIndexSequence:function(w,m,f,v){n(a,a.exports.meshopt_decodeIndexSequence,w,m,f,v)},decodeGltfBuffer:function(w,m,f,v,T,R){n(a,a.exports[c[T]],w,m,f,v,a.exports[l[R]])},decodeGltfBufferAsync:function(w,m,f,v,T){return d.length>0?g(w,m,f,c[v],l[T]):o.then(function(){var R=new Uint8Array(w*m);return n(a,a.exports[c[v]],R,w,m,f,a.exports[l[T]]),R})}}})();class bi{constructor(){this.loader=new Sa,this.loader.setMeshoptDecoder(pi);const e=new di;e.setDecoderPath("./draco/"),this.loader.setDRACOLoader(e),this.liveUniforms={uM2Time:{value:0},uM2Energy:{value:.35},uM2Blush:{value:.82},uM2FxEnabled:{value:1}}}async tryLoadFromUrl(e){try{const t=await fetch(e,{method:"HEAD"});if(!t.ok||(t.headers.get("content-type")||"").toLowerCase().includes("text/html"))return null;const i=await this.loader.loadAsync(e);return this._prepareLoadedAsset(i,e)}catch{return null}}async loadFromFile(e){const t=URL.createObjectURL(e);try{const s=await this.loader.loadAsync(t);return this._prepareLoadedAsset(s,e.name)}finally{URL.revokeObjectURL(t)}}_prepareLoadedAsset(e,t){const s=e.scene||e.scenes[0];if(!s)throw new Error("GLB file contained no scene.");s.updateMatrixWorld(!0);const i=new Ht().setFromObject(s),a=new M,o=new M;i.getSize(a),i.getCenter(o);const r=1.72,n=Math.max(a.y,.001),l=r/n,c=new O;c.name="M2GlbNormalizedRoot",s.scale.setScalar(l),s.position.set(-o.x*l,-i.min.y*l,-o.z*l),c.add(s);const d=[],u=[],p={},x={},g={cheek:[],amber:[],lantern:[]},y=new Map;let w=0,m=0,f=!1;s.traverse(b=>{if(b.isMesh){const k=Array.isArray(b.material)?b.material:[b.material];for(const _ of k)_?.name&&_.name.startsWith("M2_")&&(f=!0)}}),s.traverse(b=>{if(b.isBone){const S=b.name.toLowerCase();p[S]=b,x[S]={position:b.position.clone(),quaternion:b.quaternion.clone(),rotation:b.rotation.clone()}}if(!b.isMesh)return;w++,b.geometry?.index?m+=Math.round(b.geometry.index.count/3):b.geometry?.attributes?.position&&(m+=Math.round(b.geometry.attributes.position.count/3));const k=(Array.isArray(b.material)?b.material[0]?.name:b.material?.name)||"",_=k==="M2_Eye_Cornea"||k==="M2_Torso_Membrane"||k==="M2_Galaxy_Veil";b.castShadow=!_&&k!=="M2_Cosmic_Appendage",b.receiveShadow=!_,_||d.push(b),k==="M2_Eye_Cornea"||k==="M2_Torso_Membrane"?b.renderOrder=6:k==="M2_Galaxy_Veil"?b.renderOrder=4:k==="M2_Cosmic_Appendage"&&(b.renderOrder=5),b.morphTargetDictionary&&b.morphTargetInfluences&&u.push(b),Array.isArray(b.material)?b.material=b.material.map(S=>this._processMaterial(S,f,y,g)):b.material&&(b.material=this._processMaterial(b.material,f,y,g))});let v=null;const T={},R=[];if(e.animations&&e.animations.length>0){v=new Gs(s);for(const k of e.animations){const _=v.clipAction(k);T[k.name]=_,R.push(k.name)}const b=T.Idle_Explorer||T[R[0]];b&&b.reset().play()}return{sourceLabel:t,isAuthoredM2:f,container:c,model:s,hitTargets:d,morphMeshes:u,bones:p,boneRest:x,ledMaterials:g,mixer:v,actions:T,clipNames:R,activeClipName:T.Idle_Explorer?"Idle_Explorer":R[0]||null,meshCount:w,triangleCount:m,boneCount:Object.keys(p).length,morphTargetNames:u[0]?Object.keys(u[0].morphTargetDictionary):[],animationCount:R.length}}_processMaterial(e,t,s,i){if(!e)return e;if(s.has(e.uuid))return s.get(e.uuid);if(e.map&&(e.map.colorSpace=J,e.map.anisotropy=8),e.emissiveMap&&(e.emissiveMap.colorSpace=J,e.emissiveMap.anisotropy=8),!t)return this._enhanceGenericMaterial(e),s.set(e.uuid,e),e;const a=e.name||"";let o=e;return a==="M2_Robot_Ceramic_Face"||a==="M2_Robot_Ceramic_Body"?(o=this._toPhysical(e,{roughness:a==="M2_Robot_Ceramic_Face"?.28:.3,metalness:.02,clearcoat:.34,clearcoatRoughness:.14,envMapIntensity:.72}),o.normalScale&&o.normalScale.set(.12,.12)):a==="M2_Hood_Velvet"||a==="M2_Cloak_Velvet"?(o=this._toPhysical(e,{color:new P("#cfc2ff"),sheen:.58,sheenColor:new P("#7040f5"),sheenRoughness:.58,emissiveIntensity:.36,envMapIntensity:.72}),o.normalScale&&o.normalScale.set(.28,.28)):a==="M2_Scarf_Rust"||a.startsWith("M2_Leather_")?(o.envMapIntensity=.62,o.normalScale&&o.normalScale.set(.18,.18)):a==="M2_Eye_Cornea"?o=new H({name:a,color:new P("#000000"),roughness:.085,metalness:0,clearcoat:1,clearcoatRoughness:.085,ior:1.46,reflectivity:.98,transparent:!0,opacity:.92,blending:Y,depthWrite:!1,envMapIntensity:1.85}):a==="M2_Eye_Iris"?(o.roughness=.32,o.emissiveIntensity=.16,o.envMapIntensity=.28):a==="M2_Eye_Sclera"?(o.roughness=.22,o.envMapIntensity=.45):a==="M2_Cosmic_Appendage"?(o=new se({name:a,color:new P("#5a24c8"),emissive:new P("#5a24c8"),emissiveIntensity:.85,roughness:.24,metalness:0,transparent:!0,opacity:.82,depthWrite:!1,side:he}),this._injectCosmicAppendageShader(o)):a==="M2_Robot_Galaxy_Core"||a==="M2_Galaxy_Core"?(o.roughness=.42,o.emissiveIntensity=1.05,o.envMapIntensity=.25,this._injectRotatingGalaxyShader(o,.22,1.48)):a==="M2_Galaxy_Veil"?(o.transparent=!0,o.opacity=.32,o.depthWrite=!1,o.blending=Y,o.emissiveIntensity=.62,this._injectRotatingGalaxyShader(o,-.34,1.35)):a==="M2_Torso_Membrane"?o=new H({name:a,color:new P("#d8b4ff"),roughness:.09,metalness:0,clearcoat:.85,clearcoatRoughness:.09,transparent:!0,opacity:.06,depthWrite:!1,envMapIntensity:1.15}):a==="M2_Robot_LED_Cheek"?(o.color.set("#ffa660"),o.emissive.set("#ff7e2c"),o.emissiveIntensity=1.85,o.roughness=.14,i.cheek.push(o)):a==="M2_Robot_LED_Amber"?(o.color.set("#ffc050"),o.emissive.set("#ff921c"),o.emissiveIntensity=2.15,o.roughness=.14,i.amber.push(o)):a==="M2_Lantern_Star"||a==="M2_Lantern_Glass"?(a==="M2_Lantern_Star"?(o.emissive.set("#ffd268"),o.emissiveIntensity=2.6):(o.transparent=!0,o.opacity=.72,o.emissive.set("#ff8e1e"),o.emissiveIntensity=1.25),i.lantern.push(o)):a==="M2_Robot_Gold_Trim"||a==="M2_Gold_Brass"||a==="M2_Gold_Piping"?(o.envMapIntensity=1.25,o.normalScale&&o.normalScale.set(.14,.14)):a==="M2_Goggle_Lens"?o=this._toPhysical(e,{roughness:.09,clearcoat:1,clearcoatRoughness:.09,emissiveIntensity:.55,envMapIntensity:1.35}):a==="M2_Cloak_Lining"?(o.emissiveIntensity=.78,o.envMapIntensity=.45):a==="M2_Lilac_Hair"?o=this._toPhysical(e,{roughness:.32,clearcoat:.35,sheen:.55,sheenColor:new P("#e898ff"),emissive:new P("#5a2298"),emissiveIntensity:.18,envMapIntensity:.85}):"envMapIntensity"in o&&(o.envMapIntensity=.78,o.normalScale&&o.normalScale.set(.2,.2)),s.set(e.uuid,o),o}_toPhysical(e,t){return new H({name:e.name,color:e.color?.clone()||new P("#ffffff"),map:e.map||null,normalMap:e.normalMap||null,normalScale:e.normalScale?.clone()||new C(1,1),roughnessMap:e.roughnessMap||null,metalnessMap:e.metalnessMap||null,aoMap:e.aoMap||null,emissive:e.emissive?.clone()||new P("#000000"),emissiveMap:e.emissiveMap||null,emissiveIntensity:e.emissiveIntensity??1,roughness:e.roughness??.5,metalness:e.metalness??0,vertexColors:e.vertexColors??!1,side:e.side??he,...t})}_injectCosmicAppendageShader(e){const t=this.liveUniforms;e.onBeforeCompile=s=>{s.uniforms.uM2Time=t.uM2Time,s.uniforms.uM2Energy=t.uM2Energy,s.uniforms.uM2FxEnabled=t.uM2FxEnabled,s.vertexShader=s.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCosWorldPos;
          varying vec3 vCosLocalPos;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCosLocalPos = transformed;
          vCosWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          `),s.fragmentShader=s.fragmentShader.replace("#include <common>",`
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
          `).replace("#include <emissivemap_fragment>",`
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
          `)},e.customProgramCacheKey=()=>"mote-m2-cosmic-appendage-v3",e.needsUpdate=!0}_injectRotatingGalaxyShader(e,t,s){const i=this.liveUniforms;e.onBeforeCompile=a=>{a.uniforms.uM2Time=i.uM2Time,a.uniforms.uM2Energy=i.uM2Energy,a.uniforms.uM2FxEnabled=i.uM2FxEnabled,a.uniforms.uSpinSpeed={value:t},a.uniforms.uContrastGamma={value:s},a.fragmentShader=a.fragmentShader.replace("#include <common>",`
          #include <common>
          uniform float uM2Time;
          uniform float uM2Energy;
          uniform float uM2FxEnabled;
          uniform float uSpinSpeed;
          uniform float uContrastGamma;
          `).replace("#include <map_fragment>",`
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
          `).replace("#include <emissivemap_fragment>",`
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
          `)},e.customProgramCacheKey=()=>`mote-m2-rotating-galaxy-${t.toFixed(2)}`,e.needsUpdate=!0}_enhanceGenericMaterial(e){e.userData?.__m2Enhanced||(e.userData=e.userData||{},e.userData.__m2Enhanced=!0,"envMapIntensity"in e&&(e.envMapIntensity=Math.max(e.envMapIntensity??1,1.15)))}update(e,t=.35,s=.82){this.liveUniforms.uM2Time.value=e,this.liveUniforms.uM2Energy.value=t,this.liveUniforms.uM2Blush.value=s}setFxEnabled(e){this.liveUniforms.uM2FxEnabled.value=e?1:0}}const fi=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,mi=`
  uniform float uTime;
  uniform float uSpinSpeed;
  uniform float uIntensity;
  uniform float uCoreBacking;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float angle = r > 1e-5 ? atan(p.y, p.x) : 0.0;
    float spin = uTime * uSpinSpeed;

    // Dramatic warm golden-rose-violet spiral galaxy matching M2's glowing belly & floating magic orb!
    float twist = 6.4 * log(r + 0.072);
    float spiralAngle = angle + twist - spin;

    float armPrimary   = pow(max(0.5 + 0.5 * cos(spiralAngle * 2.0), 1e-4), 2.3);
    float armSecondary = pow(max(0.5 + 0.5 * cos(spiralAngle * 4.0 + 0.8), 1e-4), 3.4);

    vec2 nebCoord = vec2(cos(spiralAngle) * r, sin(spiralAngle) * r) * 4.0;
    float n = fbm(nebCoord + vec2(spin * 0.14, -spin * 0.10));
    float dustLane = smoothstep(0.22, 0.78, fbm(nebCoord * 2.1 + 4.2));

    float radialFade = smoothstep(1.0, 0.14, r);
    float core = exp(-r * r * 24.0);
    float innerHalo = exp(-r * 4.4);

    // Exact M2 belly galaxy palette: blazing gold heart -> fiery amber-rose arms -> rich magenta-violet -> deep indigo-cyan rim
    vec3 deepCosmic   = mix(vec3(0.02, 0.012, 0.065), vec3(0.11, 0.055, 0.24), smoothstep(0.15, 0.85, r));
    vec3 colCore      = vec3(2.25, 1.48, 0.62);
    vec3 colGoldArm   = vec3(1.48, 0.62, 0.16);
    vec3 colMagenta   = vec3(0.92, 0.18, 0.64);
    vec3 colBlueEdge  = vec3(0.22, 0.36, 0.94);

    vec3 armColor = mix(colGoldArm, colMagenta, smoothstep(0.14, 0.56, r));
    armColor = mix(armColor, colBlueEdge, smoothstep(0.54, 0.94, r));

    float armMask = (armPrimary * 0.98 + armSecondary * 0.44) * (0.48 + 0.82 * n);
    armMask *= mix(0.26, 1.30, dustLane);

    vec3 col = deepCosmic * uCoreBacking;
    col += armColor * armMask * radialFade * 1.42;
    col += colGoldArm * innerHalo * 0.52;
    col += colCore * core * 1.05;

    // Bright pinpoint golden & icy-white stars scattered across the spiral belly
    vec2 starGrid = floor(p * 18.0);
    float starRnd = hash21(starGrid);
    vec2 starLocal = fract(p * 18.0) - 0.5;
    float starDot = smoothstep(0.15, 0.0, length(starLocal)) * step(0.78, starRnd);
    col += vec3(1.65, 1.32, 1.12) * starDot * radialFade * (0.65 + 0.35 * sin(uTime * 3.8 + starRnd * 24.0));

    col *= uIntensity;
    float portalAlpha = smoothstep(1.0, 0.42, r) * 0.94 * uCoreBacking;
    float lightAlpha = clamp((core + innerHalo * 0.65 + armMask * radialFade * 0.96), 0.0, 1.0) * smoothstep(1.0, 0.70, r);
    float alpha = clamp(max(portalAlpha, lightAlpha), 0.0, 0.97);

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.8)), alpha);
  }
`;function Jt({additive:h=!1,intensity:e=.88}={}){return new N({uniforms:{uTime:{value:0},uSpinSpeed:{value:.34},uIntensity:{value:e},uCoreBacking:{value:h?0:1}},vertexShader:fi,fragmentShader:mi,transparent:!0,depthWrite:!1,depthTest:!0,blending:h?Y:Os,side:le})}const gi=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,vi=`
  uniform float uTime;
  uniform float uPulse;
  uniform float uFlare;

  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Hot white-gold star heart + silky warm peach-rose corona in calibrated linear HDR
    float core = exp(-r * r * 30.0);
    float inner = exp(-r * 6.0);
    float corona = exp(-r * 2.8) * 0.42;

    float rayH = exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 2.8);
    float rayV = exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 2.8);
    float rays = (rayH + rayV) * 0.55 * uFlare;

    float angle = r > 1e-5 ? atan(p.y, p.x) : 0.0;
    float shimmer = 0.94 + 0.06 * sin(angle * 6.0 - uTime * 2.1);

    vec3 colCore = vec3(2.8, 2.15, 1.45);
    vec3 colGold = vec3(1.35, 0.58, 0.26);
    vec3 colRose = vec3(0.75, 0.22, 0.28);

    vec3 col = colCore * core;
    col += colGold * inner * 0.85 * shimmer;
    col += colRose * corona;
    col += vec3(1.55, 0.92, 0.52) * rays;

    col *= uPulse;
    float alpha = clamp((core + inner * 0.72 + corona * 0.55 + rays * 0.65) * smoothstep(1.0, 0.68, r), 0.0, 1.0);
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), alpha);
  }
`;function wi(){return new N({uniforms:{uTime:{value:0},uPulse:{value:1},uFlare:{value:.85}},vertexShader:gi,fragmentShader:vi,transparent:!0,depthWrite:!1,depthTest:!0,blending:Y,side:le})}function xi(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),s=64/2,i=t.createRadialGradient(s,s,0,s,s,s*.9);i.addColorStop(0,"rgba(255,250,238,1)"),i.addColorStop(.24,"rgba(255,212,155,0.78)"),i.addColorStop(.58,"rgba(206,152,255,0.22)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),t.fillStyle="rgba(255,250,240,0.96)",t.beginPath(),t.moveTo(s,5),t.quadraticCurveTo(s+2.2,s-2.2,59,s),t.quadraticCurveTo(s+2.2,s+2.2,s,59),t.quadraticCurveTo(s-2.2,s+2.2,5,s),t.quadraticCurveTo(s-2.2,s-2.2,s,5),t.fill();const a=new zs(e);return a.colorSpace=J,a}class yi{constructor(){this.root=new O,this.root.name="M2CosmicEffects",this.sparkleTex=xi(),this._buildFloatingMagicOrb(),this._buildLanternAura(),this._buildStardustAndBursts()}_buildFloatingMagicOrb(){this.orbGroup=new O,this.orbGroup.name="FloatingOrbitalStarSphere",this.orbBasePos=new M(.68,1.48,.34),this.orbGroup.position.copy(this.orbBasePos),this.orbCoreMat=new N({uniforms:{uTime:{value:0}},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fres = pow(max(1.0 - ndv, 1e-4), 2.1);
          float coreSoft = pow(max(ndv, 1e-4), 1.4);
          vec3 violetBody = vec3(0.42, 0.14, 0.72) * (0.45 + 0.55 * coreSoft);
          vec3 roseMid    = vec3(0.95, 0.34, 0.68) * fres * 0.85;
          vec3 goldRim    = vec3(2.15, 1.32, 0.52) * pow(max(1.0 - ndv, 1e-4), 3.4);
          float shimmer   = 0.92 + 0.08 * sin(uTime * 3.1 + N.y * 5.0);
          vec3 col = (violetBody + roseMid + goldRim) * shimmer;
          float alpha = clamp(0.28 + fres * 0.68, 0.0, 0.92);
          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.5)), alpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Y,side:he});const e=new E(new Z(.155,32,24),this.orbCoreMat);e.renderOrder=10,this.orbGroup.add(e),this.orbGalaxyMat=Jt({additive:!0,intensity:1.25}),this.orbGalaxyMat.uniforms.uSpinSpeed.value=.58,this.orbGalaxyMesh=new E(new fe(.31,.31),this.orbGalaxyMat),this.orbGalaxyMesh.renderOrder=11,this.orbGroup.add(this.orbGalaxyMesh),this.orbFlareMat=wi(),this.orbFlareMesh=new E(new fe(.46,.46),this.orbFlareMat),this.orbFlareMesh.renderOrder=12,this.orbGroup.add(this.orbFlareMesh);const t=new K({color:new P(1.95,1.25,.58),transparent:!0,opacity:.9,blending:Y,depthWrite:!1});this.orbRing1=new E(new te(.245,.0052,10,72),t),this.orbRing1.scale.set(1.24,.52,1),this.orbRing1.rotation.set(.34,.25,.42),this.orbRing1.renderOrder=12,this.orbGroup.add(this.orbRing1),this.orbRing2=new E(new te(.2,.0038,10,64),t),this.orbRing2.scale.set(1.18,.62,1),this.orbRing2.rotation.set(-.48,-.35,-.38),this.orbRing2.renderOrder=12,this.orbGroup.add(this.orbRing2);const s=new Z(.014,12,10),i=new K({color:new P(2.4,1.75,.95)});this.orbSat1=new E(s,i),this.orbSat2=new E(s,i),this.orbRing1.add(this.orbSat1),this.orbRing2.add(this.orbSat2),this.orbLight=new st("#ffaa58",1.65,3.2,1.8),this.orbGroup.add(this.orbLight);const a=26,o=new Float32Array(a*3);this.orbSparksPhase=new Float32Array(a);for(let n=0;n<a;n++){const l=Math.random()*Math.PI*2,c=.14+Math.random()*.24;o[n*3]=Math.cos(l)*c,o[n*3+1]=(Math.random()-.3)*.42,o[n*3+2]=Math.sin(l)*c,this.orbSparksPhase[n]=Math.random()*Math.PI*2}const r=new ie;r.setAttribute("position",new ae(o,3)),this.orbSparks=new Ge(r,new je({size:.044,map:this.sparkleTex,color:new P("#ffdca0"),transparent:!0,opacity:.88,blending:Y,depthWrite:!1})),this.orbSparks.renderOrder=13,this.orbGroup.add(this.orbSparks),this.root.add(this.orbGroup)}_buildLanternAura(){this.lanternGroup=new O,this.lanternGroup.name="StarLanternAura",this.lanternGroup.position.set(-.46,.44,-.06),this.lanternLight=new st("#ffb14c",1.85,2.8,1.8),this.lanternGroup.add(this.lanternLight);const e=new Is({map:this.sparkleTex,color:new P("#ffcb74"),transparent:!0,opacity:.72,blending:Y,depthWrite:!1});this.lanternHalo=new Ns(e),this.lanternHalo.scale.set(.32,.32,1),this.lanternHalo.renderOrder=14,this.lanternGroup.add(this.lanternHalo),this.root.add(this.lanternGroup)}_buildStardustAndBursts(){const t=new Float32Array(204),s=new Float32Array(204);this.motePhases=new Float32Array(68),this.moteRadii=new Float32Array(68),this.moteBaseY=new Float32Array(68);const i=new P("#ffda96"),a=new P("#f49ce0"),o=new P("#86d8ff"),r=new P;for(let d=0;d<68;d++){const u=Math.random()*Math.PI*2,p=.72+Math.random()*1.45,x=.14+Math.random()*2.05;t[d*3]=Math.cos(u)*p,t[d*3+1]=x,t[d*3+2]=Math.sin(u)*p,this.motePhases[d]=u,this.moteRadii[d]=p,this.moteBaseY[d]=x;const g=Math.random();g<.55?r.copy(i):g<.82?r.copy(a):r.copy(o),s[d*3]=r.r,s[d*3+1]=r.g,s[d*3+2]=r.b}const n=new ie;n.setAttribute("position",new ae(t,3)),n.setAttribute("color",new ae(s,3)),this.ambientPoints=new Ge(n,new je({size:.048,map:this.sparkleTex,vertexColors:!0,transparent:!0,opacity:.78,blending:Y,depthWrite:!1})),this.ambientPoints.renderOrder=19,this.root.add(this.ambientPoints);const l=96;this.burstMax=l,this.burstPos=new Float32Array(l*3),this.burstVel=new Float32Array(l*3),this.burstLife=new Float32Array(l);for(let d=0;d<l;d++)this.burstPos[d*3+1]=-999,this.burstLife[d]=0;const c=new ie;c.setAttribute("position",new ae(this.burstPos,3)),this.burstPoints=new Ge(c,new je({size:.066,map:this.sparkleTex,color:new P("#ffdca4"),transparent:!0,opacity:.96,blending:Y,depthWrite:!1})),this.burstPoints.renderOrder=20,this.root.add(this.burstPoints),this.burstCursor=0}setVisible(e){this.orbGroup.visible=e,this.lanternHalo.visible=e,this.ambientPoints.visible=e}emitBurst(e,t=20,s=1){const i=e||this.orbGroup.position;for(let a=0;a<t;a++){const o=this.burstCursor%this.burstMax;this.burstCursor++;const r=Math.random()*Math.PI*2,n=Math.acos(2*Math.random()-1),l=s*(.42+Math.random()*.85);this.burstPos[o*3]=i.x+(Math.random()-.5)*.12,this.burstPos[o*3+1]=i.y+(Math.random()-.5)*.12,this.burstPos[o*3+2]=i.z+(Math.random()-.5)*.12,this.burstVel[o*3]=Math.sin(n)*Math.cos(r)*l,this.burstVel[o*3+1]=Math.abs(Math.cos(n))*l*.9+.25,this.burstVel[o*3+2]=Math.sin(n)*Math.sin(r)*l,this.burstLife[o]=.75+Math.random()*.7}this.burstPoints.geometry.attributes.position.needsUpdate=!0}update(e,t,s,{floatY:i=0,energy:a=.25,calm:o=!1}={}){const r=o?.22:1;this.orbGroup.position.set(this.orbBasePos.x+Math.sin(t*.95)*.025*r,this.orbBasePos.y+i*.65+Math.sin(t*1.65)*.048*r,this.orbBasePos.z+Math.cos(t*.82)*.022*r);const n=1+a*.16+Math.sin(t*2.2)*.03*r;this.orbGroup.scale.setScalar(n),this.orbGalaxyMesh.quaternion.copy(s.quaternion),this.orbFlareMesh.quaternion.copy(s.quaternion),this.orbCoreMat.uniforms.uTime.value=t,this.orbGalaxyMat.uniforms.uTime.value=t,this.orbFlareMat.uniforms.uTime.value=t,this.orbFlareMat.uniforms.uPulse.value=.95+a*.45,this.orbLight.intensity=1.5+a*.75;const l=t*(.85+a*.85)*r;this.orbRing1.rotation.y=.25+l*.65,this.orbRing2.rotation.y=-.35-l*.82,this.orbSat1.position.set(Math.cos(l*1.9)*.245,Math.sin(l*1.9)*.245,0),this.orbSat2.position.set(Math.cos(-l*2.3+1.2)*.2,Math.sin(-l*2.3+1.2)*.2,0),this.orbSparks.rotation.y=t*.35*r;const c=.9+.1*Math.sin(t*5.8)*Math.cos(t*3.4);this.lanternGroup.position.y=.44+i,this.lanternLight.intensity=1.8*c;const d=.3+.05*c;this.lanternHalo.scale.set(d,d,1);const u=this.ambientPoints.geometry.attributes.position.array,p=this.motePhases.length;for(let g=0;g<p;g++){const y=this.motePhases[g]+t*.075*r;u[g*3]=Math.cos(y)*this.moteRadii[g],u[g*3+1]=this.moteBaseY[g]+Math.sin(t*.75+this.motePhases[g]*3)*.075*r,u[g*3+2]=Math.sin(y)*this.moteRadii[g]}this.ambientPoints.geometry.attributes.position.needsUpdate=!0;let x=!1;for(let g=0;g<this.burstMax;g++)this.burstLife[g]>0&&(x=!0,this.burstLife[g]-=e,this.burstLife[g]<=0?this.burstPos[g*3+1]=-999:(this.burstPos[g*3]+=this.burstVel[g*3]*e,this.burstPos[g*3+1]+=this.burstVel[g*3+1]*e,this.burstPos[g*3+2]+=this.burstVel[g*3+2]*e,this.burstVel[g*3]*=.96,this.burstVel[g*3+1]=this.burstVel[g*3+1]*.96+.06*e,this.burstVel[g*3+2]*=.96));x&&(this.burstPoints.geometry.attributes.position.needsUpdate=!0)}}const Ti=`
  attribute float aTipFactor;

  uniform float uTime;
  uniform float uSway;
  uniform float uEnergy;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying float vTip;

  void main() {
    vTip = aTipFactor;
    vec3 pos = position;
    vec3 nrm = normal;

    // Gentle aquatic/cosmic floating undulation stronger toward the glowing golden tips
    float t = uTime * 1.45;
    float w1 = sin(t + pos.y * 3.8 + pos.x * 2.5) * 0.032 * uSway;
    float w2 = cos(t * 0.82 - pos.z * 3.4 + pos.y * 2.2) * 0.022 * uSway;
    float tipWeight = aTipFactor * aTipFactor;
    pos.y += w1 * tipWeight * (1.0 + uEnergy * 0.5);
    pos.x += w2 * tipWeight * (1.0 + uEnergy * 0.5);

    vLocalPos = pos;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * nrm);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,_i=`
  uniform float uTime;
  uniform float uEnergy;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying float vTip;

  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3D(p);
      p = p * 2.02 + vec3(9.2, 5.7, 3.1);
      a *= 0.5;
    }
    return v;
  }

  vec3 starField(vec3 p, float scale, float seed, float time) {
    vec3 sp = p * scale + seed;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    vec3 rnd = hash33(cell + seed);
    float dist = length(local - (rnd - 0.5) * 0.62);
    float size = mix(0.03, 0.095, pow(max(rnd.x, 1e-4), 2.8));
    float twinkle = 0.68 + 0.32 * sin(time * (2.2 + rnd.y * 3.5) + rnd.z * 6.2831);
    float mask = step(0.54, rnd.z);
    float core = smoothstep(size, 0.0, dist);
    float halo = smoothstep(size * 3.0, 0.0, dist) * 0.32;
    vec3 tint = mix(vec3(0.65, 0.92, 1.55), vec3(1.65, 1.15, 0.62), rnd.y);
    return tint * (core * 1.65 + halo) * twinkle * mask;
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(max(1.0 - NdotV, 1e-4), 2.25);
    float sharpRim = pow(max(1.0 - NdotV, 1e-4), 4.6);

    vec3 viewRay = normalize(vWorldPos - cameraPosition);
    vec3 refracted = refract(viewRay, N, 0.78);
    if (length(refracted) < 0.001) refracted = viewRay;

    vec3 p = vLocalPos * 3.2 + refracted * 0.25 + vec3(-uTime * 0.08, uTime * 0.05, 0.0);
    float n1 = fbm(p);
    float n2 = fbm(p * 1.7 + vec3(n1 * 1.4));

    // Exact M2 cosmic tendril palette: royal indigo base -> electric magenta & sky cyan mid -> glowing golden tips!
    vec3 indigoBase = vec3(0.06, 0.04, 0.22);
    vec3 royalViolet = vec3(0.28, 0.10, 0.56);
    vec3 electricPink = vec3(0.88, 0.22, 0.66);
    vec3 skyCyan = vec3(0.18, 0.62, 1.25);
    vec3 warmGoldTip = vec3(1.95, 1.05, 0.42);

    vec3 col = mix(indigoBase, royalViolet, smoothstep(0.18, 0.75, n1));
    col = mix(col, electricPink, smoothstep(0.40, 0.85, n2) * 0.82);
    col += skyCyan * pow(max(n1 * n2, 1e-4), 1.6) * 1.15;

    // Luminous translucent amber-gold tips matching M2 turnaround sheet!
    float tipGlow = smoothstep(0.55, 1.0, vTip);
    col = mix(col, warmGoldTip, tipGlow * 0.72);
    col += warmGoldTip * tipGlow * fresnel * 0.88;

    // Volumetric twinkling stars suspended inside the tendrils
    col += starField(vLocalPos + refracted * 0.12, 11.5, 2.1, uTime) * 0.95;
    col += starField(vLocalPos + refracted * 0.28, 19.0, 9.7, uTime) * 0.72;

    // Juicy backlit translucent jelly-glass Fresnel rim
    vec3 rimCol = mix(vec3(0.92, 0.48, 1.05), vec3(1.55, 0.96, 0.58), tipGlow);
    col += rimCol * fresnel * (0.68 + uEnergy * 0.32);
    col += vec3(1.45, 1.25, 1.35) * sharpRim * 0.72;

    // Glossy specular sheen
    vec3 L = normalize(vec3(-0.4, 0.85, 0.55));
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 1e-4), 72.0) * 0.65;
    col += vec3(1.2, 1.08, 1.3) * spec;

    float alpha = clamp(0.82 + fresnel * 0.16, 0.78, 0.98);
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(5.2)), alpha);
  }
`;function Mi(){return new N({uniforms:{uTime:{value:0},uSway:{value:1},uEnergy:{value:.2}},vertexShader:Ti,fragmentShader:_i,transparent:!0,depthWrite:!0,side:he})}const ki=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ri=`
  uniform float uTime;
  uniform float uBlinkL;
  uniform float uBlinkR;
  uniform float uMouthOpen;     // 0 = warm closed smile, 0.5 = small 'o' wonder, 1.0 = happy open laugh
  uniform float uMouthRound;    // 0 = wide D-smile, 1 = round 'o' wonder/surprise
  uniform float uBrowRaise;     // -0.4..1.0
  uniform float uBrowTilt;      // -0.4..0.4 (curious / thinking asymmetry)
  uniform float uBlush;         // 0.3..1.0
  uniform vec2 uLook;           // (-1..1, -1..1)

  varying vec2 vUv;

  float sdCircle(vec2 p, float r) {
    return length(p) - r;
  }

  float sdEllipse(vec2 p, vec2 r) {
    return (length(p / r) - 1.0) * min(r.x, r.y);
  }

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h);
  }

  // Happy closed arch eye (Delight / Playful Wink)
  float sdHappyArch(vec2 p) {
    float w = 0.21;
    float nx = clamp(p.x / w, -1.0, 1.0);
    float archY = 0.115 * (1.0 - nx * nx) - 0.025;
    float dX = max(abs(p.x) - w, 0.0);
    return length(vec2(dX, p.y - archY)) - 0.026;
  }

  // Renders one large glossy Pixar-collectible amber-violet starry eye
  void renderEye(vec2 p, float blink, vec2 gaze, float sideSign, inout vec3 col, inout float alpha) {
    if (blink > 0.72) {
      float dArch = sdHappyArch(p);
      float lash = smoothstep(0.014, -0.008, dArch);
      col = mix(col, vec3(0.048, 0.024, 0.038), lash);
      alpha = max(alpha, lash);
      return;
    }

    float openY = mix(0.285, 0.045, blink);
    float dSclera = sdEllipse(p, vec2(0.235, openY));
    float eyeMask = smoothstep(0.014, -0.012, dSclera);
    if (eyeMask < 0.004) return;

    // Clean warm-white Pixar sclera with gentle upper-lid ambient shadow
    float scleraShade = smoothstep(-0.18, 0.18, p.y);
    vec3 scleraCol = mix(vec3(0.84, 0.78, 0.82), vec3(0.96, 0.93, 0.95), scleraShade);
    scleraCol *= mix(0.82, 1.0, smoothstep(0.24, 0.08, p.y));

    // Large glossy iris shifted gently by gaze
    vec2 ip = p - gaze * vec2(0.062, 0.052) - vec2(-0.014 * sideSign, 0.0);
    float dIris = sdEllipse(ip, vec2(0.182, 0.218));
    float irisMask = smoothstep(0.012, -0.010, dIris);

    // M2 iconic fiery amber-gold lower iris crescent -> rich cosmic magenta-plum -> deep indigo upper iris!
    float irisGrad = clamp((ip.y + 0.19) / 0.36, 0.0, 1.0);
    vec3 irisAmber   = vec3(1.15, 0.48, 0.12);
    vec3 irisMagenta = vec3(0.56, 0.10, 0.44);
    vec3 irisDeep    = vec3(0.042, 0.014, 0.085);
    vec3 irisCol = mix(irisAmber, irisMagenta, smoothstep(0.08, 0.44, irisGrad));
    irisCol = mix(irisCol, irisDeep, smoothstep(0.36, 0.78, irisGrad));
    // Dark limbal ring framing the outer iris
    float limbal = smoothstep(-0.042, -0.004, dIris);
    irisCol = mix(irisCol, vec3(0.032, 0.012, 0.052), limbal * 0.78);

    // Deep glossy jet-plum pupil
    float dPupil = sdEllipse(ip - vec2(0.0, 0.018), vec2(0.106, 0.128));
    float pupilMask = smoothstep(0.012, -0.008, dPupil);
    irisCol = mix(irisCol, vec3(0.010, 0.005, 0.020), pupilMask);

    // Iconic Pixar window catchlights (large crisp upper-left window glint + bright lower-right starlight!)
    float glintMain = smoothstep(0.066, 0.030, length(ip - vec2(-0.066 * sideSign, 0.088)));
    float glintSub  = smoothstep(0.028, 0.010, length(ip - vec2( 0.062 * sideSign, -0.084)));
    float glintTiny = smoothstep(0.018, 0.005, length(ip - vec2( 0.030 * sideSign, 0.105)));
    vec3 catchlights = vec3(1.85, 1.80, 1.95) * (glintMain + glintSub * 0.85 + glintTiny * 0.65);

    vec3 eyeColor = mix(scleraCol, irisCol, irisMask) + catchlights * eyeMask;

    // Thick velvety dark-espresso upper lash contour (signature M2 Pixar silhouette!)
    float upperArch = smoothstep(-0.06, 0.10, p.y);
    float thickLash = smoothstep(0.028, -0.006, abs(dSclera) - 0.016 * upperArch) * smoothstep(-0.14, 0.04, p.y);
    float lowerRim  = smoothstep(0.014, -0.004, abs(dSclera) - 0.005);
    float outlineMask = max(thickLash, lowerRim * 0.55);
    eyeColor = mix(eyeColor, vec3(0.045, 0.020, 0.036), outlineMask);

    float outA = max(eyeMask, outlineMask);
    col = mix(col, eyeColor, outA);
    alpha = max(alpha, outA);
  }

  void main() {
    vec2 uv = (vUv - 0.5) * 2.0;

    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // 1. Warm rosy coral-peach blush cheeks + adorable freckles (exact M2 sheet detail!)
    vec2 bL = (uv - vec2(-0.54, -0.24)) * vec2(1.25, 1.85);
    vec2 bR = (uv - vec2( 0.54, -0.24)) * vec2(1.25, 1.85);
    float blush = (exp(-dot(bL, bL) * 4.2) + exp(-dot(bR, bR) * 4.2)) * 0.58 * uBlush;
    col = vec3(0.84, 0.28, 0.30);
    alpha = blush;

    // Warm freckles across both rosy cheeks
    float freckle = 0.0;
    freckle += smoothstep(0.020, 0.006, length(uv - vec2(-0.50, -0.21)));
    freckle += smoothstep(0.018, 0.005, length(uv - vec2(-0.60, -0.25)));
    freckle += smoothstep(0.016, 0.005, length(uv - vec2(-0.42, -0.27)));
    freckle += smoothstep(0.015, 0.004, length(uv - vec2(-0.56, -0.31)));
    freckle += smoothstep(0.020, 0.006, length(uv - vec2( 0.50, -0.21)));
    freckle += smoothstep(0.018, 0.005, length(uv - vec2( 0.60, -0.25)));
    freckle += smoothstep(0.016, 0.005, length(uv - vec2( 0.42, -0.27)));
    freckle += smoothstep(0.015, 0.004, length(uv - vec2( 0.56, -0.31)));
    col = mix(col, vec3(0.48, 0.16, 0.14), freckle * 0.68);
    alpha = max(alpha, freckle * 0.52);

    // 2. Cute little soft nostrils on muzzle
    float nL = smoothstep(0.022, 0.008, length((uv - vec2(-0.048, -0.10)) * vec2(1.2, 1.7)));
    float nR = smoothstep(0.022, 0.008, length((uv - vec2( 0.048, -0.10)) * vec2(1.2, 1.7)));
    float nostrils = (nL + nR) * 0.46;
    col = mix(col, vec3(0.32, 0.16, 0.18), nostrils);
    alpha = max(alpha, nostrils);

    // 3. Large expressive glossy Pixar eyes
    vec2 pL = uv - vec2(-0.40, 0.05);
    vec2 pR = uv - vec2( 0.40, 0.05);
    renderEye(pL, uBlinkL, uLook, 1.0, col, alpha);
    renderEye(pR, uBlinkR, uLook, -1.0, col, alpha);

    // 4. Soft curved plush brow arches tucked gracefully above each eye
    float browY = 0.40 + uBrowRaise * 0.05;
    float bxL = clamp((uv.x + 0.40) / 0.15, -1.0, 1.0);
    float archL = browY + 0.026 * (1.0 - bxL * bxL) + bxL * (0.025 + uBrowTilt * 0.045);
    float dBrowL = length(vec2(max(abs(uv.x + 0.40) - 0.14, 0.0), uv.y - archL)) - 0.013;

    float bxR = clamp((uv.x - 0.40) / 0.15, -1.0, 1.0);
    float archR = browY + 0.026 * (1.0 - bxR * bxR) - bxR * (0.025 + uBrowTilt * 0.045);
    float dBrowR = length(vec2(max(abs(uv.x - 0.40) - 0.14, 0.0), uv.y - archR)) - 0.013;

    float browMask = smoothstep(0.012, -0.006, min(dBrowL, dBrowR));
    col = mix(col, vec3(0.24, 0.14, 0.16), browMask * 0.58);
    alpha = max(alpha, browMask * 0.58);

    // 5. Animated Mouth (closed joyful smile <-> round 'o' wonder/surprise <-> happy open smile with rosy tongue!)
    vec2 mp = uv - vec2(0.0, -0.29);
    if (uMouthOpen < 0.15) {
      float mw = 0.165;
      float nx = clamp(mp.x / mw, -1.0, 1.0);
      float smileY = -0.044 * (1.0 - nx * nx) + 0.018;
      float dSmile = length(vec2(max(abs(mp.x) - mw, 0.0), mp.y - smileY)) - 0.015;
      float sm = smoothstep(0.009, -0.006, dSmile);
      col = mix(col, vec3(0.16, 0.06, 0.09), sm);
      alpha = max(alpha, sm);
    } else {
      float rx = mix(0.185, 0.102, uMouthRound);
      float ry = mix(0.142 * uMouthOpen, 0.125 * uMouthOpen, uMouthRound);
      float dMouth = sdEllipse(mp, vec2(rx, max(ry, 0.030)));
      float flatTop = mp.y - mix(0.026, 0.14, uMouthRound);
      dMouth = max(dMouth, flatTop);
      float mouthMask = smoothstep(0.012, -0.008, dMouth);

      float dTongue = sdEllipse(mp - vec2(0.0, -ry * 0.62), vec2(rx * 0.72, ry * 0.66));
      float tongueMask = smoothstep(0.010, -0.008, dTongue) * mouthMask;
      vec3 mouthCol = mix(vec3(0.14, 0.032, 0.062), vec3(0.86, 0.34, 0.36), tongueMask);

      float tooth = smoothstep(0.009, -0.005, max(abs(mp.x) - rx * 0.60, abs(mp.y - 0.008) - 0.018)) * (1.0 - uMouthRound) * mouthMask;
      mouthCol = mix(mouthCol, vec3(0.95, 0.91, 0.89), tooth * 0.92);

      col = mix(col, mouthCol, mouthMask);
      alpha = max(alpha, mouthMask);
    }

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.5)), clamp(alpha, 0.0, 1.0));
  }
`;function Si(){return new N({uniforms:{uTime:{value:0},uBlinkL:{value:0},uBlinkR:{value:0},uMouthOpen:{value:.82},uMouthRound:{value:0},uBrowRaise:{value:.2},uBrowTilt:{value:0},uBlush:{value:.78},uLook:{value:new C(0,0)}},vertexShader:ki,fragmentShader:Ri,transparent:!0,depthWrite:!1,depthTest:!0,side:he})}const Ei=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Pi=`
  uniform float uTime;
  uniform vec3 uCoreWorldPos;
  uniform float uCorePulse;
  uniform float uBrightness;
  uniform float uIsHead;
  uniform float uStarDensity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;

  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);
    return mix(nxy0, nxy1, f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3D(p);
      p = p * 2.05 + vec3(13.1, 7.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  // Jewel-like sparkling 3D starfield matching MOTE.png's rich cosmic crystal skin!
  vec3 starLayer(vec3 p, float scale, float seed, float time, float densityBoost, float brightBoost) {
    vec3 sp = p * scale + seed;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    vec3 rnd = hash33(cell + seed);

    vec3 starOffset = (rnd - 0.5) * 0.66;
    float dist = length(local - starOffset);

    float size = mix(0.022, 0.088, pow(max(rnd.x, 1e-4), 3.0));
    float twinkle = 0.72 + 0.28 * sin(time * (2.0 + rnd.y * 3.8) + rnd.z * 6.2831);
    float mask = step(1.0 - clamp(uStarDensity * densityBoost, 0.0, 0.94), rnd.z);

    float core = smoothstep(size, 0.0, dist);
    float halo = smoothstep(size * 3.0, 0.0, dist) * 0.30;
    float intensity = (core * 1.9 + halo) * twinkle * mask * brightBoost;

    // Brilliant starry palette: diamond ice-white, warm champagne gold, sapphire blue, soft rose
    vec3 starTint = mix(
      vec3(0.65, 0.90, 1.55),
      vec3(1.55, 1.12, 0.62),
      rnd.y
    );
    starTint = mix(starTint, vec3(1.45, 0.72, 1.15), step(0.80, rnd.x));
    starTint = mix(starTint, vec3(1.6, 1.55, 1.7), step(0.92, rnd.y));
    return starTint * intensity;
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);

    // Blown-glass Fresnel curve: deep obsidian center, crisp crystal-bubble reflections at edges!
    float fresnelMid   = pow(max(1.0 - NdotV, 1e-4), 2.3);
    float fresnelSharp = pow(max(1.0 - NdotV, 1e-4), 5.2);

    vec3 viewRay = normalize(vWorldPos - cameraPosition);
    vec3 refracted = refract(viewRay, N, 0.74);
    if (length(refracted) < 0.001) refracted = viewRay;

    float swirl = uTime * 0.045;
    mat2 rot = mat2(cos(swirl), -sin(swirl), sin(swirl), cos(swirl));
    vec3 baseCoord = vLocalPos * 3.1;
    baseCoord.xz = rot * baseCoord.xz;

    vec3 nebPos1 = baseCoord + refracted * 0.22;
    vec3 nebPos2 = baseCoord * 1.75 + refracted * 0.50 + vec3(0.0, -uTime * 0.03, uTime * 0.025);

    float n1 = fbm(nebPos1);
    float n2 = fbm(nebPos2 + vec3(n1 * 1.55));
    float ridge = pow(max(clamp(1.0 - abs(n2 * 2.0 - 1.0), 0.0, 1.0), 1e-4), 3.0);
    float filament = pow(max(clamp(1.0 - abs(n1 * 2.0 - 1.0), 0.0, 1.0), 1e-4), 4.2);

    // Ultra-rich obsidian-indigo & jewel-sapphire-violet nebula core (matched directly to MOTE.png's crystal skin!)
    vec3 deepObsidian  = vec3(0.0015, 0.0012, 0.008);
    vec3 midnightBlue  = vec3(0.010, 0.009, 0.046);
    vec3 jewelViolet   = vec3(0.056, 0.014, 0.125);
    vec3 magentaNebula = vec3(0.155, 0.026, 0.115);
    vec3 sapphireMist  = vec3(0.024, 0.088, 0.215);
    vec3 goldenDust    = vec3(0.32, 0.16, 0.06);

    vec3 col = mix(deepObsidian, midnightBlue, smoothstep(0.22, 0.78, n1));
    col = mix(col, jewelViolet, smoothstep(0.45, 0.85, n2) * 0.85);
    col += magentaNebula * ridge * 0.48;
    col += sapphireMist * pow(max(n1 * n2, 1e-4), 1.65) * 0.95;

    // Subtle swirling golden cosmic veins/filaments inside the body & thighs (exact MOTE.png detail!)
    col += goldenDust * filament * mix(0.68, 0.18, uIsHead) * (0.45 + 0.55 * smoothstep(0.4, 0.85, n2));

    // Dense 5-layer glittering parallax starfield (hero sparkle gems + fine cosmic stardust!)
    vec3 stars = vec3(0.0);
    stars += starLayer(vLocalPos + refracted * 0.06, 10.5, 1.3, uTime, 0.42, 1.25);
    stars += starLayer(vLocalPos + refracted * 0.16, 16.5, 7.9, uTime, 0.62, 1.05);
    stars += starLayer(vLocalPos + refracted * 0.28, 24.5, 19.4, uTime, 0.72, 0.90);
    stars += starLayer(vLocalPos + refracted * 0.42, 34.0, 31.7, uTime, 0.78, 0.72);
    stars += starLayer(vLocalPos + refracted * 0.58, 46.0, 47.2, uTime, 0.80, 0.55);
    col += stars * (0.82 + 0.35 * NdotV);

    // Warm internal amber-gold illumination radiating inside the crystal belly & plump glass thighs!
    float distToCore = length(vWorldPos - uCoreWorldPos);
    float coreInner = exp(-distToCore * distToCore * 13.5);
    float coreThighCaustic = exp(-distToCore * 2.9) * (0.35 + 0.65 * fresnelMid);
    vec3 coreLight = vec3(0.85, 0.36, 0.14) * (coreInner * 0.75 + coreThighCaustic * 0.36) * uCorePulse;
    col += coreLight * mix(1.0, 0.06, uIsHead);

    // Blown-glass skin reflections: rich obsidian center, crisp icy-blue & champagne-gold crystal edges (MOTE.png!)
    vec3 rimSky  = vec3(0.20, 0.32, 0.65);
    vec3 rimGold = vec3(0.76, 0.44, 0.24);
    vec3 rimRose = vec3(0.48, 0.18, 0.42);
    float warmMask = clamp(dot(N, normalize(vec3(0.52, -0.45, 0.55))) * 0.5 + 0.5, 0.0, 1.0);
    float topMask  = clamp(dot(N, normalize(vec3(-0.35, 0.85, 0.38))) * 0.5 + 0.5, 0.0, 1.0);

    vec3 glassRim = mix(rimSky, rimGold, warmMask * mix(0.82, 0.26, uIsHead));
    glassRim = mix(glassRim, rimRose, (1.0 - topMask) * 0.32);
    col += glassRim * fresnelMid * mix(0.68, 0.38, uIsHead);
    col += vec3(0.82, 0.80, 0.98) * fresnelSharp * 0.78;

    // Crisp liquid-crystal specular glints (sharp curved bubble reflections, never milky wash!)
    vec3 L1 = normalize(vec3(-0.48, 0.78, 0.66));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 1e-4), 180.0) * 0.88;

    vec3 L2 = normalize(vec3(0.66, 0.34, 0.58));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 1e-4), 88.0) * 0.32;

    vec3 L3 = normalize(vec3(-0.22, -0.62, 0.72));
    vec3 H3 = normalize(L3 + V);
    float spec3 = pow(max(dot(N, H3), 1e-4), 48.0) * 0.28 * (1.0 - uIsHead);

    col += vec3(1.12, 1.08, 1.22) * spec1;
    col += vec3(0.65, 0.72, 1.12) * spec2;
    col += vec3(1.05, 0.70, 0.44) * spec3;
    col *= uBrightness;

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), 1.0);
  }
`;function Ai({isHead:h=!1,starDensity:e=1}={}){return new N({uniforms:{uTime:{value:0},uCoreWorldPos:{value:new M(.04,.82,.24)},uCorePulse:{value:1},uBrightness:{value:1},uIsHead:{value:h?1:0},uStarDensity:{value:e}},vertexShader:Ei,fragmentShader:Pi,side:he,depthWrite:!0,depthTest:!0})}function Li(){return new N({uniforms:{uDarkMode:{value:1}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uDarkMode;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float NdotV = clamp(dot(N, V), 0.0, 1.0);

        // Fuzzy Pixar microfiber velvet sheen on grazing silhouette!
        float fuzzRim = pow(max(1.0 - NdotV, 1e-4), 2.15);

        vec3 LKey  = normalize(vec3( 0.55, 0.78, 0.58)); // warm golden magic-orb / key light
        vec3 LFill = normalize(vec3(-0.75, 0.35, 0.45)); // cool cosmic tendril lavender fill
        vec3 LRim  = normalize(vec3(-0.35, 0.55, -0.78));

        float wrapKey  = clamp((dot(N, LKey) + 0.48) / 1.48, 0.0, 1.0);
        float wrapFill = clamp((dot(N, LFill) + 0.35) / 1.35, 0.0, 1.0);
        float backRim  = clamp(dot(N, LRim), 0.0, 1.0);

        // Smooth warm velvety peach-ivory Pixar plush (no coarse blocky hash artifacts)
        vec3 shadowPlum  = vec3(0.20, 0.13, 0.21);
        vec3 midCream    = vec3(0.62, 0.48, 0.42);
        vec3 litIvory    = vec3(0.92, 0.78, 0.68);
        vec3 sssPeach    = vec3(0.78, 0.38, 0.28);

        vec3 col = mix(shadowPlum, midCream, smoothstep(0.0, 0.60, wrapKey));
        col = mix(col, litIvory, smoothstep(0.40, 1.0, wrapKey) * 0.84);

        // Warm peach subsurface glow along shadow terminator
        float td = (dot(N, LKey) - 0.10) * 3.0;
        col += sssPeach * exp(-(td * td)) * 0.24;

        // Cool violet bounce from cosmic head tendrils + soft warm golden velvet rim fuzz
        col += vec3(0.26, 0.16, 0.40) * wrapFill * 0.34;
        col += vec3(0.98, 0.80, 0.70) * fuzzRim * (0.44 + 0.32 * backRim);

        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.2)), 1.0);
      }
    `,side:he})}function Ci(){const h=new Z(.42,56,42),e=h.attributes.position,t=new M;for(let s=0;s<e.count;s++){t.fromBufferAttribute(e,s);const i=t.y/.42,a=1+.11*Math.exp(-Math.pow((i+.22)*2.3,2));t.x*=1.09*a,t.y*=.9,t.z*=.96*a,t.z>0&&(t.z+=.032*Math.exp(-Math.pow((i+.12)*2.4,2))),e.setXYZ(s,t.x,t.y,t.z)}return h.computeVertexNormals(),h}function Fi(){const t=[],s=[],i=[],a=new M;for(let r=0;r<=28;r++){const n=r/28,l=-.66+n*1.24;for(let c=0;c<=36;c++){const d=c/36,u=-.92+d*1.84,p=.42;a.set(p*Math.cos(l)*Math.sin(u),p*Math.sin(l),p*Math.cos(l)*Math.cos(u));const x=a.y/.42,g=1+.11*Math.exp(-Math.pow((x+.22)*2.3,2));a.x*=1.09*g,a.y*=.9,a.z*=.96*g,a.z>0&&(a.z+=.032*Math.exp(-Math.pow((x+.12)*2.4,2)));const y=a.length()||1;a.addScaledVector(a,.011/y),t.push(a.x,a.y,a.z),s.push(d,n)}}for(let r=0;r<28;r++)for(let n=0;n<36;n++){const l=r*37+n,c=(r+1)*37+n,d=(r+1)*37+(n+1),u=r*37+(n+1);i.push(l,u,c,c,u,d)}const o=new ie;return o.setAttribute("position",new xe(t,3)),o.setAttribute("uv",new xe(s,2)),o.setIndex(i),o.computeVertexNormals(),o}function Di(h,e=.13){const t=new Us(h),s=26,i=16,a=t.computeFrenetFrames(s,!1),o=[],r=[],n=[];for(let c=0;c<=s;c++){const d=c/s,u=t.getPointAt(d),p=a.normals[c],x=a.binormals[c],g=e*Math.sin(Math.pow(d,.62)*Math.PI*.96)*(1-d*.25)+.004*(1-d);for(let y=0;y<=i;y++){const w=y/i*Math.PI*2,m=Math.cos(w),f=Math.sin(w);o.push(u.x+(p.x*m*1.15+x.x*f*.85)*g,u.y+(p.y*m*1.15+x.y*f*.85)*g,u.z+(p.z*m*1.15+x.z*f*.85)*g),r.push(d)}}for(let c=0;c<s;c++)for(let d=0;d<i;d++){const u=c*(i+1)+d,p=(c+1)*(i+1)+d,x=(c+1)*(i+1)+(d+1),g=c*(i+1)+(d+1);n.push(u,p,g,p,x,g)}const l=new ie;return l.setAttribute("position",new xe(o,3)),l.setAttribute("aTipFactor",new xe(r,1)),l.setIndex(n),l.computeVertexNormals(),l}function ji(){const h=new O;h.name="M2ExplorerStandIn";const e=[],t=Li(),s=Mi(),i=Si(),a=Jt({additive:!1,intensity:.9}),o=Ai({isHead:!1,starDensity:1.4}),r=new se({color:"#d99a44",roughness:.28,metalness:.82}),n=new se({color:"#5a3826",roughness:.68,metalness:.06}),l=new se({color:"#3a2218",roughness:.76,metalness:.05}),c=new se({color:"#cf7432",roughness:.86,metalness:0}),d=new se({color:"#d89b60",roughness:.86,metalness:0,side:le}),u=new se({color:"#e6cfa8",roughness:.78,metalness:0}),p=new Z(.35,42,32);p.scale(.96,1.15,.9);const x=new E(p,t);x.position.set(0,.62,0),h.add(x),e.push(x);const g=new Z(.332,32,24,-Math.PI*.27,Math.PI*.54,Math.PI*.27,Math.PI*.48);g.scale(.98,1.14,.92);const y=new E(g,a);y.position.set(0,.59,.028),y.rotation.y=Math.PI*.5,y.renderOrder=6,h.add(y);for(const I of[-1,1]){const q=new E(new oe(.118,.105,.3,22),t);q.position.set(I*.155,.28,.01),h.add(q);const ee=new O;ee.position.set(I*.16,0,.02),ee.rotation.y=I*-.14;const ue=new E(new oe(.132,.128,.14,24),n);ue.position.y=.14;const We=new E(new Z(.135,24,18),n);We.scale.set(.98,.72,1.24),We.position.set(0,.085,.045);const Ve=new E(new oe(.142,.148,.048,24),l);Ve.scale.set(1,1,1.22),Ve.position.set(0,.024,.032);const Je=new E(new te(.132,.014,8,24),l);Je.rotation.x=Math.PI*.5,Je.position.y=.155;const pt=new E(new _e(.082,.064,.028),r);pt.position.set(0,.155,.134),ee.add(ue,We,Ve,Je,pt),h.add(ee)}const w=new E(new te(.28,.072,16,40),c);w.rotation.x=Math.PI*.5,w.position.set(0,.94,.02);const m=new E(new te(.24,.058,14,36),c);m.rotation.set(Math.PI*.46,.1,.08),m.position.set(.01,1.01,.03);const f=new Z(.365,28,16,Math.PI*.72,Math.PI*1.56,Math.PI*.16,Math.PI*.34);f.scale(1.04,1.08,.98);const v=new E(f,d);v.position.set(0,.69,0);const T=new E(new te(.036,.01,8,16),r);T.position.set(.08,.89,.29),h.add(w,m,v,T);const R=new O;R.position.set(-.31,.82,.05);const b=new E(new xt(.084,.22,12,18),t);b.position.set(-.06,-.14,.02),b.rotation.z=-.3,R.add(b),h.add(R);const k=new O;k.position.set(.28,.84,.08);const _=new E(new xt(.082,.28,12,18),t);_.position.set(.14,.14,.1),_.rotation.set(.32,0,-.78);const S=new E(new Z(.088,18,14),t);S.scale.set(1.15,.65,1),S.position.set(.28,.26,.19),k.add(_,S),h.add(k);const F=new O;F.position.set(-.06,.64,-.32);const W=new E(new _e(.42,.36,.24),n);W.position.y=0;const X=new E(new _e(.44,.1,.26),l);X.position.set(0,.15,.01);const He=new E(new oe(.062,.062,.34,20),u);He.rotation.z=Math.PI*.5,He.position.set(0,.24,.02);const qe=new E(new oe(.048,.048,.26,18),u);qe.rotation.set(.3,.2,.5),qe.position.set(-.14,.26,-.02);for(const I of[-.11,.11]){const q=new E(new _e(.042,.055,.03),r);q.position.set(I,.08,-.13),F.add(q)}const Se=new O;Se.position.set(-.34,-.16,.18);const ct=new E(new Bs(.085,.07,16),r);ct.position.y=.085;const ht=new E(new oe(.076,.082,.04,16),r);ht.position.y=-.075;const Yt=new E(new oe(.066,.058,.13,16),new K({color:new P(2.4,1.55,.52)})),dt=new E(new te(.036,.008,8,16),r);dt.position.y=.14,Se.add(ct,ht,Yt,dt),F.add(W,X,He,qe,Se),h.add(F);const de=new O;de.position.set(0,1.05,.02),h.add(de);const Ee=new E(Ci(),t);Ee.position.set(0,.24,.02),de.add(Ee),e.push(Ee);const Ke=new E(Fi(),i);Ke.position.copy(Ee.position),Ke.renderOrder=8,de.add(Ke);const me=new O;me.position.set(0,.5,.16),me.rotation.x=-.44;const Pe=new E(new te(.425,.03,12,42,Math.PI*1.46),l);Pe.rotation.x=Math.PI*.5,Pe.rotation.z=-Math.PI*1.23,Pe.position.set(0,-.06,-.17),me.add(Pe);for(const I of[-1,1]){const q=new E(new te(.142,.028,14,32),r);q.position.set(I*.165,.02,.155),q.rotation.y=I*.28;const ee=new E(new oe(.145,.152,.085,28),n);ee.rotation.x=Math.PI*.5,ee.rotation.z=I*-.28,ee.position.set(I*.165,.02,.122);const ue=new E(new Z(.125,24,18),o);ue.scale.set(1,1,.35),ue.position.set(I*.165,.02,.164),ue.rotation.y=I*.28,me.add(q,ee,ue)}const ut=new E(new _e(.09,.038,.038),r);ut.position.set(0,.02,.17),me.add(ut),de.add(me);const Xt=[{r:.145,pts:[new M(0,.54,-.08),new M(-.08,.72,-.22),new M(-.18,.8,-.44),new M(-.24,.72,-.58)]},{r:.165,pts:[new M(-.22,.44,-.1),new M(-.46,.56,-.26),new M(-.7,.58,-.42),new M(-.84,.46,-.48)]},{r:.175,pts:[new M(-.3,.28,-.08),new M(-.58,.26,-.24),new M(-.84,.16,-.36),new M(-.96,.02,-.4)]},{r:.135,pts:[new M(-.28,.12,-.12),new M(-.52,.02,-.26),new M(-.72,-.14,-.34),new M(-.76,-.28,-.32)]},{r:.155,pts:[new M(.04,.34,-.26),new M(-.08,.38,-.54),new M(-.24,.3,-.78),new M(-.32,.16,-.88)]},{r:.135,pts:[new M(.26,.42,-.12),new M(.46,.48,-.3),new M(.56,.38,-.48),new M(.54,.22,-.56)]},{r:.12,pts:[new M(.32,.22,-.1),new M(.5,.16,-.26),new M(.56,.02,-.38),new M(.5,-.12,-.4)]}];for(const I of Xt){const q=new E(Di(I.pts,I.r),s);q.renderOrder=7,de.add(q),e.push(q)}return{root:h,headPivot:de,leftArm:k,rightArm:R,lantern:Se,hitTargets:e,materials:{plushMat:t,tendrilMat:s,faceMat:i,bellyGalaxyMat:a,goggleLensMat:o}}}const B=new Hs(0,0,0,"XYZ"),U=new Re;class re{constructor(e=28,t=6.5){this.value=0,this.velocity=0,this.stiffness=e,this.damping=t}impulse(e){this.velocity+=e}step(e,t){const s=Math.min(Math.max(t,.001),.05),i=(e-this.value)*this.stiffness-this.velocity*this.damping;return this.velocity+=i*s,this.value+=this.velocity*s,this.value}}const Gi=["Idle_Explorer","Discovery_Wonder","Greeting_Wave","Inspect_Scan","Spin_Twirl","Joy_Celebrate"];class Oi{constructor(){this.root=new O,this.root.name="MoteM2Organism",this.rig=new O,this.root.add(this.rig),this.behavior=new ka,this.glbLoader=new bi,this.effects=new yi,this.root.add(this.effects.root),this.standIn=ji(),this.rig.add(this.standIn.root),this.glbAsset=null,this.glbRotY=0,this.showGlb=!1,this.turntable=!1,this.turntableAngle=0,this.manualPoseClip=null,this.hitTargets=[...this.standIn.hitTargets],this.prevFloatY=0,this.prevYaw=0,this.springs={cloakPitch:new re(26,5.2),cloakRoll:new re(22,4.8),lanternPitch:new re(18,3.4),lanternRoll:new re(16,3.1),appendages:[new re(24,4.4),new re(20,4),new re(17,3.7),new re(15,3.5)]}}async tryAutoLoadBundledGlb(e="./models/mote-m2.glb"){const t=await this.glbLoader.tryLoadFromUrl(e);return t?(this._mountGlbAsset(t),t):null}async loadGlbFile(e){const t=await this.glbLoader.loadFromFile(e);return this._mountGlbAsset(t),t}_mountGlbAsset(e){this.glbAsset&&this.rig.remove(this.glbAsset.container),this.glbAsset=e,this.glbRotY=0,this.glbAsset.container.rotation.y=this.glbRotY,this.rig.add(this.glbAsset.container),this.setUseGlb(!0)}setUseGlb(e){return this.glbAsset?(this.showGlb=!!e,this.glbAsset.container.visible=this.showGlb,this.standIn.root.visible=!this.showGlb,this.hitTargets=this.showGlb?[...this.glbAsset.hitTargets]:[...this.standIn.hitTargets],this.showGlb):(this.showGlb=!1,this.standIn.root.visible=!0,this.hitTargets=[...this.standIn.hitTargets],!1)}setAnimationClip(e,t=.42){if(!this.glbAsset?.actions||!this.glbAsset.actions[e])return!1;if(this.glbAsset.activeClipName===e)return!0;const s=this.glbAsset.actions[this.glbAsset.activeClipName],i=this.glbAsset.actions[e];return i.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),s&&s!==i&&s.crossFadeTo(i,t,!1),this.glbAsset.activeClipName=e,this._impulseSecondarySprings(.35),!0}cyclePoseClip(){if(!this.glbAsset?.clipNames?.length)return null;const e=Gi.filter(i=>this.glbAsset.actions[i]);if(!e.length)return null;const t=e.indexOf(this.glbAsset.activeClipName),s=e[(t+1)%e.length];return this.manualPoseClip=s,this.setAnimationClip(s,.38),s}rotateGlbQuarterTurn(){return this.glbAsset?(this.glbRotY=(this.glbRotY+Math.PI*.5)%(Math.PI*2),this.glbAsset.container.rotation.y=this.glbRotY,this._impulseSecondarySprings(.65),Math.round(this.glbRotY*180/Math.PI)):0}setLiveFxEnabled(e){this.glbLoader.setFxEnabled(e),this.effects.setVisible(e)}setTurntable(e){this.turntable=!!e}setBackdropDarkness(e){this.standIn?.materials?.plushMat?.uniforms?.uDarkMode&&(this.standIn.materials.plushMat.uniforms.uDarkMode.value=e)}_impulseSecondarySprings(e=.6){this.springs.cloakPitch.impulse(-1.4*e),this.springs.cloakRoll.impulse(1.1*e),this.springs.lanternPitch.impulse(2.2*e),this.springs.lanternRoll.impulse(-1.8*e),this.springs.appendages.forEach((t,s)=>t.impulse((1.6-s*.22)*e))}emitInteractionBurst(e,t=20,s=1){this.effects.emitBurst(e,t,s),this._impulseSecondarySprings(Math.min(1.2,.45*s))}getAssetStatus(){return this.glbAsset&&this.showGlb?{mode:"glb",source:this.glbAsset.isAuthoredM2?"M2 Rev 010-Robot Rigged Master":this.glbAsset.sourceLabel,meshes:this.glbAsset.meshCount,triangles:this.glbAsset.triangleCount,bones:this.glbAsset.boneCount,morphs:this.glbAsset.morphTargetNames,animations:this.glbAsset.animationCount,clipNames:this.glbAsset.clipNames,activeClip:this.glbAsset.activeClipName}:{mode:"stand-in",source:"M2 Explorer Stand-In (drop mote-m2.glb to upgrade)",meshes:this.standIn.hitTargets.length,triangles:0,bones:0,morphs:[],animations:0,clipNames:[],activeClip:null}}_applyGlbExpressionsAndRig(e,t,s,i=0){const a=this.glbAsset;if(!a)return;if(!this.manualPoseClip&&a.actions){const _=this.behavior.expressionId;let S="Idle_Explorer";this.behavior.hopTime<1.35&&a.actions.Joy_Celebrate?S="Joy_Celebrate":(_==="wonder"||_==="surprise")&&a.actions.Discovery_Wonder?S="Discovery_Wonder":_==="curiosity"&&a.actions.Inspect_Scan?S="Inspect_Scan":_==="wink"&&a.actions.Greeting_Wave&&(S="Greeting_Wave"),a.actions[S]&&a.activeClipName!==S&&this.setAnimationClip(S,.45)}a.mixer&&a.mixer.update(this.behavior.calm?e*.22:e);const o=this.behavior.expressionId,r=o==="delight",n=o==="wink",l=i*.24,c={blink_L:r?0:j.clamp(s.blinkL,0,1),blink_R:r?0:j.clamp(s.blinkR,0,1),squint_L:r?j.clamp(s.blinkL,0,1):n?.16:0,squint_R:r?j.clamp(s.blinkR,0,1):0,mouth_close:j.clamp(1-(s.mouthOpen+l)*1.15,0,1),mouth_o:j.clamp(s.mouthRound*s.mouthOpen+i*.18,0,1),smile_wide:j.clamp((r?.85:o==="joy"?.35:n?.45:0)+i*.14,0,1)};for(const _ of a.morphMeshes){const S=_.morphTargetDictionary,F=_.morphTargetInfluences;for(const[W,X]of Object.entries(c))W in S&&(F[S[W]]=X)}const d=a.bones.head||a.bones.mixamorighead;d&&(B.set(s.headPitch*.65,s.headYaw*.72,s.headRoll*.65,"XYZ"),U.setFromEuler(B),d.quaternion.multiply(U));for(const _ of["eye_l","eye_r"]){const S=a.bones[_],F=a.boneRest[_];if(S&&F){const W=j.clamp(s.lookX*.24,-.26,.26),X=j.clamp(-s.lookY*.18,-.2,.2);B.set(X,W,0,"XYZ"),U.setFromEuler(B),S.quaternion.copy(F.quaternion).multiply(U)}}const u=a.bones.brow_l,p=a.bones.brow_r;if(u&&a.boneRest.brow_l){const _=a.boneRest.brow_l,S=(s.browRaise-.25)*.026+s.browTilt*.012+i*.006;u.position.copy(_.position),u.position.y+=S,B.set(0,0,-s.browTilt*.22,"XYZ"),U.setFromEuler(B),u.quaternion.copy(_.quaternion).multiply(U)}if(p&&a.boneRest.brow_r){const _=a.boneRest.brow_r,S=(s.browRaise-.25)*.026-s.browTilt*.012+i*.006;p.position.copy(_.position),p.position.y+=S,B.set(0,0,s.browTilt*.22,"XYZ"),U.setFromEuler(B),p.quaternion.copy(_.quaternion).multiply(U)}const x=Math.max(e,.001),g=j.clamp((s.floatY-this.prevFloatY)/x,-2.5,2.5),y=this.rig.rotation.y,w=j.clamp((y-this.prevYaw)/x,-4,4);this.prevFloatY=s.floatY,this.prevYaw=y;const m=this.behavior.calm?.25:1,f=this.springs.cloakPitch.step((-g*.14-Math.abs(w)*.08)*m,x),v=this.springs.cloakRoll.step((-w*.1-s.bodySwayZ*.9)*m,x);a.bones.cloak_skirt&&(B.set(j.clamp(f,-.22,.22),0,j.clamp(v,-.22,.22),"XYZ"),U.setFromEuler(B),a.bones.cloak_skirt.quaternion.multiply(U));const T=this.springs.lanternPitch.step((g*.22+Math.sin(t*2.1)*.03)*m,x),R=this.springs.lanternRoll.step((-w*.2+s.bodySwayZ*1.4)*m,x);a.bones.lantern_swing&&(B.set(j.clamp(T,-.34,.34),0,j.clamp(R,-.34,.34),"XYZ"),U.setFromEuler(B),a.bones.lantern_swing.quaternion.multiply(U));for(let _=0;_<4;_++){const S=a.bones[`appendage_${_}`];if(!S)continue;const F=(Math.sin(t*2.3-_*.65)*.045-g*(.1+_*.03)+i*.06)*m,W=this.springs.appendages[_].step(F,x);B.set(j.clamp(W,-.26,.26),j.clamp(-w*(.06+_*.025)*m,-.24,.24),0,"XYZ"),U.setFromEuler(B),S.quaternion.multiply(U)}const b=.92+.08*Math.sin(t*2.4);for(const _ of a.ledMaterials.cheek)_.emissiveIntensity=(1.35+s.blush*.72+s.energy*.35+i*.85)*b;for(const _ of a.ledMaterials.amber)_.emissiveIntensity=(1.65+s.energy*.45+i*.95)*(.94+.06*Math.sin(t*3.1));const k=.9+.1*Math.sin(t*5.8)*Math.cos(t*3.4);for(const _ of a.ledMaterials.lantern){const S=_.name==="M2_Lantern_Star"?2.4:1.15;_.emissiveIntensity=(S+i*.65)*k}this.glbLoader.update(t,Math.min(1,s.energy+i*.45),s.blush)}update(e,t,s,i=0){const a=this.behavior.update(e,t);this.turntable&&!this.behavior.calm&&(this.turntableAngle+=e*.48),this.rig.position.y=a.floatY,this.rig.scale.set(a.squashXZ,a.squashY,a.squashXZ),this.rig.rotation.z=a.bodySwayZ;const o=this.glbAsset?.isAuthoredM2&&this.showGlb?0:.24;if(this.rig.rotation.y=o+a.bodyTurnY+this.turntableAngle,this.effects.root.rotation.y=this.turntableAngle,this.glbAsset&&this.showGlb&&this._applyGlbExpressionsAndRig(e,t,a,i),this.standIn.root.visible){this.standIn.headPivot.rotation.set(a.headPitch,a.headYaw,a.headRoll),this.standIn.leftArm.rotation.z=a.armRaiseL,this.standIn.lantern.rotation.z=Math.sin(t*2.2)*.06*(this.behavior.calm?.2:1);const r=this.standIn.materials;r.tendrilMat.uniforms.uTime.value=t,r.tendrilMat.uniforms.uSway.value=this.behavior.calm?.2:1,r.tendrilMat.uniforms.uEnergy.value=a.energy,r.bellyGalaxyMat.uniforms.uTime.value=t,r.bellyGalaxyMat.uniforms.uSpinSpeed.value=(.34+a.energy*.32)*(this.behavior.calm?.25:1),r.goggleLensMat.uniforms.uTime.value=t;const n=r.faceMat.uniforms;n.uTime.value=t,n.uBlinkL.value=a.blinkL,n.uBlinkR.value=a.blinkR,n.uMouthOpen.value=a.mouthOpen,n.uMouthRound.value=a.mouthRound,n.uBrowRaise.value=a.browRaise,n.uBrowTilt.value=a.browTilt,n.uBlush.value=a.blush,n.uLook.value.set(a.lookX,a.lookY)}this.effects.update(e,t,s,{floatY:a.floatY,energy:a.energy,calm:this.behavior.calm})}}class Ii{constructor(){this.ctx=null,this.master=null,this.analyser=null,this.analyserBins=null,this.ambientGain=null,this.enabled=!1,this.oscNodes=[],this.lastPetChime=0,this.pulseEnergy=0,this.smoothEnergy=0}toggle(){return this.enabled?this.disable():this.enable(),this.enabled}enable(){if(this.enabled)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx||(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=1e-4,this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.analyserBins=new Uint8Array(this.analyser.frequencyBinCount),this.master.connect(this.analyser),this.analyser.connect(this.ctx.destination),this._startAmbientPad()),this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(.24,t,.45),this.enabled=!0,this.playJoyChime(.65)}disable(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(1e-4,e,.25),this.enabled=!1}_startAmbientPad(){const e=[174.61,261.63,392,440],t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=680,t.Q.value=1.2,this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.value=.22,t.connect(this.ambientGain),this.ambientGain.connect(this.master);for(const s of e){const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=s;const a=this.ctx.createGain();a.gain.value=.16,i.connect(a),a.connect(t),i.start(),this.oscNodes.push(i)}}playJoyChime(e=.8){if(this.pulseEnergy=Math.min(1,this.pulseEnergy+.85*e),!this.enabled||!this.ctx)return;const t=[523.25,659.25,783.99,987.77,1174.66],s=this.ctx.currentTime;t.forEach((i,a)=>{const o=s+a*.065,r=this.ctx.createOscillator(),n=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(i,o),n.type="triangle",n.frequency.setValueAtTime(i*2,o);const c=this.ctx.createGain();c.gain.value=.14,l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(.22*e,o+.025),l.gain.exponentialRampToValueAtTime(1e-4,o+1.15),r.connect(l),n.connect(c),c.connect(l),l.connect(this.master),r.start(o),n.start(o),r.stop(o+1.2),n.stop(o+1.2)})}playPoseChime(){if(this.pulseEnergy=Math.min(1,this.pulseEnergy+.48),!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[659.25,880].forEach((t,s)=>{const i=e+s*.075,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(t,i),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.11,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.45),a.connect(o),o.connect(this.master),a.start(i),a.stop(i+.5)})}playPetSparkle(){if(this.pulseEnergy=Math.min(1,this.pulseEnergy+.28),!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;if(e-this.lastPetChime<.16)return;this.lastPetChime=e;const t=[587.33,659.25,783.99,880,1046.5,1174.66],s=t[Math.floor(Math.random()*t.length)],i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(s,e),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.09,e+.02),a.gain.exponentialRampToValueAtTime(1e-4,e+.55),i.connect(a),a.connect(this.master),i.start(e),i.stop(e+.6)}getEnergy(e=.016){let t=0;if(this.enabled&&this.analyser&&this.analyserBins){this.analyser.getByteFrequencyData(this.analyserBins);let i=0;for(let a=0;a<24;a++)i+=this.analyserBins[a];t=Math.min(1,i/6120*2.4)}this.pulseEnergy*=Math.exp(-e*2.6);const s=Math.max(t,this.pulseEnergy);return this.smoothEnergy+=(s-this.smoothEnergy)*Math.min(1,e*12),this.smoothEnergy}}class Ni{constructor({initialExpression:e,initialEnv:t,initialCalm:s,initialFx:i,initialDebug:a,tier:o,onExpressionChange:r,onCameraPreset:n,onSpinToggle:l,onEnvChange:c,onGlbFileSelected:d,onCyclePose:u,onRotateGlb:p,onFxToggle:x,onSoundToggle:g,onCalmToggle:y}){this.exprButtons=new Map,this.cameraButtons=new Map,this.envButtons=new Map,this.hintEl=document.getElementById("whisper-hint"),this.assetBadge=document.getElementById("asset-badge"),this.dropOverlay=document.getElementById("drop-overlay"),this.fileInput=document.getElementById("glb-file-input"),this.diagEl=document.getElementById("diagnostics"),this.diagFps=document.getElementById("diag-fps"),this.diagCalls=document.getElementById("diag-calls"),this.diagTris=document.getElementById("diag-tris"),this.diagTier=document.getElementById("diag-tier"),this.btnSpin=document.getElementById("btn-spin"),this.btnLoadGlb=document.getElementById("btn-load-glb"),this.btnPose=document.getElementById("btn-pose"),this.btnRotateGlb=document.getElementById("btn-rotate-glb"),this.btnFx=document.getElementById("btn-fx"),this.btnSound=document.getElementById("btn-sound"),this.btnCalm=document.getElementById("btn-calm"),this.btnChrome=document.getElementById("btn-chrome-toggle"),this.diagTier.textContent=o,this.diagEl.hidden=!a,this._buildGroup("expr-controls",Object.values(ke),this.exprButtons,e,f=>{this.setActiveExpression(f),r(f)}),this._buildGroup("camera-controls",Object.values(be),this.cameraButtons,"hero",f=>{this.setActiveCamera(f),n(f)}),this._buildGroup("env-controls",Object.values(Ie),this.envButtons,t,f=>{this.setActiveEnv(f),c(f)}),this.btnCalm.setAttribute("aria-pressed",String(!!s)),this.btnFx.setAttribute("aria-pressed",String(!!i)),this.btnSpin.addEventListener("click",()=>{const f=this.btnSpin.getAttribute("aria-pressed")!=="true";this.btnSpin.setAttribute("aria-pressed",String(f)),l(f)}),this.btnLoadGlb.addEventListener("click",()=>{this.fileInput.value="",this.fileInput.click()}),this.fileInput.addEventListener("change",f=>{const v=f.target.files?.[0];v&&d(v)}),this.btnPose&&this.btnPose.addEventListener("click",()=>{const f=u?.();f&&this.setPoseLabel(f)}),this.btnRotateGlb.addEventListener("click",()=>{p()}),this.btnFx.addEventListener("click",()=>{const f=this.btnFx.getAttribute("aria-pressed")!=="true";this.btnFx.setAttribute("aria-pressed",String(f)),x(f)}),this.btnSound.addEventListener("click",()=>{const f=g();this.btnSound.setAttribute("aria-pressed",String(!!f))}),this.btnCalm.addEventListener("click",()=>{const f=this.btnCalm.getAttribute("aria-pressed")!=="true";this.btnCalm.setAttribute("aria-pressed",String(f)),y(f)}),this.btnChrome.addEventListener("click",()=>this.toggleChrome());let w=0;window.addEventListener("dragenter",f=>{f.preventDefault(),w++,this.dropOverlay.hidden=!1}),window.addEventListener("dragover",f=>{f.preventDefault()}),window.addEventListener("dragleave",f=>{f.preventDefault(),w=Math.max(0,w-1),w===0&&(this.dropOverlay.hidden=!0)}),window.addEventListener("drop",f=>{f.preventDefault(),w=0,this.dropOverlay.hidden=!0;const v=f.dataTransfer?.files?.[0];v&&/\.(glb|gltf)$/i.test(v.name)&&d(v)});const m=Object.keys(ke);window.addEventListener("keydown",f=>{if(f.target.tagName==="INPUT"||f.target.tagName==="TEXTAREA")return;const v=f.key.toLowerCase();if(v==="h"&&this.toggleChrome(),v==="d"&&this.toggleDiagnostics(),v==="p"){const R=u?.();R&&this.setPoseLabel(R)}v==="r"&&(this.setActiveCamera("hero"),n("hero"));const T=Number(v);if(T>=1&&T<=m.length){const R=m[T-1];this.setActiveExpression(R),r(R)}})}_buildGroup(e,t,s,i,a){const o=document.getElementById(e);for(const r of t){const n=document.createElement("button");n.type="button",n.className="dock-btn",n.textContent=r.label,n.title=r.caption||r.label,n.setAttribute("aria-pressed",String(r.id===i)),n.addEventListener("click",()=>a(r.id)),o.appendChild(n),s.set(r.id,n)}}setPoseLabel(e){if(!this.btnPose)return;const t={Idle_Explorer:"Idle",Discovery_Wonder:"Discovery",Greeting_Wave:"Wave",Inspect_Scan:"Scan",Spin_Twirl:"Twirl",Joy_Celebrate:"Celebrate"};this.btnPose.textContent=`Pose: ${t[e]||"Idle"}`}setAssetStatus(e){if(e.mode==="glb"){const t=e.bones>0?` · ${e.bones} Bones · ${e.morphs?.length||0} Morphs${e.animations?` · ${e.animations} Clips`:""}`:"";this.assetBadge.textContent=`${e.source}${t}`,this.assetBadge.classList.add("is-glb"),this.btnRotateGlb.hidden=!1,this.btnPose&&(this.btnPose.hidden=!(e.animations>0),e.activeClip&&this.setPoseLabel(e.activeClip))}else this.assetBadge.textContent="Stand-In Sculpt · Drop .glb to Preview Exact Sculpt",this.assetBadge.classList.remove("is-glb"),this.btnRotateGlb.hidden=!0,this.btnPose&&(this.btnPose.hidden=!0)}setActiveExpression(e){for(const[t,s]of this.exprButtons)s.setAttribute("aria-pressed",String(t===e))}setActiveCamera(e){for(const[t,s]of this.cameraButtons)s.setAttribute("aria-pressed",String(t===e))}setActiveEnv(e){for(const[t,s]of this.envButtons)s.setAttribute("aria-pressed",String(t===e))}fadeHint(){this.hintEl?.classList.add("is-faded")}toggleChrome(){const e=document.body.classList.toggle("chrome-hidden");this.btnChrome.textContent=e?"Show UI":"Hide UI"}toggleDiagnostics(){this.diagEl.hidden=!this.diagEl.hidden}updateDiagnostics(e,t){this.diagEl.hidden||(this.diagFps.textContent=`${Math.round(e)} fps`,this.diagCalls.textContent=`${t.calls} calls`,this.diagTris.textContent=`${(t.triangles/1e3).toFixed(1)}k tris`)}}function zi(){const h=document.getElementById("mote-canvas"),e=document.getElementById("webgl-fallback"),t=Ks();let s;try{s=new ca(h,t)}catch(b){console.error("[Project MOTE M2] Failed to initialize WebGL2 renderer:",b),e.hidden=!1;return}const i=new Ma(s.camera,h),a=new Oi,o=new Ii;a.behavior.setExpression(t.expression),a.behavior.setCalm(t.calm),a.setLiveFxEnabled(t.fx);const r=s.setEnvironment(t.env);a.setBackdropDarkness(r.darkMode),s.scene.add(a.root);function n(){a.behavior.blinkTimer=9,a.behavior.blinkPhase=-1,a.behavior.autoBlink=0;for(let b=0;b<18;b++)a.behavior.blinkTimer=9,a.update(.12,0,s.camera);s.updateShadowForHeight(a.rig.position.y),s.render(),c.updateDiagnostics(60,s.sceneStats)}const l=document.getElementById("museum-return");l&&(window.location.pathname.includes("/things-unimagined-preview/")||new URLSearchParams(window.location.search).get("from")==="museum")&&(l.hidden=!1);const c=new Ni({initialExpression:t.expression,initialEnv:t.env,initialCalm:t.calm,initialFx:t.fx,initialDebug:t.debug,tier:t.tier,onExpressionChange:b=>{a.behavior.setExpression(b),t.freeze&&n()},onCameraPreset:b=>{i.flyToPreset(b)},onSpinToggle:b=>{a.setTurntable(b)},onEnvChange:b=>{const k=s.setEnvironment(b);a.setBackdropDarkness(k.darkMode),t.freeze&&n()},onGlbFileSelected:async b=>{try{await a.loadGlbFile(b),c.setAssetStatus(a.getAssetStatus()),a.emitInteractionBurst(new M(0,1,.2),28,1.1),o.playJoyChime(.8),t.freeze&&n()}catch(k){console.error("[Project MOTE M2] Failed to load dropped .glb:",k)}},onCyclePose:()=>{const b=a.cyclePoseClip();return b&&o.playPoseChime(),t.freeze&&n(),b},onRotateGlb:()=>{a.rotateGlbQuarterTurn(),t.freeze&&n()},onFxToggle:b=>{a.setLiveFxEnabled(b),t.freeze&&n()},onSoundToggle:()=>o.toggle(),onCalmToggle:b=>a.behavior.setCalm(b)});c.setAssetStatus(a.getAssetStatus());const d=a.tryAutoLoadBundledGlb("./models/mote-m2.glb").then(b=>(b&&(c.setAssetStatus(a.getAssetStatus()),t.freeze&&n()),a.getAssetStatus()));window.__projectMote={readyPromise:d,setExpression:b=>{c.setActiveExpression(b),a.behavior.setExpression(b),t.freeze&&n()},setPose:b=>{a.manualPoseClip=b,a.setAnimationClip(b,0),c.setPoseLabel(b),t.freeze&&n()},setEnvironment:b=>{c.setActiveEnv(b);const k=s.setEnvironment(b);a.setBackdropDarkness(k.darkMode),t.freeze&&n()},snapCamera:b=>{c.setActiveCamera(b),i.snapToPreset(b),t.freeze&&n()},triggerJoy:()=>{a.behavior.triggerJoyHop(),a.emitInteractionBurst(null,24,1),o.playJoyChime(.8),t.freeze&&n()},toggleChrome:()=>c.toggleChrome(),renderNow:()=>new Promise(b=>{requestAnimationFrame(()=>{t.freeze&&s.render(),requestAnimationFrame(()=>b(!0))})}),getStats:()=>({expression:a.behavior.expressionId,env:s.envId,tier:t.tier,renderer:s.rendererLabel,webgpuAvailable:!!navigator.gpu,webgpuStatus:s.webgpuStatus,asset:a.getAssetStatus(),calls:s.sceneStats.calls,triangles:s.sceneStats.triangles})};const u=new qs,p=new C;let x={x:0,y:0},g=0;function y(b){const k=h.getBoundingClientRect();p.x=(b.clientX-k.left)/k.width*2-1,p.y=-((b.clientY-k.top)/k.height)*2+1}h.addEventListener("pointermove",b=>{y(b),a.behavior.setPointer(p.x,p.y,!0),u.setFromCamera(p,s.camera);const k=u.intersectObjects(a.hitTargets,!1),_=k.length>0;if(h.classList.toggle("is-hovering",_),_&&b.buttons===0){const S=Math.hypot(b.movementX||0,b.movementY||0);if(S>2.5){a.behavior.registerPet(Math.min(.14,S*.004));const F=performance.now();F-g>140&&(g=F,a.emitInteractionBurst(k[0].point,4,.55),o.playPetSparkle(),c.fadeHint())}}}),h.addEventListener("pointerleave",()=>{a.behavior.setPointer(0,0,!1),h.classList.remove("is-hovering")}),h.addEventListener("pointerdown",b=>{x={x:b.clientX,y:b.clientY},c.fadeHint()}),h.addEventListener("pointerup",b=>{if(Math.hypot(b.clientX-x.x,b.clientY-x.y)>8)return;y(b),u.setFromCamera(p,s.camera);const _=u.intersectObjects(a.hitTargets,!1);_.length>0&&(a.behavior.triggerJoyHop(),a.emitInteractionBurst(_[0].point,24,1.05),o.playJoyChime())}),window.addEventListener("resize",()=>{s.resize(window.innerWidth,window.innerHeight),t.freeze&&n()});let w=performance.now(),m=0,f=0,v=0,T=60;function R(b){requestAnimationFrame(R);const k=(b-w)*.001;w=b;const _=Math.max(0,Math.min(k,.05));m+=_;const S=o.getEnergy(_);i.update(_),a.update(_,m,s.camera,S),s.updateShadowForHeight(a.rig.position.y),s.render(),f++,v+=k,v>=.5&&(T=f/v,c.updateDiagnostics(T,s.sceneStats),f=0,v=0)}t.freeze?n():(a.update(.016,0,s.camera,0),s.render(),c.updateDiagnostics(60,s.sceneStats),requestAnimationFrame(R))}zi();
