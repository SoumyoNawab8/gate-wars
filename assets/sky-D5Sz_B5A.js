import{Cr as e,Ct as t,M as n,Mn as r,N as i,P as a,Pn as o,Q as s,S as c,U as l,Un as u,Vn as d,Vt as f,W as p,Wn as m,Xt as h,Z as g,_r as _,b as v,br as ee,cr as te,ct as ne,dt as y,gr as b,h as x,k as re,lt as S,m as C,mt as w,t as T,ut as ie,wt as E}from"./assets-BOcnSkX_.js";import{c as D,f as ae}from"./shadows-DC8l8e71.js";import{D as O,E as k,p as A,u as j}from"./quality-CF53ij0x.js";function M(e,t,n=0,r=new _){return r.set(e,n,-t)}function oe(e){return[e.x,-e.z,e.y]}function se(e,t={}){let n=new ae({antialias:t.antialias??!0,powerPreference:`high-performance`});return n.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),n.setSize(e.clientWidth,e.clientHeight),n.outputColorSpace=d,n.toneMapping=4,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.info.autoReset=!1,e.appendChild(n.domElement),n}function ce(){let e=new u;return e.background=new c(0x9fb4cc),{scene:e}}var le={guess:0xff8a3d,override:4772218,"osm:height":5227511,"osm:levels":5227511};function ue(e){let t=[],n=[],r=new c;for(let i of e.buildings){if(!i.play)continue;r.set(le[i.src]??0xffffff);let e=i.h+.3;for(let a=0;a<i.ring.length-1;a++){let[o,s]=i.ring[a],[c,l]=i.ring[a+1];t.push(o,e,-s,c,e,-l,o,e,-s,o,.2,-s);for(let e=0;e<4;e++)n.push(r.r,r.g,r.b)}}let i=new x;i.setAttribute(`position`,new l(t,3)),i.setAttribute(`color`,new l(n,3));let a=new ie(i,new S({vertexColors:!0,fog:!1}));return a.name=`building_outlines`,a}function de(e){let t=e.playArea,n=[[t.minE,t.minN],[t.maxE,t.minN],[t.maxE,t.maxN],[t.minE,t.maxN],[t.minE,t.minN]],r=new x().setFromPoints(n.map(([e,t])=>M(e,t,1)));return new ne(r,new S({color:0xff3b3b,fog:!1}))}function fe(e){let n=new g,r=new re(1.6,1.6,6,12),i={A:new E({color:3900150}),B:new E({color:0xef4444})};for(let a of[`A`,`B`])for(let o of e.spawns[a]){let e=new t(r,i[a]);M(o.p[0],o.p[1],o.p[2]+3,e.position),n.add(e)}return n.name=`spawns`,n}function pe(e){let t=new g;for(let n of Object.values(e.routes)){let e=new x().setFromPoints(n.map(([e,t,n])=>M(e,t,n+.25,new _)));t.add(new ne(e,new S({color:0xf6e05e,fog:!1})))}return t.name=`routes`,t}var me=class{meta;cell;grid=new Map;constructor(e,t=50){this.meta=e,this.cell=t,e.buildings.forEach((e,n)=>{let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[t,n]of e.ring)r=Math.min(r,t),i=Math.max(i,t),a=Math.min(a,n),o=Math.max(o,n);for(let e=Math.floor(r/t);e<=Math.floor(i/t);e++)for(let r=Math.floor(a/t);r<=Math.floor(o/t);r++){let t=`${e},${r}`;(this.grid.get(t)??this.grid.set(t,[]).get(t)).push(n)}})}at(e,t){let n=this.grid.get(`${Math.floor(e/this.cell)},${Math.floor(t/this.cell)}`)??[];for(let r of n)if(he(this.meta.buildings[r].ring,e,t))return r;return-1}};function he(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var ge=class extends i{constructor(e){super(e),this.type=s}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},c=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=a.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=a.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=a.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=a.toHalfFloat(1)},l=new Uint8Array(e);l.pos=0;let u=r(l),d=u.width,f=u.height,m=i(l.subarray(l.pos),d,f),h,g,_;switch(this.type){case p:_=m.length/4;let e=new Float32Array(_*4);for(let t=0;t<_;t++)o(m,t*4,e,t*4);h=e,g=p;break;case s:_=m.length/4;let t=new Uint16Array(_*4);for(let e=0;e<_;e++)c(m,e*4,t,e*4);h=t,g=s;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:d,height:f,data:h,header:u.string,gamma:u.gamma,exposure:u.exposure,type:g,colorSpace:w,minFilter:y,magFilter:y,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},N={_comment:`Time-of-day presets shared by Blender previews (build_env.py) and the client. Sun azimuth is a compass bearing (deg from north, clockwise). Colours are sRGB. One shadowed directional light + hemisphere ambient; at night every street lamp (lamps). pointLights is for the Blender previews. sky.source names the CC0 HDRI (build_sky.py); background / environment scale its radiance (mean 1) on screen and as light. fog.color and sky.top / horizon only feed the Blender previews: in the game, fog takes the sky's own horizon colour. wet = water on the ground (0 dry, 1 after rain) before any rain falls. heavens = strength of stars, Milky Way, northern lights and moon, and how much the city lights clouds from below (game only). rooms = light behind windows: daylight share of the sky light, lamp strength, share of rooms lit. hemi.previewIntensity is the Blender world strength.`,default:`golden`,presets:{golden:{heavens:{stars:0,milkyWay:0,aurora:0,moon:0,cityGlow:0},sun:{azimuthDeg:252,elevationDeg:18.4,color:[1,.83,.6],intensity:3.6},hemi:{sky:[.62,.68,.82],ground:[.42,.33,.26],intensity:.12,previewIntensity:1.1},sky:{top:[.36,.52,.78],horizon:[.98,.76,.56],source:`syferfontein_18d_clear_puresky`,width:2048,ground:[.5,.42,.32],glare:[1.5,3.2],lightSaturation:.45,lightTint:[1.08,1,.9],tint:[1.14,1,.84],background:.36,environment:.42},fog:{color:[.92,.76,.62],near:60,far:2200},wet:.18,exposure:1,rooms:{day:.85,lamp:.5,lit:.12},emissive:0,lamps:{color:[1,.8,.55],intensity:0},pointLights:{count:0,color:[1,.78,.5],intensity:0,distance:0}},night:{heavens:{stars:1,milkyWay:1,aurora:1,moon:1,cityGlow:.6},sun:{azimuthDeg:120,elevationDeg:13.8,color:[.62,.72,1],intensity:.55},hemi:{sky:[.16,.2,.36],ground:[.08,.07,.07],intensity:.14,previewIntensity:.55},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.8,.9,1.15],tint:[.7,.85,1.2],background:.035,environment:.17},fog:{color:[.06,.07,.12],near:40,far:1300},wet:.3,exposure:1.25,rooms:{day:.3,lamp:1,lit:.42},emissive:1,lamps:{color:[1,.76,.48],intensity:240},pointLights:{count:8,color:[1,.8,.55],intensity:60,distance:26}},christmas:{heavens:{stars:.85,milkyWay:.7,aurora:.9,moon:1,cityGlow:.9},sun:{azimuthDeg:100,elevationDeg:14.5,color:[.55,.62,1],intensity:.5},hemi:{sky:[.2,.22,.4],ground:[.14,.09,.08],intensity:.2,previewIntensity:.7},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.9,.92,1.15],tint:[.78,.82,1.15],background:.05,environment:.22},fog:{color:[.1,.09,.14],near:30,far:900},wet:.42,exposure:1.3,rooms:{day:.3,lamp:1.05,lit:.55},emissive:1.5,lamps:{color:[1,.72,.4],intensity:340},pointLights:{count:10,color:[1,.7,.4],intensity:80,distance:28}},mtsnight:{heavens:{stars:.65,milkyWay:.4,aurora:.75,moon:.9,cityGlow:1},sun:{azimuthDeg:100,elevationDeg:14.5,color:[.58,.68,1],intensity:.12},hemi:{sky:[.22,.28,.46],ground:[.13,.09,.11],intensity:.16,previewIntensity:.8},sky:{use:`christmas`,top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.9,.92,1.15],tint:[.78,.82,1.15],background:.035,environment:.11},fog:{color:[.045,.045,.08],near:45,far:700},wet:.85,exposure:.95,rooms:{day:.3,lamp:.65,lit:.42},emissive:1.15,lamps:{color:[.92,.82,.78],intensity:200},pointLights:{count:10,color:[.95,.8,.75],intensity:70,distance:28}}},bake:{aoDistance:6,aoSamples:48,aoSize:2048,margin:4}},P=N.presets,_e=N.default,F={_note:`Phase 5 gameplay tunables. Angles in degrees, distances in metres, times in seconds, speeds in m/s. Weapon models, sockets and reload clip timing stay in weapons.json.`,simulation:{fixedDt:.016666667,maxSubsteps:4},player:{health:100,regenDelay:5,regenRate:25,respawnTime:3},movement:{walkSpeed:4,sprintSpeed:6.6,crouchSpeed:2.2,adsSpeedMul:.62,backwardMul:.8,groundAccel:42,groundFriction:11,airAccel:9,airDrag:.6,accelCurve:.55,apexBand:1.2,apexGravityMul:.75,slope:{uphill:.2,downhill:.1},landSlowBase:.35,landSlowPerSecond:1.5,landSlowMax:.7,jumpSpeed:5.4,gravity:20,coyoteTime:.12,jumpBuffer:.12,landSlowTime:.08,fall:{_note:`landing speed (m/s, ~sqrt(2*gravity*drop)): harmless up to safeSpeed, maxDamage at lethalSpeed, linear between`,safeSpeed:11.5,lethalSpeed:19.5,maxDamage:100,slowPerDamage:.012},water:{_note:`Wading (shared/sim/water.ts), by depth (m) at the feet: speed factor at ankle/knee/waist depth, linear between; no sprint from the knee, no slide past the ankle; a jump from knee depth reaches jumpMul of its height; a landing in at least cushion metres of water hurts nobody.`,ankle:.15,knee:.45,waist:.8,speed:[1,.75,.5],jumpMul:.6,cushion:.5,landSlow:.35},crouchHalfHeight:.25,crouchEyeHeight:1.15,crouchBlend:10,slide:{minSpeed:5.4,boost:2.2,friction:2.4,maxTime:1.1,endSpeed:2.6,cooldown:.7},vault:{minHeight:.35,maxHeight:1.58,reach:.9,maxDepth:1.6,duration:.42,clearance:.15}},camera:{fov:72,fpFov:80,viewmodelFov:58,adsSightDrop:0,adsEye:.25,adsEyeReflex:.19,_scopes:`magnified scopes: lens = share of the screen height the eyepiece fills when aimed (sets the eye distance); view = zoom of the picture around it; reticle = duplex | mildot | chevron`,scopes:{rifle_burst:{lens:.56,view:.85,reticle:`chevron`},dmr:{lens:.6,view:.8,reticle:`chevron`},sniper:{lens:.74,view:.75,reticle:`duplex`},sniper_heavy:{lens:.78,view:.75,reticle:`mildot`}},pivotHeight:1.6,crouchPivotHeight:1.12,shoulder:[.55,.15],distance:2.5,adsDistance:1.25,sprintDistance:2.9,collisionRadius:.18,springIn:30,springOut:6,adsBlendSpeed:12,shoulderSwapSpeed:10,pitchMin:-75,pitchMax:80,mouseSensitivity:.0022,gamepadLookSpeed:3.2,touchLookSpeed:.006},hitZones:{head:2,torso:1,limbs:.78},poseHitbox:{_note:`networked / server hit volumes posed from feet, yaw and crouch, metres in the actor frame (x right, y up, z forward); stand and crouch are blended`,head:{r:.13,stand:[0,1.63,.03],crouch:[0,1.17,.12]},capsules:[{zone:`torso`,r:.2,stand:[[0,.98,0],[0,1.42,.02]],crouch:[[0,.6,-.05],[0,1,.1]]},{zone:`limbs`,r:.09,stand:[[.1,.9,0],[.11,.48,.02]],crouch:[[.12,.55,-.05],[.16,.45,.35]]},{zone:`limbs`,r:.075,stand:[[.11,.48,.02],[.12,.08,0]],crouch:[[.16,.45,.35],[.14,.08,.12]]},{zone:`limbs`,r:.09,stand:[[-.1,.9,0],[-.11,.48,-.02]],crouch:[[-.12,.55,-.05],[-.18,.08,-.2]]},{zone:`limbs`,r:.075,stand:[[-.11,.48,-.02],[-.12,.08,0]],crouch:[[-.18,.08,-.2],[-.2,.08,-.45]]},{zone:`limbs`,r:.06,stand:[[.2,1.4,.02],[.12,1.25,.42]],crouch:[[.2,.98,.1],[.12,.88,.5]]},{zone:`limbs`,r:.06,stand:[[-.2,1.4,.02],[-.05,1.3,.48]],crouch:[[-.2,.98,.1],[-.05,.92,.56]]}]},weapons:{rifle:{moveMul:1,damage:24,falloff:[28,60,.7],range:400,pellets:1,reserve:150,equipTime:.45,adsTime:.2,adsFovMul:.72,penetration:12,spread:{hip:1.6,ads:.12,move:1.4,air:4,crouchMul:.75,perShot:.32,max:4.5,recover:7},recoil:{pattern:[[.62,.04],[.6,.08],[.58,-.06],[.56,-.14],[.52,.16],[.48,.24],[.44,.2],[.4,-.22],[.38,-.3],[.34,.12],[.32,.28],[.3,-.26]],random:.1,adsMul:.65,recover:8,kick:.035,roll:2,firstShotMul:1.2,crouchMul:.8,moveMul:.35}},rifle_burst:{moveMul:.97,damage:30,falloff:[32,70,.72],range:400,pellets:1,reserve:120,equipTime:.45,adsTime:.22,adsFovMul:.68,burstDelay:.28,penetration:12,spread:{hip:1.5,ads:.08,move:1.3,air:4,crouchMul:.75,perShot:.18,max:3.5,recover:8},recoil:{pattern:[[.85,.05],[.9,-.1],[.95,.12]],random:.08,adsMul:.65,recover:10,kick:.04,roll:2,firstShotMul:1,crouchMul:.8,moveMul:.3}},smg:{moveMul:1.06,damage:18,falloff:[15,35,.6],range:250,pellets:1,reserve:192,equipTime:.35,adsTime:.16,adsFovMul:.8,penetration:6,spread:{hip:1.9,ads:.35,move:.8,air:3,crouchMul:.8,perShot:.22,max:4,recover:9},recoil:{pattern:[[.34,.14],[.36,-.16],[.38,.2],[.36,-.22],[.34,.24],[.32,-.26],[.3,.2],[.3,-.18]],random:.18,adsMul:.7,recover:10,kick:.022,roll:2.5,firstShotMul:1.15,crouchMul:.85,moveMul:.2}},lmg:{moveMul:.86,damage:22,falloff:[30,65,.72],range:400,pellets:1,reserve:300,equipTime:.7,adsTime:.3,adsFovMul:.75,penetration:15,spread:{hip:2.6,ads:.25,move:2,air:5,crouchMul:.65,perShot:.2,max:5.5,recover:5},recoil:{pattern:[[.8,.1],[.62,-.1],[.54,.2],[.5,-.26],[.46,.3],[.44,-.2],[.42,.22],[.4,-.28]],random:.2,adsMul:.6,recover:5,kick:.05,roll:1.5,firstShotMul:1.5,crouchMul:.65,moveMul:.5}},shotgun:{moveMul:1,damage:13,falloff:[10,25,.35],range:60,pellets:9,pelletSpread:3,reserve:28,equipTime:.5,adsTime:.2,adsFovMul:.85,penetration:3,spread:{hip:1,ads:.6,move:.6,air:2,crouchMul:.85,perShot:0,max:1.5,recover:8},recoil:{pattern:[[4,.3]],random:.5,adsMul:.8,recover:6,kick:.09,roll:4,firstShotMul:1,crouchMul:.85,moveMul:.2}},sniper:{moveMul:.9,damage:85,headMul:2.5,falloff:[80,200,.85],range:600,pellets:1,reserve:25,equipTime:.6,adsTime:.32,adsFovMul:.28,penetration:28,ballistic:{speed:850,zero:100},spread:{hip:4,ads:0,move:3,air:8,crouchMul:.7,perShot:0,max:8,recover:6},recoil:{pattern:[[4.6,.4]],random:.6,adsMul:.75,recover:4,kick:.1,roll:3,firstShotMul:1,crouchMul:.8,moveMul:.3}},pistol:{moveMul:1.08,damage:26,falloff:[15,35,.65],range:200,pellets:1,reserve:75,equipTime:.25,adsTime:.14,adsFovMul:.82,penetration:5,spread:{hip:1.3,ads:.25,move:.9,air:3,crouchMul:.8,perShot:.45,max:3.5,recover:10},recoil:{pattern:[[1.2,.1],[1.25,-.12]],random:.25,adsMul:.7,recover:12,kick:.03,roll:3,firstShotMul:1.1,crouchMul:.85,moveMul:.2}},dmr:{moveMul:.95,damage:48,headMul:2.2,falloff:[60,140,.8],range:500,pellets:1,reserve:50,equipTime:.55,adsTime:.26,adsFovMul:.42,penetration:20,ballistic:{speed:800,zero:75},spread:{hip:2.8,ads:.02,move:2,air:6,crouchMul:.7,perShot:.5,max:4.5,recover:6},recoil:{pattern:[[2,.2],[2.1,-.2]],random:.2,adsMul:.7,recover:6,kick:.06,roll:2.5,firstShotMul:1,crouchMul:.8,moveMul:.3}},sniper_heavy:{moveMul:.82,damage:120,headMul:2.5,falloff:[100,250,.9],range:700,pellets:1,reserve:16,equipTime:.8,adsTime:.42,adsFovMul:.22,penetration:40,ballistic:{speed:800,zero:100},spread:{hip:5.5,ads:0,move:3.5,air:9,crouchMul:.6,perShot:0,max:9,recover:5},recoil:{pattern:[[7,.7]],random:.7,adsMul:.8,recover:3.5,kick:.14,roll:4,firstShotMul:1,crouchMul:.75,moveMul:.35}},rifle_heavy:{moveMul:.95,damage:32,falloff:[30,65,.75],range:400,pellets:1,reserve:100,equipTime:.5,adsTime:.23,adsFovMul:.72,penetration:16,spread:{hip:2,ads:.18,move:1.6,air:4.5,crouchMul:.72,perShot:.45,max:5,recover:6},recoil:{pattern:[[1,.1],[1.05,.2],[1,-.18],[.95,-.3],[.9,.25],[.85,.35],[.8,-.25],[.75,.2]],random:.18,adsMul:.65,recover:7,kick:.055,roll:2.5,firstShotMul:1.25,crouchMul:.75,moveMul:.4}},pdw:{moveMul:1.08,damage:14,falloff:[10,28,.55],range:200,pellets:1,reserve:250,equipTime:.35,adsTime:.15,adsFovMul:.82,penetration:7,spread:{hip:2.1,ads:.5,move:.6,air:2.8,crouchMul:.82,perShot:.14,max:4.2,recover:9},recoil:{pattern:[[.26,.14],[.28,-.16],[.3,.2],[.28,-.22],[.26,.18]],random:.2,adsMul:.7,recover:10,kick:.018,roll:2,firstShotMul:1.1,crouchMul:.85,moveMul:.15}},shotgun_auto:{moveMul:.95,damage:11,pelletSpread:3.6,falloff:[9,22,.35],range:55,pellets:8,reserve:40,equipTime:.55,adsTime:.22,adsFovMul:.85,penetration:3,spread:{hip:1.4,ads:.8,move:.8,air:2.5,crouchMul:.85,perShot:.5,max:3,recover:6},recoil:{pattern:[[3,.4],[3.1,-.4]],random:.5,adsMul:.8,recover:7,kick:.07,roll:3.5,firstShotMul:1,crouchMul:.85,moveMul:.25}},revolver:{moveMul:1.04,damage:52,headMul:2.2,falloff:[20,45,.6],range:220,pellets:1,reserve:36,equipTime:.35,adsTime:.18,adsFovMul:.78,penetration:9,spread:{hip:1.8,ads:.15,move:1.2,air:3.5,crouchMul:.8,perShot:1.2,max:5,recover:7},recoil:{pattern:[[3.6,.3],[3.7,-.35]],random:.35,adsMul:.8,recover:6,kick:.085,roll:3.5,firstShotMul:1,crouchMul:.85,moveMul:.25}},knife:{moveMul:1.15,damage:0,falloff:[1,2,1],range:2.2,pellets:1,reserve:0,equipTime:.3,adsTime:.15,adsFovMul:1,penetration:0,spread:{hip:0,ads:0,move:0,air:0,crouchMul:1,perShot:0,max:0,recover:1},recoil:{pattern:[[0,0]],random:0,adsMul:1,recover:1,kick:0,roll:0}}},ballistics:{_note:`Weapons with a "ballistic" entry fire bullets that fly at speed (m/s) and drop under gravity; their sights are zeroed at "zero" m, and targets are rewound to where they were when the bullet arrives. Penetration: each weapon has a power in cm of wood; passing a layer costs its thickness (cm) x the resist of its material and scales the damage down to no less than minDamageMul. A layer with no exit within maxThickness stops the bullet. Material: the nearest prop within propRadius, else a sheet (metal) up to thinSheet thick, else masonry, which stops it.`,gravity:9.81,step:.01,maxThickness:.6,thinSheet:.06,thinWall:.15,propRadius:1.4,maxLayers:2,minDamageMul:.25,resist:{wood:1,glass:.2,foliage:.1,metal:4,dirt:6,plaster:.35,brick:.75},_collidersNote:`Wall-banging: map collider mesh name prefix -> what bullets pass (a resist material) or "stop". Plaster: a 30 cm cafe wall costs 10.5, so rifles and up get through; brick: a 25 cm parking parapet costs about 19, so only the DMR (20) and snipers do. Unlisted meshes use the thickness rule (thinSheet metal, thinWall plaster, thicker stops).`,colliders:{interior_cafe:`plaster`,parking_structure:`brick`,boundary_hoardings:`metal`,gate_glass_col:`glass`,gate_furniture:`wood`,plaza_planters:`dirt`,buildings_col:`stop`,boundary_walls:`stop`,ground_play_col:`stop`,roads_play:`stop`,gate_structure:`stop`,gate_tower:`stop`,metro_:`stop`,trench_:`stop`,tunnel_:`stop`,plaza_cores:`stop`,water_:`stop`},_propsNote:`Prop name prefix -> [material, radius (m) around the instance that counts as it]. Props not listed are walls by the thickness rule.`,props:{tree_:[`wood`,.6],shrub:[`foliage`,1.2],crates:[`wood`,1],hand_cart:[`wood`,1.4],fruit_cart:[`wood`,1.4],tea_stall:[`wood`,1.8],food_stall:[`wood`,1.8],cake_stall:[`wood`,1.8],santa_cutout:[`wood`,.8],gift_stack:[`wood`,.9],water_tank:[`wood`,1],hoarding_:[`metal`,2.5],street_sign:[`metal`,1],car:[`metal`,2.6],taxi:[`metal`,2.6],auto:[`metal`,1.8],erickshaw:[`metal`,1.8],rickshaw:[`metal`,1.5],scooter:[`metal`,1],bicycle:[`metal`,.9],bus:[`metal`,6],bus_shelter:[`metal`,2],barricade:[`metal`,1.2],trash_heap:[`dirt`,1.2],planter:[`dirt`,.8]}},melee:{range:2.2,coneDeg:55,damage:55,cooldown:.85,hitTime:.22,knockback:3},grenade:{count:2,fuse:2.4,throwSpeed:17,upBias:3.5,radius:6.5,innerRadius:1.5,damage:120,restitution:.35,_ballNote:`Bounce: none below bounceMinSpeed (m/s into the surface), full restitution from bounceFullSpeed. Friction on impact: at most mu x the normal impulse. Rolling resistance rollDecel (m/s²); it rests below restSpeed on flat ground.`,bounceMinSpeed:1,bounceFullSpeed:6,mu:.35,rollDecel:1.6,restSpeed:.25,radiusBall:.06,cooldown:.9,releaseTime:.35,_wetNote:`A grenade that goes off under water: its radius (and inner radius) times underwater; the water takes the rest.`,underwater:.7},abilities:{joy:{name:`Bat Charge`,key:`ability`,cooldown:7,speed:13,duration:.5,hitRange:2,coneDeg:70,damage:65,stunTime:.7,knockback:10,knockUp:3,slamRadius:4.5,slamInner:1.5,slamDamage:45,slamKnockback:7,slamKnockUp:4,slowTime:2},riya:{name:`Ghost Step`,key:`ability`,cooldown:12,cloakTime:5,stepRadius:6,stepJitter:.75,stepEvery:.42,dashSpeed:15,dashTime:.2,backstabTime:1.5,backstabMul:1.4,backstabMeleeMul:2},ananya:{name:`Recon Drone`,key:`ability`,cooldown:18,speed:11,climb:3,lifetime:8,revealRadius:20,revealTime:5,pulse:1,zapDamage:16,zapRadius:8,zapSlowTime:1.5,markMul:1.15},bikram:{name:`Steel Barricade`,key:`ability`,cooldown:16,lifetime:25,distance:1.8,health:800,maxActive:2,half:[.9,.72,.31],auraRadius:4,auraHeal:12},bhuban:{name:`Kancha Minefield`,key:`ability`,cooldown:14,mines:3,maxMines:6,reach:9,spread:1.8,triggerRadius:2.2,damage:45,blastRadius:3,slowTime:2.5,lifetime:30,arm:2,chainGap:.7},rolly:{name:`Tapri Dash`,key:`ability`,cooldown:8,charges:2,dashSpeed:15,dashTime:.22,steamTime:9,steamRadius:5,steamHeight:3,smokeOpaque:1.2,smokeGrow:.6},punish:{name:`Mint-Foam Splatter`,key:`ability`,cooldown:11,speed:24,radius:4.5,foamTime:7,slowTime:3,slowMul:.6,blindTime:3.5},bhupen:{name:`Globe Drone Scan`,key:`ability`,cooldown:16,speed:12,lifetime:8,pulse:2,radius:20,revealTime:2.4},rani:{name:`Ghat Sweep`,key:`ability`,cooldown:7,_sweep:`two low lathi sweeps: the first lands after windup, the second gap later. arcDeg: the arc in front of her. offBalance: seconds of slow and rattled aim from the second sweep. For freezeTime s from the press, gunfire that would hit her stops freezeRadius m from her centre and hangs there (at most maxFrozen bullets shown; more add to the shooter's last); when it ends each flies back at returnSpeed m/s and hits its shooter for returnShare of its damage, unless a wall is in the way`,sweeps:2,windup:.15,gap:.35,range:3,arcDeg:220,damage:30,knockback:3.5,knockUp:1,offBalance:1.5,freezeTime:2.5,freezeRadius:1.2,returnShare:.5,returnSpeed:90,maxFrozen:48}},abilities2:{_note:`second tactical (key ability2). Characters without an entry have no second ability.`,bhuban:{name:`Cycle Bell Rally`,cooldown:15,radius:12,time:5,reloadMul:1.35,speedMul:1.2,shield:15},rolly:{name:`Cutting-Chai Molotov`,cooldown:14,throwSpeed:15,radius:3.2,dps:25,time:6},punish:{name:`Aaj Kal Ke Nalle Roar`,cooldown:14,range:9,coneDeg:180,knockback:9,damage:50,stunTime:.5},bhupen:{name:`Location Pin Warp`,cooldown:14,window:15,guardTime:2,guardMul:.6}},abilities3:{_note:`third tactical (key ability3). Characters without an entry have no third ability.`,rani:{name:`Shankha Pradip`,cooldown:20,_pradip:"the conch: she and her side within radius heal `heal` over `time` seconds",radius:10,heal:60,time:6}},passives:{_note:`meter 0..1 is sent to the owner for the HUD`,bhuban:{name:`Bhanga Barter`,shield:15,maxShield:75,peanuts:2,scrapLife:20,pickupRadius:1.8},rolly:{name:`Kadak Swag`,time:4,speedMul:1.25},punish:{name:`Unstoppable Chaos`,perDamage:.7,decayDelay:4,decay:8,maxReduction:.3,immuneAt:70},bhupen:{name:`Bahut Jagah Gaya Hoon`,perZone:.06,maxZones:4,trapReveal:10},rani:{name:`Sthirata`,_sadhana:`Sadhana stacks: one every stackEvery s standing (on the ground, under stillSpeed m/s), up to maxStacks. Each takes perStack off the damage she takes and makes her lathi perStackSpeed faster (Ghat Sweep comes back sooner, and the lathi swings faster in Abhay Mudra; the knife is everyone's). After drainDelay s of moving, one goes every drainEvery s.`,stackEvery:.75,stillSpeed:.6,maxStacks:5,perStack:.04,perStackSpeed:.08,drainDelay:1.5,drainEvery:1}},status:{_note:`one slow and one haste strength for every source, so a predicting client only needs the flag`,slowMul:.6,hasteMul:1.35},ultimates:{_note:`charge 0..max: damage dealt, kills and time. Ready at max, spent on use, reset on death.`,key:`ultimate`,max:100,perDamage:.35,perKill:15,perSecond:1.2,joy:{name:`Chhakka`,leapUp:9,leapForward:5,minAir:.3,radius:8,inner:2.5,damage:95,knockback:11,knockUp:8,slowTime:3,stunTime:1.2},riya:{name:`Bhoot Raat`,duration:8,damageMul:1.35},ananya:{name:`Blackout`,radius:22,damage:30,revealTime:6,slowTime:4,jamTime:5},bikram:{name:`Lohar Dhal`,duration:9,damageTaken:.5,radius:5,healPerSecond:12,domeRadius:3,domeHealth:1500},bhuban:{name:`Badam Bazaar Barrage`,reach:40,strikes:13,interval:.25,scatter:7,delay:.8,radius:3.2,inner:1,damage:45,knockback:7,knockUp:4,slowTime:.8,snackHeal:25,snackLife:18},rolly:{name:`VIP Special Pour`,duration:7,range:18,coneDeg:16,tick:.1,tickDamage:4,blindTime:1.2},punish:{name:`SUPERSTAR OVERDRIVE`,duration:8,overheal:300,radius:9,tick:.5,tickDamage:20,shakeTime:1.2,shakeSpread:3.5,knockback:2.5},bhupen:{name:`Global Itinerary`,duration:10,headshotMul:1.5},rani:{name:`Abhay Mudra`,_mudra:`cast s rooted (stomp, the lathi slammed down at slamAt s: a ring of radius with falloff from inner), then duration s from the start immune to every control effect; whoever damages her takes reflect of it back (reflectMelee for melee). She takes damageTaken of each hit, glows red, and the lathi takes her knife's place: drawn when the mudra starts, a blow is lathiDamage within lathiRange m and lathiCone degrees, pushing lathiKnockback`,cast:1,slamAt:.55,duration:8,radius:5,inner:1.5,damage:40,knockback:8,knockUp:3,slowTime:0,reflect:.7,reflectMelee:1.5,damageTaken:.6,lathiDamage:90,lathiRange:2.8,lathiCone:70,lathiKnockback:5}},vehicles:{_note:`parked vehicles: health in bullet damage; below smokeAt / fireAt (share left) they smoke / burn; a burning one blows up after burnTime`,health:{car:700,taxi:700,auto:450,erickshaw:450,bus:1800},smokeAt:.6,fireAt:.3,burnTime:4,chainDelay:.25,resetAfter:30,_towNote:"Municipal Corporation tow truck, seconds: it sets out `delay` after the explosion, takes `arrive` to drive up and reverse to the wreck, `hook` to lift it (then the wreck's collider goes), and `drag` to pull it off the map. The spot stays empty until the next round; resetAfter (offline sandbox only) brings it back that long after it is gone.",tow:{delay:8,arrive:6,hook:3,drag:8,approach:45,leave:70,speed:9},blast:{radius:7,innerRadius:2,damage:110,vehicleDamage:450},grenadeDamage:500,_causesNote:`What wears vehicles down and breaks glass besides bullets, by damage cause. damage: vehicle health taken (per hit; chai per second while a car stands in the puddle, sonic per pulse), with falloff over the radius; glass: radius (m) inside which panes break (0 = none). The knife cuts what is in its swing; its glass is broken by a ray along the swing.`,causes:{melee:{damage:60,glass:0},bat:{damage:220,glass:4.5},chhakka:{damage:650,glass:7.5},sweep:{damage:90,glass:2.5},mudra:{damage:380,glass:5},mine:{damage:260,glass:3},mortar:{damage:420,glass:3.5},roar:{damage:140,glass:9},chai:{damage:70,glass:0},sonic:{damage:45,glass:9},grenade:{damage:500,glass:6.5},car:{damage:450,glass:7}}},_botDifficultyNote:`offline sandbox bots use damageMul; the server's match bots use matchDamageMul, turn (view turn rate, 1/s) and sight (m)`,botDifficulty:{easy:{damageMul:.26,aimErrorDeg:3,reaction:[.6,.95],burstPause:[.8,1.6],matchDamageMul:.45,turn:5,sight:40},normal:{damageMul:.3,aimErrorDeg:2.6,reaction:[.4,.7],burstPause:[.55,1.2],matchDamageMul:.65,turn:8,sight:55},hard:{damageMul:.38,aimErrorDeg:1.9,reaction:[.25,.45],burstPause:[.35,.8],matchDamageMul:.9,turn:12,sight:70}},bots:{count:3,health:100,weapon:`rifle`,speed:3,sightRange:55,fovDeg:140,reaction:[.35,.6],aimErrorDeg:2.2,aimErrorMovingMul:1.8,burst:[3,6],burstPause:[.45,1.1],damageMul:.35,wanderRadius:18,strafeChange:[.8,1.8],respawn:5,spawnDistance:[18,30]},dummies:{health:150,respawn:2.5,layout:[[0,9,0],[-3,13,.4],[3.5,16,-.4],[0,24,0],[-6,32,.2]],moving:[3],strafeRange:3,strafeSpeed:2.5},surfaces:{materials:{asphalt:`asphalt`,asphalt_far:`asphalt`,marking_white:`asphalt`,marking_yellow:`asphalt`,paving:`concrete`,sidewalk:`concrete`,concrete:`concrete`,concrete_far:`concrete`,roof:`concrete`,ground_far:`dirt`,grass:`dirt`,grass_far:`dirt`,bark:`wood`,foliage:`foliage`,glass:`glass`,facade_office_glass:`glass`,facade_office_green:`glass`,gate_glass:`glass`,gate_dark_glass:`glass`,gate_steel:`metal`,gate_led:`metal`,gate_sign:`metal`,props_atlas:`metal`,hoarding:`metal`,signage:`metal`,lamp_glow:`glass`,water:`water`,pond_bed:`water`,xmas_red:`glass`,xmas_green:`glass`,xmas_gold:`glass`,xmas_blue:`glass`,xmas_white:`glass`,xmas_banner:`metal`,xmas_motif:`metal`,shopfront:`metal`},facadeDefault:`concrete`,props:{tree_:`foliage`,shrub:`foliage`,hand_cart:`wood`,tea_stall:`wood`,bicycle:`metal`,default:`metal`},fx:{concrete:{color:[.62,.57,.5],jet:6.5,chips:7,speed:3.6,chipSize:[.008,.026],puff:{count:4,size:[.12,.75],speed:2.2,life:1.1,alpha:.75},mark:`concrete`,decal:.13},asphalt:{color:[.24,.225,.2],jet:5.5,chips:7,speed:3.2,chipSize:[.008,.024],sparks:1,puff:{count:3,size:[.1,.6],speed:1.8,life:1,alpha:.6},mark:`asphalt`,decal:.12},metal:{color:[.2,.2,.2],jet:2,chips:1,speed:4,chipSize:[.006,.014],sparks:9,puff:{count:1,size:[.04,.22],speed:.7,life:.5,alpha:.25},mark:`metal`,decal:.075},glass:{color:[.72,.8,.84],chips:12,speed:3.6,chipSize:[.006,.022],puff:{count:1,size:[.05,.28],speed:.9,life:.5,alpha:.25},mark:`glass`,decal:.34},foliage:{color:[.09,.17,.035],chips:7,speed:2,chipSize:[.02,.05],chipGravity:2,puff:{count:.5,size:[.05,.25],speed:.6,life:.6,alpha:.15},decal:0},wood:{color:[.34,.2,.09],jet:3,chips:8,speed:3,chipSize:[.01,.034],puff:{count:1,size:[.05,.3],speed:.9,life:.7,alpha:.3},mark:`wood`,decal:.11},dirt:{color:[.2,.145,.085],jet:5,chips:8,speed:3,chipSize:[.008,.03],puff:{count:4,size:[.12,.8],speed:2.2,life:1.1,alpha:.75},mark:`dirt`,decal:.15},water:{color:[.62,.7,.75],chips:12,speed:3.4,chipSize:[.008,.024],puff:{count:3,size:[.1,.6],speed:2.2,life:.5,alpha:.6},decal:0},flesh:{color:[.22,.012,.01],chips:4,speed:2,chipSize:[.006,.016],puff:{count:1.5,size:[.04,.24],speed:.7,life:.35,alpha:.4},decal:0}}},effects:{flashTime:.05,flashLight:6,flashLightRange:7,tracerSpeed:320,tracerLength:3,tracerWidth:.025,tracerEvery:2,maxTracers:40,shellLife:2.5,maxShells:60,shellSpeed:[1.6,2.6],shellSize:[.009,.026],maxDecals:200,decalLife:30,decalDistance:70,maxParticles:900,maxMotes:3e3,particleLife:.6,weaponFx:{_note:`per gun: flash = muzzle flash size, smoke = muzzle cloud size, heat = barrel heat per shot (0..1; above ~0.2 the barrel wisps smoke for a few seconds), shell = casing size (0 = none: revolver), device = where the gas leaves the muzzle (FX_LOOK.muzzle.vents)`,rifle:{flash:1,device:`prong`,smoke:1,heat:.1,shell:.011},rifle_burst:{flash:1,device:`brake`,smoke:1.1,heat:.12,shell:.011},smg:{flash:.8,device:`bare`,smoke:.8,heat:.07,shell:.01},pdw:{flash:.7,device:`cage`,smoke:.7,heat:.06,shell:.009},lmg:{flash:1.15,device:`cage`,smoke:1.4,heat:.08,shell:.012},rifle_heavy:{flash:1.2,device:`cage`,smoke:1.4,heat:.12,shell:.012},dmr:{flash:1.15,device:`brake`,smoke:1.3,heat:.2,shell:.012},pistol:{flash:.75,device:`bare`,smoke:.6,heat:.07,shell:.01},revolver:{flash:1.1,device:`gap`,smoke:1.5,heat:.25,shell:0},shotgun:{flash:1.5,device:`bare`,smoke:2.4,heat:.4,shell:.022},shotgun_auto:{flash:1.4,device:`brake`,smoke:2,heat:.3,shell:.02},sniper:{flash:1.35,device:`brake`,smoke:2,heat:.45,shell:.014},sniper_heavy:{flash:1.7,device:`brake`,smoke:3,heat:.6,shell:.016}},shellDelay:{pump:.32,bolt:.45},shake:{decay:6,strength:2.5},vmKick:{back:30,pitch:18,stiffness:260,damping:24},hitMarkerTime:.18,damageNumbers:!0,damageNumberTime:.7},hud:{crosshairGap:6,crosshairPxPerDeg:9,lowAmmoFraction:.25},touch:{joystickRadius:60,autoFire:!1},revealColor:`#ff4a3d`,latencySamples:60,input:{adsToggle:!1,gamepadDeadzone:.15,triggerThreshold:.35}},ve=F.simulation,ye=F.player,be=F.movement,xe=F.camera,I=F.hitZones,L=F.poseHitbox,Se=F.weapons,Ce=F.ballistics,we=F.melee,Te=F.grenade,Ee=F.vehicles,De=F.abilities,R=F.abilities2,z=F.abilities3,B=F.passives,Oe=e=>e!==`_note`&&e in R,ke=e=>e!==`_note`&&e in z,Ae=e=>ke(e)?z[e]:null,je=e=>e!==`_note`&&e in B?B[e]:null,Me=e=>Oe(e)?R[e]:null,Ne=F.status,Pe=F.ultimates,Fe=F.bots,Ie=F.botDifficulty,Le=F.dummies,Re={materials:F.surfaces.materials,facadeDefault:F.surfaces.facadeDefault,props:F.surfaces.props,fx:F.surfaces.fx},ze=F.effects,Be=F.hud,Ve=F.touch,He=F.input,Ue=F.revealColor,We=F.latencySamples,Ge=[{a:`pelvis`,b:`neck_01`,r:.19,zone:`torso`},{a:`upperarm_l`,b:`lowerarm_l`,r:.065,zone:`limbs`},{a:`lowerarm_l`,b:`hand_l`,r:.055,zone:`limbs`},{a:`upperarm_r`,b:`lowerarm_r`,r:.065,zone:`limbs`},{a:`lowerarm_r`,b:`hand_r`,r:.055,zone:`limbs`},{a:`thigh_l`,b:`calf_l`,r:.09,zone:`limbs`},{a:`calf_l`,b:`foot_l`,r:.07,zone:`limbs`},{a:`thigh_r`,b:`calf_r`,r:.09,zone:`limbs`},{a:`calf_r`,b:`foot_r`,r:.07,zone:`limbs`}],Ke=.125,qe=.09,Je=class{parts;head;neck;headCentre=new _;bound=new _;boundR=1.3;constructor(e){this.parts=Ge.map(t=>({...t,ba:e.getObjectByName(t.a),bb:e.getObjectByName(t.b),pa:new _,pb:new _})).filter(e=>e.ba&&e.bb),this.head=e.getObjectByName(`Head`),this.neck=e.getObjectByName(`neck_01`)}update(e=!1){let t=(t,n)=>e?n.setFromMatrixPosition(t.matrixWorld):t.getWorldPosition(n);for(let e of this.parts)t(e.ba,e.pa),t(e.bb,e.pb);if(this.head&&this.neck){t(this.head,this.headCentre);let e=t(this.neck,new _);this.headCentre.addScaledVector(this.headCentre.clone().sub(e).normalize(),qe)}this.bound.copy(this.parts[0]?.pa??this.headCentre)}raycast(e,t,n){if(H(e,t,this.bound,this.boundR)===null)return null;let r=null,i=H(e,t,this.headCentre,Ke);i!==null&&i<=n&&(r=V(e,t,i,`head`,this.headCentre));for(let i of this.parts){let a=G(e,t,i.pa,i.pb,i.r);a!==null&&a<=n&&(!r||a<r.distance)&&(r=V(e,t,a,i.zone,K(e.clone().addScaledVector(t,a),i.pa,i.pb)))}return r}},Ye=class{parts=L.capsules.map(e=>({...e,pa:new _,pb:new _}));headCentre=new _;bound=new _;boundR=1.25;set(e){let t=Math.sin(e.yaw+Math.PI),n=Math.cos(e.yaw+Math.PI),r=e.crouch,i=(i,a,o)=>{let s=a[0]+(o[0]-a[0])*r,c=a[1]+(o[1]-a[1])*r,l=a[2]+(o[2]-a[2])*r;return i.set(e.x+s*n+l*t,e.y+c,e.z-s*t+l*n)};i(this.headCentre,L.head.stand,L.head.crouch);for(let e of this.parts)i(e.pa,e.stand[0],e.crouch[0]),i(e.pb,e.stand[1],e.crouch[1]);return this.bound.set(e.x,e.y+.9-.3*r,e.z),this}shapes(){return[{a:this.headCentre,b:this.headCentre,r:L.head.r,zone:`head`},...this.parts.map(e=>({a:e.pa,b:e.pb,r:e.r,zone:e.zone}))]}raycast(e,t,n){if(H(e,t,this.bound,this.boundR)===null)return null;let r=null,i=H(e,t,this.headCentre,L.head.r);i!==null&&i<=n&&(r=V(e,t,i,`head`,this.headCentre));for(let i of this.parts){let a=G(e,t,i.pa,i.pb,i.r);a!==null&&a<=n&&(!r||a<r.distance)&&(r=V(e,t,a,i.zone,K(e.clone().addScaledVector(t,a),i.pa,i.pb)))}return r}};function V(e,t,n,r,i){let a=e.clone().addScaledVector(t,n);return{distance:n,zone:r,point:a,normal:a.clone().sub(i).normalize()}}function H(e,t,n,r){let i=e.x-n.x,a=e.y-n.y,o=e.z-n.z,s=i*t.x+a*t.y+o*t.z,c=i*i+a*a+o*o-r*r,l=s*s-c;if(l<0)return null;let u=-s-Math.sqrt(l);return u>=0?u:c<=0?0:null}var U=new _,W=new _;function G(e,t,n,r,i){U.subVectors(r,n),W.subVectors(e,n);let a=U.dot(U),o=U.dot(t),s=U.dot(W),c=t.dot(W),l=W.dot(W),u=a-o*o,d=a*c-s*o,f=a*l-s*s-i*i*a,p=d*d-u*f;if(p>=0&&u>1e-9){let e=(-d-Math.sqrt(p))/u,t=s+e*o;if(t>0&&t<a&&e>=0)return e}let m=null;for(let a of[n,r]){let n=H(e,t,a,i);n!==null&&(m===null||n<m)&&(m=n)}return m}function K(e,t,n){let r=n.clone().sub(t),i=Math.max(0,Math.min(1,e.clone().sub(t).dot(r)/Math.max(1e-9,r.lengthSq())));return t.clone().addScaledVector(r,i)}function Xe(e,t,n){let[r,i,a]=e.falloff,o=n<=r?1:n>=i?a:1+(n-r)/(i-r)*(a-1),s=t===`head`?e.headMul??I.head:I[t];return Math.round(e.damage*s*o)}function Ze(e,t,n=new _,r=Math.random){if(t<=0)return n.copy(e);let i=Math.tan(t*Math.PI/180)*Math.sqrt(r()),a=r()*Math.PI*2,o=Math.abs(e.y)<.99?new _(0,1,0):new _(1,0,0),s=new _().crossVectors(e,o).normalize(),c=new _().crossVectors(s,e);return n.copy(e).addScaledVector(s,Math.cos(a)*i).addScaledVector(c,Math.sin(a)*i).normalize()}function q(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var J=`
vec2 skyMapUv(vec3 d) { return d.xz / (1.0 + max(d.y, 0.0)) * 0.495 + 0.5; }
vec3 skyMapDir(vec2 uv) {
  vec2 p = (uv - 0.5) / 0.495;
  float r2 = min(dot(p, p), 1.0);
  return normalize(vec3(2.0 * p.x, 1.0 - r2, 2.0 * p.y));
}`,Y=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,Qe=`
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
}`,$e=new WeakMap;function X(e){let t=$e.get(e);if(t)return t;let n=A.noiseSize,r=new ee(n,n,n,{type:te,format:h,depthBuffer:!1});t=r.texture,t.wrapS=t.wrapT=t.wrapR=o,t.minFilter=y,t.magFilter=y,t.colorSpace=``;let i=new m({name:`sky_noise`,uniforms:{uSlice:{value:0}},vertexShader:Y,fragmentShader:Qe,depthTest:!1,depthWrite:!1}),a=new j(i),s=e.getRenderTarget();for(let t=0;t<n;t++)i.uniforms.uSlice.value=(t+.5)/n,e.setRenderTarget(r,t),a.render(e);return e.setRenderTarget(s),i.dispose(),a.dispose(),$e.set(e,t),t}var et=class{size=128;texture;data;constructor(){let e=this.size,t=q(20261225),i=new Float32Array(e*e);for(let[n,r]of[[3,.5],[7,1],[13,.75],[29,.35]]){let a=Float32Array.from({length:n*n},()=>t());for(let t=0;t<e;t++)for(let o=0;o<e;o++){let s=o/e*n,c=t/e*n,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=(e,t)=>a[(u+t)%n*n+(l+e)%n];i[t*e+o]+=r*((h(0,0)*(1-p)+h(1,0)*p)*(1-m)+(h(0,1)*(1-p)+h(1,1)*p)*m)}}let a=Array.from(i.keys()).sort((e,t)=>i[e]-i[t]);this.data=new Uint8Array(e*e),a.forEach((t,n)=>this.data[t]=Math.round(n/(e*e-1)*255)),this.texture=new n(this.data,e,e,r,te),this.texture.wrapS=this.texture.wrapT=o,this.texture.minFilter=this.texture.magFilter=y,this.texture.needsUpdate=!0}sample(e,t){let n=this.size,r=e*n-.5,i=t*n-.5,a=Math.floor(r),o=Math.floor(i),s=(e,t)=>this.data[((o+t)%n+n)%n*n+((a+e)%n+n)%n],c=r-a,l=i-o;return((s(0,0)*(1-c)+s(1,0)*c)*(1-l)+(s(0,1)*(1-c)+s(1,1)*c)*l)/255}},Z=(e,t=3)=>e.toFixed(t),tt=`
precision highp float;
precision highp sampler3D;
varying vec2 vUv;
uniform sampler3D uNoise;
uniform sampler2D uCoverMap;
uniform vec2 uDrift;     // km the clouds have moved
uniform float uCover, uDark, uPass, uHigh;
uniform vec3 uSunDir, uSun, uTop, uBottom, uHorizon;
${J}
#define BASE ${Z(A.base)}
#define THICK ${Z(A.thickness)}
// distance (km) along d to a layer h km up, over a round earth
float shell(float y, float h) { float b = 6360.0 * y; return sqrt(b * b + 12720.0 * h + h * h) - b; }
float cloud(vec3 p, bool fine) {
  float h = (p.y - BASE) / THICK;
  if (h < 0.0 || h > 1.0) return 0.0;
  float cover = textureLod(uCoverMap, (p.xz + uDrift) / ${Z(A.tile)}, 0.0).r;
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
  t1 = min(t1, t0 + ${Z(A.maxSpan)});
  float stepLen = (t1 - t0) / float(STEPS);
  float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588 * uPass, vec2(0.06711056, 0.00583715))));
  float t = t0 + stepLen * jitter;
  float through = 1.0;
  vec3 light = vec3(0.0);
  float c = dot(d, uSunDir);
  // one sharp lobe for the bright rim towards the sun, one broad one for everything else
  float phase = mix(hg(c, 0.78), hg(c, -0.12), 0.62) * 12.566;
  float soft = mix(hg(c, 0.4), 0.0796, 0.6) * 12.566;
  float density = mix(${Z(A.density)}, ${Z(A.density)} * 1.5, uDark);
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
    float haze = 1.0 - exp(-max(far / seen - 4.0, 0.0) / ${Z(A.haze)});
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
}`,nt=class{r;uniforms;light={sun:new c,top:new c,bottom:new c,horizon:new c};drift=new b;targets;material;quad;field=new et;grid;size;tile=0;pass=0;cover=0;dark=0;constructor(t,n,r){this.r=t,this.size=n.map,this.grid=n.tiles;let i=()=>{let t=new e(this.size,this.size,{type:s,depthBuffer:!1,minFilter:y,magFilter:y});return t.texture.wrapS=t.texture.wrapT=v,t.texture.name=`cloud_map`,t};this.targets=[i(),i(),i()],this.material=new m({name:`cloud_map`,defines:{STEPS:n.steps,LIGHT_STEPS:n.lightSteps},uniforms:{uNoise:{value:X(t)},uCoverMap:{value:this.field.texture},uDrift:{value:new b},uCover:{value:0},uDark:{value:0},uPass:{value:0},uHigh:{value:0},uSunDir:{value:r},uSun:{value:this.light.sun},uTop:{value:this.light.top},uBottom:{value:this.light.bottom},uHorizon:{value:this.light.horizon}},vertexShader:Y,fragmentShader:tt,depthTest:!1,depthWrite:!1}),this.quad=new j(this.material),this.uniforms={tCloudOld:{value:this.targets[0].texture},tCloudNew:{value:this.targets[1].texture},uCloudMix:{value:1}}}set(e,t,n){this.cover=e,this.dark=t,this.material.uniforms.uHigh.value=n}sunShare(e){let t=(A.base+A.thickness*.35)/Math.max(e.y,.05),n=this.field.sample((e.x*t+this.drift.x)/A.tile,(e.z*t+this.drift.y)/A.tile),r=Math.min(1,Math.max(0,(n-1+this.cover)/.34));return Math.exp(-r*3.2)}begin(){let e=this.material.uniforms;e.uDrift.value.copy(this.drift),e.uCover.value=this.cover,e.uDark.value=this.dark,e.uPass.value=this.pass++%64}step(){let e=this.grid*this.grid;this.tile===0&&this.begin();let t=this.targets[2],n=this.size/this.grid;t.scissorTest=!0,t.scissor.set(this.tile%this.grid*n,Math.floor(this.tile/this.grid)*n,n,n);let r=this.r.getRenderTarget();this.r.setRenderTarget(t),this.quad.render(this.r),this.r.setRenderTarget(r),this.tile++,this.uniforms.uCloudMix.value=this.tile/e,this.tile<e||(this.tile=0,this.targets.push(this.targets.shift()),this.uniforms.tCloudOld.value=this.targets[0].texture,this.uniforms.tCloudNew.value=this.targets[1].texture,this.uniforms.uCloudMix.value=0)}settle(){this.tile=0;for(let e=0;e<this.grid*this.grid*2;e++)this.step()}dispose(){this.targets.forEach(e=>e.dispose()),this.material.dispose(),this.quad.dispose()}},rt=`
precision highp float;
precision highp sampler3D;
varying vec2 vUv;
uniform sampler3D uNoise;
uniform float uTime, uSeed, uFresh;
${J}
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
}`,it=class{r;uniforms;target;material;quad;frame=0;constructor(t,n){this.r=t,this.target=new e(n.aurora,n.aurora,{type:s,depthBuffer:!1,minFilter:y,magFilter:y}),this.material=new m({name:`aurora_map`,defines:{AURORA_STEPS:n.auroraSteps},uniforms:{uNoise:{value:X(t)},uTime:{value:0},uSeed:{value:0},uFresh:{value:1}},vertexShader:Y,fragmentShader:rt,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new j(this.material),this.uniforms={tAurora:{value:this.target.texture},uAurora:{value:0}}}step(e,t,n,r=!1){if(this.uniforms.uAurora.value=e,e<=0||!r&&this.frame++%A.auroraEvery!==0)return;this.material.uniforms.uTime.value=t,this.material.uniforms.uSeed.value=n%997/997;let i=this.r.getRenderTarget(),a=this.r.autoClear;this.r.autoClear=!1,this.r.setRenderTarget(this.target);for(let e=0;e<(r?16:1);e++)this.material.uniforms.uTime.value=t+e*.0137,this.material.uniforms.uFresh.value=r?1/(e+1):.14,this.quad.render(this.r);this.r.setRenderTarget(i),this.r.autoClear=a}dispose(){this.target.dispose(),this.material.dispose(),this.quad.dispose()}},at=[[5.919,7.41,.45,1.85],[5.242,-8.2,.18,-.03],[5.419,6.35,1.64,-.22],[5.533,-.3,2.25,-.18],[5.604,-1.2,1.69,-.18],[5.679,-1.94,1.74,-.2],[5.796,-9.67,2.07,-.17],[5.585,9.93,3.39,-.16],[5.588,-5.91,2.75,-.2],[5.59,-5.39,4,0],[4.599,16.51,.87,1.54],[5.438,28.61,1.65,-.13],[4.478,15.87,3.4,.18],[4.33,15.63,3.65,.99],[4.383,17.54,3.77,.98],[4.477,19.18,3.53,1.01],[5.627,21.14,3,-.15],[3.791,24.11,2.85,-.09],[3.819,24.05,3.62,-.08],[3.748,24.11,3.72,-.11],[3.763,24.37,3.87,-.07],[3.772,23.95,4.14,-.06],[3.753,24.47,4.3,-.11],[3.82,24.14,5.05,-.08],[7.577,31.89,1.58,.03],[7.755,28.03,1.16,1],[6.629,16.4,1.93,0],[6.383,22.51,2.87,1.64],[6.732,25.13,3.06,1.38],[6.752,-16.72,-1.44,.01],[6.977,-28.97,1.5,-.21],[7.14,-26.39,1.83,.67],[6.378,-17.96,1.98,-.24],[7.402,-29.3,2.45,-.08],[7.655,5.22,.4,.43],[7.453,8.29,2.89,-.1],[5.278,46,.08,.8],[5.992,44.95,1.9,.08],[5.995,37.21,2.65,-.08],[4.95,33.17,2.69,1.53],[3.405,49.86,1.79,.48],[3.136,40.96,2.09,-.05],[3.08,53.51,2.91,.7],[3.902,31.88,2.84,.12],[3.964,40.01,2.9,-.2],[.675,56.54,2.24,1.17],[.153,59.15,2.28,.38],[.945,60.72,2.15,-.15],[1.43,60.24,2.66,.16],[1.907,63.67,3.35,-.15],[.14,29.09,2.07,-.04],[1.162,35.62,2.07,1.58],[2.065,42.33,2.1,1.37],[23.079,15.21,2.49,0],[23.063,28.08,2.44,1.66],[.22,15.18,2.83,-.19],[2.12,23.46,2.01,1.15],[1.911,20.81,2.64,.17],[2.159,34.99,3,.14],[2.53,89.26,1.97,.64],[.726,-17.99,2.04,1.02],[3.038,4.09,2.54,1.63],[1.629,-57.24,.45,-.16],[22.961,-29.62,1.17,.15],[6.399,-52.7,-.62,.16],[20.69,45.28,1.25,.09],[19.846,8.87,.76,.22],[21.31,62.59,2.45,.26],[22.137,-46.96,1.73,-.07],[22.711,-46.88,2.07,1.61],[.438,-42.31,2.4,1.08],[10.14,11.97,1.36,-.09],[9.46,-8.66,1.99,1.44]];function Q(e,t,n=new _){let r=(O.siderealHours-e)*Math.PI/12,i=t*Math.PI/180,a=O.latitudeDeg*Math.PI/180,o=Math.sin(i)*Math.cos(a)-Math.cos(i)*Math.cos(r)*Math.sin(a);return n.set(-Math.cos(i)*Math.sin(r),Math.sin(i)*Math.sin(a)+Math.cos(i)*Math.cos(r)*Math.cos(a),-o)}var $={pole:Q(12.857,27.13),core:Q(17.761,-29)};function ot(e,t){let n=Math.min(1,Math.max(0,(e+.25)/2));return t.setRGB(.68+.42*Math.min(1,n*1.7),.82+.1*Math.sin(n*Math.PI)-.2*n,1.12-.72*n)}var st=class{points;uniforms;constructor(e,t){let n=q(88),r=[],i=[],a=[],o=new _,s=new c,l=(e,t,o)=>{r.push(e.x,e.y,e.z),i.push(10**(-.4*t*O.contrast),n()),ot(o,s),a.push(s.r,s.g,s.b)};for(let[e,t,n,r]of at)Q(e,t,o).y>.01&&l(o,n,r);for(;r.length/3<e;){let e=n(),t=n()*Math.PI*2,r=Math.sqrt(1-e*e);o.set(Math.cos(t)*r,e,Math.sin(t)*r);let i=o.dot($.pole);n()>.3+.7*Math.exp(-i*i*18)||l(o,O.faintest+Math.log10(Math.max(n(),1e-4))/.5,n()**1.5*1.7-.2)}let u=new x;u.setAttribute(`position`,new C(new Float32Array(r),3)),u.setAttribute(`look`,new C(new Float32Array(i),2)),u.setAttribute(`color`,new C(new Float32Array(a),3)),this.uniforms={uStars:{value:0},uStarSize:{value:1},uTime:{value:0},uMoonDir:{value:new _(0,1,0)},...t};let d=new m({name:`stars`,uniforms:this.uniforms,vertexShader:`
        attribute vec2 look;
        attribute vec3 color;
        uniform sampler2D tCloudOld, tCloudNew;
        uniform float uStars, uStarSize, uTime, uCloudMix;
        uniform vec3 uMoonDir;
        varying vec3 vColor;
        ${J}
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
        }`,transparent:!0,blending:2,depthWrite:!1,fog:!1});this.points=new f(u,d),this.points.name=`stars`,this.points.frustumCulled=!1,this.points.visible=!1}},ct=new WeakMap,lt=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`;function ut(t,n,r){let i=new e(64,24,{type:s,depthBuffer:!1,minFilter:y,magFilter:y});i.texture.wrapS=o;let a=new m({uniforms:{tSky:{value:n},uRange:{value:r}},vertexShader:lt,fragmentShader:`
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
      }`,depthTest:!1,depthWrite:!1}),c=new j(a),l=t.getRenderTarget();return t.setRenderTarget(i),c.render(t),t.setRenderTarget(l),a.dispose(),c.dispose(),i.texture}function dt(e,t){let r=ct.get(e);r||ct.set(e,r=new Map);let i=r.get(t);return i||(i=(async()=>{let r=P[t].sky.use??t,[i,a,l]=await Promise.all([T.json(`map/sky/sky.json`),T.texture(`map/sky/${r}_sky.png`),T.bytes(`map/sky/${r}_env.hdr`)]);a.colorSpace=``,a.wrapS=o,a.wrapT=v,a.minFilter=a.magFilter=y;let u=new ge().setDataType(s).parse(l),d=new n(u.data,u.width,u.height,void 0,s);d.mapping=303,d.colorSpace=w,d.minFilter=d.magFilter=y,d.flipY=!0,d.needsUpdate=!0;let f=new D(e),p=f.fromEquirectangular(d).texture;f.dispose();let m=i[r];return{dome:a,smooth:ut(e,a,m.range),environment:p,light:d,range:m.range,horizon:new c(...m.horizon)}})(),i.catch(()=>r.delete(t)),r.set(t,i)),i}var ft=class{r;gen;mixed=new e(256,128,{type:s,depthBuffer:!1,minFilter:y,magFilter:y});filtered=null;quad;material;last=``;constructor(e){this.r=e,this.gen=new D(e),this.mixed.texture.mapping=303,this.mixed.texture.colorSpace=w,this.mixed.texture.wrapS=o,this.material=new m({name:`sky_light`,uniforms:{tLight:{value:null},uCloud:{value:0},uTint:{value:new c},uAurora:{value:new c}},vertexShader:lt,fragmentShader:`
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
        }`,depthTest:!1,depthWrite:!1}),this.quad=new j(this.material)}bake(e,t,n,r){let i=[e.light.uuid,t,n.r,n.b,r.g].map(e=>typeof e==`number`?e.toFixed(3):e).join();if(this.filtered&&i===this.last)return this.filtered.texture;this.last=i;let a=this.material.uniforms;a.tLight.value=e.light,a.uCloud.value=t,a.uTint.value.copy(n),a.uAurora.value.copy(r);let o=this.r.getRenderTarget();return this.r.setRenderTarget(this.mixed),this.quad.render(this.r),this.r.setRenderTarget(o),this.filtered=this.gen.fromEquirectangular(this.mixed.texture,this.filtered),this.filtered.texture}},pt=class{mesh;uniforms;material;constructor(){let e=new n(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0,this.uniforms={tSky:{value:null},tSmooth:{value:null},uRange:{value:1},uScale:{value:new c(1,1,1)},uFog:{value:new c},uSunDir:{value:new _(0,1,0)},uSunColor:{value:new c},uSunCos:{value:Math.cos(k.sunDiscDeg*Math.PI/360)},uHaze:{value:Math.sin(k.horizonBlendDeg*Math.PI/180)},uNight:{value:0},uMoon:{value:0},uMilky:{value:0},uNoise:{value:null},uPole:{value:$.pole},uCore:{value:$.core},tCloudOld:{value:e},tCloudNew:{value:e},uCloudMix:{value:0},tAurora:{value:e},uAurora:{value:0},uFlash:{value:new c(0,0,0)},uStrike:{value:new _(0,0,-1)},uBolt:{value:[0,0,.4,1]}},this.material=new m({name:`sky`,uniforms:this.uniforms,vertexShader:`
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
        ${J}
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
          vec2 p = vec2(dot(d, side), dot(d, up)) / ${Math.sin(k.moonDeg*Math.PI/360).toFixed(6)};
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
        }`,depthWrite:!1,fog:!1});let r=new x;r.setAttribute(`position`,new C(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.mesh=new t(r,this.material),this.mesh.name=`sky`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=k.renderOrder,this.mesh.visible=!1}set(e,t,n,r,i){let a=this.uniforms;a.tSky.value=e.dome,a.tSmooth.value=e.smooth,a.uRange.value=e.range,a.uScale.value.copy(t),a.uSunDir.value.copy(n),a.uSunColor.value.copy(r),a.uNight.value=+!!i,this.mesh.visible=!0}};export{Ue as A,je as B,Be as C,be as D,we as E,Pe as F,he as G,P as H,Ee as I,de as J,se as K,Se as L,Ne as M,Re as N,B as O,Ve as P,oe as Q,Me as R,Te as S,We as T,me as U,_e as V,ue as W,fe as X,pe as Y,M as Z,Fe as _,it as a,Le as b,Ye as c,q as d,Ze as f,Ce as g,z as h,st as i,ve as j,ye as k,Je as l,R as m,ft as n,nt as o,De as p,ce as q,dt as r,X as s,pt as t,Xe as u,Ie as v,He as w,ze as x,xe as y,Ae as z};