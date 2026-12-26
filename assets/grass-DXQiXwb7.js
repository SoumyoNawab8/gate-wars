import{At as e,Ct as t,Dn as n,M as r,Qn as i,Z as a,_r as o,dt as s,gr as c,hr as l,m as u,nt as d,tt as f}from"./assets-BAYQsQHP.js";import{C as p,P as m}from"./graphics-CqQQ8Hl8.js";import{i as h}from"./combat-2WJ-bl86.js";var g={uLawnFar:{value:0},uGustAt:{value:new l}},_={value:0},v={value:0},y={uWind:{value:new l(.2,-.15)},uRain:{value:0}},b=p.gustSize*12,x=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,S=`
uniform float uLawnFar;
uniform vec2 uGustAt;
struct Lawn { float dry; float bare; float tall; vec3 color; };
Lawn lawnAt(vec3 n, vec3 n2, float dirt) {
  Lawn l;
  l.dry = min(1.0, smoothstep(0.6, 0.95, n.g * 0.6 + n2.g * 0.4) + 0.7 * dirt);
  l.bare = smoothstep(0.66, 0.82, n.r * 0.5 + n2.r * 0.5 + 0.25 * dirt);
  l.tall = smoothstep(0.42, 0.8, n.g * 0.55 + n2.r * 0.45) * (1.0 - 0.7 * dirt);
  l.color = mix(${x(p.lush)}, ${x(p.fresh)}, n2.g);
  l.color = mix(l.color, ${x(m.dryGrass)}, 0.6 * l.dry) * (0.82 + 0.36 * n.r);
  return l;
}
/** 0..1: strength of the gust rolling over a place. */
float gustAt(sampler2D noise, vec2 at) {
  vec2 p = (at - uGustAt) / ${p.gustSize.toFixed(1)};
  return smoothstep(0.25, 0.9, textureLod(noise, p, 0.0).r * 0.7 + textureLod(noise, p * 3.0 + 0.37, 0.0).g * 0.3);
}
`,C=`grass`,w=[`paving`,`asphalt`,`water`,`sidewalk`,`mts_granite`,`mts_band`],T=-.2,E=1.2,D=e=>Math.min(1,(p.full/Math.max(e,.01))**p.thinning),O=e=>e.toFixed(4);function k(e,t,n){let r=n*2+1,i=new Float32Array(t*r*3),a=new Float32Array(t*r*4),o=new Float32Array(t*r*3),s=new Uint32Array(t*(n*2-1)*3),c=0;for(let l=0;l<t;l++){for(let t=0;t<r;t++){let s=l*r+t,c=t===r-1;i.set([c?0:t%2?1:-1,c?1:Math.floor(t/2)/n,0],s*3),a.set(e.subarray(l*7,l*7+4),s*4),o.set(e.subarray(l*7+4,l*7+7),s*3)}let t=l*r;if(n===2)for(let e of[0,1,2,2,1,3])s[c++]=t+e;for(let e of[r-3,r-2,r-1])s[c++]=t+e}let l=new d;return l.setAttribute(`position`,new u(i,3)),l.setAttribute(`normal`,new u(new Float32Array(i.length).fill(0),3)),l.setAttribute(`blade`,new u(a,4)),l.setAttribute(`form`,new u(o,3)),l.setIndex(new u(s,1)),l.instanceCount=0,l}var A=`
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
${S}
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
  #ifdef GRASS_GROUND
    vec3 root = vec3(p.x, lawnGround(p), p.y);
  #else
    vec3 root = vec3(p.x, cell.g / cell.r * ${O(E)} + ${O(T)}, p.y);
  #endif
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
  color = mix(color, vec3(${p.straw.map(O).join(`, `)}), seed ? 0.75 * t : 0.7 * step(0.93 - 0.2 * lawn.dry, fract(form.z * 37.0)));
  // roots sit in shade; far away single roots are not seen any more
  float shade = mix(0.34, 1.32, smoothstep(0.0, 0.95, t));
  color *= mix(shade, 1.0, smoothstep(0.45 * uLawnFar, uLawnFar, dist)) * (1.0 + 0.3 * (gust - 0.4) * min(1.0, 2.0 * blow) * t);
  vBladeWet = max(0.0, uWet - uWetBase) * open;
  vBlade = vec4(color * (1.0 - 0.22 * vBladeWet), t);
}
`;function j(t,n,r){let i=new e({name:`grass_blades`,side:2,roughness:p.rough,metalness:0}),a=`#define TILE ${O(p.tile)}\n#define FULL ${O(p.full)}\n#define THINNING ${O(p.thinning)}\n#define SHORT vec2(${p.short.map(O).join(`, `)})\n#define ROUGH ${O(p.roughLength)}\n#define WIDTH vec2(${p.width.map(O).join(`, `)})\n#define PRESSES ${p.presses}\n${n?`#define GRASS_MASK
`:``}${r?`#define GRASS_GROUND\n${r}\n`:``}`;return i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${a}${A}`).replace(`#include <beginnormal_vertex>`,`vec3 bladeAt, objectNormal;
grow(bladeAt, objectNormal);`).replace(`#include <begin_vertex>`,`vec3 transformed = bladeAt;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vBlade;
varying float vBladeWet;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vBlade.rgb;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness - 0.38 * vBladeWet * vBlade.a;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularF90 = 0.1 + 0.3 * vBladeWet; // a lawn is no mirror at a flat angle`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        {
          // against the sun the blades glow; where the ground is in shadow they do not
          float through = pow(saturate(dot(-normalize(vViewPosition), directionalLights[0].direction)), 4.0);
          reflectedLight.directDiffuse *= 1.0 + vec3(1.5, 1.6, 0.6) * through * ${O(p.backlight)} * vBlade.a;
        }
        #endif
        reflectedLight.indirectDiffuse *= 0.74 + 0.26 * vBlade.a;`)},i.customProgramCacheKey=()=>`grass_blades_${+!!n}_${r??``}`,i}var M=class{preset;off=!1;mesh=new a;west;north;w;d;cell;grows;map;cols;rows;green;levels;last=new c(1/0,0,0);lastFacing=new l;dirty=!1;uploadAt=0;press=Array.from({length:p.presses},()=>new o);presses={value:0};time={value:0};blasts=[];material;constructor(e,a,c,l,u){this.preset=l,this.cell=l.cell,this.west=e.minE,this.north=-e.maxN,this.w=Math.ceil((e.maxE-e.minE)/this.cell),this.d=Math.ceil((e.maxN-e.minN)/this.cell),this.grows=new Uint8Array(this.w*this.d*2),this.map=new r(this.grows,this.w,this.d,n),this.map.unpackAlignment=1,this.map.minFilter=this.map.magFilter=s,this.cols=Math.ceil((e.maxE-e.minE)/p.tile),this.rows=Math.ceil((e.maxN-e.minN)/p.tile),this.green=new Uint8Array(this.cols*this.rows),g.uLawnFar.value=l.radius;let d=this.material=j({uGrows:{value:this.map},uGrowsRect:{value:new o(this.west,this.north,1/(this.w*this.cell),1/(this.d*this.cell))},uNoise:{value:a},uGroundMask:{value:c?.texture??null},uGroundRect:{value:c?.rect??[0,0,1,1]},uTime:this.time,uWet:_,uWetBase:v,uWind:y.uWind,uPress:{value:this.press},uPresses:this.presses,...g},!!c,u),m=Math.round(l.density*p.tile**2),b=h(23),x=Math.ceil(Math.sqrt(m/p.tuft)),S=Array.from({length:x*x},(e,t)=>t);for(let e=S.length-1;e>0;e--){let t=Math.floor(b()*(e+1));[S[e],S[t]]=[S[t],S[e]]}let C=new Float32Array(m*7),w=S.map(e=>[(e%x+.15+.7*b())/x,(Math.floor(e/x)+.15+.7*b())/x,.7+.6*b()]);for(let e=0;e<m;e++){let[t,n,r]=w[e%w.length],i=b()*Math.PI*2,a=Math.sqrt(b())*.42*r/x;C.set([t+Math.cos(i)*a,n+Math.sin(i)*a,i+(b()-.5)*1.2,(e+.5)/m,Math.min(1,b()*r),Math.min(1,a*x/.42*.7+.45*b()),b()],e*7)}let T=[0,...l.levels].filter(e=>e<l.radius);this.levels=T.map((e,n)=>{let r=k(C,Math.max(4,Math.ceil(m*D(e))),n===0?2:1),a=T[n+1]??l.radius,o=Math.ceil(Math.PI*(a+2*p.tile)**2/p.tile**2),s=new f(new Float32Array(o*3),3).setUsage(i);r.setAttribute(`tile`,s);let c=new t(r,d);return c.name=`grass_${n}`,c.frustumCulled=!1,c.receiveShadow=!0,this.mesh.add(c),{geometry:r,tiles:s,from:e,n:0}}),this.mesh.name=`grass`}addGround(e){let t=e=>e.isMesh?e.material.name.replace(/\.\d+$/,``):``;e.updateMatrixWorld(!0);let n=[];e.traverse(e=>void(t(e)===C&&n.push(e))),e.traverse(e=>void(w.includes(t(e))&&n.push(e)));for(let e of n)this.raster(e,t(e)===C);let r=p.tile/this.cell;this.green.fill(0);for(let e=0;e<this.d;e++){let t=Math.floor(e/r)*this.cols;for(let n=0;n<this.w;n++)this.grows[(e*this.w+n)*2]&&(this.green[t+Math.floor(n/r)]=1)}this.dirty=!0}paint(e){let t=p.tile/this.cell;this.green.fill(0);for(let n=0;n<this.d;n++){let r=Math.floor(n/t)*this.cols;for(let i=0;i<this.w;i++){let a=e(this.west+(i+.5)*this.cell,this.north+(n+.5)*this.cell),o=(n*this.w+i)*2;this.grows[o]=this.grows[o+1]=a?255:0,a&&(this.green[r+Math.floor(i/t)]=1)}}this.dirty=!0}dispose(){for(let e of this.levels)e.geometry.dispose();this.material.dispose(),this.map.dispose()}raster(e,t){let{cell:n,grows:r}=this,i=e.geometry.getAttribute(`position`),a=e.geometry.index,o=a?a.count:i.count,s=[new c,new c,new c];for(let c=0;c<o;c+=3){for(let t=0;t<3;t++)s[t].fromBufferAttribute(i,a?a.getX(c+t):c+t).applyMatrix4(e.matrixWorld);let o=s[0].y;if(Math.abs(s[1].y-o)>.05||Math.abs(s[2].y-o)>.05||o<T||o>1)continue;let[l,u,d,f,p,m]=s.flatMap(e=>[(e.x-this.west)/n-.5,(e.z-this.north)/n-.5]),h=(d-l)*(m-u)-(p-l)*(f-u);if(Math.abs(h)<1e-6)continue;let g=Math.max(0,Math.ceil(Math.min(l,d,p))),_=Math.min(this.w-1,Math.floor(Math.max(l,d,p))),v=Math.max(0,Math.ceil(Math.min(u,f,m))),y=Math.min(this.d-1,Math.floor(Math.max(u,f,m))),b=Math.round((o-T)/E*255);for(let e=v;e<=y;e++)for(let n=g;n<=_;n++){let i=((d-l)*(e-u)-(n-l)*(f-u))/h,a=((p-d)*(e-f)-(n-d)*(m-f))/h,o=((l-p)*(e-m)-(n-p)*(u-m))/h;if(i<0||a<0||o<0)continue;let s=(e*this.w+n)*2;t?(r[s]=255,r[s+1]=b):b>r[s+1]-5&&(r[s]=r[s+1]=0)}}}stand(e,t,n=.55,r=.8){this.presses.value>=p.presses||(e-this.last.x)**2+(t-this.last.z)**2>576||this.press[this.presses.value++].set(e,t,n,r)}blast(e,t){this.blasts.length<3&&this.blasts.push({x:e.x,z:e.z,age:0,radius:t})}update(e,t,n){this.time.value=(this.time.value+n)%3600;for(let e=this.blasts.length-1;e>=0;e--){let t=this.blasts[e];(t.age+=n)>1.1?this.blasts.splice(e,1):this.stand(t.x,t.z,t.radius*Math.min(1,.4+t.age*5),Math.exp(-t.age*3.2)*Math.cos(t.age*9)*1.2)}let r=performance.now();this.dirty&&r>this.uploadAt&&(this.dirty=!1,this.uploadAt=r+1500,this.map.needsUpdate=!0,this.last.x=1/0);let i=t?Math.hypot(t.x,t.z):0,a=i?t.x/i:0,o=i?t.z/i:0,s=i<.75;if(e.distanceToSquared(this.last)<.25&&a*this.lastFacing.x+o*this.lastFacing.y>.997)return;this.last.copy(e),this.lastFacing.set(a,o);let c=p.tile,l=this.preset.radius,u=this.levels;for(let e of u)e.n=0;let d=(e.x-this.west)/c,f=(e.z-this.north)/c,m=l/c+.71;for(let t=Math.max(0,Math.floor(f-m));t<=Math.min(this.rows-1,f+m);t++)for(let n=Math.max(0,Math.floor(d-m));n<=Math.min(this.cols-1,d+m);n++){if(!this.green[t*this.cols+n])continue;let r=(n+.5-d)*c,m=(t+.5-f)*c,h=Math.hypot(r,m)-.71*c;if(h>l||i&&h>(s?9:2.5)&&r*a+m*o<(h+.71*c)*p.cone-c)continue;let g=Math.hypot(Math.max(h,0),e.y),_=u.length-1;for(;_>0&&g<u[_].from;)_--;let v=u[_];if(v.n>=v.tiles.count)continue;let y=Math.imul(n*73856093^t*19349663,0x4bf19f61)>>>0;v.tiles.setXYZ(v.n++,this.west+n*c,this.north+t*c,y>>>29)}for(let e of u)e.geometry.instanceCount=e.n,e.tiles.clearUpdateRanges(),e.tiles.addUpdateRange(0,e.n*3),e.tiles.needsUpdate=!0;this.mesh.visible=!this.off&&u.some(e=>e.n>0)}release(){this.presses.value=0}};export{v as a,g as i,b as n,_ as o,S as r,y as s,M as t};