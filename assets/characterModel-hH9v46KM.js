import{A as e,T as t}from"./quality-CTiNHfdt.js";import{H as n}from"./combat-8RfBQVg5.js";import{Kn as r,M as i,Pn as a,S as o,St as s,Ut as c,Xt as l,Z as u,_r as d,dt as f,ft as p,gr as m,h,m as g,r as _,t as v,yt as y}from"./assets-EFgWBKte.js";import{i as b}from"./graphics-D7O4hey5.js";import{a as x,i as S,l as C,s as w,t as T}from"./characters-BAz7U4wI.js";var E=.004,D=E/3,O=120,k=new Map,A={distance:()=>1};function j(e,t,n){let r=k.get(e);return r||k.set(e,r=L(t,t,n)),r}function M(e,t,n){let r=k.get(e);return r||k.set(e,r=L(t,n,[])),r}var N=[`mag`,`bolt`,`cover`],P=(e,t)=>N.map(n=>t.getObjectByName(`${e}_${n}`)).filter(e=>!!e);function F(e,t){if(k.has(e))return;let n=P(e,t),r=[()=>j(e,t,n),...n.map(n=>()=>M(`${e}:${n.name.slice(e.length+1)}`,t,n))],i=()=>{r.shift()?.(),r.length&&setTimeout(i,0)};setTimeout(i,0)}function I(e,t,n){e.updateWorldMatrix(!0,!0);let r=new s().copy(e.matrixWorld).invert(),i=[],a=new m(1/0,1/0,1/0),o=new m(-1/0,-1/0,-1/0),c=new m,l=new s;if(t.traverse(e=>{let s=e.geometry;if(!e.isMesh||!s||!e.visible||e.name.endsWith(`_flash`))return;for(let r=e;r&&r!==t;r=r.parent)if(n.includes(r))return;let u=s.getAttribute(`position`),d=s.getIndex();if(!u)return;l.multiplyMatrices(r,e.matrixWorld);let f=d?d.count:u.count;for(let e=0;e<f;e++)c.fromBufferAttribute(u,d?d.getX(e):e).applyMatrix4(l),i.push(c.x,c.y,c.z),a.min(c),o.max(c)}),i.length<9)return null;a.addScalar(-4*E),o.addScalar(4*E);let u=Math.ceil((o.x-a.x)/E),d=Math.ceil((o.y-a.y)/E),f=Math.ceil((o.z-a.z)/E),p=u,h=u*d,g=u*d*f,_=new Int8Array(g).fill(O),v=(e,t,n)=>{_[+Math.floor((e-a.x)/E)+Math.floor((t-a.y)/E)*p+Math.floor((n-a.z)/E)*h]=0},y=E/3;for(let e=0;e<i.length;e+=9){let t=i[e],n=i[e+1],r=i[e+2],a=i[e+3]-t,o=i[e+4]-n,s=i[e+5]-r,c=i[e+6]-t,l=i[e+7]-n,u=i[e+8]-r,d=Math.max(1,Math.ceil(Math.hypot(a,o,s)/y)),f=Math.max(1,Math.ceil(Math.hypot(c,l,u)/y));for(let e=0;e<=d;e++){let i=e/d,p=Math.floor((1-i)*f+1e-6);for(let e=0;e<=p;e++){let d=e/f;v(t+a*i+c*d,n+o*i+l*d,r+s*i+u*d)}v(t+a*i+c*(1-i),n+o*i+l*(1-i),r+s*i+u*(1-i))}}let b=new Uint8Array(g),x=new Int32Array(g),S=0;for(x[S++]=0,b[0]=1;S;){let e=x[--S],t=e%u,n=Math.floor(e/u)%d,r=Math.floor(e/h),i=e=>{!b[e]&&_[e]&&(b[e]=1,x[S++]=e)};t>0&&i(e-1),t<u-1&&i(e+1),n>0&&i(e-p),n<d-1&&i(e+p),r>0&&i(e-h),r<f-1&&i(e+h)}let C=[],w=[];for(let e=-1;e<=0;e++)for(let t=-1;t<=+!!e;t++)for(let n=-1;n<=(e||t?1:-1);n++)C.push(n+t*p+e*h),w.push(2+Math.abs(n)+Math.abs(t)+Math.abs(e));let T=(e,t)=>{let n=_[e];if(!(n<=3)){for(let r=0;r<13;r++){let i=_[e+t*C[r]]+w[r];i<n&&(n=i)}_[e]=n}};for(let e=1;e<f-1;e++)for(let t=1;t<d-1;t++)for(let n=1,r=1+t*p+e*h;n<u-1;n++,r++)T(r,1);for(let e=f-2;e>0;e--)for(let t=d-2;t>0;t--)for(let n=u-2,r=n+t*p+e*h;n>0;n--,r--)T(r,-1);let D=new Uint8Array(g),k=new Uint8Array(g),A=[u,d,f],j=[1,p,h],M=[a.x,a.y,a.z];for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;k.fill(0);for(let r=0;r<i.length;r+=9){let a=i[r+t],o=i[r+n],s=i[r+e],c=i[r+3+t],l=i[r+3+n],u=i[r+3+e],d=i[r+6+t],f=i[r+6+n],p=i[r+6+e],m=(c-a)*(f-o)-(l-o)*(d-a);if(Math.abs(m)<1e-12)continue;let h=Math.max(0,Math.floor((Math.min(a,c,d)-M[t])/E-.5)),g=Math.min(A[t]-1,Math.ceil((Math.max(a,c,d)-M[t])/E-.5)),_=Math.max(0,Math.floor((Math.min(o,l,f)-M[n])/E-.5)),v=Math.min(A[n]-1,Math.ceil((Math.max(o,l,f)-M[n])/E-.5));for(let r=_;r<=v;r++){let i=M[n]+(r+.5291)*E;for(let _=h;_<=g;_++){let h=M[t]+(_+.5137)*E,g=((h-a)*(f-o)-(i-o)*(d-a))/m,v=((c-a)*(i-o)-(l-o)*(h-a))/m;if(g<0||v<0||g+v>1)continue;let y=Math.ceil((s+(u-s)*g+(p-s)*v-M[e])/E-.5);y<A[e]&&(k[Math.max(0,y)*j[e]+_*j[t]+r*j[n]]^=1)}}}for(let r=0;r<A[n];r++)for(let i=0;i<A[t];i++){let a=i*j[t]+r*j[n],o=0;for(let t=0;t<A[e];t++,a+=j[e])o^=k[a],D[a]+=o}}for(let e=0;e<g;e++)(!b[e]||D[e]>=2)&&(_[e]=-_[e]);return{d:_,nx:u,ny:d,nz:f,lo:a}}function L(e,t,n){let r=I(e,t,n);if(!r)return A;let{d:i,nx:a,ny:o,nz:s,lo:c}=r,l=a,u=a*o,d=(e,t,n)=>{let r=Math.min(a-1.001,Math.max(0,(e-c.x)/E-.5)),d=Math.min(o-1.001,Math.max(0,(t-c.y)/E-.5)),f=Math.min(s-1.001,Math.max(0,(n-c.z)/E-.5)),p=Math.floor(r),m=Math.floor(d),h=Math.floor(f),g=r-p,_=d-m,v=f-h,y=p+m*l+h*u,b=(e,t,n)=>e+(t-e)*n;return D*b(b(b(i[y],i[y+1],g),b(i[y+l],i[y+l+1],g),_),b(b(i[y+u],i[y+u+1],g),b(i[y+u+l],i[y+u+l+1],g),_),v)};return{distance(e,t){let n=d(e.x,e.y,e.z);return t&&(t.set(d(e.x+E,e.y,e.z)-d(e.x-E,e.y,e.z),d(e.x,e.y+E,e.z)-d(e.x,e.y-E,e.z),d(e.x,e.y,e.z+E)-d(e.x,e.y,e.z-E)),t.lengthSq()<1e-12&&t.set(1,0,0),t.normalize()),n}}}var R;function z(){if(R)return R;let t=e.tileSize,n=7,r=()=>((n=n*16807%0x7fffffff)-1)/0x7ffffffe,o=e=>{let n=Float32Array.from({length:e*e},r),i=(t,r)=>n[r%e*e+t%e];return(n,r)=>{let a=n/t*e,o=r/t*e,s=Math.floor(a),c=Math.floor(o),l=e=>e*e*(3-2*e),u=l(a-s),d=l(o-c);return(i(s,c)*(1-u)+i(s+1,c)*u)*(1-d)+(i(s,c+1)*(1-u)+i(s+1,c+1)*u)*d}},s=[o(4),o(9),o(21),o(50)],c=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=(e*t+n)*4;c[i+1]=255*(s[0](n,e)*.4+s[1](n,e)*.28+s[2](n,e)*.2+s[3](n,e)*.12),c[i+2]=255*r(),c[i+3]=255}for(let n=0;n<e.scratches;n++){let e=(r()-.5)*1.1+(r()<.2?Math.PI/2:0),n=t*(.04+.3*r()*r()),i=90+165*r(),a=r()*t,o=r()*t;for(let r=0;r<n;r++){let s=(Math.floor(o)%t*t+Math.floor(a)%t)*4;c[s]=Math.max(c[s],i*Math.sin(Math.PI*(r+.5)/n)),a=(a+Math.cos(e)+t)%t,o=(o+Math.sin(e)+t)%t}}return R=new i(c,t,t,l),R.wrapS=R.wrapT=a,R.magFilter=f,R.minFilter=p,R.generateMipmaps=!0,R.anisotropy=4,R.needsUpdate=!0,R}var B=[[/checker/,4,560,42e-5],[/wood/,5,1,22e-5],[/knurl/,4,720,5e-4],[/grip/,3,26,45e-5],[/polymer|tan|olive|rubber/,1,22,16e-5],[/steel|nickel|blued/,2,12,6e-5],[/metal|parker|grey/,1,30,8e-5]];function V(t,n){t.vertexColors=!1;let r=t.name.includes(`wood`),[,i,a,o]=n===`color`&&B.find(([e])=>e.test(t.name))||[null,0,1,0],s=e=>e.toFixed(6),c={1:`texture2D(uWearTile, q * ${s(a)}).b * 0.6 + texture2D(uWearTile, q * ${s(a*.43)}).b * 0.4`,2:`texture2D(uWearTile, vec2(q.x * ${s(a*.12)}, q.y * ${s(a*2)})).g`,3:`smoothstep(0.35, 0.65, texture2D(uWearTile, q * ${s(a)}).g)`,4:`1.0 - max(abs(fract((q.x + q.y) * ${s(a)}) - 0.5), abs(fract((q.x - q.y) * ${s(a)}) - 0.5)) * 2.0`,5:`texture2D(uWearTile, vec2(q.x * 1.6, q.y * 21.0)).g * 0.7 + texture2D(uWearTile, vec2(q.x * 5.0, q.y * 60.0)).g * 0.3`}[i];return t.onBeforeCompile=t=>{t.uniforms.uWearTile={value:z()},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${n===`color`?`attribute vec4 color;`:``}\nvarying vec3 vWp;\nvarying vec3 vWn;\nvarying float vEdge;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvWp = position * length(modelMatrix[0].xyz);\nvWn = normal;\nvEdge = ${n===`color`?`color.r`:`uv.y`};`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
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
        }`))},t.customProgramCacheKey=()=>`weapon-wear-${n}-${r}-${i}-${a}`,t}var H=e=>v.gltf(S.base+e),U=`uniform float uCut;
varying vec3 vWorldCut;`,W=`vWorldCut = (modelMatrix * vec4(transformed, 1.0)).xyz;`,G=`#include <clipping_planes_fragment>
  float cutAt = uCut + 0.025 * sin(vWorldCut.x * 37.0 + vWorldCut.z * 41.0 + vWorldCut.y * 23.0);
  if (vWorldCut.y < cutAt) discard;`,K=`totalEmissiveRadiance += vec3(0.55, 0.8, 1.6) * (1.0 - smoothstep(0.0, 0.07, vWorldCut.y - cutAt)) * step(-50.0, uCut);`,q=`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );`,ee=n.lights_physical_pars_fragment.replace(q,`${q}
  if (vMask.b > 0.0) {
    float nl = dot( geometryNormal, directLight.direction );
    vec3 wrap = max( (vec3( nl ) + uSkinWrap) / (1.0 + uSkinWrap), 0.0 ) - dotNL;
    reflectedLight.directDiffuse += vMask.b * max( wrap, 0.0 ) * directLight.color * BRDF_Lambert( material.diffuseColor );
  }`),te=`float charHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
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
`,J=w.detail,Y=new WeakSet;function ne(e,t){for(let n of[e.map,e.normalMap,e.roughnessMap,e.metalnessMap])n&&!Y.has(n)&&(Y.add(n),n.anisotropy=t,n.needsUpdate=!0)}function X(e,t,n=w.glowStrength,r={value:new m},i={value:new m(-100,0,0)},a={value:-100}){let o=e.clone();return o.vertexColors=!1,ne(o,b().characters.lowFiles?J.anisotropyLow:J.anisotropy),o.normalMap&&o.normalScale.multiplyScalar(J.folds),o.onBeforeCompile=e=>{e.uniforms.uTeamTint=t,e.uniforms.uFlash=r,e.uniforms.uWetLine=i,e.uniforms.uCut=a,e.uniforms.uGlow={value:n},e.uniforms.uTintBright={value:w.tintBrightness},e.uniforms.uSkinWrap={value:new m(...w.skinWrap)},e.uniforms.uDetail={value:new d(J.skin,J.cloth,J.fuzz,J.gloss)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
uniform vec3 uWetLine;
uniform vec4 uDetail;
varying vec3 vMask;
varying float vWorldY;
float charCloth;
`+te+U).replace(`#include <clipping_planes_fragment>`,G).replace(`#include <lights_physical_pars_fragment>`,ee).replace(`#include <color_fragment>`,`#include <color_fragment>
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
`+K)},o.customProgramCacheKey=()=>`char-mask`,o}var re=n.lights_physical_pars_fragment.replace(q,`${q}
  {
    vec3 hv = normalize( directLight.direction + geometryViewDir );
    float nl = dot( geometryNormal, directLight.direction );
    vec2 th = vec2( dot( normalize( hairT + geometryNormal * ( hairShift - 0.12 ) ), hv ), dot( normalize( hairT + geometryNormal * ( hairShift + 0.16 ) ), hv ) );
    vec2 lobe = pow( sqrt( max( vec2( 1.0 ) - th * th, 0.0 ) ), uHairShine.zw ) * uHairShine.xy * hairGloss;
    vec3 lit = directLight.color * saturate( nl * 0.75 + 0.25 );
    reflectedLight.directSpecular += lit * ( vec3( lobe.x ) + lobe.y * hairTint );
    reflectedLight.directDiffuse += directLight.color * ( saturate( ( nl + 0.35 ) / 1.35 ) * 0.9 - dotNL ) * BRDF_Lambert( material.diffuseColor );
  }`).replace(`reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;`,``);function Z(e,t=!1,n={value:-100}){let r=e.clone();return r.vertexColors=!1,r.transparent=t,r.alphaTest=t?w.hairFringeAlpha:w.hairAlphaTest,r.side=2,r.depthWrite=!t,r.onBeforeCompile=e=>{e.uniforms.uHairShine={value:new d(...w.hairShine)},e.uniforms.uCut=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+U).replace(`#include <project_vertex>`,`#include <project_vertex>
`+W),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uHairShine;
vec3 hairT;
vec3 hairTint;
float hairShift;
float hairGloss;
`+U).replace(`#include <clipping_planes_fragment>`,G),r.map&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,re).replace(`#include <alphatest_fragment>`,`{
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
`+K))},r.customProgramCacheKey=()=>`char-hair${t?`-fringe`:``}`,r}var Q=new Map;function ie(e,t){let n=e[0],i=n.skeleton.bones,a=e.map(e=>e.skeleton.bones.map(e=>i.indexOf(e)));if(a.some(e=>e.includes(-1)))return null;let o=[],c=new s;for(let[t,r]of e.entries()){let e=a[t],i=c.copy(n.skeleton.boneInverses[e[0]]).invert().multiply(r.skeleton.boneInverses[0]).clone(),s=1e-4*Math.max(1,...i.elements.map(Math.abs));for(let t=1;t<e.length;t++)if(c.copy(n.skeleton.boneInverses[e[t]]).invert().multiply(r.skeleton.boneInverses[t]).elements.some((e,t)=>Math.abs(e-i.elements[t])>s))return null;o.push(i)}let l=e=>{let t=new r(e,n.material);return t.bind(n.skeleton,n.bindMatrix),t.layers.set(3),t.frustumCulled=!1,t.visible=!1,t},u=Q.get(t);if(u)return l(u);let d=0,f=0;for(let t of e){let e=t.geometry.getAttribute(`position`).count;d+=e,f+=t.geometry.index?t.geometry.index.count:e}let p=new Float32Array(d*3),_=new Uint16Array(d*4),v=new Float32Array(d*4),y=new Uint32Array(f),b=new s,x=new m,S=0,C=0;e.forEach((e,t)=>{let r=e.geometry,i=r.getAttribute(`position`),s=r.getAttribute(`skinIndex`),c=r.getAttribute(`skinWeight`);b.copy(n.bindMatrixInverse).multiply(o[t]).multiply(e.bindMatrix);for(let e=0;e<i.count;e++){x.fromBufferAttribute(i,e).applyMatrix4(b).toArray(p,(S+e)*3);for(let n=0;n<4;n++)_[(S+e)*4+n]=a[t][s.getComponent(e,n)],v[(S+e)*4+n]=c.getComponent(e,n)}if(r.index)for(let e=0;e<r.index.count;e++)y[C++]=S+r.index.getX(e);else for(let e=0;e<i.count;e++)y[C++]=S+e;S+=i.count});let w=new h;return w.setAttribute(`position`,new g(p,3)),w.setAttribute(`skinIndex`,new g(_,4)),w.setAttribute(`skinWeight`,new g(v,4)),w.setIndex(new g(y,1)),Q.set(t,w),l(w)}async function ae(e,n=`A`,r={}){let i=b().characters,a=await H(`${r.low??i.lowFiles?`low/`:``}${e}.glb`),s=_(a.scene),c=new u;c.name=`char_${e}`,c.add(s);let l={value:new o(...C[n].tint)},d={value:new m},f={value:new m(-100,0,0)},p={value:-100},h=[[],[],[]],g=new Map,S=[],E=[],D=[];s.traverse(e=>{let t=e;if(!t.isMesh)return;let n=/_lod(\d)$/.exec(t.name),r=n?Number(n[1]):0;h[r]?.push(t),t.castShadow=!0,t.frustumCulled=!1;let a=t.material,o=g.get(a);o||g.set(a,o=t.name.includes(`_hair_`)?Z(a,!1,p):X(a,l,w.glowStrength,d,f,p)),t.material=o,r===0&&t.morphTargetDictionary&&Object.keys(t.morphTargetDictionary).length&&S.push(t),i.hairFringe&&r===0&&t.name.includes(`_hair_`)&&E.push(t)});for(let e of E){let t=e.clone(),n=Z([...g].find(([,t])=>t===e.material)[0],!0,p);g.set(new y,n),t.name=`${e.name.replace(`_lod0`,``)}_fringe`,t.material=n,t.bind(e.skeleton,e.bindMatrix),t.morphTargetInfluences=e.morphTargetInfluences,t.frustumCulled=t.castShadow=!1,t.renderOrder=1,e.parent.add(t),D.push(t)}let O=!!b().shadows,k=h.map((t,n)=>{let r=t.filter(e=>!e.name.includes(`_hair_`)),i=O&&n>0&&r.length>1?ie(r,`${e}:${n}`):null;return i&&(i.name=`${e}_shadow${n}`,r[0].parent.add(i)),i}),A=T[e].restFace,j={id:e,root:c,pelvisLen:s.getObjectByName(`pelvis`).position.length(),weaponSocket:s.getObjectByName(`weapon_r`),lod:-1,faceKeys:[...new Set(S.flatMap(e=>Object.keys(e.morphTargetDictionary)))],setTeam(e){l.value.setRGB(...C[e].tint)},setWet(e,t){f.value.set(e,t,0)},setCut(e){p.value=e},setFlash(e,t,n){d.value.set(e,t,n)},setLod(e){if(e===j.lod)return;j.lod=e;for(let t of D)t.visible=e===0;let n=e<h.length-1&&h[e+1]?.length?e+1:e;h.forEach((r,i)=>r.forEach(r=>{let a=r.name.includes(`_hair_`),o=!a&&i!==e&&!!k[i];r.visible=i===e||i===n&&!o,r.layers.set(i===e?0:3),r.castShadow=i===n&&!o&&e<=(a?t.characterHairShadowMaxLod:t.characterBodyShadowMaxLod)})),k.forEach((r,i)=>r&&(r.visible=r.castShadow=i===n&&i!==e&&e<=t.characterBodyShadowMaxLod))},updateLod(e){let t=0;(v.manifest?.lods.characters.distances??x.distances).forEach((n,r)=>{e>=n&&(t=r)}),j.setLod(t)},setFace(e,t){for(let n of S){let r=n.morphTargetDictionary[e];r!==void 0&&(n.morphTargetInfluences[r]=Math.min(1,t+(A[e]??0)))}},dispose(){g.forEach(e=>e.dispose()),c.removeFromParent()}};for(let e of Object.keys(A))j.setFace(e,0);return j.setLod(0),j}var $=new WeakSet;async function oe(){let e=[];for(let t of[S.weapons,S.items])for(let n of(await H(t)).scene.children)n.name&&e.push(n.name);return e}async function se(e){for(let t of[S.weapons,S.items]){let n=await H(t),r=n.scene.getObjectByName(e);if(r&&r.parent===n.scene){let n=_(r);return n.quaternion.identity(),n.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=!0;let e=t.material;e.name===`w_reflex`||e.name===`w_glass`?(e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0,t.renderOrder=1,t.castShadow=!1):e.transparent||e.map||$.has(e)||$.add(V(e,`color`))}e.name.endsWith(`_flash`)&&(e.visible=!1)}),n.userData.held=!0,t===S.weapons&&F(e,n),n.position.lengthSq()>0?new u().add(n):n}}}async function ce(e,t=`A`){let n=await H(`${S.viewmodel}${e}.glb`),r=_(n.scene),i=new u;i.name=`viewmodel`,i.add(r);let a={value:new o(...C[t].tint)},s={value:new m};r.traverse(e=>{let t=e;t.isMesh&&(t.frustumCulled=!1,t.material=X(t.material,a,w.fpGlowStrength,s))});let l=r.getObjectByName(`fp_eye`),d=new c().setFromAxisAngle(new m(0,1,0),Math.PI),f=new m;return{root:i,rig:r,pelvisLen:r.getObjectByName(`pelvis`).position.length(),weaponSocket:r.getObjectByName(`weapon_r`),setTeam(e){a.value.setRGB(...C[e].tint)},setFlash(e,t,n){s.value.set(e,t,n)},place(e){i.position.set(0,0,0),i.quaternion.identity(),i.updateMatrixWorld(!0),l.getWorldPosition(f),e.getWorldQuaternion(i.quaternion).multiply(d),e.getWorldPosition(i.position).sub(f.applyQuaternion(i.quaternion)),i.updateMatrixWorld(!0)}}}export{V as a,M as c,ce as i,ae as n,N as o,se as r,j as s,oe as t};