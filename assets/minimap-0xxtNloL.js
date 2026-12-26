import{$ as e,An as t,At as n,Ct as r,Dt as i,E as a,G as o,It as s,M as c,Mn as l,Mt as u,P as d,Pn as f,Q as p,R as m,S as h,Sr as g,St as _,Tt as v,U as y,Un as b,Ut as x,Vn as S,W as C,Wn as w,Xt as T,Z as E,_r as D,at as ee,b as O,br as k,bt as te,d as A,dt as j,f as ne,ft as re,gr as M,h as N,hr as ie,i as ae,lt as oe,m as P,nt as se,ot as ce,p as le,rt as ue,sr as de,t as F,tt as fe,ut as pe,wt as me,xr as he,xt as I,z as ge,zt as _e}from"./assets-CmUopkuE.js";import{v as ve}from"./index-Cjo2ctNI.js";import{A as ye,B as L,H as be,L as xe,M as Se,O as Ce,P as R,R as we,T as z,_ as Te,a as Ee,b as B,d as De,f as Oe,g as ke,h as Ae,j as je,k as V,m as Me,n as Ne,p as Pe,u as Fe,v as H,w as Ie,x as U,y as W}from"./graphics-C7YJP2Ge.js";import{c as Le,r as Re,s as ze}from"./overlay-B4ZGAFWb.js";import{a as Be,c as Ve,i as He,l as Ue,n as We,o as Ge,r as Ke,s as qe,t as Je}from"./sky-BXbHcOUG.js";import{C as Ye}from"./gameplay-Dj_5ZN7t.js";import{i as Xe}from"./combat-D1VwUtiO.js";import{n as Ze,o as Qe,r as $e,t as et}from"./weather-qddvcy97.js";import{a as tt,i as nt,n as rt,o as it,r as at,s as ot,t as st}from"./grass-OMUMM0kI.js";var ct=new Map([[Int8Array,[127,!0]],[Uint8Array,[255,!1]],[Int16Array,[32767,!0]],[Uint16Array,[65535,!1]]]);function lt(e){let t=e.count*e.itemSize,n=new Float32Array(t),r=e.array,i=ct.get(r.constructor);if(e.isInterleavedBufferAttribute||e.normalized&&!i||r.length<t)for(let t=0;t<e.count;t++)for(let r=0;r<e.itemSize;r++)n[t*e.itemSize+r]=e.getComponent(t,r);else if(e.normalized){let[e,a]=i;if(a)for(let i=0;i<t;i++)n[i]=Math.max(r[i]/e,-1);else for(let i=0;i<t;i++)n[i]=r[i]/e}else for(let e=0;e<t;e++)n[e]=r[e];return n}var ut={_comment:`Street props. Local frame: +x = forward/length, +y = left, +z = up, origin at the base centre. size = [length, width, height] m. colliders = [cx, cy, z0, sx, sy, sz] boxes in the local frame. cover: cover_low (crouch-height cover, < 1.7 m) | cover_high | null. Blender builds each model from these sizes (blender/scripts/props_kit.py); build_map.py places instances and adds the colliders.`,lodCullDistance:{small:120,medium:260,large:600},props:{tree_rain:{size:[12,12,10],colliders:[[0,0,0,.7,.7,3.5]],cover:null,cull:`large`},tree_gulmohar:{size:[9,9,8],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_neem:{size:[6,6,10],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_palm:{size:[5,5,9],colliders:[[0,0,0,.45,.45,6]],cover:null,cull:`large`},shrub:{size:[1.6,1.6,1.1],colliders:[],cover:null,cull:`small`},streetlight:{size:[2.4,.4,9],colliders:[[0,0,0,.3,.3,9]],cover:null,cull:`medium`},signal:{size:[.8,.4,4.6],colliders:[[0,0,0,.25,.25,4.6]],cover:null,cull:`medium`},railing:{size:[2.5,.1,1],colliders:[[0,0,0,2.5,.12,1]],cover:null,cull:`small`},bus_shelter:{size:[6,2,2.8],colliders:[[0,-.85,0,6,.25,2.5],[0,0,2.6,6,2,.2]],cover:`cover_high`,cull:`medium`},taxi:{size:[4.3,1.7,1.5],colliders:[[0,0,0,4.3,1.7,1.04],[-.22,0,1.04,2.3,1.42,.46]],cover:`cover_low`,cull:`medium`},car:{size:[4,1.7,1.5],colliders:[[0,0,0,4,1.7,.98],[-.42,0,.98,2.6,1.46,.52]],cover:`cover_low`,cull:`medium`},auto:{size:[2.7,1.4,1.75],colliders:[[0,0,0,2.7,1.4,1.75]],cover:`cover_high`,cull:`medium`},erickshaw:{size:[2.8,1.1,1.85],colliders:[[0,0,0,2.8,1.1,1.85]],cover:`cover_high`,cull:`medium`},bus:{size:[11.5,2.5,3.2],colliders:[[0,0,0,11.5,2.5,3.2]],cover:`cover_high`,cull:`large`},tow_truck:{size:[6.8,2.3,2.9],colliders:[],cover:null,cull:`large`,_note:`The Municipal Corporation's recovery truck (client/src/gameplay/towTruck.ts): never placed on a map, only driven in to fetch wrecks; no collider.`},barricade:{size:[2,.5,1.1],colliders:[[0,0,0,2,.5,1.1]],cover:`cover_low`,cull:`small`},shop_a:{size:[6,3.22,3.75],colliders:[[-2.89,-1.5,0,.22,.22,3.2],[2.89,-1.5,0,.22,.22,3.2],[-2.89,1.5,0,.22,.22,3.2],[2.89,1.5,0,.22,.22,3.2],[.2,1.52,0,.3,.18,2.5],[0,1.52,2.5,6,.18,.72],[0,0,3.22,6.3,3.52,.18]],cover:`cover_high`,cull:`large`,_note:`One-room roadside shop, front towards +y: only its frame (corner posts, the pier between the two bays, lintel, roof, signboard). The panels that fill it are props of their own that break off one by one when shot (gameplay.json vehicles.breakable): shop_wall x4, shop_shutter, shop_counter, shop_shelf, shop_awning_*. props_place.py SHOP_PARTS says where each stands in the frame; shop_b and shop_c are the frame in other colours.`},shop_b:{size:[6,3.22,3.75],colliders:[[-2.89,-1.5,0,.22,.22,3.2],[2.89,-1.5,0,.22,.22,3.2],[-2.89,1.5,0,.22,.22,3.2],[2.89,1.5,0,.22,.22,3.2],[.2,1.52,0,.3,.18,2.5],[0,1.52,2.5,6,.18,.72],[0,0,3.22,6.3,3.52,.18]],cover:`cover_high`,cull:`large`},shop_c:{size:[6,3.22,3.75],colliders:[[-2.89,-1.5,0,.22,.22,3.2],[2.89,-1.5,0,.22,.22,3.2],[-2.89,1.5,0,.22,.22,3.2],[2.89,1.5,0,.22,.22,3.2],[.2,1.52,0,.3,.18,2.5],[0,1.52,2.5,6,.18,.72],[0,0,3.22,6.3,3.52,.18]],cover:`cover_high`,cull:`large`},shop_wall:{size:[2.78,.18,3.2],colliders:[[0,0,0,2.78,.18,3.2]],cover:null,cull:`large`,_note:`A wall panel between two posts of a shop: two make the back, one each side.`},shop_shutter:{size:[2.83,.1,2.48],colliders:[[0,0,0,2.83,.1,2.48]],cover:null,cull:`large`},shop_counter:{size:[2.4,.6,1.36],colliders:[[0,0,0,2.4,.56,.98]],cover:null,cull:`medium`},shop_shelf:{size:[2.3,.36,2.1],colliders:[[0,0,0,2.3,.34,2.1]],cover:null,cull:`small`},shop_awning_a:{size:[6,1.25,.5],colliders:[[0,0,.14,6,1.2,.2]],cover:null,cull:`large`},shop_awning_b:{size:[6,1.25,.5],colliders:[[0,0,.14,6,1.2,.2]],cover:null,cull:`large`},shop_awning_c:{size:[6,1.25,.5],colliders:[[0,0,.14,6,1.2,.2]],cover:null,cull:`large`},tea_stall:{size:[2.6,1.8,2.5],colliders:[[0,0,0,2.6,1.8,2.3]],cover:`cover_high`,cull:`medium`},food_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_tree:{size:[4.8,4.8,9],colliders:[[0,0,0,3,3,1.6],[0,0,1.6,2.4,2.4,1.6],[0,0,3.2,1.6,1.6,1.8]],cover:null,cull:`large`},fairy_tree:{size:[3.2,3.2,6],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`medium`},xmas_star:{size:[1.4,.3,6.5],colliders:[[0,0,0,.25,.25,6.5]],cover:null,cull:`medium`},gift_stack:{size:[1.9,1.3,1.3],colliders:[[0,0,0,1.9,1.2,1.2]],cover:`cover_low`,cull:`medium`},santa_cutout:{size:[1.3,.8,2.3],colliders:[[0,0,0,1.1,.25,1.2]],cover:`cover_low`,cull:`small`},cake_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_giant_tree:{size:[8,8,16],colliders:[[0,0,0,5,5,2.6],[0,0,2.6,4.2,4.2,2.4],[0,0,5,3,3,3],[0,0,8,1.8,1.8,4]],cover:`cover_high`,cull:`large`},sleigh_santa:{size:[3.4,1.5,2.3],colliders:[[-.15,0,0,2.6,1.4,1.2]],cover:`cover_low`,cull:`medium`},reindeer_gold:{size:[1.9,.7,2.3],colliders:[[0,0,0,1.4,.5,1.4]],cover:`cover_low`,cull:`medium`},fairy_figure:{size:[1.3,1,2.5],colliders:[[0,0,0,.9,.9,2.2]],cover:`cover_high`,cull:`medium`},mary_figure:{size:[.9,.9,2.4],colliders:[[0,0,0,.8,.8,2.2]],cover:`cover_high`,cull:`medium`},nativity_crib:{size:[5,3,3.6],colliders:[[0,-1.36,0,5,.2,2.3],[-2.4,0,0,.2,3,2.3],[2.4,0,0,.2,3,2.3],[0,.1,0,.9,.5,.7]],cover:`cover_high`,cull:`large`},xmas_stage:{size:[10,5,5.6],colliders:[[0,0,0,8.4,5,.95],[-4.4,0,0,.28,1.6,.68],[-4.66,0,0,.28,1.6,.45],[-4.92,0,0,.28,1.6,.23],[4.4,0,0,.28,1.6,.68],[4.66,0,0,.28,1.6,.45],[4.92,0,0,.28,1.6,.23],[0,-2.26,.95,7.6,.12,3.3],[-3.45,1.9,.95,.7,.6,1.42],[3.45,1.9,.95,.7,.6,1.42]],cover:`cover_high`,cull:`large`},xmas_boot:{size:[2.6,1.3,3.2],colliders:[[.1,0,0,2.3,1.2,1.1],[-.35,0,1.1,1.3,1.2,2.1]],cover:`cover_high`,cull:`medium`},park_gate:{size:[8,5,6],colliders:[[-3.7,-2.2,0,.5,.5,5],[3.7,-2.2,0,.5,.5,5],[-3.7,2.2,0,.5,.5,5],[3.7,2.2,0,.5,.5,5]],cover:null,cull:`large`},cap_seller:{size:[1,1.2,2.4],colliders:[[0,.2,0,.9,.9,1]],cover:`cover_low`,cull:`medium`},park_bench:{size:[1.8,.6,.9],colliders:[[0,0,0,1.8,.6,.6]],cover:`cover_low`,cull:`small`},street_sign_v1:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`medium`},street_sign_v2:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`medium`},hand_cart:{size:[2.4,1.1,1],colliders:[[0,0,0,2.4,1.1,1]],cover:`cover_low`,cull:`small`},bicycle:{size:[1.7,.5,1],colliders:[[0,0,0,1.7,.3,.95]],cover:null,cull:`small`},hoarding_a:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_b:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_c:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_d:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},street_sign:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},scooter:{size:[1.85,.62,1.15],colliders:[[0,0,0,1.7,.45,1]],cover:`cover_low`,cull:`small`},rickshaw:{size:[2.3,1,1.75],colliders:[[-.45,0,0,1.3,.95,1.4],[.75,0,0,1.1,.4,.95]],cover:`cover_low`,cull:`medium`},hand_rickshaw:{size:[2.65,1.2,2.1],colliders:[[-.74,0,0,1.05,1.16,1.3],[-.62,0,1.3,.9,.74,.75],[-.04,0,0,.4,.7,.6],[.72,0,0,1.15,.66,.3]],cover:`cover_low`,cull:`medium`},crates:{size:[1.5,.75,.95],colliders:[[.05,0,0,1.5,.7,.8]],cover:`cover_low`,cull:`small`},trash_heap:{size:[1.9,1.2,1.1],colliders:[[-.3,0,0,1,.8,1],[.55,0,0,.7,.8,.45]],cover:`cover_low`,cull:`small`},fruit_cart:{size:[2.2,1.1,2.3],colliders:[[0,0,0,2.2,1.05,1]],cover:`cover_low`,cull:`medium`},planter:{size:[2.2,.8,1.2],colliders:[[0,0,0,2.25,.85,.95]],cover:`cover_low`,cull:`small`},power_pole:{size:[1.5,.3,8.4],colliders:[[0,0,0,.26,.24,8.4]],cover:null,cull:`medium`},drain:{size:[.75,.42,.02],colliders:[],cover:null,cull:`small`},manhole:{size:[.9,.9,.02],colliders:[],cover:null,cull:`small`},water_tank:{size:[1.3,1.3,1.6],colliders:[[0,0,0,1.25,1.25,1.5]],cover:null,cull:`medium`},stair_room:{size:[3.2,3.2,2.7],colliders:[[0,0,0,3.3,3.3,2.7]],cover:null,cull:`medium`}}},dt=ut.props;ut.lodCullDistance;var ft=class{r;scene=new b;cam=new s(-1,1,1,-1,0,1);mat=new me({toneMapped:!1});cache=new Map;constructor(e){this.r=e,this.scene.add(new r(new _e(2,2),this.mat))}pixels(e,t){let n=new g(t,t),r=e.channel;e.channel=0,this.mat.map=e,this.mat.needsUpdate=!0;let i=this.r.getRenderTarget();this.r.setRenderTarget(n),this.r.render(this.scene,this.cam);let a=new Uint8Array(t*t*4);return this.r.readRenderTargetPixels(n,0,0,t,t,a),this.r.setRenderTarget(i),n.dispose(),e.channel=r,a}average(e){if(!e)return null;let t=this.cache.get(e.uuid);if(!t){let n=this.pixels(e,1);t=new h(n[0]/255,n[1]/255,n[2]/255),this.cache.set(e.uuid,t)}return t}},pt=class{size;data;constructor(e,t,n=256){this.size=n,this.data=e.pixels(t,n)}sample(e,t){let n=this.size,r=Math.min(n-1,Math.max(0,Math.floor(e*n))),i=Math.min(n-1,Math.max(0,Math.floor(t*n)));return this.data[(i*n+r)*4]/255}};function mt(e,t,n=!1){let r=(t.average(e.map)??new h(1,1,1)).clone().multiply(e.color),i=e.emissiveMap?(t.average(e.emissiveMap)??new h(0,0,0)).clone():new h(0,0,0);return!e.emissiveMap&&n&&i.copy(e.emissive).multiplyScalar(e.emissiveIntensity),{albedo:r,emissive:i}}var ht=new n({name:`far_merged`,vertexColors:!0,roughness:.92,metalness:0,emissive:0xffffff,emissiveIntensity:0});ht.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 emis;
varying vec3 vEmis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEmis = emis;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEmis;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vEmis;`)},ht.customProgramCacheKey=()=>`far_merged`;var gt=ht.clone();gt.name=`glow_merged`,gt.roughness=.45,gt.emissiveIntensity=1,gt.onBeforeCompile=ht.onBeforeCompile,gt.customProgramCacheKey=ht.customProgramCacheKey;var _t=new M,vt=new h,yt=new I;function bt(e,t){return Dt(e,t,t.keep?(e,n)=>t.keep(e,n)?0:-1:()=>0).get(0)??null}function*xt(e,t,n){e.updateMatrixWorld(!0);let r=new Map,i=[new M,new M,new M],a=[];e.traverse(e=>void a.push(e));for(let e of a){let a=e;if(!a.isMesh||a.isInstancedMesh||a.layers.mask!==1)continue;let o=a.material;if(!o.isMeshStandardMaterial||o.transparent||o.visible===!1||t.skip?.(o))continue;let s=mt(o,t.reader,t.glow),c=a.geometry,l=lt(c.getAttribute(`position`)),u=c.getAttribute(`normal`)&&lt(c.getAttribute(`normal`)),d=t.ao&&c.getAttribute(`uv1`)?lt(c.getAttribute(`uv1`)):null,f=d?c.getAttribute(`uv1`).itemSize:2,p=c.index?.array,m=p?p.length:l.length/3;yt.getNormalMatrix(a.matrixWorld);for(let e=0;e<m;e+=3){for(let t=0;t<3;t++)i[t].fromArray(l,(p?p[e+t]:e+t)*3).applyMatrix4(a.matrixWorld);let o=n((i[0].x+i[1].x+i[2].x)/3,(i[0].z+i[1].z+i[2].z)/3);if(o<0)continue;let c=r.get(o);c||r.set(o,c={pos:[],nrm:[],col:[],emi:[]});let{pos:m,nrm:h,col:g,emi:_}=c;for(let n=0;n<3;n++){let r=p?p[e+n]:e+n;m.push(i[n].x,i[n].y,i[n].z),u?_t.fromArray(u,r*3).applyMatrix3(yt).normalize():_t.set(0,1,0),h.push(_t.x,_t.y,_t.z);let a=t.ao&&d?t.ao.sample(d[r*f],d[r*f+1]):1;vt.copy(s.albedo).multiplyScalar(.35+.65*a),g.push(vt.r,vt.g,vt.b),_.push(s.emissive.r,s.emissive.g,s.emissive.b)}}yield}let o=new Map;for(let[e,{pos:t,nrm:n,col:i,emi:a}]of r){let r=new N;r.setAttribute(`position`,new P(new Float32Array(t),3)),r.setAttribute(`normal`,new P(new Float32Array(n),3)),r.setAttribute(`color`,new P(new Float32Array(i),3)),r.setAttribute(`emis`,new P(new Float32Array(a),3)),r.computeBoundingSphere(),r.computeBoundingBox(),o.set(e,r)}return o}function*St(e,t){e.updateMatrixWorld(!0);let n=new Map,r=new M,i=[];e.traverse(e=>void i.push(e));for(let e of i){let i=e;if(!i.isMesh)continue;let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let e of[`position`,`normal`,`tangent`]){let t=a.getAttribute(e);!t||t.array instanceof Float32Array&&!t.normalized||a.setAttribute(e,new P(lt(t),t.itemSize))}a.applyMatrix4(i.matrixWorld);let o=a.getAttribute(`position`),s=new Map;for(let e=0;e<o.count;e+=3){r.fromBufferAttribute(o,e).add(_t.fromBufferAttribute(o,e+1)).add(_t.fromBufferAttribute(o,e+2)).divideScalar(3);let n=t(r.x,r.z);if(n<0)continue;let i=s.get(n);i?i.push(e):s.set(n,[e])}for(let[e,t]of s){let r=new N;for(let[e,n]of Object.entries(a.attributes)){let i=new Float32Array(t.length*3*n.itemSize),a=0,o=n.array,s=n.itemSize;if(o instanceof Float32Array&&!n.isInterleavedBufferAttribute)for(let e of t)i.set(o.subarray(e*s,(e+3)*s),a),a+=3*s;else for(let e of t)for(let t=0;t<3;t++)for(let r=0;r<s;r++)i[a++]=n.getComponent(e+t,r);r.setAttribute(e,new P(i,n.itemSize,n.normalized))}let o=n.get(e);o||n.set(e,o=new Map);let s=o.get(i.material)??[];s.push(r),o.set(i.material,s)}yield}return n}var Ct=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`);function wt(e,t,n){let r=e.reduce((e,t)=>e+t.attributes.position.count,0),i=new A(e.length,r,0,t);return i.name=n,i.sortObjects=!1,{mesh:i,ids:e.map(e=>i.addInstance(i.addGeometry(e)))}}function Tt(e){for(;;){let t=e.next();if(t.done)return t.value}}async function Et(e,t){for(;;){let n=e.next();if(n.done)return n.value;await t()}}function Dt(e,t,n){return Tt(xt(e,t,n))}var Ot=()=>({sun:1,light:1,grey:0,overcast:new h,tint:new h(1,1,1),aurora:new h(0,0,0),fog:0,fogNear:xe.fogNear,fogFar:xe.fogFar[0],exposure:1,wet:0,lit:0,flash:new h(0,0,0)}),G=(e,t,n)=>e+(t-e)*n,kt=(e,t)=>G(e[0],e[1],t),At=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function jt(e=new URLSearchParams(location.search)){let t=e.get(`weather`);return t===`aurora`?{kind:`clear`,aurora:!0,hold:!0}:t&&$e.includes(t)?{kind:t,aurora:!1,hold:!0}:null}var Mt=class{dome;state=Ze();look=Ot();reducedFlash=!1;timeline=null;seed=0;override=null;time=0;clock=null;clouds;aurora;stars;sunDir=new M(0,1,0);windDir=new ie;preset;night=!1;share=1;shown=0;onThunder;constructor(e,t,n,r=ve.medium.sky){this.dome=n,this.clouds=new Ge(e,r,this.sunDir),this.aurora=new Be(e,r);let i=n.uniforms;Object.assign(i,this.clouds.uniforms,this.aurora.uniforms),i.uNoise.value=qe(e),this.stars=new He(r.stars,this.clouds.uniforms),this.stars.points.renderOrder=Se.renderOrder+1,t.add(this.stars.points);let a=W.windTo*Math.PI/180;this.windDir.set(Math.sin(a),-Math.cos(a))}start(e,t=null,n=jt()){this.seed=e,this.clock=t,this.override=n,this.time=Number(new URLSearchParams(location.search).get(`wt`))||t?.()||0,this.make()}hold(e,t=60){this.override=e===`aurora`?{kind:`clear`,aurora:!0,hold:!0}:{kind:e,aurora:!1,hold:!0},this.clock=null,this.time=t,this.make(),this.settle()}make(){this.timeline=this.seed||this.override?new et(this.seed||1,this.night,this.override??{}):null,this.shown=this.time}get kind(){return this.timeline?.kind??`clear`}setPreset(e,t){this.preset=Ue[e],this.sunDir.copy(t);let n=this.preset.heavens.stars>0;n!==this.night&&(this.night=n,this.make()),this.settle()}settle(){this.evaluate(),this.share=this.clouds.sunShare(this.sunDir),this.write(),this.clouds.settle(),this.aurora.step(this.dome.uniforms.uAurora.value,this.time,this.seed,!0)}update(e){this.time+=e;let t=nt.uGustAt.value,n=ot.uWind.value;t.set((t.x+n.x*e*9+rt)%rt,(t.y+n.y*e*9+rt)%rt);let r=this.clock?.();if(r!=null){let t=r-this.time;this.time=Math.abs(t)>1.5?r:this.time+t*Math.min(1,e*2)}if(this.evaluate(),this.share+=(this.clouds.sunShare(this.sunDir)-this.share)*Math.min(1,e*.8),this.write(),this.clouds.step(),this.aurora.step(this.dome.uniforms.uAurora.value,this.time,this.seed),this.timeline&&this.time>this.shown&&this.time-this.shown<1)for(let e of this.timeline.thunder(this.shown,this.time))this.onThunder?.(e);this.shown=this.time}evaluate(){this.timeline?this.timeline.at(this.time,this.state):Object.assign(this.state,Ze())}write(){let e=this.state,t=this.preset,n=xe,r=this.look,i=this.night,a=this.dome.uniforms,o=At(.55,.92,e.cover),s=e.dark;r.sun=G(G(1,G(n.passing,1,this.share),At(.12,.3,e.cover)),n.sunLeft,o),r.grey=o,r.light=G(1,kt(i?n.nightLight:n.dayLight,s),o),r.exposure=G(1,kt(n.exposure,s),o);let c=i?n.nightTint:n.dayTint;r.tint.setRGB(...c),r.overcast.copy(r.tint).multiplyScalar(t.sky.background*kt(i?n.nightSky:n.daySky,s)*.72),r.fog=Math.max(o*.85,e.fog),r.fogFar=kt(n.fogFar,e.fog),r.wet=e.wet,r.lit=i?0:s*o*n.lit;let l=e.aurora*t.heavens.aurora;r.aurora.setRGB(...n.auroraLight).multiplyScalar(l*.5);let u=n.flash,d=e.flash*(this.reducedFlash?u.reduced:1),f=d>0?this.timeline.strikeAt(this.time):null,p=f?Math.min(1.25,900/f.distance+.45):0;r.flash.setRGB(...u.color),a.uFlash.value.copy(r.flash).multiplyScalar(d*p*(i?u.nightSky:u.sky)*(i?.5:.35)),r.flash.multiplyScalar(d*p*(i?u.nightLight:u.light));let m=a.uBolt.value;if(m[0]=0,f){let e=Math.min(.55,1300/f.distance);a.uStrike.value.set(Math.sin(f.azimuth),f.bolt?e*.6:.35,-Math.cos(f.azimuth)).normalize(),m[0]=f.bolt?d*(i?1.6:2.4):0,m[1]=f.seed%1e3,m[2]=e,m[3]=f.distance/1e3}let h=t.heavens;a.uHaze.value=Math.sin(G(Se.horizonBlendDeg,n.horizonDeg,e.fog)*Math.PI/180),a.uMoon.value=h.moon,a.uMilky.value=h.milkyWay*.075*(1-o),a.uAurora.value=l*.55;let g=this.stars.uniforms;g.uStars.value=1.5*h.stars*(1-.35*l)*(1-e.fog),g.uTime.value=this.time%3600,g.uMoonDir.value.copy(this.sunDir),this.stars.points.visible=g.uStars.value>.01;let _=this.clouds.light,v=t.sun.intensity/Math.PI;_.sun.setRGB(...t.sun.color,S).multiplyScalar(i?v*.42:v*.72).multiplyScalar(1-.8*s),i?(_.top.setRGB(.55,.68,1).multiplyScalar(t.sky.background*1.1),_.bottom.setRGB(.92,.8,.8).multiplyScalar(t.sky.background*(.6+1.2*h.cityGlow))):(_.top.setRGB(.72,.86,1.12).multiplyScalar(t.sky.background*1.15*G(1,.62,s)),_.bottom.setRGB(1.02,.9,.82).multiplyScalar(t.sky.background*.72*G(1,.5,s))),_.horizon.copy(this.horizon),this.clouds.set(e.cover-.06*(1-o)+.25*o,s,(1-o)*G(.75,.4,e.cover));let y=this.time*W.speed;this.clouds.drift.set(this.seed%1009/1009*W.tile-this.windDir.x*y,this.seed%2003/2003*W.tile-this.windDir.y*y),ot.uWind.value.copy(this.windDir).multiplyScalar(e.wind),ot.uRain.value=e.rain}horizon=new h},Nt={uCoverMap:{value:null},uCoverRect:{value:new D(0,0,0,0)}},Pt=`
uniform sampler2D uCoverMap;
uniform vec4 uCoverRect;
float openSky(vec3 at) {
  if (at.y < ${V.underground.toFixed(2)}) return 0.0;
  if (uCoverRect.z <= 0.0) return 1.0;
  vec2 uv = vec2(at.x - uCoverRect.x, uCoverRect.y - at.z) * uCoverRect.zw;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 1.0;
  return step(textureLod(uCoverMap, uv, 0.0).r, at.y + ${V.headroom.toFixed(2)});
}`,Ft=[`bus_shelter`,`tea_stall`,`food_stall`,`cake_stall`,`shop_a`,`shop_b`,`shop_c`],It=class{size=V.coverSize;heights;x0;z1;w;d;constructor(e,t,n){let i=n.playArea,a=V.coverMargin,o=this.size;this.x0=i.minE-a,this.z1=-(i.minN-a),this.w=i.maxE-i.minE+2*a,this.d=i.maxN-i.minN+2*a;let c=new w({vertexShader:`varying float vY; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vY = p.y; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying float vY; void main() { gl_FragColor = vec4(vY, 0.0, 0.0, 1.0); }`,side:2}),l=new b,f=new r(t,c);f.frustumCulled=!1;let m=new r(new _e(4e3,4e3).rotateX(-Math.PI/2),c);m.position.y=-90,l.add(f,m);for(let e of Ft){let t=dt[e]?.size;if(!t)continue;let i=new le(t[0],.1,t[1]);for(let[a,o,s,u,d]of n.props?.[e]??[]){let e=new r(i,c);e.position.set(a,s+t[2]*d,-o),e.rotation.y=u,e.scale.setScalar(d),l.add(e)}}let h=new s(-this.w/2,this.w/2,this.d/2,-this.d/2,1,600);h.position.set(this.x0+this.w/2,400,this.z1-this.d/2),h.up.set(0,0,-1),h.lookAt(h.position.x,0,h.position.z);let _=new g(o,o,{type:p,minFilter:u,magFilter:u}),v=e.getRenderTarget();e.setRenderTarget(_),e.render(l,h);let y=new Uint16Array(o*o*4);e.readRenderTargetPixels(_,0,0,o,o,y),e.setRenderTarget(v),this.heights=new Float32Array(o*o);for(let e=0;e<o*o;e++)this.heights[e]=d.fromHalfFloat(y[e*4]);Nt.uCoverMap.value=_.texture,Nt.uCoverRect.value.set(this.x0,this.z1,1/this.w,1/this.d),c.dispose(),m.geometry.dispose()}open(e,t,n){if(t<V.underground)return!1;let r=Math.floor((e-this.x0)/this.w*this.size),i=Math.floor((this.z1-n)/this.d*this.size);return r<0||i<0||r>=this.size||i>=this.size||this.heights[i*this.size+r]<=t+V.headroom}},Lt=class{r;rt;quad;constructor(e,t,n){this.r=e;let{width:r,height:i}=t.image;this.rt=new g(r,i,{depthBuffer:!1,generateMipmaps:!0,minFilter:re,magFilter:j,anisotropy:t.anisotropy}),this.quad=new Te(new w({uniforms:{uMask:{value:t},uRect:{value:new D(...n)},...Nt},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uMask;
        uniform vec4 uRect;
        ${Pt}
        void main() {
          vec4 m = textureLod(uMask, vUv, 0.0);
          vec2 at = uRect.xy + vUv * uRect.zw;
          float age = 0.06 + 0.44 * m.a;
          gl_FragColor = vec4(m.rgb, openSky(vec3(at.x, 0.4, -at.y)) > 0.5 ? 0.5 + age : 0.5 - age);
        }`,depthTest:!1,depthWrite:!1,blending:0})),this.draw()}get texture(){return this.rt.texture}draw(){let e=this.r.getRenderTarget();this.r.setRenderTarget(this.rt),this.quad.render(this.r),this.r.setRenderTarget(e)}},Rt=`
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
    float edge = max(0.0, 1.0 - d2 / ${(z.range**2).toFixed(1)});
    sum += uLampColor * lamp.w * edge * edge * smoothstep(-0.05, 0.3, to.y * inversesqrt(d2)) / (d2 + ${z.soft.toFixed(1)});
  }
  return sum;
}`,zt=class{group=new E;cover=null;groundAt=null;uniforms;streaks;splash;sites;count;rng=Xe(7);next=0;filled=0;constructor(e,t){this.count=e,this.group.name=`rain`,this.group.visible=!1,this.uniforms={uTime:{value:0},uDrift:{value:new ie},uLight:{value:new h(1,1,1)},...ot,...Nt,...t??{uLampTex:{value:null},uLampRect:{value:new D},uLampColor:{value:new h(0,0,0)}}};let n=Xe(11),i=new _e(1,1);this.streaks=new se,this.streaks.index=i.index,this.streaks.setAttribute(`position`,i.getAttribute(`position`)),this.streaks.setAttribute(`seed`,new fe(Float32Array.from({length:e*4},()=>n()),4)),this.streaks.instanceCount=0;let a=new w({name:`rain_streaks`,uniforms:this.uniforms,vertexShader:`
        attribute vec4 seed;
        uniform float uTime, uRain;
        uniform vec2 uWind, uDrift;
        uniform vec3 uLight;
        varying vec4 vColor;
        varying vec2 vAt;
        ${Pt}
        #define NO_LAMPS ${+!t}
        ${Rt}
        void main() {
          // a dense small volume around the eye and a wide one behind it
          float far = step(0.45, seed.w);
          vec3 box = mix(vec3(9.0, 8.0, 9.0), vec3(34.0, 20.0, 34.0), far);
          vec3 fall = vec3(uWind.x * ${V.slant.toFixed(1)}, -${V.speed.toFixed(1)} * (0.85 + 0.3 * fract(seed.w * 37.0)), uWind.y * ${V.slant.toFixed(1)});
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
          float a = ${V.alpha.toFixed(3)} * edge * smoothstep(0.35, 1.3, dist) * mix(1.0, real / wide, 0.45) * openSky(at);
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
        }`,transparent:!0,depthWrite:!1,side:2,blending:1}),o=new r(this.streaks,a),s=Math.round(e*V.splashShare);this.splash=new se,this.splash.index=i.index,this.splash.setAttribute(`position`,i.getAttribute(`position`)),this.sites=new fe(new Float32Array(s*4),4).setUsage(ge),this.splash.setAttribute(`site`,this.sites),this.splash.instanceCount=0;let c=new w({name:`rain_splashes`,uniforms:this.uniforms,vertexShader:`
        attribute vec4 site;
        uniform float uTime, uRain;
        uniform vec3 uLight;
        varying vec4 vColor;
        varying vec3 vAt;
        #define NO_LAMPS ${+!t}
        ${Rt}
        float h(float n) { return fract(sin(n) * 43758.5453); }
        void main() {
          float beat = uTime * 3.1 + site.w * 13.0;
          float round = floor(beat), life = fract(beat);
          vec3 at = site.xyz + vec3(h(round * 1.7 + site.w * 91.0) - 0.5, 0.0, h(round * 2.3 + site.w * 57.0) - 0.5) * 0.7;
          vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - at));
          float size = 0.05 + 0.05 * h(round + site.w * 7.0);
          at += side * position.x * size * 1.9 + vec3(0.0, (position.y + 0.5) * size, 0.0);
          float dist = distance(at, cameraPosition);
          vColor = vec4(uLight * 1.1 + lampsAt(at) * 0.4, 0.36 * (1.0 - smoothstep(8.0, ${V.splashRadius.toFixed(1)}, dist)) * smoothstep(0.0, 0.35, uRain));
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
        }`,transparent:!0,depthWrite:!1}),l=new r(this.splash,c);for(let e of[o,l])e.frustumCulled=!1,e.renderOrder=4,e.castShadow=e.receiveShadow=!1,this.group.add(e);o.name=`rain_streaks`,l.name=`rain_splashes`}survey(e,t,n){this.cover=new It(e,t,n)}update(e,t,n,r,i){if(this.group.visible=t>.01,!this.group.visible){this.filled=0;return}this.uniforms.uTime.value=(this.uniforms.uTime.value+e)%600;let a=this.uniforms.uDrift.value,o=ot.uWind.value;a.set((a.x+o.x*V.slant*e)%306,(a.y+o.y*V.slant*e)%306),this.uniforms.uLight.value.copy(i),this.streaks.instanceCount=Math.ceil(this.count*Math.min(1,t*1.05));let s=this.sites.count;if(!this.groundAt||!this.cover)this.splash.instanceCount=0;else{for(let e=0;e<V.sitesPerFrame;e++){let e=r?(this.rng()-.5)*2.4:this.rng()*Math.PI*2,t=(r?Math.atan2(r.z,r.x):0)+e,i=.8+(V.splashRadius-.8)*Math.sqrt(this.rng()),a=n.x+Math.cos(t)*i,o=n.z+Math.sin(t)*i,c=this.groundAt(a,n.y+1.5,o),l=this.next;c!==null&&this.cover.open(a,c,o)?this.sites.setXYZW(l,a,c+.004,o,this.rng()):this.sites.setXYZW(l,0,-500,0,0),this.next=(this.next+1)%s,this.filled=Math.min(s,this.filled+1)}this.sites.needsUpdate=!0,this.splash.instanceCount=this.filled}}},Bt=`
uniform highp sampler2D uLampTex;
uniform vec4 uLampRect; // west, north edge (three.js x, z), cell size, lamps per cell
uniform vec3 uLampColor;
const vec3 LAMP_TINT[${z.tints.length}] = vec3[](${z.tints.map(e=>`vec3(${e.map(e=>e.toFixed(3)).join(`,`)})`).join(`,`)});
`,Vt=`
#if GW_LAMPS && defined( RE_Direct )
{
  vec3 lampAt = cameraPosition - vViewPosition * mat3(viewMatrix);
  ivec2 lampCell = ivec2(floor((lampAt.xz - uLampRect.xy) / uLampRect.z));
  ivec2 lampSize = textureSize(uLampTex, 0);
  int lampMax = int(uLampRect.w);
  if (lampCell.x >= 0 && lampCell.y >= 0 && lampCell.x * lampMax < lampSize.x && lampCell.y < lampSize.y) {
    IncidentLight lampLight;
    lampLight.visible = true;
    float lampOpen = smoothstep(${z.underground[0].toFixed(2)}, ${z.underground[1].toFixed(2)}, lampAt.y);
    for (int i = 0; i < lampMax; i++) {
      vec4 lamp = texelFetch(uLampTex, ivec2(lampCell.x * lampMax + i, lampCell.y), 0);
      if (lamp.w <= 0.0) break;
      int lampTint = int(lamp.w / 10.0); // the strength carries the colour's index in its tens
      lamp.w -= float(lampTint) * 10.0;
      vec3 toLamp = lamp.xyz - lampAt;
      float d2 = dot(toLamp, toLamp);
      float edge = max(0.0, 1.0 - d2 / ${(z.range**2).toFixed(1)});
      float down = smoothstep(${z.cone[0].toFixed(3)}, ${z.cone[1].toFixed(3)}, toLamp.y * inversesqrt(d2));
      lampLight.color = uLampColor * LAMP_TINT[lampTint] * (lamp.w * lampOpen * down * edge * edge / (d2 + ${z.soft.toFixed(1)}));
      lampLight.direction = normalize((viewMatrix * vec4(toLamp, 0.0)).xyz);
      RE_Direct(lampLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
}
#endif
`,Ht=class{perCell;patched=new Set;on=!1;uniforms;cols;rows;data;constructor(e,t){this.perCell=t;let n=z.range,r=z.cell,i=Math.min(...e.map(e=>e.x))-n,a=Math.max(...e.map(e=>e.x))+n,o=Math.min(...e.map(e=>e.z))-n,s=Math.max(...e.map(e=>e.z))+n;this.cols=e.length?Math.ceil((a-i)/r):1,this.rows=e.length?Math.ceil((s-o)/r):1,this.data=new Float32Array(this.cols*t*this.rows*4);let l=Array.from({length:this.cols*this.rows},()=>[]);e.forEach((e,t)=>{let a=Math.max(0,Math.floor((e.x-n-i)/r)),s=Math.min(this.cols-1,Math.floor((e.x+n-i)/r)),c=Math.max(0,Math.floor((e.z-n-o)/r)),u=Math.min(this.rows-1,Math.floor((e.z+n-o)/r));for(let e=c;e<=u;e++)for(let n=a;n<=s;n++)l[e*this.cols+n].push(t)});let d=new Float64Array(e.length);for(let a=0;a<this.rows;a++)for(let s=0;s<this.cols;s++){let c=i+(s+.5)*r,u=o+(a+.5)*r,f=[];for(let t of l[a*this.cols+s]){let i=e[t],a=i.x-c,o=i.z-u;Math.hypot(Math.max(0,Math.abs(a)-r/2),Math.max(0,Math.abs(o)-r/2))>=n||(d[t]=i.power/(a*a+o*o+40),f.push(t))}f.sort((e,t)=>d[t]-d[e]||e-t);for(let n=0;n<f.length&&n<t;n++){let r=e[f[n]],i=((a*this.cols+s)*t+n)*4;this.data[i]=r.x,this.data[i+1]=r.y,this.data[i+2]=r.z,this.data[i+3]=Math.min(r.power,9)+10*(r.tint??0)}}let f=new c(this.data,this.cols*t,this.rows,T,C);f.minFilter=f.magFilter=u,f.needsUpdate=!0,this.uniforms={uLampTex:{value:f},uLampRect:{value:new D(e.length?i:0,e.length?o:0,r,t)},uLampColor:{value:new h(0,0,0)}}}setColor(e){this.uniforms.uLampColor.value.copy(e),this.switch(e.r>0)}switch(e){if(e!==this.on){this.on=e;for(let t of this.patched)t.defines.GW_LAMPS=+!!e,t.needsUpdate=!0}}async withOther(e){this.switch(!this.on);try{await e()}finally{this.switch(!this.on)}}at(e){let t=this.uniforms.uLampRect.value,n=Math.floor((e.x-t.x)/t.z),r=Math.floor((e.z-t.y)/t.z);if(n<0||r<0||n>=this.cols||r>=this.rows||e.y<z.underground[0])return 0;let i=0;for(let t=0;t<this.perCell;t++){let a=((r*this.cols+n)*this.perCell+t)*4;if(this.data[a+3]<=0)break;let o=this.data[a]-e.x,s=this.data[a+1]-e.y,c=this.data[a+2]-e.z,l=o*o+s*s+c*c,u=Math.max(0,1-l/z.range**2);s>0&&(i+=this.data[a+3]%10*u*u/(l+z.soft))}return i}patch(e){if(this.patched.has(e))return;let t=e;if(!t.isMeshStandardMaterial&&!t.isMeshLambertMaterial&&!t.isMeshPhongMaterial)return;this.patched.add(e),e.addEventListener(`dispose`,()=>this.patched.delete(e)),Ae(e);let n=e.onBeforeCompile,r=n!==Object.getPrototypeOf(e).onBeforeCompile;e.onBeforeCompile=(t,i)=>{r&&n.call(e,t,i),Object.assign(t.uniforms,this.uniforms),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#if GW_LAMPS\n${Bt}#endif`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${Vt}`)},e.defines={...e.defines,GW_LAMPS:+!!this.on},e.needsUpdate=!0}patchAll(e){e.traverseVisible(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.patch(e)})}},Ut=[{cell:`plain`,rough:.85,metal:0,glow:0,drop:0},{cell:`metal`,rough:.45,metal:.5,glow:0,drop:0},{cell:`ac`,rough:.6,metal:0,glow:0,drop:0},{cell:`tin`,rough:.5,metal:.4,glow:0,drop:.28},{cell:`cloth`,rough:.95,metal:0,glow:0,drop:0},...Array.from({length:8},(e,t)=>({cell:`sign${t}`,rough:.5,metal:0,glow:1,drop:0})),{cell:`louvre`,rough:.6,metal:0,glow:0,drop:0},{cell:`meter`,rough:.5,metal:0,glow:0,drop:0},...Array.from({length:4},(e,t)=>({cell:`poster${t}`,rough:.95,metal:0,glow:0,drop:0})),{cell:`plain`,rough:.4,metal:0,glow:1.6,drop:0}],K=0,q=1,Wt=2,Gt=3,Kt=4,qt=5,Jt=13,Yt=14,Xt=15,Zt=19,Qt=0,$t=1,en=2,tn=3;function nn(){let e=(e,t)=>new ce(e.map(([e,t])=>new ie(e/2,t)),t).rotateY(Math.PI/t).translate(0,0,.5),t=[],n=[],r=[],i=(e,i,a,o)=>{let s=t.length/3;for(let r of[e,i,a,o])t.push(...r),n.push(r[0]+.5,r[1]);r.push(s,s+1,s+2,s,s+2,s+3)};for(let e=0;e<7;e++){let t=(e,t,n)=>[Math.cos(e*Math.PI/7)*t,Math.sin(e*Math.PI/7)*t*2,n],n=.5,r=.41;i(t(e,r,1),t(e,n,1),t(e+1,n,1),t(e+1,r,1)),i(t(e,n,1),t(e,n,0),t(e+1,n,0),t(e+1,n,1)),i(t(e,r,0),t(e,r,1),t(e+1,r,1),t(e+1,r,0))}let a=new N;return a.setAttribute(`position`,new y(t,3)),a.setAttribute(`uv`,new y(n,2)),a.setIndex(r),a.computeVertexNormals(),[{geometry:new le(1,1,1).translate(0,.5,.5),shadow:!0},{geometry:e([[1,0],[1,.03],[.8,.05],[.7,.92],[1,.96],[1,1]],9),shadow:!0},{geometry:a,shadow:!1},{geometry:e([[1,0],[.55,.14],[.95,.4],[.42,.8],[1,1]],5),shadow:!1}]}var J=0,Y=1,rn=9,an=class{data=[];color=[];get count(){return this.color.length/4}};function on(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var sn=[[.84,.83,.8],[.62,.6,.57],[.5,.3,.24],[.8,.74,.62]],cn=[[.16,.17,.18],[.5,.5,.5],[.3,.18,.13],[.2,.32,.36]],ln=[[.75,.2,.2],[.9,.85,.75],[.2,.35,.6],[.85,.65,.2],[.35,.55,.4],[.6,.35,.6]],un=[[.75,.76,.78],[.45,.6,.72],[.72,.42,.3],[.5,.62,.5]],dn=[[.14,.34,.25],[.18,.38,.3],[.11,.27,.22],[.3,.2,.13]],fn=[[.2,.36,.14],[.28,.42,.16],[.14,.3,.16]],pn=[.1,.12,.12],mn=[.62,.62,.6],hn=[.6,.62,.63];function gn(e,t,n,r){let[i,a,o,s,c,,l,u,d,f,p]=e;if(!p)return;let m=Math.hypot(s-a,c-o),h=l*u+1,g=on(t),_=e=>e[Math.floor(g()*e.length)],v=n.spec,y=n.walls[i],b=sn[(i.length+Math.round(h))%sn.length],x=d?m/d:m,S=x/v.bay,C=l/v.floor,w=i.startsWith(`facade_office`),T=i===`facade_shop_low`||i===`facade_arcade`;if(r(J,m/2,h-.06,m+.24,.12,-.3,.42,K,b),!d)return;if(i===`facade_office_band`){for(let e=0;e<u;e++){let t=(e?v.ribbon[1]:2.6)*C,n=(e?v.ribbon[0]:.4)*C;r(J,m/2,e*l+t,m+.3,.14,0,e?.4:.9,K,b),r(J,m/2,e*l+n-.1,m+.12,.1,0,.12,K,b);for(let i=0;i<=d*3;i++)r(Y,i*m/(d*3),e*l+n,.06,t-n,0,.07,q,hn)}if(p===2)for(let e=1;e<u;e++)for(let t=0;t<d;t++)g()>.3||r(J,(t+.3+g()*.4)*x,e*l+.02,.82,.56,.06,.3,Wt,[1,1,1]);for(let e=0;e<=d;e+=3)r(J,Math.min(Math.max(e*x,.2),m-.2),0,.4,h,0,.14,K,y);return}if(w){for(let e=0;e<=d*2;e++)r(J,e*m/(d*2),0,.07,l*u,0,e%2?.07:.16,q,hn);for(let e=1;e<=u;e++)r(J,m/2,e*l-.04,m,.07,0,.1,q,hn),r(Y,m/2,(e-1)*l+(v.floor-v.spandrel)*C-.035,m,.07,0,.08,q,hn);p===2&&r(J,(Math.floor(d/2)+.5)*x,l-.35,Math.min(6.4,m),.18,0,1.6,q,[.8,.8,.8]);return}let E=i.startsWith(`facade_colonial`)||i===`facade_arcade`,D=[Math.min(y[0]*1.12+.07,.96),Math.min(y[1]*1.12+.07,.95),Math.min(y[2]*1.12+.07,.92)],ee=E||g()<.45,O=E?pn:_(cn),k=p===2,te=(e,t,n,i,a,o)=>{r(J,e,t+i-.05,n,.06,a,.06,q,O),r(J,e,t,n,.04,a+.01,.04,q,O);let s=Math.round(n/o);for(let o=1;o<s;o++)r(Y,e-n/2+o*n/s,t,.022,i-.02,a+.02,.022,q,O);E&&r(Y,e,t+i*.62,n,.03,a+.015,.03,q,O)};if(E){let e=u*l;for(let t=0;t<=d;t+=1){let n=Math.min(Math.max(t*x,.17),m-.17);if((t%2==0||t===d)&&(r(J,n,l,.34,e-l,0,.12,K,D),r(J,n,h-.02,.46,.72,-.28,.46,K,D),r(J,n,h+.7,.56,.1,-.33,.56,K,D),r(Y,n,e-.62,.46,.16,0,.18,K,D)),t<d){r(J,(t+.5)*x,h+.48,x,.12,-.2,.3,K,D);let e=Math.max(3,Math.round(x/.36));for(let n=0;n<e;n++)r(Y,t*x+(n+.5)*x/e,h-.02,.17,.5,-.14,.17,K,D,tn)}}r(J,m/2,e-.1,m+.5,.16,0,.42,K,D),r(J,m/2,e-.26,m+.3,.16,0,.26,K,D);for(let t=0,n=Math.round(m/.42);t<n;t++)r(Y,(t+.5)*m/n,e-.4,.15,.14,0,.22,K,D);r(J,m/2,l-.16,m+.24,.18,0,.22,K,D)}let A=E&&k&&u>2&&d>=3&&g()<.5;if(A){r(J,m/2,l-.06,m-.3,.14,0,1.15,K,D),te(m/2,l+.1,m-.3,.95,1.06,.14);for(let e=0;e<=d;e++){let t=Math.min(Math.max(e*x,.3),m-.3);r(J,t,l+.06,.2,l-.5,.92,.2,q,pn,$t),r(Y,t,l-.42,.07,.36,.02,.85,q,pn)}r(J,m/2,l*2-.42,m-.2,.06,.02,1.3,Gt,_(un))}for(let e=0;e<u;e++){let t=e*l;i===`facade_res_white`&&r(J,m/2,t+l-.22*C,m+.08,.22*C,0,.07,K,[.52,.5,.48]);for(let n=0;n<d;n++){let i=(f+n)%4,a=(n+.5)*x;if(T&&e===0){r(J,a-x/2+.1,0,.2,2.5*C,0,.09,K,E?D:y),n===d-1&&r(J,m-.1,0,.2,2.5*C,0,.09,K,E?D:y);let e=g()<.75;if(r(J,a,2.53*C,x-.14,.62*C,0,.16,e?qt+Math.floor(g()*8):K,e?[1,1,1]:[.35,.36,.38]),k&&g()<.6?r(J,a,2.5*C,x-.1,.05,.02,1.05,g()<.4?Kt:Gt,_(un)):k&&g()<.5&&(r(Y,a,3.2*C,1.3,.05,.3,.05,Zt,[.95,.97,1]),r(Y,a,3.2*C,.04,.04,0,.32,q,hn)),k&&g()<.35)for(let e=0;e<5;e++)r(Y,a-1.1+e*.22,1.62+g()*.2,.13,.3+g()*.15,.04,.05,K,_(ln));r(Y,a,0,x-.5,.12,0,.3,K,b);continue}if(i===v.balconyColumn&&!T){if(e===0){if(r(J,a,2.5*C,2*S,.12,0,k?.8:.15,K,b),k)for(let e of[-1,1])r(J,a+e*.86*S,E?0:2.1*C,E?.26:.1,E?2.5*C:.4*C,.02,E?.26:.6,K,E?D:b,E?$t:Qt);if(r(Y,a,0,1.9*S,.14,0,.36,K,b),g()<.8)for(let e=0,t=2+Math.floor(g()*3);e<t;e++)r(Y,a+1.05*S+e%2*.3,1.25+Math.floor(e/2)*.4,.26,.36,0,.12,Yt,[1,1,1]);continue}if(A&&e===1)continue;let n=[v.balcony[0]*S,v.balcony[1]*S],i=n[1]-n[0],o=v.balcony[2],s=k?1.15:.12;if(r(J,a,t-.12,i,.14,0,s,K,b),!k)continue;for(let e of[-1,1])r(Y,a+e*(i/2-.25),t-.4,.12,.28,0,.6,K,b);if(ee){te(a,t+.06,i,o-.06,s-.07,.15);for(let e of[-1,1]){r(J,a+e*(i/2-.03),t,.06,o,s-.07,.06,q,O),r(J,a+e*(i/2-.02),t+o-.05,.04,.05,0,s,q,O);for(let n=1;n<7;n++)r(Y,a+e*(i/2-.02),t,.02,o,n*s/7,.02,q,O)}}else{r(J,a,t,i,o-.06,s-.1,.1,K,y);for(let e of[-1,1])r(J,a+e*(i/2-.05),t,.1,o-.06,0,s-.1,K,y);r(J,a,t+o-.06,i+.06,.06,s-.14,.18,K,b)}if(g()<.35){let e=2+Math.floor(g()*4);for(let n=0;n<e;n++){let e=.4+g()*.5;r(J,a-i/2+.45+n*.5,t+1.95-e,.36+g()*.1,e,s-.25,.02,g()<.2?Kt:K,_(ln))}r(Y,a,t+1.95,i,.015,s-.25,.015,q,O)}else if(g()<.4)for(let e=0,n=2+Math.floor(g()*3);e<n;e++)j(a-i/2+.4+e*.45,t+.02,s-.45);continue}if(E){let[n,i,o,s]=[v.windowArch[0]*S,v.windowArch[1]*S,v.windowArch[2]*C,v.windowArch[3]*C],c=a-x/2+(n+i)/2,l=(i-n)/2,u=s-(v.windowArch[1]-v.windowArch[0])/2*C;r(J,c,t+u,i-n+.3,s-u+.14,0,.13,K,D,en),r(Y,c,t+s-.04,.2,.34,0,.2,K,D),r(J,c,t+o-.13,i-n+.36,.1,0,.2,K,D);let d=_(dn);for(let e of[-1,1])r(J,c+e*(l+.25*S),t+o,.38*S,u-o,.02,.06,Jt,d),r(Y,c+e*(l-.08),t+o-.3,.1,.18,0,.16,K,D);e>0&&k&&!(A&&e===1)&&te(c,t+o,i-n+.1,.5,.14,.13),e>0&&k&&g()<.1&&ne(c,t+o-.75);continue}let[o,s,c,l]=[v.window[0]*S,v.window[1]*S,v.window[2]*C,v.window[3]*C],u=a-x/2+(o+s)/2;r(J,u,t+l+.08,s-o+.42,.09,0,k?.48:.15,K,b),r(J,u,t+c-.13,s-o+.2,.07,0,.12,K,b);for(let e of[-1,1])r(Y,u+e*((s-o)/2+.03),t+c,.06,l-c,0,.05,K,b);r(Y,u,t+l,s-o+.12,.06,0,.05,K,b);let p=g();if(k&&p<.2){let e=s-o+.1,n=l-c,i=.42;for(let i of[0,.5,1])r(i===.5?Y:J,u,t+c+i*(n-.03),e,.03,.39999999999999997,.03,q,O);for(let a of[0,1])for(let o of[-1,1])r(Y,u+e/2*o,t+c+a*(n-.03),.03,.03,0,i,q,O);for(let i=0,a=Math.round(e/.16);i<=a;i++)r(Y,u-e/2+i*e/a,t+c,.016,n,.40499999999999997,.016,q,O);r(Y,u,t+c-.02,e,.02,0,i,q,O);for(let n=0,r=Math.floor(g()*4);n<r;n++)j(u-e/2+.25+n*.4,t+c,.12)}else e>0&&k&&p<.42&&ne(u+(g()<.5?-.35:.35),t+.14)}}for(let e=1+Math.floor(g()*2);e<d;e+=3+Math.floor(g()*2)){r(J,e*x,.1,.1,h-.6,.02,.1,K,mn);for(let t=1;t<=u;t++)r(Y,e*x,t*l-.5,.16,.06,0,.14,q,[.4,.4,.4]);r(Y,e*x+.09,2.2,.05,1.4+g()*(h-5),.02,.05,K,[.5,.5,.5])}if(k){for(let e=0,t=E?1:3;e<t;e++){let t=l-.3-e*.07-g()*.05;for(let n=0;n<d;n++)for(let i=0;i<4;i++)r(Y,(n+(i+.5)/4)*x,t-[.01,.05,.05,.01][i]*(1+e),x/4+.01,.018,.04+e*.02,.018,K,[.05,.05,.05])}if(!T&&!E){for(let e=0;e<d;e++)if(!((f+e)%4===v.balconyColumn||g()>.4))for(let t=0,n=1+Math.floor(g()*3);t<n;t++)r(Y,(e+.25+t*.24)*x,.18+g()*.12,.7,.5,0,.012,Xt+Math.floor(g()*4),[1,1,1])}if(T||E&&g()<.5)for(let e=1;e<d;e+=2+Math.floor(g()*3)){let t=1.5+g()*1.1,n=_(ln);r(J,e*x,l+.2,.12,t,.25,.8,Zt,[n[0]*.8,n[1]*.8,n[2]*.8]);for(let n of[.15,.85])r(Y,e*x,l+.2+t*n,.04,.04,0,.26,q,hn)}}function j(e,t,n){r(Y,e,t,.2,.2,n,.2,K,[.6,.28,.17],$t);let i=.28+g()*.25;for(let[a,o,s]of[[-.06,.02,1],[.07,.05,.8],[0,-.04,1.25]])r(Y,e+a,t+.17,.11,i*s,n+.05+o,.1,K,_(fn),tn)}function ne(e,t){r(J,e,t,.82,.56,.08,.3,Wt,[1,1,1]),r(Y,e,t-.05,.7,.04,0,.4,q,[.4,.4,.4]),r(Y,e+.46,t-.94,.035,1.2,0,.035,K,[.85,.85,.82])}}var _n=`
attribute vec4 aAnchor;
attribute vec4 aSize;
attribute float aFinish;
attribute vec4 aTint;
uniform vec3 uEye;
uniform vec2 uRange;
`,vn=`
  float reach = mix(uRange.x, uRange.y, aTint.a);
  float flat_ = 1.0 - smoothstep(0.75, 1.0, distance(uEye, aAnchor.xyz) / reach);
  float cy = cos(aAnchor.w), sy = sin(aAnchor.w);
  mat3 wallFrame = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y - (position.z * FINISH[int(aFinish)].w), (aSize.w + position.z * aSize.z) * max(flat_, 0.08));
  transformed = aAnchor.xyz + wallFrame * transformed;
`,yn=class{max;mesh;data;color;attrs;n=0;casters=0;constructor(e,t,n,i,a,o){this.max=o,this.data=Float32Array.from(e.data),this.color=Uint8Array.from(e.color);let s=new se;s.setIndex(t.index);for(let e of[`position`,`normal`,`uv`])s.setAttribute(e,t.getAttribute(e));let c=(e,t,n,r=!1)=>{let i=new fe(t,n,r);return i.setUsage(ge),s.setAttribute(e,i),[i,n]};this.attrs=[c(`aAnchor`,new Float32Array(o*4),4),c(`aSize`,new Float32Array(o*4),4),c(`aFinish`,new Float32Array(o),1),c(`aTint`,new Uint8Array(o*4),4,!0)],s.instanceCount=0,this.mesh=new r(s,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=a,this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=i;let l=0;this.mesh.onBeforeShadow=()=>{l=s.instanceCount,s.instanceCount=this.casters},this.mesh.onAfterShadow=()=>{s.instanceCount=l}}begin(){this.n=0}copy([e,t]){let n=Math.min(t,this.max-this.n),[r,i,a,o]=this.attrs.map(([e])=>e.array),s=this.data;for(let t=0;t<n;t++,this.n++){let n=(e+t)*rn,c=this.n*4,l=(e+t)*4;for(let e=0;e<4;e++)r[c+e]=s[n+e],i[c+e]=s[n+4+e],o[c+e]=this.color[l+e];a[this.n]=s[n+8]}}endCasters(){this.casters=this.n}end(){for(let[e,t]of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0;this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0}};async function bn(e,t,n,r){let i=Array.from({length:n},()=>new an),a=[];for(let o=0;o<e.length;o++){let s=e[o],[,c,l,u,d,f,p,m]=s,h=Math.hypot(u-c,d-l),g=(u-c)/h,_=(d-l)/h,v=Math.atan2(_,g),y=Array.from({length:n},()=>[new an,new an]);gn(s,o+1,t,(e,t,n,r,i,a,o,s,u,d=Qt)=>{let p=y[d][e];p.data.push(c+g*t,f+n,-(l+_*t),v,r,i,o,a,s),p.color.push(u[0]*255,u[1]*255,u[2]*255,e*255)});let b=y.map((e,t)=>{let[n,r]=e.map(e=>{let n=i[t].count;for(let n of e.data)i[t].data.push(n);for(let n of e.color)i[t].color.push(n);return[n,e.count]});return{far:n,near:r}}),x=p*m+1;a.push({x:(c+u)/2,y:f+x/2,z:-(l+d)/2,half:h/2,height:x,nx:_,nz:g,parts:b}),await r()}return{all:i,walls:a}}var xn=class e{mesh=new E;material;walls=[];shapes;eye={value:new M};range={value:[U.far,U.near]};last=new M(1/0,0,0);lastFacing=new M;static async load(t,r){let[i,a]=await Promise.all([F.json(Le(`facades.json`)),F.texture(`map/textures/facade_kit_basecolor.jpg`)]);a.flipY=!1,a.colorSpace=S;let o=new n({name:`facade_kit`,map:a,emissive:0xffffff,emissiveIntensity:0});await Ne();let s=nn();return new e(await bn(i.walls,t,s.length,Ee()),s,t,o,r)}constructor(e,t,n,r,i){this.range.value=[i.far,i.near],this.material=r;let a=e.all;this.walls.push(...e.walls);let o=Ut.map(e=>n.rects[e.cell]),s=e=>e.toFixed(5),c=`const vec4 CELL[${o.length}] = vec4[](${o.map(e=>`vec4(${e.map(s).join(`,`)})`).join(`,`)});
      const vec4 FINISH[${Ut.length}] = vec4[](${Ut.map(e=>`vec4(${s(e.rough)},${s(e.metal)},${s(e.glow)},${s(e.drop)})`).join(`,`)});\n`,l=e=>Object.assign(e.uniforms,{uEye:this.eye,uRange:this.range});r.onBeforeCompile=e=>{l(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${_n}${c}varying vec4 vPart;\nvarying vec3 vFinish;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          vec4 cell = normal.z > 0.5 ? CELL[int(aFinish)] : CELL[0];
          vMapUv = mix(cell.xy, cell.zw, clamp(vec2(uv.x, 1.0 - uv.y), 0.0, 1.0));
          vFinish = FINISH[int(aFinish)].xyz * vec3(1.0, 1.0, aFinish > 18.5 ? 1.0 : step(0.5, normal.z));
          // undersides and the back corner by the wall get less sky
          vPart = vec4(pow(aTint.rgb, vec3(2.2)), normal.y < -0.5 ? 0.6 : 0.8 + 0.2 * position.z);`).replace(`#include <beginnormal_vertex>`,`${vn}\nvec3 objectNormal = wallFrame * normalize(normal / max(aSize.xyz, 1e-3));`).replace(`#include <begin_vertex>`,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vPart;
varying vec3 vFinish;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vPart.rgb * vPart.a * 1.12;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb * vFinish.z;`)},r.customProgramCacheKey=()=>`facade_kit`;let u=new v;u.onBeforeCompile=e=>{l(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${_n}${c}`).replace(`#include <begin_vertex>`,vn)},u.customProgramCacheKey=()=>`facade_kit_depth`;let d=this.capacity(t.length);this.shapes=t.map((e,t)=>new yn(a[t],e.geometry,r,u,e.shadow,d[t]));for(let e of a)e.data.length=e.color.length=0;this.mesh.name=`facade_parts`,this.shapes.forEach((e,t)=>{e.mesh.name=`facade_parts_${[`box`,`column`,`arch`,`baluster`][t]}`,this.mesh.add(e.mesh)})}get total(){return this.shapes.reduce((e,t)=>e+t.color.length/4,0)}distance(e,t,n,r){let i=t-e.x,a=r-e.z,o=i*e.nx+a*e.nz;if(o<-1.5)return 1/0;let s=Math.max(0,Math.abs(i*e.nz-a*e.nx)-e.half),c=Math.max(0,Math.abs(n-e.y)-e.height/2);return Math.hypot(o,s,c)}capacity(e){let[t,n]=this.range.value,r=Array(e).fill(0),i=Array(e);for(let a of this.walls)for(let o of[2,20]){i.fill(0);for(let r of this.walls){let s=this.distance(r,a.x+a.nx*8,o,a.z+a.nz*8);if(!(s>=t))for(let t=0;t<e;t++)i[t]+=r.parts[t].far[1]+(s<n?r.parts[t].near[1]:0)}for(let t=0;t<e;t++)r[t]=Math.max(r[t],i[t])}return r.map(e=>Math.ceil(e*1.25)+(e?1e3:1))}behind(e,t,n){return(e.x-t.x)*n.x+(e.z-t.z)*n.z+Math.abs(e.nz*n.x-e.nx*n.z)*e.half<-3}update(e,t=null){if(this.eye.value.copy(e),!(t?this.lastFacing.dot(t)<U.turnRefresh:this.lastFacing.lengthSq()>0)&&e.distanceToSquared(this.last)<U.refreshDistance**2)return!1;this.last.copy(e),t?this.lastFacing.copy(t):this.lastFacing.set(0,0,0);let n=U.refreshDistance,[r,i]=this.range.value,a=this.walls.map(t=>this.distance(t,e.x,e.y,e.z)),o=this.walls.map(n=>!t||!this.behind(n,e,t));return this.shapes.forEach((e,t)=>{e.begin(),this.walls.forEach((i,o)=>a[o]<U.shadowDistance&&a[o]<r+n&&e.copy(i.parts[t].far)),e.endCasters(),this.walls.forEach((i,s)=>o[s]&&a[s]>=U.shadowDistance&&a[s]<r+n&&e.copy(i.parts[t].far)),this.walls.forEach((r,s)=>o[s]&&a[s]<i+n&&e.copy(r.parts[t].near)),e.end()}),!0}},Sn=class{movers=[];loops;time=0;constructor(e,t){this.loops=(e.traffic??[]).map(([e,t])=>{let n=Math.max(1.6,e/4),r=e=>e.map(([t,r],i)=>{let a=e[Math.max(i-1,0)],o=e[Math.min(i+1,e.length-1)],s=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return new M(t-(o[1]-a[1])/s*n,.02,-(r+(o[0]-a[0])/s*n))}),i=[...r(t),...r([...t].reverse())];i.push(i[0]);let a=[0];for(let e=1;e<i.length;e++)a.push(a[e-1]+i[e].distanceTo(i[e-1]));return{pts:i,len:a,total:a[a.length-1]}});let n=this.loops.reduce((e,t)=>e+t.total,0);this.loops.forEach((e,r)=>{let i=Math.min(Math.round(t*e.total/n),Math.floor(e.total/16));for(let e=0;e<i;e++){let t=H.traffic.kinds;this.movers.push({name:t[(r*5+e*3)%t.length],loop:r,at:(e+.25*(e*7%3))/i})}})}update(e,t){this.time+=e,this.movers.forEach((e,n)=>{let r=this.loops[e.loop],i=H.traffic.speed[0]+e.loop*37%10*.1*(H.traffic.speed[1]-H.traffic.speed[0]),a=(e.at*r.total+this.time*i)%r.total,[o,s]=[this.along(r,a-1.6),this.along(r,(a+1.6)%r.total)];t(n,(o.x+s.x)/2,o.y,(o.z+s.z)/2,Math.atan2(-(s.z-o.z),s.x-o.x))})}along(e,t){t<0&&(t+=e.total);let n=1;for(;n<e.len.length-1&&e.len[n]<t;)n++;return new M().lerpVectors(e.pts[n-1],e.pts[n],(t-e.len[n-1])/Math.max(e.len[n]-e.len[n-1],.001))}};function Cn(){let e=[],t=[],n=[],r=(n,r,i,a=0)=>(e.push(n,r,i),t.push(a),e.length/3-1),i=r(.5,.02,0),a=[r(-.5,.02,-.1),r(-.5,.02,.1)],o=[r(.12,.13,0),r(.12,0,.11),r(.12,-.11,0),r(.12,0,-.11)],s=r(-.25,.04,0);for(let e=0;e<4;e++)n.push(i,o[(e+1)%4],o[e],s,o[e],o[(e+1)%4]);n.push(s,a[0],a[1]);for(let e of[1,-1]){let t=r(.2,.06,e*.06),i=r(-.14,.06,e*.06),a=r(.24,.06,e*.42,e*.36),o=r(-.12,.06,e*.42,e*.36),s=r(.02,.06,e*.85,e*.79);n.push(t,i,a,i,o,a,a,o,s)}let c=new N;return c.setAttribute(`position`,new P(new Float32Array(e),3)),c.setAttribute(`aWing`,new P(new Float32Array(t),1)),c.setIndex(n),c.computeVertexNormals(),c}var X=(e,t)=>e+Math.random()*(t-e),wn=class{mesh;birds=[];flocks=[];fly;time={value:0};day=!0;scares=[];constructor(e){let t=H.birds,n=e.playArea;for(let e=0;e<t.crows;e++){let t=Math.floor(e/4),r=new M(n.minE+(t*.618+.2)%1*(n.maxE-n.minE),0,-(n.minN+(t*.381+.35)%1*(n.maxN-n.minN)));this.birds.push({flock:-1,home:r,radius:X(14,38),height:X(19,36),speed:X(6,9)*(Math.random()<.2?-1:1),phase:X(0,60),size:X(.42,.5),pos:new M,yaw:0})}let r=(e.props?.manhole??[]).filter(([e,t])=>e>n.minE+15&&e<n.maxE-15&&t>n.minN+15&&t<n.maxN-15);for(let e=0;e<Math.min(t.flocks,r.length);e++){let[n,i]=r[Math.floor((e+.5)/t.flocks*r.length)],a=new M(n,.06,-i);this.flocks.push({centre:a,air:0});for(let r=0;r<t.perFlock;r++){let t=r*2.4,a=.45*Math.sqrt(r+.6),o=new M(n+Math.cos(t)*a,.06,-i+Math.sin(t)*a);this.birds.push({flock:e,home:o.clone(),radius:X(5,10),height:X(8,13),speed:X(8,11),phase:X(0,60),size:X(.3,.35),pos:o,yaw:X(0,6.28)})}}let a=new i({name:`birds`,side:2});a.onBeforeCompile=e=>{e.uniforms.uBirdTime=this.time,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aWing;
attribute vec2 aFly;
uniform float uBirdTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          // wings beat and glide in turns; on the ground they are folded
          float beat = sin(uBirdTime * 17.0 + aFly.y * 9.0) * smoothstep(-0.2, 0.5, sin(uBirdTime * 0.9 + aFly.y));
          float reach = abs(aWing);
          transformed.y += reach * (0.12 + 0.75 * beat) * aFly.x;
          transformed.z -= aWing * (1.0 - aFly.x) * 0.9;
          transformed.x -= reach * (1.0 - aFly.x) * 0.35;`)};let o=Cn();this.fly=new fe(new Float32Array(this.birds.length*2),2),this.fly.setUsage(ge),o.setAttribute(`aFly`,this.fly),this.mesh=new ue(o,a,this.birds.length),this.mesh.name=`birds`,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ge);let s=new h;this.birds.forEach((e,t)=>{let n=X(.8,1.25);this.mesh.setColorAt(t,e.flock<0?s.setRGB(.018*n,.018*n,.021*n):s.setRGB(.17*n,.18*n,.21*n)),this.fly.setY(t,e.phase)})}setDay(e){this.day=e}scare(e,t){this.scares.push({at:e.clone(),r:t})}update(e,t){this.time.value+=e;let n=this.time.value;for(let n of this.flocks)n.air>0&&(n.air=Math.max(0,n.air-e)),(n.centre.distanceToSquared(t)<H.birds.shy**2||this.scares.some(e=>e.at.distanceToSquared(n.centre)<e.r*e.r))&&n.air<4&&(n.air=X(11,18));this.scares.length=0,this.birds.forEach((t,r)=>{let i=t.flock<0,a=1,o=t.size;if(i){let i=n*t.speed/t.radius+t.phase,a=t.radius*(1+.25*Math.sin(i*.37+t.phase));this.steer(t,Dn.set(t.home.x+Math.cos(i)*a,t.height+2.5*Math.sin(i*.53),t.home.z-Math.sin(i)*a),e,12),!this.day&&r%5&&(o=0)}else{let r=this.flocks[t.flock];if(this.day||(o=0),r.air>2.2){let i=n*t.speed/t.radius+t.phase*.08;this.steer(t,Dn.set(r.centre.x+Math.cos(i)*t.radius,t.height,r.centre.z-Math.sin(i)*t.radius),e,t.speed)}else t.pos.distanceToSquared(t.home)>.02?this.steer(t,t.home,e,9):(a=0,t.pos.y=t.home.y,Math.random()<e*.5&&(t.yaw+=X(-1.4,1.4)))}this.fly.setX(r,a);let s=a?0:Math.max(0,Math.sin(n*2.1+t.phase))**6*.6;An.compose(t.pos,jn.setFromAxisAngle(Tn,t.yaw).multiply(Mn.setFromAxisAngle(En,-s)),kn.setScalar(o)),this.mesh.setMatrixAt(r,An)}),this.mesh.instanceMatrix.needsUpdate=!0,this.fly.needsUpdate=!0}steer(e,t,n,r){let i=On.subVectors(t,e.pos),a=i.length();if(e.pos.lengthSq()===0||a>120){e.pos.copy(t);return}let o=Math.min(a,r*n*Math.min(1.6,.5+a));if(a>1e-4&&e.pos.addScaledVector(i,o/a),Math.hypot(i.x,i.z)>.01){let t=Math.atan2(-i.z,i.x);e.yaw+=Math.atan2(Math.sin(t-e.yaw),Math.cos(t-e.yaw))*Math.min(1,n*6)}}},Tn=new M(0,1,0),En=new M(0,0,1),Dn=new M,On=new M,kn=new M,An=new _,jn=new x,Mn=new x;function Nn(e){let t=e.props?.power_pole??[],n=[],r=H.wires;for(let e=0;e+1<t.length;e++){let[i,a]=[t[e],t[e+1]],o=Math.hypot(i[0]-a[0],i[1]-a[1]);if(o>r.maxSpan||o<8)continue;let s=-(a[1]-i[1])/o,c=(a[0]-i[0])/o;for(let[e,t,l]of r.lines){let r=n=>[i[0]+(a[0]-i[0])*n+s*e,i[2]+(a[2]-i[2])*n+t-4*l*n*(1-n)*(o/30),-(i[1]+(a[1]-i[1])*n+c*e)];for(let e=0;e<8;e++)n.push(...r(e/8),...r((e+1)/8))}}if(!n.length)return null;let i=new N;i.setAttribute(`position`,new P(new Float32Array(n),3));let a=new pe(i,new oe({name:`wires`,color:789518,transparent:!0,opacity:.8}));return a.name=`wires`,a.matrixAutoUpdate=!1,a}function Pn(...e){let t=new E;t.name=`ambient`;for(let n of e)n&&t.add(`isObject3D`in n?n:n.mesh);return t}L.fog_pars_vertex=L.fog_pars_vertex.replace(`varying float vFogDepth;`,`varying float vFogDepth;
  varying vec3 vFogView;`),L.fog_vertex=L.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = - mvPosition.z;
  vFogView = mvPosition.xyz;`),L.fog_pars_fragment=L.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying float vFogDepth;
  varying vec3 vFogView;`),L.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  #else
    float hazeAmount = ${Ie.amount.toFixed(3)} * (1.0 - exp(-max(vFogDepth - ${Ie.start.toFixed(1)}, 0.0) / ${Ie.reach.toFixed(1)}));
    float fogFactor = max(smoothstep(fogNear, fogFar, vFogDepth), hazeAmount);
    #if defined( RE_Direct ) && ( NUM_DIR_LIGHTS > 0 )
      float towardsSun = max(dot(normalize(vFogView), directionalLights[0].direction), 0.0);
      gl_FragColor.rgb += directionalLights[0].color * (hazeAmount * ${Ie.sun.toFixed(3)} * towardsSun * towardsSun * towardsSun * towardsSun);
    #endif
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif
`;var Fn=`
uniform samplerCube uProbe;
uniform vec4 uProbeAt;
vec3 probeLook(vec3 dir, float rough) {
  // the point of the sphere around the probe that this ray reaches
  vec3 from = vSurf - uProbeAt.xyz;
  float b = dot(from, dir), c = dot(from, from) - PROBE_RADIUS * PROBE_RADIUS;
  vec3 at = from + dir * (-b + sqrt(max(b * b - min(c, 0.0), 0.0)));
  return textureLod(uProbe, at, rough * PROBE_LODS).rgb;
}
`,In=`
  #if defined( RE_IndirectSpecular ) && defined( USE_ENVMAP )
    if (uProbeAt.w > 0.0 && material.roughness < 0.75) {
      vec3 probeDir = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir, geometryNormal), viewMatrix);
      radiance = mix(probeLook(probeDir, material.roughness), radiance, smoothstep(0.5, 0.75, material.roughness));
    }
  #endif
`,Ln=`#define PROBE_RADIUS ${Ce.radius.toFixed(1)}\n#define PROBE_LODS ${(Math.log2(Ce.size)*.8).toFixed(2)}\n`,Rn=e=>!!e.isLight,zn=e=>Rn(e)||e.children.some(e=>e.visible&&zn(e));function Bn(e,t){let n=[],r=e=>{if(e.visible&&!Rn(e)){if(zn(e))return e.children.forEach(r);e.visible=!1,n.push(e)}};for(let n of e.children)t(n)||r(n);return n}var Vn=class{zones=new Map;targets=new Map;of(e){let t=e??``,n=this.zones.get(t);return n||this.zones.set(t,n={uProbe:{value:null},uProbeAt:{value:new D(0,0,0,0)}}),n}capture(e,t,n,r,i){let o=Bn(t,r),s=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;for(let e of this.zones.values())e.uProbeAt.value.w=0,e.uProbe.value=null;for(let r of this.zones.keys()){let o=n.get(r);if(!o)continue;let s=this.targets.get(r);s||(s=new be(Ce.size,{type:p,generateMipmaps:!0,minFilter:re,magFilter:j}),this.targets.set(r,s)),i(...o);let c=new a(.3,Ce.far,s);c.position.set(...o),c.updateMatrixWorld(!0),c.update(e,t)}for(let[e,t]of this.zones){let r=this.targets.get(e),i=n.get(e);r&&i&&(t.uProbe.value=r.texture,t.uProbeAt.value.set(...i,1))}e.shadowMap.autoUpdate=s,o.forEach(e=>e.visible=!0)}job=null;spare=null;get busy(){return!!this.job}refresh(e,t){if(this.job||!this.targets.has(e))return;this.spare??=new be(Ce.size,{type:p,generateMipmaps:!0,minFilter:re,magFilter:j});let n=new a(.3,Ce.far,this.spare);n.coordinateSystem=he,n.updateCoordinateSystem(),n.position.set(...t),n.updateMatrixWorld(!0),this.job={zone:e,spot:t,cam:n,face:0}}step(e,t,n){let r=this.job,i=this.spare;if(!r||!i)return!1;let a=Bn(t,n),o=e.shadowMap.autoUpdate,s=e.getRenderTarget();return e.shadowMap.autoUpdate=!1,i.texture.generateMipmaps=r.face===5,e.setRenderTarget(i,r.face),e.render(t,r.cam.children[r.face]),e.setRenderTarget(s),e.shadowMap.autoUpdate=o,a.forEach(e=>e.visible=!0),++r.face<6?!1:(this.spare=this.targets.get(r.zone),this.targets.set(r.zone,i),this.of(r.zone).uProbe.value=i.texture,this.job=null,!0)}dispose(){this.spare?.dispose(),this.targets.forEach(e=>e.dispose())}},Hn={uRoomDay:{value:new h(.1,.1,.1)},uRoomLamp:{value:0},uRoomLit:{value:0}};function Un(e,t,n){Hn.uRoomDay.value.copy(e),Hn.uRoomLamp.value=t,Hn.uRoomLit.value=n}var Wn=e=>e===`curtain`||e===`ribbon`,Z=e=>e.toFixed(4);function Gn(e){let t=Wn(e);return`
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
`}function Kn(e,t){let n=Wn(e),r=ye,i=n?r.officeBays:1;return`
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
    }`}var qn=[12.8,14.4],Jn={value:0},Yn={value:-100};function Xn(){Jn.value=performance.now()/1e3%3600}var Zn=`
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
`,Qn=`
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
`,$n=`
    #ifdef SURF_MASK
      if (vSurf.y < 1.0 && vSurf.y > -0.3) litter(diffuseColor.rgb, surfFlat, LITTER_AMOUNT);
    #endif`,er=`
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
    #endif`,tr={road:`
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
    ${$n.replace(`LITTER_AMOUNT`,`(0.02 + 0.5 * mask.g * n2.r) * (0.45 + 0.4 * wear)`)}
    ${er.replace(`LOW`,`0.3 * mask.g + 0.07 * mask.r`)}`,pave:`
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
    ${$n.replace(`LITTER_AMOUNT`,`(0.035 + 0.45 * mask.g * n2.r) * (0.45 + 0.4 * wear)`)}
    ${er.replace(`LOW`,`0.18 * mask.g`)}`,soil:`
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
    ROOM_MAIN`},nr=L.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`#ifdef SURF_WORN
    mapN = mix(mapN, texture2D(uWornNormal, vSurf.xz / WORN_TILE).xyz * 2.0 - 1.0, surfWorn);
  #endif
  mapN.xy = mapN.xy * normalScale * (1.0 - 0.97 * surfPuddle) * (1.0 - 0.8 * surfFlat) + surfBump + surfRing;`),rr=`
  vec2 wp = vSurf.xz;
  vec3 w1 = texture2D(uRipple, wp / RIPPLE_A + uTime * vec2(0.021, 0.013)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(uRipple, wp.yx / RIPPLE_B - uTime * vec2(0.011, 0.017)).xyz * 2.0 - 1.0;
  vec2 slope = (w1.xy + w2.yx) * RIPPLE_STRENGTH;
  normal = normalize((viewMatrix * vec4(normalize(vec3(slope.x, 1.0, slope.y)), 0.0)).xyz);
`,ir=e=>`vec2(${e.map(e=>e.toFixed(4)).join(`, `)})`,ar=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,or=[`road`,`pave`,`facade`,`roof`];function sr(e,t,n,r,i=`res`,a=null,o=!1){let s=!!n.mask&&(t===`road`||t===`pave`||t===`soil`),c=!!r&&t===`road`,l=t===`soil`&&e.name.startsWith(`grass`),u=!!a&&or.includes(t),d=!!n.detail&&t===`facade`,f=t===`water`&&e.name===`water`;f&&(e.transparent=!0,e.depthWrite=!1),e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNoise:{value:n.noise},uTone:{value:R.tone[t]},uWet:it,uWetBase:tt,uRain:ot.uRain,uSurfTime:Jn});let p=``,m=t===`water`?``:tr[t];if(s&&(p+=`#define SURF_MASK\n${t===`soil`?``:`#define SURF_RINGS
`}`,Object.assign(e.uniforms,{uGroundMask:{value:n.mask},uGroundRect:{value:n.rect}})),o&&(p+=`#define SURF_SLAB
`),t===`soil`&&Object.assign(e.uniforms,nt,{uWind:ot.uWind}),l&&(p+=`#define SURF_LAWN
`),u&&(p+=`#define SURF_PROBE\n${Ln}`,Object.assign(e.uniforms,a)),c&&(p+=`#define SURF_WORN
`,Object.assign(e.uniforms,{uWornMap:{value:r.map},uWornNormal:{value:r.normal}})),d&&(p+=`#define SURF_DETAIL\n#define FACADE_M ${ir(qn)}\n#define DETAIL_TILE ${U.detailTile.toFixed(2)}\n#define DETAIL_NORMAL ${U.detailNormal.toFixed(2)}\n`,p+=`#define GRIME ${U.grime.toFixed(2)}\n#define PEEL ${(Wn(i)?U.peelOffice:U.peel).toFixed(3)}\n`,e.uniforms.uDetail={value:n.detail}),t===`facade`&&(p+=d?`#define ROOM_FULL
`:`#define FACADE_M ${ir(qn)}\n`,Object.assign(e.uniforms,Hn),m=m.replace(`ROOM_MAIN`,Kn(i,d))),p+=`#define WORN_TILE ${R.wornTile.toFixed(2)}\n#define WORN_SHARE ${ir(R.wornShare)}\n#define WEAR ${ir(R.wear)}\n#define DEFAULT_AGE ${R.defaultAge.toFixed(2)}\n#define DUST ${ar(R.dust)}\n#define DRY ${ar(R.dryGrass)}\n`,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 surfPos = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          surfPos = batchingMatrix * surfPos;
        #endif
        vSurf = (modelMatrix * surfPos).xyz;`),t===`facade`&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
flat varying vec3 vWallN;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vWallN = mat3(modelMatrix) * objectNormal;`),p+=`flat varying vec3 vWallN;
`),t===`water`){e.uniforms.uRipple={value:n.ripple},e.uniforms.uTime=Jn;let t=R.water;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vSurf;
          uniform sampler2D uRipple;
          uniform float uTime;
          #define RIPPLE_A ${t.tiles[0].toFixed(2)}
          #define RIPPLE_B ${t.tiles[1].toFixed(2)}
          #define RIPPLE_STRENGTH ${t.strength.toFixed(3)}`).replace(`#include <normal_fragment_maps>`,rr).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n#ifdef USE_ENVMAP\nradiance *= ${ar(t.reflect)};\n#endif`),f&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float fres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
        diffuseColor.a = mix(${R.pond.clear.toFixed(3)}, ${R.pond.edgeAlpha.toFixed(3)}, fres);
        #include <opaque_fragment>`))}else{if(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${p}${Zn}${t===`soil`?`uniform vec2 uWind;\n${at}`:``}${t===`road`||t===`pave`?Qn:``}${u?Fn:``}${t===`facade`?Gn(i):``}`).replace(`#include <map_fragment>`,`#include <map_fragment>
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
roughnessFactor = mix(clamp(roughnessFactor + surfRough, 0.22, 1.0), 0.06, surfPuddle);`),u&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n${In}`)),t===`facade`){let t=Wn(i)?ye.mirrorOffice:ye.mirror;e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = 0.5 * smoothstep(0.38, 0.46, texture2D(metalnessMap, vMetalnessMapUv).b) * (1.0 - roomGlass); // 0.36 is wood
          roughnessFactor = mix(roughnessFactor, 0.06, roomGlass);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
          material.specularColor = mix(material.specularColor, vec3(${t.toFixed(3)}), roomGlass);
          material.specularColorBlended = mix(material.specularColorBlended, vec3(${t.toFixed(3)}), roomGlass);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = roomGlow;`)}(c||d||s&&t===`pave`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,nr))}},e.customProgramCacheKey=()=>`surf_${t}${f?`c`:``}${t===`facade`?`_${i}`:``}_${+!!s}${c||d?1:0}${+!!u}${+!!o}${l?`g`:``}`}function cr(e,t){let n=R.pond;e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uRipple:{value:t.ripple},uTime:Jn,uWaterLevel:Yn}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          vec3 keep = exp(-d * ${ar(n.absorb)});
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * keep + ${ar(n.murk)} * (1.0 - keep), under);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        float bedUnder = smoothstep(0.0, 0.04, uWaterLevel - vSurf.y);
        roughnessFactor = mix(roughnessFactor, 1.0, bedUnder);`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        reflectedLight.directSpecular *= 1.0 - 0.9 * bedUnder;
        reflectedLight.indirectSpecular *= 1.0 - 0.9 * bedUnder;`)},e.customProgramCacheKey=()=>`pond_bed2`}var lr=[`position`,`normal`,`uv`,`uv1`],ur=new c(new Uint8Array([255,255,255,255]),1,1);ur.channel=1,ur.needsUpdate=!0;var dr=class{r;zones;joinable;copy;group=new E;aoArray=null;batches=new Map;byZone=new Map;shown=new Map;copier=null;constructor(e,t,n,r){this.r=e,this.zones=t,this.joinable=n,this.copy=r,this.group.name=`zone_batches`}addZone(e,t,n){let r=n?this.zones.indexOf(e):-1;n&&r>=0&&this.copyLayer(n,r),t.updateMatrixWorld(!0);let i=[];t.traverse(e=>{let t=e;if(!t.isMesh||t.isBatchedMesh||t.isInstancedMesh)return;let n=t.material.name;if(!this.joinable(n)||!lr.every(e=>t.geometry.getAttribute(e))||!t.geometry.index)return;let a=fr(t,r),o=this.batchFor(n,a),s=o.mesh.addInstance(o.mesh.addGeometry(a));o.verts+=a.getAttribute(`position`).count,o.indices+=a.index.count,o.instances++,i.push({mesh:o.mesh,id:s}),t.visible=!1}),this.byZone.set(e,i),this.shown.set(e,!0)}setVisible(e,t){if(this.shown.get(e)!==t){this.shown.set(e,t);for(let{mesh:n,id:r}of this.byZone.get(e)??[])n.setVisibleAt(r,t)}}dispose(){this.aoArray?.dispose(),this.copier?.mat.dispose();for(let e of this.batches.values())e.mesh.dispose(),e.mesh.material.dispose()}batchFor(e,t){let n=t.getAttribute(`position`).count,r=t.index.count,i=this.batches.get(e);if(!i){let t=this.zones.length,a={maxVerts:Math.max(n*t,1024),maxIndices:Math.max(r*t,3072),maxInstances:t},o=new A(a.maxInstances,a.maxVerts,a.maxIndices,this.material(e));o.name=`zones_${e}`,o.sortObjects=!1,o.castShadow=!1,o.receiveShadow=!0,o.matrixAutoUpdate=!1,this.group.add(o),i={mesh:o,verts:0,indices:0,instances:0,...a},this.batches.set(e,i)}return(i.verts+n>i.maxVerts||i.indices+r>i.maxIndices)&&(i.maxVerts=Math.max(i.maxVerts*2,i.verts+n),i.maxIndices=Math.max(i.maxIndices*2,i.indices+r),i.mesh.setGeometrySize(i.maxVerts,i.maxIndices)),i.instances+1>i.maxInstances&&i.mesh.setInstanceCount(i.maxInstances*=2),i}material(e){let t=this.copy(e);t.aoMap=ur,t.aoMapIntensity=B.aoIntensity;let n=Object.getPrototypeOf(t),r=t.onBeforeCompile,i=t.customProgramCacheKey===n.customProgramCacheKey?r.toString():t.customProgramCacheKey(),a=this.array(4);return t.onBeforeCompile=(e,n)=>{r.call(t,e,n),e.uniforms.uAoArray={value:a.texture},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aoLayer;
varying float vAoLayer;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vAoLayer = aoLayer;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform highp sampler2DArray uAoArray;
varying float vAoLayer;`).replace(`#include <aomap_fragment>`,L.aomap_fragment.replace(`texture2D( aoMap, vAoMapUv ).r`,`( vAoLayer < 0.0 ? 1.0 : texture( uAoArray, vec3( vAoMapUv, vAoLayer ) ).r )`))},t.customProgramCacheKey=()=>`${i}|zone-ao-array`,t}array(e){return this.aoArray||=new k(e,e,this.zones.length,{format:l,type:de,depthBuffer:!1,generateMipmaps:!0,minFilter:re,magFilter:j,wrapS:O,wrapT:O}),this.aoArray}copyLayer(e,t){let n=(e.mipmaps?.[0]??e.image)?.width??2048,i=this.array(n);if(i.width!==n&&this.byZone.size===0&&i.setSize(n,n,this.zones.length),!this.copier){let e=new w({uniforms:{src:{value:null}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D src;
varying vec2 vUv;
void main() { gl_FragColor = vec4( texture2D( src, vUv ).r, 0.0, 0.0, 1.0 ); }`,depthTest:!1,depthWrite:!1}),t=new r(new _e(2,2),e);t.frustumCulled=!1;let n=new b;n.add(t),this.copier={scene:n,cam:new s(-1,1,1,-1,0,1),mat:e}}this.copier.mat.uniforms.src.value=e;let a=this.r.getRenderTarget(),o=this.r.getActiveCubeFace(),c=this.r.getActiveMipmapLevel();this.r.setRenderTarget(i,t),this.r.render(this.copier.scene,this.copier.cam),this.r.setRenderTarget(a,o,c),this.copier.mat.uniforms.src.value=null}};function fr(e,t){let n=e.geometry,r=new N;for(let e of lr){let t=n.getAttribute(e);r.setAttribute(e,new P(lt(t),t.itemSize))}return r.setIndex(new P(Uint32Array.from(n.index.array),1)),r.applyMatrix4(e.matrixWorld),r.setAttribute(`aoLayer`,new P(new Float32Array(r.getAttribute(`position`).count).fill(t),1)),r}var pr=128,mr=.65,hr=.42,gr={CRACK:0,BREAK:1},Q=new Float32Array(1024),_r=new c(Q,pr,2,T,C);_r.needsUpdate=!0;var vr={uBroken:{value:_r},uBrokenCount:{value:0}},yr=0;function br(e,t,n){for(let r=0;r<vr.uBrokenCount.value;r++){if(t!==null&&Q[(pr+r)*4]!==t)continue;let i=Q[r*4+3]*n;if((e.x-Q[r*4])**2+(e.y-Q[r*4+1])**2+(e.z-Q[r*4+2])**2<i*i)return!0}return!1}function xr(e){return br(e,gr.BREAK,.75)}function Sr(e){return br(e,gr.CRACK,.85)||xr(e)}function Cr(e,t,n){Q.set([e.x,e.y,e.z,t],yr*4),Q.set([n,Math.random()*100,0,0],(pr+yr)*4),yr=(yr+1)%pr,vr.uBrokenCount.value=Math.min(pr,vr.uBrokenCount.value+1),_r.needsUpdate=!0}function wr(e,t=mr){Cr(e,t,gr.BREAK)}function Tr(e,t=hr){Cr(e,t,gr.CRACK)}function Er(e,t){for(let n=0;n<vr.uBrokenCount.value;n++)(e.x-Q[n*4])**2+(e.y-Q[n*4+1])**2+(e.z-Q[n*4+2])**2<t*t&&(Q[n*4+3]=0);_r.needsUpdate=!0}function Dr(){Q.fill(0),yr=0,vr.uBrokenCount.value=0,_r.needsUpdate=!0}var Or=`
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
  }`;function kr(e,t,n=`true`){let r=e.customProgramCacheKey(),i=e.onBeforeCompile;e.onBeforeCompile=(r,a)=>{i.call(e,r,a),Object.assign(r.uniforms,vr),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        ${Or}`).replace(`#include <opaque_fragment>`,`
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
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|glass2_${+!!t}_${n.length}`}var Ar={value:0};function jr(){Ar.value=performance.now()/1e3%3600}var Mr=6,Nr=.25;function Pr(e){e.onBeforeCompile=e=>{e.uniforms.uTime=Ar;let t=`vec2(floor(uTime / ${Mr.toFixed(1)}) * ${Nr}, 0.0)`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          diffuseColor *= texture2D(map, vMapUv + ${t});
        #endif`).replace(`#include <emissivemap_fragment>`,`#ifdef USE_EMISSIVEMAP
          totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv + ${t}).rgb;
        #endif`)},e.customProgramCacheKey=()=>`screenCycle`}function Fr(e,t){e.onBeforeCompile=e=>{e.uniforms.uTime=Ar,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        totalEmissiveRadiance *= fairyBlink(vBlinkPos, ${t.toFixed(1)}, uTime);`)},e.customProgramCacheKey=()=>`fairy${t}`}var Ir=`
  vec4 propPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    propPos = batchingMatrix * propPos;
  #endif
  #ifdef USE_INSTANCING
    propPos = instanceMatrix * propPos;
  #endif
  propPos = modelMatrix * propPos;`,Lr=.24,Rr=[.06,.25],zr=(e,t)=>Math.abs(e-Rr[0])<.02&&Math.abs(t-Rr[1])<.05;function Br(e,t){e.onBeforeCompile=e=>{Object.assign(e.uniforms,Nt,{uNoise:{value:t},uWet:it,uWetBase:tt}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;
varying vec3 vProp;
varying float vBurnt;
varying float vScar;
varying float vWetness;
uniform float uWet, uWetBase;`+Pt).replace(`#include <color_vertex>`,`#include <color_vertex>
        vFinish = uv;
        vBurnt = 0.0;
        vScar = 0.0;
        #ifdef USE_BATCHING_COLOR
          if (abs(uv.x - ${Lr.toFixed(2)}) > 0.02) vColor = vec4(color.rgb, 1.0);
          // a black instance colour marks a burnt-out wreck (PropField.burn)
          if (getBatchingColor(getIndirectIndex(gl_DrawID)).r < 0.001) {
            vBurnt = 1.0;
            vColor = vec4(color.rgb * 0.05 + vec3(0.014, 0.01, 0.008), 1.0);
          } else if (getBatchingColor(getIndirectIndex(gl_DrawID)).b > 2.0) {
            // blue above 2 marks a shot-up shop panel that still stands (PropField.scar)
            vScar = 1.0;
            vColor = vec4(color.rgb, 1.0);
          }
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${Ir}\nvProp = propPos.xyz;\nvWetness = uWet > uWetBase ? (uWet - uWetBase) * openSky(vProp + vec3(0.0, 0.9, 0.0)) : 0.0;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vFinish;
        varying vec3 vProp;
        varying float vBurnt;
        varying float vScar;
        varying float vWetness;
        uniform sampler2D uNoise;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float propFine = texture2D(uNoise, vec2(vProp.x + vProp.z, vProp.y * 1.7) / 1.9).g;
        float propWide = texture2D(uNoise, vec2(vProp.x - vProp.z, vProp.y) / 7.3).r;
        float propDirt = 0.55 * smoothstep(0.55, 0.0, vProp.y) * (0.35 + 0.65 * propFine) + 0.22 * smoothstep(0.6, 1.0, propWide * 0.6 + propFine * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.94 + 0.1 * propFine), vec3(${R.dust.map(e=>e.toFixed(3)).join(`, `)}), propDirt * 0.6 * (1.0 - 0.6 * vWetness));
        diffuseColor.rgb *= 1.0 - 0.16 * vWetness * smoothstep(0.2, 0.6, vFinish.x);
        // a scarred panel: dulled, and pocked where the noise is high
        diffuseColor.rgb *= 1.0 - vScar * (0.22 + 0.6 * smoothstep(0.5, 0.66, propFine));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = max(clamp((vFinish.x + 0.5 * propDirt + 0.08 * propFine) * (1.0 - 0.5 * vWetness * (0.6 + 0.4 * propFine)), 0.05, 1.0), vBurnt * 0.92);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y * (1.0 - 0.6 * propDirt) * (1.0 - vBurnt);`)},e.customProgramCacheKey=()=>`prop_finish`,kr(e,!1,`abs(vFinish.x - ${Rr[0]}) < 0.02 && abs(vFinish.y - ${Rr[1]}) < 0.05`)}function Vr(e){let t=B.foliage;e.onBeforeCompile=e=>{e.uniforms.uTime=Ar,e.uniforms.uWind=ot.uWind,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`).replace(`#include <normal_fragment_begin>`,`
        #ifdef FLAT_SHADED
          vec3 normal = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        #else
          vec3 normal = normalize(vNormal);
        #endif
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
        reflectedLight.indirectDiffuse *= ${t.skyShare.toFixed(2)};`)},e.customProgramCacheKey=()=>`prop_foliage`}var Hr={xmas_red:0,xmas_gold:0,xmas_white:0,xmas_green:1,xmas_blue:1},Ur=class e{base=new Map;nightEmissive=new Set;facadeKit;noise;rect;zoneCache=new Map;surfaceHooks=new Map;probes=null;groundMask=null;probeNames=new Set;special=new Set;static async load(t,r,i=B.anisotropy,a=!0,o=!0){let s=new e;a&&(s.probes=new Vn);let c=await F.json(`map/textures/materials.json`);s.facadeKit=c.facade_kit;let l=Math.min(i,t.capabilities.getMaxAnisotropy()),u=(e,t)=>F.texture(`map/textures/${e}`).then(e=>(e.flipY=!1,e.wrapS=e.wrapT=f,e.colorSpace=t?S:``,e.anisotropy=l,e)),d=r.playArea,[p,m,h,g]=await Promise.all([u(`ground_noise.png`,!1),u(`water_ripple.png`,!1),a?u(`ground_mask.png`,!1):null,a?u(`plaster_detail.png`,!1):null]);h&&(h.wrapS=h.wrapT=O),s.noise=p;let _=s.rect=[d.minE,d.minN,d.maxE-d.minE,d.maxN-d.minN];h&&(s.groundMask=new Lt(t,h,_));let v={noise:p,ripple:m,mask:s.groundMask?.texture??null,detail:g,rect:_};return await Promise.all(Object.entries(c).map(async([e,t])=>{let r=new n({name:e,vertexColors:!!t.vertexColors});if(t.cutout)r.map=await u(`${e}_basecolor.png`,!0),r.map.wrapS=r.map.wrapT=O,r.roughness=t.rough??.7,r.alphaTest=B.foliage.alphaTest,r.side=2,Vr(r);else if(t.flat)r.color.setRGB(...t.color??[.8,.8,.8],S),r.roughness=t.rough??.7,r.metalness=t.metal??0,t.finish&&Br(r,p),t.emissive&&(r.emissive.setRGB(...t.emissive,S),r.emissiveIntensity=t.emissiveStrength??1),t.alpha!==void 0&&(r.side=2,r.transparent=!0,r.opacity=t.alpha,r.depthWrite=!1,r.forceSinglePass=!o);else{let[n,i,a]=await Promise.all([u(`${e}_basecolor.jpg`,!0),u(`${e}_orm.jpg`,!1),o?u(`${e}_normal.jpg`,!1):null]);if(r.map=n,r.roughnessMap=i,r.metalnessMap=i,r.roughness=1,r.metalness=1,r.normalMap=a,t.repeat)for(let e of[n,i,a])e?.repeat.setScalar(t.repeat);t.surface&&t.surface!==`facade`&&(r.metalnessMap=null,r.metalness=0),t.maps?.includes(`emissive`)&&(r.emissiveMap=await u(`${e}_emissive.jpg`,!0),r.emissive.set(0xffffff),r.emissiveIntensity=0,s.nightEmissive.add(r))}e===`invisible`&&(r.visible=!1);let i=R.overlayOffset[e];i&&(r.polygonOffset=!0,r.polygonOffsetFactor=i/4,r.polygonOffsetUnits=i);let c=Ye.materials[e]===`glass`&&!t.emissive;if(c&&!t.surface){let n=e=>kr(e,t.alpha!==void 0);s.special.add(e),s.surfaceHooks.set(e,n),n(r)}if(t.surface){let n=t.surface;or.includes(n)&&s.probeNames.add(e),c&&s.special.add(e);let i=t.worn&&a?{map:await u(`${t.worn}_basecolor.jpg`,!0),normal:await u(`${t.worn}_normal.jpg`,!1)}:null,o=(e,r)=>{sr(e,n,v,i,t.facade,s.probes?.of(r??null)??null,t.slabs),c&&kr(e,!1)};s.surfaceHooks.set(e,o),o(r)}if(t.pond){let t=e=>cr(e,v);s.special.add(e),s.surfaceHooks.set(e,t),t(r)}e===`mtsscreen`&&(s.special.add(e),s.surfaceHooks.set(e,Pr),Pr(r));let l=Hr[e];if(l!==void 0&&t.emissive){let t=e=>Fr(e,l);s.special.add(e),s.surfaceHooks.set(e,t),t(r)}s.base.set(e,r)})),s}get(e){let t=this.base.get(e.replace(/\.\d+$/,``));if(!t)throw Error(`material ${e} not in materials.json`);return t}joinable(e){let t=this.base.get(e.replace(/\.\d+$/,``));return!t||t.transparent||!t.visible||t.vertexColors||t.name.startsWith(`water`)||this.nightEmissive.has(t)&&this.probes||this.special.has(t.name)?!1:!this.probes||!this.probeNames.has(t.name)}joinedCopy(e){let t=this.get(e),n=t.clone();return n.name=t.name,this.surfaceHooks.get(t.name)?.(n),this.nightEmissive.has(t)&&this.nightEmissive.add(n),n}forZone(e,t,n){if(!n||e.startsWith(`water`))return this.get(e);let r=`${t}|${e}`,i=this.zoneCache.get(r);if(!i){let a=this.get(e);i=a.clone(),this.surfaceHooks.get(a.name)?.(i,t),i.aoMap=n,i.aoMapIntensity=B.aoIntensity,this.nightEmissive.has(a)&&this.nightEmissive.add(i),this.zoneCache.set(r,i)}return i}lampStrength=new Map;setNight(e){for(let t of[`gate_led`,`lamp_glow`,`xmas_red`,`xmas_green`,`xmas_gold`,`xmas_blue`,`xmas_white`]){let n=this.base.get(t);n&&(this.lampStrength.has(t)||this.lampStrength.set(t,n.emissiveIntensity),n.emissiveIntensity=this.lampStrength.get(t)*te.clamp(e/B.nightWindowStrength,B.lampDay,1))}for(let t of this.nightEmissive)t.emissiveIntensity=e;ke()}},Wr=new x,Gr=new M,Kr=new M(0,1,0),qr=new h,Jr=new h(0,0,0),Yr=new h(1,1,4);function Xr(e){for(let[t,n]of Object.entries(e.attributes))n.array instanceof Float32Array&&!n.isInterleavedBufferAttribute||e.setAttribute(t,new P(lt(n),n.itemSize));return e}function Zr(e,t){let n=new Map;e.updateMatrixWorld(!0);for(let r of e.children){let e=[];r.traverse(n=>{let r=n;if(!r.isMesh)return;let i=Xr(r.geometry.clone());i.applyMatrix4(r.matrixWorld),i.getAttribute(`color_1`)&&(i.setAttribute(`color`,i.getAttribute(`color_1`)),i.deleteAttribute(`color_1`)),e.push({geometry:i,material:t.get(r.material.name)})}),n.set(r.name,e)}return n}function Qr(e){if(!e.index){let t=e.attributes.position.count,n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new P(n,1))}return e}var $r=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`),ei=e=>e.alphaTest>0;function ti(e,t){let n=e.filter(e=>ei(e.material)===t).map(({geometry:e})=>{let n=new N;return n.setAttribute(`position`,e.getAttribute(`position`)),t&&n.setAttribute(`uv`,e.getAttribute(`uv`)),n.setIndex(Qr(e).index),n});return n.length?ae(n):null}var ni=new t,$=new _,ri=new _,ii=new _,ai=new _,oi=new _,si=new M,ci=new M,li=new M,ui=new M,di=new ne,fi=class{group=new E;placements=[];byName=new Map;paintOf=new Map;last=new M(1/0,0,0);cullScale=1;shadowRange=je.defaultMaxFar+B.propShadow.margin;moving=[];constructor(e,t,n,r=[]){this.group.name=`props`;let i=new Map,a=[],o={...e.props};for(let e of r)dt[e]&&(o[e]=[...o[e]??[],[0,0,-50,0,1]]);for(let[e,r]of Object.entries(o)){let o=dt[e];if(!o)continue;let s=n[e]??{levels:[e],distances:[0],cull:1/0,tris:[],authored:!1},c=o.cull!==`small`,l=new Map;s.levels.forEach((e,n)=>{let r=new Map;for(let n of t.get(e)??[])r.set(n.material,[...r.get(n.material)??[],Qr(n.geometry)]);for(let[e,t]of r){let r=t.length===1?t[0]:ae(t);if(!r)continue;let a=`${e.uuid}|${$r(r)}|${c}`;i.has(a)||i.set(a,{key:a,material:e,cast:c,geos:[]}),i.get(a).geos.push(r);let o=l.get(a)??s.levels.map(()=>null);o[n]=r,l.set(a,o)}});let u=[];if(c){let n=Math.min(1,s.levels.length-1),r=e.startsWith(`tree_`)?n:s.levels.length-1;for(let e of[!1,!0]){let i=[n,r].map(n=>ti(t.get(s.levels[n])??[],e));i[0]&&i[1]&&u.push({leafy:e,geos:[i[0],r===n?i[0]:i[1]]})}}a.push({name:e,chain:s,list:r,batches:l,shadows:u})}let s=new Map,c=new Map;for(let e of i.values()){let t=a.reduce((t,n)=>t+(n.batches.has(e.key)?n.list.length:0),0),n=e.geos.reduce((e,t)=>e+t.attributes.position.count,0),r=e.geos.reduce((e,t)=>e+t.index.count,0),i=new A(t,n,r,Me(e.material));i.name=`props_${e.material.name}${e.cast?``:`_small`}`,i.castShadow=!1,i.receiveShadow=!0,i.sortObjects=!1;for(let t of e.geos)c.set(t,i.addGeometry(t));s.set(e.key,i),this.group.add(i)}let l=[!1,!0].map(e=>{let n=a.flatMap(t=>t.shadows.filter(t=>t.leafy===e).map(e=>({n:t.list.length,geos:new Set(e.geos)})));if(!n.length)return null;let r=n.flatMap(e=>[...e.geos]),i=[...t.values()].flat().find(e=>ei(e.material))?.material,o=new A(n.reduce((e,t)=>e+t.n,0),r.reduce((e,t)=>e+t.attributes.position.count,0),r.reduce((e,t)=>e+t.index.count,0),e?i:Pe);o.name=`props_shadow_${e?`leaves`:`solid`}`,o.layers.set(3),o.castShadow=!0,o.sortObjects=!1;for(let e of r)c.set(e,o.addGeometry(e));return this.group.add(o),o}),u=new _;for(let{name:e,chain:t,list:n,batches:r,shadows:i}of a){let a=B.paint[e];for(let[o,[d,f,p,m,h]]of n.entries()){u.compose(new M(d,p,-f),Wr.setFromAxisAngle(Kr,m),Gr.set(h,h,h));let n=[];for(let[e,t]of r){let r=s.get(e),i=t.map(e=>e?c.get(e):-1),l=i.find(e=>e>=0),d=r.addInstance(l);r.setMatrixAt(d,u),r.setVisibleAt(d,!1),a&&r.material.name===`props_atlas`&&r.setColorAt(d,qr.setRGB(...a[o*5%a.length],S)),n.push({mesh:r,inst:d,geo:i})}let g=i.map(e=>{let t=l[+!!e.leafy],n=[c.get(e.geos[0]),c.get(e.geos[1])],r=t.addInstance(n[0]);return t.setMatrixAt(r,u),t.setVisibleAt(r,!1),{mesh:t,inst:r,geo:n}}),_={pos:new M(d,p,-f),near:t.distances,cull:t.cull,level:-2,entries:n,shadows:g,shadowLevel:-1,home:u.clone()};this.placements.push(_),this.byName.has(e)||this.byName.set(e,[]),this.byName.get(e)[o]=_}}let d=new Map;for(let t of r){let n=d.get(t)??e.props?.[t]?.length??0,r=this.byName.get(t)?.[n];r&&(this.moving.push(r),this.movingNames.push(t)),d.set(t,n+1)}}movingNames=[];moverOf(e,t){let n=0;for(let r=0;r<this.movingNames.length;r++)if(this.movingNames[r]===e&&n++===t)return r;return-1}move(e,t,n,r,i){let a=this.moving[e];if(a&&(a.pos.set(t,n,r),$.compose(a.pos,Wr.setFromAxisAngle(Kr,i),Gr.set(1,1,1)),this.select(a,this.last),!(a.level<0&&a.shadowLevel<0))){for(let e of a.entries)e.mesh.setMatrixAt(e.inst,$);for(let e of a.shadows)e.mesh.setMatrixAt(e.inst,$)}}raycast(e,t,n){let r=n,i=!1,a=!1,o=new M;for(let n of this.placements){if(n.gone)continue;let s=n.pos.x-e.x,c=n.pos.z-e.z;if(!(s*s+c*c>90))for(let s of n.entries){if(ei(s.mesh.material)||s.geo[0]<0)continue;s.mesh.getMatrixAt(s.inst,$),ni.origin.copy(e),ni.direction.copy(t),ni.applyMatrix4(oi.copy($).invert());let n=ni.direction.length();if(s.mesh.getBoundingBoxAt(s.geo[0],di)&&(!ni.intersectBox(di,ui)||!di.containsPoint(ni.origin)&&ui.distanceTo(ni.origin)/n>=r))continue;let{start:c,count:l}=s.mesh.getGeometryRangeAt(s.geo[0]),u=s.mesh.geometry.index,d=s.mesh.geometry.getAttribute(`position`);for(let e=c;e<c+l;e+=3){if(si.fromBufferAttribute(d,u.getX(e)),ci.fromBufferAttribute(d,u.getX(e+1)),li.fromBufferAttribute(d,u.getX(e+2)),!ni.intersectTriangle(si,ci,li,!1,ui))continue;let t=ui.distanceTo(ni.origin)/n;if(t>=r)continue;r=t,i=!0;let c=s.mesh.geometry.getAttribute(`uv`);a=s.mesh.material.name===`props_atlas`&&!!c&&zr(c.getX(u.getX(e)),c.getY(u.getX(e))),o.copy(ci.sub(si).cross(li.sub(si))).transformDirection($)}}}return i?(o.dot(t)>0&&o.negate(),{point:e.clone().addScaledVector(t,r),normal:o,glass:a}):null}rocking=new Map;rock(e,t,n,r){let i=this.byName.get(e)?.[t];if(!i)return;let a=this.rocking.get(i);a||(a={base:i.entries.map(e=>e.mesh.getMatrixAt(e.inst,new _)),shadowBase:i.shadows.map(e=>e.mesh.getMatrixAt(e.inst,new _)),axis:new M(1,0,0),a:0,w:0},this.rocking.set(i,a));let o=new M().crossVectors(Kr,n);o.lengthSq()<1e-6||(Math.abs(a.a)<.001&&Math.abs(a.w)<.01&&a.axis.copy(o.normalize()),a.w+=r*Math.sign(o.normalize().dot(a.axis)||1))}stepRock(e){for(let[t,n]of this.rocking){n.w+=(-160*n.a-7*n.w)*e,n.a=te.clamp(n.a+n.w*e,-.06,.06);let r=Math.abs(n.a)<2e-4&&Math.abs(n.w)<.002;$.makeTranslation(t.pos.x,t.pos.y,t.pos.z).multiply(ri.makeRotationAxis(n.axis,r?0:n.a)).multiply(ii.makeTranslation(-t.pos.x,-t.pos.y,-t.pos.z)),t.entries.forEach((e,t)=>e.mesh.setMatrixAt(e.inst,ai.multiplyMatrices($,n.base[t]))),t.shadows.forEach((e,t)=>e.mesh.setMatrixAt(e.inst,ai.multiplyMatrices($,n.shadowBase[t]))),r&&this.rocking.delete(t)}}burn(e,t,n){this.mark(e,t,n,Jr)}scar(e,t,n){this.mark(e,t,n,Yr)}mark(e,t,n,r){let i=this.byName.get(e)?.[t];if(i){for(let e of i.entries){let t=e.mesh.material.name;if(t===`lamp_glow`&&r===Jr&&(e.off=n),t===`props_atlas`){if(n&&!this.paintOf.has(e)){let t=new h(1,1,1);e.mesh._colorsTexture&&e.mesh.getColorAt(e.inst,t),this.paintOf.set(e,t),e.mesh.setColorAt(e.inst,r)}else!n&&this.paintOf.has(e)&&(e.mesh.setColorAt(e.inst,this.paintOf.get(e)),this.paintOf.delete(e))}}for(let e of i.entries)e.mesh.setVisibleAt(e.inst,!e.off&&i.level>=0&&e.geo[i.level]>=0)}}get moverCount(){return this.moving.length}pose(e,t,n){let r=this.byName.get(e)?.[t];if(!r)return;this.rocking.delete(r);let i=n??r.home;r.pos.setFromMatrixPosition(i);for(let e of r.entries)e.mesh.setMatrixAt(e.inst,i);for(let e of r.shadows)e.mesh.setMatrixAt(e.inst,i);this.select(r,this.last)}homeOf(e,t){return this.byName.get(e)?.[t]?.home}hide(e,t,n){let r=this.byName.get(e)?.[t];r&&!!r.gone!==n&&(r.gone=n,r.level=-2,r.shadowLevel=-2,this.select(r,this.last))}get instanceCount(){return this.placements.length}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<B.propRefreshDistance**2)return!1;this.last.copy(e);for(let t of this.placements)this.select(t,e);return!0}select(e,t){let n=e.pos.distanceTo(t),r=-1;if(n<e.cull*this.cullScale&&!e.gone){for(let t=e.near.length-1;t>=0;t--)if(n>=e.near[t]){r=t;break}}let i=n>this.shadowRange||e.gone?-1:n<B.propShadow.near?0:1;if(i!==e.shadowLevel){e.shadowLevel=i;for(let t of e.shadows)i!==-1&&t.mesh.setGeometryIdAt(t.inst,t.geo[i]),t.mesh.setVisibleAt(t.inst,i>=0)}if(r!==e.level){e.level=r;for(let t of e.entries){let e=r>=0?t.geo[r]:-1;e>=0&&t.mesh.setGeometryIdAt(t.inst,e),t.mesh.setVisibleAt(t.inst,e>=0&&!t.off)}}}},pi=class{scene;renderer;lib;meta;sun=new m;hemi=new e;lamps=null;preset=`golden`;onApply;onEnvironment;shareEnvironment(e){this.onEnvironment=e,this.scene.environment&&e(this.scene.environment,this.scene.environmentIntensity)}sky=new Je;weather;skyLight;skyData=null;horizon=new h;lightDue=0;cameraFar=1/0;onParticleLight;shareParticleLight(e){this.onParticleLight=e,this.applyLamps()}constructor(e,t,n,r,i){this.scene=e,this.renderer=t,this.lib=n,this.meta=r,this.weather=new Mt(t,e,this.sky,i),this.skyLight=new We(t);let a=B.shadow;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(a.mapSize,a.mapSize);let o=this.sun.shadow.camera;o.left=o.bottom=-a.halfExtent,o.right=o.top=a.halfExtent,o.near=1,o.far=a.far,this.sun.shadow.bias=a.bias,this.sun.shadow.normalBias=a.normalBias,this.sun.shadow.camera.layers.enable(3),e.add(this.sun,this.sun.target,this.hemi,this.sky.mesh)}cascades=null;useCascades(e,t){this.cascades?.dispose(),this.cascades=null,this.sun.visible=!t,t?(this.cascades=new De(this.scene,e,t,this.sunDir(),e=>this.lamps?.patch(e)),this.apply(this.preset)):(this.sun.visible=!0,this.sun.castShadow=!1)}prepare(){this.cascades?this.cascades.prepare(this.scene):this.lamps?.patchAll(this.scene)}update(){this.cascades||this.prepare(),this.cascades?.update(this.scene)}useLamps(e){let t=[];for(let[e,n]of Object.entries(z.props))for(let[r,i,a,o]of this.meta.props?.[e]??[])t.push({x:r+Math.cos(o)*n.arm,y:a+n.height,z:-(i+Math.sin(o)*n.arm),power:n.power});for(let[e,n,r,i,a]of this.meta.plazaLamps??[])t.push({x:e,y:r,z:-n,power:i,tint:a});t.length&&(this.lamps=new Ht(t,e)),this.applyLamps()}applyLamps(){let e=Ue[this.preset],t=new h().setRGB(...e.lamps.color,S).multiplyScalar(e.lamps.intensity);this.lamps?.setColor(t);let n=this.weather.look,r=new h(...e.sky.lightTint).multiplyScalar(e.sky.environment*n.light),i=new h().setRGB(...e.sun.color,S).multiplyScalar(e.sun.intensity*n.sun/Math.PI);this.onParticleLight?.(this.sunDir(),i,r,t.multiplyScalar(1/Math.PI))}async warmOther(e){await this.lamps?.withOther(e)}warmOtherSky(){Ke(this.renderer,this.preset===`golden`?`night`:`golden`).then(e=>this.renderer.initTexture(e.dome),()=>void 0)}lampAt(e){return this.lamps?.at(e)??0}patchLamps(e){this.lamps?.patchAll(e)}sunDir(e=new M){let t=Ue[this.preset],n=t.sun.azimuthDeg*Math.PI/180,r=t.sun.elevationDeg*Math.PI/180;return e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}focus(e){let t=this.sunDir();this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(t,B.shadow.far/2),this.sun.target.updateMatrixWorld()}async applySky(e,t=Ue[e]){let n=await Ke(this.renderer,e);if(this.preset!==e)return;let r=new h(...t.sky.tint).multiplyScalar(t.sky.background);this.skyData=n,this.horizon.copy(n.horizon).multiply(r),this.scene.background=new h;let i=new h().setRGB(...t.sun.color,S).multiplyScalar(t.sun.intensity*Se.sunDiscStrength);this.sky.set(n,r,this.sunDir(),i,t.heavens.stars>0),this.weather.horizon.copy(this.horizon),this.weather.setPreset(e,this.sunDir()),this.lightDue=0,this.applyWeather(0),this.weather.settle(),this.onApply?.()}sunBase=new h;hemiBase=new h;dirNow=new M;roomDay=new h;applyWeather(e){let t=Ue[this.preset],n=this.weather.look,r=t.sun.intensity*n.sun;this.sunDir(this.dirNow),this.sun.intensity=r,this.cascades?.setLight(this.sunBase.setRGB(...t.sun.color,S),r,this.dirNow);let i=Math.max(n.flash.r,n.flash.g,n.flash.b);this.hemi.intensity=t.hemi.intensity*n.light+i,this.hemi.color.setRGB(...t.hemi.sky,S),i>0&&this.hemi.color.lerp(this.hemiBase.copy(n.flash).multiplyScalar(1/i),i/this.hemi.intensity);let a=this.skyData;if(!a)return;let o=this.scene.fog;o.color.copy(this.horizon).lerp(n.overcast,n.grey),this.sky.uniforms.uFog.value.copy(o.color),this.weather.horizon.copy(o.color),this.scene.background.copy(o.color);let s=Math.min(t.fog.far,this.cameraFar*Se.fogFarFraction);o.near=te.lerp(t.fog.near,n.fogNear,n.fog),o.far=te.lerp(s,Math.min(s,n.fogFar),Math.sqrt(n.fog)),this.renderer.toneMappingExposure=t.exposure*n.exposure,tt.value=t.wet,it.value=t.wet+(1-t.wet)*n.wet,this.scene.environmentIntensity=t.sky.environment*n.light,(this.lightDue-=e)>0||(this.lightDue=Se.lightEvery,this.scene.environment=this.skyLight.bake(a,n.grey,n.tint,n.aurora),this.onEnvironment?.(this.scene.environment,this.scene.environmentIntensity),Un(this.roomDay.setRGB(...t.sky.lightTint).multiplyScalar(t.sky.environment*n.light*t.rooms.day*te.lerp(1,.8,n.grey)),t.rooms.lamp,Math.max(t.rooms.lit,n.lit)),this.applyLamps())}apply(e){this.preset=e;let t=Ue[e],n=e=>new h().setRGB(...e,S);this.sun.color=n(t.sun.color),this.sun.intensity=t.sun.intensity,this.cascades?.setLight(this.sun.color,t.sun.intensity,this.sunDir()),this.hemi.color=n(t.hemi.sky),this.hemi.groundColor=n(t.hemi.ground),this.hemi.intensity=t.hemi.intensity,this.skyData=null;let r=n(t.sky.horizon);return this.scene.background=r.clone().lerp(n(t.sky.top),.35),this.scene.fog=new o(n(t.fog.color),t.fog.near,Math.min(t.fog.far,this.cameraFar*Se.fogFarFraction)),this.applySky(e,t),this.renderer.toneMappingExposure=t.exposure,this.lib.setNight(t.emissive*B.nightWindowStrength),tt.value=it.value=t.wet,Un(new h(...t.sky.lightTint).multiplyScalar(t.sky.environment*t.rooms.day),t.rooms.lamp,t.rooms.lit),this.applyLamps(),this.focus(this.sun.target.position),this.onApply?.(),t}};function mi(e,t){let n=F.manifest.priority.spawnRadius,r=e=>Math.hypot(Math.max(e.minE-t[0],0,t[0]-e.maxE),Math.max(e.minN-t[1],0,t[1]-e.maxN)),i=[...e.zones].sort((e,t)=>r(e)-r(t));return{critical:i.filter((e,t)=>t===0||r(e)<=n).map(e=>e.name),rest:[...i.filter((e,t)=>!(t===0||r(e)<=n)).map(e=>e.name),`skyline`]}}function hi(e,t){let n=[(t.minE+t.maxE)/2,(t.minN+t.maxN)/2],r=1/0,i=n;for(let t of[`manhole`,`streetlight`,`taxi`,`auto`]){for(let[a,o,s]of e.props?.[t]??[]){let e=Math.hypot(a-n[0],o-n[1]);Math.abs(s)<.5&&e<r&&([r,i]=[e,[a,o]])}if(r<60)break}return[i[0],Ce.height,-i[1]]}async function gi(e,t,n,i={}){let a=await F.init(t);Yn.value=n.water?.[0]?.surface??-100;let o=i.focus??[n.spawns.A[0].p[0],n.spawns.A[0].p[1]],s=i.onStage??(()=>void 0),c=new E;c.name=`environment`;let{critical:l,rest:u}=mi(n,o),d=[...n.zones.map(e=>e.name),`skyline`],f=new Set,p=[],m=null,g=0,_={colour:new h,intensity:0},v=()=>{if(!m||g===0)return;let e=performance.now();if(e>=g){m.emissive.copy(_.colour),m.emissiveIntensity=_.intensity,g=0;return}let t=e/1e3,{hz:n,peak:r}=Qe.lightShow;m.emissive.setHSL(t*n%1,1,.55),m.emissiveIntensity=_.intensity*(1+(r-1)*(.5+.5*Math.sin(t*Math.PI*2*n*4)))},y=[],b=new ft(t),x=[],S=i.quality?.zoneFarDistance??we.farDistance,C=i.quality?.skylineImpostorDistance??we.skylineImpostorDistance,w=F.has(Le(`pvs.json`))?await F.json(Le(`pvs.json`)):null,T=e=>w?w.zones.indexOf(e):-1,D=null,O=async e=>{let t=Ee(),n=new E;n.name=`skyline`;let r=new ne().setFromObject(e),i=we.skylineBlock,a=[],o=Math.floor(r.min.x/i)*i,s=Math.floor(r.min.z/i)*i,c=0,l=0;for(let e=o;e<r.max.x;e+=i,c++){l=0;for(let t=s;t<r.max.z;t+=i,l++)a.push({box:new ne(new M(e,r.min.y,t),new M(e+i,r.max.y,t+i))})}let u=(e,t)=>{let n=Math.floor((e-o)/i),r=Math.floor((t-s)/i);return n>=0&&n<c&&r>=0&&r<l?n*l+r:-1},d=new Map,f=[];for(let[n,r]of await Et(St(e,u),t))for(let[e,t]of r)for(let r of t){let t=`${e.uuid}|${Ct(r)}`;d.has(t)||d.set(t,{material:e,items:[]}),d.get(t).items.push({block:n,geo:r})}for(let[n,r]of await Et(xt(e,{reader:b},u),t))f.push({block:n,geo:r});await Ne();let p=new Set([...f.map(e=>e.block),...[...d.values()].flatMap(e=>e.items.map(e=>e.block))]),m=new Map;for(let e of p){let t={box:a[e].box,near:[],far:null,state:-1};m.set(e,t),x.push(t)}for(let{material:e,items:t}of d.values()){let{mesh:r,ids:i}=wt(t.map(e=>e.geo),Me(e),`skyline_${e.name}`);t.forEach((e,t)=>m.get(e.block).near.push({mesh:r,id:i[t]})),n.add(r)}if(f.length){let{mesh:e,ids:t}=wt(f.map(e=>e.geo),Me(ht),`skyline_far`);f.forEach((n,r)=>m.get(n.block).far={mesh:e,id:t[r]}),n.add(e)}return n.traverse(e=>{e.castShadow=!1,e.receiveShadow=!0}),D=n,n},k=new M,te=e=>{let t=-1;if(w){let n=Math.floor((e.x-w.minE)/w.cell),r=Math.floor((-e.z-w.minN)/w.cell);if(n>=0&&n<w.cols&&r>=0&&r<w.rows){let i=r*w.cols+n;t=e.y<w.undergroundBelow&&w.under[i]?w.under[i]:w.cells[i]}}let n=e=>e<0||!!(t&1<<e);for(let t of y){let r=n(t.bit),i=t.box.distanceToPoint(k.set(e.x,Math.min(Math.max(e.y,t.box.min.y),t.box.max.y),e.z)),a=!!t.far&&i>S,o=r&&j!==`photoreal`;t.full.visible=o&&!a,ae.setVisible(t.name,t.full.visible),t.far&&(t.far.visible=o&&a)}A&&(A.visible=n(T(`gate`))),D&&(D.visible=j===`osm`&&n(T(`skyline`)));for(let t of x){let n=+(t.box.distanceToPoint(e)<C);if(n!==t.state){t.state=n;for(let e of t.near)e.mesh.setVisibleAt(e.id,n===1);t.far&&t.far.mesh.setVisibleAt(t.far.id,n===0)}}},A=null,j=`osm`,re=()=>p.forEach(e=>e());s(`Materials`),F.prefetch([...l.map(e=>Le(`${e}.glb`)),Le(`gate.glb`),`map/props.glb`]);let N=await Ur.load(t,n,i.quality?.anisotropy,i.quality?.surfaceDetail,i.quality?.bumps);N.nightEmissive.add(ht);let ie=new Fe(`static_shadow`);c.add(ie.mesh);let ae=new dr(t,n.zones.map(e=>e.name),e=>N.joinable(e),e=>N.joinedCopy(e));c.add(ae.group);let oe=i.quality?.grass.radius?new st(n.playArea,N.noise,N.groundMask&&{texture:N.groundMask.texture,rect:N.rect},i.quality.grass):null;oe||(nt.uLawnFar.value=0);let P=async e=>{let t=Le(`ao/ao_${e}.jpg`),[i,a]=await Promise.all([F.gltf(Le(`${e}.glb`)),F.has(t)?F.texture(t):null]),o={scene:i.scene.clone(!0)};if(a&&(a.flipY=!1,a.channel=1,a.colorSpace=``),o.scene.traverse(t=>{let n=t;n.isMesh&&(n.material=N.forZone(n.material.name,e,a),n.matrixAutoUpdate=!1,n.updateMatrix(),n.castShadow=e!==`skyline`,n.receiveShadow=!0)}),o.scene.name=e,await Ne(),e===`skyline`)c.add(await O(o.scene));else{c.add(o.scene),oe?.addGround(o.scene),ie.add(Oe(o.scene,e));let t=null;try{t=a?new pt(b,a):null}catch{t=null}let i=bt(o.scene,{reader:b,ao:t}),s=i?new r(i,ht):null;s&&(s.name=`${e}_far`,s.receiveShadow=!0,s.visible=!1,c.add(s)),ae.addZone(e,o.scene,a);let l=n.zones.find(t=>t.name===e);y.push({name:e,full:o.scene,far:s,box:new ne(new M(l.minE,-10,-l.maxN),new M(l.maxE,200,-l.minN)),bit:T(e)})}f.add(e),re()},se=e=>{let t=e;return t.isMeshStandardMaterial&&!t.map&&!t.emissiveMap&&!t.alphaMap&&!t.transparent&&t.alphaTest===0&&t.metalness<.5&&(t.emissive.getHex()===0||t.name.startsWith(`mts_`))&&!N.nightEmissive.has(t)},ce=e=>{e.removeFromParent();let t=bt(e,{reader:b,glow:!0,skip:e=>!se(e)});if(!t)return e;let n=[];e.traverse(e=>void(e.isMesh&&se(e.material)&&n.push(e)));for(let e of n)e.removeFromParent();let i=new E,a=new r(t,gt);return a.name=`${e.name}_plain`,a.receiveShadow=!0,i.add(e,a),i},le=F.gltf(Le(`gate.glb`)).then(e=>{let t={scene:e.scene.clone(!0)},n=new ee;n.name=`gate`;let{nodes:r,distances:o}=a.lods.gate;r.forEach((e,r)=>{let a=t.scene.getObjectByName(e);if(!a)return;a.traverse(e=>{let t=e;t.isMesh&&(t.material=N.get(t.material.name),t.castShadow=!0,t.receiveShadow=!0)});let s=i.quality?.bumps===!1?ce(a):a;n.addLevel(s,o[r]*(i.quality?.lodScale??1)**2)}),c.add(n),A=n;let s=t.scene.getObjectByName(r[1])??t.scene.getObjectByName(r[0]),l=s?Oe(s,`gate`):null;n.traverse(e=>e.castShadow=!1),ie.add(l)}),ue=new Sn(n,Math.round(H.traffic.count*(i.quality?.trafficShare??1))),de=[...ue.movers.map(e=>e.name),...[,,,].fill(`tow_truck`)],fe=F.gltf(`map/props.glb`).then(async e=>{await Ne();let t=Zr(e.scene.clone(!0),N);return await Ne(),new fi(n,t,a.lods.props,de)});s(`Spawn zone`);let pe=xn.load(N.facadeKit,i.quality?.facadeParts??U),[me,he]=await Promise.all([fe,pe,le,...l.map(P)]);c.add(me.group,he.mesh),oe&&c.add(oe.mesh),await Ne(),N.nightEmissive.add(he.material),e.add(c);let I=new pi(e,t,N,n,i.quality?.sky);i.quality&&(I.cameraFar=i.quality.cameraFar,me.cullScale=i.quality.propCullScale,me.shadowRange=i.quality.shadows?i.quality.shadows.maxFar+B.propShadow.margin:0),await Ne(),I.useLamps(i.quality?.lampsPerSpot??z.perSpot),await Ne();let ge=ze().lighting&&ze().lighting in Ue?ze().lighting:i.tod&&i.tod in Ue?i.tod:Ve;I.apply(ge),await I.applySky(ge);let _e=new zt(i.quality?.rain??3e3,I.lamps?.uniforms??null);e.add(_e.group);let ve=(async()=>{let e=[...u];await Promise.all(Array.from({length:a.priority.streamConcurrency},async()=>{for(let t=e.shift();t;t=e.shift())for(let e=0;;e++)try{await P(t);break}catch(t){if(e>=2)throw t;await new Promise(t=>setTimeout(t,800*(e+1)))}})),_e.survey(t,ie.mesh.geometry,n),N.groundMask?.draw()})(),ye=`off`,L=new M,be=new M(0,0,-1),xe=new h,Se=new M,R=(e,t)=>(te(e),he.update(e,t&&Math.hypot(t.x,t.z)>.5?Se.set(t.x,0,t.z).normalize():null),me.update(e)),Te=new Map(n.zones.map(e=>[e.name,hi(n,e)])),De=e=>e===c||e.name===`sky`||e.name===`stars`||!!e.isLight,ke=new Map,Ae=()=>{let e=I.weather.look;return[e.sun,e.light,e.grey,e.fog,e.aurora.g*2]},je={wait:0,frame:0,zone:``},Pe=r=>{let i=N.probes,a=Ce.refresh;if(!i||ye!==`done`)return;if(i.busy){++je.frame%a.frames===0&&i.step(t,e,De);return}if((je.wait-=r)>0)return;je.wait=1;let o=n.zones.find(e=>L.x>=e.minE&&L.x<=e.maxE&&-L.z>=e.minN&&-L.z<=e.maxN)?.name,s=o&&ke.get(o);if(!o||!s)return;let c=Ae();Math.max(...c.map((e,t)=>Math.abs(e-s[t])))<a.change||(ke.set(o,c),i.refresh(o,Te.get(o)),je.wait=a.every)},Ie=()=>{ye=`done`;for(let e of Te.keys())ke.set(e,Ae());let n=new M;N.probes.capture(t,e,Te,De,(e,t,r)=>void R(n.set(e,t,r))),R(L)},W=new wn(n);return W.setDay(I.preset===`golden`),c.add(Pn(W,Nn(n))),I.onApply=()=>{W.setDay(I.preset===`golden`),ye===`done`&&(ye=`due`),re()},{root:c,props:me,lib:N,lighting:I,zones:d,loadedZones:f,streaming:ve,rain:_e,grass:oe,update:(e,t)=>(L.copy(e),t&&be.copy(t),ye===`due`&&Ie(),v(),Xn(),jr(),he.mesh.visible=j!==`photoreal`,R(e,t)),animate:e=>{I.weather.update(e),I.applyWeather(e),Pe(e),oe?.update(L,be,e);let t=I.weather.look;_e.update(e,I.weather.state.rain,L,be,xe.copy(t.overcast).multiplyScalar(V.light).add(t.flash)),W.update(e,L),ue.update(e,(e,t,n,r,i)=>me.move(e,t,n,r,i))},scare:e=>W.scare(e,H.birds.shot),takeProbes:()=>{N.probes&&(ye=`due`)},onChange:e=>void p.push(e),setRenderMode:e=>{j=e},lightShow:(e=Qe.lightShow.seconds)=>{m??=N.base.get(`gate_led`)??null,m&&(g===0&&(_={colour:m.emissive.clone(),intensity:m.emissiveIntensity}),g=performance.now()+e*1e3)}}}var _i=class{camera;size;frame;marker;image=document.createElement(`canvas`);dirty=!0;waited=0;viaTarget=!1;develop=null;constructor(e,t,n=260){let r=t.playArea;this.size=n;let i=r.maxE-r.minE,a=r.maxN-r.minN,o=Math.max(i,a)/2+10;this.camera=new s(-o,o,o,-o,1,2e3);let c=(r.minE+r.maxE)/2,l=(r.minN+r.maxN)/2;if(this.camera.position.set(c,800,-l),this.camera.up.set(0,0,-1),this.camera.lookAt(c,0,-l),this.camera.layers.enable(1),this.frame=Re(`div`,{id:`minimap-frame`}),this.frame.setAttribute(`role`,`button`),this.frame.setAttribute(`aria-label`,`Open the map`),this.frame.style.width=this.frame.style.height=`${n}px`,this.marker=Re(`div`),Object.assign(this.marker.style,{position:`absolute`,width:`0`,height:`0`,borderLeft:`6px solid transparent`,borderRight:`6px solid transparent`,borderBottom:`14px solid #f6e05e`,transformOrigin:`50% 60%`}),Object.assign(this.image.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`}),this.frame.appendChild(this.image),this.frame.appendChild(this.marker),t.gate){let e=Re(`div`,{title:`Biswa Bangla Gate`});e.innerHTML=`<svg width="14" height="18" viewBox="0 0 14 18"><g fill="none" stroke="#fff" stroke-width="1.6" style="filter:drop-shadow(0 0 1.5px #000)"><ellipse cx="7" cy="5" rx="5.6" ry="3.4" transform="rotate(-12 7 5)"/><path d="M4 8.5 L6 17 M10 8.5 L8 17 M5 13 H9"/></g></svg>`,Object.assign(e.style,{position:`absolute`,lineHeight:`0`}),this.place(e,0,0),this.frame.appendChild(e)}let u=Re(`span`,{class:`mm-key`},`M`);this.frame.appendChild(u),this.keyBadge=u,e.appendChild(this.frame),this.frame.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),this.onTap()})}keyBadge;onTap=()=>{};toPx(e,t){let n=this.camera,r=(e-(n.position.x+n.left))/(n.right-n.left),i=(n.position.z*-1+n.top-t)/(n.top-n.bottom);return[r*this.size,i*this.size]}place(e,t,n){let[r,i]=this.toPx(t,n);e.style.left=`${r-7}px`,e.style.top=`${i-9}px`}invalidate(){this.dirty=!0}render(e,t,n,r){if(this.dirty&&++this.waited>3&&this.bake(e,t),n){this.marker.style.display=`block`;let[e,t]=this.toPx(n.x,-n.z);this.marker.style.left=`${e-6}px`,this.marker.style.top=`${t-8}px`,this.marker.style.transform=`rotate(${r??0}rad)`}else this.marker.style.display=`none`}bake(e,t){this.dirty=!1;let n=e.getPixelRatio(),r=e.domElement.clientHeight,i=Math.max(this.size,Math.min(900,e.domElement.clientWidth-20,r-20)),a=Math.round(i*n);this.image.width=this.image.height=a;let s=t.fog instanceof o?t.fog:null,c=s&&{near:s.near,far:s.far};s&&Object.assign(s,{near:1e6,far:2e6});let l=()=>{e.setScissorTest(!0),e.setViewport(9,9,i,i),e.setScissor(9,9,i,i)};if(this.viaTarget){let n=new g(a,a,{type:p}),r=e.getRenderTarget();e.setRenderTarget(n),e.clear(),e.render(t,this.camera),e.setRenderTarget(r),this.develop??=new Te(new w({name:`minimap`,uniforms:{map:{value:null}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}));let{map:i}=this.develop.material.uniforms;i.value=n.texture,l(),this.develop.render(e),i.value=null,n.dispose()}else l(),e.render(t,this.camera);s&&Object.assign(s,c),e.setScissorTest(!1),e.setViewport(0,0,e.domElement.clientWidth,r);let u=e.domElement;this.image.getContext(`2d`).drawImage(u,Math.round(9*n),u.height-Math.round((9+i)*n),a,a,0,0,a,a)}};export{Tr as a,Er as c,wr as i,Dr as l,gi as n,xr as o,mr as r,Sr as s,_i as t,dt as u};