import{B as e,I as t,j as n,s as r}from"./graphics-Cn--g7li.js";import{C as i,Ct as a,Fn as o,Hn as s,N as c,Nt as l,Q as u,St as d,Wt as f,Zt as p,_r as m,bt as h,ft as g,g as _,h as v,i as y,jt as b,pt as x,qn as S,t as C,vr as w,wt as T}from"./assets-UBnE09__.js";import{n as E}from"./index-DuPxAhH1.js";import{a as ee,i as D,l as O,s as k,t as te}from"./characters-BAz7U4wI.js";var A=.004;function ne(e,t,n){let r=Math.ceil((n.x-t.x)/A),i=Math.ceil((n.y-t.y)/A),a=Math.ceil((n.z-t.z)/A),o=r,s=r*i,c=r*i*a,l=new Int8Array(c).fill(120),u=(e,n,r)=>{l[+Math.floor((e-t.x)/A)+Math.floor((n-t.y)/A)*o+Math.floor((r-t.z)/A)*s]=0},d=A/3;for(let t=0;t<e.length;t+=9){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3]-n,o=e[t+4]-r,s=e[t+5]-i,c=e[t+6]-n,l=e[t+7]-r,f=e[t+8]-i,p=Math.max(1,Math.ceil(Math.hypot(a,o,s)/d)),m=Math.max(1,Math.ceil(Math.hypot(c,l,f)/d));for(let e=0;e<=p;e++){let t=e/p,d=Math.floor((1-t)*m+1e-6);for(let e=0;e<=d;e++){let d=e/m;u(n+a*t+c*d,r+o*t+l*d,i+s*t+f*d)}u(n+a*t+c*(1-t),r+o*t+l*(1-t),i+s*t+f*(1-t))}}let f=new Uint8Array(c),p=new Int32Array(c),m=0;for(p[m++]=0,f[0]=1;m;){let e=p[--m],t=e%r,n=Math.floor(e/r)%i,c=Math.floor(e/s),u=e=>{!f[e]&&l[e]&&(f[e]=1,p[m++]=e)};t>0&&u(e-1),t<r-1&&u(e+1),n>0&&u(e-o),n<i-1&&u(e+o),c>0&&u(e-s),c<a-1&&u(e+s)}let h=[],g=[];for(let e=-1;e<=0;e++)for(let t=-1;t<=+!!e;t++)for(let n=-1;n<=(e||t?1:-1);n++)h.push(n+t*o+e*s),g.push(2+Math.abs(n)+Math.abs(t)+Math.abs(e));let _=(e,t)=>{let n=l[e];if(!(n<=3)){for(let r=0;r<13;r++){let i=l[e+t*h[r]]+g[r];i<n&&(n=i)}l[e]=n}};for(let e=1;e<a-1;e++)for(let t=1;t<i-1;t++)for(let n=1,i=1+t*o+e*s;n<r-1;n++,i++)_(i,1);for(let e=a-2;e>0;e--)for(let t=i-2;t>0;t--)for(let n=r-2,i=n+t*o+e*s;n>0;n--,i--)_(i,-1);let v=new Uint8Array(c),y=new Uint8Array(c),b=[r,i,a],x=[1,o,s],S=[t.x,t.y,t.z];for(let t=0;t<3;t++){let n=(t+1)%3,r=(t+2)%3;y.fill(0);for(let i=0;i<e.length;i+=9){let a=e[i+n],o=e[i+r],s=e[i+t],c=e[i+3+n],l=e[i+3+r],u=e[i+3+t],d=e[i+6+n],f=e[i+6+r],p=e[i+6+t],m=(c-a)*(f-o)-(l-o)*(d-a);if(Math.abs(m)<1e-12)continue;let h=Math.max(0,Math.floor((Math.min(a,c,d)-S[n])/A-.5)),g=Math.min(b[n]-1,Math.ceil((Math.max(a,c,d)-S[n])/A-.5)),_=Math.max(0,Math.floor((Math.min(o,l,f)-S[r])/A-.5)),v=Math.min(b[r]-1,Math.ceil((Math.max(o,l,f)-S[r])/A-.5));for(let e=_;e<=v;e++){let i=S[r]+(e+.5291)*A;for(let _=h;_<=g;_++){let h=S[n]+(_+.5137)*A,g=((h-a)*(f-o)-(i-o)*(d-a))/m,v=((c-a)*(i-o)-(l-o)*(h-a))/m;if(g<0||v<0||g+v>1)continue;let C=Math.ceil((s+(u-s)*g+(p-s)*v-S[t])/A-.5);C<b[t]&&(y[Math.max(0,C)*x[t]+_*x[n]+e*x[r]]^=1)}}}for(let e=0;e<b[r];e++)for(let i=0;i<b[n];i++){let a=i*x[n]+e*x[r],o=0;for(let e=0;e<b[t];e++,a+=x[t])o^=y[a],v[a]+=o}}for(let e=0;e<c;e++)(!f[e]||v[e]>=2)&&(l[e]=-l[e]);return{d:l,nx:r,ny:i,nz:a}}var re=A/3,j=new Map,ie={distance:()=>1};function ae(e,t,n){let r=j.get(e);return r||j.set(e,r=de(t,t,n)),r}function oe(e,t,n){let r=j.get(e);return r||j.set(e,r=de(t,n,[])),r}var se=[`mag`,`bolt`,`cover`],ce=(e,t)=>se.map(n=>t.getObjectByName(`${e}_${n}`)).filter(e=>!!e);function le(e,t,n){e.updateWorldMatrix(!0,!0);let r=new a().copy(e.matrixWorld).invert(),i=[],o=new m(1/0,1/0,1/0),s=new m(-1/0,-1/0,-1/0),c=new m,l=new a;return t.traverse(e=>{let a=e.geometry;if(!e.isMesh||!a||!e.visible||e.name.endsWith(`_flash`))return;for(let r=e;r&&r!==t;r=r.parent)if(n.includes(r))return;let u=a.getAttribute(`position`),d=a.getIndex();if(!u)return;l.multiplyMatrices(r,e.matrixWorld);let f=d?d.count:u.count;for(let e=0;e<f;e++)c.fromBufferAttribute(u,d?d.getX(e):e).applyMatrix4(l),i.push(c.x,c.y,c.z),o.min(c),s.max(c)}),i.length<9?null:(o.addScalar(-4*A),s.addScalar(4*A),{tris:Float32Array.from(i),lo:o,hi:s})}function ue(e,t){let{d:n,nx:r,ny:i,nz:a}=e,o=r,s=r*i,c=(e,c,l)=>{let u=Math.min(r-1.001,Math.max(0,(e-t.x)/A-.5)),d=Math.min(i-1.001,Math.max(0,(c-t.y)/A-.5)),f=Math.min(a-1.001,Math.max(0,(l-t.z)/A-.5)),p=Math.floor(u),m=Math.floor(d),h=Math.floor(f),g=u-p,_=d-m,v=f-h,y=p+m*o+h*s,b=(e,t,n)=>e+(t-e)*n;return re*b(b(b(n[y],n[y+1],g),b(n[y+o],n[y+o+1],g),_),b(b(n[y+s],n[y+s+1],g),b(n[y+s+o],n[y+s+o+1],g),_),v)};return{distance(e,t){let n=c(e.x,e.y,e.z);return t&&(t.set(c(e.x+A,e.y,e.z)-c(e.x-A,e.y,e.z),c(e.x,e.y+A,e.z)-c(e.x,e.y-A,e.z),c(e.x,e.y,e.z+A)-c(e.x,e.y,e.z-A)),t.lengthSq()<1e-12&&t.set(1,0,0),t.normalize()),n}}}function de(e,t,n){let r=le(e,t,n);return r?ue(ne(r.tris,r.lo,r.hi),r.lo):ie}var M,N=new Map;function fe(){if(M!==void 0)return M;try{M=new Worker(new URL(`/gate-wars/assets/gunGrid.worker-Dnoup1Ni.js`,``+import.meta.url),{type:`module`}),M.onmessage=e=>{N.get(e.data.key)?.(e.data),N.delete(e.data.key)},M.onerror=()=>{M=null;for(let e of N.values())e(null);N.clear()}}catch{M=null}return M}var pe=new Map;function me(e,t){let n=pe.get(e);if(n)return n;let r=fe();if(!r)return Promise.resolve();let i=ce(e,t),a=[[e,t,i],...i.map(t=>[`${e}:${t.name.slice(e.length+1)}`,t,[]])];return n=Promise.all(a.map(([e,n,i])=>{if(j.has(e))return;let a=le(t,n,i);return a?new Promise(t=>{N.set(e,n=>{n&&!j.has(e)&&j.set(e,ue(n,a.lo)),t()}),r.postMessage({key:e,tris:a.tris,lo:{x:a.lo.x,y:a.lo.y,z:a.lo.z},hi:{x:a.hi.x,y:a.hi.y,z:a.hi.z}},[a.tris.buffer])}):void j.set(e,ie)})).then(()=>void 0),pe.set(e,n),n}var P,he=()=>void F();function F(){if(P)return P;let e=t.tileSize,n=7,r=()=>((n=n*16807%0x7fffffff)-1)/0x7ffffffe,i=t=>{let n=Float32Array.from({length:t*t},r),i=(e,r)=>n[r%t*t+e%t];return(n,r)=>{let a=n/e*t,o=r/e*t,s=Math.floor(a),c=Math.floor(o),l=e=>e*e*(3-2*e),u=l(a-s),d=l(o-c);return(i(s,c)*(1-u)+i(s+1,c)*u)*(1-d)+(i(s,c+1)*(1-u)+i(s+1,c+1)*u)*d}},a=[i(4),i(9),i(21),i(50)],s=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let i=(t*e+n)*4;s[i+1]=255*(a[0](n,t)*.4+a[1](n,t)*.28+a[2](n,t)*.2+a[3](n,t)*.12),s[i+2]=255*r(),s[i+3]=255}for(let n=0;n<t.scratches;n++){let t=(r()-.5)*1.1+(r()<.2?Math.PI/2:0),n=e*(.04+.3*r()*r()),i=90+165*r(),a=r()*e,o=r()*e;for(let r=0;r<n;r++){let c=(Math.floor(o)%e*e+Math.floor(a)%e)*4;s[c]=Math.max(s[c],i*Math.sin(Math.PI*(r+.5)/n)),a=(a+Math.cos(t)+e)%e,o=(o+Math.sin(t)+e)%e}}return P=new c(s,e,e,p),P.wrapS=P.wrapT=o,P.magFilter=g,P.minFilter=x,P.generateMipmaps=!0,P.anisotropy=4,P.needsUpdate=!0,P}var ge=[[/checker/,4,560,42e-5],[/wood/,5,1,22e-5],[/knurl/,4,720,5e-4],[/grip/,3,26,45e-5],[/polymer|tan|olive|rubber/,1,22,16e-5],[/steel|nickel|blued/,2,12,6e-5],[/metal|parker|grey/,1,30,8e-5]];function I(e,n){e.vertexColors=!1;let r=e.name.includes(`wood`),[,i,a,o]=n===`color`&&ge.find(([t])=>t.test(e.name))||[null,0,1,0],s=e=>e.toFixed(6),c={1:`texture2D(uWearTile, q * ${s(a)}).b * 0.6 + texture2D(uWearTile, q * ${s(a*.43)}).b * 0.4`,2:`texture2D(uWearTile, vec2(q.x * ${s(a*.12)}, q.y * ${s(a*2)})).g`,3:`smoothstep(0.35, 0.65, texture2D(uWearTile, q * ${s(a)}).g)`,4:`1.0 - max(abs(fract((q.x + q.y) * ${s(a)}) - 0.5), abs(fract((q.x - q.y) * ${s(a)}) - 0.5)) * 2.0`,5:`texture2D(uWearTile, vec2(q.x * 1.6, q.y * 21.0)).g * 0.7 + texture2D(uWearTile, vec2(q.x * 5.0, q.y * 60.0)).g * 0.3`}[i];return e.onBeforeCompile=e=>{e.uniforms.uWearTile={value:F()},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${n===`color`?`attribute vec4 color;`:``}\nvarying vec3 vWp;\nvarying vec3 vWn;\nvarying float vEdge;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvWp = position * length(modelMatrix[0].xyz);\nvWn = normal;\nvEdge = ${n===`color`?`color.r`:`uv.y`};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
          vec4 wFine = texture2D(uWearTile, wq * ${t.fineScale.toFixed(1)});
          vec4 wBroad = texture2D(uWearTile, wq * ${t.broadScale.toFixed(1)} + 0.37);
          float wMetal = step(0.5, metalnessFactor);
          float wPatch = smoothstep(0.42, 0.62, wBroad.g);
          wBare = clamp(vEdge * (0.25 + 0.75 * smoothstep(0.36, 0.58, wFine.g)) * ${t.edge.toFixed(2)}
            + wFine.r * wPatch * ${t.scratch.toFixed(2)}, 0.0, 1.0);
          ${r?`float wGrain = texture2D(uWearTile, vec2(wq.x * 1.3, wq.y * 17.0)).g;
          diffuseColor.rgb *= mix(0.45, 1.5, smoothstep(0.25, 0.75, wGrain));`:``}
          diffuseColor.rgb *= 0.8 + 0.4 * wBroad.g;
          diffuseColor.rgb *= mix(1.0 - ${t.stipple.toFixed(2)} + 2.0 * ${t.stipple.toFixed(2)} * wFine.b, 1.0, wMetal);
          #ifdef USE_AOMAP
            // recesses stay dark and dusty, and nothing rubs them bright
            float wOpen = texture2D(aoMap, vAoMapUv).r;
            wBare *= smoothstep(0.35, 0.8, wOpen);
            diffuseColor.rgb *= mix(${t.recess.toFixed(2)}, 1.0, wOpen);
            roughnessFactor += (1.0 - wOpen) * 0.25;
          #endif
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 1.7 + 0.025, vec3(${t.bareMetal.join(`,`)}), wMetal), wBare);
          roughnessFactor = clamp(roughnessFactor + (wBroad.g - 0.5) * ${t.smudge.toFixed(2)} - wBare * wMetal * 0.08, 0.12, 1.0);
        }`),c&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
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
        }`))},e.customProgramCacheKey=()=>`weapon-wear-${n}-${r}-${i}-${a}`,e}var _e=new Set([`shotgun`,`sniper`,`pistol`]),ve=E.weapons,L=64,R=new Uint8Array(256),z=new Uint8Array(256),ye=new Uint8Array(256),B=(e,t)=>{let n=new c(e,L,1,p);return n.magFilter=n.minFilter=l,n.generateMipmaps=!1,t&&(n.colorSpace=s),n.needsUpdate=!0,n},V=B(R,!0),H=B(z,!1),U=B(ye,!0),W=I(new b({name:`held_palette`,map:V,roughnessMap:H,metalnessMap:H,emissiveMap:U,emissive:0xffffff,roughness:1,metalness:1}),`uv`),be=I(new b({name:`held_palette_ghost`,map:V,roughnessMap:H,metalnessMap:H,emissiveMap:U,emissive:0xffffff,roughness:1,metalness:1,transparent:!0,depthWrite:!1,opacity:.5}),`uv`),G=new Map;function xe(e){let t=G.get(e.name);if(t!==void 0)return t;if(G.size>=L)return null;t=G.size,G.set(e.name,t);let n=e.color.clone().convertLinearToSRGB();R.set([n.r*255,n.g*255,n.b*255,255],t*4),z.set([255,e.roughness*255,e.metalness*255,255],t*4);let r=e.emissive.clone().multiplyScalar(Math.min(1,e.emissiveIntensity/8)).convertLinearToSRGB();return ye.set([r.r*255,r.g*255,r.b*255,255],t*4),V.needsUpdate=H.needsUpdate=U.needsUpdate=!0,t}W.emissiveIntensity=8;var Se=new Map,K=new a,q=new d,J=new m;function Ce(e,t){e.updateMatrixWorld(!0);let n=e.getObjectByName(`${t}_mag`),r=e.getObjectByName(`${t}_body`)??e,i=[n,_e.has(ve[t]?.class??``)?e.getObjectByName(`${t}_bolt`):void 0,e.getObjectByName(`${t}_cover`)],o=new Map;e.traverse(e=>{let t=e;if(!t.isMesh||t.isSkinnedMesh)return;let n=t.material;if(!n.isMeshStandardMaterial||n.transparent||n.map||n.normalMap||t.name.endsWith(`_flash`))return;let a=r;for(let e=t;e;e=e.parent)i.includes(e)&&(a=e);let s=o.get(a)??[];s.push(t),o.set(a,s)});let s=0;for(let[e,n]of o){if(n.length<2)continue;let r=n.filter(e=>xe(e.material)!==null),i=`${t}/${e.name}`,o=Se.get(i),c=t=>{for(let e of r)e.removeFromParent();let n=new T(t,W);n.name=`${e.name}_merged`,n.castShadow=!0,e.add(n),s+=r.length-1};if(o){c(o);continue}let l=0;for(let e of r)l+=e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count;let u=(e,t)=>!!e&&e.itemSize>2&&e.getZ(t)>.5,d=new Float32Array(l*3),f=new Float32Array(l*3),p=new Float32Array(l*2),m=new a().copy(e.matrixWorld).invert(),h=0;for(let e of r){K.multiplyMatrices(m,e.matrixWorld),q.getNormalMatrix(K);let t=(xe(e.material)+.5)/L,n=e.geometry,r=n.getAttribute(`position`),i=n.getAttribute(`normal`),a=n.getAttribute(`color`),o=n.index,s=o?o.count:r.count;for(let e=0;e<s;e++){let n=o?o.getX(e):e;u(a,n)||(J.fromBufferAttribute(r,n).applyMatrix4(K),d.set([J.x,J.y,J.z],h*3),i?J.fromBufferAttribute(i,n).applyMatrix3(q).normalize():J.set(0,1,0),f.set([J.x,J.y,J.z],h*3),p.set([t,a?a.getX(n):0],h*2),h++)}}let g=new _;g.setAttribute(`position`,new v(d.slice(0,h*3),3)),g.setAttribute(`normal`,new v(f.slice(0,h*3),3)),g.setAttribute(`uv`,new v(p.slice(0,h*2),2)),g.computeBoundingSphere(),Se.set(i,g),c(g)}return s}var we=[.012,.07],Te=new Map;function Ee(e,t){let n=e.getObjectByName(`${t}_body`)??e,r=Te.get(t);if(r===void 0){let i=[];e.traverse(e=>void(e.name.endsWith(`_merged`)&&i.push(e))),r=i.length?De(i,n):null,Te.set(t,r)}if(!r)return null;let i=new T(r,W);return i.name=`${t}_far`,i.visible=!1,n.add(i),i}function De(e,t){t.updateWorldMatrix(!0,!0);let n=new a().copy(t.matrixWorld).invert(),r=[],i=[],o=[],s=new m(1/0,1/0,1/0),c=new m(-1/0,-1/0,-1/0);for(let t of e){K.multiplyMatrices(n,t.matrixWorld),q.getNormalMatrix(K);let e=t.geometry.getAttribute(`position`),a=t.geometry.getAttribute(`normal`),l=t.geometry.getAttribute(`uv`);for(let t=0;t<e.count;t++)J.fromBufferAttribute(e,t).applyMatrix4(K),s.min(J),c.max(J),r.push(J.x,J.y,J.z),J.fromBufferAttribute(a,t).applyMatrix3(q).normalize(),i.push(J.x,J.y,J.z),o.push(l.getX(t),l.getY(t))}let l=c.clone().sub(s).toArray(),u=l.indexOf(Math.max(...l)),d=l.map((e,t)=>t===u?we[1]:we[0]),f=new Map,p=[];for(let e=0;e<r.length;e+=3){let t=[0,1,2].map(t=>Math.floor((r[e+t]-s.getComponent(t))/d[t])).join(),n=f.get(t);n||f.set(t,n={id:f.size,x:0,y:0,z:0,n:0}),n.x+=r[e],n.y+=r[e+1],n.z+=r[e+2],n.n++,p.push(n)}let h=new Set,g=[],y=[],b=[];for(let e=0;e<p.length;e+=3){let[t,n,r]=[p[e],p[e+1],p[e+2]];if(t===n||n===r||t===r)continue;let a=[t.id,n.id,r.id].sort((e,t)=>e-t).join();if(!h.has(a)){h.add(a);for(let[a,s]of[t,n,r].entries())g.push(s.x/s.n,s.y/s.n,s.z/s.n),y.push(i[(e+a)*3],i[(e+a)*3+1],i[(e+a)*3+2]),b.push(o[(e+a)*2],o[(e+a)*2+1])}}let x=new _;return x.setAttribute(`position`,new v(new Float32Array(g),3)),x.setAttribute(`normal`,new v(new Float32Array(y),3)),x.setAttribute(`uv`,new v(new Float32Array(b),2)),x.computeBoundingSphere(),x}var Oe=new WeakMap;function ke(e,t,n){let r=Oe.get(e);if(r)return r;r=new _,r.name=e.name,r.setIndex(e.index);for(let t of e.groups)r.addGroup(t.start,t.count,t.materialIndex);for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);let i=e.getAttribute(`position`),a=new v(new Float32Array(i.count*3),3),o=new m,s=new m,c=new m;for(let e=0;e<a.count;e++)a.setXYZ(e,i.getX(e),i.getY(e),i.getZ(e));for(let[r,l]of Object.entries(n)){let n=e.morphAttributes.position?.[t[r]];if(n)for(let t=0;t<a.count;t++)s.fromBufferAttribute(n,t),e.morphTargetsRelative||s.sub(c.fromBufferAttribute(i,t)),o.fromBufferAttribute(a,t).addScaledVector(s,l),a.setXYZ(t,o.x,o.y,o.z)}return r.setAttribute(`position`,a),Oe.set(e,r),r}var Y=e=>C.gltf(D.base+e),X=`uniform float uCut;
varying vec3 vWorldCut;`,Ae=`vWorldCut = (modelMatrix * vec4(transformed, 1.0)).xyz;`,je=`#include <clipping_planes_fragment>
  float cutAt = uCut + 0.025 * sin(vWorldCut.x * 37.0 + vWorldCut.z * 41.0 + vWorldCut.y * 23.0);
  if (vWorldCut.y < cutAt) discard;`,Me=`totalEmissiveRadiance += vec3(0.55, 0.8, 1.6) * (1.0 - smoothstep(0.0, 0.07, vWorldCut.y - cutAt)) * step(-50.0, uCut);`,Z=`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );`,Ne=e.lights_physical_pars_fragment.replace(Z,`${Z}
  if (vMask.b > 0.0) {
    float nl = dot( geometryNormal, directLight.direction );
    vec3 wrap = max( (vec3( nl ) + uSkinWrap) / (1.0 + uSkinWrap), 0.0 ) - dotNL;
    reflectedLight.directDiffuse += vMask.b * max( wrap, 0.0 ) * directLight.color * BRDF_Lambert( material.diffuseColor );
  }`),Pe=`float charHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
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
    vec2 w = uv * ${k.detail.weave.toFixed(1)} * 6.2831853;
    h += 0.5 * sin(w.x + w.y) * (0.75 + 0.25 * sin(w.x - w.y)) * show.y;
  }
  return h;
}
`,Q=k.detail,Fe=new WeakSet;function Ie(e,t){for(let n of[e.map,e.normalMap,e.roughnessMap,e.metalnessMap])n&&!Fe.has(n)&&(Fe.add(n),n.anisotropy=t,n.needsUpdate=!0)}var Le=`if (uRim.r + uRim.g + uRim.b > 0.0) {
  float away = smoothstep(6.0, 45.0, length(vViewPosition));
  float edge = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), mix(2.2, 1.2, away));
  totalEmissiveRadiance += uRim * (edge * mix(0.95, 1.1, away) + mix(0.03, 0.14, away)) + diffuseColor.rgb * 0.3;
}
`;function $(e,t,n=k.glowStrength,i={value:new m},a={value:new m(-100,0,0)},o={value:-100},s={value:new m}){let c=e.clone();return c.vertexColors=!1,Ie(c,r().characters.lowFiles?Q.anisotropyLow:Q.anisotropy),c.normalMap&&c.normalScale.multiplyScalar(Q.folds),c.onBeforeCompile=e=>{e.uniforms.uTeamTint=t,e.uniforms.uFlash=i,e.uniforms.uRim=s,e.uniforms.uWetLine=a,e.uniforms.uCut=o,e.uniforms.uGlow={value:n},e.uniforms.uTintBright={value:k.tintBrightness},e.uniforms.uSkinWrap={value:new m(...k.skinWrap)},e.uniforms.uDetail={value:new w(Q.skin,Q.cloth,Q.fuzz,Q.gloss)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 color;
varying vec3 vMask;
varying float vWorldY;
`+X).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMask = color.rgb;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWorldY = (modelMatrix * vec4(transformed, 1.0)).y;
`+Ae),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
`+Pe+X).replace(`#include <clipping_planes_fragment>`,je).replace(`#include <lights_physical_pars_fragment>`,Ne).replace(`#include <color_fragment>`,`#include <color_fragment>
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
            show.y = (1.0 - smoothstep(0.1, 0.3, px * ${Q.weave.toFixed(1)})) * (1.0 - smoothstep(0.0025, 0.005, span / ${Q.weave.toFixed(1)}));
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
`+Le+Me)},c.customProgramCacheKey=()=>`char-mask`,c}var Re=e.lights_physical_pars_fragment.replace(Z,`${Z}
  {
    vec3 hv = normalize( directLight.direction + geometryViewDir );
    float nl = dot( geometryNormal, directLight.direction );
    vec2 th = vec2( dot( normalize( hairT + geometryNormal * ( hairShift - 0.12 ) ), hv ), dot( normalize( hairT + geometryNormal * ( hairShift + 0.16 ) ), hv ) );
    vec2 lobe = pow( sqrt( max( vec2( 1.0 ) - th * th, 0.0 ) ), uHairShine.zw ) * uHairShine.xy * hairGloss;
    vec3 lit = directLight.color * saturate( nl * 0.75 + 0.25 );
    reflectedLight.directSpecular += lit * ( vec3( lobe.x ) + lobe.y * hairTint );
    reflectedLight.directDiffuse += directLight.color * ( saturate( ( nl + 0.35 ) / 1.35 ) * 0.9 - dotNL ) * BRDF_Lambert( material.diffuseColor );
  }`).replace(`reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;`,``);function ze(e,t=!1,n={value:-100}){let r=e.clone();return r.vertexColors=!1,r.transparent=t,r.alphaTest=t?k.hairFringeAlpha:k.hairAlphaTest,r.side=2,r.depthWrite=!t,r.onBeforeCompile=e=>{e.uniforms.uHairShine={value:new w(...k.hairShine)},e.uniforms.uCut=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+X).replace(`#include <project_vertex>`,`#include <project_vertex>
`+Ae),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uHairShine;
vec3 hairT;
vec3 hairTint;
float hairShift;
float hairGloss;
`+X).replace(`#include <clipping_planes_fragment>`,je),r.map&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,Re).replace(`#include <alphatest_fragment>`,`{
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
        reflectedLight.indirectSpecular *= ${k.hairSpecular.toFixed(2)};`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+Me))},r.customProgramCacheKey=()=>`char-hair${t?`-fringe`:``}`,r}var Be=new Map;function Ve(e,t){let n=e[0],r=n.skeleton.bones,i=e.map(e=>e.skeleton.bones.map(e=>r.indexOf(e)));if(i.some(e=>e.includes(-1)))return null;let o=[],s=new a;for(let[t,r]of e.entries()){let e=i[t],a=s.copy(n.skeleton.boneInverses[e[0]]).invert().multiply(r.skeleton.boneInverses[0]).clone(),c=1e-4*Math.max(1,...a.elements.map(Math.abs));for(let t=1;t<e.length;t++)if(s.copy(n.skeleton.boneInverses[e[t]]).invert().multiply(r.skeleton.boneInverses[t]).elements.some((e,t)=>Math.abs(e-a.elements[t])>c))return null;o.push(a)}let c=e=>{let t=new S(e,n.material);return t.bind(n.skeleton,n.bindMatrix),t.layers.set(3),t.frustumCulled=!1,t.visible=!1,t},l=Be.get(t);if(l)return c(l);let u=0,d=0;for(let t of e){let e=t.geometry.getAttribute(`position`).count;u+=e,d+=t.geometry.index?t.geometry.index.count:e}let f=new Float32Array(u*3),p=new Uint16Array(u*4),h=new Float32Array(u*4),g=new Uint32Array(d),y=new a,b=new m,x=0,C=0;e.forEach((e,t)=>{let r=e.geometry,a=r.getAttribute(`position`),s=r.getAttribute(`skinIndex`),c=r.getAttribute(`skinWeight`);y.copy(n.bindMatrixInverse).multiply(o[t]).multiply(e.bindMatrix);for(let e=0;e<a.count;e++){b.fromBufferAttribute(a,e).applyMatrix4(y).toArray(f,(x+e)*3);for(let n=0;n<4;n++)p[(x+e)*4+n]=i[t][s.getComponent(e,n)],h[(x+e)*4+n]=c.getComponent(e,n)}if(r.index)for(let e=0;e<r.index.count;e++)g[C++]=x+r.index.getX(e);else for(let e=0;e<a.count;e++)g[C++]=x+e;x+=a.count});let w=new _;return w.setAttribute(`position`,new v(f,3)),w.setAttribute(`normal`,new v(new Int8Array(u*4),4,!0)),w.setAttribute(`skinIndex`,new v(p,4)),w.setAttribute(`skinWeight`,new v(h,4)),w.setIndex(new v(g,1)),Be.set(t,w),c(w)}function He(e){let t=[];e.traverse(e=>void(e.isSkinnedMesh&&t.push(e)));let n=[],r=new a,i=new a;for(let e of t){let t=n.find(t=>{let n=t.skeleton,a=e.skeleton;return n.bones.length!==a.bones.length||n.bones.some((e,t)=>e!==a.bones[t])?!1:(r.copy(n.boneInverses[0]).invert().multiply(a.boneInverses[0]),n.boneInverses.every((e,t)=>(i.copy(e).invert().multiply(a.boneInverses[t]),i.elements.every((e,t)=>Math.abs(e-r.elements[t])<.001))))});t?e.bind(t.skeleton,e.bindMatrix.clone().premultiply(r)):n.push(e)}}async function Ue(e,t=`A`,a={}){let o=r().characters,s=await Y(`${a.low??o.lowFiles?`low/`:``}${e}.glb`),c=y(s.scene);He(c);let l=new u;l.name=`char_${e}`,l.add(c);let d={value:new i(...O[t].tint)},f={value:new m},p={value:new m(-100,0,0)},g={value:-100},_={value:new m},v=te[e].restFace,b=[[],[],[]],x=new Map,S=[],w=[],T=[];c.traverse(e=>{let t=e;if(!t.isMesh)return;let n=/_lod(\d)$/.exec(t.name),r=n?Number(n[1]):0;b[r]?.push(t),t.castShadow=!0,t.frustumCulled=!1;let i=t.material,s=x.get(i);s||x.set(i,s=t.name.includes(`_hair_`)?ze(i,!1,g):$(i,d,k.glowStrength,f,p,g,_)),t.material=s,r===0&&t.morphTargetDictionary&&Object.keys(t.morphTargetDictionary).length&&(a.still?(t.geometry=ke(t.geometry,t.morphTargetDictionary,v),t.morphTargetDictionary=t.morphTargetInfluences=void 0):S.push(t)),o.hairFringe&&r===0&&t.name.includes(`_hair_`)&&w.push(t)});for(let e of w){let t=e.clone(),n=ze([...x].find(([,t])=>t===e.material)[0],!0,g);x.set(new h,n),t.name=`${e.name.replace(`_lod0`,``)}_fringe`,t.material=n,t.bind(e.skeleton,e.bindMatrix),t.morphTargetInfluences=e.morphTargetInfluences,t.frustumCulled=t.castShadow=!1,t.renderOrder=1,e.parent.add(t),T.push(t)}let E=!!r().shadows,D=b.map((t,n)=>{let r=t.filter(e=>!e.name.includes(`_hair_`)),i=E&&n>0&&r.length>1?Ve(r,`${e}:${n}`):null;return i&&(i.name=`${e}_shadow${n}`,r[0].parent.add(i)),i}),A={id:e,root:l,pelvisLen:c.getObjectByName(`pelvis`).position.length(),weaponSocket:c.getObjectByName(`weapon_r`),lod:-1,faceKeys:[...new Set(S.flatMap(e=>Object.keys(e.morphTargetDictionary)))],setTeam(e){d.value.setRGB(...O[e].tint)},setWet(e,t){p.value.set(e,t,0)},setCut(e){g.value=e},setFlash(e,t,n){f.value.set(e,t,n)},setRim(e,t,n){_.value.set(e,t,n)},setLod(e){if(e===A.lod)return;A.lod=e;for(let t of T)t.visible=e===0;let t=e<b.length-1&&b[e+1]?.length?e+1:e;b.forEach((r,i)=>r.forEach(r=>{let a=r.name.includes(`_hair_`),o=!a&&i!==e&&!!D[i];r.visible=i===e||i===t&&!o,r.layers.set(i===e?0:3),r.castShadow=i===t&&!o&&e<=(a?n.characterHairShadowMaxLod:n.characterBodyShadowMaxLod)})),D.forEach((r,i)=>r&&(r.visible=r.castShadow=i===t&&i!==e&&e<=n.characterBodyShadowMaxLod))},updateLod(e){let t=0;(C.manifest?.lods.characters.distances??ee.distances).forEach((n,r)=>{e>=n&&(t=r)}),A.setLod(t)},setFace(e,t){for(let n of S){let r=n.morphTargetDictionary[e];r!==void 0&&(n.morphTargetInfluences[r]=Math.min(1,t+(v[e]??0)))}},dispose(){x.forEach(e=>e.dispose()),l.removeFromParent()}};for(let e of Object.keys(v))A.setFace(e,0);return A.setLod(0),A}var We=new WeakSet;async function Ge(){let e=[];for(let t of[D.weapons,D.items])for(let n of(await Y(t)).scene.children)n.name&&e.push(n.name);return e}async function Ke(e){for(let t of[D.weapons,D.items]){let n=await Y(t),i=n.scene.getObjectByName(e);if(i&&i.parent===n.scene){let n=y(i);return n.quaternion.identity(),n.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=!0;let e=t.material;e.name===`w_reflex`||e.name===`w_glass`?(e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0,t.renderOrder=1,t.castShadow=!1):e.transparent||e.map||We.has(e)||We.add(I(e,`color`))}e.name.endsWith(`_flash`)&&(e.visible=!1)}),n.userData.held=!0,e===`barricade_steel`&&r().characters.lowFiles&&Ce(n,e),t===D.weapons&&await me(e,n),n.position.lengthSq()>0?new u().add(n):n}}}async function qe(e,t=`A`){let n=await Y(`${D.viewmodel}${e}.glb`),r=y(n.scene),a=new u;a.name=`viewmodel`,a.add(r);let o={value:new i(...O[t].tint)},s={value:new m};r.traverse(e=>{let t=e;t.isMesh&&(t.frustumCulled=!1,t.material=$(t.material,o,k.fpGlowStrength,s))});let c=r.getObjectByName(`fp_eye`),l=new f().setFromAxisAngle(new m(0,1,0),Math.PI),d=new m;return{root:a,rig:r,pelvisLen:r.getObjectByName(`pelvis`).position.length(),weaponSocket:r.getObjectByName(`weapon_r`),setTeam(e){o.value.setRGB(...O[e].tint)},setFlash(e,t,n){s.value.set(e,t,n)},place(e){a.position.set(0,0,0),a.quaternion.identity(),a.updateMatrixWorld(!0),c.getWorldPosition(d),e.getWorldQuaternion(a.quaternion).multiply(l),e.getWorldPosition(a.position).sub(d.applyQuaternion(a.quaternion)),a.updateMatrixWorld(!0)}}}export{be as a,Ce as c,ae as d,oe as f,qe as i,he as l,Ue as n,W as o,Ke as r,Ee as s,Ge as t,se as u};