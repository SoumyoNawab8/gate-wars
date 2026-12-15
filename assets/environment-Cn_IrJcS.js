import{At as e,D as t,E as n,F as r,Jn as i,Kt as a,Ln as o,Lt as s,Mt as c,N as l,Nt as u,O as d,Pt as f,T as p,Ut as m,Vn as h,W as g,X as _,Xn as v,Xt as y,Z as b,_ as x,br as S,ct as C,dt as ee,ft as te,h as w,ht as T,jt as E,kt as D,l as ne,nt as O,pt as re,rn as ie,rt as ae,u as k,ut as oe,w as A,wr as se,xr as ce,yr as j,zt as le}from"./index-Csm6NPsh.js";import{c as M,f as ue,i as N,l as P,n as F,s as I,t as L}from"./render-WUhnYq2Q.js";import{n as de,p as R,t as z}from"./sky-khUthlnO.js";var B={_comment:`Time-of-day presets shared by Blender previews (build_env.py) and the client. Sun azimuth is a compass bearing (deg from north, clockwise). Colours are sRGB. One shadowed directional light + hemisphere ambient; at night every street lamp (lamps). pointLights is for the Blender previews. sky.source names the CC0 HDRI (build_sky.py); background / environment scale its radiance (mean 1) on screen and as light. fog.color and sky.top / horizon only feed the Blender previews: in the game, fog takes the sky's own horizon colour. hemi.previewIntensity is the Blender world strength.`,default:`golden`,presets:{golden:{sun:{azimuthDeg:252,elevationDeg:18.4,color:[1,.83,.6],intensity:3.6},hemi:{sky:[.62,.68,.82],ground:[.42,.33,.26],intensity:.12,previewIntensity:1.1},sky:{top:[.36,.52,.78],horizon:[.98,.76,.56],source:`syferfontein_18d_clear_puresky`,width:2048,ground:[.5,.42,.32],glare:[1.5,3.2],lightSaturation:.45,lightTint:[1.08,1,.9],tint:[1.14,1,.84],background:.36,environment:.42},fog:{color:[.92,.76,.62],near:60,far:2200},exposure:1,emissive:0,lamps:{color:[1,.8,.55],intensity:0},pointLights:{count:0,color:[1,.78,.5],intensity:0,distance:0}},night:{sun:{azimuthDeg:120,elevationDeg:13.8,color:[.62,.72,1],intensity:.55},hemi:{sky:[.16,.2,.36],ground:[.08,.07,.07],intensity:.14,previewIntensity:.55},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.8,.9,1.15],tint:[.7,.85,1.2],background:.035,environment:.17},fog:{color:[.06,.07,.12],near:40,far:1300},exposure:1.25,emissive:1,lamps:{color:[1,.76,.48],intensity:240},pointLights:{count:8,color:[1,.8,.55],intensity:60,distance:26}},christmas:{sun:{azimuthDeg:100,elevationDeg:14.5,color:[.55,.62,1],intensity:.5},hemi:{sky:[.2,.22,.4],ground:[.14,.09,.08],intensity:.2,previewIntensity:.7},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.9,.92,1.15],tint:[.78,.82,1.15],background:.05,environment:.22},fog:{color:[.1,.09,.14],near:30,far:900},exposure:1.3,emissive:1.5,lamps:{color:[1,.72,.4],intensity:340},pointLights:{count:10,color:[1,.7,.4],intensity:80,distance:28}}},bake:{aoDistance:6,aoSamples:48,aoSize:2048,margin:4}},V=B.presets,fe=B.default,H={_comment:`Street props. Local frame: +x = forward/length, +y = left, +z = up, origin at the base centre. size = [length, width, height] m. colliders = [cx, cy, z0, sx, sy, sz] boxes in the local frame. cover: cover_low (crouch-height cover, < 1.7 m) | cover_high | null. Blender builds each model from these sizes (blender/scripts/props_kit.py); build_map.py places instances and adds the colliders.`,lodCullDistance:{small:120,medium:260,large:600},props:{tree_rain:{size:[12,12,10],colliders:[[0,0,0,.7,.7,3.5]],cover:null,cull:`large`},tree_gulmohar:{size:[9,9,8],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_neem:{size:[6,6,10],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_palm:{size:[5,5,9],colliders:[[0,0,0,.45,.45,6]],cover:null,cull:`large`},shrub:{size:[1.6,1.6,1.1],colliders:[],cover:null,cull:`small`},streetlight:{size:[2.4,.4,9],colliders:[[0,0,0,.3,.3,9]],cover:null,cull:`medium`},signal:{size:[.8,.4,4.6],colliders:[[0,0,0,.25,.25,4.6]],cover:null,cull:`medium`},railing:{size:[2.5,.1,1],colliders:[[0,0,0,2.5,.12,1]],cover:null,cull:`small`},bus_shelter:{size:[6,2,2.8],colliders:[[0,-.85,0,6,.25,2.5],[0,0,2.6,6,2,.2]],cover:`cover_high`,cull:`medium`},taxi:{size:[4.3,1.7,1.5],colliders:[[0,0,0,4.3,1.7,1.5]],cover:`cover_low`,cull:`medium`},car:{size:[4,1.7,1.5],colliders:[[0,0,0,4,1.7,1.5]],cover:`cover_low`,cull:`medium`},auto:{size:[2.7,1.4,1.75],colliders:[[0,0,0,2.7,1.4,1.75]],cover:`cover_high`,cull:`medium`},erickshaw:{size:[2.8,1.1,1.85],colliders:[[0,0,0,2.8,1.1,1.85]],cover:`cover_high`,cull:`medium`},bus:{size:[11.5,2.5,3.2],colliders:[[0,0,0,11.5,2.5,3.2]],cover:`cover_high`,cull:`large`},barricade:{size:[2,.5,1.1],colliders:[[0,0,0,2,.5,1.1]],cover:`cover_low`,cull:`small`},tea_stall:{size:[2.6,1.8,2.5],colliders:[[0,0,0,2.6,1.8,2.3]],cover:`cover_high`,cull:`medium`},food_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_tree:{size:[4.8,4.8,9],colliders:[[0,0,0,.9,.9,4]],cover:null,cull:`large`},fairy_tree:{size:[3.2,3.2,6],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`medium`},xmas_star:{size:[1.4,.3,6.5],colliders:[[0,0,0,.25,.25,6.5]],cover:null,cull:`medium`},gift_stack:{size:[1.9,1.3,1.3],colliders:[[0,0,0,1.9,1.2,1.2]],cover:`cover_low`,cull:`small`},santa_cutout:{size:[1.3,.8,2.3],colliders:[[0,0,0,1.1,.25,1.2]],cover:`cover_low`,cull:`small`},cake_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},street_sign_v1:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},street_sign_v2:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},hand_cart:{size:[2.4,1.1,1],colliders:[[0,0,0,2.4,1.1,1]],cover:`cover_low`,cull:`small`},bicycle:{size:[1.7,.5,1],colliders:[],cover:null,cull:`small`},hoarding_a:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_b:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_c:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_d:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},street_sign:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},manhole:{size:[.9,.9,.02],colliders:[],cover:null,cull:`small`},water_tank:{size:[1.3,1.3,1.6],colliders:[],cover:null,cull:`medium`},stair_room:{size:[3.2,3.2,2.7],colliders:[],cover:null,cull:`medium`}}},pe=H.props;H.lodCullDistance;var me={_note:`Phase 9 UI, accessibility and polish tunables.`,fov:{min:60,max:100,step:1},fpFov:{min:70,max:110,step:1},adsSensitivity:{min:.2,max:2,step:.05},teamPalettes:{_note:`Team A / B colours (linear-ish RGB for the character tint, hex for the HUD). 'blueOrange' reads well with deuteranopia and protanopia, 'magentaTeal' with tritanopia.`,default:{label:`Blue / red (default)`,A:`#3b82f5`,B:`#ef4545`},blueOrange:{label:`Blue / orange (deuteranopia, protanopia)`,A:`#2f7de1`,B:`#f59a0b`},magentaTeal:{label:`Magenta / teal (tritanopia)`,A:`#d6338f`,B:`#14b8a6`}},crosshairColours:{white:`#ffffff`,green:`#3cff5a`,yellow:`#ffe14a`,cyan:`#35e8ff`,magenta:`#ff4ae0`},hitStop:{_note:`Melee hit: the world runs at this time scale for this many real seconds.`,seconds:.07,timeScale:.05},headshotSlow:{_note:`Sandbox only: a headshot kill slows the world briefly.`,seconds:.28,timeScale:.3},damageDirection:{seconds:1.4,radiusPx:120},objectiveMarker:{maxDistance:400,headroom:3},countdown:{_note:`Seconds of warm-up left when the 3-2-1 starts and the round-start voice line plays.`,from:3},lightShow:{_note:`Gate LED show when a match ends.`,seconds:12,hz:.6,peak:3},flyover:{_note:`Main-menu camera orbit around the gate at night.`,radius:95,height:32,lookHeight:18,periodSeconds:70,bob:6}},he=me,ge=Object.keys(me.teamPalettes).filter(e=>e!==`_note`),_e=Object.keys(me.crosshairColours),ve=class{r;scene=new v;cam=new m(-1,1,1,-1,0,1);mat=new u({toneMapped:!1});cache=new Map;constructor(e){this.r=e,this.scene.add(new c(new a(2,2),this.mat))}pixels(e,t){let n=new se(t,t),r=e.channel;e.channel=0,this.mat.map=e,this.mat.needsUpdate=!0;let i=this.r.getRenderTarget();this.r.setRenderTarget(n),this.r.render(this.scene,this.cam);let a=new Uint8Array(t*t*4);return this.r.readRenderTargetPixels(n,0,0,t,t,a),this.r.setRenderTarget(i),n.dispose(),e.channel=r,a}average(e){if(!e)return null;let t=this.cache.get(e.uuid);if(!t){let n=this.pixels(e,1);t=new r(n[0]/255,n[1]/255,n[2]/255),this.cache.set(e.uuid,t)}return t}},ye=class{size;data;constructor(e,t,n=256){this.size=n,this.data=e.pixels(t,n)}sample(e,t){let n=this.size,r=Math.min(n-1,Math.max(0,Math.floor(e*n))),i=Math.min(n-1,Math.max(0,Math.floor(t*n)));return this.data[(i*n+r)*4]/255}};function be(e,t){return{albedo:(t.average(e.map)??new r(1,1,1)).clone().multiply(e.color),emissive:e.emissiveMap?(t.average(e.emissiveMap)??new r(0,0,0)).clone():new r(0,0,0)}}var xe=new s({name:`far_merged`,vertexColors:!0,roughness:.92,metalness:0,emissive:0xffffff,emissiveIntensity:0});xe.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 emis;
varying vec3 vEmis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEmis = emis;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEmis;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vEmis;`)},xe.customProgramCacheKey=()=>`far_merged`;var U=new S,Se=new r,Ce=new e,we=new j;function Te(e,n){e.updateMatrixWorld(!0);let r=[],i=[],a=[],o=[],s=[new S,new S,new S];if(e.traverse(e=>{let t=e;if(!t.isMesh||t.isInstancedMesh||t.layers.mask!==1)return;let c=t.material;if(!c.isMeshStandardMaterial||c.transparent||c.visible===!1||n.skip?.(c))return;let l=be(c,n.reader),u=t.geometry,d=u.getAttribute(`position`),f=u.getAttribute(`normal`),p=u.getAttribute(`uv1`),m=u.index,h=m?m.count:d.count;Ce.getNormalMatrix(t.matrixWorld);for(let e=0;e<h;e+=3){for(let n=0;n<3;n++)s[n].fromBufferAttribute(d,m?m.getX(e+n):e+n).applyMatrix4(t.matrixWorld);if(!n.keep||n.keep((s[0].x+s[1].x+s[2].x)/3,(s[0].z+s[1].z+s[2].z)/3))for(let t=0;t<3;t++){let c=m?m.getX(e+t):e+t;r.push(s[t].x,s[t].y,s[t].z),f?U.fromBufferAttribute(f,c).applyMatrix3(Ce).normalize():U.set(0,1,0),i.push(U.x,U.y,U.z);let u=n.ao&&p?n.ao.sample(we.set(p.getX(c),p.getY(c)).x,we.y):1;Se.copy(l.albedo).multiplyScalar(.35+.65*u),a.push(Se.r,Se.g,Se.b),o.push(l.emissive.r,l.emissive.g,l.emissive.b)}}}),!r.length)return null;let c=new d;return c.setAttribute(`position`,new t(new Float32Array(r),3)),c.setAttribute(`normal`,new t(new Float32Array(i),3)),c.setAttribute(`color`,new t(new Float32Array(a),3)),c.setAttribute(`emis`,new t(new Float32Array(o),3)),c.computeBoundingSphere(),c.computeBoundingBox(),c}function Ee(e,n){e.updateMatrixWorld(!0);let r=new Map,i=new S;return e.traverse(e=>{let a=e;if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let e of[`position`,`normal`,`tangent`]){let n=o.getAttribute(e);if(!n||n.array instanceof Float32Array&&!n.normalized)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=n.getComponent(e,t);o.setAttribute(e,new t(r,n.itemSize))}o.applyMatrix4(a.matrixWorld);let s=o.getAttribute(`position`),c=[];for(let e=0;e<s.count;e+=3)i.fromBufferAttribute(s,e).add(U.fromBufferAttribute(s,e+1)).add(U.fromBufferAttribute(s,e+2)).divideScalar(3),n(i.x,i.z)&&c.push(e);if(!c.length)return;let l=new d;for(let[e,n]of Object.entries(o.attributes)){let r=new Float32Array(c.length*3*n.itemSize),i=0;for(let e of c)for(let t=0;t<3;t++)for(let a=0;a<n.itemSize;a++)r[i++]=n.getComponent(e+t,a);l.setAttribute(e,new t(r,n.itemSize,n.normalized))}let u=r.get(a.material)??[];u.push(l),r.set(a.material,u)}),r}var De=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`);function Oe(e,t,n){let r=e.reduce((e,t)=>e+t.attributes.position.count,0),i=new A(e.length,r,0,t);return i.name=n,i.sortObjects=!1,{mesh:i,ids:e.map(e=>i.addInstance(i.addGeometry(e)))}}var ke=new E,Ae=class e{constructor(e){e||={},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new S,new S,new S,new S],far:[new S,new S,new S,new S]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,r=this.zFar,i=e.elements[11]===0;return ke.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(e){e.applyMatrix4(ke)}),this.vertices.far[0].set(1,1,r),this.vertices.far[1].set(1,-1,r),this.vertices.far[2].set(-1,-1,r),this.vertices.far[3].set(-1,1,r),this.vertices.far.forEach(function(e){e.applyMatrix4(ke);let n=Math.abs(e.z);i?e.z*=Math.min(t/n,1):e.multiplyScalar(Math.min(t/n,1))}),this.vertices}split(t,n){for(;t.length>n.length;)n.push(new e);n.length=t.length;let r=this.vertices.near[0].z,i=this.vertices.far[0].z;for(let e=0;e<t.length;e++){let a=n[e];if(e===0)for(let e=0;e<4;e++)a.vertices.near[e].copy(this.vertices.near[e]);else{let n=(t[e-1]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.near[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}if(e===t.length-1)for(let e=0;e<4;e++)a.vertices.far[e].copy(this.vertices.far[e]);else{let n=(t[e]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.far[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}},je={lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );

		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );

	#endif

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;

		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
 	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )

	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {

		sunLight = sunLights[ i ];

		getSunLightInfo( sunLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

	#ifdef USE_LIGHT_PROBES_GRID

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+R.lights_pars_begin},Me=new E,Ne=new Ae({webGL:!0}),W=new S,Pe=new S,Fe=new p,Ie=[],Le=[],Re=new E,ze=new E,Be=new S(0,1,0),Ve=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||`practical`,this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new S(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new Ae({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let e=new _(0xffffff,this.lightIntensity);e.castShadow=!0,e.shadow.mapSize.width=this.shadowMapSize,e.shadow.mapSize.height=this.shadowMapSize,e.shadow.camera.near=this.lightNear,e.shadow.camera.far=this.lightFar,e.shadow.bias=this.shadowBias,this.parent.add(e),this.parent.add(e.target),this.lights.push(e)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let e=this.lights[t].shadow.camera,n=this.frustums[t],r=n.vertices.near,i=n.vertices.far,a=i[0],o;o=a.distanceTo(i[2])>a.distanceTo(r[2])?i[2]:r[2];let s=a.distanceTo(o);if(this.fade){let e=this.camera,t=Math.max(e.far,this.maxFar),r=.25*(n.vertices.far[0].z/(t-e.near))**2*(t-e.near);s+=r}e.left=-s/2,e.right=s/2,e.top=s/2,e.bottom=-s/2,e.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case`uniform`:n(this.cascades,e.near,t,this.breaks);break;case`logarithmic`:r(this.cascades,e.near,t,this.breaks);break;case`practical`:i(this.cascades,e.near,t,.5,this.breaks);break;case`custom`:this.customSplitsCallback===void 0&&console.error(`CSM: Custom split scheme callback not defined.`),this.customSplitsCallback(this.cascades,e.near,t,this.breaks)}function n(e,t,n,r){for(let i=1;i<e;i++)r.push((t+(n-t)*i/e)/n);r.push(1)}function r(e,t,n,r){for(let i=1;i<e;i++)r.push(t*(n/t)**(i/e)/n);r.push(1)}function i(e,t,i,a,o){Ie.length=0,Le.length=0,r(e,t,i,Le),n(e,t,i,Ie);for(let t=1;t<e;t++)o.push(D.lerp(Ie[t-1],Le[t-1],a));o.push(1)}}update(){let e=this.camera,t=this.frustums;Re.lookAt(Pe,this.lightDirection,Be),ze.copy(Re).invert();for(let n=0;n<t.length;n++){let r=this.lights[n],i=r.shadow.camera,a=(i.right-i.left)/this.shadowMapSize,o=(i.top-i.bottom)/this.shadowMapSize;Me.multiplyMatrices(ze,e.matrixWorld),t[n].toSpace(Me,Ne);let s=Ne.vertices.near,c=Ne.vertices.far;Fe.makeEmpty();for(let e=0;e<4;e++)Fe.expandByPoint(s[e]),Fe.expandByPoint(c[e]);Fe.getCenter(W),W.z=Fe.max.z+this.lightMargin,W.x=Math.floor(W.x/a)*a,W.y=Math.floor(W.y/o)*o,W.applyMatrix4(Re),r.position.copy(W),r.target.position.copy(W),r.target.position.x+=this.lightDirection.x,r.target.position.y+=this.lightDirection.y,r.target.position.z+=this.lightDirection.z}}_injectInclude(){R.lights_fragment_begin=je.lights_fragment_begin,R.lights_pars_begin=je.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE=``);let t=[],n=this,r=this.shaders;e.onBeforeCompile=function(i){let a=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),i.uniforms.CSM_cascades={value:t},i.uniforms.cameraNear={value:n.camera.near},i.uniforms.shadowFar={value:a},r.set(e,i)},r.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,n){if(t!==null){let n=t.uniforms;this._getExtendedBreaks(n.CSM_cascades.value),n.cameraNear.value=this.camera.near,n.shadowFar.value=e}!this.fade&&`CSM_FADE`in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!(`CSM_FADE`in n.defines)&&(n.defines.CSM_FADE=``,n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new j);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],r=this.breaks[t-1]||0;e[t].x=r,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(e,t){delete t.onBeforeCompile,delete t.defines.USE_CSM,delete t.defines.CSM_CASCADES,delete t.defines.CSM_FADE,e!==null&&(delete e.uniforms.CSM_cascades,delete e.uniforms.cameraNear,delete e.uniforms.shadowFar),t.needsUpdate=!0}),e.clear()}},He=new u({colorWrite:!1,depthWrite:!1});He.name=`shadow_proxy`;var Ue=new S;function We(e){let t=e.name.replace(/\.\d+$/,``);return e.transparent||e.visible===!1?!1:!I.groundMaterials.some(e=>t===e||t.startsWith(`${e}_`))}function Ge(e,n){e.updateMatrixWorld(!0);let r=[],i=0;if(e.traverse(e=>{let t=e;if(!t.isMesh||t.isInstancedMesh||t.isSkinnedMesh)return;let n=t.material;if(t.castShadow=!1,!We(n))return;let a=t.geometry.getAttribute(`position`),o=t.geometry.index?.array??null;r.push({pos:a,index:o,mesh:t}),i+=(o?o.length:a.count)/3}),!i)return null;let a=new Float32Array(i*9),o=0;for(let{pos:e,index:t,mesh:n}of r){let r=t?t.length:e.count;for(let i=0;i<r;i++)Ue.fromBufferAttribute(e,t?t[i]:i).applyMatrix4(n.matrixWorld),a[o++]=Ue.x,a[o++]=Ue.y,a[o++]=Ue.z}let s=new d;s.setAttribute(`position`,new t(a,3)),s.computeBoundingSphere(),s.computeBoundingBox();let l=new c(s,He);return l.name=`${n}_shadow`,l.layers.set(3),l.castShadow=!0,l.receiveShadow=!1,l.matrixAutoUpdate=!1,l}var Ke=class{before;csm;prepared=new WeakSet;frame=0;constructor(e,t,n,r,i){this.before=i,this.csm=new Ve({camera:t,parent:e,cascades:n.cascades,maxFar:n.maxFar,mode:`practical`,shadowMapSize:n.mapSize,shadowBias:I.bias,lightDirection:r.clone(),lightFar:I.lightFar,lightMargin:I.lightMargin}),this.csm.fade=!0;for(let e of this.csm.lights)e.shadow.normalBias=I.normalBias,e.shadow.autoUpdate=!1,e.shadow.camera.layers.enable(3);this.csm.updateFrustums()}get lights(){return this.csm.lights}setLight(e,t,n){for(let n of this.csm.lights)n.color.setRGB(e.r,e.g,e.b),n.intensity=t;this.csm.lightDirection.copy(n).negate().normalize()}prepare(e){e.traverseVisible(e=>{let t=e.material;if(t){for(let e of Array.isArray(t)?t:[t])if(!this.prepared.has(e)&&(this.prepared.add(e),this.before?.(e),e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)){let t=e.onBeforeCompile;this.csm.setupMaterial(e);let n=e.onBeforeCompile;t!==Object.getPrototypeOf(e).onBeforeCompile&&(e.onBeforeCompile=(r,i)=>{t.call(e,r,i),n.call(e,r,i)}),e.needsUpdate=!0}}})}update(e){this.prepare(e),this.csm.update(),this.frame++,this.csm.lights.forEach((e,t)=>{(t===0||(this.frame+t)%I.farCascadeEvery===0)&&(e.shadow.needsUpdate=!0)})}dispose(){this.csm.remove(),this.csm.dispose()}},qe=`
uniform highp sampler2D uLampTex;
uniform vec4 uLampRect; // west, north edge (three.js x, z), cell size, lamps per cell
uniform vec3 uLampColor;
`,Je=`
#if GW_LAMPS && defined( RE_Direct )
{
  vec3 lampAt = cameraPosition - vViewPosition * mat3(viewMatrix);
  ivec2 lampCell = ivec2(floor((lampAt.xz - uLampRect.xy) / uLampRect.z));
  ivec2 lampSize = textureSize(uLampTex, 0);
  int lampMax = int(uLampRect.w);
  if (lampCell.x >= 0 && lampCell.y >= 0 && lampCell.x * lampMax < lampSize.x && lampCell.y < lampSize.y) {
    IncidentLight lampLight;
    lampLight.visible = true;
    float lampOpen = smoothstep(${N.underground[0].toFixed(2)}, ${N.underground[1].toFixed(2)}, lampAt.y);
    for (int i = 0; i < lampMax; i++) {
      vec4 lamp = texelFetch(uLampTex, ivec2(lampCell.x * lampMax + i, lampCell.y), 0);
      if (lamp.w <= 0.0) break;
      vec3 toLamp = lamp.xyz - lampAt;
      float d2 = dot(toLamp, toLamp);
      float edge = max(0.0, 1.0 - d2 / ${(N.range**2).toFixed(1)});
      float down = smoothstep(${N.cone[0].toFixed(3)}, ${N.cone[1].toFixed(3)}, toLamp.y * inversesqrt(d2));
      lampLight.color = uLampColor * (lamp.w * lampOpen * down * edge * edge / (d2 + ${N.soft.toFixed(1)}));
      lampLight.direction = normalize((viewMatrix * vec4(toLamp, 0.0)).xyz);
      RE_Direct(lampLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
}
#endif
`,Ye=class{perCell;patched=new Set;on=!1;uniforms;cols;rows;data;constructor(e,t){this.perCell=t;let n=N.range,i=N.cell,a=Math.min(...e.map(e=>e.x))-n,o=Math.max(...e.map(e=>e.x))+n,s=Math.min(...e.map(e=>e.z))-n,c=Math.max(...e.map(e=>e.z))+n;this.cols=e.length?Math.ceil((o-a)/i):1,this.rows=e.length?Math.ceil((c-s)/i):1,this.data=new Float32Array(this.cols*t*this.rows*4);for(let r=0;r<this.rows;r++)for(let o=0;o<this.cols;o++){let c=a+(o+.5)*i,l=s+(r+.5)*i;e.map(e=>({l:e,d:Math.hypot(Math.max(0,Math.abs(e.x-c)-i/2),Math.max(0,Math.abs(e.z-l)-i/2)),c:Math.hypot(e.x-c,e.z-l)})).filter(e=>e.d<n).sort((e,t)=>e.c-t.c).slice(0,t).forEach(({l:e},n)=>this.data.set([e.x,e.y,e.z,e.power],((r*this.cols+o)*t+n)*4))}let l=new g(this.data,this.cols*t,this.rows,ie,O);l.minFilter=l.magFilter=le,l.needsUpdate=!0,this.uniforms={uLampTex:{value:l},uLampRect:{value:new ce(e.length?a:0,e.length?s:0,i,t)},uLampColor:{value:new r(0,0,0)}}}setColor(e){this.uniforms.uLampColor.value.copy(e),this.switch(e.r>0)}switch(e){if(e!==this.on){this.on=e;for(let t of this.patched)t.defines.GW_LAMPS=+!!e,t.needsUpdate=!0}}withOther(e){this.switch(!this.on),e(),this.switch(!this.on)}at(e){let t=this.uniforms.uLampRect.value,n=Math.floor((e.x-t.x)/t.z),r=Math.floor((e.z-t.y)/t.z);if(n<0||r<0||n>=this.cols||r>=this.rows||e.y<N.underground[0])return 0;let i=0;for(let t=0;t<this.perCell;t++){let a=((r*this.cols+n)*this.perCell+t)*4;if(this.data[a+3]<=0)break;let o=this.data[a]-e.x,s=this.data[a+1]-e.y,c=this.data[a+2]-e.z,l=o*o+s*s+c*c,u=Math.max(0,1-l/N.range**2);s>0&&(i+=this.data[a+3]*u*u/(l+N.soft))}return i}patch(e){if(this.patched.has(e))return;let t=e;if(!t.isMeshStandardMaterial&&!t.isMeshLambertMaterial&&!t.isMeshPhongMaterial)return;this.patched.add(e),e.addEventListener(`dispose`,()=>this.patched.delete(e));let n=e.onBeforeCompile,r=n!==Object.getPrototypeOf(e).onBeforeCompile;e.onBeforeCompile=(t,i)=>{r&&n.call(e,t,i),Object.assign(t.uniforms,this.uniforms),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#if GW_LAMPS\n${qe}#endif`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${Je}`)},e.defines={...e.defines,GW_LAMPS:+!!this.on},e.needsUpdate=!0}patchAll(e){e.traverseVisible(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.patch(e)})}},Xe=[{cell:`plain`,rough:.85,metal:0,glow:0,drop:0},{cell:`metal`,rough:.45,metal:.5,glow:0,drop:0},{cell:`ac`,rough:.6,metal:0,glow:0,drop:0},{cell:`tin`,rough:.5,metal:.4,glow:0,drop:.28},{cell:`cloth`,rough:.95,metal:0,glow:0,drop:0},...Array.from({length:8},(e,t)=>({cell:`sign${t}`,rough:.5,metal:0,glow:1,drop:0}))],G=0,K=1,Ze=2,Qe=3,$e=4,et=5,q=0,J=1,tt=9,nt=class{data=[];color=[];get count(){return this.color.length/4}};function rt(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var it=[[.84,.83,.8],[.62,.6,.57],[.5,.3,.24],[.8,.74,.62]],at=[[.16,.17,.18],[.5,.5,.5],[.3,.18,.13],[.2,.32,.36]],ot=[[.75,.2,.2],[.9,.85,.75],[.2,.35,.6],[.85,.65,.2],[.35,.55,.4],[.6,.35,.6]],st=[.62,.62,.6],ct=[.6,.62,.63];function lt(e,t,n,r){let[i,a,o,s,c,,l,u,d,f,p]=e;if(!p)return;let m=Math.hypot(s-a,c-o),h=l*u+1,g=rt(t),_=e=>e[Math.floor(g()*e.length)],v=n.spec,y=n.walls[i],b=it[(i.length+Math.round(h))%it.length],x=d?m/d:m,S=x/v.bay,C=l/v.floor,ee=i.startsWith(`facade_office`),te=i===`facade_shop_low`||i===`facade_arcade`;if(r(q,m/2,h-.06,m+.24,.12,-.3,.42,G,b),!d)return;if(i===`facade_office_band`){for(let e=0;e<u;e++){let t=(e?v.ribbon[1]:2.6)*C,n=(e?v.ribbon[0]:.4)*C;r(q,m/2,e*l+t,m+.3,.14,0,e?.4:.9,G,b),r(q,m/2,e*l+n-.1,m+.12,.1,0,.12,G,b);for(let i=0;i<=d*3;i++)r(J,i*m/(d*3),e*l+n,.06,t-n,0,.07,K,ct)}for(let e=0;e<=d;e+=3)r(q,Math.min(Math.max(e*x,.2),m-.2),0,.4,h,0,.14,G,y);return}if(ee){for(let e=0;e<=d*2;e++)r(q,e*m/(d*2),0,.07,l*u,0,e%2?.07:.16,K,ct);for(let e=1;e<=u;e++)r(q,m/2,e*l-.04,m,.07,0,.1,K,ct),r(J,m/2,(e-1)*l+(v.floor-v.spandrel)*C-.035,m,.07,0,.08,K,ct);p===2&&r(q,(Math.floor(d/2)+.5)*x,l-.35,Math.min(6.4,m),.18,0,1.6,K,[.8,.8,.8]);return}let w=g()<.45,T=_(at);for(let e=0;e<u;e++){let t=e*l;i===`facade_res_white`&&r(q,m/2,t+l-.22*C,m+.08,.22*C,0,.07,G,[.52,.5,.48]);for(let n=0;n<d;n++){let i=(f+n)%4,a=(n+.5)*x;if(te&&e===0){r(q,a-x/2+.1,0,.2,2.5*C,0,.09,G,y),n===d-1&&r(q,m-.1,0,.2,2.5*C,0,.09,G,y);let e=g()<.75;r(q,a,2.53*C,x-.14,.62*C,0,.16,e?et+Math.floor(g()*8):G,e?[1,1,1]:[.35,.36,.38]),p===2&&g()<.6&&r(q,a,2.5*C,x-.1,.05,.02,1.05,Qe,_([[.75,.76,.78],[.45,.6,.72],[.72,.42,.3],[.5,.62,.5]]));continue}if(i===v.balconyColumn&&!te){if(e===0){r(q,a,2.5*C,2*S,.12,0,p===2?.8:.15,G,b);continue}let n=[v.balcony[0]*S,v.balcony[1]*S],i=n[1]-n[0],o=v.balcony[2],s=p===2?1.15:.12;if(r(q,a,t-.12,i,.14,0,s,G,b),p<2)continue;if(w){r(q,a,t+o-.05,i,.06,s-.07,.06,K,T),r(q,a,t+.1,i,.04,s-.06,.04,K,T);for(let e of[-1,1]){r(q,a+e*(i/2-.03),t,.06,o,s-.07,.06,K,T),r(q,a+e*(i/2-.02),t+o-.05,.04,.05,0,s,K,T);for(let n=1;n<7;n++)r(J,a+e*(i/2-.02),t,.02,o,n*s/7,.02,K,T)}let e=Math.round(i/.15);for(let n=1;n<e;n++)r(J,a-i/2+n*i/e,t+.1,.02,o-.12,s-.05,.02,K,T)}else{r(q,a,t,i,o-.06,s-.1,.1,G,y);for(let e of[-1,1])r(q,a+e*(i/2-.05),t,.1,o-.06,0,s-.1,G,y);r(q,a,t+o-.06,i+.06,.06,s-.14,.18,G,b)}if(g()<.35){let e=2+Math.floor(g()*4);for(let n=0;n<e;n++){let e=.4+g()*.5;r(q,a-i/2+.45+n*.5,t+1.95-e,.36+g()*.1,e,s-.25,.02,g()<.2?$e:G,_(ot))}r(J,a,t+1.95,i,.015,s-.25,.015,K,T)}continue}let[o,s,c,l]=[v.window[0]*S,v.window[1]*S,v.window[2]*C,v.window[3]*C],u=a-x/2+(o+s)/2;r(q,u,t+l+.08,s-o+.42,.09,0,p===2?.48:.15,G,b),r(q,u,t+c-.13,s-o+.2,.07,0,.12,G,b);for(let e of[-1,1])r(J,u+e*((s-o)/2+.03),t+c,.06,l-c,0,.05,G,b);if(r(J,u,t+l,s-o+.12,.06,0,.05,G,b),e>0&&p===2&&g()<.2){let e=u+(g()<.5?-.35:.35);r(q,e,t+.14,.82,.56,.08,.3,Ze,[1,1,1]),r(J,e,t+.09,.7,.04,0,.4,K,[.4,.4,.4]),r(J,e+.46,t-.8,.035,1.2,0,.035,G,[.85,.85,.82])}}}for(let e=1+Math.floor(g()*2);e<d;e+=3+Math.floor(g()*2))r(q,e*x,.1,.1,h-.6,.02,.1,G,st)}var ut=`
attribute vec4 aAnchor;
attribute vec4 aSize;
attribute float aFinish;
attribute vec4 aTint;
uniform vec3 uEye;
uniform vec2 uRange;
`,dt=`
  float reach = mix(uRange.x, uRange.y, aTint.a);
  float flat_ = 1.0 - smoothstep(0.75, 1.0, distance(uEye, aAnchor.xyz) / reach);
  float cy = cos(aAnchor.w), sy = sin(aAnchor.w);
  mat3 wallFrame = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y - (position.z * FINISH[int(aFinish)].w), (aSize.w + position.z * aSize.z) * max(flat_, 0.08));
  transformed = aAnchor.xyz + wallFrame * transformed;
`,ft=class e{mesh;walls=[];data;color;anchor;size;finish;tint;eye={value:new S};range={value:[F.far,F.near]};last=new S(1/0,0,0);casters=0;static async load(t,n){let[r,a]=await Promise.all([w.json(k(`facades.json`)),w.texture(`map/textures/facade_kit_basecolor.jpg`)]);a.flipY=!1,a.colorSpace=i;let o=new s({name:`facade_kit`,map:a,emissive:0xffffff,emissiveIntensity:0});return new e(r.walls,t,o,n)}constructor(e,t,r,i){this.range.value=[i.far,i.near];let a=new nt;e.forEach((e,n)=>{let[,r,i,o,s,c,l,u]=e,d=Math.hypot(o-r,s-i),f=(o-r)/d,p=(s-i)/d,m=Math.atan2(p,f),h=[new nt,new nt];lt(e,n+1,t,(e,t,n,a,o,s,l,u,d)=>{let g=h[e];g.data.push(r+f*t,c+n,-(i+p*t),m,a,o,l,s,u),g.color.push(d[0]*255,d[1]*255,d[2]*255,e*255)});let g=h.map(e=>{let t=a.count;for(let t of e.data)a.data.push(t);for(let t of e.color)a.color.push(t);return[t,e.count]}),_=l*u+1;this.walls.push({x:(r+o)/2,y:c+_/2,z:-(i+s)/2,half:d/2,height:_,nx:p,nz:f,far:g[0],near:g[1]})}),this.data=Float32Array.from(a.data),this.color=Uint8Array.from(a.color);let o=new n(1,1,1).translate(0,.5,.5),s=new te;s.setIndex(o.index);for(let e of[`position`,`normal`,`uv`])s.setAttribute(e,o.getAttribute(e));let l=this.capacity(),u=(e,t,n=!1)=>{let r=new ee(e,t,n);return r.setUsage(b),r};this.anchor=u(new Float32Array(l*4),4),this.size=u(new Float32Array(l*4),4),this.finish=u(new Float32Array(l),1),this.tint=u(new Uint8Array(l*4),4,!0),s.setAttribute(`aAnchor`,this.anchor),s.setAttribute(`aSize`,this.size),s.setAttribute(`aFinish`,this.finish),s.setAttribute(`aTint`,this.tint),s.instanceCount=0;let d=Xe.map(e=>t.rects[e.cell]),p=e=>e.toFixed(5),m=`const vec4 CELL[${d.length}] = vec4[](${d.map(e=>`vec4(${e.map(p).join(`,`)})`).join(`,`)});
      const vec4 FINISH[${Xe.length}] = vec4[](${Xe.map(e=>`vec4(${p(e.rough)},${p(e.metal)},${p(e.glow)},${p(e.drop)})`).join(`,`)});\n`,h=e=>Object.assign(e.uniforms,{uEye:this.eye,uRange:this.range});r.onBeforeCompile=e=>{h(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ut}${m}varying vec4 vPart;\nvarying vec3 vFinish;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          vec4 cell = normal.z > 0.5 ? CELL[int(aFinish)] : CELL[0];
          vMapUv = mix(cell.xy, cell.zw, vec2(uv.x, 1.0 - uv.y));
          vFinish = FINISH[int(aFinish)].xyz * vec3(1.0, 1.0, step(0.5, normal.z));
          // undersides and the back corner by the wall get less sky
          vPart = vec4(pow(aTint.rgb, vec3(2.2)), normal.y < -0.5 ? 0.6 : 0.8 + 0.2 * position.z);`).replace(`#include <beginnormal_vertex>`,`${dt}\nvec3 objectNormal = wallFrame * normal;`).replace(`#include <begin_vertex>`,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vPart;
varying vec3 vFinish;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vPart.rgb * vPart.a * 1.12;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb * vFinish.z;`)},r.customProgramCacheKey=()=>`facade_kit`,this.mesh=new c(s,r),this.mesh.name=`facade_parts`,this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let g=new f;g.onBeforeCompile=e=>{h(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ut}${m}`).replace(`#include <begin_vertex>`,dt)},g.customProgramCacheKey=()=>`facade_kit_depth`,this.mesh.customDepthMaterial=g;let _=0;this.mesh.onBeforeShadow=()=>{_=s.instanceCount,s.instanceCount=this.casters},this.mesh.onAfterShadow=()=>{s.instanceCount=_}}get total(){return this.color.length/4}distance(e,t,n,r){let i=t-e.x,a=r-e.z,o=i*e.nx+a*e.nz;if(o<-1.5)return 1/0;let s=Math.max(0,Math.abs(i*e.nz-a*e.nx)-e.half),c=Math.max(0,Math.abs(n-e.y)-e.height/2);return Math.hypot(o,s,c)}capacity(){let[e,t]=this.range.value,n=0;for(let r of this.walls)for(let i of[2,20]){let a=0;for(let n of this.walls){let o=this.distance(n,r.x+r.nx*8,i,r.z+r.nz*8);o<e&&(a+=n.far[1]),o<t&&(a+=n.near[1])}n=Math.max(n,a)}return Math.ceil(n*1.25)+1e3}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<F.refreshDistance**2)return this.eye.value.copy(e),!1;this.last.copy(e),this.eye.value.copy(e);let n=F.refreshDistance,[r,i]=this.range.value,a=this.finish.count,o=this.anchor.array,s=this.size.array,c=this.finish.array,l=this.tint.array,u=0,d=([e,t])=>{let n=Math.min(t,a-u);for(let t=0;t<n;t++,u++){let n=(e+t)*tt,r=this.data,i=u*4;o[i]=r[n],o[i+1]=r[n+1],o[i+2]=r[n+2],o[i+3]=r[n+3],s[i]=r[n+4],s[i+1]=r[n+5],s[i+2]=r[n+6],s[i+3]=r[n+7],c[u]=r[n+8];let a=(e+t)*4;l[i]=this.color[a],l[i+1]=this.color[a+1],l[i+2]=this.color[a+2],l[i+3]=this.color[a+3]}},f=this.walls.map(t=>this.distance(t,e.x,e.y,e.z));this.walls.forEach((e,t)=>f[t]<F.shadowDistance&&f[t]<r+n&&d(e.far)),this.casters=u,this.walls.forEach((e,t)=>f[t]>=F.shadowDistance&&f[t]<r+n&&d(e.far)),this.walls.forEach((e,t)=>f[t]<i+n&&d(e.near));for(let[e,t]of[[this.anchor,4],[this.size,4],[this.finish,1],[this.tint,4]])e.clearUpdateRanges(),e.addUpdateRange(0,u*t),e.needsUpdate=!0;return this.mesh.geometry.instanceCount=u,!0}},pt=[12.8,14.4],mt={value:0};function ht(){mt.value=performance.now()/1e3%3600}var gt=`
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
float wear = 1.0;
`,_t={road:`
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
    diffuseColor.rgb = mix(diffuseColor.rgb, DUST, 0.5 * dust * wear);`,pave:`
    float dust = mask.g * smoothstep(0.1, 0.8, n2.g);
    diffuseColor.rgb = mix(diffuseColor.rgb, DUST * 0.8, min(0.5 * dust * wear, 0.7));
    diffuseColor.rgb *= 1.0 - 0.22 * wear * smoothstep(0.72, 0.95, n2.r);`,soil:`
    float dry = smoothstep(0.6, 0.95, n.g * 0.6 + n2.g * 0.4) + 0.7 * mask.g;
    diffuseColor.rgb = mix(diffuseColor.rgb, DRY * (0.6 + 2.5 * diffuseColor.g), 0.45 * min(dry, 1.0));`,wall:`
    float streak = texture2D(uNoise, vec2((vSurf.x + vSurf.z) * 0.31, vSurf.y * 0.018)).g;
    diffuseColor.rgb *= 1.03 - 0.2 * smoothstep(0.62, 0.98, streak);`,roof:`
    diffuseColor.rgb *= 1.0 - 0.14 * smoothstep(0.6, 0.85, n2.g);
    surfRough -= 0.15 * smoothstep(0.7, 0.9, n2.g);`,facade:`
    float plaster = 1.0 - smoothstep(0.1, 0.35, texture2D(metalnessMap, vMetalnessMapUv).b);
    #ifdef SURF_DETAIL
      vec3 det = texture2D(uDetail, vMapUv * FACADE_M / DETAIL_TILE).rgb;
      diffuseColor.rgb *= mix(1.0, det.b * 2.0, plaster);
      surfBump = (det.rg * 2.0 - 1.0) * DETAIL_NORMAL * plaster;
    #endif
    float damp = texture2D(uNoise, vec2((vSurf.x + vSurf.z) * 0.11, vSurf.y * 0.05)).g;
    diffuseColor.rgb *= 1.0 - plaster * (0.1 * smoothstep(0.65, 0.95, damp) + 0.22 * smoothstep(1.6 * damp + 0.2, 0.0, vSurf.y));`},vt=R.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`#ifdef SURF_WORN
    mapN = mix(mapN, texture2D(uWornNormal, vSurf.xz / WORN_TILE).xyz * 2.0 - 1.0, surfWorn);
  #endif
  mapN.xy = mapN.xy * normalScale + surfBump;`),yt=`
  vec2 wp = vSurf.xz;
  vec3 w1 = texture2D(uRipple, wp / RIPPLE_A + uTime * vec2(0.021, 0.013)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(uRipple, wp.yx / RIPPLE_B - uTime * vec2(0.011, 0.017)).xyz * 2.0 - 1.0;
  vec2 slope = (w1.xy + w2.yx) * RIPPLE_STRENGTH;
  normal = normalize((viewMatrix * vec4(normalize(vec3(slope.x, 1.0, slope.y)), 0.0)).xyz);
`,bt=e=>`vec2(${e.map(e=>e.toFixed(4)).join(`, `)})`,xt=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`;function St(e,t,n,r){let i=!!n.mask&&(t===`road`||t===`pave`||t===`soil`),a=!!r&&t===`road`,o=!!n.detail&&t===`facade`;e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNoise:{value:n.noise},uTone:{value:P.tone[t]}});let s=``;if(i&&(s+=`#define SURF_MASK
`,Object.assign(e.uniforms,{uGroundMask:{value:n.mask},uGroundRect:{value:n.rect}})),a&&(s+=`#define SURF_WORN
`,Object.assign(e.uniforms,{uWornMap:{value:r.map},uWornNormal:{value:r.normal}})),o&&(s+=`#define SURF_DETAIL\n#define FACADE_M ${bt(pt)}\n#define DETAIL_TILE ${F.detailTile.toFixed(2)}\n#define DETAIL_NORMAL ${F.detailNormal.toFixed(2)}\n`,e.uniforms.uDetail={value:n.detail}),s+=`#define WORN_TILE ${P.wornTile.toFixed(2)}\n#define WORN_SHARE ${bt(P.wornShare)}\n#define WEAR ${bt(P.wear)}\n#define DEFAULT_AGE ${P.defaultAge.toFixed(2)}\n#define DUST ${xt(P.dust)}\n#define DRY ${xt(P.dryGrass)}\n`,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 surfPos = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          surfPos = batchingMatrix * surfPos;
        #endif
        vSurf = (modelMatrix * surfPos).xyz;`),t===`water`){e.uniforms.uRipple={value:n.ripple},e.uniforms.uTime=mt;let t=P.water;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vSurf;
          uniform sampler2D uRipple;
          uniform float uTime;
          #define RIPPLE_A ${t.tiles[0].toFixed(2)}
          #define RIPPLE_B ${t.tiles[1].toFixed(2)}
          #define RIPPLE_STRENGTH ${t.strength.toFixed(3)}`).replace(`#include <normal_fragment_maps>`,yt).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n#ifdef USE_ENVMAP\nradiance *= ${xt(t.reflect)};\n#endif`)}else e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${s}${gt}`).replace(`#include <map_fragment>`,`#include <map_fragment>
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
          ${_t[t]}
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + surfRough, 0.05, 1.0);`),(a||o)&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,vt))},e.customProgramCacheKey=()=>`surf_${t}_${+!!i}${a||o?1:0}`}var Ct=128,wt=.65,Y=new Float32Array(512),Tt=new g(Y,Ct,1,ie,O);Tt.needsUpdate=!0;var X={uBroken:{value:Tt},uBrokenCount:{value:0}},Et=0;function Dt(e){for(let t=0;t<X.uBrokenCount.value;t++){let n=Y[t*4+3]*.75;if((e.x-Y[t*4])**2+(e.y-Y[t*4+1])**2+(e.z-Y[t*4+2])**2<n*n)return!0}return!1}function Ot(e,t=wt){Y.set([e.x,e.y,e.z,t],Et*4),Et=(Et+1)%Ct,X.uBrokenCount.value=Math.min(Ct,X.uBrokenCount.value+1),Tt.needsUpdate=!0}function kt(e,t){for(let n=0;n<X.uBrokenCount.value;n++)(e.x-Y[n*4])**2+(e.y-Y[n*4+1])**2+(e.z-Y[n*4+2])**2<t*t&&(Y[n*4+3]=0);Tt.needsUpdate=!0}function At(){Y.fill(0),Et=0,X.uBrokenCount.value=0,Tt.needsUpdate=!0}function jt(e,t,n=`true`){let r=e.customProgramCacheKey(),i=e.onBeforeCompile;e.onBeforeCompile=(r,a)=>{i.call(e,r,a),Object.assign(r.uniforms,X),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|glass_${+!!t}_${n.length}`}var Mt={value:0};function Nt(){Mt.value=performance.now()/1e3%3600}function Pt(e,t){e.onBeforeCompile=e=>{e.uniforms.uTime=Mt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        totalEmissiveRadiance *= fairyBlink(vBlinkPos, ${t.toFixed(1)}, uTime);`)},e.customProgramCacheKey=()=>`fairy${t}`}var Ft=`
  vec4 propPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    propPos = batchingMatrix * propPos;
  #endif
  #ifdef USE_INSTANCING
    propPos = instanceMatrix * propPos;
  #endif
  propPos = modelMatrix * propPos;`,It=.24,Lt=[.06,.25],Rt=(e,t)=>Math.abs(e-Lt[0])<.02&&Math.abs(t-Lt[1])<.05;function zt(e,t){e.onBeforeCompile=e=>{e.uniforms.uNoise={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;
varying vec3 vProp;
varying float vBurnt;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vFinish = uv;
        vBurnt = 0.0;
        #ifdef USE_BATCHING_COLOR
          if (abs(uv.x - ${It.toFixed(2)}) > 0.02) vColor = vec4(color.rgb, 1.0);
          // a black instance colour marks a burnt-out wreck (PropField.burn)
          if (getBatchingColor(getIndirectIndex(gl_DrawID)).r < 0.001) {
            vBurnt = 1.0;
            vColor = vec4(color.rgb * 0.05 + vec3(0.014, 0.01, 0.008), 1.0);
          }
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${Ft}\nvProp = propPos.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vFinish;
        varying vec3 vProp;
        varying float vBurnt;
        uniform sampler2D uNoise;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float propFine = texture2D(uNoise, vec2(vProp.x + vProp.z, vProp.y * 1.7) / 1.9).g;
        float propWide = texture2D(uNoise, vec2(vProp.x - vProp.z, vProp.y) / 7.3).r;
        float propDirt = 0.55 * smoothstep(0.55, 0.0, vProp.y) * (0.35 + 0.65 * propFine) + 0.22 * smoothstep(0.6, 1.0, propWide * 0.6 + propFine * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.94 + 0.1 * propFine), vec3(${P.dust.map(e=>e.toFixed(3)).join(`, `)}), propDirt * 0.6);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = max(clamp(vFinish.x + 0.5 * propDirt + 0.08 * propFine, 0.05, 1.0), vBurnt * 0.92);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y * (1.0 - 0.6 * propDirt) * (1.0 - vBurnt);`)},e.customProgramCacheKey=()=>`prop_finish`,jt(e,!1,`abs(vFinish.x - ${Lt[0]}) < 0.02 && abs(vFinish.y - ${Lt[1]}) < 0.05`)}function Bt(e,t=null){let n=L.foliage;e.onBeforeCompile=e=>{e.uniforms.uTime=Mt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        reflectedLight.indirectDiffuse *= ${n.skyShare.toFixed(2)};`)},e.customProgramCacheKey=()=>`prop_foliage_${t?t.join(`_`):``}`}var Z={_note:`Phase 5 gameplay tunables. Angles in degrees, distances in metres, times in seconds, speeds in m/s. Weapon models, sockets and reload clip timing stay in weapons.json.`,simulation:{fixedDt:.016666667,maxSubsteps:4},player:{health:100,regenDelay:5,regenRate:25,respawnTime:3},movement:{walkSpeed:4,sprintSpeed:6.6,crouchSpeed:2.2,adsSpeedMul:.62,backwardMul:.8,groundAccel:42,groundFriction:11,airAccel:9,jumpSpeed:5.4,gravity:20,coyoteTime:.12,jumpBuffer:.12,landSlowTime:.08,fall:{_note:`landing speed (m/s, ~sqrt(2*gravity*drop)): harmless up to safeSpeed, maxDamage at lethalSpeed, linear between`,safeSpeed:11.5,lethalSpeed:19.5,maxDamage:100,slowPerDamage:.012},crouchHalfHeight:.25,crouchEyeHeight:1.15,crouchBlend:10,slide:{minSpeed:5.4,boost:2.2,friction:2.4,maxTime:1.1,endSpeed:2.6,cooldown:.7},vault:{minHeight:.35,maxHeight:1.58,reach:.9,maxDepth:1.6,duration:.42,clearance:.15}},camera:{fov:72,fpFov:80,viewmodelFov:58,adsSightDrop:0,adsForward:.12,adsForwardScoped:{rifle_burst:-.045,sniper:.03,dmr:-.045,sniper_heavy:.03},pivotHeight:1.6,crouchPivotHeight:1.12,shoulder:[.55,.15],distance:2.5,adsDistance:1.25,sprintDistance:2.9,collisionRadius:.18,springIn:30,springOut:6,adsBlendSpeed:12,shoulderSwapSpeed:10,pitchMin:-75,pitchMax:80,mouseSensitivity:.0022,gamepadLookSpeed:3.2,touchLookSpeed:.006},hitZones:{head:2,torso:1,limbs:.78},poseHitbox:{_note:`networked / server hit volumes posed from feet, yaw and crouch, metres in the actor frame (x right, y up, z forward); stand and crouch are blended`,head:{r:.13,stand:[0,1.63,.03],crouch:[0,1.17,.12]},capsules:[{zone:`torso`,r:.2,stand:[[0,.98,0],[0,1.42,.02]],crouch:[[0,.6,-.05],[0,1,.1]]},{zone:`limbs`,r:.09,stand:[[.1,.9,0],[.11,.48,.02]],crouch:[[.12,.55,-.05],[.16,.45,.35]]},{zone:`limbs`,r:.075,stand:[[.11,.48,.02],[.12,.08,0]],crouch:[[.16,.45,.35],[.14,.08,.12]]},{zone:`limbs`,r:.09,stand:[[-.1,.9,0],[-.11,.48,-.02]],crouch:[[-.12,.55,-.05],[-.18,.08,-.2]]},{zone:`limbs`,r:.075,stand:[[-.11,.48,-.02],[-.12,.08,0]],crouch:[[-.18,.08,-.2],[-.2,.08,-.45]]},{zone:`limbs`,r:.06,stand:[[.2,1.4,.02],[.12,1.25,.42]],crouch:[[.2,.98,.1],[.12,.88,.5]]},{zone:`limbs`,r:.06,stand:[[-.2,1.4,.02],[-.05,1.3,.48]],crouch:[[-.2,.98,.1],[-.05,.92,.56]]}]},weapons:{rifle:{moveMul:1,damage:24,falloff:[28,60,.7],range:400,pellets:1,reserve:150,equipTime:.45,adsTime:.2,adsFovMul:.72,spread:{hip:1.6,ads:.12,move:1.4,air:4,crouchMul:.75,perShot:.32,max:4.5,recover:7},recoil:{pattern:[[.62,.04],[.6,.08],[.58,-.06],[.56,-.14],[.52,.16],[.48,.24],[.44,.2],[.4,-.22],[.38,-.3],[.34,.12],[.32,.28],[.3,-.26]],random:.1,adsMul:.65,recover:8,kick:.035,roll:2,firstShotMul:1.2,crouchMul:.8,moveMul:.35}},rifle_burst:{moveMul:.97,damage:30,falloff:[32,70,.72],range:400,pellets:1,reserve:120,equipTime:.45,adsTime:.22,adsFovMul:.68,burstDelay:.28,spread:{hip:1.5,ads:.08,move:1.3,air:4,crouchMul:.75,perShot:.18,max:3.5,recover:8},recoil:{pattern:[[.85,.05],[.9,-.1],[.95,.12]],random:.08,adsMul:.65,recover:10,kick:.04,roll:2,firstShotMul:1,crouchMul:.8,moveMul:.3}},smg:{moveMul:1.06,damage:18,falloff:[15,35,.6],range:250,pellets:1,reserve:192,equipTime:.35,adsTime:.16,adsFovMul:.8,spread:{hip:1.9,ads:.35,move:.8,air:3,crouchMul:.8,perShot:.22,max:4,recover:9},recoil:{pattern:[[.34,.14],[.36,-.16],[.38,.2],[.36,-.22],[.34,.24],[.32,-.26],[.3,.2],[.3,-.18]],random:.18,adsMul:.7,recover:10,kick:.022,roll:2.5,firstShotMul:1.15,crouchMul:.85,moveMul:.2}},lmg:{moveMul:.86,damage:22,falloff:[30,65,.72],range:400,pellets:1,reserve:300,equipTime:.7,adsTime:.3,adsFovMul:.75,spread:{hip:2.6,ads:.25,move:2,air:5,crouchMul:.65,perShot:.2,max:5.5,recover:5},recoil:{pattern:[[.8,.1],[.62,-.1],[.54,.2],[.5,-.26],[.46,.3],[.44,-.2],[.42,.22],[.4,-.28]],random:.2,adsMul:.6,recover:5,kick:.05,roll:1.5,firstShotMul:1.5,crouchMul:.65,moveMul:.5}},shotgun:{moveMul:1,damage:13,falloff:[10,25,.35],range:60,pellets:9,pelletSpread:3,reserve:28,equipTime:.5,adsTime:.2,adsFovMul:.85,spread:{hip:1,ads:.6,move:.6,air:2,crouchMul:.85,perShot:0,max:1.5,recover:8},recoil:{pattern:[[4,.3]],random:.5,adsMul:.8,recover:6,kick:.09,roll:4,firstShotMul:1,crouchMul:.85,moveMul:.2}},sniper:{moveMul:.9,damage:85,headMul:2.5,falloff:[80,200,.85],range:600,pellets:1,reserve:25,equipTime:.6,adsTime:.32,adsFovMul:.28,spread:{hip:4,ads:0,move:3,air:8,crouchMul:.7,perShot:0,max:8,recover:6},recoil:{pattern:[[4.6,.4]],random:.6,adsMul:.75,recover:4,kick:.1,roll:3,firstShotMul:1,crouchMul:.8,moveMul:.3}},pistol:{moveMul:1.08,damage:26,falloff:[15,35,.65],range:200,pellets:1,reserve:75,equipTime:.25,adsTime:.14,adsFovMul:.82,spread:{hip:1.3,ads:.25,move:.9,air:3,crouchMul:.8,perShot:.45,max:3.5,recover:10},recoil:{pattern:[[1.2,.1],[1.25,-.12]],random:.25,adsMul:.7,recover:12,kick:.03,roll:3,firstShotMul:1.1,crouchMul:.85,moveMul:.2}},dmr:{moveMul:.95,damage:48,headMul:2.2,falloff:[60,140,.8],range:500,pellets:1,reserve:50,equipTime:.55,adsTime:.26,adsFovMul:.42,spread:{hip:2.8,ads:.02,move:2,air:6,crouchMul:.7,perShot:.5,max:4.5,recover:6},recoil:{pattern:[[2,.2],[2.1,-.2]],random:.2,adsMul:.7,recover:6,kick:.06,roll:2.5,firstShotMul:1,crouchMul:.8,moveMul:.3}},sniper_heavy:{moveMul:.82,damage:120,headMul:2.5,falloff:[100,250,.9],range:700,pellets:1,reserve:16,equipTime:.8,adsTime:.42,adsFovMul:.22,spread:{hip:5.5,ads:0,move:3.5,air:9,crouchMul:.6,perShot:0,max:9,recover:5},recoil:{pattern:[[7,.7]],random:.7,adsMul:.8,recover:3.5,kick:.14,roll:4,firstShotMul:1,crouchMul:.75,moveMul:.35}},rifle_heavy:{moveMul:.95,damage:32,falloff:[30,65,.75],range:400,pellets:1,reserve:100,equipTime:.5,adsTime:.23,adsFovMul:.72,spread:{hip:2,ads:.18,move:1.6,air:4.5,crouchMul:.72,perShot:.45,max:5,recover:6},recoil:{pattern:[[1,.1],[1.05,.2],[1,-.18],[.95,-.3],[.9,.25],[.85,.35],[.8,-.25],[.75,.2]],random:.18,adsMul:.65,recover:7,kick:.055,roll:2.5,firstShotMul:1.25,crouchMul:.75,moveMul:.4}},pdw:{moveMul:1.08,damage:14,falloff:[10,28,.55],range:200,pellets:1,reserve:250,equipTime:.35,adsTime:.15,adsFovMul:.82,spread:{hip:2.1,ads:.5,move:.6,air:2.8,crouchMul:.82,perShot:.14,max:4.2,recover:9},recoil:{pattern:[[.26,.14],[.28,-.16],[.3,.2],[.28,-.22],[.26,.18]],random:.2,adsMul:.7,recover:10,kick:.018,roll:2,firstShotMul:1.1,crouchMul:.85,moveMul:.15}},shotgun_auto:{moveMul:.95,damage:11,pelletSpread:3.6,falloff:[9,22,.35],range:55,pellets:8,reserve:40,equipTime:.55,adsTime:.22,adsFovMul:.85,spread:{hip:1.4,ads:.8,move:.8,air:2.5,crouchMul:.85,perShot:.5,max:3,recover:6},recoil:{pattern:[[3,.4],[3.1,-.4]],random:.5,adsMul:.8,recover:7,kick:.07,roll:3.5,firstShotMul:1,crouchMul:.85,moveMul:.25}},revolver:{moveMul:1.04,damage:52,headMul:2.2,falloff:[20,45,.6],range:220,pellets:1,reserve:36,equipTime:.35,adsTime:.18,adsFovMul:.78,spread:{hip:1.8,ads:.15,move:1.2,air:3.5,crouchMul:.8,perShot:1.2,max:5,recover:7},recoil:{pattern:[[3.6,.3],[3.7,-.35]],random:.35,adsMul:.8,recover:6,kick:.085,roll:3.5,firstShotMul:1,crouchMul:.85,moveMul:.25}},knife:{moveMul:1.15,damage:0,falloff:[1,2,1],range:2.2,pellets:1,reserve:0,equipTime:.3,adsTime:.15,adsFovMul:1,spread:{hip:0,ads:0,move:0,air:0,crouchMul:1,perShot:0,max:0,recover:1},recoil:{pattern:[[0,0]],random:0,adsMul:1,recover:1,kick:0,roll:0}}},melee:{range:2.2,coneDeg:55,damage:55,cooldown:.85,hitTime:.22,knockback:3},grenade:{count:2,fuse:2.4,throwSpeed:17,upBias:3.5,radius:6.5,innerRadius:1.5,damage:120,restitution:.35,friction:.65,radiusBall:.06,cooldown:.9,releaseTime:.35},abilities:{joy:{name:`Bat Charge`,key:`ability`,cooldown:9,speed:13,duration:.35,hitRange:2,coneDeg:70,damage:45,knockback:10,knockUp:3,slamRadius:4.5,slamInner:1.5,slamDamage:35,slamKnockback:7,slamKnockUp:4,slowTime:2},riya:{name:`Ghost Step`,key:`ability`,cooldown:12,cloakTime:3.5,cloakOpacity:.12,dashSpeed:15,dashTime:.2,backstabTime:1.5,backstabMul:1.4,backstabMeleeMul:2},ananya:{name:`Recon Drone`,key:`ability`,cooldown:18,speed:11,climb:3,lifetime:6,revealRadius:20,revealTime:5,pulse:1,zapDamage:10,zapRadius:8,zapSlowTime:1.5,markMul:1.15},bikram:{name:`Steel Barricade`,key:`ability`,cooldown:16,lifetime:25,distance:1.8,health:450,maxActive:2,half:[.8,.6,.31],auraRadius:4,auraHeal:8}},status:{_note:`one slow and one haste strength for every source, so a predicting client only needs the flag`,slowMul:.6,hasteMul:1.35},ultimates:{_note:`charge 0..max: damage dealt, kills and time. Ready at max, spent on use, reset on death.`,key:`ultimate`,max:100,perDamage:.35,perKill:15,perSecond:1.2,joy:{name:`Chhakka`,leapUp:9,leapForward:5,minAir:.3,radius:7,inner:2.5,damage:70,knockback:11,knockUp:6,slowTime:3},riya:{name:`Bhoot Raat`,duration:6,damageMul:1.25},ananya:{name:`Blackout`,radius:22,damage:25,revealTime:6,slowTime:4},bikram:{name:`Lohar Dhal`,duration:8,damageTaken:.5,radius:5,healPerSecond:12}},vehicles:{_note:`parked vehicles: health in bullet damage; below smokeAt / fireAt (share left) they smoke / burn; a burning one blows up after burnTime`,health:{car:700,taxi:700,auto:450,erickshaw:450,bus:1800},smokeAt:.6,fireAt:.3,burnTime:4,chainDelay:.25,resetAfter:60,blast:{radius:7,innerRadius:2,damage:110,vehicleDamage:450},grenadeDamage:500},_botDifficultyNote:`offline sandbox bots use damageMul; the server's match bots use matchDamageMul, turn (view turn rate, 1/s) and sight (m)`,botDifficulty:{easy:{damageMul:.26,aimErrorDeg:3,reaction:[.6,.95],burstPause:[.8,1.6],matchDamageMul:.45,turn:5,sight:40},normal:{damageMul:.3,aimErrorDeg:2.6,reaction:[.4,.7],burstPause:[.55,1.2],matchDamageMul:.65,turn:8,sight:55},hard:{damageMul:.38,aimErrorDeg:1.9,reaction:[.25,.45],burstPause:[.35,.8],matchDamageMul:.9,turn:12,sight:70}},bots:{count:3,health:100,weapon:`rifle`,speed:3,sightRange:55,fovDeg:140,reaction:[.35,.6],aimErrorDeg:2.2,aimErrorMovingMul:1.8,burst:[3,6],burstPause:[.45,1.1],damageMul:.35,wanderRadius:18,strafeChange:[.8,1.8],respawn:5,spawnDistance:[18,30]},dummies:{health:150,respawn:2.5,layout:[[0,9,0],[-3,13,.4],[3.5,16,-.4],[0,24,0],[-6,32,.2]],moving:[3],strafeRange:3,strafeSpeed:2.5},surfaces:{materials:{asphalt:`asphalt`,asphalt_far:`asphalt`,marking_white:`asphalt`,marking_yellow:`asphalt`,paving:`concrete`,sidewalk:`concrete`,concrete:`concrete`,concrete_far:`concrete`,roof:`concrete`,ground_far:`dirt`,grass:`dirt`,grass_far:`dirt`,bark:`wood`,foliage:`foliage`,glass:`glass`,facade_office_glass:`glass`,facade_office_green:`glass`,gate_glass:`glass`,gate_dark_glass:`glass`,gate_steel:`metal`,gate_led:`metal`,gate_sign:`metal`,props_atlas:`metal`,hoarding:`metal`,signage:`metal`,lamp_glow:`glass`,water:`water`,xmas_red:`glass`,xmas_green:`glass`,xmas_gold:`glass`,xmas_blue:`glass`,xmas_white:`glass`,xmas_banner:`metal`,shopfront:`metal`},facadeDefault:`concrete`,props:{tree_:`foliage`,shrub:`foliage`,hand_cart:`wood`,tea_stall:`wood`,bicycle:`metal`,default:`metal`},fx:{concrete:{color:[.62,.57,.5],chips:7,speed:3.6,chipSize:[.008,.026],puff:{count:4,size:[.12,.75],speed:2.2,life:1.1,alpha:.75},mark:`concrete`,decal:.13},asphalt:{color:[.24,.225,.2],chips:7,speed:3.2,chipSize:[.008,.024],sparks:1,puff:{count:3,size:[.1,.6],speed:1.8,life:1,alpha:.6},mark:`asphalt`,decal:.12},metal:{color:[.2,.2,.2],chips:1,speed:4,chipSize:[.006,.014],sparks:9,puff:{count:1,size:[.04,.22],speed:.7,life:.5,alpha:.25},mark:`metal`,decal:.075},glass:{color:[.72,.8,.84],chips:12,speed:3.6,chipSize:[.006,.022],puff:{count:1,size:[.05,.28],speed:.9,life:.5,alpha:.25},mark:`glass`,decal:.34},foliage:{color:[.09,.17,.035],chips:7,speed:2,chipSize:[.02,.05],chipGravity:2,puff:{count:.5,size:[.05,.25],speed:.6,life:.6,alpha:.15},decal:0},wood:{color:[.34,.2,.09],chips:8,speed:3,chipSize:[.01,.034],puff:{count:1,size:[.05,.3],speed:.9,life:.7,alpha:.3},mark:`wood`,decal:.11},dirt:{color:[.2,.145,.085],chips:8,speed:3,chipSize:[.008,.03],puff:{count:4,size:[.12,.8],speed:2.2,life:1.1,alpha:.75},mark:`dirt`,decal:.15},water:{color:[.62,.7,.75],chips:12,speed:3.4,chipSize:[.008,.024],puff:{count:3,size:[.1,.6],speed:2.2,life:.5,alpha:.6},decal:0},flesh:{color:[.22,.012,.01],chips:4,speed:2,chipSize:[.006,.016],puff:{count:1.5,size:[.04,.24],speed:.7,life:.35,alpha:.4},decal:0}}},effects:{flashTime:.05,flashLight:6,flashLightRange:7,tracerSpeed:320,tracerLength:3,tracerWidth:.025,tracerEvery:2,maxTracers:40,shellLife:2.5,maxShells:60,shellSpeed:[1.6,2.6],shellSize:[.009,.026],maxDecals:200,decalLife:30,decalDistance:70,maxParticles:700,particleLife:.6,weaponFx:{_note:`per gun: flash = muzzle flash size, smoke = muzzle cloud size, heat = barrel heat per shot (0..1; above ~0.2 the barrel wisps smoke for a few seconds), shell = casing size (0 = none: revolver)`,rifle:{flash:1,smoke:1,heat:.1,shell:.011},rifle_burst:{flash:1,smoke:1.1,heat:.12,shell:.011},smg:{flash:.8,smoke:.8,heat:.07,shell:.01},pdw:{flash:.7,smoke:.7,heat:.06,shell:.009},lmg:{flash:1.15,smoke:1.4,heat:.08,shell:.012},rifle_heavy:{flash:1.2,smoke:1.4,heat:.12,shell:.012},dmr:{flash:1.15,smoke:1.3,heat:.2,shell:.012},pistol:{flash:.75,smoke:.6,heat:.07,shell:.01},revolver:{flash:1.1,smoke:1.5,heat:.25,shell:0},shotgun:{flash:1.5,smoke:2.4,heat:.4,shell:.022},shotgun_auto:{flash:1.4,smoke:2,heat:.3,shell:.02},sniper:{flash:1.35,smoke:2,heat:.45,shell:.014},sniper_heavy:{flash:1.7,smoke:3,heat:.6,shell:.016}},shellDelay:{pump:.32,bolt:.45},shake:{decay:6,strength:2.5},vmKick:{back:30,pitch:18,stiffness:260,damping:24},hitMarkerTime:.18,damageNumbers:!0,damageNumberTime:.7},hud:{crosshairGap:6,crosshairPxPerDeg:9,lowAmmoFraction:.25,subtitleLines:2},touch:{joystickRadius:60,autoFire:!1},revealColor:`#ff4a3d`,latencySamples:60,input:{adsToggle:!1,gamepadDeadzone:.15,triggerThreshold:.35}},Vt=Z.simulation,Ht=Z.player,Ut=Z.movement,Wt=Z.camera,Gt=Z.hitZones,Kt=Z.poseHitbox,qt=Z.weapons,Jt=Z.melee,Yt=Z.grenade,Xt=Z.vehicles,Zt=Z.abilities,Qt=Z.status,$t=Z.ultimates,en=Z.bots,tn=Z.botDifficulty,nn=Z.dummies,rn={materials:Z.surfaces.materials,facadeDefault:Z.surfaces.facadeDefault,props:Z.surfaces.props,fx:Z.surfaces.fx},an=Z.effects,on=Z.hud,sn=Z.touch,cn=Z.input,ln=Z.revealColor,un=Z.latencySamples,dn=2,fn=`grass`,pn=[`paving`,`asphalt`,`water`,`sidewalk`];function Q(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function mn(e){let[n,r]=L.grass.size,[i,a,o,s]=e,c=[],l=[],u=[],f=[],p=[];for(let e=0;e<dn;e++){let t=e/dn*Math.PI,d=Math.cos(t)*n/2,m=Math.sin(t)*n/2,h=c.length/3;c.push(-d,0,-m,d,0,m,d,r,m,-d,r,-m),l.push(i,s,o,s,o,a,i,a);for(let e=0;e<4;e++)u.push(0,1,0);f.push(.7,.7,.65,.7,.7,.65,1,1,.95,1,1,.95),p.push(h,h+1,h+2,h,h+2,h+3)}let m=new d;return m.setAttribute(`position`,new t(new Float32Array(c),3)),m.setAttribute(`normal`,new t(new Float32Array(u),3)),m.setAttribute(`uv`,new t(new Float32Array(l),2)),m.setAttribute(`color`,new t(new Float32Array(f),3)),m.setIndex(p),m}var hn=class{radius;mesh;west;north;w;d;height;last=new S(1/0,0,0);dirty=!1;constructor(e,t,n,r){this.radius=r;let{cell:i,density:a}=L.grass,o=e.playArea;this.west=o.minE,this.north=-o.maxN,this.w=Math.ceil((o.maxE-o.minE)/i),this.d=Math.ceil((o.maxN-o.minN)/i),this.height=new Float32Array(this.w*this.d).fill(NaN);let s=t.clone();s.name=`grass_tufts`,Bt(s,[r*.65,r]);let c=Math.ceil(Math.PI*r*r*a*1.1);this.mesh=new re(mn(n),s,c),this.mesh.name=`grass_tufts`,this.mesh.count=0,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}addGround(e){let t=e=>e.isMesh?e.material.name.replace(/\.\d+$/,``):``;e.updateMatrixWorld(!0);let n=[];e.traverse(e=>void(t(e)===fn&&n.push(e))),e.traverse(e=>void(pn.includes(t(e))&&n.push(e)));for(let e of n)this.raster(e,t(e)===fn);this.dirty=!0}raster(e,t){let{cell:n}=L.grass,r=e.geometry.getAttribute(`position`),i=e.geometry.index,a=i?i.count:r.count,o=[new S,new S,new S];for(let s=0;s<a;s+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(r,i?i.getX(s+t):s+t).applyMatrix4(e.matrixWorld);let a=o[0].y;if(Math.abs(o[1].y-a)>.05||Math.abs(o[2].y-a)>.05||a<-.2||a>1)continue;let[c,l,u,d,f,p]=o.flatMap(e=>[(e.x-this.west)/n-.5,(e.z-this.north)/n-.5]),m=(u-c)*(p-l)-(f-c)*(d-l);if(Math.abs(m)<1e-6)continue;let h=Math.max(0,Math.ceil(Math.min(c,u,f))),g=Math.min(this.w-1,Math.floor(Math.max(c,u,f))),_=Math.max(0,Math.ceil(Math.min(l,d,p))),v=Math.min(this.d-1,Math.floor(Math.max(l,d,p)));for(let e=_;e<=v;e++)for(let n=h;n<=g;n++){let r=((u-c)*(e-l)-(n-c)*(d-l))/m,i=((f-u)*(e-d)-(n-u)*(p-d))/m,o=((c-f)*(e-p)-(n-f)*(l-p))/m;if(r<0||i<0||o<0)continue;let s=e*this.w+n;t?this.height[s]=a:a>this.height[s]-.02&&(this.height[s]=NaN)}}}update(e){let t=L.grass;if(!this.dirty&&e.distanceToSquared(this.last)<t.refreshDistance**2)return;this.dirty=!1,this.last.copy(e);let n=new E,r=this.radius+t.refreshDistance,i=t.density*t.cell*t.cell,a=(e.x-this.west)/t.cell,o=(e.z-this.north)/t.cell,s=r/t.cell,c=0,l=this.mesh.instanceMatrix.count;for(let e=Math.max(0,Math.floor(o-s));e<=Math.min(this.d-1,o+s);e++)for(let r=Math.max(0,Math.floor(a-s));r<=Math.min(this.w-1,a+s);r++){let u=this.height[e*this.w+r];if(Number.isNaN(u)||(r-a)**2+(e-o)**2>s*s||c>=l)continue;let d=.35+1.3*Q(r>>3,e>>3,9);if(Q(r,e,1)>i*d)continue;let f=.6+.8*Q(r,e,2),p=Q(r,e,3)*Math.PI,m=Math.cos(p)*f,h=Math.sin(p)*f;n.set(m,0,h,this.west+(r+Q(r,e,4))*t.cell,0,f,0,u,-h,0,m,this.north+(e+Q(r,e,5))*t.cell,0,0,0,1),this.mesh.setMatrixAt(c++,n)}this.mesh.count=c,this.mesh.visible=c>0,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,c*16),this.mesh.instanceMatrix.needsUpdate=!0}},gn={xmas_red:0,xmas_gold:0,xmas_white:0,xmas_green:1,xmas_blue:1},_n=class e{base=new Map;nightEmissive=new Set;facadeKit;leafRects;zoneCache=new Map;surfaceHooks=new Map;static async load(t,n,r=L.anisotropy,a=!0){let o=new e,c=await w.json(`map/textures/materials.json`);o.facadeKit=c.facade_kit,o.leafRects=c.foliage.rects;let u=Math.min(r,t.capabilities.getMaxAnisotropy()),d=(e,t)=>w.texture(`map/textures/${e}`).then(e=>(e.flipY=!1,e.wrapS=e.wrapT=h,e.colorSpace=t?i:``,e.anisotropy=u,e)),f=n.playArea,[p,m,g,_]=await Promise.all([d(`ground_noise.png`,!1),d(`water_ripple.png`,!1),a?d(`ground_mask.png`,!1):null,a?d(`plaster_detail.png`,!1):null]);g&&(g.wrapS=g.wrapT=l);let v={noise:p,ripple:m,mask:g,detail:_,rect:[f.minE,f.minN,f.maxE-f.minE,f.maxN-f.minN]};return await Promise.all(Object.entries(c).map(async([e,t])=>{let n=new s({name:e,vertexColors:!!t.vertexColors});if(t.cutout)n.map=await d(`${e}_basecolor.png`,!0),n.map.wrapS=n.map.wrapT=l,n.roughness=t.rough??.7,n.alphaTest=L.foliage.alphaTest,n.side=2,Bt(n);else if(t.flat)n.color.setRGB(...t.color??[.8,.8,.8],i),n.roughness=t.rough??.7,n.metalness=t.metal??0,t.finish&&zt(n,p),t.emissive&&(n.emissive.setRGB(...t.emissive,i),n.emissiveIntensity=t.emissiveStrength??1),t.alpha!==void 0&&(n.side=2,n.transparent=!0,n.opacity=t.alpha,n.depthWrite=!1);else{let[r,i,a]=await Promise.all([d(`${e}_basecolor.jpg`,!0),d(`${e}_orm.jpg`,!1),d(`${e}_normal.jpg`,!1)]);if(n.map=r,n.roughnessMap=i,n.metalnessMap=i,n.roughness=1,n.metalness=1,n.normalMap=a,t.repeat)for(let e of[r,i,a])e.repeat.setScalar(t.repeat);t.surface&&t.surface!==`facade`&&(n.metalnessMap=null,n.metalness=0),t.maps?.includes(`emissive`)&&(n.emissiveMap=await d(`${e}_emissive.jpg`,!0),n.emissive.set(0xffffff),n.emissiveIntensity=0,o.nightEmissive.add(n))}e===`invisible`&&(n.visible=!1);let r=P.overlayOffset[e];r&&(n.polygonOffset=!0,n.polygonOffsetFactor=r/4,n.polygonOffsetUnits=r);let c=rn.materials[e]===`glass`&&!t.emissive;if(c&&!t.surface){let r=e=>jt(e,t.alpha!==void 0);o.surfaceHooks.set(e,r),r(n)}if(t.surface){let r=t.surface,i=t.worn&&a?{map:await d(`${t.worn}_basecolor.jpg`,!0),normal:await d(`${t.worn}_normal.jpg`,!1)}:null,s=e=>{St(e,r,v,i),c&&jt(e,!1)};o.surfaceHooks.set(e,s),s(n)}let u=gn[e];if(u!==void 0&&t.emissive){let t=e=>Pt(e,u);o.surfaceHooks.set(e,t),t(n)}o.base.set(e,n)})),o}get(e){let t=this.base.get(e.replace(/\.\d+$/,``));if(!t)throw Error(`material ${e} not in materials.json`);return t}forZone(e,t,n){if(!n||e.startsWith(`water`))return this.get(e);let r=`${t}|${e}`,i=this.zoneCache.get(r);if(!i){let t=this.get(e);i=t.clone(),this.surfaceHooks.get(t.name)?.(i),i.aoMap=n,i.aoMapIntensity=L.aoIntensity,this.nightEmissive.has(t)&&this.nightEmissive.add(i),this.zoneCache.set(r,i)}return i}lampStrength=new Map;setNight(e){for(let t of[`gate_led`,`lamp_glow`,`xmas_red`,`xmas_green`,`xmas_gold`,`xmas_blue`,`xmas_white`]){let n=this.base.get(t);n&&(this.lampStrength.has(t)||this.lampStrength.set(t,n.emissiveIntensity),n.emissiveIntensity=this.lampStrength.get(t)*D.clamp(e/L.nightWindowStrength,L.lampDay,1))}for(let t of this.nightEmissive)t.emissiveIntensity=e}},vn=new y,yn=new S,bn=new S(0,1,0),xn=new r;function Sn(e){for(let[n,r]of Object.entries(e.attributes)){if(r.array instanceof Float32Array&&!r.isInterleavedBufferAttribute)continue;let i=new Float32Array(r.count*r.itemSize);for(let e=0;e<r.count;e++)for(let t=0;t<r.itemSize;t++)i[e*r.itemSize+t]=r.getComponent(e,t);e.setAttribute(n,new t(i,r.itemSize))}return e}function Cn(e,t){let n=new Map;e.updateMatrixWorld(!0);for(let r of e.children){let e=[];r.traverse(n=>{let r=n;if(!r.isMesh)return;let i=Sn(r.geometry.clone());i.applyMatrix4(r.matrixWorld),i.getAttribute(`color_1`)&&(i.setAttribute(`color`,i.getAttribute(`color_1`)),i.deleteAttribute(`color_1`)),e.push({geometry:i,material:t.get(r.material.name)})}),n.set(r.name,e)}return n}function wn(e){if(!e.index){let n=e.attributes.position.count,r=n>65535?new Uint32Array(n):new Uint16Array(n);for(let e=0;e<n;e++)r[e]=e;e.setIndex(new t(r,1))}return e}var Tn=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`),En=e=>e.alphaTest>0;function Dn(e,t){let n=e.filter(e=>En(e.material)===t).map(({geometry:e})=>{let n=new d;return n.setAttribute(`position`,e.getAttribute(`position`)),t&&n.setAttribute(`uv`,e.getAttribute(`uv`)),n.setIndex(wn(e).index),n});return n.length?x(n):null}var $=new o,On=new E,kn=new E,An=new S,jn=new S,Mn=new S,Nn=new S,Pn=class{group=new C;placements=[];byName=new Map;paintOf=new Map;last=new S(1/0,0,0);cullScale=1;shadowRange=I.defaultMaxFar+L.propShadow.margin;constructor(e,t,n){this.group.name=`props`;let r=new Map,a=[];for(let[i,o]of Object.entries(e.props??{})){let e=pe[i];if(!e)continue;let s=n[i]??{levels:[i],distances:[0],cull:1/0,tris:[],authored:!1},c=e.cull!==`small`,l=new Map;s.levels.forEach((e,n)=>{let i=new Map;for(let n of t.get(e)??[])i.set(n.material,[...i.get(n.material)??[],wn(n.geometry)]);for(let[e,t]of i){let i=t.length===1?t[0]:x(t);if(!i)continue;let a=`${e.uuid}|${Tn(i)}|${c}`;r.has(a)||r.set(a,{key:a,material:e,cast:c,geos:[]}),r.get(a).geos.push(i);let o=l.get(a)??s.levels.map(()=>null);o[n]=i,l.set(a,o)}});let u=[];if(c){let e=Math.min(1,s.levels.length-1),n=i.startsWith(`tree_`)?e:s.levels.length-1;for(let r of[!1,!0]){let i=[e,n].map(e=>Dn(t.get(s.levels[e])??[],r));i[0]&&i[1]&&u.push({leafy:r,geos:[i[0],n===e?i[0]:i[1]]})}}a.push({name:i,chain:s,list:o,batches:l,shadows:u})}let o=new Map,s=new Map;for(let e of r.values()){let t=a.reduce((t,n)=>t+(n.batches.has(e.key)?n.list.length:0),0),n=e.geos.reduce((e,t)=>e+t.attributes.position.count,0),r=e.geos.reduce((e,t)=>e+t.index.count,0),i=new A(t,n,r,e.material);i.name=`props_${e.material.name}${e.cast?``:`_small`}`,i.castShadow=!1,i.receiveShadow=!0,i.sortObjects=!1;for(let t of e.geos)s.set(t,i.addGeometry(t));o.set(e.key,i),this.group.add(i)}let c=[!1,!0].map(e=>{let n=a.flatMap(t=>t.shadows.filter(t=>t.leafy===e).map(e=>({n:t.list.length,geos:new Set(e.geos)})));if(!n.length)return null;let r=n.flatMap(e=>[...e.geos]),i=[...t.values()].flat().find(e=>En(e.material))?.material,o=new A(n.reduce((e,t)=>e+t.n,0),r.reduce((e,t)=>e+t.attributes.position.count,0),r.reduce((e,t)=>e+t.index.count,0),e?i:He);o.name=`props_shadow_${e?`leaves`:`solid`}`,o.layers.set(3),o.castShadow=!0,o.sortObjects=!1;for(let e of r)s.set(e,o.addGeometry(e));return this.group.add(o),o}),l=new E;for(let{name:e,chain:t,list:n,batches:r,shadows:u}of a){let a=L.paint[e];for(let[d,[f,p,m,h,g]]of n.entries()){l.compose(new S(f,m,-p),vn.setFromAxisAngle(bn,h),yn.set(g,g,g));let n=[];for(let[e,t]of r){let r=o.get(e),c=t.map(e=>e?s.get(e):-1),u=c.find(e=>e>=0),f=r.addInstance(u);r.setMatrixAt(f,l),r.setVisibleAt(f,!1),a&&r.material.name===`props_atlas`&&r.setColorAt(f,xn.setRGB(...a[d*7%a.length],i)),n.push({mesh:r,inst:f,geo:c})}let _=u.map(e=>{let t=c[+!!e.leafy],n=[s.get(e.geos[0]),s.get(e.geos[1])],r=t.addInstance(n[0]);return t.setMatrixAt(r,l),t.setVisibleAt(r,!1),{mesh:t,inst:r,geo:n}}),v={pos:new S(f,m,-p),near:t.distances,cull:t.cull,level:-2,entries:n,shadows:_,shadowLevel:-1};this.placements.push(v),this.byName.has(e)||this.byName.set(e,[]),this.byName.get(e)[d]=v}}}raycast(e,t,n){let r=n,i=!1,a=!1,o=new S;for(let n of this.placements){let s=n.pos.x-e.x,c=n.pos.z-e.z;if(!(s*s+c*c>90))for(let s of n.entries){if(En(s.mesh.material)||s.geo[0]<0)continue;s.mesh.getMatrixAt(s.inst,On),$.origin.copy(e),$.direction.copy(t),$.applyMatrix4(kn.copy(On).invert());let n=$.direction.length(),{start:c,count:l}=s.mesh.getGeometryRangeAt(s.geo[0]),u=s.mesh.geometry.index,d=s.mesh.geometry.getAttribute(`position`);for(let e=c;e<c+l;e+=3){if(An.fromBufferAttribute(d,u.getX(e)),jn.fromBufferAttribute(d,u.getX(e+1)),Mn.fromBufferAttribute(d,u.getX(e+2)),!$.intersectTriangle(An,jn,Mn,!1,Nn))continue;let t=Nn.distanceTo($.origin)/n;if(t>=r)continue;r=t,i=!0;let c=s.mesh.geometry.getAttribute(`uv`);a=s.mesh.material.name===`props_atlas`&&!!c&&Rt(c.getX(u.getX(e)),c.getY(u.getX(e))),o.copy(jn.sub(An).cross(Mn.sub(An))).transformDirection(On)}}}return i?(o.dot(t)>0&&o.negate(),{point:e.clone().addScaledVector(t,r),normal:o,glass:a}):null}burn(e,t,n){let i=this.byName.get(e)?.[t];if(i){for(let e of i.entries){let t=e.mesh.material.name;if(t===`lamp_glow`&&(e.off=n),t===`props_atlas`){if(n&&!this.paintOf.has(e)){let t=new r(1,1,1);e.mesh._colorsTexture&&e.mesh.getColorAt(e.inst,t),this.paintOf.set(e,t),e.mesh.setColorAt(e.inst,xn.setRGB(0,0,0))}else!n&&this.paintOf.has(e)&&(e.mesh.setColorAt(e.inst,this.paintOf.get(e)),this.paintOf.delete(e))}}for(let e of i.entries)e.mesh.setVisibleAt(e.inst,!e.off&&i.level>=0&&e.geo[i.level]>=0)}}get instanceCount(){return this.placements.length}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<L.propRefreshDistance**2)return!1;this.last.copy(e);for(let t of this.placements){let n=t.pos.distanceTo(e),r=-1;if(n<t.cull*this.cullScale){for(let e=t.near.length-1;e>=0;e--)if(n>=t.near[e]){r=e;break}}let i=n>this.shadowRange?-1:n<L.propShadow.near?0:1;if(i!==t.shadowLevel){t.shadowLevel=i;for(let e of t.shadows)i!==-1&&e.mesh.setGeometryIdAt(e.inst,e.geo[i]),e.mesh.setVisibleAt(e.inst,i>=0)}if(r!==t.level){t.level=r;for(let e of t.entries){let t=r>=0?e.geo[r]:-1;t>=0&&e.mesh.setGeometryIdAt(e.inst,t),e.mesh.setVisibleAt(e.inst,t>=0&&!e.off)}}}return!0}},Fn=class{scene;renderer;lib;meta;sun=new _;hemi=new oe;lamps=null;preset=`golden`;onApply;onEnvironment;shareEnvironment(e){this.onEnvironment=e,this.scene.environment&&e(this.scene.environment,this.scene.environmentIntensity)}sky=new z;cameraFar=1/0;onParticleLight;shareParticleLight(e){this.onParticleLight=e,this.applyLamps()}constructor(e,t,n,r){this.scene=e,this.renderer=t,this.lib=n,this.meta=r;let i=L.shadow;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(i.mapSize,i.mapSize);let a=this.sun.shadow.camera;a.left=a.bottom=-i.halfExtent,a.right=a.top=i.halfExtent,a.near=1,a.far=i.far,this.sun.shadow.bias=i.bias,this.sun.shadow.normalBias=i.normalBias,this.sun.shadow.camera.layers.enable(3),e.add(this.sun,this.sun.target,this.hemi,this.sky.mesh)}cascades=null;useCascades(e,t){this.cascades?.dispose(),this.cascades=null,this.sun.visible=!t,t?(this.cascades=new Ke(this.scene,e,t,this.sunDir(),e=>this.lamps?.patch(e)),this.apply(this.preset)):(this.sun.visible=!0,this.sun.castShadow=!1)}prepare(){this.cascades?this.cascades.prepare(this.scene):this.lamps?.patchAll(this.scene)}update(){this.cascades||this.prepare(),this.cascades?.update(this.scene)}useLamps(e){let t=[];for(let[e,n]of Object.entries(N.props))for(let[r,i,a,o]of this.meta.props?.[e]??[])t.push({x:r+Math.cos(o)*n.arm,y:a+n.height,z:-(i+Math.sin(o)*n.arm),power:n.power});t.length&&(this.lamps=new Ye(t,e)),this.applyLamps()}applyLamps(){let e=V[this.preset],t=new r().setRGB(...e.lamps.color,i).multiplyScalar(e.lamps.intensity);this.lamps?.setColor(t);let n=new r(...e.sky.lightTint).multiplyScalar(e.sky.environment),a=new r().setRGB(...e.sun.color,i).multiplyScalar(e.sun.intensity/Math.PI);this.onParticleLight?.(this.sunDir(),a,n,t.multiplyScalar(1/Math.PI))}warmOther(e){this.lamps?.withOther(e),de(this.renderer,this.preset===`golden`?`night`:`golden`).then(e=>this.renderer.initTexture(e.dome),()=>void 0)}lampAt(e){return this.lamps?.at(e)??0}patchLamps(e){this.lamps?.patchAll(e)}sunDir(e=new S){let t=V[this.preset],n=t.sun.azimuthDeg*Math.PI/180,r=t.sun.elevationDeg*Math.PI/180;return e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}focus(e){let t=this.sunDir();this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(t,L.shadow.far/2),this.sun.target.updateMatrixWorld()}async applySky(e,t=V[e]){let n=await de(this.renderer,e);if(this.preset!==e)return;let a=new r(...t.sky.tint).multiplyScalar(t.sky.background),o=n.horizon.clone().multiply(a);this.scene.fog.color.copy(o),this.scene.background=o;let s=new r().setRGB(...t.sun.color,i).multiplyScalar(t.sun.intensity*M.sunDiscStrength);this.sky.set(n,a,o,this.sunDir(),s),this.scene.environment=n.environment,this.scene.environmentIntensity=t.sky.environment,this.onEnvironment?.(n.environment,t.sky.environment),this.onApply?.()}apply(e){this.preset=e;let t=V[e],n=e=>new r().setRGB(...e,i);this.sun.color=n(t.sun.color),this.sun.intensity=t.sun.intensity,this.cascades?.setLight(this.sun.color,t.sun.intensity,this.sunDir()),this.hemi.color=n(t.hemi.sky),this.hemi.groundColor=n(t.hemi.ground),this.hemi.intensity=t.hemi.intensity;let a=n(t.sky.horizon);return this.scene.background=a.clone().lerp(n(t.sky.top),.35),this.scene.fog=new ae(n(t.fog.color),t.fog.near,Math.min(t.fog.far,this.cameraFar*M.fogFarFraction)),this.applySky(e,t),this.renderer.toneMappingExposure=t.exposure,this.lib.setNight(t.emissive*L.nightWindowStrength),this.applyLamps(),this.focus(this.sun.target.position),this.onApply?.(),t}};function In(e,t){let n=w.manifest.priority.spawnRadius,r=e=>Math.hypot(Math.max(e.minE-t[0],0,t[0]-e.maxE),Math.max(e.minN-t[1],0,t[1]-e.maxN)),i=[...e.zones].sort((e,t)=>r(e)-r(t));return{critical:i.filter((e,t)=>t===0||r(e)<=n).map(e=>e.name),rest:[...i.filter((e,t)=>!(t===0||r(e)<=n)).map(e=>e.name),`skyline`]}}async function Ln(e,t,n,i={}){let a=await w.init(t),o=i.focus??[n.spawns.A[0].p[0],n.spawns.A[0].p[1]],s=i.onStage??(()=>void 0),l=new C;l.name=`environment`;let{critical:u,rest:d}=In(n,o),f=[...n.zones.map(e=>e.name),`skyline`],m=new Set,h=[],g=null,_=0,v={colour:new r,intensity:0},y=()=>{if(!g||_===0)return;let e=performance.now();if(e>=_){g.emissive.copy(v.colour),g.emissiveIntensity=v.intensity,_=0;return}let t=e/1e3,{hz:n,peak:r}=he.lightShow;g.emissive.setHSL(t*n%1,1,.55),g.emissiveIntensity=v.intensity*(1+(r-1)*(.5+.5*Math.sin(t*Math.PI*2*n*4)))},b=[],x=new ve(t),ee=[],te=i.quality?.zoneFarDistance??ue.farDistance,E=i.quality?.skylineImpostorDistance??ue.skylineImpostorDistance,D=w.has(k(`pvs.json`))?await w.json(k(`pvs.json`)):null,O=e=>D?D.zones.indexOf(e):-1,re=null,ie=e=>{let t=new C;t.name=`skyline`;let n=new p().setFromObject(e),r=ue.skylineBlock,i=[];for(let e=Math.floor(n.min.x/r)*r;e<n.max.x;e+=r)for(let t=Math.floor(n.min.z/r)*r;t<n.max.z;t+=r)i.push({box:new p(new S(e,n.min.y,t),new S(e+r,n.max.y,t+r)),keep:(n,i)=>n>=e&&n<e+r&&i>=t&&i<t+r});let a=new Map,o=[];i.forEach((t,n)=>{for(let[r,i]of Ee(e,t.keep))for(let e of i){let t=`${r.uuid}|${De(e)}`;a.has(t)||a.set(t,{material:r,items:[]}),a.get(t).items.push({block:n,geo:e})}let r=Te(e,{reader:x,keep:t.keep});r&&o.push({block:n,geo:r})});let s=new Set([...o.map(e=>e.block),...[...a.values()].flatMap(e=>e.items.map(e=>e.block))]),c=new Map;for(let e of s){let t={box:i[e].box,near:[],far:null,state:-1};c.set(e,t),ee.push(t)}for(let{material:e,items:n}of a.values()){let{mesh:r,ids:i}=Oe(n.map(e=>e.geo),e,`skyline_${e.name}`);n.forEach((e,t)=>c.get(e.block).near.push({mesh:r,id:i[t]})),t.add(r)}if(o.length){let{mesh:e,ids:n}=Oe(o.map(e=>e.geo),xe,`skyline_far`);o.forEach((t,r)=>c.get(t.block).far={mesh:e,id:n[r]}),t.add(e)}return t.traverse(e=>{e.castShadow=!1,e.receiveShadow=!0}),re=t,t},ae=new S,oe=e=>{let t=-1;if(D){let n=Math.floor((e.x-D.minE)/D.cell),r=Math.floor((-e.z-D.minN)/D.cell);if(n>=0&&n<D.cols&&r>=0&&r<D.rows){let i=r*D.cols+n;t=e.y<D.undergroundBelow&&D.under[i]?D.under[i]:D.cells[i]}}let n=e=>e<0||!!(t&1<<e);for(let t of b){let r=n(t.bit),i=t.box.distanceToPoint(ae.set(e.x,Math.min(Math.max(e.y,t.box.min.y),t.box.max.y),e.z)),a=!!t.far&&i>te,o=r&&se!==`photoreal`;t.full.visible=o&&!a,t.far&&(t.far.visible=o&&a)}A&&(A.visible=n(O(`gate`))),re&&(re.visible=se===`osm`&&n(O(`skyline`)));for(let t of ee){let n=+(t.box.distanceToPoint(e)<E);if(n!==t.state){t.state=n;for(let e of t.near)e.mesh.setVisibleAt(e.id,n===1);t.far&&t.far.mesh.setVisibleAt(t.far.id,n===0)}}},A=null,se=`osm`,ce=()=>h.forEach(e=>e());s(`Materials`),w.prefetch([...u.map(e=>k(`${e}.glb`)),k(`gate.glb`),`map/props.glb`]);let j=await _n.load(t,n,i.quality?.anisotropy,i.quality?.surfaceDetail);j.nightEmissive.add(xe);let le=i.quality?.grassDistance??0,M=le>0?new hn(n,j.get(`foliage`),j.leafRects.grass,le):null,P=async e=>{let t=k(`ao/ao_${e}.jpg`),[r,i]=await Promise.all([w.gltf(k(`${e}.glb`)),w.has(t)?w.texture(t):null]),a={scene:r.scene.clone(!0)};if(i&&(i.flipY=!1,i.channel=1,i.colorSpace=``),a.scene.traverse(t=>{let n=t;n.isMesh&&(n.material=j.forZone(n.material.name,e,i),n.matrixAutoUpdate=!1,n.updateMatrix(),n.castShadow=e!==`skyline`,n.receiveShadow=!0)}),a.scene.name=e,e===`skyline`)l.add(ie(a.scene));else{l.add(a.scene),M?.addGround(a.scene);let t=Ge(a.scene,e);t&&l.add(t);let r=null;try{r=i?new ye(x,i):null}catch{r=null}let o=Te(a.scene,{reader:x,ao:r}),s=o?new c(o,xe):null;s&&(s.name=`${e}_far`,s.receiveShadow=!0,s.visible=!1,l.add(s));let u=n.zones.find(t=>t.name===e);b.push({name:e,full:a.scene,far:s,box:new p(new S(u.minE,-10,-u.maxN),new S(u.maxE,200,-u.minN)),bit:O(e)})}m.add(e),ce()},I=w.gltf(k(`gate.glb`)).then(e=>{let t={scene:e.scene.clone(!0)},n=new T;n.name=`gate`;let{nodes:r,distances:i}=a.lods.gate;r.forEach((e,r)=>{let a=t.scene.getObjectByName(e);a&&(a.traverse(e=>{let t=e;t.isMesh&&(t.material=j.get(t.material.name),t.castShadow=!0,t.receiveShadow=!0)}),n.addLevel(a,i[r]))}),l.add(n),A=n;let o=t.scene.getObjectByName(r[1])??t.scene.getObjectByName(r[0]),s=o?Ge(o,`gate`):null;n.traverse(e=>e.castShadow=!1),s&&l.add(s)}),de=w.gltf(`map/props.glb`).then(e=>new Pn(n,Cn(e.scene.clone(!0),j),a.lods.props));s(`Spawn zone`);let R=ft.load(j.facadeKit,i.quality?.facadeParts??F),[z,B]=await Promise.all([de,R,I,...u.map(P)]);l.add(z.group,B.mesh),M&&l.add(M.mesh),j.nightEmissive.add(B.mesh.material),e.add(l);let H=new Fn(e,t,j,n);i.quality&&(H.cameraFar=i.quality.cameraFar,z.cullScale=i.quality.propCullScale,z.shadowRange=i.quality.shadows?i.quality.shadows.maxFar+L.propShadow.margin:0),H.useLamps(i.quality?.lampsPerSpot??N.perSpot);let pe=ne().lighting&&ne().lighting in V?ne().lighting:fe;return H.apply(pe),await H.applySky(pe),H.onApply=ce,{root:l,props:z,lib:j,lighting:H,zones:f,loadedZones:m,streaming:(async()=>{let e=[...d];await Promise.all(Array.from({length:a.priority.streamConcurrency},async()=>{for(let t=e.shift();t;t=e.shift())await P(t)}))})(),update:e=>(oe(e),y(),ht(),Nt(),M?.update(e),B.mesh.visible=se!==`photoreal`,B.update(e),z.update(e)),onChange:e=>void h.push(e),setRenderMode:e=>{se=e},lightShow:(e=he.lightShow.seconds)=>{g??=j.base.get(`gate_led`)??null,g&&(_===0&&(v={colour:g.emissive.clone(),intensity:g.emissiveIntensity}),_=performance.now()+e*1e3)}}}export{ge as A,Xt as C,kt as D,Dt as E,pe as M,At as O,$t as S,Ot as T,ln as _,Wt as a,rn as b,Yt as c,cn as d,un as f,Kt as g,Ht as h,tn as i,he as j,_e as k,Gt as l,Ut as m,Zt as n,nn as o,Jt as p,en as r,an as s,Ln as t,on as u,Vt as v,qt as w,sn as x,Qt as y};