const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/three.webgpu-hIrp3jm4.js","assets/three-2JBxE6Pl.js"])))=>i.map(i=>d[i]);
import{M as E,O as Ct,B as ie,F as we,S as N,U as Ne,V as L,W as Ce,H as Fe,N as Zt,T as $t,C as P,a as k,A as J,b as H,R as es,c as Be,d as ts,L as ss,e as as,f as is,g as Ft,h as os,i as ns,j as rs,P as ls,k as Dt,l as fe,D as le,m as jt,n as cs,o as Y,p as hs,q as Z,r as ds,s as De,t as D,u as us,v as ve,w as ge,Q as Re,x as bt,y as ps,z as bs,E as fs,G as tt,I as Ot,J as Gt,K as ce,X as ze,Y as B,Z as ee,_ as ms,$ as st,a0 as Ue,a1 as gs,a2 as ft,a3 as It,a4 as vs,a5 as xs,a6 as ae,a7 as Nt,a8 as Bt,a9 as zt,aa as ws,ab as ys,ac as Ts,ad as at,ae as Ut,af as it,ag as Ms,ah as _s,ai as je,aj as Ye,ak as ks,al as $,am as Rs,an as Ss,ao as Es,ap as Ps,aq as As,ar as Oe,as as G,at as Ls,au as Cs,av as Fs,aw as Ds,ax as Vt,ay as mt,az as gt,aA as vt,aB as xt,aC as he,aD as js,aE as qt,aF as Os,aG as Gs,aH as Is,aI as se,aJ as Ns,aK as Bs,aL as zs,aM as oe,aN as Me,aO as wt,aP as Us,aQ as Vs,aR as qs,aS as Hs}from"./three-2JBxE6Pl.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function Ks(){const h=new URLSearchParams(window.location.search),e=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1,t=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||window.innerWidth<=540;let a=(h.get("tier")||"").toLowerCase();["high","balanced","low"].includes(a)||(a=t?"balanced":"high");const i={high:{maxDpr:2,bloom:!0,bloomStrength:.22,bloomRadius:.4,bloomThreshold:1.45,shadowMapSize:1024},balanced:{maxDpr:1.5,bloom:!0,bloomStrength:.18,bloomRadius:.36,bloomThreshold:1.5,shadowMapSize:512},low:{maxDpr:1,bloom:!1,bloomStrength:0,bloomRadius:0,bloomThreshold:1,shadowMapSize:512}},s=["joy","wonder","surprise","curiosity","delight","thinking","wink"],o=(h.get("expr")||h.get("mood")||"joy").toLowerCase(),r=s.includes(o)?o:"joy",n=["sanctuary","turnaround","gallery"],l=(h.get("env")||"sanctuary").toLowerCase(),c=n.includes(l)?l:"sanctuary",d=(h.get("renderer")||"auto").toLowerCase();return{tier:a,profile:i[a],calm:h.get("calm")==="1"||e,expression:r,env:c,fx:h.get("fx")!=="0",debug:h.get("debug")==="1",freeze:h.get("freeze")==="1",isMobile:t,rendererPref:["webgpu","webgl2","auto"].includes(d)?d:"auto"}}const Ws="modulepreload",Js=function(h){return"/things-unimagined-preview/mote/"+h},yt={},Ys=function(e,t,a){let i=Promise.resolve();if(t&&t.length>0){let o=function(l){return Promise.all(l.map(c=>Promise.resolve(c).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),n=r?.nonce||r?.getAttribute("nonce");i=o(t.map(l=>{if(l=Js(l),l in yt)return;yt[l]=!0;const c=l.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":Ws,c||(u.as="script"),u.crossOrigin="",u.href=l,n&&u.setAttribute("nonce",n),document.head.appendChild(u),c)return new Promise((p,w)=>{u.addEventListener("load",p),u.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return i.then(o=>{for(const r of o||[])r.status==="rejected"&&s(r.reason);return e().catch(s)})},Ge={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Te{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xs=new Ct(-1,1,1,-1,0,1);class Qs extends ie{constructor(){super(),this.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new we([0,2,0,0,2,0],2))}}const Zs=new Qs;class rt{constructor(e){this._mesh=new E(Zs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $s extends Te{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof N?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ne.clone(e.uniforms),this.material=new N({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rt(this.material)}render(e,t,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Tt extends Te{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,a){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class ea extends Te{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ta{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const a=e.getSize(new L);this._width=a.width,this._height=a.height,t=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $s(Ge),this.copyPass.material.blending=Zt,this.timer=new $t}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let a=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),o.needsSwap){if(a){const r=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Tt!==void 0&&(o instanceof Tt?a=!0:o instanceof ea&&(a=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new L);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const a=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(a,i),this.renderTarget2.setSize(a,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class sa extends Te{constructor(e,t,a=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=a,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new P}render(e,t,a){const i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const aa={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new P(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ye extends Te{constructor(e,t=1,a,i){super(),this.strength=t,this.radius=a,this.threshold=i,this.resolution=e!==void 0?new L(e.x,e.y):new L(256,256),this.clearColor=new P(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(s,o,{type:Fe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Ce(s,o,{type:Fe,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Ce(s,o,{type:Fe,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const r=aa;this.highPassUniforms=Ne.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new N({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new L(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ne.clone(Ge.uniforms),this.blendMaterial=new N({uniforms:this.copyUniforms,vertexShader:Ge.vertexShader,fragmentShader:Ge.fragmentShader,premultipliedAlpha:!0,blending:J,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new P,this._oldClearAlpha=1,this._basic=new H,this._fsQuad=new rt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let a=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(a,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,i),this.renderTargetsVertical[s].setSize(a,i),this.separableBlurMaterials[s].uniforms.invSize.value=new L(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2)}render(e,t,a,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[n].uniforms.direction.value=ye.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=ye.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],a=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(a*a))/a);const i=[],s=[];for(let o=1;o<e;o+=2){const r=t[o],n=o+1<e?t[o+1]:0,l=r+n;i.push((o*r+(o+1)*n)/l),s.push(l)}return new N({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new L(.5,.5)},direction:{value:new L(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}ye.BlurDirectionX=new L(1,0);ye.BlurDirectionY=new L(0,1);const Ae={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ia extends Te{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ne.clone(Ae.uniforms),this.material=new es({name:Ae.name,uniforms:this.uniforms,vertexShader:Ae.vertexShader,fragmentShader:Ae.fragmentShader}),this._fsQuad=new rt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===ts&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ss?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===as?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===is?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ft?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===os?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ns?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===rs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function oa(h){const e=new ls(h);e.compileEquirectangularShader();const t=new Dt;t.background=new P("#2c2434");const a=new E(new fe(7,7),new H({color:new P(1.45,1.34,1.24),side:le}));a.position.set(-1.5,5.5,2.2),a.lookAt(0,1.2,0),t.add(a);const i=new E(new fe(3.2,6.5),new H({color:new P(.75,.7,.98),side:le}));i.position.set(-6,2.2,1.8),i.lookAt(0,1.2,0),t.add(i);const s=new E(new fe(3.8,6),new H({color:new P(1.35,.96,.72),side:le}));s.position.set(5.8,2.4,-.5),s.lookAt(0,1.2,0),t.add(s);const o=new E(new fe(14,14),new H({color:new P(.32,.26,.24),side:le}));o.position.set(0,-3.5,0),o.rotation.x=-Math.PI*.5,t.add(o);const r=e.fromScene(t,.04);return e.dispose(),r.texture}const Ie={sanctuary:{id:"sanctuary",label:"Sanctuary",caption:"Enchanted twilight-violet observatory with warm golden bounce (M2 sheet hero lighting)",topColor:"#100b1c",midColor:"#1e152c",floorColor:"#2c1d2e",horizonGlow:"#4d2842",shadowOpacity:.68,keyIntensity:1.45,fillIntensity:.62,rimIntensity:1.35,exposure:.86,darkMode:1,uiTheme:"dark"},turnaround:{id:"turnaround",label:"Turnaround",caption:"Neutral matte charcoal-plum sculpt studio (M2 turnaround inspection lighting)",topColor:"#191620",midColor:"#221d28",floorColor:"#2b2430",horizonGlow:"#372e40",shadowOpacity:.6,keyIntensity:1.5,fillIntensity:.72,rimIntensity:1.15,exposure:.88,darkMode:1,uiTheme:"dark"},gallery:{id:"gallery",label:"Gallery",caption:"Things Unimagined Bone limestone museum daylight vitrine",topColor:"#cdc5b9",midColor:"#ddd6cc",floorColor:"#e7e0d6",horizonGlow:"#f2ece2",shadowOpacity:.34,keyIntensity:1.35,fillIntensity:.68,rimIntensity:.9,exposure:.82,darkMode:0,uiTheme:"light"}},na=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ra=`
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
`,la=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ca=`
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
`;class ha{constructor(e,t){this.canvas=e,this.config=t,this.envId=t.env||"sanctuary",this.sceneStats={calls:0,triangles:0},this.scene=new Dt,this.camera=new jt(34,window.innerWidth/window.innerHeight,.1,60),this._updateCameraFov(window.innerWidth,window.innerHeight),this.renderer=new cs({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.freeze}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.profile.maxDpr)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Ft,this.renderer.toneMappingExposure=Ie[this.envId].exposure,this.renderer.outputColorSpace=Y,this.renderer.info.autoReset=!1,this.rendererLabel="WebGL2 (ACES Filmic + HalfFloat Bloom)",this.webgpuStatus={apiPresent:!!navigator.gpu,adapterAvailable:!1,adapterInfo:null,active:!1},this.scene.environment=oa(this.renderer),this._buildCycloramaAndFloor(),this._buildStudioLights(),this._buildPostProcessing(),this.setEnvironment(this.envId),this._probeWebGPU()}async _probeWebGPU(){if(navigator.gpu)try{const e=await navigator.gpu.requestAdapter();e&&(this.webgpuStatus.adapterAvailable=!0,this.webgpuStatus.adapterInfo=e.info?.description||e.info?.architecture||"hardware-adapter",this.config.rendererPref==="webgpu"&&(await Ys(()=>import("./three.webgpu-hIrp3jm4.js"),__vite__mapDeps([0,1])))?.WebGPURenderer&&(this.webgpuStatus.moduleReady=!0))}catch{this.webgpuStatus.adapterAvailable=!1}}_buildCycloramaAndFloor(){this.cycloramaMat=new N({uniforms:{uTopColor:{value:new P("#120d1f")},uMidColor:{value:new P("#241933")},uFloorColor:{value:new P("#362334")},uHorizonGlow:{value:new P("#61344d")}},vertexShader:na,fragmentShader:ra,side:hs,depthWrite:!1}),this.cyclorama=new E(new Z(28,32,24),this.cycloramaMat),this.cyclorama.renderOrder=-10,this.scene.add(this.cyclorama),this.shadowMat=new N({uniforms:{uOpacity:{value:.62},uShadowColor:{value:new P("#090612")},uBounceColor:{value:new P("#7a4522")},uHoverFade:{value:1}},vertexShader:la,fragmentShader:ca,transparent:!0,depthWrite:!1}),this.groundShadow=new E(new fe(3.2,3.2),this.shadowMat),this.groundShadow.rotation.x=-Math.PI*.5,this.groundShadow.position.set(0,.002,0),this.groundShadow.renderOrder=-2,this.scene.add(this.groundShadow)}_buildStudioLights(){this.hemiLight=new ds("#f2e2ff","#482e2a",.48),this.scene.add(this.hemiLight),this.keyLight=new De("#ffecd6",1.45),this.keyLight.position.set(2.6,3.8,3.6),this.scene.add(this.keyLight),this.fillLight=new De("#c4a8ff",1.25),this.fillLight.position.set(-3.4,2.2,2.4),this.scene.add(this.fillLight),this.rimLight=new De("#ffc488",2.15),this.rimLight.position.set(-1.4,2.8,-3.5),this.scene.add(this.rimLight)}_buildPostProcessing(){const{profile:e}=this.config,t=this.renderer.getContext(),a=this.renderer.capabilities.isWebGL2&&!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float"));if(this.useBloom=e.bloom&&a,!this.useBloom){this.composer=null;return}const i=window.innerWidth,s=window.innerHeight,o=Math.min(window.devicePixelRatio||1,e.maxDpr);this.composer=new ta(this.renderer),this.composer.setPixelRatio(o),this.composer.setSize(i,s);const r=new sa(this.scene,this.camera);this.bloomPass=new ye(new L(i,s),e.bloomStrength,e.bloomRadius,e.bloomThreshold),this.bloomPass.materialHighPassFilter?.fragmentShader&&(this.bloomPass.materialHighPassFilter.fragmentShader=this.bloomPass.materialHighPassFilter.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel = texture2D( tDiffuse, vUv ); texel.r = (texel.r >= 0.0 && texel.r < 65000.0) ? min(texel.r, 12.0) : 0.0; texel.g = (texel.g >= 0.0 && texel.g < 65000.0) ? min(texel.g, 12.0) : 0.0; texel.b = (texel.b >= 0.0 && texel.b < 65000.0) ? min(texel.b, 12.0) : 0.0;"),this.bloomPass.materialHighPassFilter.needsUpdate=!0);const n=new ia;n.needsSwap=!1,n.material.depthTest=!1,n.material.depthWrite=!1,this.composer.addPass(r),this.composer.addPass(this.bloomPass),this.composer.addPass(n)}setEnvironment(e){const t=Ie[e]||Ie.sanctuary;return this.envId=t.id,this.cycloramaMat.uniforms.uTopColor.value.set(t.topColor),this.cycloramaMat.uniforms.uMidColor.value.set(t.midColor),this.cycloramaMat.uniforms.uFloorColor.value.set(t.floorColor),this.cycloramaMat.uniforms.uHorizonGlow.value.set(t.horizonGlow),this.shadowMat.uniforms.uOpacity.value=t.shadowOpacity,this.shadowMat.uniforms.uShadowColor.value.set(t.darkMode>.5?"#090612":"#42332d"),this.keyLight.intensity=t.keyIntensity,this.fillLight.intensity=t.fillIntensity,this.rimLight.intensity=t.rimIntensity,this.renderer.toneMappingExposure=t.exposure,this.bloomPass&&(this.bloomPass.threshold=t.darkMode>.5?this.config.profile.bloomThreshold:this.config.profile.bloomThreshold+.15,this.bloomPass.strength=t.darkMode>.5?this.config.profile.bloomStrength:this.config.profile.bloomStrength*.78),document.documentElement.dataset.theme=t.uiTheme,t}updateShadowForHeight(e){const t=D.clamp(1-e*2.4,.35,1);this.shadowMat.uniforms.uHoverFade.value=t;const a=1+e*.7;this.groundShadow.scale.set(a,a,1)}_updateCameraFov(e,t){const a=e/Math.max(t,1);this.camera.aspect=a,this.camera.fov=a<.75?Math.min(48,34+(.75-a)*44):34,this.camera.updateProjectionMatrix()}resize(e,t){this._updateCameraFov(e,t);const a=Math.min(window.devicePixelRatio||1,this.config.profile.maxDpr);this.renderer.setPixelRatio(a),this.renderer.setSize(e,t),this.composer&&(this.composer.setPixelRatio(a),this.composer.setSize(e,t),this.bloomPass.setSize(e,t))}render(){this.renderer.info.reset(),this.composer&&this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.sceneStats.calls=this.renderer.info.render.calls,this.sceneStats.triangles=this.renderer.info.render.triangles}}const Mt={type:"change"},lt={type:"start"},Ht={type:"end"},Le=new ps,_t=new bs,da=Math.cos(70*D.DEG2RAD),O=new k,z=2*Math.PI,C={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xe=1e-6;class ua extends us{constructor(e,t=null){super(e,t),this.state=C.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ve.ROTATE,MIDDLE:ve.DOLLY,RIGHT:ve.PAN},this.touches={ONE:ge.ROTATE,TWO:ge.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Re,this._lastTargetPosition=new k,this._quat=new Re().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bt,this._sphericalDelta=new bt,this._scale=1,this._panOffset=new k,this._rotateStart=new L,this._rotateEnd=new L,this._rotateDelta=new L,this._panStart=new L,this._panEnd=new L,this._panDelta=new L,this._dollyStart=new L,this._dollyEnd=new L,this._dollyDelta=new L,this._dollyDirection=new k,this._mouse=new L,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ba.bind(this),this._onPointerDown=pa.bind(this),this._onPointerUp=fa.bind(this),this._onContextMenu=Ta.bind(this),this._onMouseWheel=va.bind(this),this._onKeyDown=xa.bind(this),this._onTouchStart=wa.bind(this),this._onTouchMove=ya.bind(this),this._onMouseDown=ma.bind(this),this._onMouseMove=ga.bind(this),this._interceptControlDown=Ma.bind(this),this._interceptControlUp=_a.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=C.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mt),this.update(),this.state=C.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;O.copy(t).sub(this.target),O.applyQuaternion(this._quat),this._spherical.setFromVector3(O),this.autoRotate&&this.state===C.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(a)&&isFinite(i)&&(a<-Math.PI?a+=z:a>Math.PI&&(a-=z),i<-Math.PI?i+=z:i>Math.PI&&(i-=z),a<=i?this._spherical.theta=Math.max(a,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+i)/2?Math.max(a,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(O.setFromSpherical(this._spherical),O.applyQuaternion(this._quatInverse),t.copy(this.target).add(O),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=O.length();o=this._clampDistance(r*this._scale);const n=r-o;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),s=!!n}else if(this.object.isOrthographicCamera){const r=new k(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=n!==this.object.zoom;const l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(r),this.object.updateMatrixWorld(),o=O.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Le.origin.copy(this.object.position),Le.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Le.direction))<da?this.object.lookAt(this.target):(_t.setFromNormalAndCoplanarPoint(this.object.up,this.target),Le.intersectPlane(_t,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xe||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xe||this._lastTargetPosition.distanceToSquared(this.target)>Xe?(this.dispatchEvent(Mt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?z/60*this.autoRotateSpeed*e:z/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){O.setFromMatrixColumn(t,0),O.multiplyScalar(-e),this._panOffset.add(O)}_panUp(e,t){this.screenSpacePanning===!0?O.setFromMatrixColumn(t,1):(O.setFromMatrixColumn(t,0),O.crossVectors(this.object.up,O)),O.multiplyScalar(e),this._panOffset.add(O)}_pan(e,t){const a=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;O.copy(i).sub(this.target);let s=O.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/a.clientHeight,this.object.matrix),this._panUp(2*t*s/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),i=e-a.left,s=t-a.top,o=a.width,r=a.height;this._mouse.x=i/o*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(z*this._rotateDelta.x/t.clientHeight),this._rotateUp(z*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),a=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(a,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),a=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(a,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),a=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(a*a+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const a=this._getSecondPointerPosition(e),i=.5*(e.pageX+a.x),s=.5*(e.pageY+a.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(z*this._rotateDelta.x/t.clientHeight),this._rotateUp(z*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),a=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(a,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),a=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(a*a+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new L,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,a={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function pa(h){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(h.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(h)&&(this._addPointer(h),h.pointerType==="touch"?this._onTouchStart(h):this._onMouseDown(h),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ba(h){this.enabled!==!1&&(h.pointerType==="touch"?this._onTouchMove(h):this._onMouseMove(h))}function fa(h){switch(this._removePointer(h),this._pointers.length){case 0:this.domElement.releasePointerCapture(h.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ht),this.state=C.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ma(h){let e;switch(h.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(h),this.state=C.DOLLY;break;case ve.ROTATE:if(h.ctrlKey||h.metaKey||h.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(h),this.state=C.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(h),this.state=C.ROTATE}break;case ve.PAN:if(h.ctrlKey||h.metaKey||h.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(h),this.state=C.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(h),this.state=C.PAN}break;default:this.state=C.NONE}this.state!==C.NONE&&this.dispatchEvent(lt)}function ga(h){switch(this.state){case C.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(h);break;case C.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(h);break;case C.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(h);break}}function va(h){this.enabled===!1||this.enableZoom===!1||this.state!==C.NONE||(h.preventDefault(),this.dispatchEvent(lt),this._handleMouseWheel(this._customWheelEvent(h)),this.dispatchEvent(Ht))}function xa(h){this.enabled!==!1&&this._handleKeyDown(h)}function wa(h){switch(this._trackPointer(h),this._pointers.length){case 1:switch(this.touches.ONE){case ge.ROTATE:if(this.enableRotate===!1){this.state=C.NONE;break}this._handleTouchStartRotate(h),this.state=C.TOUCH_ROTATE;break;case ge.PAN:if(this.enablePan===!1){this.state=C.NONE;break}this._handleTouchStartPan(h),this.state=C.TOUCH_PAN;break;default:this.state=C.NONE}break;case 2:switch(this.touches.TWO){case ge.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(h),this.state=C.TOUCH_DOLLY_PAN;break;case ge.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(h),this.state=C.TOUCH_DOLLY_ROTATE;break;default:this.state=C.NONE}break;default:this.state=C.NONE}this.state!==C.NONE&&this.dispatchEvent(lt)}function ya(h){switch(this._trackPointer(h),this.state){case C.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(h),this.update();break;case C.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(h),this.update();break;case C.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(h),this.update();break;case C.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(h),this.update();break;default:this.state=C.NONE}}function Ta(h){this.enabled!==!1&&h.preventDefault()}function Ma(h){h.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _a(h){h.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const be={hero:{id:"hero",label:"Hero 3/4",position:new k(-.72,1.18,4.15),target:new k(.02,.94,0)},front:{id:"front",label:"Front",position:new k(0,1.08,4.25),target:new k(0,.92,0)},side:{id:"side",label:"Side",position:new k(4.15,1.08,.35),target:new k(-.08,.92,0)},back:{id:"back",label:"Back",position:new k(-.35,1.14,-4.18),target:new k(0,.92,0)},closeup:{id:"closeup",label:"Face",position:new k(-.32,1.38,2.18),target:new k(.02,1.24,.08)}};class ka{constructor(e,t){this.camera=e,this.controls=new ua(e,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=1.45,this.controls.maxDistance=6.8,this.controls.minPolarAngle=.25,this.controls.maxPolarAngle=Math.PI*.54,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.82,this.transitioning=!1,this.goalPos=be.hero.position.clone(),this.goalTarget=be.hero.target.clone(),this.controls.addEventListener("start",()=>{this.transitioning=!1}),this.snapToPreset("hero")}snapToPreset(e){const t=be[e]||be.hero;this.camera.position.copy(t.position),this.controls.target.copy(t.target),this.goalPos.copy(t.position),this.goalTarget.copy(t.target),this.transitioning=!1,this.controls.update()}flyToPreset(e){const t=be[e]||be.hero;this.goalPos.copy(t.position),this.goalTarget.copy(t.target),this.transitioning=!0}update(e){if(this.transitioning){const t=1-Math.exp(-e*5.2);this.camera.position.lerp(this.goalPos,t),this.controls.target.lerp(this.goalTarget,t),this.camera.position.distanceTo(this.goalPos)<.01&&this.controls.target.distanceTo(this.goalTarget)<.01&&(this.transitioning=!1)}this.controls.update()}}const ke={joy:{id:"joy",label:"Joy",caption:"Bright open smile & sparkling explorer energy",blinkL:0,blinkR:0,mouthOpen:.85,mouthRound:0,browRaise:.25,browTilt:0,blush:.82,headRoll:-.04,headPitch:-.06,energy:.35},wonder:{id:"wonder",label:"Wonder",caption:"Wide starstruck gaze & soft gasp of awe",blinkL:0,blinkR:0,mouthOpen:.62,mouthRound:.95,browRaise:.72,browTilt:0,blush:.68,headRoll:.05,headPitch:-.14,energy:.72},surprise:{id:"surprise",label:"Surprise",caption:"Sudden cosmic discovery & lifted brows",blinkL:0,blinkR:0,mouthOpen:.88,mouthRound:1,browRaise:1,browTilt:0,blush:.74,headRoll:-.03,headPitch:-.1,energy:.88},curiosity:{id:"curiosity",label:"Curiosity",caption:"Inquisitive head tilt studying something unimaginable",blinkL:0,blinkR:0,mouthOpen:0,mouthRound:0,browRaise:.32,browTilt:.42,blush:.6,headRoll:.14,headPitch:-.04,energy:.42},delight:{id:"delight",label:"Delight",caption:"Happy squinted arches & radiant laugh",blinkL:.92,blinkR:.92,mouthOpen:.95,mouthRound:0,browRaise:.55,browTilt:0,blush:1,headRoll:-.08,headPitch:-.08,energy:.95},thinking:{id:"thinking",label:"Thinking",caption:"Pondering the cosmos with a warm knowing smile",blinkL:.18,blinkR:0,mouthOpen:0,mouthRound:0,browRaise:.15,browTilt:-.44,blush:.52,headRoll:-.11,headPitch:-.08,energy:.22},wink:{id:"wink",label:"Wink",caption:"Playful wink & mischievous companion grin",blinkL:0,blinkR:.95,mouthOpen:.08,mouthRound:0,browRaise:.35,browTilt:.25,blush:.88,headRoll:.1,headPitch:-.04,energy:.6}};class Ra{constructor(){this.expressionId="joy",this.calm=!1,this.cur={blinkL:0,blinkR:0,mouthOpen:.85,mouthRound:0,browRaise:.25,browTilt:0,blush:.82,headRoll:-.04,headPitch:-.06,energy:.35},this.pointerTarget=new L(0,0),this.pointerSmooth=new L(0,0),this.pointerActive=!1,this.autoBlink=0,this.blinkTimer=3.1,this.blinkPhase=-1,this.petEnergy=0,this.hopTime=10,this.pose={floatY:0,breath:0,squashY:1,squashXZ:1,headPitch:0,headYaw:0,headRoll:0,bodyTurnY:0,bodySwayZ:0,armRaiseL:0,blinkL:0,blinkR:0,mouthOpen:.85,mouthRound:0,browRaise:.25,browTilt:0,blush:.82,lookX:0,lookY:0,energy:.35}}setExpression(e){ke[e]&&(this.expressionId=e,(e==="surprise"||e==="delight")&&(this.hopTime=Math.min(this.hopTime,.15)))}setCalm(e){this.calm=!!e}setPointer(e,t,a=!0){this.pointerTarget.set(D.clamp(e,-1,1),D.clamp(t,-1,1)),this.pointerActive=a}registerPet(e=.25){this.petEnergy=Math.min(1,this.petEnergy+e)}triggerJoyHop(){this.hopTime=0,this.petEnergy=Math.min(1,this.petEnergy+.72)}update(e,t){const a=ke[this.expressionId]||ke.joy,i=this.calm?.2:1,s=1-Math.exp(-e*5.4);this.petEnergy=Math.max(0,this.petEnergy-e*.45),this.hopTime+=e;const o=Math.max(a.blinkL,this.petEnergy>.35?.92:0),r=Math.max(a.blinkR,this.petEnergy>.35?.92:0),n=Math.min(1,a.mouthOpen+this.petEnergy*.45),l=Math.min(1,a.energy+this.petEnergy*.65);this.cur.blinkL+=(o-this.cur.blinkL)*s,this.cur.blinkR+=(r-this.cur.blinkR)*s,this.cur.mouthOpen+=(n-this.cur.mouthOpen)*s,this.cur.mouthRound+=(a.mouthRound-this.cur.mouthRound)*s,this.cur.browRaise+=(a.browRaise-this.cur.browRaise)*s,this.cur.browTilt+=(a.browTilt-this.cur.browTilt)*s,this.cur.blush+=(Math.min(1,a.blush+this.petEnergy*.3)-this.cur.blush)*s,this.cur.headRoll+=(a.headRoll-this.cur.headRoll)*s,this.cur.headPitch+=(a.headPitch-this.cur.headPitch)*s,this.cur.energy+=(l-this.cur.energy)*s;const c=this.pointerActive?this.pointerTarget.x:Math.sin(t*.42)*.18,d=this.pointerActive?this.pointerTarget.y:Math.cos(t*.31)*.09,u=1-Math.exp(-e*5.2);this.pointerSmooth.x+=(c-this.pointerSmooth.x)*u,this.pointerSmooth.y+=(d-this.pointerSmooth.y)*u,this.calm?this.autoBlink=0:this.blinkPhase>=0?(this.blinkPhase+=e*8.2,this.blinkPhase>=Math.PI?(this.blinkPhase=-1,this.autoBlink=0,this.blinkTimer=2.6+Math.random()*3.6):this.autoBlink=Math.sin(this.blinkPhase)):(this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkPhase=0));const p=(Math.sin(t*1.65)*.5+.5)*i;let w=0,g=0,T=1+p*.016,x=1-p*.008;if(this.hopTime<1.05&&!this.calm){const b=this.hopTime/1.05;w=Math.sin(b*Math.PI)*.22,g=Math.sin(b*Math.PI*2)*.18*(1-b);const v=Math.sin(b*Math.PI*2)*.045*(1-b);T+=v,x-=v*.5}const f=this.pose;return f.breath=p,f.floatY=w,f.squashY=T,f.squashXZ=x,f.headYaw=this.pointerSmooth.x*.24*i+Math.sin(t*.65)*.03*i,f.headPitch=this.cur.headPitch-this.pointerSmooth.y*.16*i,f.headRoll=this.cur.headRoll-this.pointerSmooth.x*.06*i+Math.sin(t*4.8)*.045*this.petEnergy*i,f.bodySwayZ=Math.sin(t*.85)*.02*i,f.bodyTurnY=this.pointerSmooth.x*.1*i+g,f.armRaiseL=Math.sin(t*1.55)*.05*i+this.cur.energy*.08,f.blinkL=Math.max(this.cur.blinkL,this.autoBlink),f.blinkR=Math.max(this.cur.blinkR,this.autoBlink),f.mouthOpen=this.cur.mouthOpen,f.mouthRound=this.cur.mouthRound,f.browRaise=this.cur.browRaise,f.browTilt=this.cur.browTilt,f.blush=this.cur.blush,f.lookX=this.pointerSmooth.x,f.lookY=this.pointerSmooth.y,f.energy=this.cur.energy,f}}function kt(h,e){if(e===fs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),h;if(e===tt||e===Ot){let t=h.getIndex();if(t===null){const s=[],o=h.getAttribute("position");if(o!==void 0){for(let r=0;r<o.count;r++)s.push(r);h.setIndex(s),t=h.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),h}const a=t.count-2,i=[];if(e===tt)for(let s=1;s<=a;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<a;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),h.setIndex(i),h.clearGroups(),h}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),h}function Sa(h){const e=new Map,t=new Map,a=h.clone();return Kt(h,a,function(i,s){e.set(s,i),t.set(i,s)}),a.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),r=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=r.map(function(n){return t.get(n)}),s.bind(s.skeleton,s.bindMatrix)}),a}function Kt(h,e,t){t(h,e);for(let a=0;a<h.children.length;a++)Kt(h.children[a],e.children[a],t)}class Ea extends Gt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fa(t)}),this.register(function(t){return new Da(t)}),this.register(function(t){return new ja(t)}),this.register(function(t){return new qa(t)}),this.register(function(t){return new Ha(t)}),this.register(function(t){return new Ka(t)}),this.register(function(t){return new Ga(t)}),this.register(function(t){return new Ia(t)}),this.register(function(t){return new Na(t)}),this.register(function(t){return new Ba(t)}),this.register(function(t){return new Ca(t)}),this.register(function(t){return new za(t)}),this.register(function(t){return new Oa(t)}),this.register(function(t){return new Va(t)}),this.register(function(t){return new Ua(t)}),this.register(function(t){return new Aa(t)}),this.register(function(t){return new Rt(t,A.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rt(t,A.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wa(t)})}load(e,t,a,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ce.extractUrlBase(e);o=ce.resolveURL(l,this.path)}else o=ce.extractUrlBase(e);this.manager.itemStart(e);const r=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},n=new ze(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setResponseType("arraybuffer"),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(l){try{s.parse(l,o,function(c){t(c),s.manager.itemEnd(e)},r)}catch(c){r(c)}},a,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,a,i){let s;const o={},r={},n=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(n.decode(new Uint8Array(e,0,4))===Wt){try{o[A.KHR_BINARY_GLTF]=new Ja(e)}catch(d){i&&i(d);return}s=JSON.parse(o[A.KHR_BINARY_GLTF].content)}else s=JSON.parse(n.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ri(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const d=this.pluginCallbacks[c](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){const d=s.extensionsUsed[c],u=s.extensionsRequired||[];switch(d){case A.KHR_MATERIALS_UNLIT:o[d]=new La;break;case A.KHR_DRACO_MESH_COMPRESSION:o[d]=new Ya(s,this.dracoLoader);break;case A.KHR_TEXTURE_TRANSFORM:o[d]=new Xa;break;case A.KHR_MESH_QUANTIZATION:o[d]=new Qa;break;default:u.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(r),l.parse(a,i)}parseAsync(e,t){const a=this;return new Promise(function(i,s){a.parse(e,t,i,s)})}}function Pa(){let h={};return{get:function(e){return h[e]},add:function(e,t){h[e]=t},remove:function(e){delete h[e]},removeAll:function(){h={}}}}function j(h,e,t){const a=h.json.materials[e];return a.extensions&&a.extensions[t]?a.extensions[t]:null}const A={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Aa{constructor(e){this.parser=e,this.name=A.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let a=0,i=t.length;a<i;a++){const s=t[a];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,a="light:"+e;let i=t.cache.get(a);if(i)return i;const s=t.json,n=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const c=new P(16777215);n.color!==void 0&&c.setRGB(n.color[0],n.color[1],n.color[2],ee);const d=n.range!==void 0?n.range:0;switch(n.type){case"directional":l=new De(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new st(c),l.distance=d;break;case"spot":l=new ms(c),l.distance=d,n.spot=n.spot||{},n.spot.innerConeAngle=n.spot.innerConeAngle!==void 0?n.spot.innerConeAngle:0,n.spot.outerConeAngle=n.spot.outerConeAngle!==void 0?n.spot.outerConeAngle:Math.PI/4,l.angle=n.spot.outerConeAngle,l.penumbra=1-n.spot.innerConeAngle/n.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+n.type)}return l.position.set(0,0,0),Q(l,n),n.intensity!==void 0&&(l.intensity=n.intensity),l.name=t.createUniqueName(n.name||"light_"+e),i=Promise.resolve(l),t.cache.add(a,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,a=this.parser,s=a.json.nodes[e],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(n){return a._getNodeRef(t.cache,r,n)})}}class La{constructor(){this.name=A.KHR_MATERIALS_UNLIT}getMaterialType(){return H}extendParams(e,t,a){const i=[];e.color=new P(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ee),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(a.assignTexture(e,"map",s.baseColorTexture,Y))}return Promise.all(i)}}class Ca{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);return a===null||a.emissiveStrength!==void 0&&(t.emissiveIntensity=a.emissiveStrength),Promise.resolve()}}class Fa{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new L(s,s)}return Promise.all(i)}}class Da{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];return t.diffuseRoughness=a.diffuseRoughnessFactor!==void 0?a.diffuseRoughnessFactor:0,a.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",a.diffuseRoughnessTexture)),Promise.all(i)}}class ja{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_DISPERSION}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);return a===null||(t.dispersion=a.dispersion!==void 0?a.dispersion:0),Promise.resolve()}}class Oa{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(i)}}class Ga{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_SHEEN}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];if(t.sheenColor=new P(0,0,0),t.sheenRoughness=0,t.sheen=1,a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],ee)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Y)),a.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(i)}}class Ia{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(i)}}class Na{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_VOLUME}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new P().setRGB(s[0],s[1],s[2],ee),Promise.all(i)}}class Ba{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_IOR}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);return a===null||(t.ior=a.ior!==void 0?a.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class za{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_SPECULAR}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new P().setRGB(s[0],s[1],s[2],ee),a.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",a.specularColorTexture,Y)),Promise.all(i)}}class Ua{constructor(e){this.parser=e,this.name=A.EXT_MATERIALS_BUMP}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(i)}}class Va{constructor(e){this.parser=e,this.name=A.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return j(this.parser,e,this.name)!==null?B:null}extendMaterialParams(e,t){const a=j(this.parser,e,this.name);if(a===null)return Promise.resolve();const i=[];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(i)}}class qa{constructor(e){this.parser=e,this.name=A.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,a=t.json,i=a.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class Ha{constructor(e){this.parser=e,this.name=A.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,a=this.parser,i=a.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],r=i.images[o.source];let n=a.textureLoader;if(r.uri){const l=a.options.manager.getHandler(r.uri);l!==null&&(n=l)}return a.loadTextureImage(e,o.source,n)}}class Ka{constructor(e){this.parser=e,this.name=A.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,a=this.parser,i=a.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],r=i.images[o.source];let n=a.textureLoader;if(r.uri){const l=a.options.manager.getHandler(r.uri);l!==null&&(n=l)}return a.loadTextureImage(e,o.source,n)}}class Rt{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,a=t.bufferViews[e];if(a.extensions&&a.extensions[this.name]){const i=a.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){const n=i.byteOffset||0,l=i.byteLength||0,c=i.count,d=i.byteStride,u=new Uint8Array(r,n,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,d,u,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(c*d);return o.decodeGltfBuffer(new Uint8Array(p),c,d,u,i.mode,i.filter),p})})}else return null}}class Wa{constructor(e){this.name=A.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,a=t.nodes[e];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;const i=t.meshes[a.mesh];for(const l of i.primitives)if(l.mode!==W.TRIANGLES&&l.mode!==W.TRIANGLE_STRIP&&l.mode!==W.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=a.extensions[this.name].attributes,r=[],n={};for(const l in o)r.push(this.parser.getDependency("accessor",o[l]).then(c=>(n[l]=c,n[l])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(l=>{const c=l.pop(),d=c.isGroup?c.children:[c],u=l[0].count,p=[];for(const w of d){const g=new Ue,T=new k,x=new Re,f=new k(1,1,1),b=new gs(w.geometry,w.material,u);for(let _=0;_<u;_++)n.TRANSLATION&&T.fromBufferAttribute(n.TRANSLATION,_),n.ROTATION&&x.fromBufferAttribute(n.ROTATION,_),n.SCALE&&f.fromBufferAttribute(n.SCALE,_),b.setMatrixAt(_,g.compose(T,x,f));let v=null;for(const _ in n)if(_==="_COLOR_0"){const R=n[_];b.instanceColor=new ft(R.array,R.itemSize,R.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(v===null){const m=b.geometry;v=new ie,v.name=m.name;for(const y in m.attributes)v.setAttribute(y,m.attributes[y]);for(const y in m.morphAttributes)v.morphAttributes[y]=m.morphAttributes[y];m.index!==null&&v.setIndex(m.index),v.morphTargetsRelative=m.morphTargetsRelative;for(const y of m.groups)v.addGroup(y.start,y.count,y.materialIndex);m.boundingBox!==null&&(v.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(v.boundingSphere=m.boundingSphere.clone()),v.drawRange.start=m.drawRange.start,v.drawRange.count=m.drawRange.count,v.userData=Object.assign({},m.userData),b.geometry=v}const R=n[_];v.setAttribute(_,new ft(R.array,R.itemSize,R.normalized))}It.prototype.copy.call(b,w),this.parser.assignFinalMaterial(b),p.push(b)}return c.isGroup?(c.clear(),c.add(...p),c):p[0]}))}}const Wt="glTF",_e=12,St={JSON:1313821514,BIN:5130562};class Ja{constructor(e){this.name=A.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,_e),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wt)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-_e,s=new DataView(e,_e);let o=0;for(;o<i;){const r=s.getUint32(o,!0);o+=4;const n=s.getUint32(o,!0);if(o+=4,n===St.JSON){const l=new Uint8Array(e,_e+o,r);this.content=a.decode(l)}else if(n===St.BIN){const l=_e+o;this.body=e.slice(l,l+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ya{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=A.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const a=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},n={},l={};for(const c in o){const d=ot[c]||c.toLowerCase();r[d]=o[c]}for(const c in e.attributes){const d=ot[c]||c.toLowerCase();if(o[c]!==void 0){const u=a.accessors[e.attributes[c]],p=xe[u.componentType];l[d]=p.name,n[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(d,u){i.decodeDracoFile(c,function(p){for(const w in p.attributes){const g=p.attributes[w],T=n[w];T!==void 0&&(g.normalized=T)}d(p)},r,l,ee,u)})})}}class Xa{constructor(){this.name=A.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const a=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*a,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*a,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Qa{constructor(){this.name=A.KHR_MESH_QUANTIZATION}}class Jt extends js{constructor(e,t,a,i){super(e,t,a,i)}copySampleValue_(e){const t=this.resultBuffer,a=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=a[s+o];return t}interpolate_(e,t,a,i){const s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,n=r*2,l=r*3,c=i-t,d=(a-t)/c,u=d*d,p=u*d,w=e*l,g=w-l,T=-2*p+3*u,x=p-u,f=1-T,b=x-u+d;for(let v=0;v!==r;v++){const _=o[g+v+r],R=o[g+v+n]*c,m=o[w+v+r],y=o[w+v]*c;s[v]=f*_+b*R+T*m+x*y}return s}}const Za=new Re;class $a extends Jt{interpolate_(e,t,a,i){const s=super.interpolate_(e,t,a,i);return Za.fromArray(s).normalize().toArray(s),s}}const W={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},xe={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Et={9728:Ut,9729:at,9984:Ts,9985:ys,9986:ws,9987:zt},Pt={33071:_s,33648:Ms,10497:it},Qe={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ot={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ne={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ei={CUBICSPLINE:void 0,LINEAR:Vt,STEP:Ds},Ze={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ti(h){return h.DefaultMaterial===void 0&&(h.DefaultMaterial=new $({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:he})),h.DefaultMaterial}function pe(h,e,t){for(const a in t.extensions)h[a]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[a]=t.extensions[a])}function Q(h,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(h.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function si(h,e,t){let a=!1,i=!1,s=!1;for(let l=0,c=e.length;l<c;l++){const d=e[l];if(d.POSITION!==void 0&&(a=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),a&&i&&s)break}if(!a&&!i&&!s)return Promise.resolve(h);const o=[],r=[],n=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];if(a){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):h.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):h.attributes.normal;r.push(u)}if(s){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):h.attributes.color;n.push(u)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(n)]).then(function(l){const c=l[0],d=l[1],u=l[2];return a&&(h.morphAttributes.position=c),i&&(h.morphAttributes.normal=d),s&&(h.morphAttributes.color=u),h.morphTargetsRelative=!0,h})}function ai(h,e){if(h.updateMorphTargets(),e.weights!==void 0)for(let t=0,a=e.weights.length;t<a;t++)h.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(h.morphTargetInfluences.length===t.length){h.morphTargetDictionary={};for(let a=0,i=t.length;a<i;a++)h.morphTargetDictionary[t[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ii(h){let e;const t=h.extensions&&h.extensions[A.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$e(t.attributes):e=h.indices+":"+$e(h.attributes)+":"+h.mode,h.targets!==void 0)for(let a=0,i=h.targets.length;a<i;a++)e+=":"+$e(h.targets[a]);return e}function $e(h){let e="";const t=Object.keys(h).sort();for(let a=0,i=t.length;a<i;a++)e+=t[a]+":"+h[t[a]]+";";return e}function nt(h){switch(h){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oi(h){return h.search(/\.jpe?g($|\?)/i)>0||h.search(/^data\:image\/jpeg/)===0?"image/jpeg":h.search(/\.webp($|\?)/i)>0||h.search(/^data\:image\/webp/)===0?"image/webp":h.search(/\.ktx2($|\?)/i)>0||h.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ni=new Ue;class ri{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Pa,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const r=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(r)===!0;const n=r.match(/Version\/(\d+)/);i=a&&n?parseInt(n[1],10):-1,s=r.indexOf("Firefox")>-1,o=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&i<17||s&&o<98?(this.textureLoader=new vs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ze(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const a=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(o){const r={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:a,userData:{}};return pe(s,r,i),Q(r,i),Promise.all(a._invokeAll(function(n){return n.afterRoot&&n.afterRoot(r)})).then(function(){for(const n of r.scenes)n.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],a=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let r=0,n=o.length;r<n;r++)e[o[r]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(a[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,a){if(e.refs[t]<=1)return a;const i=a.clone(),s=(o,r)=>{const n=this.associations.get(o);n!=null&&this.associations.set(r,n);for(const[l,c]of o.children.entries())s(c,r.children[l])};return s(a,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let a=0;a<t.length;a++){const i=e(t[a]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const a=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&a.push(s)}return a}getDependency(e,t){const a=e+":"+t;let i=this.cache.get(a);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(a,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const a=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return a.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],a=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[A.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){a.load(ce.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(a){const i=t.byteLength||0,s=t.byteOffset||0;return a.slice(s,s+i)})}loadAccessor(e){const t=this,a=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Qe[i.type],r=xe[i.componentType],n=i.normalized===!0,l=new r(i.count*o);return Promise.resolve(new ae(l,o,n))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const r=o[0],n=Qe[i.type],l=xe[i.componentType],c=l.BYTES_PER_ELEMENT,d=c*n,u=i.byteOffset||0,p=i.bufferView!==void 0?a.bufferViews[i.bufferView].byteStride:void 0,w=i.normalized===!0;let g,T;if(p&&p!==d){const x=Math.floor(u/p),f="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count;let b=t.cache.get(f);b||(g=new l(r,x*p,i.count*p/c),b=new Nt(g,p/c),t.cache.add(f,b)),T=new Bt(b,n,u%p/c,w)}else r===null?g=new l(i.count*n):g=new l(r,u,i.count*n),T=new ae(g,n,w);if(i.sparse!==void 0){const x=Qe.SCALAR,f=xe[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,_=new f(o[1],b,i.sparse.count*x),R=new l(o[2],v,i.sparse.count*n);r!==null&&(T=new ae(T.array.slice(),T.itemSize,T.normalized)),T.normalized=!1;for(let m=0,y=_.length;m<y;m++){const M=_[m];if(T.setX(M,R[m*n]),n>=2&&T.setY(M,R[m*n+1]),n>=3&&T.setZ(M,R[m*n+2]),n>=4&&T.setW(M,R[m*n+3]),n>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}T.normalized=w}return T})}loadTexture(e){const t=this.json,a=this.options,s=t.textures[e].source,o=t.images[s];let r=this.textureLoader;if(o.uri){const n=a.manager.getHandler(o.uri);n!==null&&(r=n)}return this.loadTextureImage(e,s,r)}loadTextureImage(e,t,a){const i=this,s=this.json,o=s.textures[e],r=s.images[t],n=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[n])return this.textureCache[n];const l=this.loadImageSource(t,a).then(function(c){c.flipY=!1,c.name=o.name||r.name||"",c.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(c.name=r.uri);const u=(s.samplers||{})[o.sampler]||{};return c.magFilter=Et[u.magFilter]||at,c.minFilter=Et[u.minFilter]||zt,c.wrapS=Pt[u.wrapS]||it,c.wrapT=Pt[u.wrapT]||it,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Ut&&c.minFilter!==at,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[n]=l,l}loadImageSource(e,t){const a=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],r=self.URL||self.webkitURL;let n=o.uri||"",l=!1,c;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)c=a.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(p,w){t.parse(u,p,w)})});else{if(o.bufferView!==void 0)n=a.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const p=new Blob([u],{type:o.mimeType});return n=r.createObjectURL(p),n});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(n).then(function(u){return new Promise(function(p,w){let g=p;t.isImageBitmapLoader===!0&&(g=function(T){const x=new mt(T);x.needsUpdate=!0,p(x)}),t.load(ce.resolveURL(u,s.path),g,void 0,w)})})}const d=c.then(function(u){return l===!0&&r.revokeObjectURL(n),Q(u,o),u.userData.mimeType=o.mimeType||oi(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",n),u});return this.sourceCache[e]=d,d}assignTexture(e,t,a,i){const s=this;return this.getDependency("texture",a.index).then(function(o){if(!o)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(o=o.clone(),o.channel=a.texCoord),s.extensions[A.KHR_TEXTURE_TRANSFORM]){const r=a.extensions!==void 0?a.extensions[A.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const n=s.associations.get(o);o=s.extensions[A.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),s.associations.set(o,n)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let a=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+a.uuid;let n=this.cache.get(r);n||(n=new je,Ye.prototype.copy.call(n,a),n.color.copy(a.color),n.map=a.map,n.sizeAttenuation=!1,this.cache.add(r,n)),a=n}else if(e.isLine){const r="LineBasicMaterial:"+a.uuid;let n=this.cache.get(r);n||(n=new ks,Ye.prototype.copy.call(n,a),n.color.copy(a.color),n.map=a.map,this.cache.add(r,n)),a=n}if(i||s||o){let r="ClonedMaterial:"+a.uuid+":";i&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let n=this.cache.get(r);n||(n=a.clone(),s&&(n.vertexColors=!0),o&&(n.flatShading=!0),i&&(n.normalScale&&(n.normalScale.y*=-1),n.clearcoatNormalScale&&(n.clearcoatNormalScale.y*=-1)),this.cache.add(r,n),this.associations.set(n,this.associations.get(a))),a=n}e.material=a}getMaterialType(){return $}loadMaterial(e){const t=this,a=this.json,i=this.extensions,s=a.materials[e];let o;const r={},n=s.extensions||{},l=[];if(n[A.KHR_MATERIALS_UNLIT]){const d=i[A.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(r,s,t))}else{const d=s.pbrMetallicRoughness||{};if(r.color=new P(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],ee),r.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(r,"map",d.baseColorTexture,Y)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,r)})))}s.doubleSided===!0&&(r.side=le);const c=s.alphaMode||Ze.OPAQUE;if(c===Ze.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,c===Ze.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==H&&(l.push(t.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new L(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;r.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==H&&(l.push(t.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==H){const d=s.emissiveFactor;r.emissive=new P().setRGB(d[0],d[1],d[2],ee)}return s.emissiveTexture!==void 0&&o!==H&&l.push(t.assignTexture(r,"emissiveMap",s.emissiveTexture,Y)),Promise.all(l).then(function(){const d=new o(r);return s.name&&(d.name=s.name),Q(d,s),t.associations.set(d,{materials:e}),s.extensions&&pe(i,d,s),d})}createUniqueName(e){const t=Rs.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,a=this.extensions,i=this.primitiveCache;function s(r){return a[A.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(n){return At(n,r,t)})}const o=[];for(let r=0,n=e.length;r<n;r++){const l=e[r],c=ii(l),d=i[c];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[A.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=At(new ie,l,t),l.mode===W.TRIANGLE_STRIP?u=u.then(p=>kt(p,Ot)):l.mode===W.TRIANGLE_FAN&&(u=u.then(p=>kt(p,tt))),i[c]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,a=this.json,i=this.extensions,s=a.meshes[e],o=s.primitives,r=[];for(let n=0,l=o.length;n<l;n++){const c=o[n].material===void 0?ti(this.cache):this.getDependency("material",o[n].material);r.push(c)}return r.push(t.loadGeometries(o)),Promise.all(r).then(async function(n){const l=n.slice(0,n.length-1),c=n[n.length-1],d=[];for(let p=0,w=c.length;p<w;p++){const g=c[p],T=o[p];let x;const f=l[p];if(T.mode===W.TRIANGLES||T.mode===W.TRIANGLE_STRIP||T.mode===W.TRIANGLE_FAN||T.mode===void 0){const b=s.isSkinnedMesh===!0,v=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");b&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=b&&v?new Ss(g,f):new E(g,f),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(T.mode===W.LINES)x=new Es(g,f);else if(T.mode===W.LINE_STRIP)x=new Ps(g,f);else if(T.mode===W.LINE_LOOP)x=new As(g,f);else if(T.mode===W.POINTS)x=new Oe(g,f);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+T.mode);Object.keys(x.geometry.morphAttributes).length>0&&ai(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Q(x,s),T.extensions&&pe(i,x,T),t.assignFinalMaterial(x),d.push(x)}for(let p=0,w=d.length;p<w;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&pe(i,d[0],s),d[0];const u=new G;s.extensions&&pe(i,u,s),t.associations.set(u,{meshes:e});for(let p=0,w=d.length;p<w;p++)u.add(d[p]);return u})}loadCamera(e){let t;const a=this.json.cameras[e],i=a[a.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?t=new jt(D.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):a.type==="orthographic"&&(t=new Ct(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),a.name&&(t.name=this.createUniqueName(a.name)),Q(t,a),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],a=[];for(let i=0,s=t.joints.length;i<s;i++)a.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",t.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(i){const s=i.pop(),o=i,r=[],n=[];for(let l=0,c=o.length;l<c;l++){const d=o[l];if(d){r.push(d);const u=new Ue;s!==null&&u.fromArray(s.array,l*16),n.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ls(r,n)})}loadAnimation(e){const t=this.json,a=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],r=[],n=[],l=[],c=[];for(let d=0,u=i.channels.length;d<u;d++){const p=i.channels[d],w=i.samplers[p.sampler],g=p.target,T=g.node,x=i.parameters!==void 0?i.parameters[w.input]:w.input,f=i.parameters!==void 0?i.parameters[w.output]:w.output;g.node!==void 0&&(o.push(this.getDependency("node",T)),r.push(this.getDependency("accessor",x)),n.push(this.getDependency("accessor",f)),l.push(w),c.push(g))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(n),Promise.all(l),Promise.all(c)]).then(function(d){const u=d[0],p=d[1],w=d[2],g=d[3],T=d[4],x=[];for(let b=0,v=u.length;b<v;b++){const _=u[b],R=p[b],m=w[b],y=g[b],M=T[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=a._createAnimationTracks(_,R,m,y,M);if(S)for(let F=0;F<S.length;F++)x.push(S[F])}const f=new Cs(s,void 0,x);return Q(f,i),f})}createNodeMesh(e){const t=this.json,a=this,i=t.nodes[e];return i.mesh===void 0?null:a.getDependency("mesh",i.mesh).then(function(s){const o=a._getNodeRef(a.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let n=0,l=i.weights.length;n<l;n++)r.morphTargetInfluences[n]=i.weights[n]}),o})}loadNode(e){const t=this.json,a=this,i=t.nodes[e],s=a._loadNodeShallow(e),o=[],r=i.children||[];for(let l=0,c=r.length;l<c;l++)o.push(a.getDependency("node",r[l]));const n=i.skin===void 0?Promise.resolve(null):a.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),n]).then(function(l){const c=l[0],d=l[1],u=l[2];u!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(u,ni)});for(let p=0,w=d.length;p<w;p++)c.add(d[p]);if(c.userData.pivot!==void 0&&d.length>0){const p=c.userData.pivot,w=d[0];c.pivot=new k().fromArray(p),c.position.x-=p[0],c.position.y-=p[1],c.position.z-=p[2],w.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){const t=this.json,a=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",r=[],n=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return n&&r.push(n),s.camera!==void 0&&r.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){r.push(l)}),this.nodeCache[e]=Promise.all(r).then(function(l){let c;if(s.isBone===!0?c=new Fs:l.length>1?c=new G:l.length===1?c=l[0]:c=new It,c!==l[0])for(let d=0,u=l.length;d<u;d++)c.add(l[d]);if(s.name&&(c.userData.name=s.name,c.name=o),Q(c,s),s.extensions&&pe(a,c,s),s.matrix!==void 0){const d=new Ue;d.fromArray(s.matrix),c.applyMatrix4(d)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const d=i.associations.get(c);i.associations.set(c,{...d})}return i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,a=this.json.scenes[e],i=this,s=new G;a.name&&(s.name=i.createUniqueName(a.name)),Q(s,a),a.extensions&&pe(t,s,a);const o=a.nodes||[],r=[];for(let n=0,l=o.length;n<l;n++)r.push(i.getDependency("node",o[n]));return Promise.all(r).then(function(n){for(let c=0,d=n.length;c<d;c++){const u=n[c];u.parent!==null?s.add(Sa(u)):s.add(u)}const l=c=>{const d=new Map;for(const[u,p]of i.associations)(u instanceof Ye||u instanceof mt)&&d.set(u,p);return c.traverse(u=>{const p=i.associations.get(u);p!=null&&d.set(u,p)}),d};return i.associations=l(s),s})}_createAnimationTracks(e,t,a,i,s){const o=[],r=e.name?e.name:e.uuid,n=[];function l(p){p.morphTargetInfluences&&n.push(p.name?p.name:p.uuid)}ne[s.path]===ne.weights?(l(e),e.isGroup&&e.children.forEach(l)):n.push(r);let c;switch(ne[s.path]){case ne.weights:c=vt;break;case ne.rotation:c=xt;break;case ne.translation:case ne.scale:c=gt;break;default:switch(a.itemSize){case 1:c=vt;break;case 2:case 3:default:c=gt;break}break}const d=i.interpolation!==void 0?ei[i.interpolation]:Vt,u=this._getArrayFromAccessor(a);for(let p=0,w=n.length;p<w;p++){const g=new c(n[p]+"."+ne[s.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const a=nt(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*a;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(a){const i=this instanceof xt?$a:Jt;return new i(this.times,this.values,this.getValueSize()/3,a)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function li(h,e,t){const a=e.attributes,i=new qt;if(a.POSITION!==void 0){const r=t.json.accessors[a.POSITION],n=r.min,l=r.max;if(n!==void 0&&l!==void 0){if(i.set(new k(n[0],n[1],n[2]),new k(l[0],l[1],l[2])),r.normalized){const c=nt(xe[r.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const r=new k,n=new k;for(let l=0,c=s.length;l<c;l++){const d=s[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],p=u.min,w=u.max;if(p!==void 0&&w!==void 0){if(n.setX(Math.max(Math.abs(p[0]),Math.abs(w[0]))),n.setY(Math.max(Math.abs(p[1]),Math.abs(w[1]))),n.setZ(Math.max(Math.abs(p[2]),Math.abs(w[2]))),u.normalized){const g=nt(xe[u.componentType]);n.multiplyScalar(g)}r.max(n)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}h.boundingBox=i;const o=new Os;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,h.boundingSphere=o}function At(h,e,t){const a=e.attributes,i=[];function s(o,r){return t.getDependency("accessor",o).then(function(n){h.setAttribute(r,n)})}for(const o in a){const r=ot[o]||o.toLowerCase();r in h.attributes||i.push(s(a[o],r))}if(e.indices!==void 0&&!h.index){const o=t.getDependency("accessor",e.indices).then(function(r){h.setIndex(r)});i.push(o)}return Be.workingColorSpace!==ee&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Be.workingColorSpace}" not supported.`),Q(h,e),li(h,e,t),Promise.all(i).then(function(){return e.targets!==void 0?si(h,e.targets,t):h})}const et=new WeakMap,ci=new URL("/things-unimagined-preview/mote/assets/draco_decoder-C32yEggz.wasm",import.meta.url).toString(),hi=new URL("/things-unimagined-preview/mote/assets/draco_wasm_wrapper-DxJM36Ib.js",import.meta.url).toString(),di=new URL("/things-unimagined-preview/mote/assets/draco_decoder-fzg4nYZr.js",import.meta.url).toString();new URL("/things-unimagined-preview/mote/assets/draco_wasm_wrapper-fZCQGLGb.js",import.meta.url).toString(),new URL("/things-unimagined-preview/mote/assets/draco_decoder-Z1_iN-Ht.wasm",import.meta.url).toString();class ui extends Gt{constructor(e){super(e),this.decoderPaths={js:hi,wasm:ci,dep_js:di},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){const{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=ce.resolveURL("draco_wasm_wrapper.js",e),t.wasm=ce.resolveURL("draco_decoder.wasm",e),t.dep_js=ce.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,a,i){const s=new ze(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,o=>{this.parse(o,t,i)},a,i)}parse(e,t,a=()=>{}){this.decodeDracoFile(e,t,null,null,Y,a).catch(a)}decodeDracoFile(e,t,a,i,s=ee,o=()=>{}){const r={attributeIDs:a||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!a,vertexColorSpace:s};return this.decodeGeometry(e,r).then(t).catch(o)}decodeGeometry(e,t){const a=JSON.stringify(t);if(et.has(e)){const n=et.get(e);if(n.key===a)return n.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const s=this.workerNextTaskID++,o=e.byteLength,r=this._getWorker(s,o).then(n=>(i=n,new Promise((l,c)=>{i._callbacks[s]={resolve:l,reject:c},i.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(n=>this._createGeometry(n.geometry));return r.catch(()=>!0).then(()=>{i&&s&&this._releaseTask(i,s)}),et.set(e,{key:a,promise:r}),r}_createGeometry(e){const t=new ie;e.index&&t.setIndex(new ae(e.index.array,1));for(let a=0;a<e.attributes.length;a++){const{name:i,array:s,itemSize:o,stride:r,vertexColorSpace:n}=e.attributes[a];let l;if(o===r)l=new ae(s,o);else{const c=new Nt(s,r);l=new Bt(c,o,0)}i==="color"&&(this._assignVertexColorSpace(l,n),l.normalized=!(s instanceof Float32Array)),t.setAttribute(i,l)}return t}_assignVertexColorSpace(e,t){if(t!==Y)return;const a=new P;for(let i=0,s=e.count;i<s;i++)a.fromBufferAttribute(e,i),Be.colorSpaceToWorking(a,Y),e.setXYZ(i,a.r,a.g,a.b)}_loadLibrary(e,t){const a=new ze(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType(t),a.setWithCredentials(this.withCredentials),new Promise((i,s)=>{a.load(e,i,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:a}=this;if(e){if(a.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(a.dep_js,"text"))}else t.push(this._loadLibrary(a.js,"text")),t.push(this._loadLibrary(a.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{const s=i[0];e||(this.decoderConfig.wasmBinary=i[1]);const o=pi.toString(),r=["/* draco decoder */",s,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(s){const o=s.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,s){return i._taskLoad>s._taskLoad?-1:1});const a=this.workerPool[this.workerPool.length-1];return a._taskCosts[e]=t,a._taskLoad+=t,a})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function pi(){let h,e;onmessage=function(o){const r=o.data;switch(r.type){case"init":h=r.decoderConfig,e=new Promise(function(c){h.onModuleLoaded=function(d){c({draco:d})},DracoDecoderModule(h)});break;case"decode":const n=r.buffer,l=r.taskConfig;e.then(c=>{const d=c.draco,u=new d.Decoder;try{const p=t(d,u,new Int8Array(n),l),w=p.attributes.map(g=>g.array.buffer);p.index&&w.push(p.index.array.buffer),self.postMessage({type:"decode",id:r.id,geometry:p},w)}catch(p){console.error(p),self.postMessage({type:"error",id:r.id,error:p.message})}finally{d.destroy(u)}});break}};function t(o,r,n,l){const c=l.attributeIDs,d=l.attributeTypes;let u,p;const w=r.GetEncodedGeometryType(n);if(w===o.TRIANGULAR_MESH)u=new o.Mesh,p=r.DecodeArrayToMesh(n,n.byteLength,u);else if(w===o.POINT_CLOUD)u=new o.PointCloud,p=r.DecodeArrayToPointCloud(n,n.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!p.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+p.error_msg());const g={index:null,attributes:[]};for(const T in c){const x=self[d[T]];let f,b;if(l.useUniqueIDs)b=c[T],f=r.GetAttributeByUniqueId(u,b);else{if(b=r.GetAttributeId(u,o[c[T]]),b===-1)continue;f=r.GetAttribute(u,b)}const v=i(o,r,u,T,x,f);T==="color"&&(v.vertexColorSpace=l.vertexColorSpace),g.attributes.push(v)}return w===o.TRIANGULAR_MESH&&(g.index=a(o,r,u)),o.destroy(u),g}function a(o,r,n){const c=n.num_faces()*3,d=c*4,u=o._malloc(d);r.GetTrianglesUInt32Array(n,d,u);const p=new Uint32Array(o.HEAPF32.buffer,u,c).slice();return o._free(u),{array:p,itemSize:1}}function i(o,r,n,l,c,d){const u=n.num_points(),p=d.num_components(),w=s(o,c),g=p*c.BYTES_PER_ELEMENT,T=Math.ceil(g/4)*4,x=T/c.BYTES_PER_ELEMENT,f=u*g,b=u*T,v=o._malloc(f);r.GetAttributeDataArrayForAllPoints(n,d,w,f,v);const _=new c(o.HEAPF32.buffer,v,f/c.BYTES_PER_ELEMENT);let R;if(g===T)R=_.slice();else{R=new c(b/c.BYTES_PER_ELEMENT);let m=0;for(let y=0;y<u;y++){for(let M=0;M<p;M++)R[m+M]=_[y*p+M];m+=x}}return o._free(v),{name:l,count:u,itemSize:p,array:R,stride:x}}function s(o,r){switch(r){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var bi=(function(){var h="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?r(e):r(h),s,o=WebAssembly.instantiate(i,{}).then(function(x){s=x.instance,s.exports.__wasm_call_ctors()});function r(x){for(var f=new Uint8Array(x.length),b=0;b<x.length;++b){var v=x.charCodeAt(b);f[b]=v>96?v-97:v>64?v-39:v+4}for(var _=0,b=0;b<x.length;++b)f[_++]=f[b]<60?a[f[b]]:(f[b]-60)*64+f[++b];return f.buffer.slice(0,_)}function n(x,f,b,v,_,R,m){var y=x.exports.sbrk,M=v+3&-4,S=y(M*_),F=y(R.length),K=new Uint8Array(x.exports.memory.buffer);K.set(R,F);var X=f(S,v,_,F,R.length);if(X==0&&m&&m(S,M,_),b.set(K.subarray(S,S+v*_)),y(S-y(0)),X!=0)throw new Error("Malformed buffer data: "+X)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(x){var f={object:new Worker(x),pending:0,requests:{}};return f.object.onmessage=function(b){var v=b.data;f.pending-=v.count,f.requests[v.id][v.action](v.value),delete f.requests[v.id]},f}function w(x){for(var f="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+T.name+";"+n.toString()+T.toString(),b=new Blob([f],{type:"text/javascript"}),v=URL.createObjectURL(b),_=d.length;_<x;++_)d[_]=p(v);for(var _=x;_<d.length;++_)d[_].object.postMessage({});d.length=x,URL.revokeObjectURL(v)}function g(x,f,b,v,_){for(var R=d[0],m=1;m<d.length;++m)d[m].pending<R.pending&&(R=d[m]);return new Promise(function(y,M){var S=new Uint8Array(b),F=++u;R.pending+=x,R.requests[F]={resolve:y,reject:M},R.object.postMessage({id:F,count:x,size:f,source:S,mode:v,filter:_},[S.buffer])})}function T(x){var f=x.data;self.ready.then(function(b){if(!f.id)return self.close();try{var v=new Uint8Array(f.count*f.size);n(b,b.exports[f.mode],v,f.count,f.size,f.source,b.exports[f.filter]),self.postMessage({id:f.id,count:f.count,action:"resolve",value:v},[v.buffer])}catch(_){self.postMessage({id:f.id,count:f.count,action:"reject",value:_})}})}return{ready:o,supported:!0,useWorkers:function(x){w(x)},decodeVertexBuffer:function(x,f,b,v,_){n(s,s.exports.meshopt_decodeVertexBuffer,x,f,b,v,s.exports[l[_]])},decodeIndexBuffer:function(x,f,b,v){n(s,s.exports.meshopt_decodeIndexBuffer,x,f,b,v)},decodeIndexSequence:function(x,f,b,v){n(s,s.exports.meshopt_decodeIndexSequence,x,f,b,v)},decodeGltfBuffer:function(x,f,b,v,_,R){n(s,s.exports[c[_]],x,f,b,v,s.exports[l[R]])},decodeGltfBufferAsync:function(x,f,b,v,_){return d.length>0?g(x,f,b,c[v],l[_]):o.then(function(){var R=new Uint8Array(x*f);return n(s,s.exports[c[v]],R,x,f,b,s.exports[l[_]]),R})}}})();function fi(){return{uVisorTime:{value:0},uVisorLook:{value:new L(0,0)},uVisorArch:{value:new L(1,1)},uVisorBlink:{value:new L(0,0)},uVisorEyeScaleL:{value:new L(1,1)},uVisorEyeScaleR:{value:new L(1,1)},uVisorTopLid:{value:new L(0,0)},uVisorMouthSmile:{value:1},uVisorMouthWidth:{value:1},uVisorMouthO:{value:0},uVisorMouthPensive:{value:0},uVisorBlush:{value:.82},uVisorEnergy:{value:.35},uVisorFxEnabled:{value:1}}}function mi(h,e){h.onBeforeCompile=t=>{for(const[a,i]of Object.entries(e))t.uniforms[a]=i;t.vertexShader=t.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec2 vVisorUv;
        `).replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vVisorUv = uv;
        `),t.fragmentShader=t.fragmentShader.replace("#include <common>",`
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
        `).replace("#include <emissivemap_fragment>",`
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
        `)},h.customProgramCacheKey=()=>"mote-m2-cosmic-visor-face-v2",h.needsUpdate=!0}class gi{constructor(){this.loader=new Ea,this.loader.setMeshoptDecoder(bi);const e=new ui;e.setDecoderPath("./draco/"),this.loader.setDRACOLoader(e),this.liveUniforms={uM2Time:{value:0},uM2Energy:{value:.35},uM2Blush:{value:.82},uM2FxEnabled:{value:1}},this.visorUniforms=fi()}async tryLoadFromUrl(e){try{const t=await fetch(e,{method:"HEAD"});if(!t.ok||(t.headers.get("content-type")||"").toLowerCase().includes("text/html"))return null;const i=await this.loader.loadAsync(e);return this._prepareLoadedAsset(i,e)}catch{return null}}async loadFromFile(e){const t=URL.createObjectURL(e);try{const a=await this.loader.loadAsync(t);return this._prepareLoadedAsset(a,e.name)}finally{URL.revokeObjectURL(t)}}_prepareLoadedAsset(e,t){const a=e.scene||e.scenes[0];if(!a)throw new Error("GLB file contained no scene.");a.updateMatrixWorld(!0);const i=new qt().setFromObject(a),s=new k,o=new k;i.getSize(s),i.getCenter(o);const r=1.72,n=Math.max(s.y,.001),l=r/n,c=new G;c.name="M2GlbNormalizedRoot",a.scale.setScalar(l),a.position.set(-o.x*l,-i.min.y*l,-o.z*l),c.add(a);const d=[],u=[],p={},w={},g={cheek:[],amber:[],lantern:[]},T=new Map;let x=0,f=0,b=!1,v=!1;a.traverse(y=>{if(y.isMesh){const M=Array.isArray(y.material)?y.material:[y.material];for(const S of M)S?.name&&S.name.startsWith("M2_")&&(b=!0),S?.name==="M2_Visor_Screen"&&(v=!0)}}),a.traverse(y=>{if(y.isBone){const F=y.name.toLowerCase();p[F]=y,w[F]={position:y.position.clone(),quaternion:y.quaternion.clone(),rotation:y.rotation.clone()}}if(!y.isMesh)return;x++,y.geometry?.index?f+=Math.round(y.geometry.index.count/3):y.geometry?.attributes?.position&&(f+=Math.round(y.geometry.attributes.position.count/3));const M=(Array.isArray(y.material)?y.material[0]?.name:y.material?.name)||"",S=M==="M2_Eye_Cornea"||M==="M2_Visor_Glass"||M==="M2_Torso_Membrane"||M==="M2_Galaxy_Veil";y.castShadow=!S&&M!=="M2_Cosmic_Appendage",y.receiveShadow=!S,S||d.push(y),M==="M2_Eye_Cornea"||M==="M2_Visor_Glass"||M==="M2_Torso_Membrane"?y.renderOrder=6:M==="M2_Galaxy_Veil"?y.renderOrder=4:M==="M2_Cosmic_Appendage"&&(y.renderOrder=5),y.morphTargetDictionary&&y.morphTargetInfluences&&u.push(y),Array.isArray(y.material)?y.material=y.material.map(F=>this._processMaterial(F,b,T,g)):y.material&&(y.material=this._processMaterial(y.material,b,T,g))});let _=null;const R={},m=[];if(e.animations&&e.animations.length>0){_=new Gs(a);for(const M of e.animations){const S=_.clipAction(M);R[M.name]=S,m.push(M.name)}const y=R.Idle_Explorer||R[m[0]];y&&y.reset().play()}return{sourceLabel:t,isAuthoredM2:b,hasVisor:v,container:c,model:a,hitTargets:d,morphMeshes:u,bones:p,boneRest:w,ledMaterials:g,mixer:_,actions:R,clipNames:m,activeClipName:R.Idle_Explorer?"Idle_Explorer":m[0]||null,meshCount:x,triangleCount:f,boneCount:Object.keys(p).length,morphTargetNames:u[0]?Object.keys(u[0].morphTargetDictionary):[],animationCount:m.length}}_processMaterial(e,t,a,i){if(!e)return e;if(a.has(e.uuid))return a.get(e.uuid);if(e.map&&(e.map.colorSpace=Y,e.map.anisotropy=8),e.emissiveMap&&(e.emissiveMap.colorSpace=Y,e.emissiveMap.anisotropy=8),!t)return this._enhanceGenericMaterial(e),a.set(e.uuid,e),e;const s=e.name||"";let o=e;return s==="M2_Visor_Screen"?(o=new $({name:s,color:new P("#060410"),emissive:new P("#ffffff"),emissiveIntensity:1,roughness:.92,metalness:0,envMapIntensity:.04}),mi(o,this.visorUniforms)):s==="M2_Visor_Glass"?o=new B({name:s,color:new P("#000000"),roughness:.1,metalness:0,clearcoat:.62,clearcoatRoughness:.11,ior:1.38,reflectivity:.52,transparent:!0,opacity:.22,blending:J,depthWrite:!1,envMapIntensity:.34}):s==="M2_Visor_InnerRim"?(o.color?.set("#12101a"),o.roughness=.26,o.metalness=.72,o.envMapIntensity=.85):s==="M2_Robot_Ceramic_Face"||s==="M2_Robot_Ceramic_Body"?(o=this._toPhysical(e,{roughness:s==="M2_Robot_Ceramic_Face"?.28:.3,metalness:.02,clearcoat:.34,clearcoatRoughness:.14,envMapIntensity:.72}),o.normalScale&&o.normalScale.set(.12,.12)):s==="M2_Hood_Velvet"||s==="M2_Cloak_Velvet"?(o=this._toPhysical(e,{color:new P("#cfc2ff"),sheen:.58,sheenColor:new P("#7040f5"),sheenRoughness:.58,emissiveIntensity:.36,envMapIntensity:.72}),o.normalScale&&o.normalScale.set(.28,.28)):s==="M2_Scarf_Rust"||s.startsWith("M2_Leather_")?(o.envMapIntensity=.62,o.normalScale&&o.normalScale.set(.18,.18)):s==="M2_Eye_Cornea"?o=new B({name:s,color:new P("#000000"),roughness:.085,metalness:0,clearcoat:1,clearcoatRoughness:.085,ior:1.46,reflectivity:.98,transparent:!0,opacity:.92,blending:J,depthWrite:!1,envMapIntensity:1.85}):s==="M2_Eye_Iris"?(o.roughness=.32,o.emissiveIntensity=.16,o.envMapIntensity=.28):s==="M2_Eye_Sclera"?(o.roughness=.22,o.envMapIntensity=.45):s==="M2_Cosmic_Appendage"?(o=new $({name:s,color:new P("#5a24c8"),emissive:new P("#5a24c8"),emissiveIntensity:.85,roughness:.24,metalness:0,transparent:!0,opacity:.82,depthWrite:!1,side:he}),this._injectCosmicAppendageShader(o)):s==="M2_Robot_Galaxy_Core"||s==="M2_Galaxy_Core"?(o.roughness=.42,o.emissiveIntensity=1.05,o.envMapIntensity=.25,this._injectRotatingGalaxyShader(o,.22,1.48)):s==="M2_Galaxy_Veil"?(o.transparent=!0,o.opacity=.32,o.depthWrite=!1,o.blending=J,o.emissiveIntensity=.62,this._injectRotatingGalaxyShader(o,-.34,1.35)):s==="M2_Torso_Membrane"?o=new B({name:s,color:new P("#d8b4ff"),roughness:.09,metalness:0,clearcoat:.85,clearcoatRoughness:.09,transparent:!0,opacity:.06,depthWrite:!1,envMapIntensity:1.15}):s==="M2_Robot_LED_Cheek"?(o.color.set("#ffa660"),o.emissive.set("#ff7e2c"),o.emissiveIntensity=1.85,o.roughness=.14,i.cheek.push(o)):s==="M2_Robot_LED_Amber"?(o.color.set("#ffc050"),o.emissive.set("#ff921c"),o.emissiveIntensity=2.15,o.roughness=.14,i.amber.push(o)):s==="M2_Lantern_Star"||s==="M2_Lantern_Glass"?(s==="M2_Lantern_Star"?(o.emissive.set("#ffd268"),o.emissiveIntensity=2.6):(o.transparent=!0,o.opacity=.72,o.emissive.set("#ff8e1e"),o.emissiveIntensity=1.25),i.lantern.push(o)):s==="M2_Robot_Gold_Trim"||s==="M2_Gold_Brass"||s==="M2_Gold_Piping"?(o.envMapIntensity=1.25,o.normalScale&&o.normalScale.set(.14,.14)):s==="M2_Goggle_Lens"?o=this._toPhysical(e,{roughness:.09,clearcoat:1,clearcoatRoughness:.09,emissiveIntensity:.55,envMapIntensity:1.35}):s==="M2_Cloak_Lining"?(o.emissiveIntensity=.78,o.envMapIntensity=.45):s==="M2_Lilac_Hair"?o=this._toPhysical(e,{roughness:.32,clearcoat:.35,sheen:.55,sheenColor:new P("#e898ff"),emissive:new P("#5a2298"),emissiveIntensity:.18,envMapIntensity:.85}):"envMapIntensity"in o&&(o.envMapIntensity=.78,o.normalScale&&o.normalScale.set(.2,.2)),a.set(e.uuid,o),o}_toPhysical(e,t){return new B({name:e.name,color:e.color?.clone()||new P("#ffffff"),map:e.map||null,normalMap:e.normalMap||null,normalScale:e.normalScale?.clone()||new L(1,1),roughnessMap:e.roughnessMap||null,metalnessMap:e.metalnessMap||null,aoMap:e.aoMap||null,emissive:e.emissive?.clone()||new P("#000000"),emissiveMap:e.emissiveMap||null,emissiveIntensity:e.emissiveIntensity??1,roughness:e.roughness??.5,metalness:e.metalness??0,vertexColors:e.vertexColors??!1,side:e.side??he,...t})}_injectCosmicAppendageShader(e){const t=this.liveUniforms;e.onBeforeCompile=a=>{a.uniforms.uM2Time=t.uM2Time,a.uniforms.uM2Energy=t.uM2Energy,a.uniforms.uM2FxEnabled=t.uM2FxEnabled,a.vertexShader=a.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCosWorldPos;
          varying vec3 vCosLocalPos;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCosLocalPos = transformed;
          vCosWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          `),a.fragmentShader=a.fragmentShader.replace("#include <common>",`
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
          `)},e.customProgramCacheKey=()=>"mote-m2-cosmic-appendage-v3",e.needsUpdate=!0}_injectRotatingGalaxyShader(e,t,a){const i=this.liveUniforms;e.onBeforeCompile=s=>{s.uniforms.uM2Time=i.uM2Time,s.uniforms.uM2Energy=i.uM2Energy,s.uniforms.uM2FxEnabled=i.uM2FxEnabled,s.uniforms.uSpinSpeed={value:t},s.uniforms.uContrastGamma={value:a},s.fragmentShader=s.fragmentShader.replace("#include <common>",`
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
          `)},e.customProgramCacheKey=()=>`mote-m2-rotating-galaxy-${t.toFixed(2)}`,e.needsUpdate=!0}_enhanceGenericMaterial(e){e.userData?.__m2Enhanced||(e.userData=e.userData||{},e.userData.__m2Enhanced=!0,"envMapIntensity"in e&&(e.envMapIntensity=Math.max(e.envMapIntensity??1,1.15)))}update(e,t=.35,a=.82){this.liveUniforms.uM2Time.value=e,this.liveUniforms.uM2Energy.value=t,this.liveUniforms.uM2Blush.value=a}setFxEnabled(e){this.liveUniforms.uM2FxEnabled.value=e?1:0,this.visorUniforms.uVisorFxEnabled.value=e?1:0}}const vi=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,xi=`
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
`;function Yt({additive:h=!1,intensity:e=.88}={}){return new N({uniforms:{uTime:{value:0},uSpinSpeed:{value:.34},uIntensity:{value:e},uCoreBacking:{value:h?0:1}},vertexShader:vi,fragmentShader:xi,transparent:!0,depthWrite:!1,depthTest:!0,blending:h?J:Is,side:le})}const wi=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,yi=`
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
`;function Ti(){return new N({uniforms:{uTime:{value:0},uPulse:{value:1},uFlare:{value:.85}},vertexShader:wi,fragmentShader:yi,transparent:!0,depthWrite:!1,depthTest:!0,blending:J,side:le})}function Mi(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),a=64/2,i=t.createRadialGradient(a,a,0,a,a,a*.9);i.addColorStop(0,"rgba(255,250,238,1)"),i.addColorStop(.24,"rgba(255,212,155,0.78)"),i.addColorStop(.58,"rgba(206,152,255,0.22)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),t.fillStyle="rgba(255,250,240,0.96)",t.beginPath(),t.moveTo(a,5),t.quadraticCurveTo(a+2.2,a-2.2,59,a),t.quadraticCurveTo(a+2.2,a+2.2,a,59),t.quadraticCurveTo(a-2.2,a+2.2,5,a),t.quadraticCurveTo(a-2.2,a-2.2,a,5),t.fill();const s=new zs(e);return s.colorSpace=Y,s}class _i{constructor(){this.root=new G,this.root.name="M2CosmicEffects",this.sparkleTex=Mi(),this._buildFloatingMagicOrb(),this._buildLanternAura(),this._buildStardustAndBursts()}_buildFloatingMagicOrb(){this.orbGroup=new G,this.orbGroup.name="FloatingOrbitalStarSphere",this.orbBasePos=new k(.68,1.48,.34),this.orbGroup.position.copy(this.orbBasePos),this.orbCoreMat=new N({uniforms:{uTime:{value:0}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:J,side:he});const e=new E(new Z(.155,32,24),this.orbCoreMat);e.renderOrder=10,this.orbGroup.add(e),this.orbGalaxyMat=Yt({additive:!0,intensity:1.25}),this.orbGalaxyMat.uniforms.uSpinSpeed.value=.58,this.orbGalaxyMesh=new E(new fe(.31,.31),this.orbGalaxyMat),this.orbGalaxyMesh.renderOrder=11,this.orbGroup.add(this.orbGalaxyMesh),this.orbFlareMat=Ti(),this.orbFlareMesh=new E(new fe(.46,.46),this.orbFlareMat),this.orbFlareMesh.renderOrder=12,this.orbGroup.add(this.orbFlareMesh);const t=new H({color:new P(1.95,1.25,.58),transparent:!0,opacity:.9,blending:J,depthWrite:!1});this.orbRing1=new E(new se(.245,.0052,10,72),t),this.orbRing1.scale.set(1.24,.52,1),this.orbRing1.rotation.set(.34,.25,.42),this.orbRing1.renderOrder=12,this.orbGroup.add(this.orbRing1),this.orbRing2=new E(new se(.2,.0038,10,64),t),this.orbRing2.scale.set(1.18,.62,1),this.orbRing2.rotation.set(-.48,-.35,-.38),this.orbRing2.renderOrder=12,this.orbGroup.add(this.orbRing2);const a=new Z(.014,12,10),i=new H({color:new P(2.4,1.75,.95)});this.orbSat1=new E(a,i),this.orbSat2=new E(a,i),this.orbRing1.add(this.orbSat1),this.orbRing2.add(this.orbSat2),this.orbLight=new st("#ffaa58",1.65,3.2,1.8),this.orbGroup.add(this.orbLight);const s=26,o=new Float32Array(s*3);this.orbSparksPhase=new Float32Array(s);for(let n=0;n<s;n++){const l=Math.random()*Math.PI*2,c=.14+Math.random()*.24;o[n*3]=Math.cos(l)*c,o[n*3+1]=(Math.random()-.3)*.42,o[n*3+2]=Math.sin(l)*c,this.orbSparksPhase[n]=Math.random()*Math.PI*2}const r=new ie;r.setAttribute("position",new ae(o,3)),this.orbSparks=new Oe(r,new je({size:.044,map:this.sparkleTex,color:new P("#ffdca0"),transparent:!0,opacity:.88,blending:J,depthWrite:!1})),this.orbSparks.renderOrder=13,this.orbGroup.add(this.orbSparks),this.root.add(this.orbGroup)}_buildLanternAura(){this.lanternGroup=new G,this.lanternGroup.name="StarLanternAura",this.lanternGroup.position.set(-.46,.44,-.06),this.lanternLight=new st("#ffb14c",1.85,2.8,1.8),this.lanternGroup.add(this.lanternLight);const e=new Ns({map:this.sparkleTex,color:new P("#ffcb74"),transparent:!0,opacity:.72,blending:J,depthWrite:!1});this.lanternHalo=new Bs(e),this.lanternHalo.scale.set(.32,.32,1),this.lanternHalo.renderOrder=14,this.lanternGroup.add(this.lanternHalo),this.root.add(this.lanternGroup)}_buildStardustAndBursts(){const t=new Float32Array(204),a=new Float32Array(204);this.motePhases=new Float32Array(68),this.moteRadii=new Float32Array(68),this.moteBaseY=new Float32Array(68);const i=new P("#ffda96"),s=new P("#f49ce0"),o=new P("#86d8ff"),r=new P;for(let d=0;d<68;d++){const u=Math.random()*Math.PI*2,p=.72+Math.random()*1.45,w=.14+Math.random()*2.05;t[d*3]=Math.cos(u)*p,t[d*3+1]=w,t[d*3+2]=Math.sin(u)*p,this.motePhases[d]=u,this.moteRadii[d]=p,this.moteBaseY[d]=w;const g=Math.random();g<.55?r.copy(i):g<.82?r.copy(s):r.copy(o),a[d*3]=r.r,a[d*3+1]=r.g,a[d*3+2]=r.b}const n=new ie;n.setAttribute("position",new ae(t,3)),n.setAttribute("color",new ae(a,3)),this.ambientPoints=new Oe(n,new je({size:.048,map:this.sparkleTex,vertexColors:!0,transparent:!0,opacity:.78,blending:J,depthWrite:!1})),this.ambientPoints.renderOrder=19,this.root.add(this.ambientPoints);const l=96;this.burstMax=l,this.burstPos=new Float32Array(l*3),this.burstVel=new Float32Array(l*3),this.burstLife=new Float32Array(l);for(let d=0;d<l;d++)this.burstPos[d*3+1]=-999,this.burstLife[d]=0;const c=new ie;c.setAttribute("position",new ae(this.burstPos,3)),this.burstPoints=new Oe(c,new je({size:.066,map:this.sparkleTex,color:new P("#ffdca4"),transparent:!0,opacity:.96,blending:J,depthWrite:!1})),this.burstPoints.renderOrder=20,this.root.add(this.burstPoints),this.burstCursor=0}setVisible(e){this.orbGroup.visible=e,this.lanternHalo.visible=e,this.ambientPoints.visible=e}emitBurst(e,t=20,a=1){const i=e||this.orbGroup.position;for(let s=0;s<t;s++){const o=this.burstCursor%this.burstMax;this.burstCursor++;const r=Math.random()*Math.PI*2,n=Math.acos(2*Math.random()-1),l=a*(.42+Math.random()*.85);this.burstPos[o*3]=i.x+(Math.random()-.5)*.12,this.burstPos[o*3+1]=i.y+(Math.random()-.5)*.12,this.burstPos[o*3+2]=i.z+(Math.random()-.5)*.12,this.burstVel[o*3]=Math.sin(n)*Math.cos(r)*l,this.burstVel[o*3+1]=Math.abs(Math.cos(n))*l*.9+.25,this.burstVel[o*3+2]=Math.sin(n)*Math.sin(r)*l,this.burstLife[o]=.75+Math.random()*.7}this.burstPoints.geometry.attributes.position.needsUpdate=!0}update(e,t,a,{floatY:i=0,energy:s=.25,calm:o=!1}={}){const r=o?.22:1;this.orbGroup.position.set(this.orbBasePos.x+Math.sin(t*.95)*.025*r,this.orbBasePos.y+i*.65+Math.sin(t*1.65)*.048*r,this.orbBasePos.z+Math.cos(t*.82)*.022*r);const n=1+s*.16+Math.sin(t*2.2)*.03*r;this.orbGroup.scale.setScalar(n),this.orbGalaxyMesh.quaternion.copy(a.quaternion),this.orbFlareMesh.quaternion.copy(a.quaternion),this.orbCoreMat.uniforms.uTime.value=t,this.orbGalaxyMat.uniforms.uTime.value=t,this.orbFlareMat.uniforms.uTime.value=t,this.orbFlareMat.uniforms.uPulse.value=.95+s*.45,this.orbLight.intensity=1.5+s*.75;const l=t*(.85+s*.85)*r;this.orbRing1.rotation.y=.25+l*.65,this.orbRing2.rotation.y=-.35-l*.82,this.orbSat1.position.set(Math.cos(l*1.9)*.245,Math.sin(l*1.9)*.245,0),this.orbSat2.position.set(Math.cos(-l*2.3+1.2)*.2,Math.sin(-l*2.3+1.2)*.2,0),this.orbSparks.rotation.y=t*.35*r;const c=.9+.1*Math.sin(t*5.8)*Math.cos(t*3.4);this.lanternGroup.position.y=.44+i,this.lanternLight.intensity=1.8*c;const d=.3+.05*c;this.lanternHalo.scale.set(d,d,1);const u=this.ambientPoints.geometry.attributes.position.array,p=this.motePhases.length;for(let g=0;g<p;g++){const T=this.motePhases[g]+t*.075*r;u[g*3]=Math.cos(T)*this.moteRadii[g],u[g*3+1]=this.moteBaseY[g]+Math.sin(t*.75+this.motePhases[g]*3)*.075*r,u[g*3+2]=Math.sin(T)*this.moteRadii[g]}this.ambientPoints.geometry.attributes.position.needsUpdate=!0;let w=!1;for(let g=0;g<this.burstMax;g++)this.burstLife[g]>0&&(w=!0,this.burstLife[g]-=e,this.burstLife[g]<=0?this.burstPos[g*3+1]=-999:(this.burstPos[g*3]+=this.burstVel[g*3]*e,this.burstPos[g*3+1]+=this.burstVel[g*3+1]*e,this.burstPos[g*3+2]+=this.burstVel[g*3+2]*e,this.burstVel[g*3]*=.96,this.burstVel[g*3+1]=this.burstVel[g*3+1]*.96+.06*e,this.burstVel[g*3+2]*=.96));w&&(this.burstPoints.geometry.attributes.position.needsUpdate=!0)}}const ki=`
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
`,Ri=`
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
`;function Si(){return new N({uniforms:{uTime:{value:0},uSway:{value:1},uEnergy:{value:.2}},vertexShader:ki,fragmentShader:Ri,transparent:!0,depthWrite:!0,side:he})}const Ei=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Pi=`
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
`;function Ai(){return new N({uniforms:{uTime:{value:0},uBlinkL:{value:0},uBlinkR:{value:0},uMouthOpen:{value:.82},uMouthRound:{value:0},uBrowRaise:{value:.2},uBrowTilt:{value:0},uBlush:{value:.78},uLook:{value:new L(0,0)}},vertexShader:Ei,fragmentShader:Pi,transparent:!0,depthWrite:!1,depthTest:!0,side:he})}const Li=`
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
`,Ci=`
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
`;function Fi({isHead:h=!1,starDensity:e=1}={}){return new N({uniforms:{uTime:{value:0},uCoreWorldPos:{value:new k(.04,.82,.24)},uCorePulse:{value:1},uBrightness:{value:1},uIsHead:{value:h?1:0},uStarDensity:{value:e}},vertexShader:Li,fragmentShader:Ci,side:he,depthWrite:!0,depthTest:!0})}function Di(){return new N({uniforms:{uDarkMode:{value:1}},vertexShader:`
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
    `,side:he})}function ji(){const h=new Z(.42,56,42),e=h.attributes.position,t=new k;for(let a=0;a<e.count;a++){t.fromBufferAttribute(e,a);const i=t.y/.42,s=1+.11*Math.exp(-Math.pow((i+.22)*2.3,2));t.x*=1.09*s,t.y*=.9,t.z*=.96*s,t.z>0&&(t.z+=.032*Math.exp(-Math.pow((i+.12)*2.4,2))),e.setXYZ(a,t.x,t.y,t.z)}return h.computeVertexNormals(),h}function Oi(){const t=[],a=[],i=[],s=new k;for(let r=0;r<=28;r++){const n=r/28,l=-.66+n*1.24;for(let c=0;c<=36;c++){const d=c/36,u=-.92+d*1.84,p=.42;s.set(p*Math.cos(l)*Math.sin(u),p*Math.sin(l),p*Math.cos(l)*Math.cos(u));const w=s.y/.42,g=1+.11*Math.exp(-Math.pow((w+.22)*2.3,2));s.x*=1.09*g,s.y*=.9,s.z*=.96*g,s.z>0&&(s.z+=.032*Math.exp(-Math.pow((w+.12)*2.4,2)));const T=s.length()||1;s.addScaledVector(s,.011/T),t.push(s.x,s.y,s.z),a.push(d,n)}}for(let r=0;r<28;r++)for(let n=0;n<36;n++){const l=r*37+n,c=(r+1)*37+n,d=(r+1)*37+(n+1),u=r*37+(n+1);i.push(l,u,c,c,u,d)}const o=new ie;return o.setAttribute("position",new we(t,3)),o.setAttribute("uv",new we(a,2)),o.setIndex(i),o.computeVertexNormals(),o}function Gi(h,e=.13){const t=new Vs(h),a=26,i=16,s=t.computeFrenetFrames(a,!1),o=[],r=[],n=[];for(let c=0;c<=a;c++){const d=c/a,u=t.getPointAt(d),p=s.normals[c],w=s.binormals[c],g=e*Math.sin(Math.pow(d,.62)*Math.PI*.96)*(1-d*.25)+.004*(1-d);for(let T=0;T<=i;T++){const x=T/i*Math.PI*2,f=Math.cos(x),b=Math.sin(x);o.push(u.x+(p.x*f*1.15+w.x*b*.85)*g,u.y+(p.y*f*1.15+w.y*b*.85)*g,u.z+(p.z*f*1.15+w.z*b*.85)*g),r.push(d)}}for(let c=0;c<a;c++)for(let d=0;d<i;d++){const u=c*(i+1)+d,p=(c+1)*(i+1)+d,w=(c+1)*(i+1)+(d+1),g=c*(i+1)+(d+1);n.push(u,p,g,p,w,g)}const l=new ie;return l.setAttribute("position",new we(o,3)),l.setAttribute("aTipFactor",new we(r,1)),l.setIndex(n),l.computeVertexNormals(),l}function Ii(){const h=new G;h.name="M2ExplorerStandIn";const e=[],t=Di(),a=Si(),i=Ai(),s=Yt({additive:!1,intensity:.9}),o=Fi({isHead:!1,starDensity:1.4}),r=new $({color:"#d99a44",roughness:.28,metalness:.82}),n=new $({color:"#5a3826",roughness:.68,metalness:.06}),l=new $({color:"#3a2218",roughness:.76,metalness:.05}),c=new $({color:"#cf7432",roughness:.86,metalness:0}),d=new $({color:"#d89b60",roughness:.86,metalness:0,side:le}),u=new $({color:"#e6cfa8",roughness:.78,metalness:0}),p=new Z(.35,42,32);p.scale(.96,1.15,.9);const w=new E(p,t);w.position.set(0,.62,0),h.add(w),e.push(w);const g=new Z(.332,32,24,-Math.PI*.27,Math.PI*.54,Math.PI*.27,Math.PI*.48);g.scale(.98,1.14,.92);const T=new E(g,s);T.position.set(0,.59,.028),T.rotation.y=Math.PI*.5,T.renderOrder=6,h.add(T);for(const I of[-1,1]){const q=new E(new oe(.118,.105,.3,22),t);q.position.set(I*.155,.28,.01),h.add(q);const te=new G;te.position.set(I*.16,0,.02),te.rotation.y=I*-.14;const ue=new E(new oe(.132,.128,.14,24),n);ue.position.y=.14;const Ke=new E(new Z(.135,24,18),n);Ke.scale.set(.98,.72,1.24),Ke.position.set(0,.085,.045);const We=new E(new oe(.142,.148,.048,24),l);We.scale.set(1,1,1.22),We.position.set(0,.024,.032);const Je=new E(new se(.132,.014,8,24),l);Je.rotation.x=Math.PI*.5,Je.position.y=.155;const pt=new E(new Me(.082,.064,.028),r);pt.position.set(0,.155,.134),te.add(ue,Ke,We,Je,pt),h.add(te)}const x=new E(new se(.28,.072,16,40),c);x.rotation.x=Math.PI*.5,x.position.set(0,.94,.02);const f=new E(new se(.24,.058,14,36),c);f.rotation.set(Math.PI*.46,.1,.08),f.position.set(.01,1.01,.03);const b=new Z(.365,28,16,Math.PI*.72,Math.PI*1.56,Math.PI*.16,Math.PI*.34);b.scale(1.04,1.08,.98);const v=new E(b,d);v.position.set(0,.69,0);const _=new E(new se(.036,.01,8,16),r);_.position.set(.08,.89,.29),h.add(x,f,v,_);const R=new G;R.position.set(-.31,.82,.05);const m=new E(new wt(.084,.22,12,18),t);m.position.set(-.06,-.14,.02),m.rotation.z=-.3,R.add(m),h.add(R);const y=new G;y.position.set(.28,.84,.08);const M=new E(new wt(.082,.28,12,18),t);M.position.set(.14,.14,.1),M.rotation.set(.32,0,-.78);const S=new E(new Z(.088,18,14),t);S.scale.set(1.15,.65,1),S.position.set(.28,.26,.19),y.add(M,S),h.add(y);const F=new G;F.position.set(-.06,.64,-.32);const K=new E(new Me(.42,.36,.24),n);K.position.y=0;const X=new E(new Me(.44,.1,.26),l);X.position.set(0,.15,.01);const Ve=new E(new oe(.062,.062,.34,20),u);Ve.rotation.z=Math.PI*.5,Ve.position.set(0,.24,.02);const qe=new E(new oe(.048,.048,.26,18),u);qe.rotation.set(.3,.2,.5),qe.position.set(-.14,.26,-.02);for(const I of[-.11,.11]){const q=new E(new Me(.042,.055,.03),r);q.position.set(I,.08,-.13),F.add(q)}const Se=new G;Se.position.set(-.34,-.16,.18);const ct=new E(new Us(.085,.07,16),r);ct.position.y=.085;const ht=new E(new oe(.076,.082,.04,16),r);ht.position.y=-.075;const Xt=new E(new oe(.066,.058,.13,16),new H({color:new P(2.4,1.55,.52)})),dt=new E(new se(.036,.008,8,16),r);dt.position.y=.14,Se.add(ct,ht,Xt,dt),F.add(K,X,Ve,qe,Se),h.add(F);const de=new G;de.position.set(0,1.05,.02),h.add(de);const Ee=new E(ji(),t);Ee.position.set(0,.24,.02),de.add(Ee),e.push(Ee);const He=new E(Oi(),i);He.position.copy(Ee.position),He.renderOrder=8,de.add(He);const me=new G;me.position.set(0,.5,.16),me.rotation.x=-.44;const Pe=new E(new se(.425,.03,12,42,Math.PI*1.46),l);Pe.rotation.x=Math.PI*.5,Pe.rotation.z=-Math.PI*1.23,Pe.position.set(0,-.06,-.17),me.add(Pe);for(const I of[-1,1]){const q=new E(new se(.142,.028,14,32),r);q.position.set(I*.165,.02,.155),q.rotation.y=I*.28;const te=new E(new oe(.145,.152,.085,28),n);te.rotation.x=Math.PI*.5,te.rotation.z=I*-.28,te.position.set(I*.165,.02,.122);const ue=new E(new Z(.125,24,18),o);ue.scale.set(1,1,.35),ue.position.set(I*.165,.02,.164),ue.rotation.y=I*.28,me.add(q,te,ue)}const ut=new E(new Me(.09,.038,.038),r);ut.position.set(0,.02,.17),me.add(ut),de.add(me);const Qt=[{r:.145,pts:[new k(0,.54,-.08),new k(-.08,.72,-.22),new k(-.18,.8,-.44),new k(-.24,.72,-.58)]},{r:.165,pts:[new k(-.22,.44,-.1),new k(-.46,.56,-.26),new k(-.7,.58,-.42),new k(-.84,.46,-.48)]},{r:.175,pts:[new k(-.3,.28,-.08),new k(-.58,.26,-.24),new k(-.84,.16,-.36),new k(-.96,.02,-.4)]},{r:.135,pts:[new k(-.28,.12,-.12),new k(-.52,.02,-.26),new k(-.72,-.14,-.34),new k(-.76,-.28,-.32)]},{r:.155,pts:[new k(.04,.34,-.26),new k(-.08,.38,-.54),new k(-.24,.3,-.78),new k(-.32,.16,-.88)]},{r:.135,pts:[new k(.26,.42,-.12),new k(.46,.48,-.3),new k(.56,.38,-.48),new k(.54,.22,-.56)]},{r:.12,pts:[new k(.32,.22,-.1),new k(.5,.16,-.26),new k(.56,.02,-.38),new k(.5,-.12,-.4)]}];for(const I of Qt){const q=new E(Gi(I.pts,I.r),a);q.renderOrder=7,de.add(q),e.push(q)}return{root:h,headPivot:de,leftArm:y,rightArm:R,lantern:Se,hitTargets:e,materials:{plushMat:t,tendrilMat:a,faceMat:i,bellyGalaxyMat:s,goggleLensMat:o}}}const U=new qs(0,0,0,"XYZ"),V=new Re;class re{constructor(e=28,t=6.5){this.value=0,this.velocity=0,this.stiffness=e,this.damping=t}impulse(e){this.velocity+=e}step(e,t){const a=Math.min(Math.max(t,.001),.05),i=(e-this.value)*this.stiffness-this.velocity*this.damping;return this.velocity+=i*a,this.value+=this.velocity*a,this.value}}const Ni=["Idle_Explorer","Discovery_Wonder","Greeting_Wave","Inspect_Scan","Spin_Twirl","Joy_Celebrate"],Lt={joy:{archL:1,archR:1,scaleL:[1,1],scaleR:[1,1],lidL:0,lidR:0,smile:1,width:1,o:0,pens:0},delight:{archL:1,archR:1,scaleL:[1.08,1.08],scaleR:[1.08,1.08],lidL:0,lidR:0,smile:1,width:1.32,o:0,pens:0},wonder:{archL:0,archR:0,scaleL:[1.04,1.08],scaleR:[1.04,1.08],lidL:0,lidR:0,smile:0,width:1,o:1,pens:0},surprise:{archL:0,archR:0,scaleL:[.98,1.18],scaleR:[.98,1.18],lidL:0,lidR:0,smile:0,width:1,o:1,pens:0},curiosity:{archL:0,archR:0,scaleL:[1.1,1.06],scaleR:[.84,.84],lidL:0,lidR:0,smile:1,width:.86,o:0,pens:0},thinking:{archL:0,archR:0,scaleL:[1.02,.82],scaleR:[1.02,.82],lidL:.42,lidR:.24,smile:0,width:1,o:0,pens:1},wink:{archL:0,archR:1,scaleL:[1.02,1.04],scaleR:[1.04,1.02],lidL:0,lidR:0,smile:1,width:1.12,o:0,pens:0}};class Bi{constructor(){this.root=new G,this.root.name="MoteM2Organism",this.rig=new G,this.root.add(this.rig),this.behavior=new Ra,this.glbLoader=new gi,this.effects=new _i,this.root.add(this.effects.root),this.standIn=Ii(),this.standIn.root.visible=!1,this.rig.add(this.standIn.root),this.glbAsset=null,this.glbRotY=0,this.glbReveal=1,this.isLoadingBundled=!0,this.showGlb=!1,this.turntable=!1,this.turntableAngle=0,this.manualPoseClip=null,this.hitTargets=[],this.prevFloatY=0,this.prevYaw=0,this.springs={cloakPitch:new re(26,5.2),cloakRoll:new re(22,4.8),lanternPitch:new re(18,3.4),lanternRoll:new re(16,3.1),appendages:[new re(24,4.4),new re(20,4),new re(17,3.7),new re(15,3.5)]}}async tryAutoLoadBundledGlb(e="./models/mote-m2.glb"){this.isLoadingBundled=!0;try{const t=await this.glbLoader.tryLoadFromUrl(e);return this.isLoadingBundled=!1,t?(this._mountGlbAsset(t),t):(this.setUseGlb(!1),null)}catch{return this.isLoadingBundled=!1,this.setUseGlb(!1),null}}async loadGlbFile(e){const t=await this.glbLoader.loadFromFile(e);return this.isLoadingBundled=!1,this._mountGlbAsset(t),t}_mountGlbAsset(e){this.glbAsset&&this.rig.remove(this.glbAsset.container),this.glbAsset=e,this.glbRotY=0,this.glbReveal=this.behavior.calm?1:0,this.glbAsset.container.rotation.y=this.glbRotY,this.rig.add(this.glbAsset.container),this.setUseGlb(!0)}setUseGlb(e){return this.glbAsset?(this.showGlb=!!e,this.glbAsset.container.visible=this.showGlb,this.standIn.root.visible=!this.showGlb,this.hitTargets=this.showGlb?[...this.glbAsset.hitTargets]:[...this.standIn.hitTargets],this.showGlb):(this.showGlb=!1,this.standIn.root.visible=!this.isLoadingBundled,this.hitTargets=this.standIn.root.visible?[...this.standIn.hitTargets]:[],!1)}setAnimationClip(e,t=.42){if(!this.glbAsset?.actions||!this.glbAsset.actions[e])return!1;if(this.glbAsset.activeClipName===e)return!0;const a=this.glbAsset.actions[this.glbAsset.activeClipName],i=this.glbAsset.actions[e];return i.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),a&&a!==i&&a.crossFadeTo(i,t,!1),this.glbAsset.activeClipName=e,this._impulseSecondarySprings(.35),!0}cyclePoseClip(){if(!this.glbAsset?.clipNames?.length)return null;const e=Ni.filter(i=>this.glbAsset.actions[i]);if(!e.length)return null;const t=e.indexOf(this.glbAsset.activeClipName),a=e[(t+1)%e.length];return this.manualPoseClip=a,this.setAnimationClip(a,.38),a}rotateGlbQuarterTurn(){return this.glbAsset?(this.glbRotY=(this.glbRotY+Math.PI*.5)%(Math.PI*2),this.glbAsset.container.rotation.y=this.glbRotY,this._impulseSecondarySprings(.65),Math.round(this.glbRotY*180/Math.PI)):0}setLiveFxEnabled(e){this.glbLoader.setFxEnabled(e),this.effects.setVisible(e)}setTurntable(e){this.turntable=!!e}setBackdropDarkness(e){this.standIn?.materials?.plushMat?.uniforms?.uDarkMode&&(this.standIn.materials.plushMat.uniforms.uDarkMode.value=e)}_impulseSecondarySprings(e=.6){this.springs.cloakPitch.impulse(-1.4*e),this.springs.cloakRoll.impulse(1.1*e),this.springs.lanternPitch.impulse(2.2*e),this.springs.lanternRoll.impulse(-1.8*e),this.springs.appendages.forEach((t,a)=>t.impulse((1.6-a*.22)*e))}emitInteractionBurst(e,t=20,a=1){this.effects.emitBurst(e,t,a),this._impulseSecondarySprings(Math.min(1.2,.45*a))}getAssetStatus(){return this.glbAsset&&this.showGlb?{mode:"glb",source:this.glbAsset.isAuthoredM2?this.glbAsset.hasVisor?"M2 Rev 011-Visor Master":"M2 Rev 010-Robot Rigged Master":this.glbAsset.sourceLabel,hasVisor:!!this.glbAsset.hasVisor,meshes:this.glbAsset.meshCount,triangles:this.glbAsset.triangleCount,bones:this.glbAsset.boneCount,morphs:this.glbAsset.morphTargetNames,animations:this.glbAsset.animationCount,clipNames:this.glbAsset.clipNames,activeClip:this.glbAsset.activeClipName}:this.isLoadingBundled?{mode:"loading",source:"Waking MOTE · M2 Rev 011-Visor...",hasVisor:!0,meshes:0,triangles:0,bones:0,morphs:[],animations:0,clipNames:[],activeClip:null}:{mode:"stand-in",source:"M2 Explorer Stand-In (drop mote-m2.glb to upgrade)",hasVisor:!1,meshes:this.standIn.hitTargets.length,triangles:0,bones:0,morphs:[],animations:0,clipNames:[],activeClip:null}}_updateVisorFace(e,t,a,i=0){const s=this.glbLoader.visorUniforms,o=this.behavior.expressionId,r=Lt[o]||Lt.joy,n=1-Math.exp(-Math.max(e,.001)*11);s.uVisorTime.value=t,s.uVisorLook.value.set(a.lookX,a.lookY),s.uVisorArch.value.x+=(r.archL-s.uVisorArch.value.x)*n,s.uVisorArch.value.y+=(r.archR-s.uVisorArch.value.y)*n;const l=r.archL>.5?0:D.clamp(a.blinkL,0,1),c=r.archR>.5?0:D.clamp(a.blinkR,0,1);s.uVisorBlink.value.set(l,c),s.uVisorEyeScaleL.value.x+=(r.scaleL[0]-s.uVisorEyeScaleL.value.x)*n,s.uVisorEyeScaleL.value.y+=(r.scaleL[1]-s.uVisorEyeScaleL.value.y)*n,s.uVisorEyeScaleR.value.x+=(r.scaleR[0]-s.uVisorEyeScaleR.value.x)*n,s.uVisorEyeScaleR.value.y+=(r.scaleR[1]-s.uVisorEyeScaleR.value.y)*n,s.uVisorTopLid.value.x+=(r.lidL-s.uVisorTopLid.value.x)*n,s.uVisorTopLid.value.y+=(r.lidR-s.uVisorTopLid.value.y)*n,s.uVisorMouthSmile.value+=(r.smile-s.uVisorMouthSmile.value)*n,s.uVisorMouthWidth.value+=(r.width-s.uVisorMouthWidth.value)*n,s.uVisorMouthO.value+=(r.o-s.uVisorMouthO.value)*n,s.uVisorMouthPensive.value+=(r.pens-s.uVisorMouthPensive.value)*n,s.uVisorBlush.value=D.clamp(a.blush,0,1),s.uVisorEnergy.value=D.clamp(a.energy+i*.65,0,1.4)}_applyGlbExpressionsAndRig(e,t,a,i=0){const s=this.glbAsset;if(!s)return;if(!this.manualPoseClip&&s.actions){const M=this.behavior.expressionId;let S="Idle_Explorer";this.behavior.hopTime<1.35&&s.actions.Joy_Celebrate?S="Joy_Celebrate":(M==="wonder"||M==="surprise")&&s.actions.Discovery_Wonder?S="Discovery_Wonder":M==="curiosity"&&s.actions.Inspect_Scan?S="Inspect_Scan":M==="wink"&&s.actions.Greeting_Wave&&(S="Greeting_Wave"),s.actions[S]&&s.activeClipName!==S&&this.setAnimationClip(S,.45)}s.mixer&&s.mixer.update(this.behavior.calm?e*.22:e),s.hasVisor&&this._updateVisorFace(e,t,a,i);const o=this.behavior.expressionId,r=o==="delight",n=o==="wink",l=i*.24,c={blink_L:r?0:D.clamp(a.blinkL,0,1),blink_R:r?0:D.clamp(a.blinkR,0,1),squint_L:r?D.clamp(a.blinkL,0,1):n?.16:0,squint_R:r?D.clamp(a.blinkR,0,1):0,mouth_close:D.clamp(1-(a.mouthOpen+l)*1.15,0,1),mouth_o:D.clamp(a.mouthRound*a.mouthOpen+i*.18,0,1),smile_wide:D.clamp((r?.85:o==="joy"?.35:n?.45:0)+i*.14,0,1)};for(const M of s.morphMeshes){const S=M.morphTargetDictionary,F=M.morphTargetInfluences;for(const[K,X]of Object.entries(c))K in S&&(F[S[K]]=X)}const d=s.bones.head||s.bones.mixamorighead;d&&(U.set(a.headPitch*.65,a.headYaw*.72,a.headRoll*.65,"XYZ"),V.setFromEuler(U),d.quaternion.multiply(V));for(const M of["eye_l","eye_r"]){const S=s.bones[M],F=s.boneRest[M];if(S&&F){const K=D.clamp(a.lookX*.24,-.26,.26),X=D.clamp(-a.lookY*.18,-.2,.2);U.set(X,K,0,"XYZ"),V.setFromEuler(U),S.quaternion.copy(F.quaternion).multiply(V)}}const u=s.bones.brow_l,p=s.bones.brow_r;if(u&&s.boneRest.brow_l){const M=s.boneRest.brow_l,S=(a.browRaise-.25)*.026+a.browTilt*.012+i*.006;u.position.copy(M.position),u.position.y+=S,U.set(0,0,-a.browTilt*.22,"XYZ"),V.setFromEuler(U),u.quaternion.copy(M.quaternion).multiply(V)}if(p&&s.boneRest.brow_r){const M=s.boneRest.brow_r,S=(a.browRaise-.25)*.026-a.browTilt*.012+i*.006;p.position.copy(M.position),p.position.y+=S,U.set(0,0,a.browTilt*.22,"XYZ"),V.setFromEuler(U),p.quaternion.copy(M.quaternion).multiply(V)}const w=Math.max(e,.001),g=D.clamp((a.floatY-this.prevFloatY)/w,-2.5,2.5),T=this.rig.rotation.y,x=D.clamp((T-this.prevYaw)/w,-4,4);this.prevFloatY=a.floatY,this.prevYaw=T;const f=this.behavior.calm?.25:1,b=this.springs.cloakPitch.step((-g*.14-Math.abs(x)*.08)*f,w),v=this.springs.cloakRoll.step((-x*.1-a.bodySwayZ*.9)*f,w);s.bones.cloak_skirt&&(U.set(D.clamp(b,-.22,.22),0,D.clamp(v,-.22,.22),"XYZ"),V.setFromEuler(U),s.bones.cloak_skirt.quaternion.multiply(V));const _=this.springs.lanternPitch.step((g*.22+Math.sin(t*2.1)*.03)*f,w),R=this.springs.lanternRoll.step((-x*.2+a.bodySwayZ*1.4)*f,w);s.bones.lantern_swing&&(U.set(D.clamp(_,-.34,.34),0,D.clamp(R,-.34,.34),"XYZ"),V.setFromEuler(U),s.bones.lantern_swing.quaternion.multiply(V));for(let M=0;M<4;M++){const S=s.bones[`appendage_${M}`];if(!S)continue;const F=(Math.sin(t*2.3-M*.65)*.045-g*(.1+M*.03)+i*.06)*f,K=this.springs.appendages[M].step(F,w);U.set(D.clamp(K,-.26,.26),D.clamp(-x*(.06+M*.025)*f,-.24,.24),0,"XYZ"),V.setFromEuler(U),S.quaternion.multiply(V)}const m=.92+.08*Math.sin(t*2.4);for(const M of s.ledMaterials.cheek)M.emissiveIntensity=(1.35+a.blush*.72+a.energy*.35+i*.85)*m;for(const M of s.ledMaterials.amber)M.emissiveIntensity=(1.65+a.energy*.45+i*.95)*(.94+.06*Math.sin(t*3.1));const y=.9+.1*Math.sin(t*5.8)*Math.cos(t*3.4);for(const M of s.ledMaterials.lantern){const S=M.name==="M2_Lantern_Star"?2.4:1.15;M.emissiveIntensity=(S+i*.65)*y}this.glbLoader.update(t,Math.min(1,a.energy+i*.45),a.blush)}update(e,t,a,i=0){const s=this.behavior.update(e,t);this.turntable&&!this.behavior.calm&&(this.turntableAngle+=e*.48),this.glbAsset&&this.showGlb&&this.glbReveal<1&&(this.glbReveal=Math.min(1,this.glbReveal+Math.max(e,.016)*3.2));const r=.93+.07*(this.glbAsset&&this.showGlb?1-Math.pow(1-this.glbReveal,3):1);this.rig.position.y=s.floatY,this.rig.scale.set(s.squashXZ*r,s.squashY*r,s.squashXZ*r),this.rig.rotation.z=s.bodySwayZ;const n=this.glbAsset?.isAuthoredM2&&this.showGlb?0:.24;if(this.rig.rotation.y=n+s.bodyTurnY+this.turntableAngle,this.effects.root.rotation.y=this.turntableAngle,this.glbAsset&&this.showGlb&&this._applyGlbExpressionsAndRig(e,t,s,i),this.standIn.root.visible){this.standIn.headPivot.rotation.set(s.headPitch,s.headYaw,s.headRoll),this.standIn.leftArm.rotation.z=s.armRaiseL,this.standIn.lantern.rotation.z=Math.sin(t*2.2)*.06*(this.behavior.calm?.2:1);const l=this.standIn.materials;l.tendrilMat.uniforms.uTime.value=t,l.tendrilMat.uniforms.uSway.value=this.behavior.calm?.2:1,l.tendrilMat.uniforms.uEnergy.value=s.energy,l.bellyGalaxyMat.uniforms.uTime.value=t,l.bellyGalaxyMat.uniforms.uSpinSpeed.value=(.34+s.energy*.32)*(this.behavior.calm?.25:1),l.goggleLensMat.uniforms.uTime.value=t;const c=l.faceMat.uniforms;c.uTime.value=t,c.uBlinkL.value=s.blinkL,c.uBlinkR.value=s.blinkR,c.uMouthOpen.value=s.mouthOpen,c.uMouthRound.value=s.mouthRound,c.uBrowRaise.value=s.browRaise,c.uBrowTilt.value=s.browTilt,c.uBlush.value=s.blush,c.uLook.value.set(s.lookX,s.lookY)}this.effects.update(e,t,a,{floatY:s.floatY,energy:s.energy,calm:this.behavior.calm})}}class zi{constructor(){this.ctx=null,this.master=null,this.analyser=null,this.analyserBins=null,this.ambientGain=null,this.enabled=!1,this.oscNodes=[],this.lastPetChime=0,this.pulseEnergy=0,this.smoothEnergy=0}toggle(){return this.enabled?this.disable():this.enable(),this.enabled}enable(){if(this.enabled)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx||(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=1e-4,this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.analyserBins=new Uint8Array(this.analyser.frequencyBinCount),this.master.connect(this.analyser),this.analyser.connect(this.ctx.destination),this._startAmbientPad()),this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(.24,t,.45),this.enabled=!0,this.playJoyChime(.65)}disable(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(1e-4,e,.25),this.enabled=!1}_startAmbientPad(){const e=[174.61,261.63,392,440],t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=680,t.Q.value=1.2,this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.value=.22,t.connect(this.ambientGain),this.ambientGain.connect(this.master);for(const a of e){const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=a;const s=this.ctx.createGain();s.gain.value=.16,i.connect(s),s.connect(t),i.start(),this.oscNodes.push(i)}}playJoyChime(e=.8){if(this.pulseEnergy=Math.min(1,this.pulseEnergy+.85*e),!this.enabled||!this.ctx)return;const t=[523.25,659.25,783.99,987.77,1174.66],a=this.ctx.currentTime;t.forEach((i,s)=>{const o=a+s*.065,r=this.ctx.createOscillator(),n=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(i,o),n.type="triangle",n.frequency.setValueAtTime(i*2,o);const c=this.ctx.createGain();c.gain.value=.14,l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(.22*e,o+.025),l.gain.exponentialRampToValueAtTime(1e-4,o+1.15),r.connect(l),n.connect(c),c.connect(l),l.connect(this.master),r.start(o),n.start(o),r.stop(o+1.2),n.stop(o+1.2)})}playPoseChime(){if(this.pulseEnergy=Math.min(1,this.pulseEnergy+.48),!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[659.25,880].forEach((t,a)=>{const i=e+a*.075,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t,i),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.11,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.45),s.connect(o),o.connect(this.master),s.start(i),s.stop(i+.5)})}playPetSparkle(){if(this.pulseEnergy=Math.min(1,this.pulseEnergy+.28),!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;if(e-this.lastPetChime<.16)return;this.lastPetChime=e;const t=[587.33,659.25,783.99,880,1046.5,1174.66],a=t[Math.floor(Math.random()*t.length)],i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(a,e),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.09,e+.02),s.gain.exponentialRampToValueAtTime(1e-4,e+.55),i.connect(s),s.connect(this.master),i.start(e),i.stop(e+.6)}getEnergy(e=.016){let t=0;if(this.enabled&&this.analyser&&this.analyserBins){this.analyser.getByteFrequencyData(this.analyserBins);let i=0;for(let s=0;s<24;s++)i+=this.analyserBins[s];t=Math.min(1,i/6120*2.4)}this.pulseEnergy*=Math.exp(-e*2.6);const a=Math.max(t,this.pulseEnergy);return this.smoothEnergy+=(a-this.smoothEnergy)*Math.min(1,e*12),this.smoothEnergy}}class Ui{constructor({initialExpression:e,initialEnv:t,initialCalm:a,initialFx:i,initialDebug:s,tier:o,onExpressionChange:r,onCameraPreset:n,onSpinToggle:l,onEnvChange:c,onGlbFileSelected:d,onCyclePose:u,onRotateGlb:p,onFxToggle:w,onSoundToggle:g,onCalmToggle:T}){this.exprButtons=new Map,this.cameraButtons=new Map,this.envButtons=new Map,this.hintEl=document.getElementById("whisper-hint"),this.assetBadge=document.getElementById("asset-badge"),this.dropOverlay=document.getElementById("drop-overlay"),this.fileInput=document.getElementById("glb-file-input"),this.diagEl=document.getElementById("diagnostics"),this.diagFps=document.getElementById("diag-fps"),this.diagCalls=document.getElementById("diag-calls"),this.diagTris=document.getElementById("diag-tris"),this.diagTier=document.getElementById("diag-tier"),this.btnSpin=document.getElementById("btn-spin"),this.btnLoadGlb=document.getElementById("btn-load-glb"),this.btnPose=document.getElementById("btn-pose"),this.btnRotateGlb=document.getElementById("btn-rotate-glb"),this.btnFx=document.getElementById("btn-fx"),this.btnSound=document.getElementById("btn-sound"),this.btnCalm=document.getElementById("btn-calm"),this.btnChrome=document.getElementById("btn-chrome-toggle"),this.diagTier.textContent=o,this.diagEl.hidden=!s,this._buildGroup("expr-controls",Object.values(ke),this.exprButtons,e,b=>{this.setActiveExpression(b),r(b)}),this._buildGroup("camera-controls",Object.values(be),this.cameraButtons,"hero",b=>{this.setActiveCamera(b),n(b)}),this._buildGroup("env-controls",Object.values(Ie),this.envButtons,t,b=>{this.setActiveEnv(b),c(b)}),this.btnCalm.setAttribute("aria-pressed",String(!!a)),this.btnFx.setAttribute("aria-pressed",String(!!i)),this.btnSpin.addEventListener("click",()=>{const b=this.btnSpin.getAttribute("aria-pressed")!=="true";this.btnSpin.setAttribute("aria-pressed",String(b)),l(b)}),this.btnLoadGlb.addEventListener("click",()=>{this.fileInput.value="",this.fileInput.click()}),this.fileInput.addEventListener("change",b=>{const v=b.target.files?.[0];v&&d(v)}),this.btnPose&&this.btnPose.addEventListener("click",()=>{const b=u?.();b&&this.setPoseLabel(b)}),this.btnRotateGlb.addEventListener("click",()=>{p()}),this.btnFx.addEventListener("click",()=>{const b=this.btnFx.getAttribute("aria-pressed")!=="true";this.btnFx.setAttribute("aria-pressed",String(b)),w(b)}),this.btnSound.addEventListener("click",()=>{const b=g();this.btnSound.setAttribute("aria-pressed",String(!!b))}),this.btnCalm.addEventListener("click",()=>{const b=this.btnCalm.getAttribute("aria-pressed")!=="true";this.btnCalm.setAttribute("aria-pressed",String(b)),T(b)}),this.btnChrome.addEventListener("click",()=>this.toggleChrome());let x=0;window.addEventListener("dragenter",b=>{b.preventDefault(),x++,this.dropOverlay.hidden=!1}),window.addEventListener("dragover",b=>{b.preventDefault()}),window.addEventListener("dragleave",b=>{b.preventDefault(),x=Math.max(0,x-1),x===0&&(this.dropOverlay.hidden=!0)}),window.addEventListener("drop",b=>{b.preventDefault(),x=0,this.dropOverlay.hidden=!0;const v=b.dataTransfer?.files?.[0];v&&/\.(glb|gltf)$/i.test(v.name)&&d(v)});const f=Object.keys(ke);window.addEventListener("keydown",b=>{if(b.target.tagName==="INPUT"||b.target.tagName==="TEXTAREA")return;const v=b.key.toLowerCase();if(v==="h"&&this.toggleChrome(),v==="d"&&this.toggleDiagnostics(),v==="p"){const R=u?.();R&&this.setPoseLabel(R)}v==="r"&&(this.setActiveCamera("hero"),n("hero"));const _=Number(v);if(_>=1&&_<=f.length){const R=f[_-1];this.setActiveExpression(R),r(R)}})}_buildGroup(e,t,a,i,s){const o=document.getElementById(e);for(const r of t){const n=document.createElement("button");n.type="button",n.className="dock-btn",n.textContent=r.label,n.title=r.caption||r.label,n.setAttribute("aria-pressed",String(r.id===i)),n.addEventListener("click",()=>s(r.id)),o.appendChild(n),a.set(r.id,n)}}setPoseLabel(e){if(!this.btnPose)return;const t={Idle_Explorer:"Idle",Discovery_Wonder:"Discovery",Greeting_Wave:"Wave",Inspect_Scan:"Scan",Spin_Twirl:"Twirl",Joy_Celebrate:"Celebrate"};this.btnPose.textContent=`Pose: ${t[e]||"Idle"}`}setAssetStatus(e){if(e.mode==="glb"){const t=e.hasVisor?" · Live Visor":` · ${e.morphs?.length||0} Morphs`,a=e.bones>0?` · ${e.bones} Bones${t}${e.animations?` · ${e.animations} Clips`:""}`:"";this.assetBadge.textContent=`${e.source}${a}`,this.assetBadge.classList.add("is-glb"),this.btnRotateGlb.hidden=!1,this.btnPose&&(this.btnPose.hidden=!(e.animations>0),e.activeClip&&this.setPoseLabel(e.activeClip))}else e.mode==="loading"?(this.assetBadge.textContent="Waking MOTE · M2 Rev 011-Visor...",this.assetBadge.classList.remove("is-glb"),this.btnRotateGlb.hidden=!0,this.btnPose&&(this.btnPose.hidden=!0)):(this.assetBadge.textContent="Stand-In Sculpt · Drop .glb to Preview Exact Sculpt",this.assetBadge.classList.remove("is-glb"),this.btnRotateGlb.hidden=!0,this.btnPose&&(this.btnPose.hidden=!0))}setActiveExpression(e){for(const[t,a]of this.exprButtons)a.setAttribute("aria-pressed",String(t===e))}setActiveCamera(e){for(const[t,a]of this.cameraButtons)a.setAttribute("aria-pressed",String(t===e))}setActiveEnv(e){for(const[t,a]of this.envButtons)a.setAttribute("aria-pressed",String(t===e))}fadeHint(){this.hintEl?.classList.add("is-faded")}toggleChrome(){const e=document.body.classList.toggle("chrome-hidden");this.btnChrome.textContent=e?"Show UI":"Hide UI"}toggleDiagnostics(){this.diagEl.hidden=!this.diagEl.hidden}updateDiagnostics(e,t){this.diagEl.hidden||(this.diagFps.textContent=`${Math.round(e)} fps`,this.diagCalls.textContent=`${t.calls} calls`,this.diagTris.textContent=`${(t.triangles/1e3).toFixed(1)}k tris`)}}function Vi(){const h=document.getElementById("mote-canvas"),e=document.getElementById("webgl-fallback"),t=Ks();let a;try{a=new ha(h,t)}catch(m){console.error("[Project MOTE M2] Failed to initialize WebGL2 renderer:",m),e.hidden=!1;return}const i=new ka(a.camera,h),s=new Bi,o=new zi;s.behavior.setExpression(t.expression),s.behavior.setCalm(t.calm),s.setLiveFxEnabled(t.fx);const r=a.setEnvironment(t.env);s.setBackdropDarkness(r.darkMode),a.scene.add(s.root);function n(){s.behavior.blinkTimer=9,s.behavior.blinkPhase=-1,s.behavior.autoBlink=0;for(let m=0;m<18;m++)s.behavior.blinkTimer=9,s.update(.12,0,a.camera);a.updateShadowForHeight(s.rig.position.y),a.render(),c.updateDiagnostics(60,a.sceneStats)}const l=document.getElementById("museum-return");l&&(window.location.pathname.includes("/things-unimagined-preview/")||new URLSearchParams(window.location.search).get("from")==="museum")&&(l.hidden=!1);const c=new Ui({initialExpression:t.expression,initialEnv:t.env,initialCalm:t.calm,initialFx:t.fx,initialDebug:t.debug,tier:t.tier,onExpressionChange:m=>{s.behavior.setExpression(m),t.freeze&&n()},onCameraPreset:m=>{i.flyToPreset(m)},onSpinToggle:m=>{s.setTurntable(m)},onEnvChange:m=>{const y=a.setEnvironment(m);s.setBackdropDarkness(y.darkMode),t.freeze&&n()},onGlbFileSelected:async m=>{try{await s.loadGlbFile(m),c.setAssetStatus(s.getAssetStatus()),s.emitInteractionBurst(new k(0,1,.2),28,1.1),o.playJoyChime(.8),t.freeze&&n()}catch(y){console.error("[Project MOTE M2] Failed to load dropped .glb:",y)}},onCyclePose:()=>{const m=s.cyclePoseClip();return m&&o.playPoseChime(),t.freeze&&n(),m},onRotateGlb:()=>{s.rotateGlbQuarterTurn(),t.freeze&&n()},onFxToggle:m=>{s.setLiveFxEnabled(m),t.freeze&&n()},onSoundToggle:()=>o.toggle(),onCalmToggle:m=>s.behavior.setCalm(m)});c.setAssetStatus(s.getAssetStatus());const d=s.tryAutoLoadBundledGlb("./models/mote-m2.glb").then(m=>(c.setAssetStatus(s.getAssetStatus()),m&&t.freeze&&n(),s.getAssetStatus()));window.__projectMote={readyPromise:d,setExpression:m=>{c.setActiveExpression(m),s.behavior.setExpression(m),t.freeze&&n()},setPose:m=>{s.manualPoseClip=m,s.setAnimationClip(m,0),c.setPoseLabel(m),t.freeze&&n()},setEnvironment:m=>{c.setActiveEnv(m);const y=a.setEnvironment(m);s.setBackdropDarkness(y.darkMode),t.freeze&&n()},snapCamera:m=>{c.setActiveCamera(m),i.snapToPreset(m),t.freeze&&n()},triggerJoy:()=>{s.behavior.triggerJoyHop(),s.emitInteractionBurst(null,24,1),o.playJoyChime(.8),t.freeze&&n()},toggleChrome:()=>c.toggleChrome(),renderNow:()=>new Promise(m=>{requestAnimationFrame(()=>{t.freeze&&a.render(),requestAnimationFrame(()=>m(!0))})}),getStats:()=>({expression:s.behavior.expressionId,env:a.envId,tier:t.tier,renderer:a.rendererLabel,webgpuAvailable:!!navigator.gpu,webgpuStatus:a.webgpuStatus,asset:s.getAssetStatus(),calls:a.sceneStats.calls,triangles:a.sceneStats.triangles})};const u=new Hs,p=new L;let w={x:0,y:0},g=0;function T(m){const y=h.getBoundingClientRect();p.x=(m.clientX-y.left)/y.width*2-1,p.y=-((m.clientY-y.top)/y.height)*2+1}h.addEventListener("pointermove",m=>{T(m),s.behavior.setPointer(p.x,p.y,!0),u.setFromCamera(p,a.camera);const y=u.intersectObjects(s.hitTargets,!1),M=y.length>0;if(h.classList.toggle("is-hovering",M),M&&m.buttons===0){const S=Math.hypot(m.movementX||0,m.movementY||0);if(S>2.5){s.behavior.registerPet(Math.min(.14,S*.004));const F=performance.now();F-g>140&&(g=F,s.emitInteractionBurst(y[0].point,4,.55),o.playPetSparkle(),c.fadeHint())}}}),h.addEventListener("pointerleave",()=>{s.behavior.setPointer(0,0,!1),h.classList.remove("is-hovering")}),h.addEventListener("pointerdown",m=>{w={x:m.clientX,y:m.clientY},c.fadeHint()}),h.addEventListener("pointerup",m=>{if(Math.hypot(m.clientX-w.x,m.clientY-w.y)>8)return;T(m),u.setFromCamera(p,a.camera);const M=u.intersectObjects(s.hitTargets,!1);M.length>0&&(s.behavior.triggerJoyHop(),s.emitInteractionBurst(M[0].point,24,1.05),o.playJoyChime())}),window.addEventListener("resize",()=>{a.resize(window.innerWidth,window.innerHeight),t.freeze&&n()});let x=performance.now(),f=0,b=0,v=0,_=60;function R(m){requestAnimationFrame(R);const y=(m-x)*.001;x=m;const M=Math.max(0,Math.min(y,.05));f+=M;const S=o.getEnergy(M);i.update(M),s.update(M,f,a.camera,S),a.updateShadowForHeight(s.rig.position.y),a.render(),b++,v+=y,v>=.5&&(_=b/v,c.updateDiagnostics(_,a.sceneStats),b=0,v=0)}t.freeze?n():(s.update(.016,0,a.camera,0),a.render(),c.updateDiagnostics(60,a.sceneStats),requestAnimationFrame(R))}Vi();
