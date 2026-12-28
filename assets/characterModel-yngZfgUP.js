import{B as e,F as t,W as n,s as r}from"./graphics-DxXuBpNO.js";import{C as i,Ct as a,Fn as o,Hn as s,M as c,N as l,Nt as u,Q as d,St as f,Wt as p,Zt as m,_r as h,bt as g,ft as _,g as v,h as y,i as b,jt as x,pt as S,qn as C,t as w,vr as T,wt as ee}from"./assets-GP1_kJDo.js";import{n as E}from"./index-yFFOiLud.js";import{a as te,i as D,l as O,s as k,t as ne}from"./characters-DtLfYWx8.js";var A=.004;function re(e,t,n){let r=Math.ceil((n.x-t.x)/A),i=Math.ceil((n.y-t.y)/A),a=Math.ceil((n.z-t.z)/A),o=r,s=r*i,c=r*i*a,l=new Int8Array(c).fill(120),u=(e,n,r)=>{l[+Math.floor((e-t.x)/A)+Math.floor((n-t.y)/A)*o+Math.floor((r-t.z)/A)*s]=0},d=A/3;for(let t=0;t<e.length;t+=9){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3]-n,o=e[t+4]-r,s=e[t+5]-i,c=e[t+6]-n,l=e[t+7]-r,f=e[t+8]-i,p=Math.max(1,Math.ceil(Math.hypot(a,o,s)/d)),m=Math.max(1,Math.ceil(Math.hypot(c,l,f)/d));for(let e=0;e<=p;e++){let t=e/p,d=Math.floor((1-t)*m+1e-6);for(let e=0;e<=d;e++){let d=e/m;u(n+a*t+c*d,r+o*t+l*d,i+s*t+f*d)}u(n+a*t+c*(1-t),r+o*t+l*(1-t),i+s*t+f*(1-t))}}let f=new Uint8Array(c),p=new Int32Array(c),m=0;for(p[m++]=0,f[0]=1;m;){let e=p[--m],t=e%r,n=Math.floor(e/r)%i,c=Math.floor(e/s),u=e=>{!f[e]&&l[e]&&(f[e]=1,p[m++]=e)};t>0&&u(e-1),t<r-1&&u(e+1),n>0&&u(e-o),n<i-1&&u(e+o),c>0&&u(e-s),c<a-1&&u(e+s)}let h=[],g=[];for(let e=-1;e<=0;e++)for(let t=-1;t<=+!!e;t++)for(let n=-1;n<=(e||t?1:-1);n++)h.push(n+t*o+e*s),g.push(2+Math.abs(n)+Math.abs(t)+Math.abs(e));let _=(e,t)=>{let n=l[e];if(!(n<=3)){for(let r=0;r<13;r++){let i=l[e+t*h[r]]+g[r];i<n&&(n=i)}l[e]=n}};for(let e=1;e<a-1;e++)for(let t=1;t<i-1;t++)for(let n=1,i=1+t*o+e*s;n<r-1;n++,i++)_(i,1);for(let e=a-2;e>0;e--)for(let t=i-2;t>0;t--)for(let n=r-2,i=n+t*o+e*s;n>0;n--,i--)_(i,-1);let v=new Uint8Array(c),y=new Uint8Array(c),b=[r,i,a],x=[1,o,s],S=[t.x,t.y,t.z];for(let t=0;t<3;t++){let n=(t+1)%3,r=(t+2)%3;y.fill(0);for(let i=0;i<e.length;i+=9){let a=e[i+n],o=e[i+r],s=e[i+t],c=e[i+3+n],l=e[i+3+r],u=e[i+3+t],d=e[i+6+n],f=e[i+6+r],p=e[i+6+t],m=(c-a)*(f-o)-(l-o)*(d-a);if(Math.abs(m)<1e-12)continue;let h=Math.max(0,Math.floor((Math.min(a,c,d)-S[n])/A-.5)),g=Math.min(b[n]-1,Math.ceil((Math.max(a,c,d)-S[n])/A-.5)),_=Math.max(0,Math.floor((Math.min(o,l,f)-S[r])/A-.5)),v=Math.min(b[r]-1,Math.ceil((Math.max(o,l,f)-S[r])/A-.5));for(let e=_;e<=v;e++){let i=S[r]+(e+.5291)*A;for(let _=h;_<=g;_++){let h=S[n]+(_+.5137)*A,g=((h-a)*(f-o)-(i-o)*(d-a))/m,v=((c-a)*(i-o)-(l-o)*(h-a))/m;if(g<0||v<0||g+v>1)continue;let C=Math.ceil((s+(u-s)*g+(p-s)*v-S[t])/A-.5);C<b[t]&&(y[Math.max(0,C)*x[t]+_*x[n]+e*x[r]]^=1)}}}for(let e=0;e<b[r];e++)for(let i=0;i<b[n];i++){let a=i*x[n]+e*x[r],o=0;for(let e=0;e<b[t];e++,a+=x[t])o^=y[a],v[a]+=o}}for(let e=0;e<c;e++)(!f[e]||v[e]>=2)&&(l[e]=-l[e]);return{d:l,nx:r,ny:i,nz:a}}var ie=A/3,j=new Map,ae={distance:()=>1};function oe(e,t,n){let r=j.get(e);return r||j.set(e,r=fe(t,t,n)),r}function se(e,t,n){let r=j.get(e);return r||j.set(e,r=fe(t,n,[])),r}var ce=[`mag`,`bolt`,`cover`],le=(e,t)=>ce.map(n=>t.getObjectByName(`${e}_${n}`)).filter(e=>!!e);function ue(e,t,n){e.updateWorldMatrix(!0,!0);let r=new a().copy(e.matrixWorld).invert(),i=[],o=new h(1/0,1/0,1/0),s=new h(-1/0,-1/0,-1/0),c=new h,l=new a;return t.traverse(e=>{let a=e.geometry;if(!e.isMesh||!a||!e.visible||e.name.endsWith(`_flash`))return;for(let r=e;r&&r!==t;r=r.parent)if(n.includes(r))return;let u=a.getAttribute(`position`),d=a.getIndex();if(!u)return;l.multiplyMatrices(r,e.matrixWorld);let f=d?d.count:u.count;for(let e=0;e<f;e++)c.fromBufferAttribute(u,d?d.getX(e):e).applyMatrix4(l),i.push(c.x,c.y,c.z),o.min(c),s.max(c)}),i.length<9?null:(o.addScalar(-4*A),s.addScalar(4*A),{tris:Float32Array.from(i),lo:o,hi:s})}function de(e,t){let{d:n,nx:r,ny:i,nz:a}=e,o=r,s=r*i,c=(e,c,l)=>{let u=Math.min(r-1.001,Math.max(0,(e-t.x)/A-.5)),d=Math.min(i-1.001,Math.max(0,(c-t.y)/A-.5)),f=Math.min(a-1.001,Math.max(0,(l-t.z)/A-.5)),p=Math.floor(u),m=Math.floor(d),h=Math.floor(f),g=u-p,_=d-m,v=f-h,y=p+m*o+h*s,b=(e,t,n)=>e+(t-e)*n;return ie*b(b(b(n[y],n[y+1],g),b(n[y+o],n[y+o+1],g),_),b(b(n[y+s],n[y+s+1],g),b(n[y+s+o],n[y+s+o+1],g),_),v)};return{distance(e,t){let n=c(e.x,e.y,e.z);return t&&(t.set(c(e.x+A,e.y,e.z)-c(e.x-A,e.y,e.z),c(e.x,e.y+A,e.z)-c(e.x,e.y-A,e.z),c(e.x,e.y,e.z+A)-c(e.x,e.y,e.z-A)),t.lengthSq()<1e-12&&t.set(1,0,0),t.normalize()),n}}}function fe(e,t,n){let r=ue(e,t,n);return r?de(re(r.tris,r.lo,r.hi),r.lo):ae}var M,N=new Map;function pe(){if(M!==void 0)return M;try{M=new Worker(new URL(`/gate-wars/assets/gunGrid.worker-Dnoup1Ni.js`,``+import.meta.url),{type:`module`}),M.onmessage=e=>{N.get(e.data.key)?.(e.data),N.delete(e.data.key)},M.onerror=()=>{M=null;for(let e of N.values())e(null);N.clear()}}catch{M=null}return M}var me=new Map;function he(e,t){let n=me.get(e);if(n)return n;let r=pe();if(!r)return Promise.resolve();let i=le(e,t),a=[[e,t,i],...i.map(t=>[`${e}:${t.name.slice(e.length+1)}`,t,[]])];return n=Promise.all(a.map(([e,n,i])=>{if(j.has(e))return;let a=ue(t,n,i);return a?new Promise(t=>{N.set(e,n=>{n&&!j.has(e)&&j.set(e,de(n,a.lo)),t()}),r.postMessage({key:e,tris:a.tris,lo:{x:a.lo.x,y:a.lo.y,z:a.lo.z},hi:{x:a.hi.x,y:a.hi.y,z:a.hi.z}},[a.tris.buffer])}):void j.set(e,ae)})).then(()=>void 0),me.set(e,n),n}var P=[`polymer`,`grip`,`metal`,`steel`,`knurl`,`wood`,`checker`,`paint`],ge={polymer:{metres:.05,depth:22e-5},grip:{metres:.032,depth:7e-4},metal:{metres:.07,depth:1e-4},steel:{metres:.045,depth:6e-5},knurl:{metres:.014,depth:45e-5},wood:{metres:.16,depth:6e-4},checker:{metres:.024,depth:6e-4},paint:{metres:.09,depth:22e-5}},F=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function _e(e){let t=e;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function I(e,t,n=t){let r=Float32Array.from({length:t*n},e);return(e,i)=>{let a=e*t,o=i*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(s%t+t)%t,m=(p+1)%t,h=(c%n+n)%n*t,g=((c%n+n)%n+1)%n*t;return(r[h+p]*(1-d)+r[h+m]*d)*(1-f)+(r[g+p]*(1-d)+r[g+m]*d)*f}}function L(e,t){let n=Float32Array.from({length:t*t},e),r=Float32Array.from({length:t*t},e);return(e,i)=>{let a=e*t,o=i*t,s=Math.floor(a),c=Math.floor(o),l=9;for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let u=((c+e)%t+t)%t*t+((s+i)%t+t)%t,d=s+i+.15+.7*n[u]-a,f=c+e+.15+.7*r[u]-o;l=Math.min(l,d*d+f*f)}return Math.sqrt(l)}}var ve=(e,t)=>(n,r)=>{let i=Math.abs((n+r)*e%1-.5)*2,a=Math.abs((n-r+1)*e%1-.5)*2;return Math.min(1,(1-Math.max(i,a))/(1-t))};function ye(e){let t=_e(101+P.indexOf(e)*977),n=I(t,3),r=I(t,9),i=I(t,70),a=I(t,170);switch(e){case`polymer`:{let e=L(t,44),i=L(t,90);return(t,o)=>{let s=F(.16,.5,e(t,o))*.65+F(.1,.55,i(t,o))*.35,c=F(.52,.8,n(t,o)*.6+r(t,o)*.4);return[s*(1-.55*c),.62-.34*c+.12*(.5-s),.4+.2*s+.12*(a(t,o)-.5)+.08*c]}}case`grip`:return(e,t)=>{let n=t*9*2,o=Math.floor(n),s=e*9+(o%2?.5:0),c=(s-Math.floor(s)-.5)*1.15,l=(n-o-.5)*.62,u=F(.46,.24,Math.hypot(c,l));return[u*(.9+.1*i(e,t)),.68-.24*u*r(e,t),.3+.26*u+.1*(a(e,t)-.5)]};case`metal`:{let e=L(t,110),a=I(t,5,150);return(t,o)=>{let s=e(t,o),c=F(.25,.85,n(t,o)*.5+r(t,o)*.5);return[.55*(1-s)+.25*i(t,o)+.2*a(t,o),.56-.2*c+.22*(s-.4)+.1*(a(t,o)-.5),.5+.18*(.45-s)+.08*(r(t,o)-.5)]}}case`steel`:{let e=I(t,4,230),i=I(t,3,90);return(t,a)=>{let o=e(t,a),s=F(.7,.86,i(t,a)),c=F(.5,.74,n(t,a)*.5+r(t,a)*.5);return[o*.6+.4*(1-s),.44+.18*(o-.5)+.14*s+.18*c,.52+.1*(o-.5)-.07*s-.04*c]}}case`knurl`:{let e=ve(7,.12);return(t,n)=>{let r=e(t,n);return[r,.66-.3*r,.22+.42*r]}}case`wood`:{let e=I(t,2,3),n=I(t,3,5),i=I(t,16,190),a=I(t,2,24),o=I(t,8,120);return(t,s)=>{let c=s*7+(e(t,s)-.5)*2.6+(n(t,s)-.5)*.8,l=c-Math.floor(c),u=F(.55,.92,l)*(1-F(.92,1,l)),d=F(.78,.96,i(t,s))*(.4+.6*(1-u)),f=F(.5,.85,a(t,s));return[.7-.45*d+.15*u+.2*o(t,s),.46+.3*d-.1*u+.14*(r(t,s)-.5),.62-.26*u-.16*d-.16*f+.2*(o(t,s)-.5)]}}case`checker`:{let e=ve(6,.25),n=I(t,6,90);return(t,r)=>{let i=e(t,r);return[i,.66-.26*i,.2+.36*i+.12*(n(t,r)-.5)]}}case`paint`:{let e=L(t,34),i=I(t,26),o=I(t,84);return(t,s)=>{let c=F(.735,.775,i(t,s)*.62+o(t,s)*.24+n(t,s)*.14),l=F(0,.8,e(t,s));return[(.8+.2*(1-l))*(1-c),.5+.08*(l-.5)+.3*c+.22*(r(t,s)-.5),.52+.1*(n(t,s)-.5)+.09*(a(t,s)-.5)-.3*c]}}}}function be(e){let t=new Uint8Array(e*e*4*P.length),n=new Float32Array(e*e),r=e=>Math.round(Math.min(1,Math.max(0,e))*255);return P.forEach((i,a)=>{let o=ye(i),s=a*e*e*4;for(let i=0;i<e;i++)for(let a=0;a<e;a++){let c=i*e+a,[l,u,d]=o(a/e,i/e);n[c]=l,t[s+c*4+2]=r(u),t[s+c*4+3]=r(d)}let{metres:c,depth:l}=ge[i],u=l*e/(2*c);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*e+a,c=i*e,l=(i+1)%e*e,d=(i+e-1)%e*e,f=(n[c+(a+1)%e]-n[c+(a+e-1)%e])*u,p=(n[l+a]-n[d+a])*u,m=1/Math.hypot(f,p,1);t[s+o*4]=r(.5-.5*f*m),t[s+o*4+1]=r(.5-.5*p*m)}}),t}var R,z,B,xe,Se=()=>r().characters.lowFiles?e.mapSizeLow:e.mapSize;function Ce(){return xe??=new Promise(e=>{try{let t=new Worker(new URL(`/gate-wars/assets/gunPixels.worker-BoOqsHM3.js`,``+import.meta.url),{type:`module`}),n=n=>{B=n,t.terminate(),e()};t.onmessage=e=>n(e.data),t.onerror=()=>n(),t.postMessage(Se())}catch{e()}}).then(()=>void Te())}function we(){if(z)return z;let e=Se();return z=new c(B??be(e),e,e,P.length),B=void 0,z.wrapS=z.wrapT=o,z.magFilter=_,z.minFilter=S,z.generateMipmaps=!0,z.anisotropy=r().anisotropy,z.needsUpdate=!0,z}function Te(){if(R)return R;let t=e.tileSize,n=7,r=()=>((n=n*16807%0x7fffffff)-1)/0x7ffffffe,i=e=>{let n=Float32Array.from({length:e*e},r),i=(t,r)=>n[r%e*e+t%e];return(n,r)=>{let a=n/t*e,o=r/t*e,s=Math.floor(a),c=Math.floor(o),l=e=>e*e*(3-2*e),u=l(a-s),d=l(o-c);return(i(s,c)*(1-u)+i(s+1,c)*u)*(1-d)+(i(s,c+1)*(1-u)+i(s+1,c+1)*u)*d}},a=[i(4),i(9),i(21),i(50)],s=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=(e*t+n)*4;s[i+1]=255*(a[0](n,e)*.4+a[1](n,e)*.28+a[2](n,e)*.2+a[3](n,e)*.12),s[i+2]=255*r(),s[i+3]=255}for(let n=0;n<e.scratches;n++){let e=(r()-.5)*1.1+(r()<.2?Math.PI/2:0),n=t*(.04+.3*r()*r()),i=90+165*r(),a=r()*t,o=r()*t;for(let r=0;r<n;r++){let c=(Math.floor(o)%t*t+Math.floor(a)%t)*4;s[c]=Math.max(s[c],i*Math.sin(Math.PI*(r+.5)/n)),a=(a+Math.cos(e)+t)%t,o=(o+Math.sin(e)+t)%t}}return R=new l(s,t,t,m),R.wrapS=R.wrapT=o,R.magFilter=_,R.minFilter=S,R.generateMipmaps=!0,R.anisotropy=4,R.needsUpdate=!0,R}var Ee=[[/checker/,`checker`],[/wood/,`wood`],[/knurl/,`knurl`],[/grip|rubber/,`grip`],[/polymer|tan|olive/,`polymer`],[/steel|nickel|blued|brass|copper/,`steel`],[/metal|parker|grey/,`metal`],[/teal|white|maroon|red|yellow|blue/,`paint`]],De=/lens|scope|glass|sight/;function Oe(e){if(De.test(e))return null;let t=Ee.find(([t])=>t.test(e));return t?P.indexOf(t[1]):null}function V(t,n){t.vertexColors=!1;let r=n===`color`,i=r?Oe(t.name):-1,a=e=>e.toFixed(6),o=P.map(e=>1/ge[e].metres);return t.onBeforeCompile=t=>{t.uniforms.uWearTile={value:Te()},i!==null&&(t.uniforms.uGunMaps={value:we()}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${r?`attribute vec4 color;`:``}\nvarying vec3 vWp;\nvarying vec3 vWn;\nvarying float vEdge;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvWp = position * length(modelMatrix[0].xyz);\nvWn = normal;\nvEdge = ${r?`color.r`:`uv.y`};`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uWearTile;
        varying vec3 vWp;
        varying vec3 vWn;
        varying float vEdge;
        vec2 wearUv() {
          vec3 wa = abs(vWn);
          return wa.x > wa.y && wa.x > wa.z ? vWp.zy : (wa.y > wa.z ? vWp.zx : vWp.xy);
        }
        ${i===null?``:`
        uniform mat3 normalMatrix;
        uniform mediump sampler2DArray uGunMaps;
        ${r?``:`const float PER_METRE[${o.length}] = float[${o.length}](${o.map(a).join(`, `)});`}
        /** The material here: xyz = how far its relief turns the normal (object space), and its roughness and colour. */
        void gunMaterial(float layer, float per, out vec3 turn, out vec2 look) {
          vec3 p = vWp * per, px = dFdx(p), py = dFdy(p), w = abs(normalize(vWn));
          ${r?`w = pow(w, vec3(6.0)); w /= w.x + w.y + w.z;`:`w = w.x > w.y && w.x > w.z ? vec3(1.0, 0.0, 0.0) : (w.y > w.z ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));`}
          turn = vec3(0.0);
          look = vec2(0.0);
          // u runs along the gun on every side of it
          if (w.x > 0.03) { vec4 t = textureGrad(uGunMaps, vec3(p.zy, layer), px.zy, py.zy); turn.zy += (t.xy * 2.0 - 1.0) * w.x; look += t.zw * w.x; }
          if (w.y > 0.03) { vec4 t = textureGrad(uGunMaps, vec3(p.zx, layer), px.zx, py.zx); turn.zx += (t.xy * 2.0 - 1.0) * w.y; look += t.zw * w.y; }
          if (w.z > 0.03) { vec4 t = textureGrad(uGunMaps, vec3(p.xy, layer), px.xy, py.xy); turn.xy += (t.xy * 2.0 - 1.0) * w.z; look += t.zw * w.z; }
        }`}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        float wBare = 0.0;
        vec3 wTurn = vec3(0.0);
        {
          vec2 wq = wearUv();
          vec4 wFine = texture2D(uWearTile, wq * ${e.fineScale.toFixed(1)});
          vec4 wBroad = texture2D(uWearTile, wq * ${e.broadScale.toFixed(1)} + 0.37);
          float wMetal = step(0.5, metalnessFactor);
          float wPatch = smoothstep(0.42, 0.62, wBroad.g);
          wBare = clamp(vEdge * (0.25 + 0.75 * smoothstep(0.36, 0.58, wFine.g)) * ${e.edge.toFixed(2)}
            + wFine.r * wPatch * ${e.scratch.toFixed(2)}, 0.0, 1.0);
          ${i===null?``:`
          vec2 wLook;
          ${r?`gunMaterial(${i.toFixed(1)}, ${a(o[i])}, wTurn, wLook);`:`int wLayer = int(texture2D(roughnessMap, vRoughnessMapUv).r * 255.0 + 0.5);
          if (wLayer < ${P.length}) {
          gunMaterial(float(wLayer), PER_METRE[wLayer], wTurn, wLook);`}
          diffuseColor.rgb *= max(0.0, 1.0 + (wLook.y - 0.5) * ${e.colour.toFixed(2)});
          roughnessFactor = roughnessFactor + (wLook.x - 0.5) * ${e.roughness.toFixed(2)};
          ${r?``:`}`}`}
          diffuseColor.rgb *= 0.8 + 0.4 * wBroad.g;
          // near-black metal swallows every highlight that would show its texture
          diffuseColor.rgb += wMetal * ${e.metalLift.toFixed(3)} * (1.0 - smoothstep(0.0, 0.3, diffuseColor.g)) * (0.6 + 0.8 * wBroad.g);
          #ifdef USE_AOMAP
            // recesses stay dark and dusty, and nothing rubs them bright
            float wOpen = texture2D(aoMap, vAoMapUv).r;
            wBare *= smoothstep(0.35, 0.8, wOpen);
            float wDust = (1.0 - smoothstep(0.45, 0.95, wOpen)) * smoothstep(0.3, 0.7, wFine.g);
            diffuseColor.rgb = mix(diffuseColor.rgb * mix(${e.recess.toFixed(2)}, 1.0, wOpen), vec3(${e.dustColor.join(`,`)}), wDust * ${e.dust.toFixed(2)});
            metalnessFactor *= 1.0 - wDust * 0.6;
            roughnessFactor += (1.0 - wOpen) * 0.25;
          #endif
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 1.7 + 0.025, vec3(${e.bareMetal.join(`,`)}), wMetal), wBare);
          roughnessFactor = clamp(roughnessFactor + (wBroad.g - 0.5) * ${e.smudge.toFixed(2)} - wBare * wMetal * 0.08, 0.12, 1.0);
        }`),i!==null&&(t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = normalize(normal + (normalMatrix * wTurn) / max(1e-6, length(normalMatrix * normalize(vWn))) * ${e.relief.toFixed(2)} * (1.0 - 0.6 * wBare) * faceDirection);`))},t.customProgramCacheKey=()=>`weapon-surface-${n}-${i}`,t}var ke=new Set([`shotgun`,`sniper`,`pistol`]),Ae=E.weapons,H=64,je=new Uint8Array(256),Me=new Uint8Array(256),Ne=new Uint8Array(256),U=(e,t)=>{let n=new l(e,H,1,m);return n.magFilter=n.minFilter=u,n.generateMipmaps=!1,t&&(n.colorSpace=s),n.needsUpdate=!0,n},Pe=U(je,!0),W=U(Me,!1),Fe=U(Ne,!0),G=V(new x({name:`held_palette`,map:Pe,roughnessMap:W,metalnessMap:W,emissiveMap:Fe,emissive:0xffffff,roughness:1,metalness:1}),`uv`),Ie=V(new x({name:`held_palette_ghost`,map:Pe,roughnessMap:W,metalnessMap:W,emissiveMap:Fe,emissive:0xffffff,roughness:1,metalness:1,transparent:!0,depthWrite:!1,opacity:.5}),`uv`),K=new Map;function Le(e){let t=K.get(e.name);if(t!==void 0)return t;if(K.size>=H)return null;t=K.size,K.set(e.name,t);let n=e.color.clone().convertLinearToSRGB();je.set([n.r*255,n.g*255,n.b*255,255],t*4),Me.set([Oe(e.name)??255,e.roughness*255,e.metalness*255,255],t*4);let r=e.emissive.clone().multiplyScalar(Math.min(1,e.emissiveIntensity/8)).convertLinearToSRGB();return Ne.set([r.r*255,r.g*255,r.b*255,255],t*4),Pe.needsUpdate=W.needsUpdate=Fe.needsUpdate=!0,t}G.emissiveIntensity=8;var Re=new Map,q=new a,J=new f,Y=new h;function ze(e,t){e.updateMatrixWorld(!0);let n=e.getObjectByName(`${t}_mag`),r=e.getObjectByName(`${t}_body`)??e,i=[n,ke.has(Ae[t]?.class??``)?e.getObjectByName(`${t}_bolt`):void 0,e.getObjectByName(`${t}_cover`)],o=new Map;e.traverse(e=>{let t=e;if(!t.isMesh||t.isSkinnedMesh)return;let n=t.material;if(!n.isMeshStandardMaterial||n.transparent||n.map||n.normalMap||t.name.endsWith(`_flash`))return;let a=r;for(let e=t;e;e=e.parent)i.includes(e)&&(a=e);let s=o.get(a)??[];s.push(t),o.set(a,s)});let s=0;for(let[e,n]of o){if(n.length<2)continue;let r=n.filter(e=>Le(e.material)!==null),i=`${t}/${e.name}`,o=Re.get(i),c=t=>{for(let e of r)e.removeFromParent();let n=new ee(t,G);n.name=`${e.name}_merged`,n.castShadow=!0,e.add(n),s+=r.length-1};if(o){c(o);continue}let l=0;for(let e of r)l+=e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count;let u=(e,t)=>!!e&&e.itemSize>2&&e.getZ(t)>.5,d=new Float32Array(l*3),f=new Float32Array(l*3),p=new Float32Array(l*2),m=new a().copy(e.matrixWorld).invert(),h=0;for(let e of r){q.multiplyMatrices(m,e.matrixWorld),J.getNormalMatrix(q);let t=(Le(e.material)+.5)/H,n=e.geometry,r=n.getAttribute(`position`),i=n.getAttribute(`normal`),a=n.getAttribute(`color`),o=n.index,s=o?o.count:r.count;for(let e=0;e<s;e++){let n=o?o.getX(e):e;u(a,n)||(Y.fromBufferAttribute(r,n).applyMatrix4(q),d.set([Y.x,Y.y,Y.z],h*3),i?Y.fromBufferAttribute(i,n).applyMatrix3(J).normalize():Y.set(0,1,0),f.set([Y.x,Y.y,Y.z],h*3),p.set([t,a?a.getX(n):0],h*2),h++)}}let g=new v;g.setAttribute(`position`,new y(d.slice(0,h*3),3)),g.setAttribute(`normal`,new y(f.slice(0,h*3),3)),g.setAttribute(`uv`,new y(p.slice(0,h*2),2)),g.computeBoundingSphere(),Re.set(i,g),c(g)}return s}var Be=[.012,.07],Ve=new Map;function He(e,t){let n=e.getObjectByName(`${t}_body`)??e,r=Ve.get(t);if(r===void 0){let i=[];e.traverse(e=>void(e.name.endsWith(`_merged`)&&i.push(e))),r=i.length?Ue(i,n):null,Ve.set(t,r)}if(!r)return null;let i=new ee(r,G);return i.name=`${t}_far`,i.visible=!1,n.add(i),i}function Ue(e,t){t.updateWorldMatrix(!0,!0);let n=new a().copy(t.matrixWorld).invert(),r=[],i=[],o=[],s=new h(1/0,1/0,1/0),c=new h(-1/0,-1/0,-1/0);for(let t of e){q.multiplyMatrices(n,t.matrixWorld),J.getNormalMatrix(q);let e=t.geometry.getAttribute(`position`),a=t.geometry.getAttribute(`normal`),l=t.geometry.getAttribute(`uv`);for(let t=0;t<e.count;t++)Y.fromBufferAttribute(e,t).applyMatrix4(q),s.min(Y),c.max(Y),r.push(Y.x,Y.y,Y.z),Y.fromBufferAttribute(a,t).applyMatrix3(J).normalize(),i.push(Y.x,Y.y,Y.z),o.push(l.getX(t),l.getY(t))}let l=c.clone().sub(s).toArray(),u=l.indexOf(Math.max(...l)),d=l.map((e,t)=>t===u?Be[1]:Be[0]),f=new Map,p=[];for(let e=0;e<r.length;e+=3){let t=[0,1,2].map(t=>Math.floor((r[e+t]-s.getComponent(t))/d[t])).join(),n=f.get(t);n||f.set(t,n={id:f.size,x:0,y:0,z:0,n:0}),n.x+=r[e],n.y+=r[e+1],n.z+=r[e+2],n.n++,p.push(n)}let m=new Set,g=[],_=[],b=[];for(let e=0;e<p.length;e+=3){let[t,n,r]=[p[e],p[e+1],p[e+2]];if(t===n||n===r||t===r)continue;let a=[t.id,n.id,r.id].sort((e,t)=>e-t).join();if(!m.has(a)){m.add(a);for(let[a,s]of[t,n,r].entries())g.push(s.x/s.n,s.y/s.n,s.z/s.n),_.push(i[(e+a)*3],i[(e+a)*3+1],i[(e+a)*3+2]),b.push(o[(e+a)*2],o[(e+a)*2+1])}}let x=new v;return x.setAttribute(`position`,new y(new Float32Array(g),3)),x.setAttribute(`normal`,new y(new Float32Array(_),3)),x.setAttribute(`uv`,new y(new Float32Array(b),2)),x.computeBoundingSphere(),x}var We=new WeakMap;function Ge(e,t,n){let r=We.get(e);if(r)return r;r=new v,r.name=e.name,r.setIndex(e.index);for(let t of e.groups)r.addGroup(t.start,t.count,t.materialIndex);for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);let i=e.getAttribute(`position`),a=new y(new Float32Array(i.count*3),3),o=new h,s=new h,c=new h;for(let e=0;e<a.count;e++)a.setXYZ(e,i.getX(e),i.getY(e),i.getZ(e));for(let[r,l]of Object.entries(n)){let n=e.morphAttributes.position?.[t[r]];if(n)for(let t=0;t<a.count;t++)s.fromBufferAttribute(n,t),e.morphTargetsRelative||s.sub(c.fromBufferAttribute(i,t)),o.fromBufferAttribute(a,t).addScaledVector(s,l),a.setXYZ(t,o.x,o.y,o.z)}return r.setAttribute(`position`,a),We.set(e,r),r}var X=e=>w.gltf(D.base+e),Z=`uniform float uCut;
varying vec3 vWorldCut;`,Ke=`vWorldCut = (modelMatrix * vec4(transformed, 1.0)).xyz;`,qe=`#include <clipping_planes_fragment>
  float cutAt = uCut + 0.025 * sin(vWorldCut.x * 37.0 + vWorldCut.z * 41.0 + vWorldCut.y * 23.0);
  if (vWorldCut.y < cutAt) discard;`,Je=`totalEmissiveRadiance += vec3(0.55, 0.8, 1.6) * (1.0 - smoothstep(0.0, 0.07, vWorldCut.y - cutAt)) * step(-50.0, uCut);`,Q=`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );`,Ye=n.lights_physical_pars_fragment.replace(Q,`${Q}
  if (vMask.b > 0.0) {
    #ifdef SKIN_DEEP
    vec3 nl = mix( vec3( dot( geometryNormal, directLight.direction ) ), vec3( dot( skinSoft, directLight.direction ) ), uSkinBlur );
    vec3 reach = uSkinWrap * mix( 0.75, 1.7, smoothstep( 8.0, 70.0, skinBend ) );
    vec3 lit = max( (nl + reach) / (1.0 + reach), 0.0 );
    vec3 wrap = lit * mix( vec3( 1.0 ), lit, reach ) - dotNL; // falls off softly at the far end
    // through the thin parts: strongest looking into the light, a little from any side
    float thin = smoothstep( uSkinThrough.x, uSkinThrough.y, skinBend );
    float into = saturate( dot( geometryViewDir, - normalize( directLight.direction + skinSoft * 0.35 ) ) );
    float behind = saturate( 0.25 - dot( skinSoft, directLight.direction ) );
    wrap = max( wrap, - 0.5 * dotNL ) + vec3( 1.0, 0.24, 0.1 ) * ( uSkinThrough.z * thin * behind * ( 0.3 + into * into * into ) );
    reflectedLight.directDiffuse += vMask.b * wrap * directLight.color * BRDF_Lambert( material.diffuseColor );
    #else
    float nl = dot( geometryNormal, directLight.direction );
    vec3 wrap = max( (vec3( nl ) + uSkinWrap) / (1.0 + uSkinWrap), 0.0 ) - dotNL;
    reflectedLight.directDiffuse += vMask.b * max( wrap, 0.0 ) * directLight.color * BRDF_Lambert( material.diffuseColor );
    #endif
  }`),Xe=`float charHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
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
`,$=k.detail,Ze=new WeakSet;function Qe(e,t){for(let n of[e.map,e.normalMap,e.roughnessMap,e.metalnessMap])n&&!Ze.has(n)&&(Ze.add(n),n.anisotropy=t,n.needsUpdate=!0)}var $e=`if (uRim.r + uRim.g + uRim.b > 0.0) {
  float away = smoothstep(6.0, 45.0, length(vViewPosition));
  float edge = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), mix(2.2, 1.2, away));
  totalEmissiveRadiance += uRim * (edge * mix(0.95, 1.1, away) + mix(0.03, 0.14, away)) + diffuseColor.rgb * 0.3;
}
`;function et(e,t,n=k.glowStrength,i={value:new h},a={value:new h(-100,0,0)},o={value:-100},s={value:new h}){let c=e.clone();return c.vertexColors=!1,Qe(c,r().characters.lowFiles?$.anisotropyLow:$.anisotropy),c.normalMap&&c.normalScale.multiplyScalar($.folds),r().characters.lowFiles||(c.defines={...c.defines,SKIN_DEEP:``}),c.onBeforeCompile=e=>{e.uniforms.uTeamTint=t,e.uniforms.uFlash=i,e.uniforms.uRim=s,e.uniforms.uWetLine=a,e.uniforms.uCut=o,e.uniforms.uGlow={value:n},e.uniforms.uTintBright={value:k.tintBrightness},e.uniforms.uSkinWrap={value:new h(...k.skinWrap)},e.uniforms.uSkinBlur={value:new h(...k.skinBlur)},e.uniforms.uSkinThrough={value:new h(...k.skinThrough)},e.uniforms.uDetail={value:new T($.skin,$.cloth,$.fuzz,$.gloss)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 color;
varying vec3 vMask;
varying float vWorldY;
`+Z).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMask = color.rgb;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWorldY = (modelMatrix * vec4(transformed, 1.0)).y;
`+Ke),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTeamTint;
uniform float uGlow;
uniform float uTintBright;
uniform vec3 uSkinWrap;
uniform vec3 uFlash;
uniform vec3 uRim;
uniform vec3 uWetLine;
uniform vec4 uDetail;
uniform vec3 uSkinBlur;
uniform vec3 uSkinThrough;
varying vec3 vMask;
varying float vWorldY;
float charCloth;
float skinBend = 0.0;
vec3 skinSoft;
`+Xe+Z).replace(`#include <clipping_planes_fragment>`,qe).replace(`#include <lights_physical_pars_fragment>`,Ye).replace(`#include <color_fragment>`,`#include <color_fragment>
        float lum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeamTint * lum * uTintBright, vMask.r);
        // soaked below the line the water reached: cloth darkens most, skin a little
        float soaked = uWetLine.y * (1.0 - smoothstep(uWetLine.x - 0.025, uWetLine.x + 0.04, vWorldY));
        diffuseColor.rgb *= 1.0 - soaked * mix(0.42, 0.12, vMask.b);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, min(roughnessFactor, 0.28), soaked);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        #ifdef SKIN_DEEP
        skinSoft = nonPerturbedNormal;
        // far off, a pixel spans more than an ear and would call everything thin
        // bent outward (an ear, a finger) counts; a crease bends as sharply the other way, and glowed as a red line round the lips
        vec3 skinX = dFdx(-vViewPosition), skinY = dFdy(-vViewPosition);
        skinBend = (dot(dFdx(skinSoft), skinX) + dot(dFdy(skinSoft), skinY)) / max(dot(skinX, skinX) + dot(skinY, skinY), 1e-12);
        skinBend *= 1.0 - smoothstep(5.0, 12.0, length(vViewPosition));
        #endif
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
            show.y = (1.0 - smoothstep(0.1, 0.3, px * ${$.weave.toFixed(1)})) * (1.0 - smoothstep(0.0025, 0.005, span / ${$.weave.toFixed(1)}));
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
`+$e+Je)},c.customProgramCacheKey=()=>`char-mask`,c}var tt=n.lights_physical_pars_fragment.replace(Q,`${Q}
  {
    vec3 hv = normalize( directLight.direction + geometryViewDir );
    float nl = dot( geometryNormal, directLight.direction );
    vec2 th = vec2( dot( normalize( hairT + geometryNormal * ( hairShift - 0.12 ) ), hv ), dot( normalize( hairT + geometryNormal * ( hairShift + 0.16 ) ), hv ) );
    vec2 lobe = pow( sqrt( max( vec2( 1.0 ) - th * th, 0.0 ) ), uHairShine.zw ) * uHairShine.xy * hairGloss;
    vec3 lit = directLight.color * saturate( nl * 0.75 + 0.25 );
    reflectedLight.directSpecular += lit * ( vec3( lobe.x ) + lobe.y * hairTint );
    reflectedLight.directDiffuse += directLight.color * ( saturate( ( nl + 0.35 ) / 1.35 ) * 0.9 - dotNL ) * BRDF_Lambert( material.diffuseColor );
  }`).replace(`reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;`,``);function nt(e,t=!1,n={value:-100}){let r=e.clone();return r.vertexColors=!1,r.transparent=t,r.alphaTest=t?k.hairFringeAlpha:k.hairAlphaTest,r.side=2,r.depthWrite=!t,r.onBeforeCompile=e=>{e.uniforms.uHairShine={value:new T(...k.hairShine)},e.uniforms.uCut=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Z).replace(`#include <project_vertex>`,`#include <project_vertex>
`+Ke),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uHairShine;
vec3 hairT;
vec3 hairTint;
float hairShift;
float hairGloss;
`+Z).replace(`#include <clipping_planes_fragment>`,qe),r.map&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,tt).replace(`#include <alphatest_fragment>`,`{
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
`+Je))},r.customProgramCacheKey=()=>`char-hair${t?`-fringe`:``}`,r}var rt=new Map;function it(e,t){let n=e[0],r=n.skeleton.bones,i=e.map(e=>e.skeleton.bones.map(e=>r.indexOf(e)));if(i.some(e=>e.includes(-1)))return null;let o=[],s=new a;for(let[t,r]of e.entries()){let e=i[t],a=s.copy(n.skeleton.boneInverses[e[0]]).invert().multiply(r.skeleton.boneInverses[0]).clone(),c=1e-4*Math.max(1,...a.elements.map(Math.abs));for(let t=1;t<e.length;t++)if(s.copy(n.skeleton.boneInverses[e[t]]).invert().multiply(r.skeleton.boneInverses[t]).elements.some((e,t)=>Math.abs(e-a.elements[t])>c))return null;o.push(a)}let c=e=>{let t=new C(e,n.material);return t.bind(n.skeleton,n.bindMatrix),t.layers.set(3),t.frustumCulled=!1,t.visible=!1,t},l=rt.get(t);if(l)return c(l);let u=0,d=0;for(let t of e){let e=t.geometry.getAttribute(`position`).count;u+=e,d+=t.geometry.index?t.geometry.index.count:e}let f=new Float32Array(u*3),p=new Uint16Array(u*4),m=new Float32Array(u*4),g=new Uint32Array(d),_=new a,b=new h,x=0,S=0;e.forEach((e,t)=>{let r=e.geometry,a=r.getAttribute(`position`),s=r.getAttribute(`skinIndex`),c=r.getAttribute(`skinWeight`);_.copy(n.bindMatrixInverse).multiply(o[t]).multiply(e.bindMatrix);for(let e=0;e<a.count;e++){b.fromBufferAttribute(a,e).applyMatrix4(_).toArray(f,(x+e)*3);for(let n=0;n<4;n++)p[(x+e)*4+n]=i[t][s.getComponent(e,n)],m[(x+e)*4+n]=c.getComponent(e,n)}if(r.index)for(let e=0;e<r.index.count;e++)g[S++]=x+r.index.getX(e);else for(let e=0;e<a.count;e++)g[S++]=x+e;x+=a.count});let w=new v;return w.setAttribute(`position`,new y(f,3)),w.setAttribute(`normal`,new y(new Int8Array(u*4),4,!0)),w.setAttribute(`skinIndex`,new y(p,4)),w.setAttribute(`skinWeight`,new y(m,4)),w.setIndex(new y(g,1)),rt.set(t,w),c(w)}function at(e){let t=[];e.traverse(e=>void(e.isSkinnedMesh&&t.push(e)));let n=[],r=new a,i=new a;for(let e of t){let t=n.find(t=>{let n=t.skeleton,a=e.skeleton;return n.bones.length!==a.bones.length||n.bones.some((e,t)=>e!==a.bones[t])?!1:(r.copy(n.boneInverses[0]).invert().multiply(a.boneInverses[0]),n.boneInverses.every((e,t)=>(i.copy(e).invert().multiply(a.boneInverses[t]),i.elements.every((e,t)=>Math.abs(e-r.elements[t])<.001))))});t?e.bind(t.skeleton,e.bindMatrix.clone().premultiply(r)):n.push(e)}}async function ot(e,n=`A`,a={}){let o=r().characters,s=await X(`${a.low??o.lowFiles?`low/`:``}${e}.glb`),c=b(s.scene);at(c);let l=new d;l.name=`char_${e}`,l.add(c);let u={value:new i(...O[n].tint)},f={value:new h},p={value:new h(-100,0,0)},m={value:-100},_={value:new h},v=ne[e].restFace,y=[[],[],[]],x=new Map,S=[],C=[],T=[];c.traverse(e=>{let t=e;if(!t.isMesh)return;let n=/_lod(\d)$/.exec(t.name),r=n?Number(n[1]):0;y[r]?.push(t),t.castShadow=!0,t.frustumCulled=!1;let i=t.material,s=x.get(i);s||x.set(i,s=t.name.includes(`_hair_`)?nt(i,!1,m):et(i,u,k.glowStrength,f,p,m,_)),t.material=s,r===0&&t.morphTargetDictionary&&Object.keys(t.morphTargetDictionary).length&&(a.still?(t.geometry=Ge(t.geometry,t.morphTargetDictionary,v),t.morphTargetDictionary=t.morphTargetInfluences=void 0):S.push(t)),o.hairFringe&&r===0&&t.name.includes(`_hair_`)&&C.push(t)});for(let e of C){let t=e.clone(),n=nt([...x].find(([,t])=>t===e.material)[0],!0,m);x.set(new g,n),t.name=`${e.name.replace(`_lod0`,``)}_fringe`,t.material=n,t.bind(e.skeleton,e.bindMatrix),t.morphTargetInfluences=e.morphTargetInfluences,t.frustumCulled=t.castShadow=!1,t.renderOrder=1,e.parent.add(t),T.push(t)}let ee=!!r().shadows,E=y.map((t,n)=>{let r=t.filter(e=>!e.name.includes(`_hair_`)),i=ee&&n>0&&r.length>1?it(r,`${e}:${n}`):null;return i&&(i.name=`${e}_shadow${n}`,r[0].parent.add(i)),i}),D={id:e,root:l,pelvisLen:c.getObjectByName(`pelvis`).position.length(),weaponSocket:c.getObjectByName(`weapon_r`),lod:-1,faceKeys:[...new Set(S.flatMap(e=>Object.keys(e.morphTargetDictionary)))],setTeam(e){u.value.setRGB(...O[e].tint)},setWet(e,t){p.value.set(e,t,0)},setCut(e){m.value=e},setFlash(e,t,n){f.value.set(e,t,n)},setRim(e,t,n){_.value.set(e,t,n)},setLod(e){if(e===D.lod)return;D.lod=e;for(let t of T)t.visible=e===0;let n=e<y.length-1&&y[e+1]?.length?e+1:e;y.forEach((r,i)=>r.forEach(r=>{let a=r.name.includes(`_hair_`),o=!a&&i!==e&&!!E[i];r.visible=i===e||i===n&&!o,r.layers.set(i===e?0:3),r.castShadow=i===n&&!o&&e<=(a?t.characterHairShadowMaxLod:t.characterBodyShadowMaxLod)})),E.forEach((r,i)=>r&&(r.visible=r.castShadow=i===n&&i!==e&&e<=t.characterBodyShadowMaxLod))},updateLod(e){let t=0;(w.manifest?.lods.characters.distances??te.distances).forEach((n,r)=>{e>=n&&(t=r)}),D.setLod(t)},setFace(e,t){for(let n of S){let r=n.morphTargetDictionary[e];r!==void 0&&(n.morphTargetInfluences[r]=Math.min(1,t+(v[e]??0)))}},dispose(){x.forEach(e=>e.dispose()),l.removeFromParent()}};for(let e of Object.keys(v))D.setFace(e,0);return D.setLod(0),D}var st=new WeakSet;async function ct(){let e=[];for(let t of[D.weapons,D.items])for(let n of(await X(t)).scene.children)n.name&&e.push(n.name);return e}async function lt(e){for(let t of[D.weapons,D.items]){let n=await X(t),i=n.scene.getObjectByName(e);if(i&&i.parent===n.scene){let n=b(i);return n.quaternion.identity(),n.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=!0;let e=t.material;e.name===`w_reflex`||e.name===`w_glass`?(e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0,t.renderOrder=1,t.castShadow=!1):e.transparent||e.map||st.has(e)||st.add(V(e,`color`))}e.name.endsWith(`_flash`)&&(e.visible=!1)}),n.userData.held=!0,e===`barricade_steel`&&r().characters.lowFiles&&ze(n,e),t===D.weapons&&await he(e,n),n.position.lengthSq()>0?new d().add(n):n}}}async function ut(e,t=`A`){let n=await X(`${D.viewmodel}${e}.glb`),r=b(n.scene),a=new d;a.name=`viewmodel`,a.add(r);let o={value:new i(...O[t].tint)},s={value:new h};r.traverse(e=>{let t=e;t.isMesh&&(t.frustumCulled=!1,t.material=et(t.material,o,k.fpGlowStrength,s))});let c=r.getObjectByName(`fp_eye`),l=new p().setFromAxisAngle(new h(0,1,0),Math.PI),u=new h;return{root:a,rig:r,pelvisLen:r.getObjectByName(`pelvis`).position.length(),weaponSocket:r.getObjectByName(`weapon_r`),setTeam(e){o.value.setRGB(...O[e].tint)},setFlash(e,t,n){s.value.set(e,t,n)},place(e){a.position.set(0,0,0),a.quaternion.identity(),a.updateMatrixWorld(!0),c.getWorldPosition(u),e.getWorldQuaternion(a.quaternion).multiply(l),e.getWorldPosition(a.position).sub(u.applyQuaternion(a.quaternion)),a.updateMatrixWorld(!0)}}}export{Ie as a,ze as c,oe as d,se as f,ut as i,Ce as l,ot as n,G as o,lt as r,He as s,ct as t,ce as u};