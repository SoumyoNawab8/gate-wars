import{$ as e,$n as t,An as n,At as r,Cr as i,Ct as a,Dn as o,Dt as s,E as c,G as l,It as u,M as d,Mn as f,Mt as p,P as m,Pn as h,Q as g,R as _,S as v,Sr as y,St as b,Tt as x,U as S,Un as C,Ut as w,Vn as T,W as E,Wn as D,Xt as ee,Z as O,_r as k,at as te,b as ne,bt as A,cr as re,d as ie,dt as j,f as ae,ft as oe,gr as M,h as N,i as se,lt as ce,m as P,nt as le,ot as ue,p as de,rt as fe,t as F,tt as pe,ut as I,vr as me,wt as he,xr as ge,xt as _e,z as L,zt as ve}from"./assets-BOcnSkX_.js";import{a as ye,d as be,i as xe,l as R,n as Se,o as Ce,r as we,s as Te,t as Ee}from"./shadows-DC8l8e71.js";import{c as De,r as Oe,s as ke}from"./overlay-BghLN-zD.js";import{H as Ae,N as je,V as Me,a as Ne,d as Pe,i as Fe,n as Ie,o as Le,r as Re,s as ze,t as Be}from"./sky-D5Sz_B5A.js";import{C as z,E as Ve,M as He,O as B,S as Ue,T as We,_ as V,f as Ge,h as H,j as Ke,l as qe,m as U,p as Je,u as Ye,v as Xe,w as Ze,y as W}from"./quality-CF53ij0x.js";import{r as Qe}from"./ui-BMlNlSeO.js";var $e={_comment:`Street props. Local frame: +x = forward/length, +y = left, +z = up, origin at the base centre. size = [length, width, height] m. colliders = [cx, cy, z0, sx, sy, sz] boxes in the local frame. cover: cover_low (crouch-height cover, < 1.7 m) | cover_high | null. Blender builds each model from these sizes (blender/scripts/props_kit.py); build_map.py places instances and adds the colliders.`,lodCullDistance:{small:120,medium:260,large:600},props:{tree_rain:{size:[12,12,10],colliders:[[0,0,0,.7,.7,3.5]],cover:null,cull:`large`},tree_gulmohar:{size:[9,9,8],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_neem:{size:[6,6,10],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_palm:{size:[5,5,9],colliders:[[0,0,0,.45,.45,6]],cover:null,cull:`large`},shrub:{size:[1.6,1.6,1.1],colliders:[],cover:null,cull:`small`},streetlight:{size:[2.4,.4,9],colliders:[[0,0,0,.3,.3,9]],cover:null,cull:`medium`},signal:{size:[.8,.4,4.6],colliders:[[0,0,0,.25,.25,4.6]],cover:null,cull:`medium`},railing:{size:[2.5,.1,1],colliders:[[0,0,0,2.5,.12,1]],cover:null,cull:`small`},bus_shelter:{size:[6,2,2.8],colliders:[[0,-.85,0,6,.25,2.5],[0,0,2.6,6,2,.2]],cover:`cover_high`,cull:`medium`},taxi:{size:[4.3,1.7,1.5],colliders:[[0,0,0,4.3,1.7,1.04],[-.22,0,1.04,2.3,1.42,.46]],cover:`cover_low`,cull:`medium`},car:{size:[4,1.7,1.5],colliders:[[0,0,0,4,1.7,.98],[-.42,0,.98,2.6,1.46,.52]],cover:`cover_low`,cull:`medium`},auto:{size:[2.7,1.4,1.75],colliders:[[0,0,0,2.7,1.4,1.75]],cover:`cover_high`,cull:`medium`},erickshaw:{size:[2.8,1.1,1.85],colliders:[[0,0,0,2.8,1.1,1.85]],cover:`cover_high`,cull:`medium`},bus:{size:[11.5,2.5,3.2],colliders:[[0,0,0,11.5,2.5,3.2]],cover:`cover_high`,cull:`large`},tow_truck:{size:[6.8,2.3,2.9],colliders:[],cover:null,cull:`large`,_note:`The Municipal Corporation's recovery truck (client/src/gameplay/towTruck.ts): never placed on a map, only driven in to fetch wrecks; no collider.`},barricade:{size:[2,.5,1.1],colliders:[[0,0,0,2,.5,1.1]],cover:`cover_low`,cull:`small`},tea_stall:{size:[2.6,1.8,2.5],colliders:[[0,0,0,2.6,1.8,2.3]],cover:`cover_high`,cull:`medium`},food_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_tree:{size:[4.8,4.8,9],colliders:[[0,0,0,3,3,1.6],[0,0,1.6,2.4,2.4,1.6],[0,0,3.2,1.6,1.6,1.8]],cover:null,cull:`large`},fairy_tree:{size:[3.2,3.2,6],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`medium`},xmas_star:{size:[1.4,.3,6.5],colliders:[[0,0,0,.25,.25,6.5]],cover:null,cull:`medium`},gift_stack:{size:[1.9,1.3,1.3],colliders:[[0,0,0,1.9,1.2,1.2]],cover:`cover_low`,cull:`medium`},santa_cutout:{size:[1.3,.8,2.3],colliders:[[0,0,0,1.1,.25,1.2]],cover:`cover_low`,cull:`small`},cake_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_giant_tree:{size:[8,8,16],colliders:[[0,0,0,5,5,2.6],[0,0,2.6,4.2,4.2,2.4],[0,0,5,3,3,3],[0,0,8,1.8,1.8,4]],cover:`cover_high`,cull:`large`},sleigh_santa:{size:[3.4,1.5,2.3],colliders:[[-.15,0,0,2.6,1.4,1.2]],cover:`cover_low`,cull:`medium`},reindeer_gold:{size:[1.9,.7,2.3],colliders:[[0,0,0,1.4,.5,1.4]],cover:`cover_low`,cull:`medium`},fairy_figure:{size:[1.3,1,2.5],colliders:[[0,0,0,.9,.9,2.2]],cover:`cover_high`,cull:`medium`},mary_figure:{size:[.9,.9,2.4],colliders:[[0,0,0,.8,.8,2.2]],cover:`cover_high`,cull:`medium`},nativity_crib:{size:[5,3,3.6],colliders:[[0,-1.36,0,5,.2,2.3],[-2.4,0,0,.2,3,2.3],[2.4,0,0,.2,3,2.3],[0,.1,0,.9,.5,.7]],cover:`cover_high`,cull:`large`},xmas_stage:{size:[10,5,5.6],colliders:[[0,0,0,8.4,5,.95],[-4.4,0,0,.28,1.6,.68],[-4.66,0,0,.28,1.6,.45],[-4.92,0,0,.28,1.6,.23],[4.4,0,0,.28,1.6,.68],[4.66,0,0,.28,1.6,.45],[4.92,0,0,.28,1.6,.23],[0,-2.26,.95,7.6,.12,3.3],[-3.45,1.9,.95,.7,.6,1.42],[3.45,1.9,.95,.7,.6,1.42]],cover:`cover_high`,cull:`large`},xmas_boot:{size:[2.6,1.3,3.2],colliders:[[.1,0,0,2.3,1.2,1.1],[-.35,0,1.1,1.3,1.2,2.1]],cover:`cover_high`,cull:`medium`},park_gate:{size:[8,5,6],colliders:[[-3.7,-2.2,0,.5,.5,5],[3.7,-2.2,0,.5,.5,5],[-3.7,2.2,0,.5,.5,5],[3.7,2.2,0,.5,.5,5]],cover:null,cull:`large`},cap_seller:{size:[1,1.2,2.4],colliders:[[0,.2,0,.9,.9,1]],cover:`cover_low`,cull:`medium`},park_bench:{size:[1.8,.6,.9],colliders:[[0,0,0,1.8,.6,.6]],cover:`cover_low`,cull:`small`},street_sign_v1:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`medium`},street_sign_v2:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`medium`},hand_cart:{size:[2.4,1.1,1],colliders:[[0,0,0,2.4,1.1,1]],cover:`cover_low`,cull:`small`},bicycle:{size:[1.7,.5,1],colliders:[[0,0,0,1.7,.3,.95]],cover:null,cull:`small`},hoarding_a:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_b:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_c:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_d:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},street_sign:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},scooter:{size:[1.85,.62,1.15],colliders:[[0,0,0,1.7,.45,1]],cover:`cover_low`,cull:`small`},rickshaw:{size:[2.3,1,1.75],colliders:[[-.45,0,0,1.3,.95,1.4],[.75,0,0,1.1,.4,.95]],cover:`cover_low`,cull:`medium`},crates:{size:[1.5,.75,.95],colliders:[[.05,0,0,1.5,.7,.8]],cover:`cover_low`,cull:`small`},trash_heap:{size:[1.9,1.2,1.1],colliders:[[-.3,0,0,1,.8,1],[.55,0,0,.7,.8,.45]],cover:`cover_low`,cull:`small`},fruit_cart:{size:[2.2,1.1,2.3],colliders:[[0,0,0,2.2,1.05,1]],cover:`cover_low`,cull:`medium`},planter:{size:[2.2,.8,1.2],colliders:[[0,0,0,2.25,.85,.95]],cover:`cover_low`,cull:`small`},power_pole:{size:[1.5,.3,8.4],colliders:[[0,0,0,.26,.24,8.4]],cover:null,cull:`medium`},drain:{size:[.75,.42,.02],colliders:[],cover:null,cull:`small`},manhole:{size:[.9,.9,.02],colliders:[],cover:null,cull:`small`},water_tank:{size:[1.3,1.3,1.6],colliders:[[0,0,0,1.25,1.25,1.5]],cover:null,cull:`medium`},stair_room:{size:[3.2,3.2,2.7],colliders:[[0,0,0,3.3,3.3,2.7]],cover:null,cull:`medium`}}},et=$e.props;$e.lodCullDistance;var tt=class{r;scene=new C;cam=new u(-1,1,1,-1,0,1);mat=new he({toneMapped:!1});cache=new Map;constructor(e){this.r=e,this.scene.add(new a(new ve(2,2),this.mat))}pixels(e,t){let n=new i(t,t),r=e.channel;e.channel=0,this.mat.map=e,this.mat.needsUpdate=!0;let a=this.r.getRenderTarget();this.r.setRenderTarget(n),this.r.render(this.scene,this.cam);let o=new Uint8Array(t*t*4);return this.r.readRenderTargetPixels(n,0,0,t,t,o),this.r.setRenderTarget(a),n.dispose(),e.channel=r,o}average(e){if(!e)return null;let t=this.cache.get(e.uuid);if(!t){let n=this.pixels(e,1);t=new v(n[0]/255,n[1]/255,n[2]/255),this.cache.set(e.uuid,t)}return t}},nt=class{size;data;constructor(e,t,n=256){this.size=n,this.data=e.pixels(t,n)}sample(e,t){let n=this.size,r=Math.min(n-1,Math.max(0,Math.floor(e*n))),i=Math.min(n-1,Math.max(0,Math.floor(t*n)));return this.data[(i*n+r)*4]/255}};function rt(e,t){return{albedo:(t.average(e.map)??new v(1,1,1)).clone().multiply(e.color),emissive:e.emissiveMap?(t.average(e.emissiveMap)??new v(0,0,0)).clone():new v(0,0,0)}}var it=new r({name:`far_merged`,vertexColors:!0,roughness:.92,metalness:0,emissive:0xffffff,emissiveIntensity:0});it.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 emis;
varying vec3 vEmis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEmis = emis;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEmis;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vEmis;`)},it.customProgramCacheKey=()=>`far_merged`;var at=new k,ot=new v,st=new _e,ct=new M;function lt(e,t){e.updateMatrixWorld(!0);let n=[],r=[],i=[],a=[],o=[new k,new k,new k];if(e.traverse(e=>{let s=e;if(!s.isMesh||s.isInstancedMesh||s.layers.mask!==1)return;let c=s.material;if(!c.isMeshStandardMaterial||c.transparent||c.visible===!1||t.skip?.(c))return;let l=rt(c,t.reader),u=s.geometry,d=u.getAttribute(`position`),f=u.getAttribute(`normal`),p=u.getAttribute(`uv1`),m=u.index,h=m?m.count:d.count;st.getNormalMatrix(s.matrixWorld);for(let e=0;e<h;e+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(d,m?m.getX(e+t):e+t).applyMatrix4(s.matrixWorld);if(!t.keep||t.keep((o[0].x+o[1].x+o[2].x)/3,(o[0].z+o[1].z+o[2].z)/3))for(let s=0;s<3;s++){let c=m?m.getX(e+s):e+s;n.push(o[s].x,o[s].y,o[s].z),f?at.fromBufferAttribute(f,c).applyMatrix3(st).normalize():at.set(0,1,0),r.push(at.x,at.y,at.z);let u=t.ao&&p?t.ao.sample(ct.set(p.getX(c),p.getY(c)).x,ct.y):1;ot.copy(l.albedo).multiplyScalar(.35+.65*u),i.push(ot.r,ot.g,ot.b),a.push(l.emissive.r,l.emissive.g,l.emissive.b)}}}),!n.length)return null;let s=new N;return s.setAttribute(`position`,new P(new Float32Array(n),3)),s.setAttribute(`normal`,new P(new Float32Array(r),3)),s.setAttribute(`color`,new P(new Float32Array(i),3)),s.setAttribute(`emis`,new P(new Float32Array(a),3)),s.computeBoundingSphere(),s.computeBoundingBox(),s}function ut(e,t){e.updateMatrixWorld(!0);let n=new Map,r=new k;return e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let e of[`position`,`normal`,`tangent`]){let t=a.getAttribute(e);if(!t||t.array instanceof Float32Array&&!t.normalized)continue;let n=new Float32Array(t.count*t.itemSize);for(let e=0;e<t.count;e++)for(let r=0;r<t.itemSize;r++)n[e*t.itemSize+r]=t.getComponent(e,r);a.setAttribute(e,new P(n,t.itemSize))}a.applyMatrix4(i.matrixWorld);let o=a.getAttribute(`position`),s=[];for(let e=0;e<o.count;e+=3)r.fromBufferAttribute(o,e).add(at.fromBufferAttribute(o,e+1)).add(at.fromBufferAttribute(o,e+2)).divideScalar(3),t(r.x,r.z)&&s.push(e);if(!s.length)return;let c=new N;for(let[e,t]of Object.entries(a.attributes)){let n=new Float32Array(s.length*3*t.itemSize),r=0;for(let e of s)for(let i=0;i<3;i++)for(let a=0;a<t.itemSize;a++)n[r++]=t.getComponent(e+i,a);c.setAttribute(e,new P(n,t.itemSize,t.normalized))}let l=n.get(i.material)??[];l.push(c),n.set(i.material,l)}),n}var dt=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`);function ft(e,t,n){let r=e.reduce((e,t)=>e+t.attributes.position.count,0),i=new ie(e.length,r,0,t);return i.name=n,i.sortObjects=!1,{mesh:i,ids:e.map(e=>i.addInstance(i.addGeometry(e)))}}var pt={uLawnFar:{value:0},uGustAt:{value:new M}},mt=V.gustSize*12,ht=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,gt=`
uniform float uLawnFar;
uniform vec2 uGustAt;
struct Lawn { float dry; float bare; float tall; vec3 color; };
Lawn lawnAt(vec3 n, vec3 n2, float dirt) {
  Lawn l;
  l.dry = min(1.0, smoothstep(0.6, 0.95, n.g * 0.6 + n2.g * 0.4) + 0.7 * dirt);
  l.bare = smoothstep(0.66, 0.82, n.r * 0.5 + n2.r * 0.5 + 0.25 * dirt);
  l.tall = smoothstep(0.42, 0.8, n.g * 0.55 + n2.r * 0.45) * (1.0 - 0.7 * dirt);
  l.color = mix(${ht(V.lush)}, ${ht(V.fresh)}, n2.g);
  l.color = mix(l.color, ${ht(B.dryGrass)}, 0.6 * l.dry) * (0.82 + 0.36 * n.r);
  return l;
}
/** 0..1: strength of the gust rolling over a place. */
float gustAt(sampler2D noise, vec2 at) {
  vec2 p = (at - uGustAt) / ${V.gustSize.toFixed(1)};
  return smoothstep(0.25, 0.9, textureLod(noise, p, 0.0).r * 0.7 + textureLod(noise, p * 3.0 + 0.37, 0.0).g * 0.3);
}
`,_t={_note:`Weather of a match (shared/sim/weather.ts). Look and sound only: movement, bots and hits never read it. odds: share of matches per kind, by golden hour and night. stages: cover = share of sky under cloud, dark = how thick and grey it is, rain, fog and wind 0..1, storm = lightning. scripts: what a match goes through, as [stage or a choice of stages, earliest start s, latest start s].`,odds:{day:{clear:.35,cloud:.3,overcast:.15,rain:.15,storm:.05},night:{clear:.5,cloud:.15,overcast:0,rain:.22,storm:.13}},stages:{clear:{cover:.1,dark:0,rain:0,fog:0,wind:.25,storm:0},cloud:{cover:.48,dark:.12,rain:0,fog:.05,wind:.45,storm:0},overcast:{cover:.86,dark:.5,rain:0,fog:.3,wind:.5,storm:0},rain:{cover:.96,dark:.72,rain:.6,fog:.65,wind:.65,storm:0},storm:{cover:1,dark:1,rain:1,fog:1,wind:1,storm:1}},scripts:{clear:[[`clear`,0,0],[[`clear`,`cloud`],260,420]],cloud:[[`cloud`,0,0],[[`clear`,`overcast`,`cloud`],240,400]],overcast:[[`overcast`,0,0],[`cloud`,260,420]],rain:[[[`cloud`,`overcast`],0,0],[`rain`,30,110],[[`cloud`,`clear`],360,480]],storm:[[`overcast`,0,0],[`storm`,25,90],[`rain`,330,410],[`cloud`,470,540]]},blend:[40,60],wetSeconds:45,drySeconds:260,aurora:{chance:.5,start:[0,60],rise:30,strength:[.7,1]},lightning:{_note:`interval between strikes (s) at full storm, distance (m), pulses per strike and the time between them (s). Never more than three flashes in a second.`,interval:[7,20],distance:[500,3200],pulses:[1,3],gap:[.36,.5],rise:.05,decay:.16,boltShare:.6},speedOfSound:343},G=_t,vt=Object.keys(_t.stages),yt=[`cover`,`dark`,`rain`,`fog`,`wind`,`storm`],bt=900,xt=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},St=()=>({...G.stages.clear,wet:0,aurora:0,flash:0}),Ct=class{seed;night;kind;aurora;strikes=[];stages=[];wet=new Float32Array(901);glow={start:0,strength:0};constructor(e,t,n={}){this.seed=e,this.night=t;let r=Pe(e),i=([e,t])=>e+(t-e)*r(),a=r(),o=`clear`;for(let[e,n]of Object.entries(G.odds[t?`night`:`day`]))if(n>0&&(o=e),(a-=n)<0)break;let s=r()<G.aurora.chance;this.glow.start=i(G.aurora.start),this.glow.strength=i(G.aurora.strength),this.kind=n.kind??o,this.aurora=t&&(n.aurora??(s&&this.kind===`clear`));let c=n.hold?[[this.kind,0,0]]:G.scripts[this.kind];n.hold&&(this.glow.start=-G.aurora.rise);for(let[e,t,n]of c){let a=Array.isArray(e)?e[Math.floor(r()*e.length)]:e;this.stages.push({at:i([t,n]),blend:i(G.blend),v:G.stages[a]})}let l=St(),u=n.hold?Math.min(1,G.stages[this.kind].rain*1.4):0;for(let e=0;e<=bt;e++){let t=this.blended(e,l).rain,n=Math.min(1,t*1.4);u+=n>u?Math.min(n-u,n/G.wetSeconds):-Math.min(u-n,1/G.drySeconds),this.wet[e]=u}let d=G.lightning;for(let e=r()*d.interval[0];e<bt;)if(this.blended(e,l).storm>.55){let t=[],n=Math.floor(i([d.pulses[0],d.pulses[1]+1])),a=0;for(let e=0;e<n;e++)t.push({at:a,power:e===0?1:.35+.45*r()}),a+=i(d.gap);this.strikes.push({t:e,azimuth:r()*Math.PI*2,distance:i(d.distance),bolt:r()<d.boltShare,pulses:t,seed:Math.floor(r()*1e6)}),e+=i(d.interval)}else e+=5}blended(e,t){for(let n of yt){let r=this.stages[0].v[n];for(let t=1;t<this.stages.length;t++){let i=this.stages[t];r+=(i.v[n]-r)*xt((e-i.at)/i.blend)}t[n]=r}return t}at(e,t=St()){let n=Math.min(bt,Math.max(0,e));this.blended(n,t);let r=Math.floor(n);t.wet=this.wet[r]+((this.wet[r+1]??this.wet[r])-this.wet[r])*(n-r),t.aurora=this.aurora?this.glow.strength*xt((n-this.glow.start)/G.aurora.rise)*xt((.75-t.cover)/.5):0,t.flash=0;let i=this.strikeAt(e);return i&&(t.flash=this.pulse(i,e)),t}strikeAt(e){for(let t of this.strikes){if(t.t>e)break;if(e-t.t<2)return t}return null}pulse(e,t){let n=G.lightning,r=0;for(let i of e.pulses){let a=t-e.t-i.at;a>=0&&(r=Math.max(r,i.power*(a<n.rise?xt(a/n.rise):Math.exp(-(a-n.rise)/n.decay))))}return r<.004?0:r}thunder(e,t){return this.strikes.filter(n=>{let r=n.t+n.distance/G.speedOfSound;return r>e&&r<=t})}},wt=()=>({sun:1,light:1,grey:0,overcast:new v,tint:new v(1,1,1),aurora:new v(0,0,0),fog:0,fogNear:Ke.fogNear,fogFar:Ke.fogFar[0],exposure:1,wet:0,lit:0,flash:new v(0,0,0)}),Tt={uWind:{value:new M(.2,-.15)},uRain:{value:0}},K=(e,t,n)=>e+(t-e)*n,Et=(e,t)=>K(e[0],e[1],t),Dt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Ot(e=new URLSearchParams(location.search)){let t=e.get(`weather`);return t===`aurora`?{kind:`clear`,aurora:!0,hold:!0}:t&&vt.includes(t)?{kind:t,aurora:!1,hold:!0}:null}var kt=class{dome;state=St();look=wt();reducedFlash=!1;timeline=null;seed=0;override=null;time=0;clock=null;clouds;aurora;stars;sunDir=new k(0,1,0);windDir=new M;preset;night=!1;share=1;shown=0;onThunder;constructor(e,t,n,r=qe.medium.sky){this.dome=n,this.clouds=new Le(e,r,this.sunDir),this.aurora=new Ne(e,r);let i=n.uniforms;Object.assign(i,this.clouds.uniforms,this.aurora.uniforms),i.uNoise.value=ze(e),this.stars=new Fe(r.stars,this.clouds.uniforms),this.stars.points.renderOrder=Ve.renderOrder+1,t.add(this.stars.points);let a=Je.windTo*Math.PI/180;this.windDir.set(Math.sin(a),-Math.cos(a))}start(e,t=null,n=Ot()){this.seed=e,this.clock=t,this.override=n,this.time=Number(new URLSearchParams(location.search).get(`wt`))||t?.()||0,this.make()}hold(e,t=60){this.override=e===`aurora`?{kind:`clear`,aurora:!0,hold:!0}:{kind:e,aurora:!1,hold:!0},this.clock=null,this.time=t,this.make(),this.settle()}make(){this.timeline=this.seed||this.override?new Ct(this.seed||1,this.night,this.override??{}):null,this.shown=this.time}get kind(){return this.timeline?.kind??`clear`}setPreset(e,t){this.preset=Ae[e],this.sunDir.copy(t);let n=this.preset.heavens.stars>0;n!==this.night&&(this.night=n,this.make()),this.settle()}settle(){this.evaluate(),this.share=this.clouds.sunShare(this.sunDir),this.write(),this.clouds.settle(),this.aurora.step(this.dome.uniforms.uAurora.value,this.time,this.seed,!0)}update(e){this.time+=e;let t=pt.uGustAt.value,n=Tt.uWind.value;t.set((t.x+n.x*e*9+mt)%mt,(t.y+n.y*e*9+mt)%mt);let r=this.clock?.();if(r!=null){let t=r-this.time;this.time=Math.abs(t)>1.5?r:this.time+t*Math.min(1,e*2)}if(this.evaluate(),this.share+=(this.clouds.sunShare(this.sunDir)-this.share)*Math.min(1,e*.8),this.write(),this.clouds.step(),this.aurora.step(this.dome.uniforms.uAurora.value,this.time,this.seed),this.timeline&&this.time>this.shown&&this.time-this.shown<1)for(let e of this.timeline.thunder(this.shown,this.time))this.onThunder?.(e);this.shown=this.time}evaluate(){this.timeline?this.timeline.at(this.time,this.state):Object.assign(this.state,St())}write(){let e=this.state,t=this.preset,n=Ke,r=this.look,i=this.night,a=this.dome.uniforms,o=Dt(.55,.92,e.cover),s=e.dark;r.sun=K(K(1,K(n.passing,1,this.share),Dt(.12,.3,e.cover)),n.sunLeft,o),r.grey=o,r.light=K(1,Et(i?n.nightLight:n.dayLight,s),o),r.exposure=K(1,Et(n.exposure,s),o);let c=i?n.nightTint:n.dayTint;r.tint.setRGB(...c),r.overcast.copy(r.tint).multiplyScalar(t.sky.background*Et(i?n.nightSky:n.daySky,s)*.72),r.fog=Math.max(o*.85,e.fog),r.fogFar=Et(n.fogFar,e.fog),r.wet=e.wet,r.lit=i?0:s*o*n.lit;let l=e.aurora*t.heavens.aurora;r.aurora.setRGB(...n.auroraLight).multiplyScalar(l*.5);let u=n.flash,d=e.flash*(this.reducedFlash?u.reduced:1),f=d>0?this.timeline.strikeAt(this.time):null,p=f?Math.min(1.25,900/f.distance+.45):0;r.flash.setRGB(...u.color),a.uFlash.value.copy(r.flash).multiplyScalar(d*p*(i?u.nightSky:u.sky)*(i?.5:.35)),r.flash.multiplyScalar(d*p*(i?u.nightLight:u.light));let m=a.uBolt.value;if(m[0]=0,f){let e=Math.min(.55,1300/f.distance);a.uStrike.value.set(Math.sin(f.azimuth),f.bolt?e*.6:.35,-Math.cos(f.azimuth)).normalize(),m[0]=f.bolt?d*(i?1.6:2.4):0,m[1]=f.seed%1e3,m[2]=e,m[3]=f.distance/1e3}let h=t.heavens;a.uHaze.value=Math.sin(K(Ve.horizonBlendDeg,n.horizonDeg,e.fog)*Math.PI/180),a.uMoon.value=h.moon,a.uMilky.value=h.milkyWay*.075*(1-o),a.uAurora.value=l*.55;let g=this.stars.uniforms;g.uStars.value=1.5*h.stars*(1-.35*l)*(1-e.fog),g.uTime.value=this.time%3600,g.uMoonDir.value.copy(this.sunDir),this.stars.points.visible=g.uStars.value>.01;let _=this.clouds.light,v=t.sun.intensity/Math.PI;_.sun.setRGB(...t.sun.color,T).multiplyScalar(i?v*.42:v*.72).multiplyScalar(1-.8*s),i?(_.top.setRGB(.55,.68,1).multiplyScalar(t.sky.background*1.1),_.bottom.setRGB(.92,.8,.8).multiplyScalar(t.sky.background*(.6+1.2*h.cityGlow))):(_.top.setRGB(.72,.86,1.12).multiplyScalar(t.sky.background*1.15*K(1,.62,s)),_.bottom.setRGB(1.02,.9,.82).multiplyScalar(t.sky.background*.72*K(1,.5,s))),_.horizon.copy(this.horizon),this.clouds.set(e.cover-.06*(1-o)+.25*o,s,(1-o)*K(.75,.4,e.cover));let y=this.time*Je.speed;this.clouds.drift.set(this.seed%1009/1009*Je.tile-this.windDir.x*y,this.seed%2003/2003*Je.tile-this.windDir.y*y),Tt.uWind.value.copy(this.windDir).multiplyScalar(e.wind),Tt.uRain.value=e.rain}horizon=new v},At={uCoverMap:{value:null},uCoverRect:{value:new me(0,0,0,0)}},jt=`
uniform sampler2D uCoverMap;
uniform vec4 uCoverRect;
float openSky(vec3 at) {
  if (at.y < ${z.underground.toFixed(2)}) return 0.0;
  if (uCoverRect.z <= 0.0) return 1.0;
  vec2 uv = vec2(at.x - uCoverRect.x, uCoverRect.y - at.z) * uCoverRect.zw;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 1.0;
  return step(textureLod(uCoverMap, uv, 0.0).r, at.y + ${z.headroom.toFixed(2)});
}`,Mt=[`bus_shelter`,`tea_stall`,`food_stall`,`cake_stall`],Nt=class{size=z.coverSize;heights;x0;z1;w;d;constructor(e,t,n){let r=n.playArea,o=z.coverMargin,s=this.size;this.x0=r.minE-o,this.z1=-(r.minN-o),this.w=r.maxE-r.minE+2*o,this.d=r.maxN-r.minN+2*o;let c=new D({vertexShader:`varying float vY; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vY = p.y; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying float vY; void main() { gl_FragColor = vec4(vY, 0.0, 0.0, 1.0); }`,side:2}),l=new C,d=new a(t,c);d.frustumCulled=!1;let f=new a(new ve(4e3,4e3).rotateX(-Math.PI/2),c);f.position.y=-90,l.add(d,f);for(let e of Mt){let t=et[e]?.size;if(!t)continue;let r=new de(t[0],.1,t[1]);for(let[i,o,s,u,d]of n.props?.[e]??[]){let e=new a(r,c);e.position.set(i,s+t[2]*d,-o),e.rotation.y=u,e.scale.setScalar(d),l.add(e)}}let h=new u(-this.w/2,this.w/2,this.d/2,-this.d/2,1,600);h.position.set(this.x0+this.w/2,400,this.z1-this.d/2),h.up.set(0,0,-1),h.lookAt(h.position.x,0,h.position.z);let _=new i(s,s,{type:g,minFilter:p,magFilter:p}),v=e.getRenderTarget();e.setRenderTarget(_),e.render(l,h);let y=new Uint16Array(s*s*4);e.readRenderTargetPixels(_,0,0,s,s,y),e.setRenderTarget(v),this.heights=new Float32Array(s*s);for(let e=0;e<s*s;e++)this.heights[e]=m.fromHalfFloat(y[e*4]);At.uCoverMap.value=_.texture,At.uCoverRect.value.set(this.x0,this.z1,1/this.w,1/this.d),c.dispose(),f.geometry.dispose()}open(e,t,n){if(t<z.underground)return!1;let r=Math.floor((e-this.x0)/this.w*this.size),i=Math.floor((this.z1-n)/this.d*this.size);return r<0||i<0||r>=this.size||i>=this.size||this.heights[i*this.size+r]<=t+z.headroom}},Pt=class{r;rt;quad;constructor(e,t,n){this.r=e;let{width:r,height:a}=t.image;this.rt=new i(r,a,{depthBuffer:!1,generateMipmaps:!0,minFilter:oe,magFilter:j,anisotropy:t.anisotropy}),this.quad=new Ye(new D({uniforms:{uMask:{value:t},uRect:{value:new me(...n)},...At},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uMask;
        uniform vec4 uRect;
        ${jt}
        void main() {
          vec4 m = textureLod(uMask, vUv, 0.0);
          vec2 at = uRect.xy + vUv * uRect.zw;
          float age = 0.06 + 0.44 * m.a;
          gl_FragColor = vec4(m.rgb, openSky(vec3(at.x, 0.4, -at.y)) > 0.5 ? 0.5 + age : 0.5 - age);
        }`,depthTest:!1,depthWrite:!1,blending:0})),this.draw()}get texture(){return this.rt.texture}draw(){let e=this.r.getRenderTarget();this.r.setRenderTarget(this.rt),this.quad.render(this.r),this.r.setRenderTarget(e)}},Ft=`
uniform highp sampler2D uLampTex;
uniform vec4 uLampRect;
uniform vec3 uLampColor;
vec3 lampsAt(vec3 at) {
  vec3 sum = vec3(0.0);
  #if NO_LAMPS
  return sum;
  #endif
  if (uLampColor.r <= 0.0) return sum;
  ivec2 cell = ivec2(floor((at.xz - uLampRect.xy) / uLampRect.z));
  ivec2 size = textureSize(uLampTex, 0);
  int n = int(uLampRect.w);
  if (cell.x < 0 || cell.y < 0 || cell.x * n >= size.x || cell.y >= size.y) return sum;
  for (int i = 0; i < n; i++) {
    vec4 lamp = texelFetch(uLampTex, ivec2(cell.x * n + i, cell.y), 0);
    if (lamp.w <= 0.0) break;
    lamp.w = mod(lamp.w, 10.0);
    vec3 to = lamp.xyz - at;
    float d2 = dot(to, to);
    float edge = max(0.0, 1.0 - d2 / ${(W.range**2).toFixed(1)});
    sum += uLampColor * lamp.w * edge * edge * smoothstep(-0.05, 0.3, to.y * inversesqrt(d2)) / (d2 + ${W.soft.toFixed(1)});
  }
  return sum;
}`,It=class{group=new O;cover=null;groundAt=null;uniforms;streaks;splash;sites;count;rng=Pe(7);next=0;filled=0;constructor(e,t){this.count=e,this.group.name=`rain`,this.group.visible=!1,this.uniforms={uTime:{value:0},uDrift:{value:new M},uLight:{value:new v(1,1,1)},...Tt,...At,...t??{uLampTex:{value:null},uLampRect:{value:new me},uLampColor:{value:new v(0,0,0)}}};let n=Pe(11),r=new ve(1,1);this.streaks=new le,this.streaks.index=r.index,this.streaks.setAttribute(`position`,r.getAttribute(`position`)),this.streaks.setAttribute(`seed`,new pe(Float32Array.from({length:e*4},()=>n()),4)),this.streaks.instanceCount=0;let i=new D({name:`rain_streaks`,uniforms:this.uniforms,vertexShader:`
        attribute vec4 seed;
        uniform float uTime, uRain;
        uniform vec2 uWind, uDrift;
        uniform vec3 uLight;
        varying vec4 vColor;
        varying vec2 vAt;
        ${jt}
        #define NO_LAMPS ${+!t}
        ${Ft}
        void main() {
          // a dense small volume around the eye and a wide one behind it
          float far = step(0.45, seed.w);
          vec3 box = mix(vec3(9.0, 8.0, 9.0), vec3(34.0, 20.0, 34.0), far);
          vec3 fall = vec3(uWind.x * ${z.slant.toFixed(1)}, -${z.speed.toFixed(1)} * (0.85 + 0.3 * fract(seed.w * 37.0)), uWind.y * ${z.slant.toFixed(1)});
          vec3 p = seed.xyz * box + vec3(uDrift.x, fall.y * uTime, uDrift.y);
          vec3 at = mod(p - cameraPosition, box) - 0.5 * box + cameraPosition;
          vec3 toEye = cameraPosition - at;
          float dist = length(toEye);
          float len = mix(0.34, 0.62, far) * (0.8 + 0.4 * fract(seed.w * 91.0));
          vec3 along = normalize(fall);
          vec3 side = normalize(cross(along, toEye));
          // never thinner than about a pixel, but paler instead
          float real = 0.0035, wide = max(real, dist * 0.0036 / projectionMatrix[1][1]);
          vec3 v = at + along * position.y * len + side * position.x * wide;
          float edge = 1.0 - smoothstep(0.36, 0.5, max(abs(at.x - cameraPosition.x) / box.x, abs(at.z - cameraPosition.z) / box.z));
          float a = ${z.alpha.toFixed(3)} * edge * smoothstep(0.35, 1.3, dist) * mix(1.0, real / wide, 0.45) * openSky(at);
          vec3 lamp = lampsAt(at);
          vColor = vec4(uLight + lamp * 0.3, a * (1.0 + min(0.6, 0.3 * lamp.r)));
          vAt = position.xy * 2.0;
          gl_Position = a < 0.002 || isOrthographic ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(v, 1.0);
        }`,fragmentShader:`
        varying vec4 vColor;
        varying vec2 vAt;
        void main() {
          float a = vColor.a * (1.0 - vAt.x * vAt.x) * (1.0 - vAt.y * vAt.y);
          gl_FragColor = vec4(vColor.rgb, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:2,blending:1}),o=new a(this.streaks,i),s=Math.round(e*z.splashShare);this.splash=new le,this.splash.index=r.index,this.splash.setAttribute(`position`,r.getAttribute(`position`)),this.sites=new pe(new Float32Array(s*4),4).setUsage(L),this.splash.setAttribute(`site`,this.sites),this.splash.instanceCount=0;let c=new D({name:`rain_splashes`,uniforms:this.uniforms,vertexShader:`
        attribute vec4 site;
        uniform float uTime, uRain;
        uniform vec3 uLight;
        varying vec4 vColor;
        varying vec3 vAt;
        #define NO_LAMPS ${+!t}
        ${Ft}
        float h(float n) { return fract(sin(n) * 43758.5453); }
        void main() {
          float beat = uTime * 3.1 + site.w * 13.0;
          float round = floor(beat), life = fract(beat);
          vec3 at = site.xyz + vec3(h(round * 1.7 + site.w * 91.0) - 0.5, 0.0, h(round * 2.3 + site.w * 57.0) - 0.5) * 0.7;
          vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - at));
          float size = 0.05 + 0.05 * h(round + site.w * 7.0);
          at += side * position.x * size * 1.9 + vec3(0.0, (position.y + 0.5) * size, 0.0);
          float dist = distance(at, cameraPosition);
          vColor = vec4(uLight * 1.1 + lampsAt(at) * 0.4, 0.36 * (1.0 - smoothstep(8.0, ${z.splashRadius.toFixed(1)}, dist)) * smoothstep(0.0, 0.35, uRain));
          vAt = vec3(position.x * 2.0, position.y + 0.5, life);
          gl_Position = isOrthographic ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(at, 1.0);
        }`,fragmentShader:`
        varying vec4 vColor;
        varying vec3 vAt;
        void main() {
          // a little crown of drops that rises, spreads and falls
          float t = vAt.z, a = 0.0;
          for (int i = 0; i < 5; i++) {
            float k = float(i) * 0.5 - 1.0;
            vec2 drop = vec2(k * (0.25 + 0.7 * t), (1.0 - 0.35 * abs(k)) * 3.4 * t * (1.0 - t) + 0.05);
            vec2 d = (vAt.xy - drop) * vec2(1.0, 0.62);
            a += 0.55 * exp(-dot(d, d) * 90.0);
          }
          a += 0.5 * exp(-dot(vAt.xy * vec2(1.6, 2.4), vAt.xy * vec2(1.6, 2.4))) * (1.0 - t); // a breath of spray
          a += 0.6 * exp(-pow(abs(vAt.x) - t, 2.0) * 60.0) * exp(-vAt.y * 16.0);
          a = min(a, 1.0) * (1.0 - t) * vColor.a;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vColor.rgb, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1}),l=new a(this.splash,c);for(let e of[o,l])e.frustumCulled=!1,e.renderOrder=4,e.castShadow=e.receiveShadow=!1,this.group.add(e);o.name=`rain_streaks`,l.name=`rain_splashes`}survey(e,t,n){this.cover=new Nt(e,t,n)}update(e,t,n,r,i){if(this.group.visible=t>.01,!this.group.visible){this.filled=0;return}this.uniforms.uTime.value=(this.uniforms.uTime.value+e)%600;let a=this.uniforms.uDrift.value,o=Tt.uWind.value;a.set((a.x+o.x*z.slant*e)%306,(a.y+o.y*z.slant*e)%306),this.uniforms.uLight.value.copy(i),this.streaks.instanceCount=Math.ceil(this.count*Math.min(1,t*1.05));let s=this.sites.count;if(!this.groundAt||!this.cover)this.splash.instanceCount=0;else{for(let e=0;e<z.sitesPerFrame;e++){let e=r?(this.rng()-.5)*2.4:this.rng()*Math.PI*2,t=(r?Math.atan2(r.z,r.x):0)+e,i=.8+(z.splashRadius-.8)*Math.sqrt(this.rng()),a=n.x+Math.cos(t)*i,o=n.z+Math.sin(t)*i,c=this.groundAt(a,n.y+1.5,o),l=this.next;c!==null&&this.cover.open(a,c,o)?this.sites.setXYZW(l,a,c+.004,o,this.rng()):this.sites.setXYZW(l,0,-500,0,0),this.next=(this.next+1)%s,this.filled=Math.min(s,this.filled+1)}this.sites.needsUpdate=!0,this.splash.instanceCount=this.filled}}},Lt=`
uniform highp sampler2D uLampTex;
uniform vec4 uLampRect; // west, north edge (three.js x, z), cell size, lamps per cell
uniform vec3 uLampColor;
const vec3 LAMP_TINT[${W.tints.length}] = vec3[](${W.tints.map(e=>`vec3(${e.map(e=>e.toFixed(3)).join(`,`)})`).join(`,`)});
`,Rt=`
#if GW_LAMPS && defined( RE_Direct )
{
  vec3 lampAt = cameraPosition - vViewPosition * mat3(viewMatrix);
  ivec2 lampCell = ivec2(floor((lampAt.xz - uLampRect.xy) / uLampRect.z));
  ivec2 lampSize = textureSize(uLampTex, 0);
  int lampMax = int(uLampRect.w);
  if (lampCell.x >= 0 && lampCell.y >= 0 && lampCell.x * lampMax < lampSize.x && lampCell.y < lampSize.y) {
    IncidentLight lampLight;
    lampLight.visible = true;
    float lampOpen = smoothstep(${W.underground[0].toFixed(2)}, ${W.underground[1].toFixed(2)}, lampAt.y);
    for (int i = 0; i < lampMax; i++) {
      vec4 lamp = texelFetch(uLampTex, ivec2(lampCell.x * lampMax + i, lampCell.y), 0);
      if (lamp.w <= 0.0) break;
      int lampTint = int(lamp.w / 10.0); // the strength carries the colour's index in its tens
      lamp.w -= float(lampTint) * 10.0;
      vec3 toLamp = lamp.xyz - lampAt;
      float d2 = dot(toLamp, toLamp);
      float edge = max(0.0, 1.0 - d2 / ${(W.range**2).toFixed(1)});
      float down = smoothstep(${W.cone[0].toFixed(3)}, ${W.cone[1].toFixed(3)}, toLamp.y * inversesqrt(d2));
      lampLight.color = uLampColor * LAMP_TINT[lampTint] * (lamp.w * lampOpen * down * edge * edge / (d2 + ${W.soft.toFixed(1)}));
      lampLight.direction = normalize((viewMatrix * vec4(toLamp, 0.0)).xyz);
      RE_Direct(lampLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
}
#endif
`,zt=class{perCell;patched=new Set;on=!1;uniforms;cols;rows;data;constructor(e,t){this.perCell=t;let n=W.range,r=W.cell,i=Math.min(...e.map(e=>e.x))-n,a=Math.max(...e.map(e=>e.x))+n,o=Math.min(...e.map(e=>e.z))-n,s=Math.max(...e.map(e=>e.z))+n;this.cols=e.length?Math.ceil((a-i)/r):1,this.rows=e.length?Math.ceil((s-o)/r):1,this.data=new Float32Array(this.cols*t*this.rows*4);for(let a=0;a<this.rows;a++)for(let s=0;s<this.cols;s++){let c=i+(s+.5)*r,l=o+(a+.5)*r;e.map(e=>({l:e,d:Math.hypot(Math.max(0,Math.abs(e.x-c)-r/2),Math.max(0,Math.abs(e.z-l)-r/2)),c:Math.hypot(e.x-c,e.z-l)})).filter(e=>e.d<n).sort((e,t)=>t.l.power/(t.c*t.c+40)-e.l.power/(e.c*e.c+40)).slice(0,t).forEach(({l:e},n)=>this.data.set([e.x,e.y,e.z,Math.min(e.power,9)+10*(e.tint??0)],((a*this.cols+s)*t+n)*4))}let c=new d(this.data,this.cols*t,this.rows,ee,E);c.minFilter=c.magFilter=p,c.needsUpdate=!0,this.uniforms={uLampTex:{value:c},uLampRect:{value:new me(e.length?i:0,e.length?o:0,r,t)},uLampColor:{value:new v(0,0,0)}}}setColor(e){this.uniforms.uLampColor.value.copy(e),this.switch(e.r>0)}switch(e){if(e!==this.on){this.on=e;for(let t of this.patched)t.defines.GW_LAMPS=+!!e,t.needsUpdate=!0}}withOther(e){this.switch(!this.on),e(),this.switch(!this.on)}at(e){let t=this.uniforms.uLampRect.value,n=Math.floor((e.x-t.x)/t.z),r=Math.floor((e.z-t.y)/t.z);if(n<0||r<0||n>=this.cols||r>=this.rows||e.y<W.underground[0])return 0;let i=0;for(let t=0;t<this.perCell;t++){let a=((r*this.cols+n)*this.perCell+t)*4;if(this.data[a+3]<=0)break;let o=this.data[a]-e.x,s=this.data[a+1]-e.y,c=this.data[a+2]-e.z,l=o*o+s*s+c*c,u=Math.max(0,1-l/W.range**2);s>0&&(i+=this.data[a+3]%10*u*u/(l+W.soft))}return i}patch(e){if(this.patched.has(e))return;let t=e;if(!t.isMeshStandardMaterial&&!t.isMeshLambertMaterial&&!t.isMeshPhongMaterial)return;this.patched.add(e),e.addEventListener(`dispose`,()=>this.patched.delete(e)),Ce(e);let n=e.onBeforeCompile,r=n!==Object.getPrototypeOf(e).onBeforeCompile;e.onBeforeCompile=(t,i)=>{r&&n.call(e,t,i),Object.assign(t.uniforms,this.uniforms),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#if GW_LAMPS\n${Lt}#endif`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${Rt}`)},e.defines={...e.defines,GW_LAMPS:+!!this.on},e.needsUpdate=!0}patchAll(e){e.traverseVisible(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.patch(e)})}},Bt=[{cell:`plain`,rough:.85,metal:0,glow:0,drop:0},{cell:`metal`,rough:.45,metal:.5,glow:0,drop:0},{cell:`ac`,rough:.6,metal:0,glow:0,drop:0},{cell:`tin`,rough:.5,metal:.4,glow:0,drop:.28},{cell:`cloth`,rough:.95,metal:0,glow:0,drop:0},...Array.from({length:8},(e,t)=>({cell:`sign${t}`,rough:.5,metal:0,glow:1,drop:0})),{cell:`louvre`,rough:.6,metal:0,glow:0,drop:0},{cell:`meter`,rough:.5,metal:0,glow:0,drop:0},...Array.from({length:4},(e,t)=>({cell:`poster${t}`,rough:.95,metal:0,glow:0,drop:0})),{cell:`plain`,rough:.4,metal:0,glow:1.6,drop:0}],q=0,J=1,Vt=2,Ht=3,Ut=4,Wt=5,Gt=13,Kt=14,qt=15,Jt=19,Yt=0,Xt=1,Zt=2,Qt=3;function $t(){let e=(e,t)=>new ue(e.map(([e,t])=>new M(e/2,t)),t).rotateY(Math.PI/t).translate(0,0,.5),t=[],n=[],r=[],i=(e,i,a,o)=>{let s=t.length/3;for(let r of[e,i,a,o])t.push(...r),n.push(r[0]+.5,r[1]);r.push(s,s+1,s+2,s,s+2,s+3)};for(let e=0;e<7;e++){let t=(e,t,n)=>[Math.cos(e*Math.PI/7)*t,Math.sin(e*Math.PI/7)*t*2,n],n=.5,r=.41;i(t(e,r,1),t(e,n,1),t(e+1,n,1),t(e+1,r,1)),i(t(e,n,1),t(e,n,0),t(e+1,n,0),t(e+1,n,1)),i(t(e,r,0),t(e,r,1),t(e+1,r,1),t(e+1,r,0))}let a=new N;return a.setAttribute(`position`,new S(t,3)),a.setAttribute(`uv`,new S(n,2)),a.setIndex(r),a.computeVertexNormals(),[{geometry:new de(1,1,1).translate(0,.5,.5),shadow:!0},{geometry:e([[1,0],[1,.03],[.8,.05],[.7,.92],[1,.96],[1,1]],9),shadow:!0},{geometry:a,shadow:!1},{geometry:e([[1,0],[.55,.14],[.95,.4],[.42,.8],[1,1]],5),shadow:!1}]}var Y=0,X=1,en=9,tn=class{data=[];color=[];get count(){return this.color.length/4}};function nn(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var rn=[[.84,.83,.8],[.62,.6,.57],[.5,.3,.24],[.8,.74,.62]],an=[[.16,.17,.18],[.5,.5,.5],[.3,.18,.13],[.2,.32,.36]],on=[[.75,.2,.2],[.9,.85,.75],[.2,.35,.6],[.85,.65,.2],[.35,.55,.4],[.6,.35,.6]],sn=[[.75,.76,.78],[.45,.6,.72],[.72,.42,.3],[.5,.62,.5]],cn=[[.14,.34,.25],[.18,.38,.3],[.11,.27,.22],[.3,.2,.13]],ln=[[.2,.36,.14],[.28,.42,.16],[.14,.3,.16]],un=[.1,.12,.12],dn=[.62,.62,.6],fn=[.6,.62,.63];function pn(e,t,n,r){let[i,a,o,s,c,,l,u,d,f,p]=e;if(!p)return;let m=Math.hypot(s-a,c-o),h=l*u+1,g=nn(t),_=e=>e[Math.floor(g()*e.length)],v=n.spec,y=n.walls[i],b=rn[(i.length+Math.round(h))%rn.length],x=d?m/d:m,S=x/v.bay,C=l/v.floor,w=i.startsWith(`facade_office`),T=i===`facade_shop_low`||i===`facade_arcade`;if(r(Y,m/2,h-.06,m+.24,.12,-.3,.42,q,b),!d)return;if(i===`facade_office_band`){for(let e=0;e<u;e++){let t=(e?v.ribbon[1]:2.6)*C,n=(e?v.ribbon[0]:.4)*C;r(Y,m/2,e*l+t,m+.3,.14,0,e?.4:.9,q,b),r(Y,m/2,e*l+n-.1,m+.12,.1,0,.12,q,b);for(let i=0;i<=d*3;i++)r(X,i*m/(d*3),e*l+n,.06,t-n,0,.07,J,fn)}if(p===2)for(let e=1;e<u;e++)for(let t=0;t<d;t++)g()>.3||r(Y,(t+.3+g()*.4)*x,e*l+.02,.82,.56,.06,.3,Vt,[1,1,1]);for(let e=0;e<=d;e+=3)r(Y,Math.min(Math.max(e*x,.2),m-.2),0,.4,h,0,.14,q,y);return}if(w){for(let e=0;e<=d*2;e++)r(Y,e*m/(d*2),0,.07,l*u,0,e%2?.07:.16,J,fn);for(let e=1;e<=u;e++)r(Y,m/2,e*l-.04,m,.07,0,.1,J,fn),r(X,m/2,(e-1)*l+(v.floor-v.spandrel)*C-.035,m,.07,0,.08,J,fn);p===2&&r(Y,(Math.floor(d/2)+.5)*x,l-.35,Math.min(6.4,m),.18,0,1.6,J,[.8,.8,.8]);return}let E=i.startsWith(`facade_colonial`)||i===`facade_arcade`,D=[Math.min(y[0]*1.12+.07,.96),Math.min(y[1]*1.12+.07,.95),Math.min(y[2]*1.12+.07,.92)],ee=E||g()<.45,O=E?un:_(an),k=p===2,te=(e,t,n,i,a,o)=>{r(Y,e,t+i-.05,n,.06,a,.06,J,O),r(Y,e,t,n,.04,a+.01,.04,J,O);let s=Math.round(n/o);for(let o=1;o<s;o++)r(X,e-n/2+o*n/s,t,.022,i-.02,a+.02,.022,J,O);E&&r(X,e,t+i*.62,n,.03,a+.015,.03,J,O)};if(E){let e=u*l;for(let t=0;t<=d;t+=1){let n=Math.min(Math.max(t*x,.17),m-.17);if((t%2==0||t===d)&&(r(Y,n,l,.34,e-l,0,.12,q,D),r(Y,n,h-.02,.46,.72,-.28,.46,q,D),r(Y,n,h+.7,.56,.1,-.33,.56,q,D),r(X,n,e-.62,.46,.16,0,.18,q,D)),t<d){r(Y,(t+.5)*x,h+.48,x,.12,-.2,.3,q,D);let e=Math.max(3,Math.round(x/.36));for(let n=0;n<e;n++)r(X,t*x+(n+.5)*x/e,h-.02,.17,.5,-.14,.17,q,D,Qt)}}r(Y,m/2,e-.1,m+.5,.16,0,.42,q,D),r(Y,m/2,e-.26,m+.3,.16,0,.26,q,D);for(let t=0,n=Math.round(m/.42);t<n;t++)r(X,(t+.5)*m/n,e-.4,.15,.14,0,.22,q,D);r(Y,m/2,l-.16,m+.24,.18,0,.22,q,D)}let ne=E&&k&&u>2&&d>=3&&g()<.5;if(ne){r(Y,m/2,l-.06,m-.3,.14,0,1.15,q,D),te(m/2,l+.1,m-.3,.95,1.06,.14);for(let e=0;e<=d;e++){let t=Math.min(Math.max(e*x,.3),m-.3);r(Y,t,l+.06,.2,l-.5,.92,.2,J,un,Xt),r(X,t,l-.42,.07,.36,.02,.85,J,un)}r(Y,m/2,l*2-.42,m-.2,.06,.02,1.3,Ht,_(sn))}for(let e=0;e<u;e++){let t=e*l;i===`facade_res_white`&&r(Y,m/2,t+l-.22*C,m+.08,.22*C,0,.07,q,[.52,.5,.48]);for(let n=0;n<d;n++){let i=(f+n)%4,a=(n+.5)*x;if(T&&e===0){r(Y,a-x/2+.1,0,.2,2.5*C,0,.09,q,E?D:y),n===d-1&&r(Y,m-.1,0,.2,2.5*C,0,.09,q,E?D:y);let e=g()<.75;if(r(Y,a,2.53*C,x-.14,.62*C,0,.16,e?Wt+Math.floor(g()*8):q,e?[1,1,1]:[.35,.36,.38]),k&&g()<.6?r(Y,a,2.5*C,x-.1,.05,.02,1.05,g()<.4?Ut:Ht,_(sn)):k&&g()<.5&&(r(X,a,3.2*C,1.3,.05,.3,.05,Jt,[.95,.97,1]),r(X,a,3.2*C,.04,.04,0,.32,J,fn)),k&&g()<.35)for(let e=0;e<5;e++)r(X,a-1.1+e*.22,1.62+g()*.2,.13,.3+g()*.15,.04,.05,q,_(on));r(X,a,0,x-.5,.12,0,.3,q,b);continue}if(i===v.balconyColumn&&!T){if(e===0){if(r(Y,a,2.5*C,2*S,.12,0,k?.8:.15,q,b),k)for(let e of[-1,1])r(Y,a+e*.86*S,E?0:2.1*C,E?.26:.1,E?2.5*C:.4*C,.02,E?.26:.6,q,E?D:b,E?Xt:Yt);if(r(X,a,0,1.9*S,.14,0,.36,q,b),g()<.8)for(let e=0,t=2+Math.floor(g()*3);e<t;e++)r(X,a+1.05*S+e%2*.3,1.25+Math.floor(e/2)*.4,.26,.36,0,.12,Kt,[1,1,1]);continue}if(ne&&e===1)continue;let n=[v.balcony[0]*S,v.balcony[1]*S],i=n[1]-n[0],o=v.balcony[2],s=k?1.15:.12;if(r(Y,a,t-.12,i,.14,0,s,q,b),!k)continue;for(let e of[-1,1])r(X,a+e*(i/2-.25),t-.4,.12,.28,0,.6,q,b);if(ee){te(a,t+.06,i,o-.06,s-.07,.15);for(let e of[-1,1]){r(Y,a+e*(i/2-.03),t,.06,o,s-.07,.06,J,O),r(Y,a+e*(i/2-.02),t+o-.05,.04,.05,0,s,J,O);for(let n=1;n<7;n++)r(X,a+e*(i/2-.02),t,.02,o,n*s/7,.02,J,O)}}else{r(Y,a,t,i,o-.06,s-.1,.1,q,y);for(let e of[-1,1])r(Y,a+e*(i/2-.05),t,.1,o-.06,0,s-.1,q,y);r(Y,a,t+o-.06,i+.06,.06,s-.14,.18,q,b)}if(g()<.35){let e=2+Math.floor(g()*4);for(let n=0;n<e;n++){let e=.4+g()*.5;r(Y,a-i/2+.45+n*.5,t+1.95-e,.36+g()*.1,e,s-.25,.02,g()<.2?Ut:q,_(on))}r(X,a,t+1.95,i,.015,s-.25,.015,J,O)}else if(g()<.4)for(let e=0,n=2+Math.floor(g()*3);e<n;e++)A(a-i/2+.4+e*.45,t+.02,s-.45);continue}if(E){let[n,i,o,s]=[v.windowArch[0]*S,v.windowArch[1]*S,v.windowArch[2]*C,v.windowArch[3]*C],c=a-x/2+(n+i)/2,l=(i-n)/2,u=s-(v.windowArch[1]-v.windowArch[0])/2*C;r(Y,c,t+u,i-n+.3,s-u+.14,0,.13,q,D,Zt),r(X,c,t+s-.04,.2,.34,0,.2,q,D),r(Y,c,t+o-.13,i-n+.36,.1,0,.2,q,D);let d=_(cn);for(let e of[-1,1])r(Y,c+e*(l+.25*S),t+o,.38*S,u-o,.02,.06,Gt,d),r(X,c+e*(l-.08),t+o-.3,.1,.18,0,.16,q,D);e>0&&k&&!(ne&&e===1)&&te(c,t+o,i-n+.1,.5,.14,.13),e>0&&k&&g()<.1&&re(c,t+o-.75);continue}let[o,s,c,l]=[v.window[0]*S,v.window[1]*S,v.window[2]*C,v.window[3]*C],u=a-x/2+(o+s)/2;r(Y,u,t+l+.08,s-o+.42,.09,0,k?.48:.15,q,b),r(Y,u,t+c-.13,s-o+.2,.07,0,.12,q,b);for(let e of[-1,1])r(X,u+e*((s-o)/2+.03),t+c,.06,l-c,0,.05,q,b);r(X,u,t+l,s-o+.12,.06,0,.05,q,b);let p=g();if(k&&p<.2){let e=s-o+.1,n=l-c,i=.42;for(let i of[0,.5,1])r(i===.5?X:Y,u,t+c+i*(n-.03),e,.03,.39999999999999997,.03,J,O);for(let a of[0,1])for(let o of[-1,1])r(X,u+e/2*o,t+c+a*(n-.03),.03,.03,0,i,J,O);for(let i=0,a=Math.round(e/.16);i<=a;i++)r(X,u-e/2+i*e/a,t+c,.016,n,.40499999999999997,.016,J,O);r(X,u,t+c-.02,e,.02,0,i,J,O);for(let n=0,r=Math.floor(g()*4);n<r;n++)A(u-e/2+.25+n*.4,t+c,.12)}else e>0&&k&&p<.42&&re(u+(g()<.5?-.35:.35),t+.14)}}for(let e=1+Math.floor(g()*2);e<d;e+=3+Math.floor(g()*2)){r(Y,e*x,.1,.1,h-.6,.02,.1,q,dn);for(let t=1;t<=u;t++)r(X,e*x,t*l-.5,.16,.06,0,.14,J,[.4,.4,.4]);r(X,e*x+.09,2.2,.05,1.4+g()*(h-5),.02,.05,q,[.5,.5,.5])}if(k){for(let e=0,t=E?1:3;e<t;e++){let t=l-.3-e*.07-g()*.05;for(let n=0;n<d;n++)for(let i=0;i<4;i++)r(X,(n+(i+.5)/4)*x,t-[.01,.05,.05,.01][i]*(1+e),x/4+.01,.018,.04+e*.02,.018,q,[.05,.05,.05])}if(!T&&!E){for(let e=0;e<d;e++)if(!((f+e)%4===v.balconyColumn||g()>.4))for(let t=0,n=1+Math.floor(g()*3);t<n;t++)r(X,(e+.25+t*.24)*x,.18+g()*.12,.7,.5,0,.012,qt+Math.floor(g()*4),[1,1,1])}if(T||E&&g()<.5)for(let e=1;e<d;e+=2+Math.floor(g()*3)){let t=1.5+g()*1.1,n=_(on);r(Y,e*x,l+.2,.12,t,.25,.8,Jt,[n[0]*.8,n[1]*.8,n[2]*.8]);for(let n of[.15,.85])r(X,e*x,l+.2+t*n,.04,.04,0,.26,J,fn)}}function A(e,t,n){r(X,e,t,.2,.2,n,.2,q,[.6,.28,.17],Xt);let i=.28+g()*.25;for(let[a,o,s]of[[-.06,.02,1],[.07,.05,.8],[0,-.04,1.25]])r(X,e+a,t+.17,.11,i*s,n+.05+o,.1,q,_(ln),Qt)}function re(e,t){r(Y,e,t,.82,.56,.08,.3,Vt,[1,1,1]),r(X,e,t-.05,.7,.04,0,.4,J,[.4,.4,.4]),r(X,e+.46,t-.94,.035,1.2,0,.035,q,[.85,.85,.82])}}var mn=`
attribute vec4 aAnchor;
attribute vec4 aSize;
attribute float aFinish;
attribute vec4 aTint;
uniform vec3 uEye;
uniform vec2 uRange;
`,hn=`
  float reach = mix(uRange.x, uRange.y, aTint.a);
  float flat_ = 1.0 - smoothstep(0.75, 1.0, distance(uEye, aAnchor.xyz) / reach);
  float cy = cos(aAnchor.w), sy = sin(aAnchor.w);
  mat3 wallFrame = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y - (position.z * FINISH[int(aFinish)].w), (aSize.w + position.z * aSize.z) * max(flat_, 0.08));
  transformed = aAnchor.xyz + wallFrame * transformed;
`,gn=class{max;mesh;data;color;attrs;n=0;casters=0;constructor(e,t,n,r,i,o){this.max=o,this.data=Float32Array.from(e.data),this.color=Uint8Array.from(e.color);let s=new le;s.setIndex(t.index);for(let e of[`position`,`normal`,`uv`])s.setAttribute(e,t.getAttribute(e));let c=(e,t,n,r=!1)=>{let i=new pe(t,n,r);return i.setUsage(L),s.setAttribute(e,i),[i,n]};this.attrs=[c(`aAnchor`,new Float32Array(o*4),4),c(`aSize`,new Float32Array(o*4),4),c(`aFinish`,new Float32Array(o),1),c(`aTint`,new Uint8Array(o*4),4,!0)],s.instanceCount=0,this.mesh=new a(s,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=i,this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=r;let l=0;this.mesh.onBeforeShadow=()=>{l=s.instanceCount,s.instanceCount=this.casters},this.mesh.onAfterShadow=()=>{s.instanceCount=l}}begin(){this.n=0}copy([e,t]){let n=Math.min(t,this.max-this.n),[r,i,a,o]=this.attrs.map(([e])=>e.array),s=this.data;for(let t=0;t<n;t++,this.n++){let n=(e+t)*en,c=this.n*4,l=(e+t)*4;for(let e=0;e<4;e++)r[c+e]=s[n+e],i[c+e]=s[n+4+e],o[c+e]=this.color[l+e];a[this.n]=s[n+8]}}endCasters(){this.casters=this.n}end(){for(let[e,t]of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0;this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0}},_n=class e{mesh=new O;material;walls=[];shapes;eye={value:new k};range={value:[H.far,H.near]};last=new k(1/0,0,0);lastFacing=new k;static async load(t,n){let[i,a]=await Promise.all([F.json(De(`facades.json`)),F.texture(`map/textures/facade_kit_basecolor.jpg`)]);a.flipY=!1,a.colorSpace=T;let o=new r({name:`facade_kit`,map:a,emissive:0xffffff,emissiveIntensity:0});return new e(i.walls,t,o,n)}constructor(e,t,n,r){this.range.value=[r.far,r.near],this.material=n;let i=$t(),a=i.map(()=>new tn);e.forEach((e,n)=>{let[,r,o,s,c,l,u,d]=e,f=Math.hypot(s-r,c-o),p=(s-r)/f,m=(c-o)/f,h=Math.atan2(m,p),g=i.map(()=>[new tn,new tn]);pn(e,n+1,t,(e,t,n,i,a,s,c,u,d,f=Yt)=>{let _=g[f][e];_.data.push(r+p*t,l+n,-(o+m*t),h,i,a,c,s,u),_.color.push(d[0]*255,d[1]*255,d[2]*255,e*255)});let _=g.map((e,t)=>{let[n,r]=e.map(e=>{let n=a[t].count;for(let n of e.data)a[t].data.push(n);for(let n of e.color)a[t].color.push(n);return[n,e.count]});return{far:n,near:r}}),v=u*d+1;this.walls.push({x:(r+s)/2,y:l+v/2,z:-(o+c)/2,half:f/2,height:v,nx:m,nz:p,parts:_})});let o=Bt.map(e=>t.rects[e.cell]),s=e=>e.toFixed(5),c=`const vec4 CELL[${o.length}] = vec4[](${o.map(e=>`vec4(${e.map(s).join(`,`)})`).join(`,`)});
      const vec4 FINISH[${Bt.length}] = vec4[](${Bt.map(e=>`vec4(${s(e.rough)},${s(e.metal)},${s(e.glow)},${s(e.drop)})`).join(`,`)});\n`,l=e=>Object.assign(e.uniforms,{uEye:this.eye,uRange:this.range});n.onBeforeCompile=e=>{l(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${mn}${c}varying vec4 vPart;\nvarying vec3 vFinish;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          vec4 cell = normal.z > 0.5 ? CELL[int(aFinish)] : CELL[0];
          vMapUv = mix(cell.xy, cell.zw, clamp(vec2(uv.x, 1.0 - uv.y), 0.0, 1.0));
          vFinish = FINISH[int(aFinish)].xyz * vec3(1.0, 1.0, aFinish > 18.5 ? 1.0 : step(0.5, normal.z));
          // undersides and the back corner by the wall get less sky
          vPart = vec4(pow(aTint.rgb, vec3(2.2)), normal.y < -0.5 ? 0.6 : 0.8 + 0.2 * position.z);`).replace(`#include <beginnormal_vertex>`,`${hn}\nvec3 objectNormal = wallFrame * normalize(normal / max(aSize.xyz, 1e-3));`).replace(`#include <begin_vertex>`,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vPart;
varying vec3 vFinish;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vPart.rgb * vPart.a * 1.12;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb * vFinish.z;`)},n.customProgramCacheKey=()=>`facade_kit`;let u=new x;u.onBeforeCompile=e=>{l(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${mn}${c}`).replace(`#include <begin_vertex>`,hn)},u.customProgramCacheKey=()=>`facade_kit_depth`;let d=this.capacity(i.length);this.shapes=i.map((e,t)=>new gn(a[t],e.geometry,n,u,e.shadow,d[t])),this.mesh.name=`facade_parts`,this.shapes.forEach((e,t)=>{e.mesh.name=`facade_parts_${[`box`,`column`,`arch`,`baluster`][t]}`,this.mesh.add(e.mesh)})}get total(){return this.shapes.reduce((e,t)=>e+t.color.length/4,0)}distance(e,t,n,r){let i=t-e.x,a=r-e.z,o=i*e.nx+a*e.nz;if(o<-1.5)return 1/0;let s=Math.max(0,Math.abs(i*e.nz-a*e.nx)-e.half),c=Math.max(0,Math.abs(n-e.y)-e.height/2);return Math.hypot(o,s,c)}capacity(e){let[t,n]=this.range.value,r=Array(e).fill(0),i=Array(e);for(let a of this.walls)for(let o of[2,20]){i.fill(0);for(let r of this.walls){let s=this.distance(r,a.x+a.nx*8,o,a.z+a.nz*8);if(!(s>=t))for(let t=0;t<e;t++)i[t]+=r.parts[t].far[1]+(s<n?r.parts[t].near[1]:0)}for(let t=0;t<e;t++)r[t]=Math.max(r[t],i[t])}return r.map(e=>Math.ceil(e*1.25)+(e?1e3:1))}behind(e,t,n){return(e.x-t.x)*n.x+(e.z-t.z)*n.z+Math.abs(e.nz*n.x-e.nx*n.z)*e.half<-3}update(e,t=null){if(this.eye.value.copy(e),!(t?this.lastFacing.dot(t)<H.turnRefresh:this.lastFacing.lengthSq()>0)&&e.distanceToSquared(this.last)<H.refreshDistance**2)return!1;this.last.copy(e),t?this.lastFacing.copy(t):this.lastFacing.set(0,0,0);let n=H.refreshDistance,[r,i]=this.range.value,a=this.walls.map(t=>this.distance(t,e.x,e.y,e.z)),o=this.walls.map(n=>!t||!this.behind(n,e,t));return this.shapes.forEach((e,t)=>{e.begin(),this.walls.forEach((i,o)=>a[o]<H.shadowDistance&&a[o]<r+n&&e.copy(i.parts[t].far)),e.endCasters(),this.walls.forEach((i,s)=>o[s]&&a[s]>=H.shadowDistance&&a[s]<r+n&&e.copy(i.parts[t].far)),this.walls.forEach((r,s)=>o[s]&&a[s]<i+n&&e.copy(r.parts[t].near)),e.end()}),!0}},vn=class{movers=[];loops;time=0;constructor(e,t){this.loops=(e.traffic??[]).map(([e,t])=>{let n=Math.max(1.6,e/4),r=e=>e.map(([t,r],i)=>{let a=e[Math.max(i-1,0)],o=e[Math.min(i+1,e.length-1)],s=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return new k(t-(o[1]-a[1])/s*n,.02,-(r+(o[0]-a[0])/s*n))}),i=[...r(t),...r([...t].reverse())];i.push(i[0]);let a=[0];for(let e=1;e<i.length;e++)a.push(a[e-1]+i[e].distanceTo(i[e-1]));return{pts:i,len:a,total:a[a.length-1]}});let n=this.loops.reduce((e,t)=>e+t.total,0);this.loops.forEach((e,r)=>{let i=Math.min(Math.round(t*e.total/n),Math.floor(e.total/16));for(let e=0;e<i;e++){let t=Ge.traffic.kinds;this.movers.push({name:t[(r*5+e*3)%t.length],loop:r,at:(e+.25*(e*7%3))/i})}})}update(e,t){this.time+=e,this.movers.forEach((e,n)=>{let r=this.loops[e.loop],i=Ge.traffic.speed[0]+e.loop*37%10*.1*(Ge.traffic.speed[1]-Ge.traffic.speed[0]),a=(e.at*r.total+this.time*i)%r.total,[o,s]=[this.along(r,a-1.6),this.along(r,(a+1.6)%r.total)];t(n,(o.x+s.x)/2,o.y,(o.z+s.z)/2,Math.atan2(-(s.z-o.z),s.x-o.x))})}along(e,t){t<0&&(t+=e.total);let n=1;for(;n<e.len.length-1&&e.len[n]<t;)n++;return new k().lerpVectors(e.pts[n-1],e.pts[n],(t-e.len[n-1])/Math.max(e.len[n]-e.len[n-1],.001))}};function yn(){let e=[],t=[],n=[],r=(n,r,i,a=0)=>(e.push(n,r,i),t.push(a),e.length/3-1),i=r(.5,.02,0),a=[r(-.5,.02,-.1),r(-.5,.02,.1)],o=[r(.12,.13,0),r(.12,0,.11),r(.12,-.11,0),r(.12,0,-.11)],s=r(-.25,.04,0);for(let e=0;e<4;e++)n.push(i,o[(e+1)%4],o[e],s,o[e],o[(e+1)%4]);n.push(s,a[0],a[1]);for(let e of[1,-1]){let t=r(.2,.06,e*.06),i=r(-.14,.06,e*.06),a=r(.24,.06,e*.42,e*.36),o=r(-.12,.06,e*.42,e*.36),s=r(.02,.06,e*.85,e*.79);n.push(t,i,a,i,o,a,a,o,s)}let c=new N;return c.setAttribute(`position`,new P(new Float32Array(e),3)),c.setAttribute(`aWing`,new P(new Float32Array(t),1)),c.setIndex(n),c.computeVertexNormals(),c}var Z=(e,t)=>e+Math.random()*(t-e),bn=class{mesh;birds=[];flocks=[];fly;time={value:0};day=!0;scares=[];constructor(e){let t=Ge.birds,n=e.playArea;for(let e=0;e<t.crows;e++){let t=Math.floor(e/4),r=new k(n.minE+(t*.618+.2)%1*(n.maxE-n.minE),0,-(n.minN+(t*.381+.35)%1*(n.maxN-n.minN)));this.birds.push({flock:-1,home:r,radius:Z(14,38),height:Z(19,36),speed:Z(6,9)*(Math.random()<.2?-1:1),phase:Z(0,60),size:Z(.42,.5),pos:new k,yaw:0})}let r=(e.props?.manhole??[]).filter(([e,t])=>e>n.minE+15&&e<n.maxE-15&&t>n.minN+15&&t<n.maxN-15);for(let e=0;e<Math.min(t.flocks,r.length);e++){let[n,i]=r[Math.floor((e+.5)/t.flocks*r.length)],a=new k(n,.06,-i);this.flocks.push({centre:a,air:0});for(let r=0;r<t.perFlock;r++){let t=r*2.4,a=.45*Math.sqrt(r+.6),o=new k(n+Math.cos(t)*a,.06,-i+Math.sin(t)*a);this.birds.push({flock:e,home:o.clone(),radius:Z(5,10),height:Z(8,13),speed:Z(8,11),phase:Z(0,60),size:Z(.3,.35),pos:o,yaw:Z(0,6.28)})}}let i=new s({name:`birds`,side:2});i.onBeforeCompile=e=>{e.uniforms.uBirdTime=this.time,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aWing;
attribute vec2 aFly;
uniform float uBirdTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          // wings beat and glide in turns; on the ground they are folded
          float beat = sin(uBirdTime * 17.0 + aFly.y * 9.0) * smoothstep(-0.2, 0.5, sin(uBirdTime * 0.9 + aFly.y));
          float reach = abs(aWing);
          transformed.y += reach * (0.12 + 0.75 * beat) * aFly.x;
          transformed.z -= aWing * (1.0 - aFly.x) * 0.9;
          transformed.x -= reach * (1.0 - aFly.x) * 0.35;`)};let a=yn();this.fly=new pe(new Float32Array(this.birds.length*2),2),this.fly.setUsage(L),a.setAttribute(`aFly`,this.fly),this.mesh=new fe(a,i,this.birds.length),this.mesh.name=`birds`,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(L);let o=new v;this.birds.forEach((e,t)=>{let n=Z(.8,1.25);this.mesh.setColorAt(t,e.flock<0?o.setRGB(.018*n,.018*n,.021*n):o.setRGB(.17*n,.18*n,.21*n)),this.fly.setY(t,e.phase)})}setDay(e){this.day=e}scare(e,t){this.scares.push({at:e.clone(),r:t})}update(e,t){this.time.value+=e;let n=this.time.value;for(let n of this.flocks)n.air>0&&(n.air=Math.max(0,n.air-e)),(n.centre.distanceToSquared(t)<Ge.birds.shy**2||this.scares.some(e=>e.at.distanceToSquared(n.centre)<e.r*e.r))&&n.air<4&&(n.air=Z(11,18));this.scares.length=0,this.birds.forEach((t,r)=>{let i=t.flock<0,a=1,o=t.size;if(i){let i=n*t.speed/t.radius+t.phase,a=t.radius*(1+.25*Math.sin(i*.37+t.phase));this.steer(t,Cn.set(t.home.x+Math.cos(i)*a,t.height+2.5*Math.sin(i*.53),t.home.z-Math.sin(i)*a),e,12),!this.day&&r%5&&(o=0)}else{let r=this.flocks[t.flock];if(this.day||(o=0),r.air>2.2){let i=n*t.speed/t.radius+t.phase*.08;this.steer(t,Cn.set(r.centre.x+Math.cos(i)*t.radius,t.height,r.centre.z-Math.sin(i)*t.radius),e,t.speed)}else t.pos.distanceToSquared(t.home)>.02?this.steer(t,t.home,e,9):(a=0,t.pos.y=t.home.y,Math.random()<e*.5&&(t.yaw+=Z(-1.4,1.4)))}this.fly.setX(r,a);let s=a?0:Math.max(0,Math.sin(n*2.1+t.phase))**6*.6;En.compose(t.pos,Dn.setFromAxisAngle(xn,t.yaw).multiply(On.setFromAxisAngle(Sn,-s)),Tn.setScalar(o)),this.mesh.setMatrixAt(r,En)}),this.mesh.instanceMatrix.needsUpdate=!0,this.fly.needsUpdate=!0}steer(e,t,n,r){let i=wn.subVectors(t,e.pos),a=i.length();if(e.pos.lengthSq()===0||a>120){e.pos.copy(t);return}let o=Math.min(a,r*n*Math.min(1.6,.5+a));if(a>1e-4&&e.pos.addScaledVector(i,o/a),Math.hypot(i.x,i.z)>.01){let t=Math.atan2(-i.z,i.x);e.yaw+=Math.atan2(Math.sin(t-e.yaw),Math.cos(t-e.yaw))*Math.min(1,n*6)}}},xn=new k(0,1,0),Sn=new k(0,0,1),Cn=new k,wn=new k,Tn=new k,En=new b,Dn=new w,On=new w;function kn(e){let t=e.props?.power_pole??[],n=[],r=Ge.wires;for(let e=0;e+1<t.length;e++){let[i,a]=[t[e],t[e+1]],o=Math.hypot(i[0]-a[0],i[1]-a[1]);if(o>r.maxSpan||o<8)continue;let s=-(a[1]-i[1])/o,c=(a[0]-i[0])/o;for(let[e,t,l]of r.lines){let r=n=>[i[0]+(a[0]-i[0])*n+s*e,i[2]+(a[2]-i[2])*n+t-4*l*n*(1-n)*(o/30),-(i[1]+(a[1]-i[1])*n+c*e)];for(let e=0;e<8;e++)n.push(...r(e/8),...r((e+1)/8))}}if(!n.length)return null;let i=new N;i.setAttribute(`position`,new P(new Float32Array(n),3));let a=new I(i,new ce({name:`wires`,color:789518,transparent:!0,opacity:.8}));return a.name=`wires`,a.matrixAutoUpdate=!1,a}function An(...e){let t=new O;t.name=`ambient`;for(let n of e)n&&t.add(`isObject3D`in n?n:n.mesh);return t}R.fog_pars_vertex=R.fog_pars_vertex.replace(`varying float vFogDepth;`,`varying float vFogDepth;
  varying vec3 vFogView;`),R.fog_vertex=R.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = - mvPosition.z;
  vFogView = mvPosition.xyz;`),R.fog_pars_fragment=R.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying float vFogDepth;
  varying vec3 vFogView;`),R.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  #else
    float hazeAmount = ${Xe.amount.toFixed(3)} * (1.0 - exp(-max(vFogDepth - ${Xe.start.toFixed(1)}, 0.0) / ${Xe.reach.toFixed(1)}));
    float fogFactor = max(smoothstep(fogNear, fogFar, vFogDepth), hazeAmount);
    #if defined( RE_Direct ) && ( NUM_DIR_LIGHTS > 0 )
      float towardsSun = max(dot(normalize(vFogView), directionalLights[0].direction), 0.0);
      gl_FragColor.rgb += directionalLights[0].color * (hazeAmount * ${Xe.sun.toFixed(3)} * towardsSun * towardsSun * towardsSun * towardsSun);
    #endif
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif
`;var jn=`
uniform samplerCube uProbe;
uniform vec4 uProbeAt;
vec3 probeLook(vec3 dir, float rough) {
  // the point of the sphere around the probe that this ray reaches
  vec3 from = vSurf - uProbeAt.xyz;
  float b = dot(from, dir), c = dot(from, from) - PROBE_RADIUS * PROBE_RADIUS;
  vec3 at = from + dir * (-b + sqrt(max(b * b - min(c, 0.0), 0.0)));
  return textureLod(uProbe, at, rough * PROBE_LODS).rgb;
}
`,Mn=`
  #if defined( RE_IndirectSpecular ) && defined( USE_ENVMAP )
    if (uProbeAt.w > 0.0 && material.roughness < 0.75) {
      vec3 probeDir = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir, geometryNormal), viewMatrix);
      radiance = mix(probeLook(probeDir, material.roughness), radiance, smoothstep(0.5, 0.75, material.roughness));
    }
  #endif
`,Nn=`#define PROBE_RADIUS ${Ue.radius.toFixed(1)}\n#define PROBE_LODS ${(Math.log2(Ue.size)*.8).toFixed(2)}\n`,Pn=class{zones=new Map;targets=new Map;of(e){let t=e??``,n=this.zones.get(t);return n||this.zones.set(t,n={uProbe:{value:null},uProbeAt:{value:new me(0,0,0,0)}}),n}capture(e,t,n,r,i){let a=t.children.filter(e=>e.visible&&!r(e));a.forEach(e=>e.visible=!1);let o=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;for(let e of this.zones.values())e.uProbeAt.value.w=0,e.uProbe.value=null;for(let r of this.zones.keys()){let a=n.get(r);if(!a)continue;let o=this.targets.get(r);o||(o=new be(Ue.size,{type:g,generateMipmaps:!0,minFilter:oe,magFilter:j}),this.targets.set(r,o)),i(...a);let s=new c(.3,Ue.far,o);s.position.set(...a),s.updateMatrixWorld(!0),s.update(e,t)}for(let[e,t]of this.zones){let r=this.targets.get(e),i=n.get(e);r&&i&&(t.uProbe.value=r.texture,t.uProbeAt.value.set(...i,1))}e.shadowMap.autoUpdate=o,a.forEach(e=>e.visible=!0)}job=null;spare=null;get busy(){return!!this.job}refresh(e,t){if(this.job||!this.targets.has(e))return;this.spare??=new be(Ue.size,{type:g,generateMipmaps:!0,minFilter:oe,magFilter:j});let n=new c(.3,Ue.far,this.spare);n.coordinateSystem=y,n.updateCoordinateSystem(),n.position.set(...t),n.updateMatrixWorld(!0),this.job={zone:e,spot:t,cam:n,face:0}}step(e,t,n){let r=this.job,i=this.spare;if(!r||!i)return!1;let a=t.children.filter(e=>e.visible&&!n(e));a.forEach(e=>e.visible=!1);let o=e.shadowMap.autoUpdate,s=e.getRenderTarget();return e.shadowMap.autoUpdate=!1,i.texture.generateMipmaps=r.face===5,e.setRenderTarget(i,r.face),e.render(t,r.cam.children[r.face]),e.setRenderTarget(s),e.shadowMap.autoUpdate=o,a.forEach(e=>e.visible=!0),++r.face<6?!1:(this.spare=this.targets.get(r.zone),this.targets.set(r.zone,i),this.of(r.zone).uProbe.value=i.texture,this.job=null,!0)}dispose(){this.spare?.dispose(),this.targets.forEach(e=>e.dispose())}},Fn={uRoomDay:{value:new v(.1,.1,.1)},uRoomLamp:{value:0},uRoomLit:{value:0}};function In(e,t,n){Fn.uRoomDay.value.copy(e),Fn.uRoomLamp.value=t,Fn.uRoomLit.value=n}var Ln=e=>e===`curtain`||e===`ribbon`,Q=e=>e.toFixed(4);function Rn(e){let t=Ln(e);return`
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
`}function zn(e,t){let n=Ln(e),r=Ze,i=n?r.officeBays:1;return`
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
      vec3 id = vec3(floor(wallAt.x / ${Q(3.2*i)}), floor(foot / (3.2 * sv) + 0.5), floor(dot(vSurf, wallN) * 2.0 + 0.25) + 31.0 * floor(wallN.x * 3.0 + 0.5));
      vec3 p = vec3(mod(wallAt.x, ${Q(3.2*i)}), wallAt.y - storey * 3.2, 0.0);
      bool ground = wallAt.y < 3.2;
      float pixel = max(length(gu), length(gv));
      float sharp = 1.0 - smoothstep(0.12, 0.5, pixel);
      ${t?`// the side of the opening hides part of the pane when seen at an angle
      vec2 slide = clamp(d.xy / d.z, -3.0, 3.0) * ${Q(n?r.revealOffice:r.reveal)};
      float seen = smoothstep(0.62, 0.85, texture2D(metalnessMap, vMetalnessMapUv + vec2(slide.x / 12.8, -slide.y / 14.4)).b);
      float jamb = roomGlass * (1.0 - seen) * sharp;
      diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(map, vMapUv + vec2(slide.x / 12.8, -slide.y / 14.4)).rgb * 0.5, jamb);
      roomGlass *= 1.0 - jamb;`:``}
      vec3 look = roomLook(p, d, vec3(${Q(3.2*i)}, 3.05, ${n?Q(r.depthOffice):`${Q(r.depth)} + 1.6 * roomHash(id + 2.0)`}), id, ${e===`arcade`?`ground`:`false`}, sharp);
      ${n?`float pane = floor(wallAt.x / ${Q(e===`curtain`?1.6:12.8/12)});
      vec4 cover = roomCover(0.0, clamp((p.y - ${Q(e===`curtain`?0:.95)}) / ${Q(e===`curtain`?2.6:1.6)}, 0.0, 1.0), p.x, vec3(pane, id.yz));`:`vec4 cover = roomCover(clamp((mod(wallAt.x, 3.2) - 0.7) / 1.8, 0.0, 1.0), clamp((p.y - 0.9) / 1.45, 0.0, 1.0), p.x, id);
      ${e===`arcade`?`if (ground) cover.w = 0.0;`:``}`}
      look = mix(look, cover.rgb, cover.w${t?``:` * 0.8`});
      float glance = pow(1.0 - clamp(d.z, 0.0, 1.0), 4.0);
      roomGlow = look * roomGlass * (1.0 - 0.75 * glance) * ${Q(n?r.throughOffice:r.through)};
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${(n?r.tintOffice:r.tint).map(Q).join(`, `)}), roomGlass);
    }`}var Bn=[12.8,14.4],Vn={value:0},Hn={value:0},Un={value:0},Wn={value:-100};function Gn(){Un.value=performance.now()/1e3%3600}var Kn=`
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
uniform float uWetBase;
uniform float uRain;
uniform float uSurfTime;
vec2 surfRing = vec2(0.0);
float wear = 1.0;
// plain wet ground: darker and shinier
void dampAll(inout vec3 ground, inout float rough, float wet) {
  wet = max(wet, 0.0);
  ground *= 1.0 - 0.34 * wet;
  rough -= 0.38 * wet;
}
#ifdef SURF_RINGS
// rings where drops land: the slope of the water around them
vec2 ringLayer(vec2 at, float cell, float beat) {
  vec2 id = floor(at / cell), p = fract(at / cell) - 0.5;
  vec3 q = fract(vec3(id.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  float phase = uSurfTime * beat + fract((q.x + q.y) * q.z) * 7.0;
  float n = floor(phase), t = fract(phase);
  p -= (fract(vec2(q.x * 57.0 + n * 0.37, q.y * 91.0 + n * 0.71)) - 0.5) * 0.5;
  float d = length(p) + 1e-4;
  float w = (d - t * 0.42) * 26.0;
  return p / d * sin(w) * exp(-w * w * 0.18) * (1.0 - t) * smoothstep(0.5, 0.3, d);
}
vec2 ripples(vec2 at) {
  float far = length(vViewPosition);
  if (far > 22.0) return vec2(0.0);
  return (ringLayer(at, 0.31, 1.9) + ringLayer(at.yx + 13.7, 0.47, 1.5) + ringLayer(at + 5.1, 0.22, 2.3)) * 0.5 * (1.0 - smoothstep(12.0, 22.0, far));
}
#endif
`,qn=`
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
`,Jn=`
    #ifdef SURF_MASK
      if (vSurf.y < 1.0 && vSurf.y > -0.3) litter(diffuseColor.rgb, surfFlat, LITTER_AMOUNT);
    #endif`,Yn=`
    #ifdef SURF_MASK
      float wet = mix(uWetBase, uWet, openAbove);
      if (wet > 0.0 && vSurf.y < 1.0 && vSurf.y > -0.3) {
        float hollow = texture2D(uNoise, vSurf.xz / 19.0).r * 0.62 + n2.g * 0.3 + 0.04 * n.r + LOW;
        float level = mix(1.12, 0.6, wet);
        surfPuddle = smoothstep(level, level + 0.035, hollow);
        float damp = max(smoothstep(level - 0.34, level, hollow), wet * 0.55 + 0.4 * smoothstep(0.5, 1.0, wet));
        diffuseColor.rgb *= 1.0 - 0.42 * damp - 0.25 * surfPuddle;
        surfRough -= 0.42 * damp * (0.75 + 0.5 * n2.r);
        if (uRain * openAbove > 0.02) surfRing = ripples(vSurf.xz) * uRain * max(surfPuddle, 0.35 * damp);
      } else dampAll(diffuseColor.rgb, surfRough, (uWet - uWetBase) * openAbove);
    #else
      dampAll(diffuseColor.rgb, surfRough, uWet - uWetBase);
    #endif`,Xn={road:`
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
    ${Jn.replace(`LITTER_AMOUNT`,`(0.02 + 0.5 * mask.g * n2.r) * (0.45 + 0.4 * wear)`)}
    ${Yn.replace(`LOW`,`0.3 * mask.g + 0.07 * mask.r`)}`,pave:`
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
    ${Jn.replace(`LITTER_AMOUNT`,`(0.035 + 0.45 * mask.g * n2.r) * (0.45 + 0.4 * wear)`)}
    ${Yn.replace(`LOW`,`0.18 * mask.g`)}`,soil:`
    Lawn lawn = lawnAt(n, n2, mask.g);
    float blades = dot(diffuseColor.rgb, vec3(3.6)); // about 1 on average
    #ifdef SURF_LAWN
      // seen from afar a lawn has the colour of its blades, in clumps, with the wind running over it
      float eye = length(vViewPosition);
      vec3 n3 = texture2D(uNoise, vSurf.xz / 2.9).rgb;
      vec3 field = lawn.color * (0.62 + 0.42 * blades) * (0.8 + 0.4 * n3.g) * (1.0 + 0.3 * (gustAt(uNoise, vSurf.xz) - 0.4) * min(1.0, 2.0 * length(uWind)));
      diffuseColor.rgb = mix(diffuseColor.rgb, field, 0.8);
      // between the blades it is dark
      if (uLawnFar > 0.0) diffuseColor.rgb *= mix(0.5, 1.0, max(smoothstep(0.2 * uLawnFar, 0.9 * uLawnFar, eye), lawn.bare));
    #else
      diffuseColor.rgb = mix(diffuseColor.rgb, DRY * (0.6 + 2.5 * diffuseColor.g), 0.45 * lawn.dry);
    #endif
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.155, 0.115, 0.07) * (0.7 + 0.6 * n2.g) * (0.55 + 0.45 * blades), 0.8 * lawn.bare);
    dampAll(diffuseColor.rgb, surfRough, (uWet - uWetBase) * 0.75 * openAbove);`,wall:`
    float streak = texture2D(uNoise, vec2((vSurf.x + vSurf.z) * 0.31, vSurf.y * 0.018)).g;
    diffuseColor.rgb *= 1.03 - 0.2 * smoothstep(0.62, 0.98, streak);
    dampAll(diffuseColor.rgb, surfRough, (uWet - uWetBase) * 0.5 * (0.5 + 0.8 * streak));`,roof:`
    diffuseColor.rgb *= 1.0 - 0.14 * smoothstep(0.6, 0.85, n2.g);
    surfRough -= 0.15 * smoothstep(0.7, 0.9, n2.g);
    dampAll(diffuseColor.rgb, surfRough, uWet - uWetBase);`,facade:`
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
    ROOM_MAIN`},Zn=R.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`#ifdef SURF_WORN
    mapN = mix(mapN, texture2D(uWornNormal, vSurf.xz / WORN_TILE).xyz * 2.0 - 1.0, surfWorn);
  #endif
  mapN.xy = mapN.xy * normalScale * (1.0 - 0.97 * surfPuddle) * (1.0 - 0.8 * surfFlat) + surfBump + surfRing;`),Qn=`
  vec2 wp = vSurf.xz;
  vec3 w1 = texture2D(uRipple, wp / RIPPLE_A + uTime * vec2(0.021, 0.013)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(uRipple, wp.yx / RIPPLE_B - uTime * vec2(0.011, 0.017)).xyz * 2.0 - 1.0;
  vec2 slope = (w1.xy + w2.yx) * RIPPLE_STRENGTH;
  normal = normalize((viewMatrix * vec4(normalize(vec3(slope.x, 1.0, slope.y)), 0.0)).xyz);
`,$n=e=>`vec2(${e.map(e=>e.toFixed(4)).join(`, `)})`,er=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,tr=[`road`,`pave`,`facade`,`roof`];function nr(e,t,n,r,i=`res`,a=null,o=!1){let s=!!n.mask&&(t===`road`||t===`pave`||t===`soil`),c=!!r&&t===`road`,l=t===`soil`&&e.name.startsWith(`grass`),u=!!a&&tr.includes(t),d=!!n.detail&&t===`facade`,f=t===`water`&&e.name===`water`;f&&(e.transparent=!0,e.depthWrite=!1),e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNoise:{value:n.noise},uTone:{value:B.tone[t]},uWet:Vn,uWetBase:Hn,uRain:Tt.uRain,uSurfTime:Un});let p=``,m=t===`water`?``:Xn[t];if(s&&(p+=`#define SURF_MASK\n${t===`soil`?``:`#define SURF_RINGS
`}`,Object.assign(e.uniforms,{uGroundMask:{value:n.mask},uGroundRect:{value:n.rect}})),o&&(p+=`#define SURF_SLAB
`),t===`soil`&&Object.assign(e.uniforms,pt,{uWind:Tt.uWind}),l&&(p+=`#define SURF_LAWN
`),u&&(p+=`#define SURF_PROBE\n${Nn}`,Object.assign(e.uniforms,a)),c&&(p+=`#define SURF_WORN
`,Object.assign(e.uniforms,{uWornMap:{value:r.map},uWornNormal:{value:r.normal}})),d&&(p+=`#define SURF_DETAIL\n#define FACADE_M ${$n(Bn)}\n#define DETAIL_TILE ${H.detailTile.toFixed(2)}\n#define DETAIL_NORMAL ${H.detailNormal.toFixed(2)}\n`,p+=`#define GRIME ${H.grime.toFixed(2)}\n#define PEEL ${(Ln(i)?H.peelOffice:H.peel).toFixed(3)}\n`,e.uniforms.uDetail={value:n.detail}),t===`facade`&&(p+=d?`#define ROOM_FULL
`:`#define FACADE_M ${$n(Bn)}\n`,Object.assign(e.uniforms,Fn),m=m.replace(`ROOM_MAIN`,zn(i,d))),p+=`#define WORN_TILE ${B.wornTile.toFixed(2)}\n#define WORN_SHARE ${$n(B.wornShare)}\n#define WEAR ${$n(B.wear)}\n#define DEFAULT_AGE ${B.defaultAge.toFixed(2)}\n#define DUST ${er(B.dust)}\n#define DRY ${er(B.dryGrass)}\n`,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 surfPos = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          surfPos = batchingMatrix * surfPos;
        #endif
        vSurf = (modelMatrix * surfPos).xyz;`),t===`facade`&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
flat varying vec3 vWallN;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vWallN = mat3(modelMatrix) * objectNormal;`),p+=`flat varying vec3 vWallN;
`),t===`water`){e.uniforms.uRipple={value:n.ripple},e.uniforms.uTime=Un;let t=B.water;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vSurf;
          uniform sampler2D uRipple;
          uniform float uTime;
          #define RIPPLE_A ${t.tiles[0].toFixed(2)}
          #define RIPPLE_B ${t.tiles[1].toFixed(2)}
          #define RIPPLE_STRENGTH ${t.strength.toFixed(3)}`).replace(`#include <normal_fragment_maps>`,Qn).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n#ifdef USE_ENVMAP\nradiance *= ${er(t.reflect)};\n#endif`),f&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float fres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
        diffuseColor.a = mix(${B.pond.clear.toFixed(3)}, ${B.pond.edgeAlpha.toFixed(3)}, fres);
        #include <opaque_fragment>`))}else{if(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${p}${Kn}${t===`soil`?`uniform vec2 uWind;\n${gt}`:``}${t===`road`||t===`pave`?qn:``}${u?jn:``}${t===`facade`?Rn(i):``}`).replace(`#include <map_fragment>`,`#include <map_fragment>
        {
          vec3 n = texture2D(uNoise, vSurf.xz / 83.0).rgb;
          vec3 n2 = texture2D(uNoise, vSurf.zx / 13.7).rgb;
          vec3 mask = vec3(0.0);
          float age = DEFAULT_AGE;
          float openAbove = vSurf.y > 0.0 ? 1.0 : 0.0; // decks lie open, the underpass does not
          #ifdef SURF_MASK
            // street level only: the underpass below and the decks above share these coordinates
            vec4 g = texture2D(uGroundMask, (vec2(vSurf.x, -vSurf.z) - uGroundRect.xy) / uGroundRect.zw);
            float street = step(-0.3, vSurf.y) * step(vSurf.y, 1.0);
            mask = g.rgb * street;
            age = mix(DEFAULT_AGE, max(0.0, (abs(g.a - 0.5) - 0.06) / 0.44), street);
            openAbove = mix(openAbove, smoothstep(0.4, 0.6, g.a + 0.16 * (n2.g - 0.5)), street);
          #endif
          wear = mix(WEAR.x, WEAR.y, age);
          diffuseColor.rgb *= 1.0 + uTone * (n.r + 0.7 * n2.r - 0.85);
          ${m}
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(clamp(roughnessFactor + surfRough, 0.22, 1.0), 0.06, surfPuddle);`),u&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n${Mn}`)),t===`facade`){let t=Ln(i)?Ze.mirrorOffice:Ze.mirror;e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = 0.5 * smoothstep(0.38, 0.46, texture2D(metalnessMap, vMetalnessMapUv).b) * (1.0 - roomGlass); // 0.36 is wood
          roughnessFactor = mix(roughnessFactor, 0.06, roomGlass);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
          material.specularColor = mix(material.specularColor, vec3(${t.toFixed(3)}), roomGlass);
          material.specularColorBlended = mix(material.specularColorBlended, vec3(${t.toFixed(3)}), roomGlass);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = roomGlow;`)}(c||d||s&&t===`pave`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,Zn))}},e.customProgramCacheKey=()=>`surf_${t}${f?`c`:``}${t===`facade`?`_${i}`:``}_${+!!s}${c||d?1:0}${+!!u}${+!!o}${l?`g`:``}`}function rr(e,t){let n=B.pond;e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uRipple:{value:t.ripple},uTime:Un,uWaterLevel:Wn}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vSurf = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vSurf;
        uniform sampler2D uRipple;
        uniform float uTime;
        uniform float uWaterLevel;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        {
          float d = max(0.0, uWaterLevel - vSurf.y);
          vec2 cp = vSurf.xz / ${n.causticTile.toFixed(2)};
          // where two moving ripple layers bend the light the same way, it gathers into bright threads
          vec2 a = texture2D(uRipple, cp + uTime * vec2(0.034, 0.021)).xy * 2.0 - 1.0;
          vec2 b = texture2D(uRipple, cp.yx * 1.37 - uTime * vec2(0.026, 0.031)).xy * 2.0 - 1.0;
          float caustic = pow(max(0.0, 1.0 - length(a + b) * 1.25), 5.0);
          float under = smoothstep(0.0, 0.04, d);
          diffuseColor.rgb *= 1.0 + caustic * ${n.caustics.toFixed(3)} * under * exp(-d * 1.4);
          vec3 keep = exp(-d * ${er(n.absorb)});
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * keep + ${er(n.murk)} * (1.0 - keep), under);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        float bedUnder = smoothstep(0.0, 0.04, uWaterLevel - vSurf.y);
        roughnessFactor = mix(roughnessFactor, 1.0, bedUnder);`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        reflectedLight.directSpecular *= 1.0 - 0.9 * bedUnder;
        reflectedLight.indirectSpecular *= 1.0 - 0.9 * bedUnder;`)},e.customProgramCacheKey=()=>`pond_bed2`}var ir=[`position`,`normal`,`uv`,`uv1`],ar=new d(new Uint8Array([255,255,255,255]),1,1);ar.channel=1,ar.needsUpdate=!0;var or=class{r;zones;joinable;copy;group=new O;aoArray=null;batches=new Map;byZone=new Map;shown=new Map;copier=null;constructor(e,t,n,r){this.r=e,this.zones=t,this.joinable=n,this.copy=r,this.group.name=`zone_batches`}addZone(e,t,n){let r=n?this.zones.indexOf(e):-1;n&&r>=0&&this.copyLayer(n,r),t.updateMatrixWorld(!0);let i=[];t.traverse(e=>{let t=e;if(!t.isMesh||t.isBatchedMesh||t.isInstancedMesh)return;let n=t.material.name;if(!this.joinable(n)||!ir.every(e=>t.geometry.getAttribute(e))||!t.geometry.index)return;let a=sr(t,r),o=this.batchFor(n,a),s=o.mesh.addInstance(o.mesh.addGeometry(a));o.verts+=a.getAttribute(`position`).count,o.indices+=a.index.count,o.instances++,i.push({mesh:o.mesh,id:s}),t.visible=!1}),this.byZone.set(e,i),this.shown.set(e,!0)}setVisible(e,t){if(this.shown.get(e)!==t){this.shown.set(e,t);for(let{mesh:n,id:r}of this.byZone.get(e)??[])n.setVisibleAt(r,t)}}dispose(){this.aoArray?.dispose(),this.copier?.mat.dispose();for(let e of this.batches.values())e.mesh.dispose(),e.mesh.material.dispose()}batchFor(e,t){let n=t.getAttribute(`position`).count,r=t.index.count,i=this.batches.get(e);if(!i){let t=this.zones.length,a={maxVerts:Math.max(n*t,1024),maxIndices:Math.max(r*t,3072),maxInstances:t},o=new ie(a.maxInstances,a.maxVerts,a.maxIndices,this.material(e));o.name=`zones_${e}`,o.sortObjects=!1,o.castShadow=!1,o.receiveShadow=!0,o.matrixAutoUpdate=!1,this.group.add(o),i={mesh:o,verts:0,indices:0,instances:0,...a},this.batches.set(e,i)}return(i.verts+n>i.maxVerts||i.indices+r>i.maxIndices)&&(i.maxVerts=Math.max(i.maxVerts*2,i.verts+n),i.maxIndices=Math.max(i.maxIndices*2,i.indices+r),i.mesh.setGeometrySize(i.maxVerts,i.maxIndices)),i.instances+1>i.maxInstances&&i.mesh.setInstanceCount(i.maxInstances*=2),i}material(e){let t=this.copy(e);t.aoMap=ar,t.aoMapIntensity=U.aoIntensity;let n=Object.getPrototypeOf(t),r=t.onBeforeCompile,i=t.customProgramCacheKey===n.customProgramCacheKey?r.toString():t.customProgramCacheKey(),a=this.array(4);return t.onBeforeCompile=(e,n)=>{r.call(t,e,n),e.uniforms.uAoArray={value:a.texture},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aoLayer;
varying float vAoLayer;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vAoLayer = aoLayer;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform highp sampler2DArray uAoArray;
varying float vAoLayer;`).replace(`#include <aomap_fragment>`,R.aomap_fragment.replace(`texture2D( aoMap, vAoMapUv ).r`,`( vAoLayer < 0.0 ? 1.0 : texture( uAoArray, vec3( vAoMapUv, vAoLayer ) ).r )`))},t.customProgramCacheKey=()=>`${i}|zone-ao-array`,t}array(e){return this.aoArray||=new ge(e,e,this.zones.length,{format:f,type:re,depthBuffer:!1,generateMipmaps:!0,minFilter:oe,magFilter:j,wrapS:ne,wrapT:ne}),this.aoArray}copyLayer(e,t){let n=(e.mipmaps?.[0]??e.image)?.width??2048,r=this.array(n);if(r.width!==n&&this.byZone.size===0&&r.setSize(n,n,this.zones.length),!this.copier){let e=new D({uniforms:{src:{value:null}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D src;
varying vec2 vUv;
void main() { gl_FragColor = vec4( texture2D( src, vUv ).r, 0.0, 0.0, 1.0 ); }`,depthTest:!1,depthWrite:!1}),t=new a(new ve(2,2),e);t.frustumCulled=!1;let n=new C;n.add(t),this.copier={scene:n,cam:new u(-1,1,1,-1,0,1),mat:e}}this.copier.mat.uniforms.src.value=e;let i=this.r.getRenderTarget(),o=this.r.getActiveCubeFace(),s=this.r.getActiveMipmapLevel();this.r.setRenderTarget(r,t),this.r.render(this.copier.scene,this.copier.cam),this.r.setRenderTarget(i,o,s),this.copier.mat.uniforms.src.value=null}};function sr(e,t){let n=e.geometry,r=new N;for(let e of ir){let t=n.getAttribute(e),i=new Float32Array(t.count*t.itemSize);for(let e=0;e<t.count;e++)for(let n=0;n<t.itemSize;n++)i[e*t.itemSize+n]=t.getComponent(e,n);r.setAttribute(e,new P(i,t.itemSize))}return r.setIndex(new P(Uint32Array.from(n.index.array),1)),r.applyMatrix4(e.matrixWorld),r.setAttribute(`aoLayer`,new P(new Float32Array(r.getAttribute(`position`).count).fill(t),1)),r}var cr=128,lr=.65,ur=.42,dr={CRACK:0,BREAK:1},$=new Float32Array(1024),fr=new d($,cr,2,ee,E);fr.needsUpdate=!0;var pr={uBroken:{value:fr},uBrokenCount:{value:0}},mr=0;function hr(e,t,n){for(let r=0;r<pr.uBrokenCount.value;r++){if(t!==null&&$[(cr+r)*4]!==t)continue;let i=$[r*4+3]*n;if((e.x-$[r*4])**2+(e.y-$[r*4+1])**2+(e.z-$[r*4+2])**2<i*i)return!0}return!1}function gr(e){return hr(e,dr.BREAK,.75)}function _r(e){return hr(e,dr.CRACK,.85)||gr(e)}function vr(e,t,n){$.set([e.x,e.y,e.z,t],mr*4),$.set([n,Math.random()*100,0,0],(cr+mr)*4),mr=(mr+1)%cr,pr.uBrokenCount.value=Math.min(cr,pr.uBrokenCount.value+1),fr.needsUpdate=!0}function yr(e,t=lr){vr(e,t,dr.BREAK)}function br(e,t=ur){vr(e,t,dr.CRACK)}function xr(e,t){for(let n=0;n<pr.uBrokenCount.value;n++)(e.x-$[n*4])**2+(e.y-$[n*4+1])**2+(e.z-$[n*4+2])**2<t*t&&($[n*4+3]=0);fr.needsUpdate=!0}function Sr(){$.fill(0),mr=0,pr.uBrokenCount.value=0,fr.needsUpdate=!0}var Cr=`
  float glassWeb(vec3 d, float len, float R, float seed, vec3 N) {
    float u = len / R;
    if (u >= 1.0) return 0.0;
    vec3 t = normalize(cross(N, abs(N.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 b = cross(N, t);
    float a = atan(dot(d, b), dot(d, t));
    // radial cracks: 9 to 13 spokes, each bent a little and running out to its own length
    float K = 9.0 + floor(fract(seed * 7.13) * 5.0);
    float s = (a / 6.2831853 + 0.5) * K + fract(seed * 3.7);
    float id = floor(s);
    float h = fract(sin((id + 1.0) * 12.9898 + seed * 78.233) * 43758.5453);
    float bend = (h - 0.5) * 0.4 * u + sin(u * 11.0 + h * 6.28) * 0.05;
    float across = abs(fract(s + bend) - 0.5) / K * 6.2831853 * len;
    float w = R * (0.004 + 0.006 * (1.0 - u));
    float spoke = (1.0 - smoothstep(w * 0.4, w, across)) * step(u, 0.45 + 0.55 * h);
    // ring cracks joining neighbouring spokes, not all the way round
    float ring = 0.0;
    for (int k = 0; k < 4; k++) {
      float fk = float(k);
      float hk = fract(sin((id + 1.0) * (4.1 + fk * 2.3) + seed * 17.1) * 9631.7);
      float r0 = (0.13 + fk * 0.17) * (0.85 + 0.3 * hk) + (fract(s) - 0.5) * 0.06;
      ring = max(ring, (1.0 - smoothstep(w * 0.3, w * 0.8, abs(u - r0) * R)) * step(0.35 + fk * 0.12, hk));
    }
    return max(spoke, ring * 0.85) * (1.0 - u * 0.55);
  }`;function wr(e,t,n=`true`){let r=e.customProgramCacheKey(),i=e.onBeforeCompile;e.onBeforeCompile=(r,a)=>{i.call(e,r,a),Object.assign(r.uniforms,pr),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        varying vec3 vGlassPos;
        ${Cr}`).replace(`#include <opaque_fragment>`,`
        if (${n} && uBrokenCount > 0) {
          vec3 gN = normalize(cross(dFdx(vGlassPos), dFdy(vGlassPos)));
          for (int i = 0; i < uBrokenCount; i++) {
            vec4 b = texelFetch(uBroken, ivec2(i, 0), 0);
            if (b.w <= 0.0) continue;
            vec3 d = vGlassPos - b.xyz;
            float len = length(d);
            if (len > b.w * 1.45) continue;
            vec4 k = texelFetch(uBroken, ivec2(i, 1), 0);
            float line;
            float frost = 0.0;
            if (k.x < 0.5) {
              // a crack: the web, the crushed centre, and through plate glass a hole the size of the round
              if (len > b.w) continue;
              line = glassWeb(d, len, b.w, k.y, gN);
              frost = 1.0 - smoothstep(b.w * 0.03, b.w * 0.1, len);
              ${t?`if (len < 0.011) discard;`:``}
            } else {
              vec3 n = d / max(len, 1e-4);
              // jagged: the edge moves in and out around the hole
              float jag = sin(dot(n, vec3(17.3, 11.1, 13.7))) * 0.6 + sin(dot(n, vec3(-23.1, 29.7, 19.3))) * 0.4;
              float edge = b.w * (0.82 + 0.18 * jag);
              if (len < edge) {
                ${t?`discard;`:`outgoingLight = vec3(0.006, 0.007, 0.009) + outgoingLight * 0.02; continue;`}
              }
              // what is left around the hole is crazed, and the broken rim catches the light
              line = max(glassWeb(d, len, b.w * 1.45, k.y, gN), 1.0 - smoothstep(0.0, 0.035, len - edge));
            }
            float c = clamp(line * 0.8 + frost * 0.7, 0.0, 0.92);
            outgoingLight = mix(outgoingLight, vec3(0.62, 0.7, 0.74), c);
            ${t?`// thin glazing barely shows its own colour: the cracks must not fade with it
            diffuseColor.a = max(diffuseColor.a, c);`:``}
          }
        }
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|glass2_${+!!t}_${n.length}`}var Tr={value:0};function Er(){Tr.value=performance.now()/1e3%3600}var Dr=6,Or=.25;function kr(e){e.onBeforeCompile=e=>{e.uniforms.uTime=Tr;let t=`vec2(floor(uTime / ${Dr.toFixed(1)}) * ${Or}, 0.0)`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          diffuseColor *= texture2D(map, vMapUv + ${t});
        #endif`).replace(`#include <emissivemap_fragment>`,`#ifdef USE_EMISSIVEMAP
          totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv + ${t}).rgb;
        #endif`)},e.customProgramCacheKey=()=>`screenCycle`}function Ar(e,t){e.onBeforeCompile=e=>{e.uniforms.uTime=Tr,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        totalEmissiveRadiance *= fairyBlink(vBlinkPos, ${t.toFixed(1)}, uTime);`)},e.customProgramCacheKey=()=>`fairy${t}`}var jr=`
  vec4 propPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    propPos = batchingMatrix * propPos;
  #endif
  #ifdef USE_INSTANCING
    propPos = instanceMatrix * propPos;
  #endif
  propPos = modelMatrix * propPos;`,Mr=.24,Nr=[.06,.25],Pr=(e,t)=>Math.abs(e-Nr[0])<.02&&Math.abs(t-Nr[1])<.05;function Fr(e,t){e.onBeforeCompile=e=>{Object.assign(e.uniforms,At,{uNoise:{value:t},uWet:Vn,uWetBase:Hn}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;
varying vec3 vProp;
varying float vBurnt;
varying float vWetness;
uniform float uWet, uWetBase;`+jt).replace(`#include <color_vertex>`,`#include <color_vertex>
        vFinish = uv;
        vBurnt = 0.0;
        #ifdef USE_BATCHING_COLOR
          if (abs(uv.x - ${Mr.toFixed(2)}) > 0.02) vColor = vec4(color.rgb, 1.0);
          // a black instance colour marks a burnt-out wreck (PropField.burn)
          if (getBatchingColor(getIndirectIndex(gl_DrawID)).r < 0.001) {
            vBurnt = 1.0;
            vColor = vec4(color.rgb * 0.05 + vec3(0.014, 0.01, 0.008), 1.0);
          }
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${jr}\nvProp = propPos.xyz;\nvWetness = uWet > uWetBase ? (uWet - uWetBase) * openSky(vProp + vec3(0.0, 0.9, 0.0)) : 0.0;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vFinish;
        varying vec3 vProp;
        varying float vBurnt;
        varying float vWetness;
        uniform sampler2D uNoise;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float propFine = texture2D(uNoise, vec2(vProp.x + vProp.z, vProp.y * 1.7) / 1.9).g;
        float propWide = texture2D(uNoise, vec2(vProp.x - vProp.z, vProp.y) / 7.3).r;
        float propDirt = 0.55 * smoothstep(0.55, 0.0, vProp.y) * (0.35 + 0.65 * propFine) + 0.22 * smoothstep(0.6, 1.0, propWide * 0.6 + propFine * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.94 + 0.1 * propFine), vec3(${B.dust.map(e=>e.toFixed(3)).join(`, `)}), propDirt * 0.6 * (1.0 - 0.6 * vWetness));
        diffuseColor.rgb *= 1.0 - 0.16 * vWetness * smoothstep(0.2, 0.6, vFinish.x);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = max(clamp((vFinish.x + 0.5 * propDirt + 0.08 * propFine) * (1.0 - 0.5 * vWetness * (0.6 + 0.4 * propFine)), 0.05, 1.0), vBurnt * 0.92);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y * (1.0 - 0.6 * propDirt) * (1.0 - vBurnt);`)},e.customProgramCacheKey=()=>`prop_finish`,wr(e,!1,`abs(vFinish.x - ${Nr[0]}) < 0.02 && abs(vFinish.y - ${Nr[1]}) < 0.05`)}function Ir(e){let t=U.foliage;e.onBeforeCompile=e=>{e.uniforms.uTime=Tr,e.uniforms.uWind=Tt.uWind,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec2 uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 root = vec3(0.0);
          #ifdef USE_BATCHING
            root = batchingMatrix[3].xyz;
          #endif
          #ifdef USE_INSTANCING
            root = instanceMatrix[3].xyz;
          #endif
          float gust = 0.6 + 0.4 * sin(uTime * 0.37 + root.x * 0.02 + root.z * 0.03);
          float h = position.y * 0.1;
          vec2 sway = vec2(sin(uTime * 1.1 + root.x * 0.13), cos(uTime * 0.9 + root.z * 0.17)) * ${t.sway.toFixed(3)} * h * h;
          vec3 flutter = sin(uTime * vec3(3.1, 2.3, 2.7) + position.zxy * 2.1 + root.x) * ${t.flutter.toFixed(3)} * min(1.0, position.y * 0.6);
          // 1 on a calm day, about 3 in a storm, when crowns also lean with the wind
          float blow = 0.35 + 2.6 * length(uWind);
          vec2 lean = uWind * max(length(uWind) - 0.3, 0.0) * h * h * (0.8 + 0.5 * sin(uTime * 0.8 + root.x * 0.05 + root.z * 0.04));
          transformed += gust * blow * (vec3(sway.x, 0.0, sway.y) + flutter) + vec3(lean.x, 0.0, lean.y);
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
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.2, 0.5) * directionalLights[0].color * through * ${t.backlight.toFixed(2)} * RECIPROCAL_PI;
        }
        #endif
        reflectedLight.indirectDiffuse *= ${t.skyShare.toFixed(2)};`)},e.customProgramCacheKey=()=>`prop_foliage`}var Lr=`grass`,Rr=[`paving`,`asphalt`,`water`,`sidewalk`,`mts_granite`,`mts_band`],zr=-.2,Br=1.2,Vr=e=>Math.min(1,(V.full/Math.max(e,.01))**V.thinning),Hr=e=>e.toFixed(4);function Ur(e,t,n){let r=n*2+1,i=new Float32Array(t*r*3),a=new Float32Array(t*r*4),o=new Float32Array(t*r*3),s=new Uint32Array(t*(n*2-1)*3),c=0;for(let l=0;l<t;l++){for(let t=0;t<r;t++){let s=l*r+t,c=t===r-1;i.set([c?0:t%2?1:-1,c?1:Math.floor(t/2)/n,0],s*3),a.set(e.subarray(l*7,l*7+4),s*4),o.set(e.subarray(l*7+4,l*7+7),s*3)}let t=l*r;if(n===2)for(let e of[0,1,2,2,1,3])s[c++]=t+e;for(let e of[r-3,r-2,r-1])s[c++]=t+e}let l=new le;return l.setAttribute(`position`,new P(i,3)),l.setAttribute(`normal`,new P(new Float32Array(i.length).fill(0),3)),l.setAttribute(`blade`,new P(a,4)),l.setAttribute(`form`,new P(o,3)),l.setIndex(new P(s,1)),l.instanceCount=0,l}var Wr=`
attribute vec4 blade; // place in the tile (0..1), heading, rank
attribute vec3 form; // length, lean, tone (0..1)
attribute vec3 tile; // west, north corner (three.js x, z), turn
uniform sampler2D uGrows;
uniform vec4 uGrowsRect;
uniform sampler2D uNoise;
#ifdef GRASS_MASK
uniform sampler2D uGroundMask;
uniform vec4 uGroundRect;
#endif
uniform float uTime, uWet, uWetBase;
uniform vec2 uWind;
uniform vec4 uPress[PRESSES];
uniform int uPresses;
varying vec4 vBlade; // colour, height along the blade
varying float vBladeWet;
${gt}
void grow(out vec3 at, out vec3 up) {
  at = vec3(0.0, -900.0, 0.0);
  up = vec3(0.0, 1.0, 0.0);
  vBlade = vec4(0.0);
  vBladeWet = 0.0;
  vec2 p = blade.xy - 0.5;
  float heading = blade.z;
  if (tile.z >= 4.0) p.x = -p.x;
  float turn = mod(tile.z, 4.0);
  if (turn >= 2.0) p = -p;
  if (mod(turn, 2.0) >= 1.0) p = vec2(-p.y, p.x);
  heading += turn * 1.5708;
  p = tile.xy + (p + 0.5) * TILE;
  vec2 cell = textureLod(uGrows, (p - uGrowsRect.xy) * uGrowsRect.zw, 0.0).rg;
  if (cell.r < 0.5) return;
  vec3 root = vec3(p.x, cell.g / cell.r * ${Hr(Br)} + ${Hr(zr)}, p.y);
  vec3 toEye = cameraPosition - root;
  float dist = length(toEye);
  float left = min(1.0, pow(FULL / dist, THINNING));
  vec3 n = textureLod(uNoise, p / 83.0, 0.0).rgb, n2 = textureLod(uNoise, p.yx / 13.7, 0.0).rgb;
  float dirt = 0.0, open = 1.0;
  #ifdef GRASS_MASK
    vec4 mask = textureLod(uGroundMask, (vec2(p.x, -p.y) - uGroundRect.xy) / uGroundRect.zw, 0.0);
    dirt = mask.g;
    open = smoothstep(0.4, 0.6, mask.a);
  #endif
  Lawn lawn = lawnAt(n, n2, dirt);
  // a blade shrinks away as its rank drops out
  float keep = left * (1.0 - 0.94 * lawn.bare) * (1.0 - 0.35 * lawn.dry) * (0.55 + 0.45 * smoothstep(0.5, 0.9, cell.r));
  float size = clamp((keep - blade.w) / (0.2 * left), 0.0, 1.0) * (1.0 - smoothstep(0.72 * uLawnFar, uLawnFar, dist));
  if (size < 0.03) return;
  bool seed = fract(blade.w * 977.0) < 0.035; // a stalk with a seed head
  float tall = (mix(SHORT.x, SHORT.y, form.x) + lawn.tall * ROUGH * (0.35 + 0.65 * form.x)) * (seed ? 1.35 : 1.0) * size;
  float t = position.y;
  vec2 dir = vec2(cos(heading), sin(heading));
  // wind: gusts that roll over the lawn, and each blade's own shiver
  float blow = length(uWind), gust = gustAt(uNoise, p);
  vec2 push = dir * (0.15 + 0.75 * form.y);
  push += uWind * (0.35 + 1.5 * gust) * (0.7 + 0.6 * form.x);
  push += vec2(sin(uTime * 5.3 + blade.w * 60.0 + p.x), cos(uTime * 4.7 + blade.w * 91.0 + p.y)) * 0.16 * blow * (0.4 + gust);
  float down = 1.0;
  if (dist < 24.0) for (int i = 0; i < uPresses; i++) {
    vec2 away = p - uPress[i].xy;
    float far = length(away);
    float hold = uPress[i].w * (1.0 - smoothstep(0.35 * uPress[i].z, uPress[i].z, far));
    push += away / max(far, 0.02) * hold * 2.2;
    down = min(down, 1.0 - 0.65 * min(hold, 1.0));
  }
  float force = length(push);
  push *= min(1.0, 1.7 / max(force, 1e-3));
  force = min(force, 1.7);
  float high = tall * down / sqrt(1.0 + 0.45 * force * force * t);
  vec3 spine = vec3(push.x * t * t * tall * 0.75, high * t, push.y * t * t * tall * 0.75);
  // wider with distance (fewer blades cover the same ground) and never much thinner than a pixel
  float wide = mix(WIDTH.x, WIDTH.y, form.y) * (0.75 + 0.5 * lawn.tall) * inversesqrt(left) * min(1.0, 4.0 * size);
  wide = max(wide, dist * 0.0007 / projectionMatrix[1][1] * smoothstep(0.03, 0.4, size));
  if (seed) wide *= t > 0.4 ? 1.5 : 0.5;
  vec2 right = normalize(vec2(toEye.z, -toEye.x));
  vec2 flank = vec2(-dir.y, dir.x);
  flank = normalize(mix(flank * (dot(flank, right) < 0.0 ? -1.0 : 1.0), right, 0.55));
  float lie = position.x * (1.0 - 0.35 * t);
  at = root + spine + vec3(flank.x, 0.0, flank.y) * lie * wide;
  up = normalize(vec3(push.x * -0.12 + flank.x * lie * 0.45, 1.0, push.y * -0.12 + flank.y * lie * 0.45) + 0.25 * vec3(dir.x, 0.0, dir.y) * (form.z - 0.3));
  vec3 color = lawn.color * (0.72 + 0.56 * form.z);
  color = mix(color, vec3(${V.straw.map(Hr).join(`, `)}), seed ? 0.75 * t : 0.7 * step(0.93 - 0.2 * lawn.dry, fract(form.z * 37.0)));
  // roots sit in shade; far away single roots are not seen any more
  float shade = mix(0.34, 1.32, smoothstep(0.0, 0.95, t));
  color *= mix(shade, 1.0, smoothstep(0.45 * uLawnFar, uLawnFar, dist)) * (1.0 + 0.3 * (gust - 0.4) * min(1.0, 2.0 * blow) * t);
  vBladeWet = max(0.0, uWet - uWetBase) * open;
  vBlade = vec4(color * (1.0 - 0.22 * vBladeWet), t);
}
`;function Gr(e,t){let n=new r({name:`grass_blades`,side:2,roughness:V.rough,metalness:0}),i=`#define TILE ${Hr(V.tile)}\n#define FULL ${Hr(V.full)}\n#define THINNING ${Hr(V.thinning)}\n#define SHORT vec2(${V.short.map(Hr).join(`, `)})\n#define ROUGH ${Hr(V.roughLength)}\n#define WIDTH vec2(${V.width.map(Hr).join(`, `)})\n#define PRESSES ${V.presses}\n${t?`#define GRASS_MASK
`:``}`;return n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${i}${Wr}`).replace(`#include <beginnormal_vertex>`,`vec3 bladeAt, objectNormal;
grow(bladeAt, objectNormal);`).replace(`#include <begin_vertex>`,`vec3 transformed = bladeAt;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vBlade;
varying float vBladeWet;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vBlade.rgb;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness - 0.38 * vBladeWet * vBlade.a;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularF90 = 0.1 + 0.3 * vBladeWet; // a lawn is no mirror at a flat angle`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        {
          // against the sun the blades glow; where the ground is in shadow they do not
          float through = pow(saturate(dot(-normalize(vViewPosition), directionalLights[0].direction)), 4.0);
          reflectedLight.directDiffuse *= 1.0 + vec3(1.5, 1.6, 0.6) * through * ${Hr(V.backlight)} * vBlade.a;
        }
        #endif
        reflectedLight.indirectDiffuse *= 0.74 + 0.26 * vBlade.a;`)},n.customProgramCacheKey=()=>`grass_blades_${+!!t}`,n}var Kr=class{preset;mesh=new O;west;north;w;d;cell;grows;map;cols;rows;green;levels;last=new k(1/0,0,0);lastFacing=new M;dirty=!1;uploadAt=0;press=Array.from({length:V.presses},()=>new me);presses={value:0};time={value:0};blasts=[];constructor(e,n,r,i){this.preset=i;let s=e.playArea;this.cell=i.cell,this.west=s.minE,this.north=-s.maxN,this.w=Math.ceil((s.maxE-s.minE)/this.cell),this.d=Math.ceil((s.maxN-s.minN)/this.cell),this.grows=new Uint8Array(this.w*this.d*2),this.map=new d(this.grows,this.w,this.d,o),this.map.unpackAlignment=1,this.map.minFilter=this.map.magFilter=j,this.cols=Math.ceil((s.maxE-s.minE)/V.tile),this.rows=Math.ceil((s.maxN-s.minN)/V.tile),this.green=new Uint8Array(this.cols*this.rows),pt.uLawnFar.value=i.radius;let c=Gr({uGrows:{value:this.map},uGrowsRect:{value:new me(this.west,this.north,1/(this.w*this.cell),1/(this.d*this.cell))},uNoise:{value:n},uGroundMask:{value:r?.texture??null},uGroundRect:{value:r?.rect??[0,0,1,1]},uTime:this.time,uWet:Vn,uWetBase:Hn,uWind:Tt.uWind,uPress:{value:this.press},uPresses:this.presses,...pt},!!r),l=Math.round(i.density*V.tile**2),u=Pe(23),f=Math.ceil(Math.sqrt(l/V.tuft)),p=Array.from({length:f*f},(e,t)=>t);for(let e=p.length-1;e>0;e--){let t=Math.floor(u()*(e+1));[p[e],p[t]]=[p[t],p[e]]}let m=new Float32Array(l*7),h=p.map(e=>[(e%f+.15+.7*u())/f,(Math.floor(e/f)+.15+.7*u())/f,.7+.6*u()]);for(let e=0;e<l;e++){let[t,n,r]=h[e%h.length],i=u()*Math.PI*2,a=Math.sqrt(u())*.42*r/f;m.set([t+Math.cos(i)*a,n+Math.sin(i)*a,i+(u()-.5)*1.2,(e+.5)/l,Math.min(1,u()*r),Math.min(1,a*f/.42*.7+.45*u()),u()],e*7)}let g=[0,...i.levels].filter(e=>e<i.radius);this.levels=g.map((e,n)=>{let r=Ur(m,Math.max(4,Math.ceil(l*Vr(e))),n===0?2:1),o=g[n+1]??i.radius,s=Math.ceil(Math.PI*(o+2*V.tile)**2/V.tile**2),u=new pe(new Float32Array(s*3),3).setUsage(t);r.setAttribute(`tile`,u);let d=new a(r,c);return d.name=`grass_${n}`,d.frustumCulled=!1,d.receiveShadow=!0,this.mesh.add(d),{geometry:r,tiles:u,from:e,n:0}}),this.mesh.name=`grass`}addGround(e){let t=e=>e.isMesh?e.material.name.replace(/\.\d+$/,``):``;e.updateMatrixWorld(!0);let n=[];e.traverse(e=>void(t(e)===Lr&&n.push(e))),e.traverse(e=>void(Rr.includes(t(e))&&n.push(e)));for(let e of n)this.raster(e,t(e)===Lr);let r=V.tile/this.cell;this.green.fill(0);for(let e=0;e<this.d;e++){let t=Math.floor(e/r)*this.cols;for(let n=0;n<this.w;n++)this.grows[(e*this.w+n)*2]&&(this.green[t+Math.floor(n/r)]=1)}this.dirty=!0}raster(e,t){let{cell:n,grows:r}=this,i=e.geometry.getAttribute(`position`),a=e.geometry.index,o=a?a.count:i.count,s=[new k,new k,new k];for(let c=0;c<o;c+=3){for(let t=0;t<3;t++)s[t].fromBufferAttribute(i,a?a.getX(c+t):c+t).applyMatrix4(e.matrixWorld);let o=s[0].y;if(Math.abs(s[1].y-o)>.05||Math.abs(s[2].y-o)>.05||o<zr||o>1)continue;let[l,u,d,f,p,m]=s.flatMap(e=>[(e.x-this.west)/n-.5,(e.z-this.north)/n-.5]),h=(d-l)*(m-u)-(p-l)*(f-u);if(Math.abs(h)<1e-6)continue;let g=Math.max(0,Math.ceil(Math.min(l,d,p))),_=Math.min(this.w-1,Math.floor(Math.max(l,d,p))),v=Math.max(0,Math.ceil(Math.min(u,f,m))),y=Math.min(this.d-1,Math.floor(Math.max(u,f,m))),b=Math.round((o-zr)/Br*255);for(let e=v;e<=y;e++)for(let n=g;n<=_;n++){let i=((d-l)*(e-u)-(n-l)*(f-u))/h,a=((p-d)*(e-f)-(n-d)*(m-f))/h,o=((l-p)*(e-m)-(n-p)*(u-m))/h;if(i<0||a<0||o<0)continue;let s=(e*this.w+n)*2;t?(r[s]=255,r[s+1]=b):b>r[s+1]-5&&(r[s]=r[s+1]=0)}}}stand(e,t,n=.55,r=.8){this.presses.value>=V.presses||(e-this.last.x)**2+(t-this.last.z)**2>576||this.press[this.presses.value++].set(e,t,n,r)}blast(e,t){this.blasts.length<3&&this.blasts.push({x:e.x,z:e.z,age:0,radius:t})}update(e,t,n){this.time.value=(this.time.value+n)%3600;for(let e=this.blasts.length-1;e>=0;e--){let t=this.blasts[e];(t.age+=n)>1.1?this.blasts.splice(e,1):this.stand(t.x,t.z,t.radius*Math.min(1,.4+t.age*5),Math.exp(-t.age*3.2)*Math.cos(t.age*9)*1.2)}let r=performance.now();this.dirty&&r>this.uploadAt&&(this.dirty=!1,this.uploadAt=r+1500,this.map.needsUpdate=!0,this.last.x=1/0);let i=t?Math.hypot(t.x,t.z):0,a=i?t.x/i:0,o=i?t.z/i:0,s=i<.75;if(e.distanceToSquared(this.last)<.25&&a*this.lastFacing.x+o*this.lastFacing.y>.997)return;this.last.copy(e),this.lastFacing.set(a,o);let c=V.tile,l=this.preset.radius,u=this.levels;for(let e of u)e.n=0;let d=(e.x-this.west)/c,f=(e.z-this.north)/c,p=l/c+.71;for(let t=Math.max(0,Math.floor(f-p));t<=Math.min(this.rows-1,f+p);t++)for(let n=Math.max(0,Math.floor(d-p));n<=Math.min(this.cols-1,d+p);n++){if(!this.green[t*this.cols+n])continue;let r=(n+.5-d)*c,p=(t+.5-f)*c,m=Math.hypot(r,p)-.71*c;if(m>l||i&&m>(s?9:2.5)&&r*a+p*o<(m+.71*c)*V.cone-c)continue;let h=Math.hypot(Math.max(m,0),e.y),g=u.length-1;for(;g>0&&h<u[g].from;)g--;let _=u[g];if(_.n>=_.tiles.count)continue;let v=Math.imul(n*73856093^t*19349663,0x4bf19f61)>>>0;_.tiles.setXYZ(_.n++,this.west+n*c,this.north+t*c,v>>>29)}for(let e of u)e.geometry.instanceCount=e.n,e.tiles.clearUpdateRanges(),e.tiles.addUpdateRange(0,e.n*3),e.tiles.needsUpdate=!0;this.mesh.visible=u.some(e=>e.n>0)}release(){this.presses.value=0}},qr={xmas_red:0,xmas_gold:0,xmas_white:0,xmas_green:1,xmas_blue:1},Jr=class e{base=new Map;nightEmissive=new Set;facadeKit;noise;rect;zoneCache=new Map;surfaceHooks=new Map;probes=null;groundMask=null;probeNames=new Set;special=new Set;static async load(t,n,i=U.anisotropy,a=!0){let o=new e;a&&(o.probes=new Pn);let s=await F.json(`map/textures/materials.json`);o.facadeKit=s.facade_kit;let c=Math.min(i,t.capabilities.getMaxAnisotropy()),l=(e,t)=>F.texture(`map/textures/${e}`).then(e=>(e.flipY=!1,e.wrapS=e.wrapT=h,e.colorSpace=t?T:``,e.anisotropy=c,e)),u=n.playArea,[d,f,p,m]=await Promise.all([l(`ground_noise.png`,!1),l(`water_ripple.png`,!1),a?l(`ground_mask.png`,!1):null,a?l(`plaster_detail.png`,!1):null]);p&&(p.wrapS=p.wrapT=ne),o.noise=d;let g=o.rect=[u.minE,u.minN,u.maxE-u.minE,u.maxN-u.minN];p&&(o.groundMask=new Pt(t,p,g));let _={noise:d,ripple:f,mask:o.groundMask?.texture??null,detail:m,rect:g};return await Promise.all(Object.entries(s).map(async([e,t])=>{let n=new r({name:e,vertexColors:!!t.vertexColors});if(t.cutout)n.map=await l(`${e}_basecolor.png`,!0),n.map.wrapS=n.map.wrapT=ne,n.roughness=t.rough??.7,n.alphaTest=U.foliage.alphaTest,n.side=2,Ir(n);else if(t.flat)n.color.setRGB(...t.color??[.8,.8,.8],T),n.roughness=t.rough??.7,n.metalness=t.metal??0,t.finish&&Fr(n,d),t.emissive&&(n.emissive.setRGB(...t.emissive,T),n.emissiveIntensity=t.emissiveStrength??1),t.alpha!==void 0&&(n.side=2,n.transparent=!0,n.opacity=t.alpha,n.depthWrite=!1);else{let[r,i,a]=await Promise.all([l(`${e}_basecolor.jpg`,!0),l(`${e}_orm.jpg`,!1),l(`${e}_normal.jpg`,!1)]);if(n.map=r,n.roughnessMap=i,n.metalnessMap=i,n.roughness=1,n.metalness=1,n.normalMap=a,t.repeat)for(let e of[r,i,a])e.repeat.setScalar(t.repeat);t.surface&&t.surface!==`facade`&&(n.metalnessMap=null,n.metalness=0),t.maps?.includes(`emissive`)&&(n.emissiveMap=await l(`${e}_emissive.jpg`,!0),n.emissive.set(0xffffff),n.emissiveIntensity=0,o.nightEmissive.add(n))}e===`invisible`&&(n.visible=!1);let i=B.overlayOffset[e];i&&(n.polygonOffset=!0,n.polygonOffsetFactor=i/4,n.polygonOffsetUnits=i);let s=je.materials[e]===`glass`&&!t.emissive;if(s&&!t.surface){let r=e=>wr(e,t.alpha!==void 0);o.special.add(e),o.surfaceHooks.set(e,r),r(n)}if(t.surface){let r=t.surface;tr.includes(r)&&o.probeNames.add(e),s&&o.special.add(e);let i=t.worn&&a?{map:await l(`${t.worn}_basecolor.jpg`,!0),normal:await l(`${t.worn}_normal.jpg`,!1)}:null,c=(e,n)=>{nr(e,r,_,i,t.facade,o.probes?.of(n??null)??null,t.slabs),s&&wr(e,!1)};o.surfaceHooks.set(e,c),c(n)}if(t.pond){let t=e=>rr(e,_);o.special.add(e),o.surfaceHooks.set(e,t),t(n)}e===`mtsscreen`&&(o.special.add(e),o.surfaceHooks.set(e,kr),kr(n));let c=qr[e];if(c!==void 0&&t.emissive){let t=e=>Ar(e,c);o.special.add(e),o.surfaceHooks.set(e,t),t(n)}o.base.set(e,n)})),o}get(e){let t=this.base.get(e.replace(/\.\d+$/,``));if(!t)throw Error(`material ${e} not in materials.json`);return t}joinable(e){let t=this.base.get(e.replace(/\.\d+$/,``));return!t||t.transparent||!t.visible||t.vertexColors||this.nightEmissive.has(t)||t.name.startsWith(`water`)||this.special.has(t.name)?!1:!this.probes||!this.probeNames.has(t.name)}joinedCopy(e){let t=this.get(e),n=t.clone();return n.name=t.name,this.surfaceHooks.get(t.name)?.(n),n}forZone(e,t,n){if(!n||e.startsWith(`water`))return this.get(e);let r=`${t}|${e}`,i=this.zoneCache.get(r);if(!i){let a=this.get(e);i=a.clone(),this.surfaceHooks.get(a.name)?.(i,t),i.aoMap=n,i.aoMapIntensity=U.aoIntensity,this.nightEmissive.has(a)&&this.nightEmissive.add(i),this.zoneCache.set(r,i)}return i}lampStrength=new Map;setNight(e){for(let t of[`gate_led`,`lamp_glow`,`xmas_red`,`xmas_green`,`xmas_gold`,`xmas_blue`,`xmas_white`]){let n=this.base.get(t);n&&(this.lampStrength.has(t)||this.lampStrength.set(t,n.emissiveIntensity),n.emissiveIntensity=this.lampStrength.get(t)*A.clamp(e/U.nightWindowStrength,U.lampDay,1))}for(let t of this.nightEmissive)t.emissiveIntensity=e;Te()}},Yr=new w,Xr=new k,Zr=new k(0,1,0),Qr=new v;function $r(e){for(let[t,n]of Object.entries(e.attributes)){if(n.array instanceof Float32Array&&!n.isInterleavedBufferAttribute)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=n.getComponent(e,t);e.setAttribute(t,new P(r,n.itemSize))}return e}function ei(e,t){let n=new Map;e.updateMatrixWorld(!0);for(let r of e.children){let e=[];r.traverse(n=>{let r=n;if(!r.isMesh)return;let i=$r(r.geometry.clone());i.applyMatrix4(r.matrixWorld),i.getAttribute(`color_1`)&&(i.setAttribute(`color`,i.getAttribute(`color_1`)),i.deleteAttribute(`color_1`)),e.push({geometry:i,material:t.get(r.material.name)})}),n.set(r.name,e)}return n}function ti(e){if(!e.index){let t=e.attributes.position.count,n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new P(n,1))}return e}var ni=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`),ri=e=>e.alphaTest>0;function ii(e,t){let n=e.filter(e=>ri(e.material)===t).map(({geometry:e})=>{let n=new N;return n.setAttribute(`position`,e.getAttribute(`position`)),t&&n.setAttribute(`uv`,e.getAttribute(`uv`)),n.setIndex(ti(e).index),n});return n.length?se(n):null}var ai=new n,oi=new b,si=new b,ci=new b,li=new b,ui=new b,di=new k,fi=new k,pi=new k,mi=new k,hi=class{group=new O;placements=[];byName=new Map;paintOf=new Map;last=new k(1/0,0,0);cullScale=1;shadowRange=We.defaultMaxFar+U.propShadow.margin;moving=[];constructor(e,t,n,r=[]){this.group.name=`props`;let i=new Map,a=[],o={...e.props};for(let e of r)et[e]&&(o[e]=[...o[e]??[],[0,0,-50,0,1]]);for(let[e,r]of Object.entries(o)){let o=et[e];if(!o)continue;let s=n[e]??{levels:[e],distances:[0],cull:1/0,tris:[],authored:!1},c=o.cull!==`small`,l=new Map;s.levels.forEach((e,n)=>{let r=new Map;for(let n of t.get(e)??[])r.set(n.material,[...r.get(n.material)??[],ti(n.geometry)]);for(let[e,t]of r){let r=t.length===1?t[0]:se(t);if(!r)continue;let a=`${e.uuid}|${ni(r)}|${c}`;i.has(a)||i.set(a,{key:a,material:e,cast:c,geos:[]}),i.get(a).geos.push(r);let o=l.get(a)??s.levels.map(()=>null);o[n]=r,l.set(a,o)}});let u=[];if(c){let n=Math.min(1,s.levels.length-1),r=e.startsWith(`tree_`)?n:s.levels.length-1;for(let e of[!1,!0]){let i=[n,r].map(n=>ii(t.get(s.levels[n])??[],e));i[0]&&i[1]&&u.push({leafy:e,geos:[i[0],r===n?i[0]:i[1]]})}}a.push({name:e,chain:s,list:r,batches:l,shadows:u})}let s=new Map,c=new Map;for(let e of i.values()){let t=a.reduce((t,n)=>t+(n.batches.has(e.key)?n.list.length:0),0),n=e.geos.reduce((e,t)=>e+t.attributes.position.count,0),r=e.geos.reduce((e,t)=>e+t.index.count,0),i=new ie(t,n,r,ye(e.material));i.name=`props_${e.material.name}${e.cast?``:`_small`}`,i.castShadow=!1,i.receiveShadow=!0,i.sortObjects=!1;for(let t of e.geos)c.set(t,i.addGeometry(t));s.set(e.key,i),this.group.add(i)}let l=[!1,!0].map(e=>{let n=a.flatMap(t=>t.shadows.filter(t=>t.leafy===e).map(e=>({n:t.list.length,geos:new Set(e.geos)})));if(!n.length)return null;let r=n.flatMap(e=>[...e.geos]),i=[...t.values()].flat().find(e=>ri(e.material))?.material,o=new ie(n.reduce((e,t)=>e+t.n,0),r.reduce((e,t)=>e+t.attributes.position.count,0),r.reduce((e,t)=>e+t.index.count,0),e?i:xe);o.name=`props_shadow_${e?`leaves`:`solid`}`,o.layers.set(3),o.castShadow=!0,o.sortObjects=!1;for(let e of r)c.set(e,o.addGeometry(e));return this.group.add(o),o}),u=new b;for(let{name:e,chain:t,list:n,batches:r,shadows:i}of a){let a=U.paint[e];for(let[o,[d,f,p,m,h]]of n.entries()){u.compose(new k(d,p,-f),Yr.setFromAxisAngle(Zr,m),Xr.set(h,h,h));let n=[];for(let[e,t]of r){let r=s.get(e),i=t.map(e=>e?c.get(e):-1),l=i.find(e=>e>=0),d=r.addInstance(l);r.setMatrixAt(d,u),r.setVisibleAt(d,!1),a&&r.material.name===`props_atlas`&&r.setColorAt(d,Qr.setRGB(...a[o*5%a.length],T)),n.push({mesh:r,inst:d,geo:i})}let g=i.map(e=>{let t=l[+!!e.leafy],n=[c.get(e.geos[0]),c.get(e.geos[1])],r=t.addInstance(n[0]);return t.setMatrixAt(r,u),t.setVisibleAt(r,!1),{mesh:t,inst:r,geo:n}}),_={pos:new k(d,p,-f),near:t.distances,cull:t.cull,level:-2,entries:n,shadows:g,shadowLevel:-1,home:u.clone()};this.placements.push(_),this.byName.has(e)||this.byName.set(e,[]),this.byName.get(e)[o]=_}}let d=new Map;for(let t of r){let n=d.get(t)??e.props?.[t]?.length??0,r=this.byName.get(t)?.[n];r&&(this.moving.push(r),this.movingNames.push(t)),d.set(t,n+1)}}movingNames=[];moverOf(e,t){let n=0;for(let r=0;r<this.movingNames.length;r++)if(this.movingNames[r]===e&&n++===t)return r;return-1}move(e,t,n,r,i){let a=this.moving[e];if(a&&(a.pos.set(t,n,r),oi.compose(a.pos,Yr.setFromAxisAngle(Zr,i),Xr.set(1,1,1)),this.select(a,this.last),!(a.level<0&&a.shadowLevel<0))){for(let e of a.entries)e.mesh.setMatrixAt(e.inst,oi);for(let e of a.shadows)e.mesh.setMatrixAt(e.inst,oi)}}raycast(e,t,n){let r=n,i=!1,a=!1,o=new k;for(let n of this.placements){if(n.gone)continue;let s=n.pos.x-e.x,c=n.pos.z-e.z;if(!(s*s+c*c>90))for(let s of n.entries){if(ri(s.mesh.material)||s.geo[0]<0)continue;s.mesh.getMatrixAt(s.inst,oi),ai.origin.copy(e),ai.direction.copy(t),ai.applyMatrix4(ui.copy(oi).invert());let n=ai.direction.length(),{start:c,count:l}=s.mesh.getGeometryRangeAt(s.geo[0]),u=s.mesh.geometry.index,d=s.mesh.geometry.getAttribute(`position`);for(let e=c;e<c+l;e+=3){if(di.fromBufferAttribute(d,u.getX(e)),fi.fromBufferAttribute(d,u.getX(e+1)),pi.fromBufferAttribute(d,u.getX(e+2)),!ai.intersectTriangle(di,fi,pi,!1,mi))continue;let t=mi.distanceTo(ai.origin)/n;if(t>=r)continue;r=t,i=!0;let c=s.mesh.geometry.getAttribute(`uv`);a=s.mesh.material.name===`props_atlas`&&!!c&&Pr(c.getX(u.getX(e)),c.getY(u.getX(e))),o.copy(fi.sub(di).cross(pi.sub(di))).transformDirection(oi)}}}return i?(o.dot(t)>0&&o.negate(),{point:e.clone().addScaledVector(t,r),normal:o,glass:a}):null}rocking=new Map;rock(e,t,n,r){let i=this.byName.get(e)?.[t];if(!i)return;let a=this.rocking.get(i);a||(a={base:i.entries.map(e=>e.mesh.getMatrixAt(e.inst,new b)),shadowBase:i.shadows.map(e=>e.mesh.getMatrixAt(e.inst,new b)),axis:new k(1,0,0),a:0,w:0},this.rocking.set(i,a));let o=new k().crossVectors(Zr,n);o.lengthSq()<1e-6||(Math.abs(a.a)<.001&&Math.abs(a.w)<.01&&a.axis.copy(o.normalize()),a.w+=r*Math.sign(o.normalize().dot(a.axis)||1))}stepRock(e){for(let[t,n]of this.rocking){n.w+=(-160*n.a-7*n.w)*e,n.a=A.clamp(n.a+n.w*e,-.06,.06);let r=Math.abs(n.a)<2e-4&&Math.abs(n.w)<.002;oi.makeTranslation(t.pos.x,t.pos.y,t.pos.z).multiply(si.makeRotationAxis(n.axis,r?0:n.a)).multiply(ci.makeTranslation(-t.pos.x,-t.pos.y,-t.pos.z)),t.entries.forEach((e,t)=>e.mesh.setMatrixAt(e.inst,li.multiplyMatrices(oi,n.base[t]))),t.shadows.forEach((e,t)=>e.mesh.setMatrixAt(e.inst,li.multiplyMatrices(oi,n.shadowBase[t]))),r&&this.rocking.delete(t)}}burn(e,t,n){let r=this.byName.get(e)?.[t];if(r){for(let e of r.entries){let t=e.mesh.material.name;if(t===`lamp_glow`&&(e.off=n),t===`props_atlas`){if(n&&!this.paintOf.has(e)){let t=new v(1,1,1);e.mesh._colorsTexture&&e.mesh.getColorAt(e.inst,t),this.paintOf.set(e,t),e.mesh.setColorAt(e.inst,Qr.setRGB(0,0,0))}else!n&&this.paintOf.has(e)&&(e.mesh.setColorAt(e.inst,this.paintOf.get(e)),this.paintOf.delete(e))}}for(let e of r.entries)e.mesh.setVisibleAt(e.inst,!e.off&&r.level>=0&&e.geo[r.level]>=0)}}get moverCount(){return this.moving.length}pose(e,t,n){let r=this.byName.get(e)?.[t];if(!r)return;this.rocking.delete(r);let i=n??r.home;r.pos.setFromMatrixPosition(i);for(let e of r.entries)e.mesh.setMatrixAt(e.inst,i);for(let e of r.shadows)e.mesh.setMatrixAt(e.inst,i);this.select(r,this.last)}homeOf(e,t){return this.byName.get(e)?.[t]?.home}hide(e,t,n){let r=this.byName.get(e)?.[t];r&&!!r.gone!==n&&(r.gone=n,r.level=-2,r.shadowLevel=-2,this.select(r,this.last))}get instanceCount(){return this.placements.length}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<U.propRefreshDistance**2)return!1;this.last.copy(e);for(let t of this.placements)this.select(t,e);return!0}select(e,t){let n=e.pos.distanceTo(t),r=-1;if(n<e.cull*this.cullScale&&!e.gone){for(let t=e.near.length-1;t>=0;t--)if(n>=e.near[t]){r=t;break}}let i=n>this.shadowRange||e.gone?-1:n<U.propShadow.near?0:1;if(i!==e.shadowLevel){e.shadowLevel=i;for(let t of e.shadows)i!==-1&&t.mesh.setGeometryIdAt(t.inst,t.geo[i]),t.mesh.setVisibleAt(t.inst,i>=0)}if(r!==e.level){e.level=r;for(let t of e.entries){let e=r>=0?t.geo[r]:-1;e>=0&&t.mesh.setGeometryIdAt(t.inst,e),t.mesh.setVisibleAt(t.inst,e>=0&&!t.off)}}}},gi=class{scene;renderer;lib;meta;sun=new _;hemi=new e;lamps=null;preset=`golden`;onApply;onEnvironment;shareEnvironment(e){this.onEnvironment=e,this.scene.environment&&e(this.scene.environment,this.scene.environmentIntensity)}sky=new Be;weather;skyLight;skyData=null;horizon=new v;lightDue=0;cameraFar=1/0;onParticleLight;shareParticleLight(e){this.onParticleLight=e,this.applyLamps()}constructor(e,t,n,r,i){this.scene=e,this.renderer=t,this.lib=n,this.meta=r,this.weather=new kt(t,e,this.sky,i),this.skyLight=new Ie(t);let a=U.shadow;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(a.mapSize,a.mapSize);let o=this.sun.shadow.camera;o.left=o.bottom=-a.halfExtent,o.right=o.top=a.halfExtent,o.near=1,o.far=a.far,this.sun.shadow.bias=a.bias,this.sun.shadow.normalBias=a.normalBias,this.sun.shadow.camera.layers.enable(3),e.add(this.sun,this.sun.target,this.hemi,this.sky.mesh)}cascades=null;useCascades(e,t){this.cascades?.dispose(),this.cascades=null,this.sun.visible=!t,t?(this.cascades=new Se(this.scene,e,t,this.sunDir(),e=>this.lamps?.patch(e)),this.apply(this.preset)):(this.sun.visible=!0,this.sun.castShadow=!1)}prepare(){this.cascades?this.cascades.prepare(this.scene):this.lamps?.patchAll(this.scene)}update(){this.cascades||this.prepare(),this.cascades?.update(this.scene)}useLamps(e){let t=[];for(let[e,n]of Object.entries(W.props))for(let[r,i,a,o]of this.meta.props?.[e]??[])t.push({x:r+Math.cos(o)*n.arm,y:a+n.height,z:-(i+Math.sin(o)*n.arm),power:n.power});for(let[e,n,r,i,a]of this.meta.plazaLamps??[])t.push({x:e,y:r,z:-n,power:i,tint:a});t.length&&(this.lamps=new zt(t,e)),this.applyLamps()}applyLamps(){let e=Ae[this.preset],t=new v().setRGB(...e.lamps.color,T).multiplyScalar(e.lamps.intensity);this.lamps?.setColor(t);let n=this.weather.look,r=new v(...e.sky.lightTint).multiplyScalar(e.sky.environment*n.light),i=new v().setRGB(...e.sun.color,T).multiplyScalar(e.sun.intensity*n.sun/Math.PI);this.onParticleLight?.(this.sunDir(),i,r,t.multiplyScalar(1/Math.PI))}warmOther(e){this.lamps?.withOther(e),Re(this.renderer,this.preset===`golden`?`night`:`golden`).then(e=>this.renderer.initTexture(e.dome),()=>void 0)}lampAt(e){return this.lamps?.at(e)??0}patchLamps(e){this.lamps?.patchAll(e)}sunDir(e=new k){let t=Ae[this.preset],n=t.sun.azimuthDeg*Math.PI/180,r=t.sun.elevationDeg*Math.PI/180;return e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}focus(e){let t=this.sunDir();this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(t,U.shadow.far/2),this.sun.target.updateMatrixWorld()}async applySky(e,t=Ae[e]){let n=await Re(this.renderer,e);if(this.preset!==e)return;let r=new v(...t.sky.tint).multiplyScalar(t.sky.background);this.skyData=n,this.horizon.copy(n.horizon).multiply(r),this.scene.background=new v;let i=new v().setRGB(...t.sun.color,T).multiplyScalar(t.sun.intensity*Ve.sunDiscStrength);this.sky.set(n,r,this.sunDir(),i,t.heavens.stars>0),this.weather.horizon.copy(this.horizon),this.weather.setPreset(e,this.sunDir()),this.lightDue=0,this.applyWeather(0),this.weather.settle(),this.onApply?.()}sunBase=new v;hemiBase=new v;dirNow=new k;roomDay=new v;applyWeather(e){let t=Ae[this.preset],n=this.weather.look,r=t.sun.intensity*n.sun;this.sunDir(this.dirNow),this.sun.intensity=r,this.cascades?.setLight(this.sunBase.setRGB(...t.sun.color,T),r,this.dirNow);let i=Math.max(n.flash.r,n.flash.g,n.flash.b);this.hemi.intensity=t.hemi.intensity*n.light+i,this.hemi.color.setRGB(...t.hemi.sky,T),i>0&&this.hemi.color.lerp(this.hemiBase.copy(n.flash).multiplyScalar(1/i),i/this.hemi.intensity);let a=this.skyData;if(!a)return;let o=this.scene.fog;o.color.copy(this.horizon).lerp(n.overcast,n.grey),this.sky.uniforms.uFog.value.copy(o.color),this.weather.horizon.copy(o.color),this.scene.background.copy(o.color);let s=Math.min(t.fog.far,this.cameraFar*Ve.fogFarFraction);o.near=A.lerp(t.fog.near,n.fogNear,n.fog),o.far=A.lerp(s,Math.min(s,n.fogFar),Math.sqrt(n.fog)),this.renderer.toneMappingExposure=t.exposure*n.exposure,Hn.value=t.wet,Vn.value=t.wet+(1-t.wet)*n.wet,this.scene.environmentIntensity=t.sky.environment*n.light,(this.lightDue-=e)>0||(this.lightDue=Ve.lightEvery,this.scene.environment=this.skyLight.bake(a,n.grey,n.tint,n.aurora),this.onEnvironment?.(this.scene.environment,this.scene.environmentIntensity),In(this.roomDay.setRGB(...t.sky.lightTint).multiplyScalar(t.sky.environment*n.light*t.rooms.day*A.lerp(1,.8,n.grey)),t.rooms.lamp,Math.max(t.rooms.lit,n.lit)),this.applyLamps())}apply(e){this.preset=e;let t=Ae[e],n=e=>new v().setRGB(...e,T);this.sun.color=n(t.sun.color),this.sun.intensity=t.sun.intensity,this.cascades?.setLight(this.sun.color,t.sun.intensity,this.sunDir()),this.hemi.color=n(t.hemi.sky),this.hemi.groundColor=n(t.hemi.ground),this.hemi.intensity=t.hemi.intensity,this.skyData=null;let r=n(t.sky.horizon);return this.scene.background=r.clone().lerp(n(t.sky.top),.35),this.scene.fog=new l(n(t.fog.color),t.fog.near,Math.min(t.fog.far,this.cameraFar*Ve.fogFarFraction)),this.applySky(e,t),this.renderer.toneMappingExposure=t.exposure,this.lib.setNight(t.emissive*U.nightWindowStrength),Hn.value=Vn.value=t.wet,In(new v(...t.sky.lightTint).multiplyScalar(t.sky.environment*t.rooms.day),t.rooms.lamp,t.rooms.lit),this.applyLamps(),this.focus(this.sun.target.position),this.onApply?.(),t}};function _i(e,t){let n=F.manifest.priority.spawnRadius,r=e=>Math.hypot(Math.max(e.minE-t[0],0,t[0]-e.maxE),Math.max(e.minN-t[1],0,t[1]-e.maxN)),i=[...e.zones].sort((e,t)=>r(e)-r(t));return{critical:i.filter((e,t)=>t===0||r(e)<=n).map(e=>e.name),rest:[...i.filter((e,t)=>!(t===0||r(e)<=n)).map(e=>e.name),`skyline`]}}function vi(e,t){let n=[(t.minE+t.maxE)/2,(t.minN+t.maxN)/2],r=1/0,i=n;for(let t of[`manhole`,`streetlight`,`taxi`,`auto`]){for(let[a,o,s]of e.props?.[t]??[]){let e=Math.hypot(a-n[0],o-n[1]);Math.abs(s)<.5&&e<r&&([r,i]=[e,[a,o]])}if(r<60)break}return[i[0],Ue.height,-i[1]]}async function yi(e,t,n,r={}){let i=await F.init(t);Wn.value=n.water?.[0]?.surface??-100;let o=r.focus??[n.spawns.A[0].p[0],n.spawns.A[0].p[1]],s=r.onStage??(()=>void 0),c=new O;c.name=`environment`;let{critical:l,rest:u}=_i(n,o),d=[...n.zones.map(e=>e.name),`skyline`],f=new Set,p=[],m=null,h=0,g={colour:new v,intensity:0},_=()=>{if(!m||h===0)return;let e=performance.now();if(e>=h){m.emissive.copy(g.colour),m.emissiveIntensity=g.intensity,h=0;return}let t=e/1e3,{hz:n,peak:r}=Qe.lightShow;m.emissive.setHSL(t*n%1,1,.55),m.emissiveIntensity=g.intensity*(1+(r-1)*(.5+.5*Math.sin(t*Math.PI*2*n*4)))},y=[],b=new tt(t),x=[],S=r.quality?.zoneFarDistance??He.farDistance,C=r.quality?.skylineImpostorDistance??He.skylineImpostorDistance,w=F.has(De(`pvs.json`))?await F.json(De(`pvs.json`)):null,T=e=>w?w.zones.indexOf(e):-1,E=null,D=e=>{let t=new O;t.name=`skyline`;let n=new ae().setFromObject(e),r=He.skylineBlock,i=[];for(let e=Math.floor(n.min.x/r)*r;e<n.max.x;e+=r)for(let t=Math.floor(n.min.z/r)*r;t<n.max.z;t+=r)i.push({box:new ae(new k(e,n.min.y,t),new k(e+r,n.max.y,t+r)),keep:(n,i)=>n>=e&&n<e+r&&i>=t&&i<t+r});let a=new Map,o=[];i.forEach((t,n)=>{for(let[r,i]of ut(e,t.keep))for(let e of i){let t=`${r.uuid}|${dt(e)}`;a.has(t)||a.set(t,{material:r,items:[]}),a.get(t).items.push({block:n,geo:e})}let r=lt(e,{reader:b,keep:t.keep});r&&o.push({block:n,geo:r})});let s=new Set([...o.map(e=>e.block),...[...a.values()].flatMap(e=>e.items.map(e=>e.block))]),c=new Map;for(let e of s){let t={box:i[e].box,near:[],far:null,state:-1};c.set(e,t),x.push(t)}for(let{material:e,items:n}of a.values()){let{mesh:r,ids:i}=ft(n.map(e=>e.geo),ye(e),`skyline_${e.name}`);n.forEach((e,t)=>c.get(e.block).near.push({mesh:r,id:i[t]})),t.add(r)}if(o.length){let{mesh:e,ids:n}=ft(o.map(e=>e.geo),ye(it),`skyline_far`);o.forEach((t,r)=>c.get(t.block).far={mesh:e,id:n[r]}),t.add(e)}return t.traverse(e=>{e.castShadow=!1,e.receiveShadow=!0}),E=t,t},ee=new k,ne=e=>{let t=-1;if(w){let n=Math.floor((e.x-w.minE)/w.cell),r=Math.floor((-e.z-w.minN)/w.cell);if(n>=0&&n<w.cols&&r>=0&&r<w.rows){let i=r*w.cols+n;t=e.y<w.undergroundBelow&&w.under[i]?w.under[i]:w.cells[i]}}let n=e=>e<0||!!(t&1<<e);for(let t of y){let r=n(t.bit),i=t.box.distanceToPoint(ee.set(e.x,Math.min(Math.max(e.y,t.box.min.y),t.box.max.y),e.z)),a=!!t.far&&i>S,o=r&&re!==`photoreal`;t.full.visible=o&&!a,M.setVisible(t.name,t.full.visible),t.far&&(t.far.visible=o&&a)}A&&(A.visible=n(T(`gate`))),E&&(E.visible=re===`osm`&&n(T(`skyline`)));for(let t of x){let n=+(t.box.distanceToPoint(e)<C);if(n!==t.state){t.state=n;for(let e of t.near)e.mesh.setVisibleAt(e.id,n===1);t.far&&t.far.mesh.setVisibleAt(t.far.id,n===0)}}},A=null,re=`osm`,ie=()=>p.forEach(e=>e());s(`Materials`),F.prefetch([...l.map(e=>De(`${e}.glb`)),De(`gate.glb`),`map/props.glb`]);let j=await Jr.load(t,n,r.quality?.anisotropy,r.quality?.surfaceDetail);j.nightEmissive.add(it);let oe=new Ee(`static_shadow`);c.add(oe.mesh);let M=new or(t,n.zones.map(e=>e.name),e=>j.joinable(e),e=>j.joinedCopy(e));c.add(M.group);let N=r.quality?.grass.radius?new Kr(n,j.noise,j.groundMask&&{texture:j.groundMask.texture,rect:j.rect},r.quality.grass):null;N||(pt.uLawnFar.value=0);let se=async e=>{let t=De(`ao/ao_${e}.jpg`),[r,i]=await Promise.all([F.gltf(De(`${e}.glb`)),F.has(t)?F.texture(t):null]),o={scene:r.scene.clone(!0)};if(i&&(i.flipY=!1,i.channel=1,i.colorSpace=``),o.scene.traverse(t=>{let n=t;n.isMesh&&(n.material=j.forZone(n.material.name,e,i),n.matrixAutoUpdate=!1,n.updateMatrix(),n.castShadow=e!==`skyline`,n.receiveShadow=!0)}),o.scene.name=e,e===`skyline`)c.add(D(o.scene));else{c.add(o.scene),N?.addGround(o.scene),oe.add(we(o.scene,e));let t=null;try{t=i?new nt(b,i):null}catch{t=null}let r=lt(o.scene,{reader:b,ao:t}),s=r?new a(r,it):null;s&&(s.name=`${e}_far`,s.receiveShadow=!0,s.visible=!1,c.add(s)),M.addZone(e,o.scene,i);let l=n.zones.find(t=>t.name===e);y.push({name:e,full:o.scene,far:s,box:new ae(new k(l.minE,-10,-l.maxN),new k(l.maxE,200,-l.minN)),bit:T(e)})}f.add(e),ie()},ce=F.gltf(De(`gate.glb`)).then(e=>{let t={scene:e.scene.clone(!0)},n=new te;n.name=`gate`;let{nodes:r,distances:a}=i.lods.gate;r.forEach((e,r)=>{let i=t.scene.getObjectByName(e);i&&(i.traverse(e=>{let t=e;t.isMesh&&(t.material=j.get(t.material.name),t.castShadow=!0,t.receiveShadow=!0)}),n.addLevel(i,a[r]))}),c.add(n),A=n;let o=t.scene.getObjectByName(r[1])??t.scene.getObjectByName(r[0]),s=o?we(o,`gate`):null;n.traverse(e=>e.castShadow=!1),oe.add(s)}),P=new vn(n,Math.round(Ge.traffic.count*(r.quality?.trafficShare??1))),le=[...P.movers.map(e=>e.name),...[,,,].fill(`tow_truck`)],ue=F.gltf(`map/props.glb`).then(e=>new hi(n,ei(e.scene.clone(!0),j),i.lods.props,le));s(`Spawn zone`);let de=_n.load(j.facadeKit,r.quality?.facadeParts??H),[fe,pe]=await Promise.all([ue,de,ce,...l.map(se)]);c.add(fe.group,pe.mesh),N&&c.add(N.mesh),j.nightEmissive.add(pe.material),e.add(c);let I=new gi(e,t,j,n,r.quality?.sky);r.quality&&(I.cameraFar=r.quality.cameraFar,fe.cullScale=r.quality.propCullScale,fe.shadowRange=r.quality.shadows?r.quality.shadows.maxFar+U.propShadow.margin:0),I.useLamps(r.quality?.lampsPerSpot??W.perSpot);let me=ke().lighting&&ke().lighting in Ae?ke().lighting:Me;I.apply(me),await I.applySky(me);let he=new It(r.quality?.rain??3e3,I.lamps?.uniforms??null);e.add(he.group);let ge=(async()=>{let e=[...u];await Promise.all(Array.from({length:i.priority.streamConcurrency},async()=>{for(let t=e.shift();t;t=e.shift())await se(t)})),he.survey(t,oe.mesh.geometry,n),j.groundMask?.draw()})(),_e=`off`,L=new k,ve=new k(0,0,-1),be=new v,xe=new k,R=(e,t)=>(ne(e),pe.update(e,t&&Math.hypot(t.x,t.z)>.5?xe.set(t.x,0,t.z).normalize():null),fe.update(e)),Se=new Map(n.zones.map(e=>[e.name,vi(n,e)])),Ce=e=>e===c||e.name===`sky`||e.name===`stars`||!!e.isLight,Te=new Map,Oe=()=>{let e=I.weather.look;return[e.sun,e.light,e.grey,e.fog,e.aurora.g*2]},je={wait:0,frame:0,zone:``},Ne=r=>{let i=j.probes,a=Ue.refresh;if(!i||_e!==`done`)return;if(i.busy){++je.frame%a.frames===0&&i.step(t,e,Ce);return}if((je.wait-=r)>0)return;je.wait=1;let o=n.zones.find(e=>L.x>=e.minE&&L.x<=e.maxE&&-L.z>=e.minN&&-L.z<=e.maxN)?.name,s=o&&Te.get(o);if(!o||!s)return;let c=Oe();Math.max(...c.map((e,t)=>Math.abs(e-s[t])))<a.change||(Te.set(o,c),i.refresh(o,Se.get(o)),je.wait=a.every)},Pe=()=>{_e=`done`;for(let e of Se.keys())Te.set(e,Oe());let n=new k;j.probes.capture(t,e,Se,Ce,(e,t,r)=>void R(n.set(e,t,r))),R(L)},Fe=new bn(n);return Fe.setDay(I.preset===`golden`),c.add(An(Fe,kn(n))),I.onApply=()=>{Fe.setDay(I.preset===`golden`),_e===`done`&&(_e=`due`),ie()},{root:c,props:fe,lib:j,lighting:I,zones:d,loadedZones:f,streaming:ge,rain:he,grass:N,update:(e,t)=>(L.copy(e),t&&ve.copy(t),_e===`due`&&Pe(),_(),Gn(),Er(),pe.mesh.visible=re!==`photoreal`,R(e,t)),animate:e=>{I.weather.update(e),I.applyWeather(e),Ne(e),N?.update(L,ve,e);let t=I.weather.look;he.update(e,I.weather.state.rain,L,ve,be.copy(t.overcast).multiplyScalar(z.light).add(t.flash)),Fe.update(e,L),P.update(e,(e,t,n,r,i)=>fe.move(e,t,n,r,i))},scare:e=>Fe.scare(e,Ge.birds.shot),takeProbes:()=>{j.probes&&(_e=`due`)},onChange:e=>void p.push(e),setRenderMode:e=>{re=e},lightShow:(e=Qe.lightShow.seconds)=>{m??=j.base.get(`gate_led`)??null,m&&(h===0&&(g={colour:m.emissive.clone(),intensity:m.emissiveIntensity}),h=performance.now()+e*1e3)}}}var bi=class{camera;size;frame;marker;image=document.createElement(`canvas`);dirty=!0;viaTarget=!1;develop=null;constructor(e,t,n=260){let r=t.playArea;this.size=n;let i=r.maxE-r.minE,a=r.maxN-r.minN,o=Math.max(i,a)/2+10;this.camera=new u(-o,o,o,-o,1,2e3);let s=(r.minE+r.maxE)/2,c=(r.minN+r.maxN)/2;if(this.camera.position.set(s,800,-c),this.camera.up.set(0,0,-1),this.camera.lookAt(s,0,-c),this.camera.layers.enable(1),this.frame=Oe(`div`,{id:`minimap-frame`}),this.frame.setAttribute(`role`,`button`),this.frame.setAttribute(`aria-label`,`Open the map`),this.frame.style.width=this.frame.style.height=`${n}px`,this.marker=Oe(`div`),Object.assign(this.marker.style,{position:`absolute`,width:`0`,height:`0`,borderLeft:`6px solid transparent`,borderRight:`6px solid transparent`,borderBottom:`14px solid #f6e05e`,transformOrigin:`50% 60%`}),Object.assign(this.image.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`}),this.frame.appendChild(this.image),this.frame.appendChild(this.marker),t.gate){let e=Oe(`div`,{title:`Biswa Bangla Gate`});e.innerHTML=`<svg width="14" height="18" viewBox="0 0 14 18"><g fill="none" stroke="#fff" stroke-width="1.6" style="filter:drop-shadow(0 0 1.5px #000)"><ellipse cx="7" cy="5" rx="5.6" ry="3.4" transform="rotate(-12 7 5)"/><path d="M4 8.5 L6 17 M10 8.5 L8 17 M5 13 H9"/></g></svg>`,Object.assign(e.style,{position:`absolute`,lineHeight:`0`}),this.place(e,0,0),this.frame.appendChild(e)}e.appendChild(this.frame),this.frame.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onTap()})}onTap=()=>{};toPx(e,t){let n=this.camera,r=(e-(n.position.x+n.left))/(n.right-n.left),i=(n.position.z*-1+n.top-t)/(n.top-n.bottom);return[r*this.size,i*this.size]}place(e,t,n){let[r,i]=this.toPx(t,n);e.style.left=`${r-7}px`,e.style.top=`${i-9}px`}invalidate(){this.dirty=!0}render(e,t,n,r){if(this.dirty&&this.bake(e,t),n){this.marker.style.display=`block`;let[e,t]=this.toPx(n.x,-n.z);this.marker.style.left=`${e-6}px`,this.marker.style.top=`${t-8}px`,this.marker.style.transform=`rotate(${r??0}rad)`}else this.marker.style.display=`none`}bake(e,t){this.dirty=!1;let n=e.getPixelRatio(),r=e.domElement.clientHeight,a=Math.max(this.size,Math.min(900,e.domElement.clientWidth-20,r-20)),o=Math.round(a*n);this.image.width=this.image.height=o;let s=t.fog instanceof l?t.fog:null,c=s&&{near:s.near,far:s.far};s&&Object.assign(s,{near:1e6,far:2e6});let u=()=>{e.setScissorTest(!0),e.setViewport(9,9,a,a),e.setScissor(9,9,a,a)};if(this.viaTarget){let n=new i(o,o,{type:g}),r=e.getRenderTarget();e.setRenderTarget(n),e.clear(),e.render(t,this.camera),e.setRenderTarget(r),this.develop??=new Ye(new D({name:`minimap`,uniforms:{map:{value:null}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}));let{map:a}=this.develop.material.uniforms;a.value=n.texture,u(),this.develop.render(e),a.value=null,n.dispose()}else u(),e.render(t,this.camera);s&&Object.assign(s,c),e.setScissorTest(!1),e.setViewport(0,0,e.domElement.clientWidth,r);let d=e.domElement;this.image.getContext(`2d`).drawImage(d,Math.round(9*n),d.height-Math.round((9+a)*n),o,o,0,0,o,o)}};export{br as a,xr as c,yr as i,Sr as l,yi as n,gr as o,lr as r,_r as s,bi as t,et as u};