import{k as e,s as t,w as n}from"./graphics-B_MP4ApK.js";import{m as r}from"./combat-BUMjkJvc.js";import{Kn as i,M as a,Pn as o,S as s,St as c,Ut as l,Xt as u,Z as d,_r as f,dt as p,ft as m,gr as h,h as g,m as _,r as v,t as y,yt as b}from"./assets-BDX-g6VU.js";import{a as x,i as S,l as C,s as w,t as ee}from"./characters-BAz7U4wI.js";var T=.004;function E(e,t,n){let r=Math.ceil((n.x-t.x)/T),i=Math.ceil((n.y-t.y)/T),a=Math.ceil((n.z-t.z)/T),o=r,s=r*i,c=r*i*a,l=new Int8Array(c).fill(120),u=(e,n,r)=>{l[+Math.floor((e-t.x)/T)+Math.floor((n-t.y)/T)*o+Math.floor((r-t.z)/T)*s]=0},d=T/3;for(let t=0;t<e.length;t+=9){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3]-n,o=e[t+4]-r,s=e[t+5]-i,c=e[t+6]-n,l=e[t+7]-r,f=e[t+8]-i,p=Math.max(1,Math.ceil(Math.hypot(a,o,s)/d)),m=Math.max(1,Math.ceil(Math.hypot(c,l,f)/d));for(let e=0;e<=p;e++){let t=e/p,d=Math.floor((1-t)*m+1e-6);for(let e=0;e<=d;e++){let d=e/m;u(n+a*t+c*d,r+o*t+l*d,i+s*t+f*d)}u(n+a*t+c*(1-t),r+o*t+l*(1-t),i+s*t+f*(1-t))}}let f=new Uint8Array(c),p=new Int32Array(c),m=0;for(p[m++]=0,f[0]=1;m;){let e=p[--m],t=e%r,n=Math.floor(e/r)%i,c=Math.floor(e/s),u=e=>{!f[e]&&l[e]&&(f[e]=1,p[m++]=e)};t>0&&u(e-1),t<r-1&&u(e+1),n>0&&u(e-o),n<i-1&&u(e+o),c>0&&u(e-s),c<a-1&&u(e+s)}let h=[],g=[];for(let e=-1;e<=0;e++)for(let t=-1;t<=+!!e;t++)for(let n=-1;n<=(e||t?1:-1);n++)h.push(n+t*o+e*s),g.push(2+Math.abs(n)+Math.abs(t)+Math.abs(e));let _=(e,t)=>{let n=l[e];if(!(n<=3)){for(let r=0;r<13;r++){let i=l[e+t*h[r]]+g[r];i<n&&(n=i)}l[e]=n}};for(let e=1;e<a-1;e++)for(let t=1;t<i-1;t++)for(let n=1,i=1+t*o+e*s;n<r-1;n++,i++)_(i,1);for(let e=a-2;e>0;e--)for(let t=i-2;t>0;t--)for(let n=r-2,i=n+t*o+e*s;n>0;n--,i--)_(i,-1);let v=new Uint8Array(c),y=new Uint8Array(c),b=[r,i,a],x=[1,o,s],S=[t.x,t.y,t.z];for(let t=0;t<3;t++){let n=(t+1)%3,r=(t+2)%3;y.fill(0);for(let i=0;i<e.length;i+=9){let a=e[i+n],o=e[i+r],s=e[i+t],c=e[i+3+n],l=e[i+3+r],u=e[i+3+t],d=e[i+6+n],f=e[i+6+r],p=e[i+6+t],m=(c-a)*(f-o)-(l-o)*(d-a);if(Math.abs(m)<1e-12)continue;let h=Math.max(0,Math.floor((Math.min(a,c,d)-S[n])/T-.5)),g=Math.min(b[n]-1,Math.ceil((Math.max(a,c,d)-S[n])/T-.5)),_=Math.max(0,Math.floor((Math.min(o,l,f)-S[r])/T-.5)),v=Math.min(b[r]-1,Math.ceil((Math.max(o,l,f)-S[r])/T-.5));for(let e=_;e<=v;e++){let i=S[r]+(e+.5291)*T;for(let _=h;_<=g;_++){let h=S[n]+(_+.5137)*T,g=((h-a)*(f-o)-(i-o)*(d-a))/m,v=((c-a)*(i-o)-(l-o)*(h-a))/m;if(g<0||v<0||g+v>1)continue;let C=Math.ceil((s+(u-s)*g+(p-s)*v-S[t])/T-.5);C<b[t]&&(y[Math.max(0,C)*x[t]+_*x[n]+e*x[r]]^=1)}}}for(let e=0;e<b[r];e++)for(let i=0;i<b[n];i++){let a=i*x[n]+e*x[r],o=0;for(let e=0;e<b[t];e++,a+=x[t])o^=y[a],v[a]+=o}}for(let e=0;e<c;e++)(!f[e]||v[e]>=2)&&(l[e]=-l[e]);return{d:l,nx:r,ny:i,nz:a}}var D=T/3,O=new Map,k={distance:()=>1};function A(e,t,n){let r=O.get(e);return r||O.set(e,r=F(t,t,n)),r}function j(e,t,n){let r=O.get(e);return r||O.set(e,r=F(t,n,[])),r}var M=[`mag`,`bolt`,`cover`],te=(e,t)=>M.map(n=>t.getObjectByName(`${e}_${n}`)).filter(e=>!!e);function N(e,t,n){e.updateWorldMatrix(!0,!0);let r=new c().copy(e.matrixWorld).invert(),i=[],a=new h(1/0,1/0,1/0),o=new h(-1/0,-1/0,-1/0),s=new h,l=new c;return t.traverse(e=>{let c=e.geometry;if(!e.isMesh||!c||!e.visible||e.name.endsWith(`_flash`))return;for(let r=e;r&&r!==t;r=r.parent)if(n.includes(r))return;let u=c.getAttribute(`position`),d=c.getIndex();if(!u)return;l.multiplyMatrices(r,e.matrixWorld);let f=d?d.count:u.count;for(let e=0;e<f;e++)s.fromBufferAttribute(u,d?d.getX(e):e).applyMatrix4(l),i.push(s.x,s.y,s.z),a.min(s),o.max(s)}),i.length<9?null:(a.addScalar(-4*T),o.addScalar(4*T),{tris:Float32Array.from(i),lo:a,hi:o})}function P(e,t){let{d:n,nx:r,ny:i,nz:a}=e,o=r,s=r*i,c=(e,c,l)=>{let u=Math.min(r-1.001,Math.max(0,(e-t.x)/T-.5)),d=Math.min(i-1.001,Math.max(0,(c-t.y)/T-.5)),f=Math.min(a-1.001,Math.max(0,(l-t.z)/T-.5)),p=Math.floor(u),m=Math.floor(d),h=Math.floor(f),g=u-p,_=d-m,v=f-h,y=p+m*o+h*s,b=(e,t,n)=>e+(t-e)*n;return D*b(b(b(n[y],n[y+1],g),b(n[y+o],n[y+o+1],g),_),b(b(n[y+s],n[y+s+1],g),b(n[y+s+o],n[y+s+o+1],g),_),v)};return{distance(e,t){let n=c(e.x,e.y,e.z);return t&&(t.set(c(e.x+T,e.y,e.z)-c(e.x-T,e.y,e.z),c(e.x,e.y+T,e.z)-c(e.x,e.y-T,e.z),c(e.x,e.y,e.z+T)-c(e.x,e.y,e.z-T)),t.lengthSq()<1e-12&&t.set(1,0,0),t.normalize()),n}}}function F(e,t,n){let r=N(e,t,n);return r?P(E(r.tris,r.lo,r.hi),r.lo):k}var I,L=new Map;function ne(){if(I!==void 0)return I;try{I=new Worker(new URL(`/gate-wars/assets/gunGrid.worker-Dnoup1Ni.js`,``+import.meta.url),{type:`module`}),I.onmessage=e=>{L.get(e.data.key)?.(e.data),L.delete(e.data.key)},I.onerror=()=>{I=null;for(let e of L.values())e(null);L.clear()}}catch{I=null}return I}var R=new Map;function re(e,t){let n=R.get(e);if(n)return n;let r=ne();if(!r)return Promise.resolve();let i=te(e,t),a=[[e,t,i],...i.map(t=>[`${e}:${t.name.slice(e.length+1)}`,t,[]])];return n=Promise.all(a.map(([e,n,i])=>{if(O.has(e))return;let a=N(t,n,i);return a?new Promise(t=>{L.set(e,n=>{n&&!O.has(e)&&O.set(e,P(n,a.lo)),t()}),r.postMessage({key:e,tris:a.tris,lo:{x:a.lo.x,y:a.lo.y,z:a.lo.z},hi:{x:a.hi.x,y:a.hi.y,z:a.hi.z}},[a.tris.buffer])}):void O.set(e,k)})).then(()=>void 0),R.set(e,n),n}var z,ie=()=>void B();function B(){if(z)return z;let t=e.tileSize,n=7,r=()=>((n=n*16807%0x7fffffff)-1)/0x7ffffffe,i=e=>{let n=Float32Array.from({length:e*e},r),i=(t,r)=>n[r%e*e+t%e];return(n,r)=>{let a=n/t*e,o=r/t*e,s=Math.floor(a),c=Math.floor(o),l=e=>e*e*(3-2*e),u=l(a-s),d=l(o-c);return(i(s,c)*(1-u)+i(s+1,c)*u)*(1-d)+(i(s,c+1)*(1-u)+i(s+1,c+1)*u)*d}},s=[i(4),i(9),i(21),i(50)],c=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=(e*t+n)*4;c[i+1]=255*(s[0](n,e)*.4+s[1](n,e)*.28+s[2](n,e)*.2+s[3](n,e)*.12),c[i+2]=255*r(),c[i+3]=255}for(let n=0;n<e.scratches;n++){let e=(r()-.5)*1.1+(r()<.2?Math.PI/2:0),n=t*(.04+.3*r()*r()),i=90+165*r(),a=r()*t,o=r()*t;for(let r=0;r<n;r++){let s=(Math.floor(o)%t*t+Math.floor(a)%t)*4;c[s]=Math.max(c[s],i*Math.sin(Math.PI*(r+.5)/n)),a=(a+Math.cos(e)+t)%t,o=(o+Math.sin(e)+t)%t}}return z=new a(c,t,t,u),z.wrapS=z.wrapT=o,z.magFilter=p,z.minFilter=m,z.generateMipmaps=!0,z.anisotropy=4,z.needsUpdate=!0,z}var ae=[[/checker/,4,560,42e-5],[/wood/,5,1,22e-5],[/knurl/,4,720,5e-4],[/grip/,3,26,45e-5],[/polymer|tan|olive|rubber/,1,22,16e-5],[/steel|nickel|blued/,2,12,6e-5],[/metal|parker|grey/,1,30,8e-5]];function V(t,n){t.vertexColors=!1;let r=t.name.includes(`wood`),[,i,a,o]=n===`color`&&ae.find(([e])=>e.test(t.name))||[null,0,1,0],s=e=>e.toFixed(6),c={1:`texture2D(uWearTile, q * ${s(a)}).b * 0.6 + texture2D(uWearTile, q * ${s(a*.43)}).b * 0.4`,2:`texture2D(uWearTile, vec2(q.x * ${s(a*.12)}, q.y * ${s(a*2)})).g`,3:`smoothstep(0.35, 0.65, texture2D(uWearTile, q * ${s(a)}).g)`,4:`1.0 - max(abs(fract((q.x + q.y) * ${s(a)}) - 0.5), abs(fract((q.x - q.y) * ${s(a)}) - 0.5)) * 2.0`,5:`texture2D(uWearTile, vec2(q.x * 1.6, q.y * 21.0)).g * 0.7 + texture2D(uWearTile, vec2(q.x * 5.0, q.y * 60.0)).g * 0.3`}[i];return t.onBeforeCompile=t=>{t.uniforms.uWearTile={value:B()},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${n===`color`?`attribute vec4 color;`:``}\nvarying vec3 vWp;\nvarying vec3 vWn;\nvarying float vEdge;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvWp = position * length(modelMatrix[0].xyz);\nvWn = normal;\nvEdge = ${n===`color`?`color.r`:`uv.y`};`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uWearTile;
        varying vec3 vWp;
        varying vec3 vWn;
        varying float vEdge;
        vec2 wearUv() {
          vec3 wa = abs(vWn);
          return wa.x > wa.y && wa.x > wa.z ? vWp.zy : (wa.y > wa.z ? vWp.zx : vWp.xy);
        }
        ${c?`float relief(vec2 q) { return ${c}; }`:``}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        float wBare = 0.0;
        {
          vec2 wq = wearUv();
          vec4 wFine = texture2D(uWearTile, wq * ${e.fineScale.toFixed(1)});
          vec4 wBroad = texture2D(uWearTile, wq * ${e.broadScale.toFixed(1)} + 0.37);
          float wMetal = step(0.5, metalnessFactor);
          float wPatch = smoothstep(0.42, 0.62, wBroad.g);
          wBare = clamp(vEdge * (0.25 + 0.75 * smoothstep(0.36, 0.58, wFine.g)) * ${e.edge.toFixed(2)}
            + wFine.r * wPatch * ${e.scratch.toFixed(2)}, 0.0, 1.0);
          ${r?`float wGrain = texture2D(uWearTile, vec2(wq.x * 1.3, wq.y * 17.0)).g;
          diffuseColor.rgb *= mix(0.45, 1.5, smoothstep(0.25, 0.75, wGrain));`:``}
          diffuseColor.rgb *= 0.8 + 0.4 * wBroad.g;
          diffuseColor.rgb *= mix(1.0 - ${e.stipple.toFixed(2)} + 2.0 * ${e.stipple.toFixed(2)} * wFine.b, 1.0, wMetal);
          #ifdef USE_AOMAP
            // recesses stay dark and dusty, and nothing rubs them bright
            float wOpen = texture2D(aoMap, vAoMapUv).r;
            wBare *= smoothstep(0.35, 0.8, wOpen);
            diffuseColor.rgb *= mix(${e.recess.toFixed(2)}, 1.0, wOpen);
            roughnessFactor += (1.0 - wOpen) * 0.25;
          #endif
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 1.7 + 0.025, vec3(${e.bareMetal.join(`,`)}), wMetal), wBare);
          roughnessFactor = clamp(roughnessFactor + (wBroad.g - 0.5) * ${e.smudge.toFixed(2)} - wBare * wMetal * 0.08, 0.12, 1.0);
        }`),c&&(t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          // relief from its height field; it fades where a repeat gets smaller than a few pixels
          vec2 wq = wearUv(), wx = dFdx(wq), wy = dFdy(wq);
          float wFade = 1.0 - smoothstep(0.25, 0.6, max(length(wx), length(wy)) * ${s(i===4?a:i===3?a*18:900)});
          if (wFade > 0.01) {
            float h0 = relief(wq);
            vec2 wd = vec2(relief(wq + wx) - h0, relief(wq + wy) - h0) * ${s(o)} * wFade * (1.0 - 0.7 * wBare);
            vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
            vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
            float wDet = dot(sx, r1) * faceDirection;
            // edge-on pixels have no slope to speak of; dividing by it would give a NaN, which bloom smears over the whole screen
            if (abs(wDet) > 1e-12) normal = normalize(normal - clamp((wd.x * r1 + wd.y * r2) / wDet, -2.0, 2.0));
          }
        }`))},t.customProgramCacheKey=()=>`weapon-wear-${n}-${r}-${i}-${a}`,t}var H=e=>y.gltf(S.base+e),U=`uniform float uCut;
varying vec3 vWorldCut;`,W=`vWorldCut = (modelMatrix * vec4(transformed, 1.0)).xyz;`,G=`#include <clipping_planes_fragment>
  float cutAt = uCut + 0.025 * sin(vWorldCut.x * 37.0 + vWorldCut.z * 41.0 + vWorldCut.y * 23.0);
  if (vWorldCut.y < cutAt) discard;`,K=`totalEmissiveRadiance += vec3(0.55, 0.8, 1.6) * (1.0 - smoothstep(0.0, 0.07, vWorldCut.y - cutAt)) * step(-50.0, uCut);`,q=`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );`,oe=r.lights_physical_pars_fragment.replace(q,`${q}
  if (vMask.b > 0.0) {
    float nl = dot( geometryNormal, directLight.direction );
    vec3 wrap = max( (vec3( nl ) + uSkinWrap) / (1.0 + uSkinWrap), 0.0 ) - dotNL;
    reflectedLight.directDiffuse += vMask.b * max( wrap, 0.0 ) * directLight.color * BRDF_Lambert( material.diffuseColor );
  }`),se=`float charHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float charNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  return mix(mix(charHash(i), charHash(i + vec2(1.0, 0.0)), w.x), mix(charHash(i + vec2(0.0, 1.0)), charHash(i + vec2(1.0, 1.0)), w.x), w.y);
}
// height of the fine relief about its middle: the pores of skin, or the diagonal ribs of a twill on cloth, each thread
// a little apart from the next. (A wider layer of creases was tried on skin and read as scales: left out.)
float charRelief(vec2 uv, vec2 show) {
  float h = 0.0;
  if (show.x > 0.0) h += (charNoise(uv * 1400.0) - 0.5) * show.x;
  if (show.y > 0.0) {
    vec2 w = uv * ${w.detail.weave.toFixed(1)} * 6.2831853;
    h += 0.5 * sin(w.x + w.y) * (0.75 + 0.25 * sin(w.x - w.y)) * show.y;
  }
  return h;
}
`,J=w.detail,Y=new WeakSet;function ce(e,t){for(let n of[e.map,e.normalMap,e.roughnessMap,e.metalnessMap])n&&!Y.has(n)&&(Y.add(n),n.anisotropy=t,n.needsUpdate=!0)}var le=`if (uRim.r + uRim.g + uRim.b > 0.0) {
  float away = smoothstep(6.0, 45.0, length(vViewPosition));
  float edge = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), mix(3.0, 1.4, away));
  totalEmissiveRadiance += uRim * (edge * mix(0.7, 0.95, away) + 0.1 * away);
}
`;function X(e,n,r=w.glowStrength,i={value:new h},a={value:new h(-100,0,0)},o={value:-100},s={value:new h}){let c=e.clone();return c.vertexColors=!1,ce(c,t().characters.lowFiles?J.anisotropyLow:J.anisotropy),c.normalMap&&c.normalScale.multiplyScalar(J.folds),c.onBeforeCompile=e=>{e.uniforms.uTeamTint=n,e.uniforms.uFlash=i,e.uniforms.uRim=s,e.uniforms.uWetLine=a,e.uniforms.uCut=o,e.uniforms.uGlow={value:r},e.uniforms.uTintBright={value:w.tintBrightness},e.uniforms.uSkinWrap={value:new h(...w.skinWrap)},e.uniforms.uDetail={value:new f(J.skin,J.cloth,J.fuzz,J.gloss)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 color;
varying vec3 vMask;
varying float vWorldY;
`+U).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMask = color.rgb;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWorldY = (modelMatrix * vec4(transformed, 1.0)).y;
`+W),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTeamTint;
uniform float uGlow;
uniform float uTintBright;
uniform vec3 uSkinWrap;
uniform vec3 uFlash;
uniform vec3 uRim;
uniform vec3 uWetLine;
uniform vec4 uDetail;
varying vec3 vMask;
varying float vWorldY;
float charCloth;
`+se+U).replace(`#include <clipping_planes_fragment>`,G).replace(`#include <lights_physical_pars_fragment>`,oe).replace(`#include <color_fragment>`,`#include <color_fragment>
        float lum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeamTint * lum * uTintBright, vMask.r);
        // soaked below the line the water reached: cloth darkens most, skin a little
        float soaked = uWetLine.y * (1.0 - smoothstep(uWetLine.x - 0.025, uWetLine.x + 0.04, vWorldY));
        diffuseColor.rgb *= 1.0 - soaked * mix(0.42, 0.12, vMask.b);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, min(roughnessFactor, 0.28), soaked);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        charCloth = (1.0 - vMask.b) * (1.0 - vMask.g) * smoothstep(0.5, 0.75, roughnessFactor) * (1.0 - metalnessFactor);
        #if defined( USE_NORMALMAP ) || defined( USE_MAP )
        {
          #ifdef USE_NORMALMAP
          vec2 duv = vNormalMapUv;
          #else
          vec2 duv = vMapUv;
          #endif
          float px = length(fwidth(duv));
          float span = length(dFdx(vViewPosition)) / max(length(dFdx(duv)), 1e-7); // metres of surface per unit of the atlas
          // x: pores, y: weave; each while one of its cells spans a few pixels and is the right size on the body (parts
          // packed small in the atlas would get centimetre-wide ripples instead)
          vec2 show = vec2(0.0);
          float amount = 0.0;
          if (vMask.b > 0.0) {
            show.x = (1.0 - smoothstep(0.12, 0.45, px * 1400.0)) * (1.0 - smoothstep(0.0006, 0.001, span / 1400.0));
            amount = uDetail.x * vMask.b;
          } else if (charCloth > 0.0) {
            show.y = (1.0 - smoothstep(0.1, 0.3, px * ${J.weave.toFixed(1)})) * (1.0 - smoothstep(0.0025, 0.005, span / ${J.weave.toFixed(1)}));
            amount = uDetail.y * charCloth;
          }
          if (amount * (show.x + show.y) > 0.0) {
            // the slope is taken from this pixel to the next one across and down, not from the 2 x 2 block's own
            // difference (dFdx of the height): that one is shared by four pixels and showed as square speckle
            float h = charRelief(duv, show);
            vec2 dh = vec2(charRelief(duv + dFdx(duv), show), charRelief(duv + dFdy(duv), show)) - h;
            vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
            vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
            float det = dot(sx, r1);
            vec3 grad = sign(det) * (dh.x * r1 + dh.y * r2);
            normal = normalize(abs(det) * normal - grad * amount);
            // the hollows are duller than the tops
            roughnessFactor = clamp(roughnessFactor - h * uDetail.w, 0.045, 1.0);
          }
        }
        #endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += uDetail.z * charCloth * pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0) * irradiance * BRDF_Lambert(material.diffuseColor);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vMask.g * uGlow + uFlash;
`+le+K)},c.customProgramCacheKey=()=>`char-mask`,c}var ue=r.lights_physical_pars_fragment.replace(q,`${q}
  {
    vec3 hv = normalize( directLight.direction + geometryViewDir );
    float nl = dot( geometryNormal, directLight.direction );
    vec2 th = vec2( dot( normalize( hairT + geometryNormal * ( hairShift - 0.12 ) ), hv ), dot( normalize( hairT + geometryNormal * ( hairShift + 0.16 ) ), hv ) );
    vec2 lobe = pow( sqrt( max( vec2( 1.0 ) - th * th, 0.0 ) ), uHairShine.zw ) * uHairShine.xy * hairGloss;
    vec3 lit = directLight.color * saturate( nl * 0.75 + 0.25 );
    reflectedLight.directSpecular += lit * ( vec3( lobe.x ) + lobe.y * hairTint );
    reflectedLight.directDiffuse += directLight.color * ( saturate( ( nl + 0.35 ) / 1.35 ) * 0.9 - dotNL ) * BRDF_Lambert( material.diffuseColor );
  }`).replace(`reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;`,``);function Z(e,t=!1,n={value:-100}){let r=e.clone();return r.vertexColors=!1,r.transparent=t,r.alphaTest=t?w.hairFringeAlpha:w.hairAlphaTest,r.side=2,r.depthWrite=!t,r.onBeforeCompile=e=>{e.uniforms.uHairShine={value:new f(...w.hairShine)},e.uniforms.uCut=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+U).replace(`#include <project_vertex>`,`#include <project_vertex>
`+W),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uHairShine;
vec3 hairT;
vec3 hairTint;
float hairShift;
float hairGloss;
`+U).replace(`#include <clipping_planes_fragment>`,G),r.map&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,ue).replace(`#include <alphatest_fragment>`,`{
          vec2 tx = vMapUv * 1024.0;
          vec2 dx = dFdx( tx ), dy = dFdy( tx );
          float mip = max( 0.0, 0.5 * log2( max( dot( dx, dx ), dot( dy, dy ) ) ) );
          bool fine = vMapUv.x < 0.5 && vMapUv.y > 0.5; // brows and lashes: painted soft, left soft
          diffuseColor.a = saturate( diffuseColor.a * ( 1.0 + mip * ( fine ? 0.1 : 0.35 ) ) );
        }
        #include <alphatest_fragment>`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        normal *= faceDirection;
        {
          vec3 q0 = dFdx( - vViewPosition ), q1 = dFdy( - vViewPosition );
          vec2 s0 = dFdx( vMapUv ), s1 = dFdy( vMapUv );
          float det = s0.x * s1.y - s1.x * s0.y;
          hairT = ( q0 * s1.x - q1 * s0.x ) * sign( det );
          hairT = normalize( hairT - normal * dot( hairT, normal ) + vec3( 0.0, 1e-5, 0.0 ) );
          float l = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
          hairShift = clamp( l * 6.0, 0.0, 0.5 ) - 0.2; // lighter strands catch the light a little higher up
          hairGloss = smoothstep( 0.0, 0.03, l ); // strands deep in the lock stay dark
          if ( vMapUv.x < 0.5 && vMapUv.y > 0.5 ) hairGloss = 0.0; // brows and lashes
          hairTint = diffuseColor.rgb / max( l, 0.004 ) * 0.6;
        }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.indirectSpecular *= ${w.hairSpecular.toFixed(2)};`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+K))},r.customProgramCacheKey=()=>`char-hair${t?`-fringe`:``}`,r}var Q=new Map;function de(e,t){let n=e[0],r=n.skeleton.bones,a=e.map(e=>e.skeleton.bones.map(e=>r.indexOf(e)));if(a.some(e=>e.includes(-1)))return null;let o=[],s=new c;for(let[t,r]of e.entries()){let e=a[t],i=s.copy(n.skeleton.boneInverses[e[0]]).invert().multiply(r.skeleton.boneInverses[0]).clone(),c=1e-4*Math.max(1,...i.elements.map(Math.abs));for(let t=1;t<e.length;t++)if(s.copy(n.skeleton.boneInverses[e[t]]).invert().multiply(r.skeleton.boneInverses[t]).elements.some((e,t)=>Math.abs(e-i.elements[t])>c))return null;o.push(i)}let l=e=>{let t=new i(e,n.material);return t.bind(n.skeleton,n.bindMatrix),t.layers.set(3),t.frustumCulled=!1,t.visible=!1,t},u=Q.get(t);if(u)return l(u);let d=0,f=0;for(let t of e){let e=t.geometry.getAttribute(`position`).count;d+=e,f+=t.geometry.index?t.geometry.index.count:e}let p=new Float32Array(d*3),m=new Uint16Array(d*4),v=new Float32Array(d*4),y=new Uint32Array(f),b=new c,x=new h,S=0,C=0;e.forEach((e,t)=>{let r=e.geometry,i=r.getAttribute(`position`),s=r.getAttribute(`skinIndex`),c=r.getAttribute(`skinWeight`);b.copy(n.bindMatrixInverse).multiply(o[t]).multiply(e.bindMatrix);for(let e=0;e<i.count;e++){x.fromBufferAttribute(i,e).applyMatrix4(b).toArray(p,(S+e)*3);for(let n=0;n<4;n++)m[(S+e)*4+n]=a[t][s.getComponent(e,n)],v[(S+e)*4+n]=c.getComponent(e,n)}if(r.index)for(let e=0;e<r.index.count;e++)y[C++]=S+r.index.getX(e);else for(let e=0;e<i.count;e++)y[C++]=S+e;S+=i.count});let w=new g;return w.setAttribute(`position`,new _(p,3)),w.setAttribute(`skinIndex`,new _(m,4)),w.setAttribute(`skinWeight`,new _(v,4)),w.setIndex(new _(y,1)),Q.set(t,w),l(w)}function fe(e){let t=[];e.traverse(e=>void(e.isSkinnedMesh&&t.push(e)));let n=[],r=new c,i=new c;for(let e of t){let t=n.find(t=>{let n=t.skeleton,a=e.skeleton;return n.bones.length!==a.bones.length||n.bones.some((e,t)=>e!==a.bones[t])?!1:(r.copy(n.boneInverses[0]).invert().multiply(a.boneInverses[0]),n.boneInverses.every((e,t)=>(i.copy(e).invert().multiply(a.boneInverses[t]),i.elements.every((e,t)=>Math.abs(e-r.elements[t])<.001))))});t?e.bind(t.skeleton,e.bindMatrix.clone().premultiply(r)):n.push(e)}}async function pe(e,r=`A`,i={}){let a=t().characters,o=await H(`${i.low??a.lowFiles?`low/`:``}${e}.glb`),c=v(o.scene);fe(c);let l=new d;l.name=`char_${e}`,l.add(c);let u={value:new s(...C[r].tint)},f={value:new h},p={value:new h(-100,0,0)},m={value:-100},g={value:new h},_=[[],[],[]],S=new Map,T=[],E=[],D=[];c.traverse(e=>{let t=e;if(!t.isMesh)return;let n=/_lod(\d)$/.exec(t.name),r=n?Number(n[1]):0;_[r]?.push(t),t.castShadow=!0,t.frustumCulled=!1;let i=t.material,o=S.get(i);o||S.set(i,o=t.name.includes(`_hair_`)?Z(i,!1,m):X(i,u,w.glowStrength,f,p,m,g)),t.material=o,r===0&&t.morphTargetDictionary&&Object.keys(t.morphTargetDictionary).length&&T.push(t),a.hairFringe&&r===0&&t.name.includes(`_hair_`)&&E.push(t)});for(let e of E){let t=e.clone(),n=Z([...S].find(([,t])=>t===e.material)[0],!0,m);S.set(new b,n),t.name=`${e.name.replace(`_lod0`,``)}_fringe`,t.material=n,t.bind(e.skeleton,e.bindMatrix),t.morphTargetInfluences=e.morphTargetInfluences,t.frustumCulled=t.castShadow=!1,t.renderOrder=1,e.parent.add(t),D.push(t)}let O=!!t().shadows,k=_.map((t,n)=>{let r=t.filter(e=>!e.name.includes(`_hair_`)),i=O&&n>0&&r.length>1?de(r,`${e}:${n}`):null;return i&&(i.name=`${e}_shadow${n}`,r[0].parent.add(i)),i}),A=ee[e].restFace,j={id:e,root:l,pelvisLen:c.getObjectByName(`pelvis`).position.length(),weaponSocket:c.getObjectByName(`weapon_r`),lod:-1,faceKeys:[...new Set(T.flatMap(e=>Object.keys(e.morphTargetDictionary)))],setTeam(e){u.value.setRGB(...C[e].tint)},setWet(e,t){p.value.set(e,t,0)},setCut(e){m.value=e},setFlash(e,t,n){f.value.set(e,t,n)},setRim(e,t,n){g.value.set(e,t,n)},setLod(e){if(e===j.lod)return;j.lod=e;for(let t of D)t.visible=e===0;let t=e<_.length-1&&_[e+1]?.length?e+1:e;_.forEach((r,i)=>r.forEach(r=>{let a=r.name.includes(`_hair_`),o=!a&&i!==e&&!!k[i];r.visible=i===e||i===t&&!o,r.layers.set(i===e?0:3),r.castShadow=i===t&&!o&&e<=(a?n.characterHairShadowMaxLod:n.characterBodyShadowMaxLod)})),k.forEach((r,i)=>r&&(r.visible=r.castShadow=i===t&&i!==e&&e<=n.characterBodyShadowMaxLod))},updateLod(e){let t=0;(y.manifest?.lods.characters.distances??x.distances).forEach((n,r)=>{e>=n&&(t=r)}),j.setLod(t)},setFace(e,t){for(let n of T){let r=n.morphTargetDictionary[e];r!==void 0&&(n.morphTargetInfluences[r]=Math.min(1,t+(A[e]??0)))}},dispose(){S.forEach(e=>e.dispose()),l.removeFromParent()}};for(let e of Object.keys(A))j.setFace(e,0);return j.setLod(0),j}var $=new WeakSet;async function me(){let e=[];for(let t of[S.weapons,S.items])for(let n of(await H(t)).scene.children)n.name&&e.push(n.name);return e}async function he(e){for(let t of[S.weapons,S.items]){let n=await H(t),r=n.scene.getObjectByName(e);if(r&&r.parent===n.scene){let n=v(r);return n.quaternion.identity(),n.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=!0;let e=t.material;e.name===`w_reflex`||e.name===`w_glass`?(e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0,t.renderOrder=1,t.castShadow=!1):e.transparent||e.map||$.has(e)||$.add(V(e,`color`))}e.name.endsWith(`_flash`)&&(e.visible=!1)}),n.userData.held=!0,t===S.weapons&&await re(e,n),n.position.lengthSq()>0?new d().add(n):n}}}async function ge(e,t=`A`){let n=await H(`${S.viewmodel}${e}.glb`),r=v(n.scene),i=new d;i.name=`viewmodel`,i.add(r);let a={value:new s(...C[t].tint)},o={value:new h};r.traverse(e=>{let t=e;t.isMesh&&(t.frustumCulled=!1,t.material=X(t.material,a,w.fpGlowStrength,o))});let c=r.getObjectByName(`fp_eye`),u=new l().setFromAxisAngle(new h(0,1,0),Math.PI),f=new h;return{root:i,rig:r,pelvisLen:r.getObjectByName(`pelvis`).position.length(),weaponSocket:r.getObjectByName(`weapon_r`),setTeam(e){a.value.setRGB(...C[e].tint)},setFlash(e,t,n){o.value.set(e,t,n)},place(e){i.position.set(0,0,0),i.quaternion.identity(),i.updateMatrixWorld(!0),c.getWorldPosition(f),e.getWorldQuaternion(i.quaternion).multiply(u),e.getWorldPosition(i.position).sub(f.applyQuaternion(i.quaternion)),i.updateMatrixWorld(!0)}}}export{ie as a,A as c,ge as i,j as l,pe as n,V as o,he as r,M as s,me as t};