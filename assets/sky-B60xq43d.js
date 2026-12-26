import{Ct as e,It as t,M as n,Mn as r,N as i,P as a,Pn as o,Q as s,S as c,Sr as l,U as u,Un as d,Vn as f,Vt as p,W as m,Wn as h,Xt as g,Z as _,b as v,ct as y,dt as b,gr as x,h as S,hr as C,k as ee,lt as w,m as T,mt as E,sr as D,t as O,ut as te,wt as k,yr as A,zt as j}from"./assets-Vncj1KNL.js";import{M,N,U as ne,_ as P,y as F,z as I}from"./graphics-CAUB9FjF.js";import{i as L}from"./combat-C5t1Kcv9.js";function R(e,t,n=0,r=new x){return r.set(e,n,-t)}function re(e){return[e.x,-e.z,e.y]}function ie(e,t={}){let n=new ne({antialias:t.antialias??!0,powerPreference:`high-performance`});return n.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),n.setSize(e.clientWidth,e.clientHeight),n.outputColorSpace=f,n.toneMapping=4,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.info.autoReset=!1,n.debug.checkShaderErrors=!1,e.appendChild(n.domElement),n}function ae(){let e=new d;return e.background=new c(0x9fb4cc),{scene:e}}var oe={guess:0xff8a3d,override:4772218,"osm:height":5227511,"osm:levels":5227511};function se(e){let t=[],n=[],r=new c;for(let i of e.buildings){if(!i.play)continue;r.set(oe[i.src]??0xffffff);let e=i.h+.3;for(let a=0;a<i.ring.length-1;a++){let[o,s]=i.ring[a],[c,l]=i.ring[a+1];t.push(o,e,-s,c,e,-l,o,e,-s,o,.2,-s);for(let e=0;e<4;e++)n.push(r.r,r.g,r.b)}}let i=new S;i.setAttribute(`position`,new u(t,3)),i.setAttribute(`color`,new u(n,3));let a=new te(i,new w({vertexColors:!0,fog:!1}));return a.name=`building_outlines`,a}function ce(e){let t=e.playArea,n=[[t.minE,t.minN],[t.maxE,t.minN],[t.maxE,t.maxN],[t.minE,t.maxN],[t.minE,t.minN]],r=new S().setFromPoints(n.map(([e,t])=>R(e,t,1)));return new y(r,new w({color:0xff3b3b,fog:!1}))}function le(t){let n=new _,r=new ee(1.6,1.6,6,12),i={A:new k({color:3900150}),B:new k({color:0xef4444})};for(let a of[`A`,`B`])for(let o of t.spawns[a]){let t=new e(r,i[a]);R(o.p[0],o.p[1],o.p[2]+3,t.position),n.add(t)}return n.name=`spawns`,n}function ue(e){let t=new _;for(let n of Object.values(e.routes)){let e=new S().setFromPoints(n.map(([e,t,n])=>R(e,t,n+.25,new x)));t.add(new y(e,new w({color:0xf6e05e,fog:!1})))}return t.name=`routes`,t}var z=class{meta;cell;grid=new Map;constructor(e,t=50){this.meta=e,this.cell=t,e.buildings.forEach((e,n)=>{let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[t,n]of e.ring)r=Math.min(r,t),i=Math.max(i,t),a=Math.min(a,n),o=Math.max(o,n);for(let e=Math.floor(r/t);e<=Math.floor(i/t);e++)for(let r=Math.floor(a/t);r<=Math.floor(o/t);r++){let t=`${e},${r}`;(this.grid.get(t)??this.grid.set(t,[]).get(t)).push(n)}})}at(e,t){let n=this.grid.get(`${Math.floor(e/this.cell)},${Math.floor(t/this.cell)}`)??[];for(let r of n)if(B(this.meta.buildings[r].ring,e,t))return r;return-1}};function B(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var V=class extends i{constructor(e){super(e),this.type=s}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},c=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=a.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=a.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=a.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=a.toHalfFloat(1)},l=new Uint8Array(e);l.pos=0;let u=r(l),d=u.width,f=u.height,p=i(l.subarray(l.pos),d,f),h,g,_;switch(this.type){case m:_=p.length/4;let e=new Float32Array(_*4);for(let t=0;t<_;t++)o(p,t*4,e,t*4);h=e,g=m;break;case s:_=p.length/4;let t=new Uint16Array(_*4);for(let e=0;e<_;e++)c(p,e*4,t,e*4);h=t,g=s;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:d,height:f,data:h,header:u.string,gamma:u.gamma,exposure:u.exposure,type:g,colorSpace:E,minFilter:b,magFilter:b,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},H={_comment:`Time-of-day presets shared by Blender previews (build_env.py) and the client. Sun azimuth is a compass bearing (deg from north, clockwise). Colours are sRGB. One shadowed directional light + hemisphere ambient; at night every street lamp (lamps). pointLights is for the Blender previews. sky.source names the CC0 HDRI (build_sky.py); background / environment scale its radiance (mean 1) on screen and as light. fog.color and sky.top / horizon only feed the Blender previews: in the game, fog takes the sky's own horizon colour. wet = water on the ground (0 dry, 1 after rain) before any rain falls. heavens = strength of stars, Milky Way, northern lights and moon, and how much the city lights clouds from below (game only). rooms = light behind windows: daylight share of the sky light, lamp strength, share of rooms lit. hemi.previewIntensity is the Blender world strength.`,default:`golden`,presets:{golden:{heavens:{stars:0,milkyWay:0,aurora:0,moon:0,cityGlow:0},sun:{azimuthDeg:252,elevationDeg:18.4,color:[1,.83,.6],intensity:3.6},hemi:{sky:[.62,.68,.82],ground:[.42,.33,.26],intensity:.12,previewIntensity:1.1},sky:{top:[.36,.52,.78],horizon:[.98,.76,.56],source:`syferfontein_18d_clear_puresky`,width:2048,ground:[.5,.42,.32],glare:[1.5,3.2],lightSaturation:.45,lightTint:[1.08,1,.9],tint:[1.14,1,.84],background:.36,environment:.42},fog:{color:[.92,.76,.62],near:60,far:2200},wet:.18,exposure:1,rooms:{day:.85,lamp:.5,lit:.12},emissive:0,lamps:{color:[1,.8,.55],intensity:0},pointLights:{count:0,color:[1,.78,.5],intensity:0,distance:0}},night:{heavens:{stars:1,milkyWay:1,aurora:1,moon:1,cityGlow:.6},sun:{azimuthDeg:120,elevationDeg:13.8,color:[.62,.72,1],intensity:.55},hemi:{sky:[.16,.2,.36],ground:[.08,.07,.07],intensity:.14,previewIntensity:.55},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.8,.9,1.15],tint:[.7,.85,1.2],background:.035,environment:.17},fog:{color:[.06,.07,.12],near:40,far:1300},wet:.3,exposure:1.25,rooms:{day:.3,lamp:1,lit:.42},emissive:1,lamps:{color:[1,.76,.48],intensity:240},pointLights:{count:8,color:[1,.8,.55],intensity:60,distance:26}},christmas:{heavens:{stars:.85,milkyWay:.7,aurora:.9,moon:1,cityGlow:.9},sun:{azimuthDeg:100,elevationDeg:14.5,color:[.55,.62,1],intensity:.5},hemi:{sky:[.2,.22,.4],ground:[.14,.09,.08],intensity:.2,previewIntensity:.7},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.9,.92,1.15],tint:[.78,.82,1.15],background:.05,environment:.22},fog:{color:[.1,.09,.14],near:30,far:900},wet:.42,exposure:1.3,rooms:{day:.3,lamp:1.05,lit:.55},emissive:1.5,lamps:{color:[1,.72,.4],intensity:340},pointLights:{count:10,color:[1,.7,.4],intensity:80,distance:28}},mtsnight:{heavens:{stars:.65,milkyWay:.4,aurora:.75,moon:.9,cityGlow:1},sun:{azimuthDeg:100,elevationDeg:14.5,color:[.58,.68,1],intensity:.12},hemi:{sky:[.22,.28,.46],ground:[.13,.09,.11],intensity:.16,previewIntensity:.8},sky:{use:`christmas`,top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.9,.92,1.15],tint:[.78,.82,1.15],background:.035,environment:.11},fog:{color:[.045,.045,.08],near:45,far:700},wet:.85,exposure:.95,rooms:{day:.3,lamp:.65,lit:.42},emissive:1.15,lamps:{color:[.92,.82,.78],intensity:200},pointLights:{count:10,color:[.95,.8,.75],intensity:70,distance:28}}},bake:{aoDistance:6,aoSamples:48,aoSize:2048,margin:4}},U=H.presets,de=H.default,W=`
vec2 skyMapUv(vec3 d) { return d.xz / (1.0 + max(d.y, 0.0)) * 0.495 + 0.5; }
vec3 skyMapDir(vec2 uv) {
  vec2 p = (uv - 0.5) / 0.495;
  float r2 = min(dot(p, p), 1.0);
  return normalize(vec3(2.0 * p.x, 1.0 - r2, 2.0 * p.y));
}`,G=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fe=`
precision highp float;
varying vec2 vUv;
uniform float uSlice;
vec3 hash3(vec3 p, float period) {
  p = mod(p, period);
  p = fract(p * vec3(0.1031, 0.1030, 0.0973) + 0.137);
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float worley(vec3 x, float period) {
  x *= period;
  vec3 id = floor(x), f = fract(x);
  float best = 1.0;
  for (int k = -1; k <= 1; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec3 o = vec3(float(i), float(j), float(k));
    vec3 r = o + hash3(id + o + period, period) - f;
    best = min(best, dot(r, r));
  }
  return 1.0 - sqrt(best);
}
float gradientNoise(vec3 x, float period) {
  x *= period;
  vec3 i = floor(x), f = fract(x), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float v = 0.0;
  for (int c = 0; c < 8; c++) {
    vec3 o = vec3(float(c & 1), float((c >> 1) & 1), float((c >> 2) & 1));
    vec3 w = mix(1.0 - u, u, o);
    v += w.x * w.y * w.z * dot(normalize(hash3(i + o + period, period) * 2.0 - 1.0), f - o);
  }
  return v;
}
void main() {
  vec3 p = vec3(vUv, uSlice);
  float g = 0.5 + 0.9 * (gradientNoise(p, 4.0) + 0.5 * gradientNoise(p, 8.0) + 0.25 * gradientNoise(p, 16.0));
  float w = 0.62 * worley(p, 4.0) + 0.26 * worley(p, 9.0) + 0.12 * worley(p, 18.0);
  float fine = 0.6 * worley(p, 10.0) + 0.4 * worley(p, 21.0);
  // r: billowing cloud shapes, g: small billows, b: smooth noise, a: another smooth noise
  gl_FragColor = vec4(clamp(mix(w, g, 0.35), 0.0, 1.0), fine, clamp(g, 0.0, 1.0), 0.5 + 0.9 * gradientNoise(p.zxy + 0.31, 6.0));
}`,K=new WeakMap;function q(e){let t=K.get(e);if(t)return t;let n=F.noiseSize,r=new A(n,n,n,{type:D,format:g,depthBuffer:!1});t=r.texture,t.wrapS=t.wrapT=t.wrapR=o,t.minFilter=b,t.magFilter=b,t.colorSpace=``;let i=new h({name:`sky_noise`,uniforms:{uSlice:{value:0}},vertexShader:G,fragmentShader:fe,depthTest:!1,depthWrite:!1}),a=new P(i),s=e.getRenderTarget();for(let t=0;t<n;t++)i.uniforms.uSlice.value=(t+.5)/n,e.setRenderTarget(r,t),a.render(e);return e.setRenderTarget(s),i.dispose(),a.dispose(),K.set(e,t),t}var pe=class{size=128;texture;data;constructor(){let e=this.size,t=L(20261225),i=new Float32Array(e*e);for(let[n,r]of[[3,.5],[7,1],[13,.75],[29,.35]]){let a=Float32Array.from({length:n*n},()=>t());for(let t=0;t<e;t++)for(let o=0;o<e;o++){let s=o/e*n,c=t/e*n,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=(e,t)=>a[(u+t)%n*n+(l+e)%n];i[t*e+o]+=r*((h(0,0)*(1-p)+h(1,0)*p)*(1-m)+(h(0,1)*(1-p)+h(1,1)*p)*m)}}let a=Array.from(i.keys()).sort((e,t)=>i[e]-i[t]);this.data=new Uint8Array(e*e),a.forEach((t,n)=>this.data[t]=Math.round(n/(e*e-1)*255)),this.texture=new n(this.data,e,e,r,D),this.texture.wrapS=this.texture.wrapT=o,this.texture.minFilter=this.texture.magFilter=b,this.texture.needsUpdate=!0}sample(e,t){let n=this.size,r=e*n-.5,i=t*n-.5,a=Math.floor(r),o=Math.floor(i),s=(e,t)=>this.data[((o+t)%n+n)%n*n+((a+e)%n+n)%n],c=r-a,l=i-o;return((s(0,0)*(1-c)+s(1,0)*c)*(1-l)+(s(0,1)*(1-c)+s(1,1)*c)*l)/255}},J=(e,t=3)=>e.toFixed(t),me=`
precision highp float;
precision highp sampler3D;
varying vec2 vUv;
uniform sampler3D uNoise;
uniform sampler2D uCoverMap;
uniform vec2 uDrift;     // km the clouds have moved
uniform float uCover, uDark, uPass, uHigh;
uniform vec3 uSunDir, uSun, uTop, uBottom, uHorizon;
${W}
#define BASE ${J(F.base)}
#define THICK ${J(F.thickness)}
// distance (km) along d to a layer h km up, over a round earth
float shell(float y, float h) { float b = 6360.0 * y; return sqrt(b * b + 12720.0 * h + h * h) - b; }
float cloud(vec3 p, bool fine) {
  float h = (p.y - BASE) / THICK;
  if (h < 0.0 || h > 1.0) return 0.0;
  float cover = textureLod(uCoverMap, (p.xz + uDrift) / ${J(F.tile)}, 0.0).r;
  float here = clamp((cover - 1.0 + uCover) / mix(0.34, 0.45, uDark), 0.0, 1.0);
  if (here <= 0.0) return 0.0;
  float top = mix(0.22, 1.0, sqrt(here));
  float shape = smoothstep(0.0, 0.1, h) * (1.0 - smoothstep(top * 0.45, top, h));
  float body = here * 1.25 * shape + 0.45 * uDark * here * shape;
  vec3 q = vec3(p.x + uDrift.x, p.y * 1.15, p.z + uDrift.y);
  float billow = textureLod(uNoise, q / 2.6, 0.0).r;
  float d = body - (1.0 - billow) * mix(1.12, 0.8, uDark);
  if (d <= 0.0) return 0.0;
  if (fine) d -= (1.0 - textureLod(uNoise, q / 0.71 + vec3(0.0, uDrift.x * 0.05, 0.0), 0.0).g) * 0.55 * (1.0 - 0.65 * clamp(d * 2.0, 0.0, 1.0));
  return max(d, 0.0);
}
float hg(float c, float g) { float g2 = g * g; return 0.0796 * (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5); }
void main() {
  vec2 off = (vUv - 0.5) / 0.495;
  if (dot(off, off) > 1.03) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec3 d = skyMapDir(vUv);
  float y = max(d.y, 0.012);
  float t0 = shell(y, BASE), t1 = shell(y, BASE + THICK);
  t1 = min(t1, t0 + ${J(F.maxSpan)});
  float stepLen = (t1 - t0) / float(STEPS);
  float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588 * uPass, vec2(0.06711056, 0.00583715))));
  float t = t0 + stepLen * jitter;
  float through = 1.0;
  vec3 light = vec3(0.0);
  float c = dot(d, uSunDir);
  // one sharp lobe for the bright rim towards the sun, one broad one for everything else
  float phase = mix(hg(c, 0.78), hg(c, -0.12), 0.62) * 12.566;
  float soft = mix(hg(c, 0.4), 0.0796, 0.6) * 12.566;
  float density = mix(${J(F.density)}, ${J(F.density)} * 1.5, uDark);
  float far = 0.0, seen = 0.0;
  vec3 sunStep = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.16), uSunDir.z));
  for (int i = 0; i < STEPS; i++) {
    vec3 p = d * t;
    p.y = BASE + THICK * (t - t0) / (t1 - t0); // height over the curved ground
    float s = cloud(p, true);
    if (s > 0.0) {
      float tau = 0.0, l = 0.09;
      vec3 q = p;
      for (int j = 0; j < LIGHT_STEPS; j++) {
        q += sunStep * l;
        tau += cloud(q, j < 1) * l;
        l *= 1.9;
      }
      tau *= density;
      float h = (p.y - BASE) / THICK;
      float powder = 1.0 - 0.7 * exp(-s * 9.0);
      vec3 sun = uSun * (phase * exp(-tau) * powder + 0.55 * soft * exp(-tau * 0.28) + 0.25 * exp(-tau * 0.09));
      // thick weather: rolls of darker and lighter cloud on the underside
      float roll = textureLod(uNoise, vec3(p.x + uDrift.x, 0.6, p.z + uDrift.y) / vec3(9.0, 1.0, 5.5), 0.0).b * 0.6 + 0.4 * textureLod(uNoise, vec3(p.x + uDrift.x, 1.7, p.z + uDrift.y) / 3.1, 0.0).r;
      vec3 sky = mix(uBottom, uTop, 0.12 + 0.88 * h) * mix(1.0, 0.35 + 1.25 * smoothstep(0.25, 0.75, roll), uDark * 0.85);
      float a = 1.0 - exp(-s * density * stepLen);
      light += through * a * (sun + sky);
      far += through * a * t;
      seen += through * a;
      through *= 1.0 - a;
      if (through < 0.01) break;
    }
    t += stepLen;
  }
  if (seen > 0.0) {
    float haze = 1.0 - exp(-max(far / seen - 4.0, 0.0) / ${J(F.haze)});
    light = mix(light, uHorizon * seen, haze);
  }
  // thin ice cloud far above
  if (uHigh > 0.0) {
    vec2 p = d.xz * shell(y, 8.5) + uDrift * 2.2;
    p = vec2(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6);
    vec4 warp = textureLod(uNoise, vec3(p / 41.0, 0.37), 0.0);
    float n = textureLod(uNoise, vec3(p * vec2(0.011, 0.048) + (warp.ba - 0.5) * 0.35, 0.71), 0.0).b;
    float n2 = textureLod(uNoise, vec3(p * vec2(0.05, 0.19) + warp.ab * 0.5, 0.13), 0.0).b;
    float a = smoothstep(0.42, 0.95, n * 0.72 + n2 * 0.38) * uHigh * smoothstep(0.02, 0.2, d.y);
    light += through * a * (uSun * (0.5 * phase + 0.35) + uTop) * 0.6;
    through *= 1.0 - 0.55 * a;
  }
  gl_FragColor = vec4(light, through);
}`,he=class{r;uniforms;light={sun:new c,top:new c,bottom:new c,horizon:new c};drift=new C;targets;material;quad;field=new pe;grid;size;tile=0;pass=0;cover=0;dark=0;constructor(e,t,n){this.r=e,this.size=t.map,this.grid=t.tiles;let r=()=>{let e=new l(this.size,this.size,{type:s,depthBuffer:!1,minFilter:b,magFilter:b});return e.texture.wrapS=e.texture.wrapT=v,e.texture.name=`cloud_map`,e};this.targets=[r(),r(),r()],this.material=new h({name:`cloud_map`,defines:{STEPS:t.steps,LIGHT_STEPS:t.lightSteps},uniforms:{uNoise:{value:q(e)},uCoverMap:{value:this.field.texture},uDrift:{value:new C},uCover:{value:0},uDark:{value:0},uPass:{value:0},uHigh:{value:0},uSunDir:{value:n},uSun:{value:this.light.sun},uTop:{value:this.light.top},uBottom:{value:this.light.bottom},uHorizon:{value:this.light.horizon}},vertexShader:G,fragmentShader:me,depthTest:!1,depthWrite:!1}),this.quad=new P(this.material),this.uniforms={tCloudOld:{value:this.targets[0].texture},tCloudNew:{value:this.targets[1].texture},uCloudMix:{value:1}}}set(e,t,n){this.cover=e,this.dark=t,this.material.uniforms.uHigh.value=n}sunShare(e){let t=(F.base+F.thickness*.35)/Math.max(e.y,.05),n=this.field.sample((e.x*t+this.drift.x)/F.tile,(e.z*t+this.drift.y)/F.tile),r=Math.min(1,Math.max(0,(n-1+this.cover)/.34));return Math.exp(-r*3.2)}begin(){let e=this.material.uniforms;e.uDrift.value.copy(this.drift),e.uCover.value=this.cover,e.uDark.value=this.dark,e.uPass.value=this.pass++%64}step(){let e=this.grid*this.grid;this.tile===0&&this.begin();let t=this.targets[2],n=this.size/this.grid;t.scissorTest=!0,t.scissor.set(this.tile%this.grid*n,Math.floor(this.tile/this.grid)*n,n,n);let r=this.r.getRenderTarget();this.r.setRenderTarget(t),this.quad.render(this.r),this.r.setRenderTarget(r),this.tile++,this.uniforms.uCloudMix.value=this.tile/e,this.tile<e||(this.tile=0,this.targets.push(this.targets.shift()),this.uniforms.tCloudOld.value=this.targets[0].texture,this.uniforms.tCloudNew.value=this.targets[1].texture,this.uniforms.uCloudMix.value=0)}settle(){this.tile=0;for(let e=0;e<this.grid*this.grid*2;e++)this.step()}dispose(){this.targets.forEach(e=>e.dispose()),this.material.dispose(),this.quad.dispose()}},ge=`
precision highp float;
precision highp sampler3D;
varying vec2 vUv;
uniform sampler3D uNoise;
uniform float uTime, uSeed, uFresh;
${W}
// folded curtains seen from above: bright where a slowly bending line passes
float curtain(vec2 p, out float rays) {
  vec3 w = textureLod(uNoise, vec3(p / 620.0 + vec2(uTime * 0.0007, uSeed), uTime * 0.0011), 0.0).bar;
  vec2 q = p + (w.xy - 0.5) * vec2(150.0, 230.0);
  float lane = (q.y + 0.22 * q.x) / 170.0 + 0.6 * w.z;
  float n = textureLod(uNoise, vec3(q / 260.0, 0.3 + uTime * 0.0013), 0.0).b;
  float a = abs(fract(lane + 0.35 * n) - 0.5) * 2.0;
  float line = pow(max(1.0 - a, 0.0), 9.0);
  // fine rays that run along the curtain
  rays = textureLod(uNoise, vec3(q.x / 47.0 + 0.2 * n, uSeed, uTime * 0.006), 0.0).b * 0.65 + 0.5 * textureLod(uNoise, vec3(q.x / 13.0, 0.5, uTime * 0.011), 0.0).b;
  float patches = smoothstep(0.3, 0.72, textureLod(uNoise, vec3(p / 900.0 + 0.4, uTime * 0.0016 + uSeed), 0.0).b);
  return line * patches;
}
void main() {
  vec2 off = (vUv - 0.5) / 0.495;
  gl_FragColor = vec4(0.0, 0.0, 0.0, uFresh);
  if (dot(off, off) > 1.0) return;
  vec3 d = skyMapDir(vUv);
  if (d.y < 0.03) return;
  vec3 sum = vec3(0.0);
  float jitter = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
  for (int i = 0; i < AURORA_STEPS; i++) {
    float h = (float(i) + jitter) / float(AURORA_STEPS);
    float up = h * h;
    vec2 p = d.xz * ((96.0 + 170.0 * up) / (d.y + 0.05));
    float rays;
    float a = curtain(p, rays);
    // a sharp lower edge, then long rays that thin out: green below, violet at the top
    float profile = smoothstep(0.0, 0.05, h) * exp(-up * mix(9.0, 2.6, rays)) * (0.35 + 1.3 * rays * rays);
    vec3 tone = mix(vec3(0.10, 1.0, 0.42), vec3(0.16, 0.62, 0.72), smoothstep(0.15, 0.5, h));
    tone = mix(tone, vec3(0.62, 0.16, 0.85), smoothstep(0.4, 0.95, h));
    tone = mix(vec3(0.75, 0.22, 0.42), tone, smoothstep(0.0, 0.09, h));
    sum += tone * a * profile;
  }
  // strongest in the north (-z), fading low over the horizon and far behind you
  float north = mix(0.3, 1.0, smoothstep(0.75, -0.35, d.z));
  gl_FragColor.rgb = sum / float(AURORA_STEPS) * north * smoothstep(0.03, 0.22, d.y) * 5.0;
}`,_e=class{r;uniforms;target;material;quad;frame=0;constructor(n,r){this.r=n,this.target=new l(r.aurora,r.aurora,{type:s,depthBuffer:!1,minFilter:b,magFilter:b}),this.material=new h({name:`aurora_map`,defines:{AURORA_STEPS:r.auroraSteps},uniforms:{uNoise:{value:q(n)},uTime:{value:0},uSeed:{value:0},uFresh:{value:1}},vertexShader:G,fragmentShader:ge,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new P(this.material),this.uniforms={tAurora:{value:this.target.texture},uAurora:{value:0}};let i=new j(2,2).deleteAttribute(`normal`),a=n.getRenderTarget();n.setRenderTarget(this.target),n.compile(new e(i,this.material),new t),n.setRenderTarget(a)}step(e,t,n,r=!1){if(this.uniforms.uAurora.value=e,e<=0||!r&&this.frame++%F.auroraEvery!==0)return;this.material.uniforms.uTime.value=t,this.material.uniforms.uSeed.value=n%997/997;let i=this.r.getRenderTarget(),a=this.r.autoClear;this.r.autoClear=!1,this.r.setRenderTarget(this.target);for(let e=0;e<(r?16:1);e++)this.material.uniforms.uTime.value=t+e*.0137,this.material.uniforms.uFresh.value=r?1/(e+1):.14,this.quad.render(this.r);this.r.setRenderTarget(i),this.r.autoClear=a}dispose(){this.target.dispose(),this.material.dispose(),this.quad.dispose()}},Y=[[5.919,7.41,.45,1.85],[5.242,-8.2,.18,-.03],[5.419,6.35,1.64,-.22],[5.533,-.3,2.25,-.18],[5.604,-1.2,1.69,-.18],[5.679,-1.94,1.74,-.2],[5.796,-9.67,2.07,-.17],[5.585,9.93,3.39,-.16],[5.588,-5.91,2.75,-.2],[5.59,-5.39,4,0],[4.599,16.51,.87,1.54],[5.438,28.61,1.65,-.13],[4.478,15.87,3.4,.18],[4.33,15.63,3.65,.99],[4.383,17.54,3.77,.98],[4.477,19.18,3.53,1.01],[5.627,21.14,3,-.15],[3.791,24.11,2.85,-.09],[3.819,24.05,3.62,-.08],[3.748,24.11,3.72,-.11],[3.763,24.37,3.87,-.07],[3.772,23.95,4.14,-.06],[3.753,24.47,4.3,-.11],[3.82,24.14,5.05,-.08],[7.577,31.89,1.58,.03],[7.755,28.03,1.16,1],[6.629,16.4,1.93,0],[6.383,22.51,2.87,1.64],[6.732,25.13,3.06,1.38],[6.752,-16.72,-1.44,.01],[6.977,-28.97,1.5,-.21],[7.14,-26.39,1.83,.67],[6.378,-17.96,1.98,-.24],[7.402,-29.3,2.45,-.08],[7.655,5.22,.4,.43],[7.453,8.29,2.89,-.1],[5.278,46,.08,.8],[5.992,44.95,1.9,.08],[5.995,37.21,2.65,-.08],[4.95,33.17,2.69,1.53],[3.405,49.86,1.79,.48],[3.136,40.96,2.09,-.05],[3.08,53.51,2.91,.7],[3.902,31.88,2.84,.12],[3.964,40.01,2.9,-.2],[.675,56.54,2.24,1.17],[.153,59.15,2.28,.38],[.945,60.72,2.15,-.15],[1.43,60.24,2.66,.16],[1.907,63.67,3.35,-.15],[.14,29.09,2.07,-.04],[1.162,35.62,2.07,1.58],[2.065,42.33,2.1,1.37],[23.079,15.21,2.49,0],[23.063,28.08,2.44,1.66],[.22,15.18,2.83,-.19],[2.12,23.46,2.01,1.15],[1.911,20.81,2.64,.17],[2.159,34.99,3,.14],[2.53,89.26,1.97,.64],[.726,-17.99,2.04,1.02],[3.038,4.09,2.54,1.63],[1.629,-57.24,.45,-.16],[22.961,-29.62,1.17,.15],[6.399,-52.7,-.62,.16],[20.69,45.28,1.25,.09],[19.846,8.87,.76,.22],[21.31,62.59,2.45,.26],[22.137,-46.96,1.73,-.07],[22.711,-46.88,2.07,1.61],[.438,-42.31,2.4,1.08],[10.14,11.97,1.36,-.09],[9.46,-8.66,1.99,1.44]];function X(e,t,n=new x){let r=(N.siderealHours-e)*Math.PI/12,i=t*Math.PI/180,a=N.latitudeDeg*Math.PI/180,o=Math.sin(i)*Math.cos(a)-Math.cos(i)*Math.cos(r)*Math.sin(a);return n.set(-Math.cos(i)*Math.sin(r),Math.sin(i)*Math.sin(a)+Math.cos(i)*Math.cos(r)*Math.cos(a),-o)}var Z={pole:X(12.857,27.13),core:X(17.761,-29)};function ve(e,t){let n=Math.min(1,Math.max(0,(e+.25)/2));return t.setRGB(.68+.42*Math.min(1,n*1.7),.82+.1*Math.sin(n*Math.PI)-.2*n,1.12-.72*n)}var ye=class{points;uniforms;constructor(e,t){let n=L(88),r=[],i=[],a=[],o=new x,s=new c,l=(e,t,o)=>{r.push(e.x,e.y,e.z),i.push(10**(-.4*t*N.contrast),n()),ve(o,s),a.push(s.r,s.g,s.b)};for(let[e,t,n,r]of Y)X(e,t,o).y>.01&&l(o,n,r);for(;r.length/3<e;){let e=n(),t=n()*Math.PI*2,r=Math.sqrt(1-e*e);o.set(Math.cos(t)*r,e,Math.sin(t)*r);let i=o.dot(Z.pole);n()>.3+.7*Math.exp(-i*i*18)||l(o,N.faintest+Math.log10(Math.max(n(),1e-4))/.5,n()**1.5*1.7-.2)}let u=new S;u.setAttribute(`position`,new T(new Float32Array(r),3)),u.setAttribute(`look`,new T(new Float32Array(i),2)),u.setAttribute(`color`,new T(new Float32Array(a),3)),this.uniforms={uStars:{value:0},uStarSize:{value:1},uTime:{value:0},uMoonDir:{value:new x(0,1,0)},...t};let d=new h({name:`stars`,uniforms:this.uniforms,vertexShader:`
        attribute vec2 look;
        attribute vec3 color;
        uniform sampler2D tCloudOld, tCloudNew;
        uniform float uStars, uStarSize, uTime, uCloudMix;
        uniform vec3 uMoonDir;
        varying vec3 vColor;
        ${W}
        void main() {
          vec2 uv = skyMapUv(position);
          float clear = mix(textureLod(tCloudOld, uv, 0.0).a, textureLod(tCloudNew, uv, 0.0).a, uCloudMix);
          // air: dimmer and twinkling more towards the horizon
          float air = 1.0 / max(position.y, 0.05);
          float twinkle = 1.0 + 0.14 * min(air, 5.0) * sin(uTime * (3.0 + 5.0 * look.y) + look.y * 91.0) * sin(uTime * (1.3 + 2.0 * look.y) + look.y * 37.0);
          float glare = 1.0 - 0.9 * smoothstep(0.93, 0.9995, dot(position, uMoonDir));
          float power = uStars * look.x * twinkle * exp(-0.16 * (air - 1.0)) * clear * clear * glare;
          float size = clamp(1.35 + 2.1 * sqrt(look.x), 1.4, 4.6) * uStarSize;
          vColor = color * power;
          gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
          gl_Position.z = gl_Position.w; // the far plane
          gl_PointSize = size;
          if (isOrthographic || power < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        varying vec3 vColor;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0;
          float a = exp(-3.2 * dot(p, p)) - 0.04;
          if (a <= 0.0) discard;
          gl_FragColor = vec4(vColor * a, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,blending:2,depthWrite:!1,fog:!1});this.points=new p(u,d),this.points.name=`stars`,this.points.frustumCulled=!1,this.points.visible=!1}},Q=new WeakMap,$=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`;function be(e,t,n){let r=new l(64,24,{type:s,depthBuffer:!1,minFilter:b,magFilter:b});r.texture.wrapS=o;let i=new h({uniforms:{tSky:{value:t},uRange:{value:n}},vertexShader:$,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tSky;
      uniform float uRange;
      void main() {
        vec3 sum = vec3(0.0);
        for (int j = 0; j < 12; j++) for (int i = 0; i < 12; i++) {
          vec2 uv = vec2(vUv.x, 1.0 - vUv.y) + (vec2(float(i), float(j)) / 11.0 - 0.5) * vec2(0.05, 0.09);
          vec3 e = min(textureLod(tSky, vec2(uv.x, clamp(uv.y, 0.002, 0.998)), 0.0).rgb, 0.995);
          e *= e;
          sum += min(uRange * e / (1.0 - e), vec3(4.0));
        }
        gl_FragColor = vec4(sum / 144.0, 1.0);
      }`,depthTest:!1,depthWrite:!1}),a=new P(i),c=e.getRenderTarget();return e.setRenderTarget(r),a.render(e),e.setRenderTarget(c),i.dispose(),a.dispose(),r.texture}function xe(e,t){let r=Q.get(e);r||Q.set(e,r=new Map);let i=r.get(t);return i||(i=(async()=>{let r=U[t].sky.use??t,[i,a,l]=await Promise.all([O.json(`map/sky/sky.json`),O.texture(`map/sky/${r}_sky.png`),O.bytes(`map/sky/${r}_env.hdr`)]);a.colorSpace=``,a.wrapS=o,a.wrapT=v,a.minFilter=a.magFilter=b;let u=new V().setDataType(s).parse(l),d=new n(u.data,u.width,u.height,void 0,s);d.mapping=303,d.colorSpace=E,d.minFilter=d.magFilter=b,d.flipY=!0,d.needsUpdate=!0;let f=new I(e),p=f.fromEquirectangular(d).texture;f.dispose();let m=i[r];return{dome:a,smooth:be(e,a,m.range),environment:p,light:d,range:m.range,horizon:new c(...m.horizon)}})(),i.catch(()=>r.delete(t)),r.set(t,i)),i}var Se=class{r;gen;mixed=new l(256,128,{type:s,depthBuffer:!1,minFilter:b,magFilter:b});filtered=null;quad;material;last=``;constructor(e){this.r=e,this.gen=new I(e),this.mixed.texture.mapping=303,this.mixed.texture.colorSpace=E,this.mixed.texture.wrapS=o,this.material=new h({name:`sky_light`,uniforms:{tLight:{value:null},uCloud:{value:0},uTint:{value:new c},uAurora:{value:new c}},vertexShader:$,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tLight;
        uniform float uCloud;
        uniform vec3 uTint, uAurora;
        void main() {
          vec3 c = texture2D(tLight, vUv).rgb;
          float up = sin((vUv.y - 0.5) * 3.14159265);
          // an overcast sky is three times brighter overhead than at the horizon; its light on the ground adds up to 1
          vec3 grey = uTint * (up > 0.0 ? (1.0 + 2.0 * up) * 0.4286 : mix(0.4286, 0.26, min(1.0, -up * 8.0)));
          float north = 0.5 - 0.5 * sin((vUv.x - 0.5) * 6.2831853);
          c = mix(c, grey, uCloud) + uAurora * max(up, 0.0) * (0.4 + 0.6 * north);
          gl_FragColor = vec4(c, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.quad=new P(this.material)}bake(e,t,n,r){let i=[e.light.uuid,t,n.r,n.b,r.g].map(e=>typeof e==`number`?e.toFixed(3):e).join();if(this.filtered&&i===this.last)return this.filtered.texture;this.last=i;let a=this.material.uniforms;a.tLight.value=e.light,a.uCloud.value=t,a.uTint.value.copy(n),a.uAurora.value.copy(r);let o=this.r.getRenderTarget();return this.r.setRenderTarget(this.mixed),this.quad.render(this.r),this.r.setRenderTarget(o),this.filtered=this.gen.fromEquirectangular(this.mixed.texture,this.filtered),this.filtered.texture}},Ce=class{mesh;uniforms;material;constructor(){let t=new n(new Uint8Array([0,0,0,255]),1,1);t.needsUpdate=!0,this.uniforms={tSky:{value:null},tSmooth:{value:null},uRange:{value:1},uScale:{value:new c(1,1,1)},uFog:{value:new c},uSunDir:{value:new x(0,1,0)},uSunColor:{value:new c},uSunCos:{value:Math.cos(M.sunDiscDeg*Math.PI/360)},uHaze:{value:Math.sin(M.horizonBlendDeg*Math.PI/180)},uNight:{value:0},uMoon:{value:0},uMilky:{value:0},uNoise:{value:null},uPole:{value:Z.pole},uCore:{value:Z.core},tCloudOld:{value:t},tCloudNew:{value:t},uCloudMix:{value:0},tAurora:{value:t},uAurora:{value:0},uFlash:{value:new c(0,0,0)},uStrike:{value:new x(0,0,-1)},uBolt:{value:[0,0,.4,1]}},this.material=new h({name:`sky`,uniforms:this.uniforms,vertexShader:`
        varying vec3 vDir;
        void main() {
          if (isOrthographic) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vDir = vec3(0.0); return; }
          vec4 view = vec4(position.x / projectionMatrix[0][0] , position.y / projectionMatrix[1][1], -1.0, 0.0);
          view.xy += vec2(projectionMatrix[2][0] / projectionMatrix[0][0], projectionMatrix[2][1] / projectionMatrix[1][1]);
          vDir = (transpose(mat3(viewMatrix)) * view.xyz);
          gl_Position = vec4(position.xy, 1.0, 1.0);
        }`,fragmentShader:`
        precision highp sampler3D;
        uniform sampler2D tSky, tSmooth, tCloudOld, tCloudNew, tAurora;
        uniform sampler3D uNoise;
        uniform float uRange, uSunCos, uHaze, uNight, uMoon, uMilky, uCloudMix, uAurora;
        uniform vec3 uScale, uFog, uSunDir, uSunColor, uPole, uCore, uFlash, uStrike;
        uniform vec4 uBolt;
        varying vec3 vDir;
        #include <common>
        ${W}
        vec3 milkyWay(vec3 d) {
          float b = dot(d, uPole);
          float core = 0.5 + 0.5 * dot(d, uCore);
          float n = texture(uNoise, d * 0.9 + 0.2).b;
          float fine = texture(uNoise, d * 2.7).b;
          float wisps = texture(uNoise, d * 6.1 + 0.6).b;
          float wide = exp(-b * b * mix(26.0, 12.0, core));
          float tight = exp(-pow(b + 0.09 * (n - 0.5), 2.0) * 130.0);
          // dust in front of the middle, torn at its edges
          float dust = smoothstep(0.4, 0.75, 0.55 * fine + 0.3 * wisps + 0.35 * n) * exp(-pow(b + 0.22 * (n - 0.52), 2.0) * 260.0) * smoothstep(0.35, 0.6, n);
          float light = (0.35 * wide + 0.95 * tight * (0.35 + 1.2 * n * fine + 0.35 * wisps)) * (1.0 - 0.7 * dust) * (0.6 + 0.9 * core);
          return light * mix(vec3(0.62, 0.74, 1.0), vec3(1.0, 0.84, 0.66), smoothstep(0.1, 0.9, tight * (0.4 + core * 0.6) * fine * 1.6));
        }
        // the moon's face: dark seas, a rim that stays bright, lit almost full
        vec3 moon(vec3 d, float s) {
          vec3 side = normalize(cross(uSunDir, vec3(0.0, 1.0, 0.0))), up = cross(side, uSunDir);
          vec2 p = vec2(dot(d, side), dot(d, up)) / ${Math.sin(M.moonDeg*Math.PI/360).toFixed(6)};
          float r2 = dot(p, p);
          if (r2 > 1.1 || s < 0.0) return vec3(0.0);
          vec3 n = vec3(p, sqrt(max(0.0, 1.0 - r2)));
          float seas = smoothstep(0.44, 0.66, texture(uNoise, n * 0.23 + vec3(0.31, 0.12, 0.7)).b) * smoothstep(-0.9, 0.5, p.y + 0.6 * p.x + 0.4);
          float spots = texture(uNoise, n * 1.1).g;
          float lit = smoothstep(-0.2, 0.35, dot(n, normalize(vec3(-0.3, 0.1, 0.95))));
          return vec3(1.0, 0.96, 0.88) * (1.0 - 0.42 * seas - 0.3 * (spots - 0.4)) * lit * smoothstep(1.06, 0.94, r2);
        }
        float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
        float jag(float x, float seed) {
          float v = 0.0, a = 1.0;
          for (int i = 0; i < 6; i++) {
            float c = floor(x), q = fract(x);
            v += a * (mix(hash1(c + seed), hash1(c + 1.0 + seed), q) - 0.5);
            x = x * 2.0 + 3.7; seed += 11.3; a *= 0.52;
          }
          return v;
        }
        float bolt(vec3 d) {
          float along = dot(normalize(d.xz), normalize(uStrike.xz));
          if (along < 0.8 || d.y > uBolt.z) return 0.0;
          float side = asin(clamp(d.x * uStrike.z - d.z * uStrike.x, -1.0, 1.0)) * uBolt.w; // km across
          float y = d.y * uBolt.w;
          float wide = 0.011 + 0.0012 * uBolt.w;
          float main = side - 0.55 * jag(y * 3.1, uBolt.y) * smoothstep(0.0, 0.3, uBolt.z - d.y + 0.05);
          float v = wide * wide / (main * main + wide * wide * 0.25);
          for (int k = 0; k < 3; k++) {
            float from = uBolt.z * uBolt.w * (0.35 + 0.5 * hash1(uBolt.y + float(k) * 3.0));
            float down = from - y;
            if (down < 0.0 || down > 0.5) continue;
            float turn = hash1(uBolt.y + float(k) * 7.0) - 0.5;
            float b = side - 0.55 * jag(from * 3.1, uBolt.y) - down * turn * 2.2 - 0.16 * jag(y * 8.0, uBolt.y + 40.0 + float(k));
            v += 0.4 * (1.0 - down * 2.0) * wide * wide / (b * b + wide * wide * 0.25);
          }
          return min(v, 5.0) * smoothstep(uBolt.z, uBolt.z * 0.72, d.y); // its top is hidden in the cloud
        }
        void main() {
          vec3 d = normalize(vDir);
          float el = asin(clamp(d.y, 0.0, 1.0));
          vec2 uv = vec2(atan(d.z, d.x) * RECIPROCAL_PI2 + 0.5, 1.0 - el / (0.5 * PI));
          float dither = (rand(gl_FragCoord.xy) - 0.5) / 255.0; // hides 8-bit steps
          vec3 c;
          if (uNight > 0.5) {
            c = textureLod(tSmooth, vec2(uv.x, 1.0 - uv.y), 0.0).rgb * uScale;
            if (uMilky > 0.0) c += uMilky * milkyWay(d) * smoothstep(0.05, 0.4, d.y);
          } else {
            vec3 e = textureLod(tSky, uv, 0.0).rgb;
            e = clamp(e + dither, 0.0, 0.995);
            e *= e;
            c = uRange * e / (1.0 - e) * uScale;
          }
          vec2 at = skyMapUv(d);
          if (uAurora > 0.0) c += uAurora * textureLod(tAurora, at, 0.0).rgb;
          float s = dot(d, uSunDir);
          if (uMoon > 0.0) {
            vec3 face = moon(d, s);
            c = mix(c, uSunColor * 0.42 * face, smoothstep(0.0, 0.05, face.r) * uMoon);
            float off = acos(clamp(s, -1.0, 1.0));
            c += uSunColor * uMoon * (0.02 * exp(-off * 26.0) + 0.0045 * exp(-off * 5.0));
          } else c += uSunColor * smoothstep(uSunCos, mix(uSunCos, 1.0, 0.4), s);
          vec4 cloud = mix(textureLod(tCloudOld, at, 0.0), textureLod(tCloudNew, at, 0.0), uCloudMix);
          c = c * cloud.a + cloud.rgb;
          vec3 fog = uFog;
          if (uFlash.b > 0.0) {
            float near = max(dot(d, uStrike), 0.0);
            // the cloud around the strike glows from inside
            c += uFlash * (0.12 + 1.1 * pow(near, 14.0) + 0.5 * pow(near, 3.0)) * (0.25 + 0.75 * (1.0 - cloud.a)) * (0.6 + 1.6 * dot(cloud.rgb, vec3(0.33)) / (0.02 + dot(uFog, vec3(0.33))));
            fog += uFlash * (0.1 + 0.3 * pow(near, 6.0));
            if (uBolt.x > 0.0) fog += uBolt.x * vec3(0.8, 0.86, 1.0) * bolt(d) * 0.6;
            if (uBolt.x > 0.0) c += uBolt.x * vec3(0.8, 0.86, 1.0) * bolt(d);
          }
          c = mix(fog, c, smoothstep(0.0, uHaze, d.y));
          gl_FragColor = vec4(max(c + dither * c, 0.0), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,depthWrite:!1,fog:!1});let r=new S;r.setAttribute(`position`,new T(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.mesh=new e(r,this.material),this.mesh.name=`sky`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=M.renderOrder,this.mesh.visible=!1}set(e,t,n,r,i){let a=this.uniforms;a.tSky.value=e.dome,a.tSmooth.value=e.smooth,a.uRange.value=e.range,a.uScale.value.copy(t),a.uSunDir.value.copy(n),a.uSunColor.value.copy(r),a.uNight.value=+!!i,this.mesh.visible=!0}};export{le as _,_e as a,de as c,se as d,B as f,ue as g,ce as h,ye as i,U as l,ae as m,Se as n,he as o,ie as p,xe as r,q as s,Ce as t,z as u,R as v,re as y};