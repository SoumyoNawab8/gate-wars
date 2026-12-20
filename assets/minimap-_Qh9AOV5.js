import{$ as e,An as t,At as n,Ct as r,Dt as i,E as a,G as o,It as s,M as c,Mn as l,Mt as u,Pn as d,Q as f,R as p,S as m,St as h,Tt as g,U as _,Un as v,Ut as y,Vn as b,W as x,Wn as S,Xt as C,Z as w,_r as T,at as E,b as D,bt as ee,d as O,dt as k,f as te,ft as ne,gr as A,h as j,hr as re,i as ie,lt as M,m as N,nt as ae,ot as oe,p as se,rt as ce,sr as le,t as P,tt as ue,ut as de,wt as fe,xr as F,xt as pe,yr as I,z as me,zt as he}from"./assets-Bi-84e8o.js";import{a as ge,d as L,i as _e,l as R,n as ve,o as ye,r as be,s as xe,t as Se}from"./shadows-p4sbAdBS.js";import{c as z,r as Ce,s as we}from"./overlay-DcGPGDPh.js";import{i as Te,n as Ee,r as De,t as Oe}from"./sky-zpGTo92K.js";import{a as B,c as V,d as ke,f as Ae,h as H,i as U,m as je,p as Me,r as W,s as Ne,t as Pe,v as Fe}from"./Pass-DhtMWnr2.js";import{S as Ie}from"./gameplay-sFu9s2Xo.js";import{r as Le}from"./ui-D-hp2CzU.js";var Re={_comment:`Street props. Local frame: +x = forward/length, +y = left, +z = up, origin at the base centre. size = [length, width, height] m. colliders = [cx, cy, z0, sx, sy, sz] boxes in the local frame. cover: cover_low (crouch-height cover, < 1.7 m) | cover_high | null. Blender builds each model from these sizes (blender/scripts/props_kit.py); build_map.py places instances and adds the colliders.`,lodCullDistance:{small:120,medium:260,large:600},props:{tree_rain:{size:[12,12,10],colliders:[[0,0,0,.7,.7,3.5]],cover:null,cull:`large`},tree_gulmohar:{size:[9,9,8],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_neem:{size:[6,6,10],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_palm:{size:[5,5,9],colliders:[[0,0,0,.45,.45,6]],cover:null,cull:`large`},shrub:{size:[1.6,1.6,1.1],colliders:[],cover:null,cull:`small`},streetlight:{size:[2.4,.4,9],colliders:[[0,0,0,.3,.3,9]],cover:null,cull:`medium`},signal:{size:[.8,.4,4.6],colliders:[[0,0,0,.25,.25,4.6]],cover:null,cull:`medium`},railing:{size:[2.5,.1,1],colliders:[[0,0,0,2.5,.12,1]],cover:null,cull:`small`},bus_shelter:{size:[6,2,2.8],colliders:[[0,-.85,0,6,.25,2.5],[0,0,2.6,6,2,.2]],cover:`cover_high`,cull:`medium`},taxi:{size:[4.3,1.7,1.5],colliders:[[0,0,0,4.3,1.7,1.5]],cover:`cover_low`,cull:`medium`},car:{size:[4,1.7,1.5],colliders:[[0,0,0,4,1.7,1.5]],cover:`cover_low`,cull:`medium`},auto:{size:[2.7,1.4,1.75],colliders:[[0,0,0,2.7,1.4,1.75]],cover:`cover_high`,cull:`medium`},erickshaw:{size:[2.8,1.1,1.85],colliders:[[0,0,0,2.8,1.1,1.85]],cover:`cover_high`,cull:`medium`},bus:{size:[11.5,2.5,3.2],colliders:[[0,0,0,11.5,2.5,3.2]],cover:`cover_high`,cull:`large`},barricade:{size:[2,.5,1.1],colliders:[[0,0,0,2,.5,1.1]],cover:`cover_low`,cull:`small`},tea_stall:{size:[2.6,1.8,2.5],colliders:[[0,0,0,2.6,1.8,2.3]],cover:`cover_high`,cull:`medium`},food_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_tree:{size:[4.8,4.8,9],colliders:[[0,0,0,.9,.9,4]],cover:null,cull:`large`},fairy_tree:{size:[3.2,3.2,6],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`medium`},xmas_star:{size:[1.4,.3,6.5],colliders:[[0,0,0,.25,.25,6.5]],cover:null,cull:`medium`},gift_stack:{size:[1.9,1.3,1.3],colliders:[[0,0,0,1.9,1.2,1.2]],cover:`cover_low`,cull:`small`},santa_cutout:{size:[1.3,.8,2.3],colliders:[[0,0,0,1.1,.25,1.2]],cover:`cover_low`,cull:`small`},cake_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},street_sign_v1:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},street_sign_v2:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},hand_cart:{size:[2.4,1.1,1],colliders:[[0,0,0,2.4,1.1,1]],cover:`cover_low`,cull:`small`},bicycle:{size:[1.7,.5,1],colliders:[],cover:null,cull:`small`},hoarding_a:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_b:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_c:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_d:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},street_sign:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},scooter:{size:[1.85,.62,1.15],colliders:[[0,0,0,1.7,.45,1]],cover:`cover_low`,cull:`small`},rickshaw:{size:[2.3,1,1.75],colliders:[[-.45,0,0,1.3,.95,1.4],[.75,0,0,1.1,.4,.95]],cover:`cover_low`,cull:`medium`},crates:{size:[1.5,.75,.95],colliders:[[.05,0,0,1.5,.7,.8]],cover:`cover_low`,cull:`small`},trash_heap:{size:[1.9,1.2,1.1],colliders:[[-.3,0,0,1,.8,1],[.55,0,0,.7,.8,.45]],cover:`cover_low`,cull:`small`},fruit_cart:{size:[2.2,1.1,2.3],colliders:[[0,0,0,2.2,1.05,1]],cover:`cover_low`,cull:`medium`},planter:{size:[2.2,.8,1.2],colliders:[[0,0,0,2.25,.85,.95]],cover:`cover_low`,cull:`small`},power_pole:{size:[1.5,.3,8.4],colliders:[[0,0,0,.26,.24,8.4]],cover:null,cull:`medium`},drain:{size:[.75,.42,.02],colliders:[],cover:null,cull:`small`},manhole:{size:[.9,.9,.02],colliders:[],cover:null,cull:`small`},water_tank:{size:[1.3,1.3,1.6],colliders:[],cover:null,cull:`medium`},stair_room:{size:[3.2,3.2,2.7],colliders:[],cover:null,cull:`medium`}}},ze=Re.props;Re.lodCullDistance;var Be=class{r;scene=new v;cam=new s(-1,1,1,-1,0,1);mat=new fe({toneMapped:!1});cache=new Map;constructor(e){this.r=e,this.scene.add(new r(new he(2,2),this.mat))}pixels(e,t){let n=new F(t,t),r=e.channel;e.channel=0,this.mat.map=e,this.mat.needsUpdate=!0;let i=this.r.getRenderTarget();this.r.setRenderTarget(n),this.r.render(this.scene,this.cam);let a=new Uint8Array(t*t*4);return this.r.readRenderTargetPixels(n,0,0,t,t,a),this.r.setRenderTarget(i),n.dispose(),e.channel=r,a}average(e){if(!e)return null;let t=this.cache.get(e.uuid);if(!t){let n=this.pixels(e,1);t=new m(n[0]/255,n[1]/255,n[2]/255),this.cache.set(e.uuid,t)}return t}},Ve=class{size;data;constructor(e,t,n=256){this.size=n,this.data=e.pixels(t,n)}sample(e,t){let n=this.size,r=Math.min(n-1,Math.max(0,Math.floor(e*n))),i=Math.min(n-1,Math.max(0,Math.floor(t*n)));return this.data[(i*n+r)*4]/255}};function He(e,t){return{albedo:(t.average(e.map)??new m(1,1,1)).clone().multiply(e.color),emissive:e.emissiveMap?(t.average(e.emissiveMap)??new m(0,0,0)).clone():new m(0,0,0)}}var Ue=new n({name:`far_merged`,vertexColors:!0,roughness:.92,metalness:0,emissive:0xffffff,emissiveIntensity:0});Ue.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 emis;
varying vec3 vEmis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEmis = emis;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEmis;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vEmis;`)},Ue.customProgramCacheKey=()=>`far_merged`;var G=new A,We=new m,Ge=new pe,Ke=new re;function qe(e,t){e.updateMatrixWorld(!0);let n=[],r=[],i=[],a=[],o=[new A,new A,new A];if(e.traverse(e=>{let s=e;if(!s.isMesh||s.isInstancedMesh||s.layers.mask!==1)return;let c=s.material;if(!c.isMeshStandardMaterial||c.transparent||c.visible===!1||t.skip?.(c))return;let l=He(c,t.reader),u=s.geometry,d=u.getAttribute(`position`),f=u.getAttribute(`normal`),p=u.getAttribute(`uv1`),m=u.index,h=m?m.count:d.count;Ge.getNormalMatrix(s.matrixWorld);for(let e=0;e<h;e+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(d,m?m.getX(e+t):e+t).applyMatrix4(s.matrixWorld);if(!t.keep||t.keep((o[0].x+o[1].x+o[2].x)/3,(o[0].z+o[1].z+o[2].z)/3))for(let s=0;s<3;s++){let c=m?m.getX(e+s):e+s;n.push(o[s].x,o[s].y,o[s].z),f?G.fromBufferAttribute(f,c).applyMatrix3(Ge).normalize():G.set(0,1,0),r.push(G.x,G.y,G.z);let u=t.ao&&p?t.ao.sample(Ke.set(p.getX(c),p.getY(c)).x,Ke.y):1;We.copy(l.albedo).multiplyScalar(.35+.65*u),i.push(We.r,We.g,We.b),a.push(l.emissive.r,l.emissive.g,l.emissive.b)}}}),!n.length)return null;let s=new j;return s.setAttribute(`position`,new N(new Float32Array(n),3)),s.setAttribute(`normal`,new N(new Float32Array(r),3)),s.setAttribute(`color`,new N(new Float32Array(i),3)),s.setAttribute(`emis`,new N(new Float32Array(a),3)),s.computeBoundingSphere(),s.computeBoundingBox(),s}function Je(e,t){e.updateMatrixWorld(!0);let n=new Map,r=new A;return e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let e of[`position`,`normal`,`tangent`]){let t=a.getAttribute(e);if(!t||t.array instanceof Float32Array&&!t.normalized)continue;let n=new Float32Array(t.count*t.itemSize);for(let e=0;e<t.count;e++)for(let r=0;r<t.itemSize;r++)n[e*t.itemSize+r]=t.getComponent(e,r);a.setAttribute(e,new N(n,t.itemSize))}a.applyMatrix4(i.matrixWorld);let o=a.getAttribute(`position`),s=[];for(let e=0;e<o.count;e+=3)r.fromBufferAttribute(o,e).add(G.fromBufferAttribute(o,e+1)).add(G.fromBufferAttribute(o,e+2)).divideScalar(3),t(r.x,r.z)&&s.push(e);if(!s.length)return;let c=new j;for(let[e,t]of Object.entries(a.attributes)){let n=new Float32Array(s.length*3*t.itemSize),r=0;for(let e of s)for(let i=0;i<3;i++)for(let a=0;a<t.itemSize;a++)n[r++]=t.getComponent(e+i,a);c.setAttribute(e,new N(n,t.itemSize,t.normalized))}let l=n.get(i.material)??[];l.push(c),n.set(i.material,l)}),n}var Ye=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`);function Xe(e,t,n){let r=e.reduce((e,t)=>e+t.attributes.position.count,0),i=new O(e.length,r,0,t);return i.name=n,i.sortObjects=!1,{mesh:i,ids:e.map(e=>i.addInstance(i.addGeometry(e)))}}var Ze=`
uniform highp sampler2D uLampTex;
uniform vec4 uLampRect; // west, north edge (three.js x, z), cell size, lamps per cell
uniform vec3 uLampColor;
const vec3 LAMP_TINT[${V.tints.length}] = vec3[](${V.tints.map(e=>`vec3(${e.map(e=>e.toFixed(3)).join(`,`)})`).join(`,`)});
`,Qe=`
#if GW_LAMPS && defined( RE_Direct )
{
  vec3 lampAt = cameraPosition - vViewPosition * mat3(viewMatrix);
  ivec2 lampCell = ivec2(floor((lampAt.xz - uLampRect.xy) / uLampRect.z));
  ivec2 lampSize = textureSize(uLampTex, 0);
  int lampMax = int(uLampRect.w);
  if (lampCell.x >= 0 && lampCell.y >= 0 && lampCell.x * lampMax < lampSize.x && lampCell.y < lampSize.y) {
    IncidentLight lampLight;
    lampLight.visible = true;
    float lampOpen = smoothstep(${V.underground[0].toFixed(2)}, ${V.underground[1].toFixed(2)}, lampAt.y);
    for (int i = 0; i < lampMax; i++) {
      vec4 lamp = texelFetch(uLampTex, ivec2(lampCell.x * lampMax + i, lampCell.y), 0);
      if (lamp.w <= 0.0) break;
      int lampTint = int(lamp.w / 10.0); // the strength carries the colour's index in its tens
      lamp.w -= float(lampTint) * 10.0;
      vec3 toLamp = lamp.xyz - lampAt;
      float d2 = dot(toLamp, toLamp);
      float edge = max(0.0, 1.0 - d2 / ${(V.range**2).toFixed(1)});
      float down = smoothstep(${V.cone[0].toFixed(3)}, ${V.cone[1].toFixed(3)}, toLamp.y * inversesqrt(d2));
      lampLight.color = uLampColor * LAMP_TINT[lampTint] * (lamp.w * lampOpen * down * edge * edge / (d2 + ${V.soft.toFixed(1)}));
      lampLight.direction = normalize((viewMatrix * vec4(toLamp, 0.0)).xyz);
      RE_Direct(lampLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
}
#endif
`,$e=class{perCell;patched=new Set;on=!1;uniforms;cols;rows;data;constructor(e,t){this.perCell=t;let n=V.range,r=V.cell,i=Math.min(...e.map(e=>e.x))-n,a=Math.max(...e.map(e=>e.x))+n,o=Math.min(...e.map(e=>e.z))-n,s=Math.max(...e.map(e=>e.z))+n;this.cols=e.length?Math.ceil((a-i)/r):1,this.rows=e.length?Math.ceil((s-o)/r):1,this.data=new Float32Array(this.cols*t*this.rows*4);for(let a=0;a<this.rows;a++)for(let s=0;s<this.cols;s++){let c=i+(s+.5)*r,l=o+(a+.5)*r;e.map(e=>({l:e,d:Math.hypot(Math.max(0,Math.abs(e.x-c)-r/2),Math.max(0,Math.abs(e.z-l)-r/2)),c:Math.hypot(e.x-c,e.z-l)})).filter(e=>e.d<n).sort((e,t)=>t.l.power/(t.c*t.c+40)-e.l.power/(e.c*e.c+40)).slice(0,t).forEach(({l:e},n)=>this.data.set([e.x,e.y,e.z,Math.min(e.power,9)+10*(e.tint??0)],((a*this.cols+s)*t+n)*4))}let l=new c(this.data,this.cols*t,this.rows,C,x);l.minFilter=l.magFilter=u,l.needsUpdate=!0,this.uniforms={uLampTex:{value:l},uLampRect:{value:new T(e.length?i:0,e.length?o:0,r,t)},uLampColor:{value:new m(0,0,0)}}}setColor(e){this.uniforms.uLampColor.value.copy(e),this.switch(e.r>0)}switch(e){if(e!==this.on){this.on=e;for(let t of this.patched)t.defines.GW_LAMPS=+!!e,t.needsUpdate=!0}}withOther(e){this.switch(!this.on),e(),this.switch(!this.on)}at(e){let t=this.uniforms.uLampRect.value,n=Math.floor((e.x-t.x)/t.z),r=Math.floor((e.z-t.y)/t.z);if(n<0||r<0||n>=this.cols||r>=this.rows||e.y<V.underground[0])return 0;let i=0;for(let t=0;t<this.perCell;t++){let a=((r*this.cols+n)*this.perCell+t)*4;if(this.data[a+3]<=0)break;let o=this.data[a]-e.x,s=this.data[a+1]-e.y,c=this.data[a+2]-e.z,l=o*o+s*s+c*c,u=Math.max(0,1-l/V.range**2);s>0&&(i+=this.data[a+3]%10*u*u/(l+V.soft))}return i}patch(e){if(this.patched.has(e))return;let t=e;if(!t.isMeshStandardMaterial&&!t.isMeshLambertMaterial&&!t.isMeshPhongMaterial)return;this.patched.add(e),e.addEventListener(`dispose`,()=>this.patched.delete(e)),ye(e);let n=e.onBeforeCompile,r=n!==Object.getPrototypeOf(e).onBeforeCompile;e.onBeforeCompile=(t,i)=>{r&&n.call(e,t,i),Object.assign(t.uniforms,this.uniforms),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#if GW_LAMPS\n${Ze}#endif`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${Qe}`)},e.defines={...e.defines,GW_LAMPS:+!!this.on},e.needsUpdate=!0}patchAll(e){e.traverseVisible(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.patch(e)})}},et=[{cell:`plain`,rough:.85,metal:0,glow:0,drop:0},{cell:`metal`,rough:.45,metal:.5,glow:0,drop:0},{cell:`ac`,rough:.6,metal:0,glow:0,drop:0},{cell:`tin`,rough:.5,metal:.4,glow:0,drop:.28},{cell:`cloth`,rough:.95,metal:0,glow:0,drop:0},...Array.from({length:8},(e,t)=>({cell:`sign${t}`,rough:.5,metal:0,glow:1,drop:0})),{cell:`louvre`,rough:.6,metal:0,glow:0,drop:0},{cell:`meter`,rough:.5,metal:0,glow:0,drop:0},...Array.from({length:4},(e,t)=>({cell:`poster${t}`,rough:.95,metal:0,glow:0,drop:0})),{cell:`plain`,rough:.4,metal:0,glow:1.6,drop:0}],K=0,q=1,tt=2,nt=3,rt=4,it=5,at=13,ot=14,st=15,ct=19,lt=0,ut=1,dt=2,ft=3;function pt(){let e=(e,t)=>new oe(e.map(([e,t])=>new re(e/2,t)),t).rotateY(Math.PI/t).translate(0,0,.5),t=[],n=[],r=[],i=(e,i,a,o)=>{let s=t.length/3;for(let r of[e,i,a,o])t.push(...r),n.push(r[0]+.5,r[1]);r.push(s,s+1,s+2,s,s+2,s+3)};for(let e=0;e<7;e++){let t=(e,t,n)=>[Math.cos(e*Math.PI/7)*t,Math.sin(e*Math.PI/7)*t*2,n],n=.5,r=.41;i(t(e,r,1),t(e,n,1),t(e+1,n,1),t(e+1,r,1)),i(t(e,n,1),t(e,n,0),t(e+1,n,0),t(e+1,n,1)),i(t(e,r,0),t(e,r,1),t(e+1,r,1),t(e+1,r,0))}let a=new j;return a.setAttribute(`position`,new _(t,3)),a.setAttribute(`uv`,new _(n,2)),a.setIndex(r),a.computeVertexNormals(),[{geometry:new se(1,1,1).translate(0,.5,.5),shadow:!0},{geometry:e([[1,0],[1,.03],[.8,.05],[.7,.92],[1,.96],[1,1]],9),shadow:!0},{geometry:a,shadow:!1},{geometry:e([[1,0],[.55,.14],[.95,.4],[.42,.8],[1,1]],5),shadow:!1}]}var J=0,Y=1,mt=9,ht=class{data=[];color=[];get count(){return this.color.length/4}};function gt(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var _t=[[.84,.83,.8],[.62,.6,.57],[.5,.3,.24],[.8,.74,.62]],vt=[[.16,.17,.18],[.5,.5,.5],[.3,.18,.13],[.2,.32,.36]],yt=[[.75,.2,.2],[.9,.85,.75],[.2,.35,.6],[.85,.65,.2],[.35,.55,.4],[.6,.35,.6]],bt=[[.75,.76,.78],[.45,.6,.72],[.72,.42,.3],[.5,.62,.5]],xt=[[.14,.34,.25],[.18,.38,.3],[.11,.27,.22],[.3,.2,.13]],St=[[.2,.36,.14],[.28,.42,.16],[.14,.3,.16]],Ct=[.1,.12,.12],wt=[.62,.62,.6],Tt=[.6,.62,.63];function Et(e,t,n,r){let[i,a,o,s,c,,l,u,d,f,p]=e;if(!p)return;let m=Math.hypot(s-a,c-o),h=l*u+1,g=gt(t),_=e=>e[Math.floor(g()*e.length)],v=n.spec,y=n.walls[i],b=_t[(i.length+Math.round(h))%_t.length],x=d?m/d:m,S=x/v.bay,C=l/v.floor,w=i.startsWith(`facade_office`),T=i===`facade_shop_low`||i===`facade_arcade`;if(r(J,m/2,h-.06,m+.24,.12,-.3,.42,K,b),!d)return;if(i===`facade_office_band`){for(let e=0;e<u;e++){let t=(e?v.ribbon[1]:2.6)*C,n=(e?v.ribbon[0]:.4)*C;r(J,m/2,e*l+t,m+.3,.14,0,e?.4:.9,K,b),r(J,m/2,e*l+n-.1,m+.12,.1,0,.12,K,b);for(let i=0;i<=d*3;i++)r(Y,i*m/(d*3),e*l+n,.06,t-n,0,.07,q,Tt)}if(p===2)for(let e=1;e<u;e++)for(let t=0;t<d;t++)g()>.3||r(J,(t+.3+g()*.4)*x,e*l+.02,.82,.56,.06,.3,tt,[1,1,1]);for(let e=0;e<=d;e+=3)r(J,Math.min(Math.max(e*x,.2),m-.2),0,.4,h,0,.14,K,y);return}if(w){for(let e=0;e<=d*2;e++)r(J,e*m/(d*2),0,.07,l*u,0,e%2?.07:.16,q,Tt);for(let e=1;e<=u;e++)r(J,m/2,e*l-.04,m,.07,0,.1,q,Tt),r(Y,m/2,(e-1)*l+(v.floor-v.spandrel)*C-.035,m,.07,0,.08,q,Tt);p===2&&r(J,(Math.floor(d/2)+.5)*x,l-.35,Math.min(6.4,m),.18,0,1.6,q,[.8,.8,.8]);return}let E=i.startsWith(`facade_colonial`)||i===`facade_arcade`,D=[Math.min(y[0]*1.12+.07,.96),Math.min(y[1]*1.12+.07,.95),Math.min(y[2]*1.12+.07,.92)],ee=E||g()<.45,O=E?Ct:_(vt),k=p===2,te=(e,t,n,i,a,o)=>{r(J,e,t+i-.05,n,.06,a,.06,q,O),r(J,e,t,n,.04,a+.01,.04,q,O);let s=Math.round(n/o);for(let o=1;o<s;o++)r(Y,e-n/2+o*n/s,t,.022,i-.02,a+.02,.022,q,O);E&&r(Y,e,t+i*.62,n,.03,a+.015,.03,q,O)};if(E){let e=u*l;for(let t=0;t<=d;t+=1){let n=Math.min(Math.max(t*x,.17),m-.17);if((t%2==0||t===d)&&(r(J,n,l,.34,e-l,0,.12,K,D),r(J,n,h-.02,.46,.72,-.28,.46,K,D),r(J,n,h+.7,.56,.1,-.33,.56,K,D),r(Y,n,e-.62,.46,.16,0,.18,K,D)),t<d){r(J,(t+.5)*x,h+.48,x,.12,-.2,.3,K,D);let e=Math.max(3,Math.round(x/.36));for(let n=0;n<e;n++)r(Y,t*x+(n+.5)*x/e,h-.02,.17,.5,-.14,.17,K,D,ft)}}r(J,m/2,e-.1,m+.5,.16,0,.42,K,D),r(J,m/2,e-.26,m+.3,.16,0,.26,K,D);for(let t=0,n=Math.round(m/.42);t<n;t++)r(Y,(t+.5)*m/n,e-.4,.15,.14,0,.22,K,D);r(J,m/2,l-.16,m+.24,.18,0,.22,K,D)}let ne=E&&k&&u>2&&d>=3&&g()<.5;if(ne){r(J,m/2,l-.06,m-.3,.14,0,1.15,K,D),te(m/2,l+.1,m-.3,.95,1.06,.14);for(let e=0;e<=d;e++){let t=Math.min(Math.max(e*x,.3),m-.3);r(J,t,l+.06,.2,l-.5,.92,.2,q,Ct,ut),r(Y,t,l-.42,.07,.36,.02,.85,q,Ct)}r(J,m/2,l*2-.42,m-.2,.06,.02,1.3,nt,_(bt))}for(let e=0;e<u;e++){let t=e*l;i===`facade_res_white`&&r(J,m/2,t+l-.22*C,m+.08,.22*C,0,.07,K,[.52,.5,.48]);for(let n=0;n<d;n++){let i=(f+n)%4,a=(n+.5)*x;if(T&&e===0){r(J,a-x/2+.1,0,.2,2.5*C,0,.09,K,E?D:y),n===d-1&&r(J,m-.1,0,.2,2.5*C,0,.09,K,E?D:y);let e=g()<.75;if(r(J,a,2.53*C,x-.14,.62*C,0,.16,e?it+Math.floor(g()*8):K,e?[1,1,1]:[.35,.36,.38]),k&&g()<.6?r(J,a,2.5*C,x-.1,.05,.02,1.05,g()<.4?rt:nt,_(bt)):k&&g()<.5&&(r(Y,a,3.2*C,1.3,.05,.3,.05,ct,[.95,.97,1]),r(Y,a,3.2*C,.04,.04,0,.32,q,Tt)),k&&g()<.35)for(let e=0;e<5;e++)r(Y,a-1.1+e*.22,1.62+g()*.2,.13,.3+g()*.15,.04,.05,K,_(yt));r(Y,a,0,x-.5,.12,0,.3,K,b);continue}if(i===v.balconyColumn&&!T){if(e===0){if(r(J,a,2.5*C,2*S,.12,0,k?.8:.15,K,b),k)for(let e of[-1,1])r(J,a+e*.86*S,E?0:2.1*C,E?.26:.1,E?2.5*C:.4*C,.02,E?.26:.6,K,E?D:b,E?ut:lt);if(r(Y,a,0,1.9*S,.14,0,.36,K,b),g()<.8)for(let e=0,t=2+Math.floor(g()*3);e<t;e++)r(Y,a+1.05*S+e%2*.3,1.25+Math.floor(e/2)*.4,.26,.36,0,.12,ot,[1,1,1]);continue}if(ne&&e===1)continue;let n=[v.balcony[0]*S,v.balcony[1]*S],i=n[1]-n[0],o=v.balcony[2],s=k?1.15:.12;if(r(J,a,t-.12,i,.14,0,s,K,b),!k)continue;for(let e of[-1,1])r(Y,a+e*(i/2-.25),t-.4,.12,.28,0,.6,K,b);if(ee){te(a,t+.06,i,o-.06,s-.07,.15);for(let e of[-1,1]){r(J,a+e*(i/2-.03),t,.06,o,s-.07,.06,q,O),r(J,a+e*(i/2-.02),t+o-.05,.04,.05,0,s,q,O);for(let n=1;n<7;n++)r(Y,a+e*(i/2-.02),t,.02,o,n*s/7,.02,q,O)}}else{r(J,a,t,i,o-.06,s-.1,.1,K,y);for(let e of[-1,1])r(J,a+e*(i/2-.05),t,.1,o-.06,0,s-.1,K,y);r(J,a,t+o-.06,i+.06,.06,s-.14,.18,K,b)}if(g()<.35){let e=2+Math.floor(g()*4);for(let n=0;n<e;n++){let e=.4+g()*.5;r(J,a-i/2+.45+n*.5,t+1.95-e,.36+g()*.1,e,s-.25,.02,g()<.2?rt:K,_(yt))}r(Y,a,t+1.95,i,.015,s-.25,.015,q,O)}else if(g()<.4)for(let e=0,n=2+Math.floor(g()*3);e<n;e++)A(a-i/2+.4+e*.45,t+.02,s-.45);continue}if(E){let[n,i,o,s]=[v.windowArch[0]*S,v.windowArch[1]*S,v.windowArch[2]*C,v.windowArch[3]*C],c=a-x/2+(n+i)/2,l=(i-n)/2,u=s-(v.windowArch[1]-v.windowArch[0])/2*C;r(J,c,t+u,i-n+.3,s-u+.14,0,.13,K,D,dt),r(Y,c,t+s-.04,.2,.34,0,.2,K,D),r(J,c,t+o-.13,i-n+.36,.1,0,.2,K,D);let d=_(xt);for(let e of[-1,1])r(J,c+e*(l+.25*S),t+o,.38*S,u-o,.02,.06,at,d),r(Y,c+e*(l-.08),t+o-.3,.1,.18,0,.16,K,D);e>0&&k&&!(ne&&e===1)&&te(c,t+o,i-n+.1,.5,.14,.13),e>0&&k&&g()<.1&&j(c,t+o-.75);continue}let[o,s,c,l]=[v.window[0]*S,v.window[1]*S,v.window[2]*C,v.window[3]*C],u=a-x/2+(o+s)/2;r(J,u,t+l+.08,s-o+.42,.09,0,k?.48:.15,K,b),r(J,u,t+c-.13,s-o+.2,.07,0,.12,K,b);for(let e of[-1,1])r(Y,u+e*((s-o)/2+.03),t+c,.06,l-c,0,.05,K,b);r(Y,u,t+l,s-o+.12,.06,0,.05,K,b);let p=g();if(k&&p<.2){let e=s-o+.1,n=l-c,i=.42;for(let i of[0,.5,1])r(i===.5?Y:J,u,t+c+i*(n-.03),e,.03,.39999999999999997,.03,q,O);for(let a of[0,1])for(let o of[-1,1])r(Y,u+e/2*o,t+c+a*(n-.03),.03,.03,0,i,q,O);for(let i=0,a=Math.round(e/.16);i<=a;i++)r(Y,u-e/2+i*e/a,t+c,.016,n,.40499999999999997,.016,q,O);r(Y,u,t+c-.02,e,.02,0,i,q,O);for(let n=0,r=Math.floor(g()*4);n<r;n++)A(u-e/2+.25+n*.4,t+c,.12)}else e>0&&k&&p<.42&&j(u+(g()<.5?-.35:.35),t+.14)}}for(let e=1+Math.floor(g()*2);e<d;e+=3+Math.floor(g()*2)){r(J,e*x,.1,.1,h-.6,.02,.1,K,wt);for(let t=1;t<=u;t++)r(Y,e*x,t*l-.5,.16,.06,0,.14,q,[.4,.4,.4]);r(Y,e*x+.09,2.2,.05,1.4+g()*(h-5),.02,.05,K,[.5,.5,.5])}if(k){for(let e=0,t=E?1:3;e<t;e++){let t=l-.3-e*.07-g()*.05;for(let n=0;n<d;n++)for(let i=0;i<4;i++)r(Y,(n+(i+.5)/4)*x,t-[.01,.05,.05,.01][i]*(1+e),x/4+.01,.018,.04+e*.02,.018,K,[.05,.05,.05])}if(!T&&!E){for(let e=0;e<d;e++)if(!((f+e)%4===v.balconyColumn||g()>.4))for(let t=0,n=1+Math.floor(g()*3);t<n;t++)r(Y,(e+.25+t*.24)*x,.18+g()*.12,.7,.5,0,.012,st+Math.floor(g()*4),[1,1,1])}if(T||E&&g()<.5)for(let e=1;e<d;e+=2+Math.floor(g()*3)){let t=1.5+g()*1.1,n=_(yt);r(J,e*x,l+.2,.12,t,.25,.8,ct,[n[0]*.8,n[1]*.8,n[2]*.8]);for(let n of[.15,.85])r(Y,e*x,l+.2+t*n,.04,.04,0,.26,q,Tt)}}function A(e,t,n){r(Y,e,t,.2,.2,n,.2,K,[.6,.28,.17],ut);let i=.28+g()*.25;for(let[a,o,s]of[[-.06,.02,1],[.07,.05,.8],[0,-.04,1.25]])r(Y,e+a,t+.17,.11,i*s,n+.05+o,.1,K,_(St),ft)}function j(e,t){r(J,e,t,.82,.56,.08,.3,tt,[1,1,1]),r(Y,e,t-.05,.7,.04,0,.4,q,[.4,.4,.4]),r(Y,e+.46,t-.94,.035,1.2,0,.035,K,[.85,.85,.82])}}var Dt=`
attribute vec4 aAnchor;
attribute vec4 aSize;
attribute float aFinish;
attribute vec4 aTint;
uniform vec3 uEye;
uniform vec2 uRange;
`,Ot=`
  float reach = mix(uRange.x, uRange.y, aTint.a);
  float flat_ = 1.0 - smoothstep(0.75, 1.0, distance(uEye, aAnchor.xyz) / reach);
  float cy = cos(aAnchor.w), sy = sin(aAnchor.w);
  mat3 wallFrame = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y - (position.z * FINISH[int(aFinish)].w), (aSize.w + position.z * aSize.z) * max(flat_, 0.08));
  transformed = aAnchor.xyz + wallFrame * transformed;
`,kt=class{max;mesh;data;color;attrs;n=0;casters=0;constructor(e,t,n,i,a,o){this.max=o,this.data=Float32Array.from(e.data),this.color=Uint8Array.from(e.color);let s=new ae;s.setIndex(t.index);for(let e of[`position`,`normal`,`uv`])s.setAttribute(e,t.getAttribute(e));let c=(e,t,n,r=!1)=>{let i=new ue(t,n,r);return i.setUsage(me),s.setAttribute(e,i),[i,n]};this.attrs=[c(`aAnchor`,new Float32Array(o*4),4),c(`aSize`,new Float32Array(o*4),4),c(`aFinish`,new Float32Array(o),1),c(`aTint`,new Uint8Array(o*4),4,!0)],s.instanceCount=0,this.mesh=new r(s,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=a,this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=i;let l=0;this.mesh.onBeforeShadow=()=>{l=s.instanceCount,s.instanceCount=this.casters},this.mesh.onAfterShadow=()=>{s.instanceCount=l}}begin(){this.n=0}copy([e,t]){let n=Math.min(t,this.max-this.n),[r,i,a,o]=this.attrs.map(([e])=>e.array),s=this.data;for(let t=0;t<n;t++,this.n++){let n=(e+t)*mt,c=this.n*4,l=(e+t)*4;for(let e=0;e<4;e++)r[c+e]=s[n+e],i[c+e]=s[n+4+e],o[c+e]=this.color[l+e];a[this.n]=s[n+8]}}endCasters(){this.casters=this.n}end(){for(let[e,t]of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0;this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0}},At=class e{mesh=new w;material;walls=[];shapes;eye={value:new A};range={value:[B.far,B.near]};last=new A(1/0,0,0);lastFacing=new A;static async load(t,r){let[i,a]=await Promise.all([P.json(z(`facades.json`)),P.texture(`map/textures/facade_kit_basecolor.jpg`)]);a.flipY=!1,a.colorSpace=b;let o=new n({name:`facade_kit`,map:a,emissive:0xffffff,emissiveIntensity:0});return new e(i.walls,t,o,r)}constructor(e,t,n,r){this.range.value=[r.far,r.near],this.material=n;let i=pt(),a=i.map(()=>new ht);e.forEach((e,n)=>{let[,r,o,s,c,l,u,d]=e,f=Math.hypot(s-r,c-o),p=(s-r)/f,m=(c-o)/f,h=Math.atan2(m,p),g=i.map(()=>[new ht,new ht]);Et(e,n+1,t,(e,t,n,i,a,s,c,u,d,f=lt)=>{let _=g[f][e];_.data.push(r+p*t,l+n,-(o+m*t),h,i,a,c,s,u),_.color.push(d[0]*255,d[1]*255,d[2]*255,e*255)});let _=g.map((e,t)=>{let[n,r]=e.map(e=>{let n=a[t].count;for(let n of e.data)a[t].data.push(n);for(let n of e.color)a[t].color.push(n);return[n,e.count]});return{far:n,near:r}}),v=u*d+1;this.walls.push({x:(r+s)/2,y:l+v/2,z:-(o+c)/2,half:f/2,height:v,nx:m,nz:p,parts:_})});let o=et.map(e=>t.rects[e.cell]),s=e=>e.toFixed(5),c=`const vec4 CELL[${o.length}] = vec4[](${o.map(e=>`vec4(${e.map(s).join(`,`)})`).join(`,`)});
      const vec4 FINISH[${et.length}] = vec4[](${et.map(e=>`vec4(${s(e.rough)},${s(e.metal)},${s(e.glow)},${s(e.drop)})`).join(`,`)});\n`,l=e=>Object.assign(e.uniforms,{uEye:this.eye,uRange:this.range});n.onBeforeCompile=e=>{l(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Dt}${c}varying vec4 vPart;\nvarying vec3 vFinish;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          vec4 cell = normal.z > 0.5 ? CELL[int(aFinish)] : CELL[0];
          vMapUv = mix(cell.xy, cell.zw, clamp(vec2(uv.x, 1.0 - uv.y), 0.0, 1.0));
          vFinish = FINISH[int(aFinish)].xyz * vec3(1.0, 1.0, aFinish > 18.5 ? 1.0 : step(0.5, normal.z));
          // undersides and the back corner by the wall get less sky
          vPart = vec4(pow(aTint.rgb, vec3(2.2)), normal.y < -0.5 ? 0.6 : 0.8 + 0.2 * position.z);`).replace(`#include <beginnormal_vertex>`,`${Ot}\nvec3 objectNormal = wallFrame * normalize(normal / max(aSize.xyz, 1e-3));`).replace(`#include <begin_vertex>`,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vPart;
varying vec3 vFinish;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vPart.rgb * vPart.a * 1.12;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb * vFinish.z;`)},n.customProgramCacheKey=()=>`facade_kit`;let u=new g;u.onBeforeCompile=e=>{l(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Dt}${c}`).replace(`#include <begin_vertex>`,Ot)},u.customProgramCacheKey=()=>`facade_kit_depth`;let d=this.capacity(i.length);this.shapes=i.map((e,t)=>new kt(a[t],e.geometry,n,u,e.shadow,d[t])),this.mesh.name=`facade_parts`,this.shapes.forEach((e,t)=>{e.mesh.name=`facade_parts_${[`box`,`column`,`arch`,`baluster`][t]}`,this.mesh.add(e.mesh)})}get total(){return this.shapes.reduce((e,t)=>e+t.color.length/4,0)}distance(e,t,n,r){let i=t-e.x,a=r-e.z,o=i*e.nx+a*e.nz;if(o<-1.5)return 1/0;let s=Math.max(0,Math.abs(i*e.nz-a*e.nx)-e.half),c=Math.max(0,Math.abs(n-e.y)-e.height/2);return Math.hypot(o,s,c)}capacity(e){let[t,n]=this.range.value,r=Array(e).fill(0),i=Array(e);for(let a of this.walls)for(let o of[2,20]){i.fill(0);for(let r of this.walls){let s=this.distance(r,a.x+a.nx*8,o,a.z+a.nz*8);if(!(s>=t))for(let t=0;t<e;t++)i[t]+=r.parts[t].far[1]+(s<n?r.parts[t].near[1]:0)}for(let t=0;t<e;t++)r[t]=Math.max(r[t],i[t])}return r.map(e=>Math.ceil(e*1.25)+(e?1e3:1))}behind(e,t,n){return(e.x-t.x)*n.x+(e.z-t.z)*n.z+Math.abs(e.nz*n.x-e.nx*n.z)*e.half<-3}update(e,t=null){if(this.eye.value.copy(e),!(t?this.lastFacing.dot(t)<B.turnRefresh:this.lastFacing.lengthSq()>0)&&e.distanceToSquared(this.last)<B.refreshDistance**2)return!1;this.last.copy(e),t?this.lastFacing.copy(t):this.lastFacing.set(0,0,0);let n=B.refreshDistance,[r,i]=this.range.value,a=this.walls.map(t=>this.distance(t,e.x,e.y,e.z)),o=this.walls.map(n=>!t||!this.behind(n,e,t));return this.shapes.forEach((e,t)=>{e.begin(),this.walls.forEach((i,o)=>a[o]<B.shadowDistance&&a[o]<r+n&&e.copy(i.parts[t].far)),e.endCasters(),this.walls.forEach((i,s)=>o[s]&&a[s]>=B.shadowDistance&&a[s]<r+n&&e.copy(i.parts[t].far)),this.walls.forEach((r,s)=>o[s]&&a[s]<i+n&&e.copy(r.parts[t].near)),e.end()}),!0}},jt=class{movers=[];loops;time=0;constructor(e,t){this.loops=(e.traffic??[]).map(([e,t])=>{let n=Math.max(1.6,e/4),r=e=>e.map(([t,r],i)=>{let a=e[Math.max(i-1,0)],o=e[Math.min(i+1,e.length-1)],s=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return new A(t-(o[1]-a[1])/s*n,.02,-(r+(o[0]-a[0])/s*n))}),i=[...r(t),...r([...t].reverse())];i.push(i[0]);let a=[0];for(let e=1;e<i.length;e++)a.push(a[e-1]+i[e].distanceTo(i[e-1]));return{pts:i,len:a,total:a[a.length-1]}});let n=this.loops.reduce((e,t)=>e+t.total,0);this.loops.forEach((e,r)=>{let i=Math.min(Math.round(t*e.total/n),Math.floor(e.total/16));for(let e=0;e<i;e++){let t=W.traffic.kinds;this.movers.push({name:t[(r*5+e*3)%t.length],loop:r,at:(e+.25*(e*7%3))/i})}})}update(e,t){this.time+=e,this.movers.forEach((e,n)=>{let r=this.loops[e.loop],i=W.traffic.speed[0]+e.loop*37%10*.1*(W.traffic.speed[1]-W.traffic.speed[0]),a=(e.at*r.total+this.time*i)%r.total,[o,s]=[this.along(r,a-1.6),this.along(r,(a+1.6)%r.total)];t(n,(o.x+s.x)/2,o.y,(o.z+s.z)/2,Math.atan2(-(s.z-o.z),s.x-o.x))})}along(e,t){t<0&&(t+=e.total);let n=1;for(;n<e.len.length-1&&e.len[n]<t;)n++;return new A().lerpVectors(e.pts[n-1],e.pts[n],(t-e.len[n-1])/Math.max(e.len[n]-e.len[n-1],.001))}};function Mt(){let e=[],t=[],n=[],r=(n,r,i,a=0)=>(e.push(n,r,i),t.push(a),e.length/3-1),i=r(.5,.02,0),a=[r(-.5,.02,-.1),r(-.5,.02,.1)],o=[r(.12,.13,0),r(.12,0,.11),r(.12,-.11,0),r(.12,0,-.11)],s=r(-.25,.04,0);for(let e=0;e<4;e++)n.push(i,o[(e+1)%4],o[e],s,o[e],o[(e+1)%4]);n.push(s,a[0],a[1]);for(let e of[1,-1]){let t=r(.2,.06,e*.06),i=r(-.14,.06,e*.06),a=r(.24,.06,e*.42,e*.36),o=r(-.12,.06,e*.42,e*.36),s=r(.02,.06,e*.85,e*.79);n.push(t,i,a,i,o,a,a,o,s)}let c=new j;return c.setAttribute(`position`,new N(new Float32Array(e),3)),c.setAttribute(`aWing`,new N(new Float32Array(t),1)),c.setIndex(n),c.computeVertexNormals(),c}var X=(e,t)=>e+Math.random()*(t-e),Nt=class{mesh;birds=[];flocks=[];fly;time={value:0};day=!0;scares=[];constructor(e){let t=W.birds,n=e.playArea;for(let e=0;e<t.crows;e++){let t=Math.floor(e/4),r=new A(n.minE+(t*.618+.2)%1*(n.maxE-n.minE),0,-(n.minN+(t*.381+.35)%1*(n.maxN-n.minN)));this.birds.push({flock:-1,home:r,radius:X(14,38),height:X(19,36),speed:X(6,9)*(Math.random()<.2?-1:1),phase:X(0,60),size:X(.42,.5),pos:new A,yaw:0})}let r=(e.props?.manhole??[]).filter(([e,t])=>e>n.minE+15&&e<n.maxE-15&&t>n.minN+15&&t<n.maxN-15);for(let e=0;e<Math.min(t.flocks,r.length);e++){let[n,i]=r[Math.floor((e+.5)/t.flocks*r.length)],a=new A(n,.06,-i);this.flocks.push({centre:a,air:0});for(let r=0;r<t.perFlock;r++){let t=r*2.4,a=.45*Math.sqrt(r+.6),o=new A(n+Math.cos(t)*a,.06,-i+Math.sin(t)*a);this.birds.push({flock:e,home:o.clone(),radius:X(5,10),height:X(8,13),speed:X(8,11),phase:X(0,60),size:X(.3,.35),pos:o,yaw:X(0,6.28)})}}let a=new i({name:`birds`,side:2});a.onBeforeCompile=e=>{e.uniforms.uBirdTime=this.time,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aWing;
attribute vec2 aFly;
uniform float uBirdTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          // wings beat and glide in turns; on the ground they are folded
          float beat = sin(uBirdTime * 17.0 + aFly.y * 9.0) * smoothstep(-0.2, 0.5, sin(uBirdTime * 0.9 + aFly.y));
          float reach = abs(aWing);
          transformed.y += reach * (0.12 + 0.75 * beat) * aFly.x;
          transformed.z -= aWing * (1.0 - aFly.x) * 0.9;
          transformed.x -= reach * (1.0 - aFly.x) * 0.35;`)};let o=Mt();this.fly=new ue(new Float32Array(this.birds.length*2),2),this.fly.setUsage(me),o.setAttribute(`aFly`,this.fly),this.mesh=new ce(o,a,this.birds.length),this.mesh.name=`birds`,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(me);let s=new m;this.birds.forEach((e,t)=>{let n=X(.8,1.25);this.mesh.setColorAt(t,e.flock<0?s.setRGB(.018*n,.018*n,.021*n):s.setRGB(.17*n,.18*n,.21*n)),this.fly.setY(t,e.phase)})}setDay(e){this.day=e}scare(e,t){this.scares.push({at:e.clone(),r:t})}update(e,t){this.time.value+=e;let n=this.time.value;for(let n of this.flocks)n.air>0&&(n.air=Math.max(0,n.air-e)),(n.centre.distanceToSquared(t)<W.birds.shy**2||this.scares.some(e=>e.at.distanceToSquared(n.centre)<e.r*e.r))&&n.air<4&&(n.air=X(11,18));this.scares.length=0,this.birds.forEach((t,r)=>{let i=t.flock<0,a=1,o=t.size;if(i){let i=n*t.speed/t.radius+t.phase,a=t.radius*(1+.25*Math.sin(i*.37+t.phase));this.steer(t,It.set(t.home.x+Math.cos(i)*a,t.height+2.5*Math.sin(i*.53),t.home.z-Math.sin(i)*a),e,12),!this.day&&r%5&&(o=0)}else{let r=this.flocks[t.flock];if(this.day||(o=0),r.air>2.2){let i=n*t.speed/t.radius+t.phase*.08;this.steer(t,It.set(r.centre.x+Math.cos(i)*t.radius,t.height,r.centre.z-Math.sin(i)*t.radius),e,t.speed)}else t.pos.distanceToSquared(t.home)>.02?this.steer(t,t.home,e,9):(a=0,t.pos.y=t.home.y,Math.random()<e*.5&&(t.yaw+=X(-1.4,1.4)))}this.fly.setX(r,a);let s=a?0:Math.max(0,Math.sin(n*2.1+t.phase))**6*.6;zt.compose(t.pos,Bt.setFromAxisAngle(Pt,t.yaw).multiply(Vt.setFromAxisAngle(Ft,-s)),Rt.setScalar(o)),this.mesh.setMatrixAt(r,zt)}),this.mesh.instanceMatrix.needsUpdate=!0,this.fly.needsUpdate=!0}steer(e,t,n,r){let i=Lt.subVectors(t,e.pos),a=i.length();if(e.pos.lengthSq()===0||a>120){e.pos.copy(t);return}let o=Math.min(a,r*n*Math.min(1.6,.5+a));if(a>1e-4&&e.pos.addScaledVector(i,o/a),Math.hypot(i.x,i.z)>.01){let t=Math.atan2(-i.z,i.x);e.yaw+=Math.atan2(Math.sin(t-e.yaw),Math.cos(t-e.yaw))*Math.min(1,n*6)}}},Pt=new A(0,1,0),Ft=new A(0,0,1),It=new A,Lt=new A,Rt=new A,zt=new h,Bt=new y,Vt=new y;function Ht(e){let t=e.props?.power_pole??[],n=[],r=W.wires;for(let e=0;e+1<t.length;e++){let[i,a]=[t[e],t[e+1]],o=Math.hypot(i[0]-a[0],i[1]-a[1]);if(o>r.maxSpan||o<8)continue;let s=-(a[1]-i[1])/o,c=(a[0]-i[0])/o;for(let[e,t,l]of r.lines){let r=n=>[i[0]+(a[0]-i[0])*n+s*e,i[2]+(a[2]-i[2])*n+t-4*l*n*(1-n)*(o/30),-(i[1]+(a[1]-i[1])*n+c*e)];for(let e=0;e<8;e++)n.push(...r(e/8),...r((e+1)/8))}}if(!n.length)return null;let i=new j;i.setAttribute(`position`,new N(new Float32Array(n),3));let a=new de(i,new M({name:`wires`,color:789518,transparent:!0,opacity:.8}));return a.name=`wires`,a.matrixAutoUpdate=!1,a}function Ut(...e){let t=new w;t.name=`ambient`;for(let n of e)n&&t.add(`isObject3D`in n?n:n.mesh);return t}R.fog_pars_vertex=R.fog_pars_vertex.replace(`varying float vFogDepth;`,`varying float vFogDepth;
  varying vec3 vFogView;`),R.fog_vertex=R.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = - mvPosition.z;
  vFogView = mvPosition.xyz;`),R.fog_pars_fragment=R.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying float vFogDepth;
  varying vec3 vFogView;`),R.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  #else
    float hazeAmount = ${Ne.amount.toFixed(3)} * (1.0 - exp(-max(vFogDepth - ${Ne.start.toFixed(1)}, 0.0) / ${Ne.reach.toFixed(1)}));
    float fogFactor = max(smoothstep(fogNear, fogFar, vFogDepth), hazeAmount);
    #if defined( RE_Direct ) && ( NUM_DIR_LIGHTS > 0 )
      float towardsSun = max(dot(normalize(vFogView), directionalLights[0].direction), 0.0);
      gl_FragColor.rgb += directionalLights[0].color * (hazeAmount * ${Ne.sun.toFixed(3)} * towardsSun * towardsSun * towardsSun * towardsSun);
    #endif
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif
`;var Wt=`
uniform samplerCube uProbe;
uniform vec4 uProbeAt;
vec3 probeLook(vec3 dir, float rough) {
  // the point of the sphere around the probe that this ray reaches
  vec3 from = vSurf - uProbeAt.xyz;
  float b = dot(from, dir), c = dot(from, from) - PROBE_RADIUS * PROBE_RADIUS;
  vec3 at = from + dir * (-b + sqrt(max(b * b - min(c, 0.0), 0.0)));
  return textureLod(uProbe, at, rough * PROBE_LODS).rgb;
}
`,Gt=`
  #if defined( RE_IndirectSpecular ) && defined( USE_ENVMAP )
    if (uProbeAt.w > 0.0 && material.roughness < 0.75) {
      vec3 probeDir = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir, geometryNormal), viewMatrix);
      radiance = mix(probeLook(probeDir, material.roughness), radiance, smoothstep(0.5, 0.75, material.roughness));
    }
  #endif
`,Kt=`#define PROBE_RADIUS ${ke.radius.toFixed(1)}\n#define PROBE_LODS ${(Math.log2(ke.size)*.8).toFixed(2)}\n`,qt=class{zones=new Map;targets=new Map;of(e){let t=e??``,n=this.zones.get(t);return n||this.zones.set(t,n={uProbe:{value:null},uProbeAt:{value:new T(0,0,0,0)}}),n}capture(e,t,n,r,i){let o=t.children.filter(e=>e.visible&&!r(e));o.forEach(e=>e.visible=!1);let s=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;for(let e of this.zones.values())e.uProbeAt.value.w=0,e.uProbe.value=null;for(let r of this.zones.keys()){let o=n.get(r);if(!o)continue;let s=this.targets.get(r);s||(s=new L(ke.size,{type:f,generateMipmaps:!0,minFilter:ne,magFilter:k}),this.targets.set(r,s)),i(...o);let c=new a(.3,ke.far,s);c.position.set(...o),c.updateMatrixWorld(!0),c.update(e,t)}for(let[e,t]of this.zones){let r=this.targets.get(e),i=n.get(e);r&&i&&(t.uProbe.value=r.texture,t.uProbeAt.value.set(...i,1))}e.shadowMap.autoUpdate=s,o.forEach(e=>e.visible=!0)}dispose(){this.targets.forEach(e=>e.dispose())}},Jt={uRoomDay:{value:new m(.1,.1,.1)},uRoomLamp:{value:0},uRoomLit:{value:0}};function Yt(e,t,n){Jt.uRoomDay.value.copy(e),Jt.uRoomLamp.value=t,Jt.uRoomLit.value=n}var Xt=e=>e===`curtain`||e===`ribbon`,Z=e=>e.toFixed(4);function Zt(e){let t=Xt(e);return`
uniform vec3 uRoomDay;
uniform float uRoomLamp;
uniform float uRoomLit;
vec3 roomGlow = vec3(0.0);
float roomGlass = 0.0;
float roomHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1137, 0.0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
vec3 roomTone(float h) {
  ${t?`return mix(vec3(0.62, 0.62, 0.6), vec3(0.46, 0.5, 0.54), h);`:`return h < 0.2 ? vec3(0.42, 0.6, 0.5) : h < 0.4 ? vec3(0.68, 0.6, 0.42) : h < 0.58 ? vec3(0.4, 0.54, 0.66)
      : h < 0.76 ? vec3(0.66, 0.46, 0.42) : vec3(0.7, 0.68, 0.62);`}
}
/** p: where the ray enters (x across the room, y above its floor, z = 0); d: its direction, z into the building. */
vec3 roomLook(vec3 p, vec3 d, vec3 size, vec3 id, bool shopRoom, float sharp) {
  float h1 = roomHash(id), h2 = roomHash(id + 11.7), h3 = roomHash(id + 23.1), h4 = roomHash(id + 37.9);
  // whole office floors tend to be lit or dark together
  float share = ${t?`uRoomLit * (0.45 + 1.1 * roomHash(vec3(id.y, id.z, 5.0)))`:`uRoomLit`};
  float lit = shopRoom ? step(h1, 0.92) : step(h1, share);
  vec3 lampTint = ${t?`mix(vec3(0.82, 0.93, 1.0), vec3(1.0, 0.9, 0.74), step(0.7, h2))`:`h2 < 0.55 ? vec3(1.0, 0.63, 0.3) : h2 < 0.85 ? vec3(0.8, 0.95, 1.0) : vec3(1.0, 0.82, 0.58)`};
  if (shopRoom) lampTint = mix(vec3(1.0, 0.72, 0.4), vec3(0.95, 0.95, 0.9), step(0.6, h2));
  vec3 lampNow = lampTint * lit * uRoomLamp * (0.7 + 0.6 * h3);
  vec3 tone = roomTone(h3);
  if (shopRoom) tone = mix(vec3(0.6, 0.5, 0.36), vec3(0.62, 0.62, 0.58), step(0.5, h3));
  vec3 flatLook = tone * (uRoomDay * 0.5 + lampNow * 0.42);
  #ifndef ROOM_FULL
    return flatLook * (0.75 + 0.35 * p.y / size.y);
  #else
  if (sharp <= 0.0) return flatLook;
  vec3 inv = 1.0 / (abs(d) + 1e-4);
  vec3 reach = vec3(d.x > 0.0 ? size.x - p.x : p.x, d.y > 0.0 ? size.y - p.y : p.y, size.z) * inv;
  float t = min(reach.x, min(reach.y, reach.z));
  vec3 q = p + d * t;
  vec3 col = tone;
  float own = 0.0;
  if (t == reach.y) {
    if (d.y > 0.0) {
      col = vec3(0.72);
      ${t?`// ceiling panels
      vec2 c = fract(vec2(q.x, q.z) / vec2(2.4, 1.8)) - 0.5;
      own = step(abs(c.x), 0.25) * step(abs(c.y), 0.16) * 2.4;`:``}
    } else col = ${t?`vec3(0.12, 0.13, 0.15)`:`mix(vec3(0.3, 0.16, 0.1), vec3(0.34, 0.33, 0.3), step(0.5, h4))`};
  } else if (t == reach.z) {
    if (shopRoom) {
      // shelves of goods
      vec2 cell = floor(vec2(q.x / 0.16, q.y / 0.42));
      float k = roomHash(vec3(cell, id.x));
      vec2 in_ = fract(vec2(q.x / 0.16, q.y / 0.42));
      float item = step(0.12, in_.x) * step(0.1, in_.y) * step(in_.y, 0.35 + 0.5 * k) * step(q.y, 2.15);
      col = mix(vec3(0.22, 0.14, 0.09), 0.25 + 0.75 * vec3(roomHash(vec3(cell, 1.0)), roomHash(vec3(cell, 2.0)), roomHash(vec3(cell, 3.0))), item);
    } else {
      ${t?`col = mix(tone, vec3(0.16, 0.19, 0.22), step(0.45, fract(q.x / 2.7)) * step(q.y, 2.2));`:`// a dark doorway, a framed picture or calendar
      float door = step(abs(q.x - size.x * (0.2 + 0.6 * h2)), 0.45) * step(q.y, 2.05);
      col = mix(col, vec3(0.1, 0.07, 0.05), door);
      vec2 pic = abs(q.xy - vec2(size.x * (0.25 + 0.5 * h4), 1.65)) - vec2(0.22, 0.3);
      if (max(pic.x, pic.y) < 0.0 && door < 0.5) col = mix(vec3(0.5, 0.2, 0.12), vec3(0.15, 0.3, 0.42), h1);`}
    }
  }
  // light falls off from the lamp, corners are dim, daylight fades with depth
  vec3 lampAt = vec3(size.x * 0.5, size.y - 0.25, size.z * 0.45);
  vec3 away = q - lampAt;
  float fall = 1.25 / (1.0 + 0.22 * dot(away, away));
  vec3 edge = min(q, size - q);
  float corner = min(1.0, 0.45 + 0.9 * min(min(edge.x + edge.y, edge.y + edge.z), edge.x + edge.z));
  vec3 look = col * corner * (uRoomDay * (0.9 / (1.0 + 0.5 * q.z)) + lampNow * fall) + lampNow * own;
  // furniture and people stand on one plane part of the way in
  float dp = size.z * (0.32 + 0.3 * h4);
  float tp = dp / max(d.z, 1e-3);
  if (tp < t) {
    vec3 s = p + d * tp;
    vec3 thing = vec3(-1.0);
    ${t?`float seat = fract(s.x / 1.6);
    if (s.y < 0.74) thing = vec3(0.2, 0.19, 0.18);
    else if (s.y < 1.16 && abs(seat - 0.5) < 0.17) thing = vec3(0.04);`:`
    float block = size.x * (0.2 + 0.6 * h2);
    if (shopRoom) { if (s.y < 0.95) thing = vec3(0.3, 0.2, 0.13); }
    else if (h4 < 0.5) { if (abs(s.x - block) < 0.5 && s.y < 1.95) thing = vec3(0.2, 0.12, 0.08); }
    else if (s.y < 0.7 && abs(s.x - block) < 0.9) thing = vec3(0.34, 0.26, 0.3);`}
    if (fract(h3 * 7.0) < (shopRoom ? 0.8 : ${t?`0.3`:`0.16`}) * lit) {
      vec2 m = s.xy - vec2(size.x * (0.2 + 0.6 * fract(h1 * 13.0)), 0.0);
      float body = step(abs(m.x), 0.21 - 0.05 * smoothstep(1.2, 1.45, m.y)) * step(m.y, 1.42);
      float head = step(length((m - vec2(0.0, 1.56)) * vec2(1.15, 1.0)), 0.12);
      if (body + head > 0.0) thing = mix(0.12 + 0.5 * vec3(h2, fract(h3 * 3.0), fract(h4 * 5.0)), vec3(0.24, 0.14, 0.1), head);
    }
    if (thing.x >= 0.0) {
      vec3 b = s - lampAt;
      look = thing * (uRoomDay * 0.5 + lampNow * 0.9 / (1.0 + 0.25 * dot(b, b)));
      ${t?`if (s.y > 0.8 && thing.x < 0.05 && abs(seat - 0.5) < 0.15) look += vec3(0.1, 0.16, 0.24) * lit * uRoomLamp * step(0.4, roomHash(vec3(floor(s.x / 1.6), id.yz)));`:``}
    }
  }
  return mix(flatLook, look, sharp);
  #endif
}
/** Curtains and blinds just behind the pane: alpha in w. u, v run 0..1 over the opening, x in metres. */
vec4 roomCover(float u, float v, float x, vec3 id) {
  float h1 = roomHash(id + 3.3), h2 = roomHash(id + 5.9), h3 = roomHash(id + 7.7);
  float lit = step(roomHash(id), uRoomLit);
  ${t?`float down = h1 < 0.45 ? 0.75 * h2 : 0.0;
  float on = step(1.0 - down, v);
  vec3 cloth = vec3(0.5, 0.5, 0.47) * (0.8 + 0.2 * step(0.35, fract(v * 24.0)));`:`float side = 0.12 + 0.42 * h2;
  float on = h1 < 0.3 ? step(min(u, 1.0 - u), side * 0.55) : h1 < 0.55 ? step(u, side) : h1 < 0.78 ? step(v, 0.45 + 0.15 * h2) : 0.0;
  float folds = 0.68 + 0.32 * sin(x * 52.0 + 2.0 * sin(x * 9.0 + h3 * 9.0));
  vec3 cloth = (h3 < 0.25 ? vec3(0.5, 0.16, 0.1) : h3 < 0.45 ? vec3(0.55, 0.43, 0.22) : h3 < 0.62 ? vec3(0.16, 0.28, 0.4) : h3 < 0.8 ? vec3(0.28, 0.4, 0.2) : vec3(0.55, 0.52, 0.46)) * folds;`}
  vec3 tint = roomHash(id + 11.7) < 0.55 ? vec3(1.0, 0.63, 0.3) : vec3(0.85, 0.95, 1.0);
  return vec4(cloth * (uRoomDay * 1.5 + tint * lit * uRoomLamp * 0.4), on);
}
`}function Qt(e,t){let n=Xt(e),r=Ae,i=n?r.officeBays:1;return`
    roomGlass = smoothstep(0.62, 0.85, texture2D(metalnessMap, vMetalnessMapUv).b);
    if (roomGlass > 0.02) {
      vec3 toWall = vSurf - cameraPosition;
      // texture metres per real metre, along and up (walls are stretched to whole bays and floors)
      vec2 gu = vec2(dFdx(wallAt.x), dFdy(wallAt.x)), gv = vec2(dFdx(wallAt.y), dFdy(wallAt.y));
      float su = dot(vec2(dFdx(along), dFdy(along)), gu) / max(dot(gu, gu), 1e-9);
      float sv = dot(vec2(dFdx(vSurf.y), dFdy(vSurf.y)), gv) / max(dot(gv, gv), 1e-9);
      su = abs(su) < 0.3 ? 1.0 : clamp(su, -2.0, 2.0);
      sv = clamp(sv, 0.6, 1.6);
      vec3 d = normalize(vec3(dot(toWall, wallT) / su, toWall.y / sv, max(-dot(toWall, wallN), 0.02)));
      float storey = floor(wallAt.y / 3.2);
      float foot = vSurf.y - (wallAt.y - storey * 3.2) * sv;
      vec3 id = vec3(floor(wallAt.x / ${Z(3.2*i)}), floor(foot / (3.2 * sv) + 0.5), floor(dot(vSurf, wallN) * 2.0 + 0.25) + 31.0 * floor(wallN.x * 3.0 + 0.5));
      vec3 p = vec3(mod(wallAt.x, ${Z(3.2*i)}), wallAt.y - storey * 3.2, 0.0);
      bool ground = wallAt.y < 3.2;
      float pixel = max(length(gu), length(gv));
      float sharp = 1.0 - smoothstep(0.12, 0.5, pixel);
      ${t?`// the side of the opening hides part of the pane when seen at an angle
      vec2 slide = clamp(d.xy / d.z, -3.0, 3.0) * ${Z(n?r.revealOffice:r.reveal)};
      float seen = smoothstep(0.62, 0.85, texture2D(metalnessMap, vMetalnessMapUv + vec2(slide.x / 12.8, -slide.y / 14.4)).b);
      float jamb = roomGlass * (1.0 - seen) * sharp;
      diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(map, vMapUv + vec2(slide.x / 12.8, -slide.y / 14.4)).rgb * 0.5, jamb);
      roomGlass *= 1.0 - jamb;`:``}
      vec3 look = roomLook(p, d, vec3(${Z(3.2*i)}, 3.05, ${n?Z(r.depthOffice):`${Z(r.depth)} + 1.6 * roomHash(id + 2.0)`}), id, ${e===`arcade`?`ground`:`false`}, sharp);
      ${n?`float pane = floor(wallAt.x / ${Z(e===`curtain`?1.6:12.8/12)});
      vec4 cover = roomCover(0.0, clamp((p.y - ${Z(e===`curtain`?0:.95)}) / ${Z(e===`curtain`?2.6:1.6)}, 0.0, 1.0), p.x, vec3(pane, id.yz));`:`vec4 cover = roomCover(clamp((mod(wallAt.x, 3.2) - 0.7) / 1.8, 0.0, 1.0), clamp((p.y - 0.9) / 1.45, 0.0, 1.0), p.x, id);
      ${e===`arcade`?`if (ground) cover.w = 0.0;`:``}`}
      look = mix(look, cover.rgb, cover.w${t?``:` * 0.8`});
      float glance = pow(1.0 - clamp(d.z, 0.0, 1.0), 4.0);
      roomGlow = look * roomGlass * (1.0 - 0.75 * glance) * ${Z(n?r.throughOffice:r.through)};
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${(n?r.tintOffice:r.tint).map(Z).join(`, `)}), roomGlass);
    }`}var $t=[12.8,14.4],en={value:0},tn={value:0};function nn(){tn.value=performance.now()/1e3%3600}var rn=`
varying vec3 vSurf;
uniform sampler2D uNoise;
uniform float uTone;
#ifdef SURF_MASK
uniform sampler2D uGroundMask;
uniform vec4 uGroundRect;
#endif
#ifdef SURF_WORN
uniform sampler2D uWornMap;
uniform sampler2D uWornNormal;
#endif
#ifdef SURF_DETAIL
uniform sampler2D uDetail;
#endif
vec2 surfBump = vec2(0.0);
float surfWorn = 0.0;
float surfRough = 0.0;
float surfPuddle = 0.0;
float surfFlat = 0.0;
uniform float uWet;
float wear = 1.0;
`,an=`
#ifdef SURF_MASK
float litterHash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void litterLayer(inout vec3 ground, inout float flatten, vec2 at, float cell, float amount, float px) {
  vec2 id = floor(at / cell), f = fract(at / cell) - 0.5;
  float h = litterHash(id);
  if (h >= amount) return;
  float a = litterHash(id + 7.3), b = litterHash(id + 19.1), kind = litterHash(id + 31.7);
  f -= (vec2(a, b) - 0.5) * 0.45;
  float c = cos(a * 40.0), s = sin(a * 40.0);
  f = mat2(c, s, -s, c) * f * cell; // metres from its middle
  vec3 tone;
  float d, shade;
  vec2 lift = vec2(0.008, 0.006);
  if (kind < 0.62) { // leaf
    vec2 size = vec2(0.028, 0.062) * (0.7 + 0.6 * b);
    d = (length(f / size) - 1.0) * size.x;
    shade = (length((f + lift) / size) - 1.0) * size.x;
    tone = mix(vec3(0.20, 0.11, 0.03), b > 0.5 ? vec3(0.30, 0.21, 0.04) : vec3(0.10, 0.13, 0.03), a) * (f.x > 0.0 ? 1.0 : 0.72);
  } else if (kind < 0.9) { // paper, plastic packet
    vec2 size = vec2(0.05, 0.035 + 0.05 * a) * (0.7 + 0.6 * b);
    vec2 e = abs(f + 0.006 * sin(f.yx * 90.0)) - size, e2 = abs(f + lift) - size;
    d = max(e.x, e.y);
    shade = max(e2.x, e2.y);
    tone = kind < 0.77 ? vec3(0.52, 0.50, 0.44) : kind < 0.82 ? vec3(0.42, 0.26, 0.04) : kind < 0.86 ? vec3(0.09, 0.22, 0.16) : vec3(0.28, 0.2, 0.28);
    tone *= 0.75 + 0.35 * step(0.0, f.x + 0.4 * f.y);
  } else { // clay cup, seen from above
    float l = length(f);
    d = l - 0.034;
    shade = length(f + lift * 1.6) - 0.036;
    tone = vec3(0.30, 0.12, 0.05) * (l < 0.024 ? 0.35 : 1.0);
  }
  float edge = max(px, 0.002);
  ground *= 1.0 - 0.5 * (1.0 - smoothstep(0.0, edge + 0.006, shade));
  float cover = 1.0 - smoothstep(-edge, edge, d);
  ground = mix(ground, tone, cover);
  flatten = max(flatten, cover);
}
void litter(inout vec3 ground, inout float flatten, float amount) {
  float far = length(vViewPosition);
  if (far > 26.0 || amount <= 0.0) return;
  float px = far * 0.0011;
  float near = 1.0 - smoothstep(16.0, 26.0, far);
  vec3 was = ground;
  litterLayer(ground, flatten, vSurf.xz, 0.31, amount, px);
  litterLayer(ground, flatten, vSurf.zx + 51.7, 0.47, amount * 0.8, px);
  ground = mix(was, ground, near);
  flatten *= near;
}
#endif
`,on=`
    #ifdef SURF_MASK
      if (vSurf.y < 1.0 && vSurf.y > -0.3) litter(diffuseColor.rgb, surfFlat, LITTER_AMOUNT);
    #endif`,sn=`
    #ifdef SURF_MASK
      if (uWet > 0.0 && vSurf.y < 1.0 && vSurf.y > -0.3) {
        float hollow = texture2D(uNoise, vSurf.xz / 19.0).r * 0.62 + n2.g * 0.3 + 0.04 * n.r + LOW;
        float level = mix(1.12, 0.64, uWet);
        surfPuddle = smoothstep(level, level + 0.035, hollow);
        float damp = max(smoothstep(level - 0.34, level, hollow), uWet * 0.55);
        diffuseColor.rgb *= 1.0 - 0.42 * damp - 0.25 * surfPuddle;
        surfRough -= 0.42 * damp * (0.75 + 0.5 * n2.r);
      }
    #endif`,cn={road:`
    #ifdef SURF_WORN
      surfWorn = smoothstep(0.0, 0.07, n.g * 0.35 + n2.g * 0.65 - 1.0 + mix(WORN_SHARE.x, WORN_SHARE.y, age));
      diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(uWornMap, vSurf.xz / WORN_TILE).rgb, surfWorn);
    #endif
    float track = mask.r * (0.6 + 0.4 * n2.r) * wear;
    diffuseColor.rgb *= 1.0 - 0.24 * track;
    surfRough -= 0.12 * track;
    float cut = smoothstep(0.35, 0.6, mask.b) * min(wear, 1.0);
    float seam = cut * (1.0 - cut) * 4.0;
    diffuseColor.rgb *= 1.0 - 0.24 * cut - 0.3 * seam;
    surfWorn *= 1.0 - cut;
    float dust = mask.g * smoothstep(0.15, 0.75, n2.g);
    diffuseColor.rgb = mix(diffuseColor.rgb, DUST, 0.5 * dust * wear);
    #ifdef SURF_MASK
      // oil dripped where traffic waits
      float oil = smoothstep(0.74, 0.92, texture2D(uNoise, vSurf.xz / 3.3).r) * smoothstep(0.1, 0.6, mask.r + 0.4 * n.g);
      diffuseColor.rgb *= 1.0 - 0.4 * oil;
      surfRough -= 0.22 * oil;
    #endif
    ${on.replace(`LITTER_AMOUNT`,`(0.02 + 0.5 * mask.g * n2.r) * (0.45 + 0.4 * wear)`)}
    ${sn.replace(`LOW`,`0.3 * mask.g + 0.07 * mask.r`)}`,pave:`
    #ifdef SURF_SLAB
      // polished stone slabs, 1.2 x 0.6 m in running bond
      vec2 slabAt = vSurf.xz / vec2(1.2, 0.6);
      slabAt.x += 0.5 * mod(floor(slabAt.y), 2.0);
      vec2 slabEdge = (0.5 - abs(fract(slabAt) - 0.5)) * vec2(1.2, 0.6);
      float slabPx = length(vViewPosition) * 0.0016;
      float slabTone = fract(sin(dot(floor(slabAt), vec2(12.99, 78.23))) * 43758.5);
      diffuseColor.rgb *= (0.82 + 0.4 * slabTone) * (1.0 - 0.6 * (1.0 - smoothstep(0.003, 0.008 + slabPx, min(slabEdge.x, slabEdge.y))) / (1.0 + 20.0 * slabPx));
      surfRough += 0.12 * (slabTone - 0.5);
    #endif
    float dust = mask.g * smoothstep(0.1, 0.8, n2.g);
    diffuseColor.rgb = mix(diffuseColor.rgb, DUST * 0.8, min(0.5 * dust * wear, 0.7));
    diffuseColor.rgb *= 1.0 - 0.22 * wear * smoothstep(0.72, 0.95, n2.r);
    #if defined( SURF_MASK ) && ! defined( SURF_SLAB )
      // blocks have gone and sand shows; red betel stains by the walls and kerbs
      float gone = smoothstep(0.845, 0.865, n.g * 0.42 + n2.g * 0.42 + 0.2 * texture2D(uNoise, vSurf.xz / 1.9).g) * street;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.23, 0.18, 0.12) * (0.7 + 0.6 * n2.r), gone);
      surfFlat = gone;
      float spat = smoothstep(0.86, 0.95, texture2D(uNoise, vSurf.zx / 0.83).g) * smoothstep(0.55, 0.85, n2.r + 0.4 * mask.g) * street;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.035, 0.02), 0.55 * spat);
    #endif
    ${on.replace(`LITTER_AMOUNT`,`(0.035 + 0.45 * mask.g * n2.r) * (0.45 + 0.4 * wear)`)}
    ${sn.replace(`LOW`,`0.18 * mask.g`)}`,soil:`
    float dry = smoothstep(0.6, 0.95, n.g * 0.6 + n2.g * 0.4) + 0.7 * mask.g;
    diffuseColor.rgb = mix(diffuseColor.rgb, DRY * (0.6 + 2.5 * diffuseColor.g), 0.45 * min(dry, 1.0));
    float earth = smoothstep(0.66, 0.82, n.r * 0.5 + n2.r * 0.5 + 0.25 * mask.g);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.155, 0.115, 0.07) * (0.7 + 0.6 * n2.g), 0.8 * earth);`,wall:`
    float streak = texture2D(uNoise, vec2((vSurf.x + vSurf.z) * 0.31, vSurf.y * 0.018)).g;
    diffuseColor.rgb *= 1.03 - 0.2 * smoothstep(0.62, 0.98, streak);`,roof:`
    diffuseColor.rgb *= 1.0 - 0.14 * smoothstep(0.6, 0.85, n2.g);
    surfRough -= 0.15 * smoothstep(0.7, 0.9, n2.g);`,facade:`
    float plaster = 1.0 - smoothstep(0.1, 0.35, texture2D(metalnessMap, vMetalnessMapUv).b);
    vec3 wallN = normalize(vWallN); // from the mesh: screen derivatives are too rough to tell rooms apart
    vec3 wallT = normalize(vec3(wallN.z, 0.0, -wallN.x) + vec3(1e-5, 0.0, 0.0));
    float along = dot(vSurf, wallT);
    vec2 wallAt = vec2(vMapUv.x * FACADE_M.x, (1.0 - vMapUv.y) * FACADE_M.y); // texture metres: along, above its foot
    float side = along + 17.0 * wallN.x + 41.0 * wallN.z; // so two sides of a house differ
    #ifdef SURF_DETAIL
      vec3 det = texture2D(uDetail, vMapUv * FACADE_M / DETAIL_TILE).rgb;
      diffuseColor.rgb *= mix(1.0, det.b * 2.0, plaster);
      surfBump = (det.rg * 2.0 - 1.0) * DETAIL_NORMAL * plaster;
      {
        vec3 w = texture2D(uNoise, vec2(side, vSurf.y) / 9.7).rgb;
        vec3 w2 = texture2D(uNoise, vec2(vSurf.y, side) / 2.3).rgb;
        float storeyAt = mod(wallAt.y, 3.2) / 3.2;
        float top = step(12.8, wallAt.y);
        // rain carries dirt down from the ledges: long thin runs, strongest right under each slab and the parapet
        float run = texture2D(uNoise, vec2(side * 0.43, vSurf.y * 0.021)).g;
        float runs = smoothstep(0.52, 0.95, run) * (0.35 + 0.65 * storeyAt) * (0.5 + 0.9 * w.r) + 0.5 * top * smoothstep(0.35, 0.8, run);
        diffuseColor.rgb *= 1.0 - plaster * GRIME * runs * vec3(0.5, 0.52, 0.58);
        // paint that has come off shows the grey render under it, with a lighter lip
        float off = w.g * 0.62 + w2.g * 0.38 + 0.1 * smoothstep(2.6, 0.0, vSurf.y);
        float bare = smoothstep(PEEL, PEEL + 0.015, off) * plaster;
        float lip = smoothstep(PEEL - 0.02, PEEL, off) * plaster * (1.0 - bare);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.225, 0.2) * (0.7 + 0.6 * w2.r), bare * 0.85);
        diffuseColor.rgb *= 1.0 + 0.16 * lip;
        // moss and black algae where it stays wet: the foot, and under the parapet
        float wet = smoothstep(1.5 * w.r + 0.15, 0.0, vSurf.y) + 0.45 * top * smoothstep(0.5, 0.9, w.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.055, 0.032), plaster * min(0.62 * wet * (0.4 + 0.6 * w2.g), 0.6));
        surfRough += 0.08 * runs * plaster;
      }
    #else
      float damp = texture2D(uNoise, vec2(side * 0.11, vSurf.y * 0.05)).g;
      diffuseColor.rgb *= 1.0 - plaster * (0.1 * smoothstep(0.65, 0.95, damp) + 0.22 * smoothstep(1.6 * damp + 0.2, 0.0, vSurf.y));
    #endif
    ROOM_MAIN`},ln=R.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`#ifdef SURF_WORN
    mapN = mix(mapN, texture2D(uWornNormal, vSurf.xz / WORN_TILE).xyz * 2.0 - 1.0, surfWorn);
  #endif
  mapN.xy = mapN.xy * normalScale * (1.0 - 0.97 * surfPuddle) * (1.0 - 0.8 * surfFlat) + surfBump;`),un=`
  vec2 wp = vSurf.xz;
  vec3 w1 = texture2D(uRipple, wp / RIPPLE_A + uTime * vec2(0.021, 0.013)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(uRipple, wp.yx / RIPPLE_B - uTime * vec2(0.011, 0.017)).xyz * 2.0 - 1.0;
  vec2 slope = (w1.xy + w2.yx) * RIPPLE_STRENGTH;
  normal = normalize((viewMatrix * vec4(normalize(vec3(slope.x, 1.0, slope.y)), 0.0)).xyz);
`,dn=e=>`vec2(${e.map(e=>e.toFixed(4)).join(`, `)})`,fn=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,pn=[`road`,`pave`,`facade`,`roof`];function mn(e,t,n,r,i=`res`,a=null,o=!1){let s=!!n.mask&&(t===`road`||t===`pave`||t===`soil`),c=!!r&&t===`road`,l=!!a&&pn.includes(t),u=!!n.detail&&t===`facade`;e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNoise:{value:n.noise},uTone:{value:H.tone[t]},uWet:en});let d=``,f=t===`water`?``:cn[t];if(s&&(d+=`#define SURF_MASK
`,Object.assign(e.uniforms,{uGroundMask:{value:n.mask},uGroundRect:{value:n.rect}})),o&&(d+=`#define SURF_SLAB
`),l&&(d+=`#define SURF_PROBE\n${Kt}`,Object.assign(e.uniforms,a)),c&&(d+=`#define SURF_WORN
`,Object.assign(e.uniforms,{uWornMap:{value:r.map},uWornNormal:{value:r.normal}})),u&&(d+=`#define SURF_DETAIL\n#define FACADE_M ${dn($t)}\n#define DETAIL_TILE ${B.detailTile.toFixed(2)}\n#define DETAIL_NORMAL ${B.detailNormal.toFixed(2)}\n`,d+=`#define GRIME ${B.grime.toFixed(2)}\n#define PEEL ${(Xt(i)?B.peelOffice:B.peel).toFixed(3)}\n`,e.uniforms.uDetail={value:n.detail}),t===`facade`&&(d+=u?`#define ROOM_FULL
`:`#define FACADE_M ${dn($t)}\n`,Object.assign(e.uniforms,Jt),f=f.replace(`ROOM_MAIN`,Qt(i,u))),d+=`#define WORN_TILE ${H.wornTile.toFixed(2)}\n#define WORN_SHARE ${dn(H.wornShare)}\n#define WEAR ${dn(H.wear)}\n#define DEFAULT_AGE ${H.defaultAge.toFixed(2)}\n#define DUST ${fn(H.dust)}\n#define DRY ${fn(H.dryGrass)}\n`,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 surfPos = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          surfPos = batchingMatrix * surfPos;
        #endif
        vSurf = (modelMatrix * surfPos).xyz;`),t===`facade`&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
flat varying vec3 vWallN;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vWallN = mat3(modelMatrix) * objectNormal;`),d+=`flat varying vec3 vWallN;
`),t===`water`){e.uniforms.uRipple={value:n.ripple},e.uniforms.uTime=tn;let t=H.water;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vSurf;
          uniform sampler2D uRipple;
          uniform float uTime;
          #define RIPPLE_A ${t.tiles[0].toFixed(2)}
          #define RIPPLE_B ${t.tiles[1].toFixed(2)}
          #define RIPPLE_STRENGTH ${t.strength.toFixed(3)}`).replace(`#include <normal_fragment_maps>`,un).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n#ifdef USE_ENVMAP\nradiance *= ${fn(t.reflect)};\n#endif`)}else{if(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${d}${rn}${t===`road`||t===`pave`?an:``}${l?Wt:``}${t===`facade`?Zt(i):``}`).replace(`#include <map_fragment>`,`#include <map_fragment>
        {
          vec3 n = texture2D(uNoise, vSurf.xz / 83.0).rgb;
          vec3 n2 = texture2D(uNoise, vSurf.zx / 13.7).rgb;
          vec3 mask = vec3(0.0);
          float age = DEFAULT_AGE;
          #ifdef SURF_MASK
            // street level only: the underpass below and the decks above share these coordinates
            vec4 g = texture2D(uGroundMask, (vec2(vSurf.x, -vSurf.z) - uGroundRect.xy) / uGroundRect.zw);
            float street = step(-0.3, vSurf.y) * step(vSurf.y, 1.0);
            mask = g.rgb * street;
            age = mix(DEFAULT_AGE, g.a, street);
          #endif
          wear = mix(WEAR.x, WEAR.y, age);
          diffuseColor.rgb *= 1.0 + uTone * (n.r + 0.7 * n2.r - 0.85);
          ${f}
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(clamp(roughnessFactor + surfRough, 0.22, 1.0), 0.06, surfPuddle);`),l&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n${Gt}`)),t===`facade`){let t=Xt(i)?Ae.mirrorOffice:Ae.mirror;e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = 0.5 * smoothstep(0.38, 0.46, texture2D(metalnessMap, vMetalnessMapUv).b) * (1.0 - roomGlass); // 0.36 is wood
          roughnessFactor = mix(roughnessFactor, 0.06, roomGlass);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
          material.specularColor = mix(material.specularColor, vec3(${t.toFixed(3)}), roomGlass);
          material.specularColorBlended = mix(material.specularColorBlended, vec3(${t.toFixed(3)}), roomGlass);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = roomGlow;`)}(c||u||s&&t===`pave`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,ln))}},e.customProgramCacheKey=()=>`surf_${t}${t===`facade`?`_${i}`:``}_${+!!s}${c||u?1:0}${+!!l}${+!!o}`}var hn=[`position`,`normal`,`uv`,`uv1`],gn=new c(new Uint8Array([255,255,255,255]),1,1);gn.channel=1,gn.needsUpdate=!0;var _n=class{r;zones;joinable;copy;group=new w;aoArray=null;batches=new Map;byZone=new Map;shown=new Map;copier=null;constructor(e,t,n,r){this.r=e,this.zones=t,this.joinable=n,this.copy=r,this.group.name=`zone_batches`}addZone(e,t,n){let r=n?this.zones.indexOf(e):-1;n&&r>=0&&this.copyLayer(n,r),t.updateMatrixWorld(!0);let i=[];t.traverse(e=>{let t=e;if(!t.isMesh||t.isBatchedMesh||t.isInstancedMesh)return;let n=t.material.name;if(!this.joinable(n)||!hn.every(e=>t.geometry.getAttribute(e))||!t.geometry.index)return;let a=vn(t,r),o=this.batchFor(n,a),s=o.mesh.addInstance(o.mesh.addGeometry(a));o.verts+=a.getAttribute(`position`).count,o.indices+=a.index.count,o.instances++,i.push({mesh:o.mesh,id:s}),t.visible=!1}),this.byZone.set(e,i),this.shown.set(e,!0)}setVisible(e,t){if(this.shown.get(e)!==t){this.shown.set(e,t);for(let{mesh:n,id:r}of this.byZone.get(e)??[])n.setVisibleAt(r,t)}}dispose(){this.aoArray?.dispose(),this.copier?.mat.dispose();for(let e of this.batches.values())e.mesh.dispose(),e.mesh.material.dispose()}batchFor(e,t){let n=t.getAttribute(`position`).count,r=t.index.count,i=this.batches.get(e);if(!i){let t=this.zones.length,a={maxVerts:Math.max(n*t,1024),maxIndices:Math.max(r*t,3072),maxInstances:t},o=new O(a.maxInstances,a.maxVerts,a.maxIndices,this.material(e));o.name=`zones_${e}`,o.sortObjects=!1,o.castShadow=!1,o.receiveShadow=!0,o.matrixAutoUpdate=!1,this.group.add(o),i={mesh:o,verts:0,indices:0,instances:0,...a},this.batches.set(e,i)}return(i.verts+n>i.maxVerts||i.indices+r>i.maxIndices)&&(i.maxVerts=Math.max(i.maxVerts*2,i.verts+n),i.maxIndices=Math.max(i.maxIndices*2,i.indices+r),i.mesh.setGeometrySize(i.maxVerts,i.maxIndices)),i.instances+1>i.maxInstances&&i.mesh.setInstanceCount(i.maxInstances*=2),i}material(e){let t=this.copy(e);t.aoMap=gn,t.aoMapIntensity=U.aoIntensity;let n=Object.getPrototypeOf(t),r=t.onBeforeCompile,i=t.customProgramCacheKey===n.customProgramCacheKey?r.toString():t.customProgramCacheKey(),a=this.array(4);return t.onBeforeCompile=(e,n)=>{r.call(t,e,n),e.uniforms.uAoArray={value:a.texture},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aoLayer;
varying float vAoLayer;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vAoLayer = aoLayer;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform highp sampler2DArray uAoArray;
varying float vAoLayer;`).replace(`#include <aomap_fragment>`,R.aomap_fragment.replace(`texture2D( aoMap, vAoMapUv ).r`,`( vAoLayer < 0.0 ? 1.0 : texture( uAoArray, vec3( vAoMapUv, vAoLayer ) ).r )`))},t.customProgramCacheKey=()=>`${i}|zone-ao-array`,t}array(e){return this.aoArray||=new I(e,e,this.zones.length,{format:l,type:le,depthBuffer:!1,generateMipmaps:!0,minFilter:ne,magFilter:k,wrapS:D,wrapT:D}),this.aoArray}copyLayer(e,t){let n=(e.mipmaps?.[0]??e.image)?.width??2048,i=this.array(n);if(i.width!==n&&this.byZone.size===0&&i.setSize(n,n,this.zones.length),!this.copier){let e=new S({uniforms:{src:{value:null}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D src;
varying vec2 vUv;
void main() { gl_FragColor = vec4( texture2D( src, vUv ).r, 0.0, 0.0, 1.0 ); }`,depthTest:!1,depthWrite:!1}),t=new r(new he(2,2),e);t.frustumCulled=!1;let n=new v;n.add(t),this.copier={scene:n,cam:new s(-1,1,1,-1,0,1),mat:e}}this.copier.mat.uniforms.src.value=e;let a=this.r.getRenderTarget(),o=this.r.getActiveCubeFace(),c=this.r.getActiveMipmapLevel();this.r.setRenderTarget(i,t),this.r.render(this.copier.scene,this.copier.cam),this.r.setRenderTarget(a,o,c),this.copier.mat.uniforms.src.value=null}};function vn(e,t){let n=e.geometry,r=new j;for(let e of hn){let t=n.getAttribute(e),i=new Float32Array(t.count*t.itemSize);for(let e=0;e<t.count;e++)for(let n=0;n<t.itemSize;n++)i[e*t.itemSize+n]=t.getComponent(e,n);r.setAttribute(e,new N(i,t.itemSize))}return r.setIndex(new N(Uint32Array.from(n.index.array),1)),r.applyMatrix4(e.matrixWorld),r.setAttribute(`aoLayer`,new N(new Float32Array(r.getAttribute(`position`).count).fill(t),1)),r}var yn=128,bn=.65,Q=new Float32Array(512),xn=new c(Q,yn,1,C,x);xn.needsUpdate=!0;var Sn={uBroken:{value:xn},uBrokenCount:{value:0}},Cn=0;function wn(e){for(let t=0;t<Sn.uBrokenCount.value;t++){let n=Q[t*4+3]*.75;if((e.x-Q[t*4])**2+(e.y-Q[t*4+1])**2+(e.z-Q[t*4+2])**2<n*n)return!0}return!1}function Tn(e,t=bn){Q.set([e.x,e.y,e.z,t],Cn*4),Cn=(Cn+1)%yn,Sn.uBrokenCount.value=Math.min(yn,Sn.uBrokenCount.value+1),xn.needsUpdate=!0}function En(e,t){for(let n=0;n<Sn.uBrokenCount.value;n++)(e.x-Q[n*4])**2+(e.y-Q[n*4+1])**2+(e.z-Q[n*4+2])**2<t*t&&(Q[n*4+3]=0);xn.needsUpdate=!0}function Dn(){Q.fill(0),Cn=0,Sn.uBrokenCount.value=0,xn.needsUpdate=!0}function On(e,t,n=`true`){let r=e.customProgramCacheKey(),i=e.onBeforeCompile;e.onBeforeCompile=(r,a)=>{i.call(e,r,a),Object.assign(r.uniforms,Sn),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGlassPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        {
          vec4 gp = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            gp = batchingMatrix * gp;
          #endif
          #ifdef USE_INSTANCING
            gp = instanceMatrix * gp;
          #endif
          vGlassPos = (modelMatrix * gp).xyz;
        }`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uBroken;
        uniform int uBrokenCount;
        varying vec3 vGlassPos;`).replace(`#include <opaque_fragment>`,`
        if (${n}) {
          for (int i = 0; i < uBrokenCount; i++) {
            vec4 b = texelFetch(uBroken, ivec2(i, 0), 0);
            if (b.w <= 0.0) continue;
            vec3 d = vGlassPos - b.xyz;
            float len = length(d);
            if (len > b.w * 1.45) continue;
            vec3 n = d / max(len, 1e-4);
            // jagged: the edge moves in and out around the hole
            float jag = sin(dot(n, vec3(17.3, 11.1, 13.7))) * 0.6 + sin(dot(n, vec3(-23.1, 29.7, 19.3))) * 0.4;
            float edge = b.w * (0.82 + 0.18 * jag);
            if (len < edge) {
              ${t?`discard;`:`outgoingLight = vec3(0.006, 0.007, 0.009) + outgoingLight * 0.02;`}
            } else {
              // cracks running out from the hole, and a bright broken rim
              float crack = step(0.93, abs(sin(dot(n, vec3(31.7, -18.9, 23.3))))) * (1.0 - (len - edge) / max(b.w * 1.45 - edge, 1e-4));
              float rim = 1.0 - smoothstep(0.0, 0.035, len - edge);
              outgoingLight = mix(outgoingLight, vec3(0.55, 0.66, 0.7), clamp(crack * 0.55 + rim * 0.6, 0.0, 0.8));
              ${t?`// thin glazing barely shows its own colour: the cracks must not fade with it
              diffuseColor.a = max(diffuseColor.a, clamp(crack * 0.9 + rim, 0.0, 0.95));`:``}
            }
          }
        }
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|glass_${+!!t}_${n.length}`}var kn={value:0};function An(){kn.value=performance.now()/1e3%3600}var jn=6,Mn=.25;function Nn(e){e.onBeforeCompile=e=>{e.uniforms.uTime=kn;let t=`vec2(floor(uTime / ${jn.toFixed(1)}) * ${Mn}, 0.0)`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          diffuseColor *= texture2D(map, vMapUv + ${t});
        #endif`).replace(`#include <emissivemap_fragment>`,`#ifdef USE_EMISSIVEMAP
          totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv + ${t}).rgb;
        #endif`)},e.customProgramCacheKey=()=>`screenCycle`}function Pn(e,t){e.onBeforeCompile=e=>{e.uniforms.uTime=kn,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBlinkPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        {
          vec4 bp = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            bp = batchingMatrix * bp;
          #endif
          #ifdef USE_INSTANCING
            bp = instanceMatrix * bp;
          #endif
          vBlinkPos = (modelMatrix * bp).xyz;
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uTime;
        varying vec3 vBlinkPos;
        float bHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float bNoise(vec3 p) {
          vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
          float a = bHash(i.xy + i.z * 17.0), b = bHash(i.xy + vec2(1.0, 0.0) + i.z * 17.0);
          float c = bHash(i.xy + vec2(0.0, 1.0) + i.z * 17.0), d = bHash(i.xy + vec2(1.0, 1.0) + i.z * 17.0);
          float a2 = bHash(i.xy + (i.z + 1.0) * 17.0), b2 = bHash(i.xy + vec2(1.0, 0.0) + (i.z + 1.0) * 17.0);
          float c2 = bHash(i.xy + vec2(0.0, 1.0) + (i.z + 1.0) * 17.0), d2 = bHash(i.xy + vec2(1.0, 1.0) + (i.z + 1.0) * 17.0);
          return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(a2, b2, f.x), mix(c2, d2, f.x), f.y), f.z);
        }
        float fairyBlink(vec3 p, float parity, float t) {
          vec2 cell = floor(p.xz / 9.0);
          float h = bHash(cell);
          float pat = floor(h * 5.0);
          float ph = bHash(cell + 7.3) * 6.2831;
          float along = p.x + p.z;
          float v;
          if (pat < 0.5) v = 0.8 + 0.2 * sin(t * 2.6 + ph + along * 1.7);
          else if (pat < 1.5) {
            float w = fract(along * 0.55 - t * 1.5 + ph);
            v = smoothstep(0.0, 0.08, w) * (1.0 - smoothstep(0.30, 0.38, w));
          } else if (pat < 2.5) v = smoothstep(-0.25, 0.25, sin(t * 4.2 + parity * 3.14159 + ph));
          else if (pat < 3.5) v = 0.5 + 0.5 * sin(t * 1.7 + ph + along * 0.25);
          else v = smoothstep(0.38, 0.5, bNoise(vec3(p.xz * 1.5, t * 5.0)));
          return mix(0.08, 1.0, clamp(v, 0.0, 1.0));
        }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance *= fairyBlink(vBlinkPos, ${t.toFixed(1)}, uTime);`)},e.customProgramCacheKey=()=>`fairy${t}`}var Fn=`
  vec4 propPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    propPos = batchingMatrix * propPos;
  #endif
  #ifdef USE_INSTANCING
    propPos = instanceMatrix * propPos;
  #endif
  propPos = modelMatrix * propPos;`,In=.24,Ln=[.06,.25],Rn=(e,t)=>Math.abs(e-Ln[0])<.02&&Math.abs(t-Ln[1])<.05;function zn(e,t){e.onBeforeCompile=e=>{e.uniforms.uNoise={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;
varying vec3 vProp;
varying float vBurnt;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vFinish = uv;
        vBurnt = 0.0;
        #ifdef USE_BATCHING_COLOR
          if (abs(uv.x - ${In.toFixed(2)}) > 0.02) vColor = vec4(color.rgb, 1.0);
          // a black instance colour marks a burnt-out wreck (PropField.burn)
          if (getBatchingColor(getIndirectIndex(gl_DrawID)).r < 0.001) {
            vBurnt = 1.0;
            vColor = vec4(color.rgb * 0.05 + vec3(0.014, 0.01, 0.008), 1.0);
          }
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${Fn}\nvProp = propPos.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vFinish;
        varying vec3 vProp;
        varying float vBurnt;
        uniform sampler2D uNoise;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float propFine = texture2D(uNoise, vec2(vProp.x + vProp.z, vProp.y * 1.7) / 1.9).g;
        float propWide = texture2D(uNoise, vec2(vProp.x - vProp.z, vProp.y) / 7.3).r;
        float propDirt = 0.55 * smoothstep(0.55, 0.0, vProp.y) * (0.35 + 0.65 * propFine) + 0.22 * smoothstep(0.6, 1.0, propWide * 0.6 + propFine * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.94 + 0.1 * propFine), vec3(${H.dust.map(e=>e.toFixed(3)).join(`, `)}), propDirt * 0.6);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = max(clamp(vFinish.x + 0.5 * propDirt + 0.08 * propFine, 0.05, 1.0), vBurnt * 0.92);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y * (1.0 - 0.6 * propDirt) * (1.0 - vBurnt);`)},e.customProgramCacheKey=()=>`prop_finish`,On(e,!1,`abs(vFinish.x - ${Ln[0]}) < 0.02 && abs(vFinish.y - ${Ln[1]}) < 0.05`)}function Bn(e,t=null){let n=U.foliage;e.onBeforeCompile=e=>{e.uniforms.uTime=kn,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 root = vec3(0.0);
          #ifdef USE_BATCHING
            root = batchingMatrix[3].xyz;
          #endif
          #ifdef USE_INSTANCING
            root = instanceMatrix[3].xyz;
          #endif
          ${t?`transformed *= 1.0 - smoothstep(${t[0].toFixed(1)}, ${t[1].toFixed(1)}, distance(root, cameraPosition));`:``}
          float gust = 0.6 + 0.4 * sin(uTime * 0.37 + root.x * 0.02 + root.z * 0.03);
          float h = position.y * 0.1;
          vec2 sway = vec2(sin(uTime * 1.1 + root.x * 0.13), cos(uTime * 0.9 + root.z * 0.17)) * ${n.sway.toFixed(3)} * h * h;
          vec3 flutter = sin(uTime * vec3(3.1, 2.3, 2.7) + position.zxy * 2.1 + root.x) * ${n.flutter.toFixed(3)} * min(1.0, position.y * 0.6);
          transformed += gust * (vec3(sway.x, 0.0, sway.y) + flutter);
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
        {
          // smaller mipmaps average the gaps away: raise alpha so far crowns keep their fill
          vec2 px = vMapUv * vec2(textureSize(map, 0));
          float lod = max(0.0, 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
          vec3 face = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
          diffuseColor.a *= (1.0 + 0.07 * min(lod, 5.0)) * smoothstep(0.05, 0.28, abs(dot(face, normalize(vViewPosition))));
        }`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
        {
          // a leaf whose crown normal points away is still a leaf seen from its near side
          vec3 v = normalize(vViewPosition);
          normal = normalize(normal + v * max(0.0, 0.15 - dot(normal, v)));
        }
        vec3 nonPerturbedNormal = normal;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
        material.specularF90 = 0.12; // matt leaves: no mirror edge against the sky`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        {
          float through = pow(saturate(dot(-normalize(vViewPosition), directionalLights[0].direction)), 3.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.2, 0.5) * directionalLights[0].color * through * ${n.backlight.toFixed(2)} * RECIPROCAL_PI;
        }
        #endif
        reflectedLight.indirectDiffuse *= ${n.skyShare.toFixed(2)};`)},e.customProgramCacheKey=()=>`prop_foliage_${t?t.join(`_`):``}`}var Vn=2,Hn=`grass`,Un=[`paving`,`asphalt`,`water`,`sidewalk`,`mts_granite`,`mts_band`];function Wn(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function Gn(e){let[t,n]=U.grass.size,[r,i,a,o]=e,s=[],c=[],l=[],u=[],d=[];for(let e=0;e<Vn;e++){let f=e/Vn*Math.PI,p=Math.cos(f)*t/2,m=Math.sin(f)*t/2,h=s.length/3;s.push(-p,0,-m,p,0,m,p,n,m,-p,n,-m),c.push(r,o,a,o,a,i,r,i);for(let e=0;e<4;e++)l.push(0,1,0);u.push(.7,.7,.65,.7,.7,.65,1,1,.95,1,1,.95),d.push(h,h+1,h+2,h,h+2,h+3)}let f=new j;return f.setAttribute(`position`,new N(new Float32Array(s),3)),f.setAttribute(`normal`,new N(new Float32Array(l),3)),f.setAttribute(`uv`,new N(new Float32Array(c),2)),f.setAttribute(`color`,new N(new Float32Array(u),3)),f.setIndex(d),f}var Kn=class{radius;mesh;west;north;w;d;height;last=new A(1/0,0,0);dirty=!1;constructor(e,t,n,r){this.radius=r;let{cell:i,density:a}=U.grass,o=e.playArea;this.west=o.minE,this.north=-o.maxN,this.w=Math.ceil((o.maxE-o.minE)/i),this.d=Math.ceil((o.maxN-o.minN)/i),this.height=new Float32Array(this.w*this.d).fill(NaN);let s=t.clone();s.name=`grass_tufts`,Bn(s,[r*.65,r]);let c=Math.ceil(Math.PI*r*r*a*1.1);this.mesh=new ce(Gn(n),s,c),this.mesh.name=`grass_tufts`,this.mesh.count=0,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}addGround(e){let t=e=>e.isMesh?e.material.name.replace(/\.\d+$/,``):``;e.updateMatrixWorld(!0);let n=[];e.traverse(e=>void(t(e)===Hn&&n.push(e))),e.traverse(e=>void(Un.includes(t(e))&&n.push(e)));for(let e of n)this.raster(e,t(e)===Hn);this.dirty=!0}raster(e,t){let{cell:n}=U.grass,r=e.geometry.getAttribute(`position`),i=e.geometry.index,a=i?i.count:r.count,o=[new A,new A,new A];for(let s=0;s<a;s+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(r,i?i.getX(s+t):s+t).applyMatrix4(e.matrixWorld);let a=o[0].y;if(Math.abs(o[1].y-a)>.05||Math.abs(o[2].y-a)>.05||a<-.2||a>1)continue;let[c,l,u,d,f,p]=o.flatMap(e=>[(e.x-this.west)/n-.5,(e.z-this.north)/n-.5]),m=(u-c)*(p-l)-(f-c)*(d-l);if(Math.abs(m)<1e-6)continue;let h=Math.max(0,Math.ceil(Math.min(c,u,f))),g=Math.min(this.w-1,Math.floor(Math.max(c,u,f))),_=Math.max(0,Math.ceil(Math.min(l,d,p))),v=Math.min(this.d-1,Math.floor(Math.max(l,d,p)));for(let e=_;e<=v;e++)for(let n=h;n<=g;n++){let r=((u-c)*(e-l)-(n-c)*(d-l))/m,i=((f-u)*(e-d)-(n-u)*(p-d))/m,o=((c-f)*(e-p)-(n-f)*(l-p))/m;if(r<0||i<0||o<0)continue;let s=e*this.w+n;t?this.height[s]=a:a>this.height[s]-.02&&(this.height[s]=NaN)}}}update(e){let t=U.grass;if(!this.dirty&&e.distanceToSquared(this.last)<t.refreshDistance**2)return;this.dirty=!1,this.last.copy(e);let n=new h,r=this.radius+t.refreshDistance,i=t.density*t.cell*t.cell,a=(e.x-this.west)/t.cell,o=(e.z-this.north)/t.cell,s=r/t.cell,c=0,l=this.mesh.instanceMatrix.count;for(let e=Math.max(0,Math.floor(o-s));e<=Math.min(this.d-1,o+s);e++)for(let r=Math.max(0,Math.floor(a-s));r<=Math.min(this.w-1,a+s);r++){let u=this.height[e*this.w+r];if(Number.isNaN(u)||(r-a)**2+(e-o)**2>s*s||c>=l)continue;let d=.35+1.3*Wn(r>>3,e>>3,9);if(Wn(r,e,1)>i*d)continue;let f=.6+.8*Wn(r,e,2),p=Wn(r,e,3)*Math.PI,m=Math.cos(p)*f,h=Math.sin(p)*f;n.set(m,0,h,this.west+(r+Wn(r,e,4))*t.cell,0,f,0,u,-h,0,m,this.north+(e+Wn(r,e,5))*t.cell,0,0,0,1),this.mesh.setMatrixAt(c++,n)}this.mesh.count=c,this.mesh.visible=c>0,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,c*16),this.mesh.instanceMatrix.needsUpdate=!0}},qn={xmas_red:0,xmas_gold:0,xmas_white:0,xmas_green:1,xmas_blue:1},Jn=class e{base=new Map;nightEmissive=new Set;facadeKit;leafRects;zoneCache=new Map;surfaceHooks=new Map;probes=null;probeNames=new Set;special=new Set;static async load(t,r,i=U.anisotropy,a=!0){let o=new e;a&&(o.probes=new qt);let s=await P.json(`map/textures/materials.json`);o.facadeKit=s.facade_kit,o.leafRects=s.foliage.rects;let c=Math.min(i,t.capabilities.getMaxAnisotropy()),l=(e,t)=>P.texture(`map/textures/${e}`).then(e=>(e.flipY=!1,e.wrapS=e.wrapT=d,e.colorSpace=t?b:``,e.anisotropy=c,e)),u=r.playArea,[f,p,m,h]=await Promise.all([l(`ground_noise.png`,!1),l(`water_ripple.png`,!1),a?l(`ground_mask.png`,!1):null,a?l(`plaster_detail.png`,!1):null]);m&&(m.wrapS=m.wrapT=D);let g={noise:f,ripple:p,mask:m,detail:h,rect:[u.minE,u.minN,u.maxE-u.minE,u.maxN-u.minN]};return await Promise.all(Object.entries(s).map(async([e,t])=>{let r=new n({name:e,vertexColors:!!t.vertexColors});if(t.cutout)r.map=await l(`${e}_basecolor.png`,!0),r.map.wrapS=r.map.wrapT=D,r.roughness=t.rough??.7,r.alphaTest=U.foliage.alphaTest,r.side=2,Bn(r);else if(t.flat)r.color.setRGB(...t.color??[.8,.8,.8],b),r.roughness=t.rough??.7,r.metalness=t.metal??0,t.finish&&zn(r,f),t.emissive&&(r.emissive.setRGB(...t.emissive,b),r.emissiveIntensity=t.emissiveStrength??1),t.alpha!==void 0&&(r.side=2,r.transparent=!0,r.opacity=t.alpha,r.depthWrite=!1);else{let[n,i,a]=await Promise.all([l(`${e}_basecolor.jpg`,!0),l(`${e}_orm.jpg`,!1),l(`${e}_normal.jpg`,!1)]);if(r.map=n,r.roughnessMap=i,r.metalnessMap=i,r.roughness=1,r.metalness=1,r.normalMap=a,t.repeat)for(let e of[n,i,a])e.repeat.setScalar(t.repeat);t.surface&&t.surface!==`facade`&&(r.metalnessMap=null,r.metalness=0),t.maps?.includes(`emissive`)&&(r.emissiveMap=await l(`${e}_emissive.jpg`,!0),r.emissive.set(0xffffff),r.emissiveIntensity=0,o.nightEmissive.add(r))}e===`invisible`&&(r.visible=!1);let i=H.overlayOffset[e];i&&(r.polygonOffset=!0,r.polygonOffsetFactor=i/4,r.polygonOffsetUnits=i);let s=Ie.materials[e]===`glass`&&!t.emissive;if(s&&!t.surface){let n=e=>On(e,t.alpha!==void 0);o.special.add(e),o.surfaceHooks.set(e,n),n(r)}if(t.surface){let n=t.surface;pn.includes(n)&&o.probeNames.add(e),s&&o.special.add(e);let i=t.worn&&a?{map:await l(`${t.worn}_basecolor.jpg`,!0),normal:await l(`${t.worn}_normal.jpg`,!1)}:null,c=(e,r)=>{mn(e,n,g,i,t.facade,o.probes?.of(r??null)??null,t.slabs),s&&On(e,!1)};o.surfaceHooks.set(e,c),c(r)}e===`mtsscreen`&&(o.special.add(e),o.surfaceHooks.set(e,Nn),Nn(r));let c=qn[e];if(c!==void 0&&t.emissive){let t=e=>Pn(e,c);o.special.add(e),o.surfaceHooks.set(e,t),t(r)}o.base.set(e,r)})),o}get(e){let t=this.base.get(e.replace(/\.\d+$/,``));if(!t)throw Error(`material ${e} not in materials.json`);return t}joinable(e){let t=this.base.get(e.replace(/\.\d+$/,``));return!t||t.transparent||!t.visible||t.vertexColors||this.nightEmissive.has(t)||t.name.startsWith(`water`)||this.special.has(t.name)?!1:!this.probes||!this.probeNames.has(t.name)}joinedCopy(e){let t=this.get(e),n=t.clone();return n.name=t.name,this.surfaceHooks.get(t.name)?.(n),n}forZone(e,t,n){if(!n||e.startsWith(`water`))return this.get(e);let r=`${t}|${e}`,i=this.zoneCache.get(r);if(!i){let a=this.get(e);i=a.clone(),this.surfaceHooks.get(a.name)?.(i,t),i.aoMap=n,i.aoMapIntensity=U.aoIntensity,this.nightEmissive.has(a)&&this.nightEmissive.add(i),this.zoneCache.set(r,i)}return i}lampStrength=new Map;setNight(e){for(let t of[`gate_led`,`lamp_glow`,`xmas_red`,`xmas_green`,`xmas_gold`,`xmas_blue`,`xmas_white`]){let n=this.base.get(t);n&&(this.lampStrength.has(t)||this.lampStrength.set(t,n.emissiveIntensity),n.emissiveIntensity=this.lampStrength.get(t)*ee.clamp(e/U.nightWindowStrength,U.lampDay,1))}for(let t of this.nightEmissive)t.emissiveIntensity=e;xe()}},Yn=new y,Xn=new A,Zn=new A(0,1,0),Qn=new m;function $n(e){for(let[t,n]of Object.entries(e.attributes)){if(n.array instanceof Float32Array&&!n.isInterleavedBufferAttribute)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=n.getComponent(e,t);e.setAttribute(t,new N(r,n.itemSize))}return e}function er(e,t){let n=new Map;e.updateMatrixWorld(!0);for(let r of e.children){let e=[];r.traverse(n=>{let r=n;if(!r.isMesh)return;let i=$n(r.geometry.clone());i.applyMatrix4(r.matrixWorld),i.getAttribute(`color_1`)&&(i.setAttribute(`color`,i.getAttribute(`color_1`)),i.deleteAttribute(`color_1`)),e.push({geometry:i,material:t.get(r.material.name)})}),n.set(r.name,e)}return n}function tr(e){if(!e.index){let t=e.attributes.position.count,n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new N(n,1))}return e}var nr=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`),rr=e=>e.alphaTest>0;function ir(e,t){let n=e.filter(e=>rr(e.material)===t).map(({geometry:e})=>{let n=new j;return n.setAttribute(`position`,e.getAttribute(`position`)),t&&n.setAttribute(`uv`,e.getAttribute(`uv`)),n.setIndex(tr(e).index),n});return n.length?ie(n):null}var ar=new t,$=new h,or=new h,sr=new h,cr=new h,lr=new h,ur=new A,dr=new A,fr=new A,pr=new A,mr=class{group=new w;placements=[];byName=new Map;paintOf=new Map;last=new A(1/0,0,0);cullScale=1;shadowRange=Me.defaultMaxFar+U.propShadow.margin;moving=[];constructor(e,t,n,r=[]){this.group.name=`props`;let i=new Map,a=[],o={...e.props};for(let e of r)ze[e]&&(o[e]=[...o[e]??[],[0,0,-50,0,1]]);for(let[e,r]of Object.entries(o)){let o=ze[e];if(!o)continue;let s=n[e]??{levels:[e],distances:[0],cull:1/0,tris:[],authored:!1},c=o.cull!==`small`,l=new Map;s.levels.forEach((e,n)=>{let r=new Map;for(let n of t.get(e)??[])r.set(n.material,[...r.get(n.material)??[],tr(n.geometry)]);for(let[e,t]of r){let r=t.length===1?t[0]:ie(t);if(!r)continue;let a=`${e.uuid}|${nr(r)}|${c}`;i.has(a)||i.set(a,{key:a,material:e,cast:c,geos:[]}),i.get(a).geos.push(r);let o=l.get(a)??s.levels.map(()=>null);o[n]=r,l.set(a,o)}});let u=[];if(c){let n=Math.min(1,s.levels.length-1),r=e.startsWith(`tree_`)?n:s.levels.length-1;for(let e of[!1,!0]){let i=[n,r].map(n=>ir(t.get(s.levels[n])??[],e));i[0]&&i[1]&&u.push({leafy:e,geos:[i[0],r===n?i[0]:i[1]]})}}a.push({name:e,chain:s,list:r,batches:l,shadows:u})}let s=new Map,c=new Map;for(let e of i.values()){let t=a.reduce((t,n)=>t+(n.batches.has(e.key)?n.list.length:0),0),n=e.geos.reduce((e,t)=>e+t.attributes.position.count,0),r=e.geos.reduce((e,t)=>e+t.index.count,0),i=new O(t,n,r,ge(e.material));i.name=`props_${e.material.name}${e.cast?``:`_small`}`,i.castShadow=!1,i.receiveShadow=!0,i.sortObjects=!1;for(let t of e.geos)c.set(t,i.addGeometry(t));s.set(e.key,i),this.group.add(i)}let l=[!1,!0].map(e=>{let n=a.flatMap(t=>t.shadows.filter(t=>t.leafy===e).map(e=>({n:t.list.length,geos:new Set(e.geos)})));if(!n.length)return null;let r=n.flatMap(e=>[...e.geos]),i=[...t.values()].flat().find(e=>rr(e.material))?.material,o=new O(n.reduce((e,t)=>e+t.n,0),r.reduce((e,t)=>e+t.attributes.position.count,0),r.reduce((e,t)=>e+t.index.count,0),e?i:_e);o.name=`props_shadow_${e?`leaves`:`solid`}`,o.layers.set(3),o.castShadow=!0,o.sortObjects=!1;for(let e of r)c.set(e,o.addGeometry(e));return this.group.add(o),o}),u=new h;for(let{name:e,chain:t,list:n,batches:r,shadows:i}of a){let a=U.paint[e];for(let[o,[d,f,p,m,h]]of n.entries()){u.compose(new A(d,p,-f),Yn.setFromAxisAngle(Zn,m),Xn.set(h,h,h));let n=[];for(let[e,t]of r){let r=s.get(e),i=t.map(e=>e?c.get(e):-1),l=i.find(e=>e>=0),d=r.addInstance(l);r.setMatrixAt(d,u),r.setVisibleAt(d,!1),a&&r.material.name===`props_atlas`&&r.setColorAt(d,Qn.setRGB(...a[o*5%a.length],b)),n.push({mesh:r,inst:d,geo:i})}let g=i.map(e=>{let t=l[+!!e.leafy],n=[c.get(e.geos[0]),c.get(e.geos[1])],r=t.addInstance(n[0]);return t.setMatrixAt(r,u),t.setVisibleAt(r,!1),{mesh:t,inst:r,geo:n}}),_={pos:new A(d,p,-f),near:t.distances,cull:t.cull,level:-2,entries:n,shadows:g,shadowLevel:-1};this.placements.push(_),this.byName.has(e)||this.byName.set(e,[]),this.byName.get(e)[o]=_}}let d=new Map;for(let t of r){let n=d.get(t)??e.props?.[t]?.length??0,r=this.byName.get(t)?.[n];r&&this.moving.push(r),d.set(t,n+1)}}move(e,t,n,r,i){let a=this.moving[e];if(a&&(a.pos.set(t,n,r),$.compose(a.pos,Yn.setFromAxisAngle(Zn,i),Xn.set(1,1,1)),this.select(a,this.last),!(a.level<0&&a.shadowLevel<0))){for(let e of a.entries)e.mesh.setMatrixAt(e.inst,$);for(let e of a.shadows)e.mesh.setMatrixAt(e.inst,$)}}raycast(e,t,n){let r=n,i=!1,a=!1,o=new A;for(let n of this.placements){let s=n.pos.x-e.x,c=n.pos.z-e.z;if(!(s*s+c*c>90))for(let s of n.entries){if(rr(s.mesh.material)||s.geo[0]<0)continue;s.mesh.getMatrixAt(s.inst,$),ar.origin.copy(e),ar.direction.copy(t),ar.applyMatrix4(lr.copy($).invert());let n=ar.direction.length(),{start:c,count:l}=s.mesh.getGeometryRangeAt(s.geo[0]),u=s.mesh.geometry.index,d=s.mesh.geometry.getAttribute(`position`);for(let e=c;e<c+l;e+=3){if(ur.fromBufferAttribute(d,u.getX(e)),dr.fromBufferAttribute(d,u.getX(e+1)),fr.fromBufferAttribute(d,u.getX(e+2)),!ar.intersectTriangle(ur,dr,fr,!1,pr))continue;let t=pr.distanceTo(ar.origin)/n;if(t>=r)continue;r=t,i=!0;let c=s.mesh.geometry.getAttribute(`uv`);a=s.mesh.material.name===`props_atlas`&&!!c&&Rn(c.getX(u.getX(e)),c.getY(u.getX(e))),o.copy(dr.sub(ur).cross(fr.sub(ur))).transformDirection($)}}}return i?(o.dot(t)>0&&o.negate(),{point:e.clone().addScaledVector(t,r),normal:o,glass:a}):null}rocking=new Map;rock(e,t,n,r){let i=this.byName.get(e)?.[t];if(!i)return;let a=this.rocking.get(i);a||(a={base:i.entries.map(e=>e.mesh.getMatrixAt(e.inst,new h)),shadowBase:i.shadows.map(e=>e.mesh.getMatrixAt(e.inst,new h)),axis:new A(1,0,0),a:0,w:0},this.rocking.set(i,a));let o=new A().crossVectors(Zn,n);o.lengthSq()<1e-6||(Math.abs(a.a)<.001&&Math.abs(a.w)<.01&&a.axis.copy(o.normalize()),a.w+=r*Math.sign(o.normalize().dot(a.axis)||1))}stepRock(e){for(let[t,n]of this.rocking){n.w+=(-160*n.a-7*n.w)*e,n.a=ee.clamp(n.a+n.w*e,-.06,.06);let r=Math.abs(n.a)<2e-4&&Math.abs(n.w)<.002;$.makeTranslation(t.pos.x,t.pos.y,t.pos.z).multiply(or.makeRotationAxis(n.axis,r?0:n.a)).multiply(sr.makeTranslation(-t.pos.x,-t.pos.y,-t.pos.z)),t.entries.forEach((e,t)=>e.mesh.setMatrixAt(e.inst,cr.multiplyMatrices($,n.base[t]))),t.shadows.forEach((e,t)=>e.mesh.setMatrixAt(e.inst,cr.multiplyMatrices($,n.shadowBase[t]))),r&&this.rocking.delete(t)}}burn(e,t,n){let r=this.byName.get(e)?.[t];if(r){for(let e of r.entries){let t=e.mesh.material.name;if(t===`lamp_glow`&&(e.off=n),t===`props_atlas`){if(n&&!this.paintOf.has(e)){let t=new m(1,1,1);e.mesh._colorsTexture&&e.mesh.getColorAt(e.inst,t),this.paintOf.set(e,t),e.mesh.setColorAt(e.inst,Qn.setRGB(0,0,0))}else!n&&this.paintOf.has(e)&&(e.mesh.setColorAt(e.inst,this.paintOf.get(e)),this.paintOf.delete(e))}}for(let e of r.entries)e.mesh.setVisibleAt(e.inst,!e.off&&r.level>=0&&e.geo[r.level]>=0)}}get instanceCount(){return this.placements.length}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<U.propRefreshDistance**2)return!1;this.last.copy(e);for(let t of this.placements)this.select(t,e);return!0}select(e,t){let n=e.pos.distanceTo(t),r=-1;if(n<e.cull*this.cullScale){for(let t=e.near.length-1;t>=0;t--)if(n>=e.near[t]){r=t;break}}let i=n>this.shadowRange?-1:n<U.propShadow.near?0:1;if(i!==e.shadowLevel){e.shadowLevel=i;for(let t of e.shadows)i!==-1&&t.mesh.setGeometryIdAt(t.inst,t.geo[i]),t.mesh.setVisibleAt(t.inst,i>=0)}if(r!==e.level){e.level=r;for(let t of e.entries){let e=r>=0?t.geo[r]:-1;e>=0&&t.mesh.setGeometryIdAt(t.inst,e),t.mesh.setVisibleAt(t.inst,e>=0&&!t.off)}}}},hr=class{scene;renderer;lib;meta;sun=new p;hemi=new e;lamps=null;preset=`golden`;onApply;onEnvironment;shareEnvironment(e){this.onEnvironment=e,this.scene.environment&&e(this.scene.environment,this.scene.environmentIntensity)}sky=new Oe;cameraFar=1/0;onParticleLight;shareParticleLight(e){this.onParticleLight=e,this.applyLamps()}constructor(e,t,n,r){this.scene=e,this.renderer=t,this.lib=n,this.meta=r;let i=U.shadow;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(i.mapSize,i.mapSize);let a=this.sun.shadow.camera;a.left=a.bottom=-i.halfExtent,a.right=a.top=i.halfExtent,a.near=1,a.far=i.far,this.sun.shadow.bias=i.bias,this.sun.shadow.normalBias=i.normalBias,this.sun.shadow.camera.layers.enable(3),e.add(this.sun,this.sun.target,this.hemi,this.sky.mesh)}cascades=null;useCascades(e,t){this.cascades?.dispose(),this.cascades=null,this.sun.visible=!t,t?(this.cascades=new ve(this.scene,e,t,this.sunDir(),e=>this.lamps?.patch(e)),this.apply(this.preset)):(this.sun.visible=!0,this.sun.castShadow=!1)}prepare(){this.cascades?this.cascades.prepare(this.scene):this.lamps?.patchAll(this.scene)}update(){this.cascades||this.prepare(),this.cascades?.update(this.scene)}useLamps(e){let t=[];for(let[e,n]of Object.entries(V.props))for(let[r,i,a,o]of this.meta.props?.[e]??[])t.push({x:r+Math.cos(o)*n.arm,y:a+n.height,z:-(i+Math.sin(o)*n.arm),power:n.power});for(let[e,n,r,i,a]of this.meta.plazaLamps??[])t.push({x:e,y:r,z:-n,power:i,tint:a});t.length&&(this.lamps=new $e(t,e)),this.applyLamps()}applyLamps(){let e=Te[this.preset],t=new m().setRGB(...e.lamps.color,b).multiplyScalar(e.lamps.intensity);this.lamps?.setColor(t);let n=new m(...e.sky.lightTint).multiplyScalar(e.sky.environment),r=new m().setRGB(...e.sun.color,b).multiplyScalar(e.sun.intensity/Math.PI);this.onParticleLight?.(this.sunDir(),r,n,t.multiplyScalar(1/Math.PI))}warmOther(e){this.lamps?.withOther(e),Ee(this.renderer,this.preset===`golden`?`night`:`golden`).then(e=>this.renderer.initTexture(e.dome),()=>void 0)}lampAt(e){return this.lamps?.at(e)??0}patchLamps(e){this.lamps?.patchAll(e)}sunDir(e=new A){let t=Te[this.preset],n=t.sun.azimuthDeg*Math.PI/180,r=t.sun.elevationDeg*Math.PI/180;return e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}focus(e){let t=this.sunDir();this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(t,U.shadow.far/2),this.sun.target.updateMatrixWorld()}async applySky(e,t=Te[e]){let n=await Ee(this.renderer,e);if(this.preset!==e)return;let r=new m(...t.sky.tint).multiplyScalar(t.sky.background),i=n.horizon.clone().multiply(r);this.scene.fog.color.copy(i),this.scene.background=i;let a=new m().setRGB(...t.sun.color,b).multiplyScalar(t.sun.intensity*je.sunDiscStrength);this.sky.set(n,r,i,this.sunDir(),a),this.scene.environment=n.environment,this.scene.environmentIntensity=t.sky.environment,this.onEnvironment?.(n.environment,t.sky.environment),this.onApply?.()}apply(e){this.preset=e;let t=Te[e],n=e=>new m().setRGB(...e,b);this.sun.color=n(t.sun.color),this.sun.intensity=t.sun.intensity,this.cascades?.setLight(this.sun.color,t.sun.intensity,this.sunDir()),this.hemi.color=n(t.hemi.sky),this.hemi.groundColor=n(t.hemi.ground),this.hemi.intensity=t.hemi.intensity;let r=n(t.sky.horizon);return this.scene.background=r.clone().lerp(n(t.sky.top),.35),this.scene.fog=new o(n(t.fog.color),t.fog.near,Math.min(t.fog.far,this.cameraFar*je.fogFarFraction)),this.applySky(e,t),this.renderer.toneMappingExposure=t.exposure,this.lib.setNight(t.emissive*U.nightWindowStrength),en.value=t.wet,Yt(new m(...t.sky.lightTint).multiplyScalar(t.sky.environment*t.rooms.day),t.rooms.lamp,t.rooms.lit),this.applyLamps(),this.focus(this.sun.target.position),this.onApply?.(),t}};function gr(e,t){let n=P.manifest.priority.spawnRadius,r=e=>Math.hypot(Math.max(e.minE-t[0],0,t[0]-e.maxE),Math.max(e.minN-t[1],0,t[1]-e.maxN)),i=[...e.zones].sort((e,t)=>r(e)-r(t));return{critical:i.filter((e,t)=>t===0||r(e)<=n).map(e=>e.name),rest:[...i.filter((e,t)=>!(t===0||r(e)<=n)).map(e=>e.name),`skyline`]}}function _r(e,t){let n=[(t.minE+t.maxE)/2,(t.minN+t.maxN)/2],r=1/0,i=n;for(let t of[`manhole`,`streetlight`,`taxi`,`auto`]){for(let[a,o,s]of e.props?.[t]??[]){let e=Math.hypot(a-n[0],o-n[1]);Math.abs(s)<.5&&e<r&&([r,i]=[e,[a,o]])}if(r<60)break}return[i[0],ke.height,-i[1]]}async function vr(e,t,n,i={}){let a=await P.init(t),o=i.focus??[n.spawns.A[0].p[0],n.spawns.A[0].p[1]],s=i.onStage??(()=>void 0),c=new w;c.name=`environment`;let{critical:l,rest:u}=gr(n,o),d=[...n.zones.map(e=>e.name),`skyline`],f=new Set,p=[],h=null,g=0,_={colour:new m,intensity:0},v=()=>{if(!h||g===0)return;let e=performance.now();if(e>=g){h.emissive.copy(_.colour),h.emissiveIntensity=_.intensity,g=0;return}let t=e/1e3,{hz:n,peak:r}=Le.lightShow;h.emissive.setHSL(t*n%1,1,.55),h.emissiveIntensity=_.intensity*(1+(r-1)*(.5+.5*Math.sin(t*Math.PI*2*n*4)))},y=[],b=new Be(t),x=[],S=i.quality?.zoneFarDistance??Fe.farDistance,C=i.quality?.skylineImpostorDistance??Fe.skylineImpostorDistance,T=P.has(z(`pvs.json`))?await P.json(z(`pvs.json`)):null,D=e=>T?T.zones.indexOf(e):-1,ee=null,O=e=>{let t=new w;t.name=`skyline`;let n=new te().setFromObject(e),r=Fe.skylineBlock,i=[];for(let e=Math.floor(n.min.x/r)*r;e<n.max.x;e+=r)for(let t=Math.floor(n.min.z/r)*r;t<n.max.z;t+=r)i.push({box:new te(new A(e,n.min.y,t),new A(e+r,n.max.y,t+r)),keep:(n,i)=>n>=e&&n<e+r&&i>=t&&i<t+r});let a=new Map,o=[];i.forEach((t,n)=>{for(let[r,i]of Je(e,t.keep))for(let e of i){let t=`${r.uuid}|${Ye(e)}`;a.has(t)||a.set(t,{material:r,items:[]}),a.get(t).items.push({block:n,geo:e})}let r=qe(e,{reader:b,keep:t.keep});r&&o.push({block:n,geo:r})});let s=new Set([...o.map(e=>e.block),...[...a.values()].flatMap(e=>e.items.map(e=>e.block))]),c=new Map;for(let e of s){let t={box:i[e].box,near:[],far:null,state:-1};c.set(e,t),x.push(t)}for(let{material:e,items:n}of a.values()){let{mesh:r,ids:i}=Xe(n.map(e=>e.geo),ge(e),`skyline_${e.name}`);n.forEach((e,t)=>c.get(e.block).near.push({mesh:r,id:i[t]})),t.add(r)}if(o.length){let{mesh:e,ids:n}=Xe(o.map(e=>e.geo),ge(Ue),`skyline_far`);o.forEach((t,r)=>c.get(t.block).far={mesh:e,id:n[r]}),t.add(e)}return t.traverse(e=>{e.castShadow=!1,e.receiveShadow=!0}),ee=t,t},k=new A,ne=e=>{let t=-1;if(T){let n=Math.floor((e.x-T.minE)/T.cell),r=Math.floor((-e.z-T.minN)/T.cell);if(n>=0&&n<T.cols&&r>=0&&r<T.rows){let i=r*T.cols+n;t=e.y<T.undergroundBelow&&T.under[i]?T.under[i]:T.cells[i]}}let n=e=>e<0||!!(t&1<<e);for(let t of y){let r=n(t.bit),i=t.box.distanceToPoint(k.set(e.x,Math.min(Math.max(e.y,t.box.min.y),t.box.max.y),e.z)),a=!!t.far&&i>S,o=r&&re!==`photoreal`;t.full.visible=o&&!a,ae.setVisible(t.name,t.full.visible),t.far&&(t.far.visible=o&&a)}j&&(j.visible=n(D(`gate`))),ee&&(ee.visible=re===`osm`&&n(D(`skyline`)));for(let t of x){let n=+(t.box.distanceToPoint(e)<C);if(n!==t.state){t.state=n;for(let e of t.near)e.mesh.setVisibleAt(e.id,n===1);t.far&&t.far.mesh.setVisibleAt(t.far.id,n===0)}}},j=null,re=`osm`,ie=()=>p.forEach(e=>e());s(`Materials`),P.prefetch([...l.map(e=>z(`${e}.glb`)),z(`gate.glb`),`map/props.glb`]);let M=await Jn.load(t,n,i.quality?.anisotropy,i.quality?.surfaceDetail);M.nightEmissive.add(Ue);let N=new Se(`static_shadow`);c.add(N.mesh);let ae=new _n(t,n.zones.map(e=>e.name),e=>M.joinable(e),e=>M.joinedCopy(e));c.add(ae.group);let oe=i.quality?.grassDistance??0,se=oe>0?new Kn(n,M.get(`foliage`),M.leafRects.grass,oe):null,ce=async e=>{let t=z(`ao/ao_${e}.jpg`),[i,a]=await Promise.all([P.gltf(z(`${e}.glb`)),P.has(t)?P.texture(t):null]),o={scene:i.scene.clone(!0)};if(a&&(a.flipY=!1,a.channel=1,a.colorSpace=``),o.scene.traverse(t=>{let n=t;n.isMesh&&(n.material=M.forZone(n.material.name,e,a),n.matrixAutoUpdate=!1,n.updateMatrix(),n.castShadow=e!==`skyline`,n.receiveShadow=!0)}),o.scene.name=e,e===`skyline`)c.add(O(o.scene));else{c.add(o.scene),se?.addGround(o.scene),N.add(be(o.scene,e));let t=null;try{t=a?new Ve(b,a):null}catch{t=null}let i=qe(o.scene,{reader:b,ao:t}),s=i?new r(i,Ue):null;s&&(s.name=`${e}_far`,s.receiveShadow=!0,s.visible=!1,c.add(s)),ae.addZone(e,o.scene,a);let l=n.zones.find(t=>t.name===e);y.push({name:e,full:o.scene,far:s,box:new te(new A(l.minE,-10,-l.maxN),new A(l.maxE,200,-l.minN)),bit:D(e)})}f.add(e),ie()},le=P.gltf(z(`gate.glb`)).then(e=>{let t={scene:e.scene.clone(!0)},n=new E;n.name=`gate`;let{nodes:r,distances:i}=a.lods.gate;r.forEach((e,r)=>{let a=t.scene.getObjectByName(e);a&&(a.traverse(e=>{let t=e;t.isMesh&&(t.material=M.get(t.material.name),t.castShadow=!0,t.receiveShadow=!0)}),n.addLevel(a,i[r]))}),c.add(n),j=n;let o=t.scene.getObjectByName(r[1])??t.scene.getObjectByName(r[0]),s=o?be(o,`gate`):null;n.traverse(e=>e.castShadow=!1),N.add(s)}),ue=new jt(n,Math.round(W.traffic.count*(i.quality?.trafficShare??1))),de=P.gltf(`map/props.glb`).then(e=>new mr(n,er(e.scene.clone(!0),M),a.lods.props,ue.movers.map(e=>e.name)));s(`Spawn zone`);let fe=At.load(M.facadeKit,i.quality?.facadeParts??B),[F,pe]=await Promise.all([de,fe,le,...l.map(ce)]);c.add(F.group,pe.mesh),se&&c.add(se.mesh),M.nightEmissive.add(pe.material),e.add(c);let I=new hr(e,t,M,n);i.quality&&(I.cameraFar=i.quality.cameraFar,F.cullScale=i.quality.propCullScale,F.shadowRange=i.quality.shadows?i.quality.shadows.maxFar+U.propShadow.margin:0),I.useLamps(i.quality?.lampsPerSpot??V.perSpot);let me=we().lighting&&we().lighting in Te?we().lighting:De;I.apply(me),await I.applySky(me);let he=(async()=>{let e=[...u];await Promise.all(Array.from({length:a.priority.streamConcurrency},async()=>{for(let t=e.shift();t;t=e.shift())await ce(t)}))})(),L=`off`,_e=new A,R=new A,ve=(e,t)=>(ne(e),pe.update(e,t&&Math.hypot(t.x,t.z)>.5?R.set(t.x,0,t.z).normalize():null),F.update(e)),ye=()=>{L=`done`;let r=new Map(n.zones.map(e=>[e.name,_r(n,e)])),i=new A;M.probes.capture(t,e,r,e=>e===c||e.name===`sky`||!!e.isLight,(e,t,n)=>void ve(i.set(e,t,n))),ve(_e)},xe=new Nt(n);return xe.setDay(I.preset===`golden`),c.add(Ut(xe,Ht(n))),I.onApply=()=>{xe.setDay(I.preset===`golden`),L===`done`&&(L=`due`),ie()},{root:c,props:F,lib:M,lighting:I,zones:d,loadedZones:f,streaming:he,update:(e,t)=>(_e.copy(e),L===`due`&&ye(),v(),nn(),An(),se?.update(e),pe.mesh.visible=re!==`photoreal`,ve(e,t)),animate:e=>{xe.update(e,_e),ue.update(e,(e,t,n,r,i)=>F.move(e,t,n,r,i))},scare:e=>xe.scare(e,W.birds.shot),takeProbes:()=>{M.probes&&(L=`due`)},onChange:e=>void p.push(e),setRenderMode:e=>{re=e},lightShow:(e=Le.lightShow.seconds)=>{h??=M.base.get(`gate_led`)??null,h&&(g===0&&(_={colour:h.emissive.clone(),intensity:h.emissiveIntensity}),g=performance.now()+e*1e3)}}}var yr=class{camera;size;frame;marker;image=document.createElement(`canvas`);dirty=!0;viaTarget=!1;develop=null;constructor(e,t,n=260){let r=t.playArea;this.size=n;let i=r.maxE-r.minE,a=r.maxN-r.minN,o=Math.max(i,a)/2+10;this.camera=new s(-o,o,o,-o,1,2e3);let c=(r.minE+r.maxE)/2,l=(r.minN+r.maxN)/2;if(this.camera.position.set(c,800,-l),this.camera.up.set(0,0,-1),this.camera.lookAt(c,0,-l),this.camera.layers.enable(1),this.frame=Ce(`div`,{id:`minimap-frame`}),this.frame.setAttribute(`role`,`button`),this.frame.setAttribute(`aria-label`,`Open the map`),this.frame.style.width=this.frame.style.height=`${n}px`,this.marker=Ce(`div`),Object.assign(this.marker.style,{position:`absolute`,width:`0`,height:`0`,borderLeft:`6px solid transparent`,borderRight:`6px solid transparent`,borderBottom:`14px solid #f6e05e`,transformOrigin:`50% 60%`}),Object.assign(this.image.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`}),this.frame.appendChild(this.image),this.frame.appendChild(this.marker),t.gate){let e=Ce(`div`,{title:`Biswa Bangla Gate`});e.innerHTML=`<svg width="14" height="18" viewBox="0 0 14 18"><g fill="none" stroke="#fff" stroke-width="1.6" style="filter:drop-shadow(0 0 1.5px #000)"><ellipse cx="7" cy="5" rx="5.6" ry="3.4" transform="rotate(-12 7 5)"/><path d="M4 8.5 L6 17 M10 8.5 L8 17 M5 13 H9"/></g></svg>`,Object.assign(e.style,{position:`absolute`,lineHeight:`0`}),this.place(e,0,0),this.frame.appendChild(e)}e.appendChild(this.frame),this.frame.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onTap()})}onTap=()=>{};toPx(e,t){let n=this.camera,r=(e-(n.position.x+n.left))/(n.right-n.left),i=(n.position.z*-1+n.top-t)/(n.top-n.bottom);return[r*this.size,i*this.size]}place(e,t,n){let[r,i]=this.toPx(t,n);e.style.left=`${r-7}px`,e.style.top=`${i-9}px`}invalidate(){this.dirty=!0}render(e,t,n,r){if(this.dirty&&this.bake(e,t),n){this.marker.style.display=`block`;let[e,t]=this.toPx(n.x,-n.z);this.marker.style.left=`${e-6}px`,this.marker.style.top=`${t-8}px`,this.marker.style.transform=`rotate(${r??0}rad)`}else this.marker.style.display=`none`}bake(e,t){this.dirty=!1;let n=e.getPixelRatio(),r=e.domElement.clientHeight,i=Math.max(this.size,Math.min(900,e.domElement.clientWidth-20,r-20)),a=Math.round(i*n);this.image.width=this.image.height=a;let s=t.fog instanceof o?t.fog:null,c=s&&{near:s.near,far:s.far};s&&Object.assign(s,{near:1e6,far:2e6});let l=()=>{e.setScissorTest(!0),e.setViewport(9,9,i,i),e.setScissor(9,9,i,i)};if(this.viaTarget){let n=new F(a,a,{type:f}),r=e.getRenderTarget();e.setRenderTarget(n),e.clear(),e.render(t,this.camera),e.setRenderTarget(r),this.develop??=new Pe(new S({name:`minimap`,uniforms:{map:{value:null}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}));let{map:i}=this.develop.material.uniforms;i.value=n.texture,l(),this.develop.render(e),i.value=null,n.dispose()}else l(),e.render(t,this.camera);s&&Object.assign(s,c),e.setScissorTest(!1),e.setViewport(0,0,e.domElement.clientWidth,r);let u=e.domElement;this.image.getContext(`2d`).drawImage(u,Math.round(9*n),u.height-Math.round((9+i)*n),a,a,0,0,a,a)}};export{En as a,wn as i,vr as n,Dn as o,Tn as r,ze as s,yr as t};