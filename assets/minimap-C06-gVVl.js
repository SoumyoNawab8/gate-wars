import{At as e,Bt as t,Cr as n,D as r,E as i,Er as a,Ft as o,G as s,Hn as c,I as l,Mt as u,Nt as d,O as f,P as p,Pt as m,Q as h,Qn as g,Rn as _,Rt as v,Sr as y,T as b,Wt as x,Yn as S,Z as C,Zn as ee,Zt as te,d as w,dt as T,ft as ne,g as E,gt as re,in as D,it as ie,jt as ae,k as O,lt as oe,mt as se,o as k,pt as ce,qt as A,rt as le,u as ue,ut as j,v as de,xr as fe}from"./index-aY0ujVUS.js";import{n as pe,p as M,t as N}from"./sky-BWKcFaFk.js";import{c as P,f as me,i as F,l as I,n as L,s as R,t as z}from"./render-WUhnYq2Q.js";import{E as he,y as ge}from"./gameplay-DOybfYla.js";import{t as _e}from"./Pass-CpORKtRb.js";var ve={_comment:`Time-of-day presets shared by Blender previews (build_env.py) and the client. Sun azimuth is a compass bearing (deg from north, clockwise). Colours are sRGB. One shadowed directional light + hemisphere ambient; at night every street lamp (lamps). pointLights is for the Blender previews. sky.source names the CC0 HDRI (build_sky.py); background / environment scale its radiance (mean 1) on screen and as light. fog.color and sky.top / horizon only feed the Blender previews: in the game, fog takes the sky's own horizon colour. hemi.previewIntensity is the Blender world strength.`,default:`golden`,presets:{golden:{sun:{azimuthDeg:252,elevationDeg:18.4,color:[1,.83,.6],intensity:3.6},hemi:{sky:[.62,.68,.82],ground:[.42,.33,.26],intensity:.12,previewIntensity:1.1},sky:{top:[.36,.52,.78],horizon:[.98,.76,.56],source:`syferfontein_18d_clear_puresky`,width:2048,ground:[.5,.42,.32],glare:[1.5,3.2],lightSaturation:.45,lightTint:[1.08,1,.9],tint:[1.14,1,.84],background:.36,environment:.42},fog:{color:[.92,.76,.62],near:60,far:2200},exposure:1,emissive:0,lamps:{color:[1,.8,.55],intensity:0},pointLights:{count:0,color:[1,.78,.5],intensity:0,distance:0}},night:{sun:{azimuthDeg:120,elevationDeg:13.8,color:[.62,.72,1],intensity:.55},hemi:{sky:[.16,.2,.36],ground:[.08,.07,.07],intensity:.14,previewIntensity:.55},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.8,.9,1.15],tint:[.7,.85,1.2],background:.035,environment:.17},fog:{color:[.06,.07,.12],near:40,far:1300},exposure:1.25,emissive:1,lamps:{color:[1,.76,.48],intensity:240},pointLights:{count:8,color:[1,.8,.55],intensity:60,distance:26}},christmas:{sun:{azimuthDeg:100,elevationDeg:14.5,color:[.55,.62,1],intensity:.5},hemi:{sky:[.2,.22,.4],ground:[.14,.09,.08],intensity:.2,previewIntensity:.7},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2],source:`qwantani_moonrise_puresky`,width:4096,ground:[.4,.36,.3],glare:[1.5,3.2],lightSaturation:.6,lightTint:[.9,.92,1.15],tint:[.78,.82,1.15],background:.05,environment:.22},fog:{color:[.1,.09,.14],near:30,far:900},exposure:1.3,emissive:1.5,lamps:{color:[1,.72,.4],intensity:340},pointLights:{count:10,color:[1,.7,.4],intensity:80,distance:28}}},bake:{aoDistance:6,aoSamples:48,aoSize:2048,margin:4}},B=ve.presets,ye=ve.default,be={_comment:`Street props. Local frame: +x = forward/length, +y = left, +z = up, origin at the base centre. size = [length, width, height] m. colliders = [cx, cy, z0, sx, sy, sz] boxes in the local frame. cover: cover_low (crouch-height cover, < 1.7 m) | cover_high | null. Blender builds each model from these sizes (blender/scripts/props_kit.py); build_map.py places instances and adds the colliders.`,lodCullDistance:{small:120,medium:260,large:600},props:{tree_rain:{size:[12,12,10],colliders:[[0,0,0,.7,.7,3.5]],cover:null,cull:`large`},tree_gulmohar:{size:[9,9,8],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_neem:{size:[6,6,10],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_palm:{size:[5,5,9],colliders:[[0,0,0,.45,.45,6]],cover:null,cull:`large`},shrub:{size:[1.6,1.6,1.1],colliders:[],cover:null,cull:`small`},streetlight:{size:[2.4,.4,9],colliders:[[0,0,0,.3,.3,9]],cover:null,cull:`medium`},signal:{size:[.8,.4,4.6],colliders:[[0,0,0,.25,.25,4.6]],cover:null,cull:`medium`},railing:{size:[2.5,.1,1],colliders:[[0,0,0,2.5,.12,1]],cover:null,cull:`small`},bus_shelter:{size:[6,2,2.8],colliders:[[0,-.85,0,6,.25,2.5],[0,0,2.6,6,2,.2]],cover:`cover_high`,cull:`medium`},taxi:{size:[4.3,1.7,1.5],colliders:[[0,0,0,4.3,1.7,1.5]],cover:`cover_low`,cull:`medium`},car:{size:[4,1.7,1.5],colliders:[[0,0,0,4,1.7,1.5]],cover:`cover_low`,cull:`medium`},auto:{size:[2.7,1.4,1.75],colliders:[[0,0,0,2.7,1.4,1.75]],cover:`cover_high`,cull:`medium`},erickshaw:{size:[2.8,1.1,1.85],colliders:[[0,0,0,2.8,1.1,1.85]],cover:`cover_high`,cull:`medium`},bus:{size:[11.5,2.5,3.2],colliders:[[0,0,0,11.5,2.5,3.2]],cover:`cover_high`,cull:`large`},barricade:{size:[2,.5,1.1],colliders:[[0,0,0,2,.5,1.1]],cover:`cover_low`,cull:`small`},tea_stall:{size:[2.6,1.8,2.5],colliders:[[0,0,0,2.6,1.8,2.3]],cover:`cover_high`,cull:`medium`},food_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_tree:{size:[4.8,4.8,9],colliders:[[0,0,0,.9,.9,4]],cover:null,cull:`large`},fairy_tree:{size:[3.2,3.2,6],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`medium`},xmas_star:{size:[1.4,.3,6.5],colliders:[[0,0,0,.25,.25,6.5]],cover:null,cull:`medium`},gift_stack:{size:[1.9,1.3,1.3],colliders:[[0,0,0,1.9,1.2,1.2]],cover:`cover_low`,cull:`small`},santa_cutout:{size:[1.3,.8,2.3],colliders:[[0,0,0,1.1,.25,1.2]],cover:`cover_low`,cull:`small`},cake_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},street_sign_v1:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},street_sign_v2:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},hand_cart:{size:[2.4,1.1,1],colliders:[[0,0,0,2.4,1.1,1]],cover:`cover_low`,cull:`small`},bicycle:{size:[1.7,.5,1],colliders:[],cover:null,cull:`small`},hoarding_a:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_b:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_c:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_d:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},street_sign:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},manhole:{size:[.9,.9,.02],colliders:[],cover:null,cull:`small`},water_tank:{size:[1.3,1.3,1.6],colliders:[],cover:null,cull:`medium`},stair_room:{size:[3.2,3.2,2.7],colliders:[],cover:null,cull:`medium`}}},xe=be.props;be.lodCullDistance;var Se=class{r;scene=new ee;cam=new x(-1,1,1,-1,0,1);mat=new m({toneMapped:!1});cache=new Map;constructor(e){this.r=e,this.scene.add(new d(new A(2,2),this.mat))}pixels(e,t){let n=new a(t,t),r=e.channel;e.channel=0,this.mat.map=e,this.mat.needsUpdate=!0;let i=this.r.getRenderTarget();this.r.setRenderTarget(n),this.r.render(this.scene,this.cam);let o=new Uint8Array(t*t*4);return this.r.readRenderTargetPixels(n,0,0,t,t,o),this.r.setRenderTarget(i),n.dispose(),e.channel=r,o}average(e){if(!e)return null;let t=this.cache.get(e.uuid);if(!t){let n=this.pixels(e,1);t=new l(n[0]/255,n[1]/255,n[2]/255),this.cache.set(e.uuid,t)}return t}},Ce=class{size;data;constructor(e,t,n=256){this.size=n,this.data=e.pixels(t,n)}sample(e,t){let n=this.size,r=Math.min(n-1,Math.max(0,Math.floor(e*n))),i=Math.min(n-1,Math.max(0,Math.floor(t*n)));return this.data[(i*n+r)*4]/255}};function we(e,t){return{albedo:(t.average(e.map)??new l(1,1,1)).clone().multiply(e.color),emissive:e.emissiveMap?(t.average(e.emissiveMap)??new l(0,0,0)).clone():new l(0,0,0)}}var V=new v({name:`far_merged`,vertexColors:!0,roughness:.92,metalness:0,emissive:0xffffff,emissiveIntensity:0});V.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 emis;
varying vec3 vEmis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEmis = emis;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEmis;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vEmis;`)},V.customProgramCacheKey=()=>`far_merged`;var H=new y,Te=new l,Ee=new ae,De=new fe;function Oe(e,t){e.updateMatrixWorld(!0);let n=[],r=[],i=[],a=[],o=[new y,new y,new y];if(e.traverse(e=>{let s=e;if(!s.isMesh||s.isInstancedMesh||s.layers.mask!==1)return;let c=s.material;if(!c.isMeshStandardMaterial||c.transparent||c.visible===!1||t.skip?.(c))return;let l=we(c,t.reader),u=s.geometry,d=u.getAttribute(`position`),f=u.getAttribute(`normal`),p=u.getAttribute(`uv1`),m=u.index,h=m?m.count:d.count;Ee.getNormalMatrix(s.matrixWorld);for(let e=0;e<h;e+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(d,m?m.getX(e+t):e+t).applyMatrix4(s.matrixWorld);if(!t.keep||t.keep((o[0].x+o[1].x+o[2].x)/3,(o[0].z+o[1].z+o[2].z)/3))for(let s=0;s<3;s++){let c=m?m.getX(e+s):e+s;n.push(o[s].x,o[s].y,o[s].z),f?H.fromBufferAttribute(f,c).applyMatrix3(Ee).normalize():H.set(0,1,0),r.push(H.x,H.y,H.z);let u=t.ao&&p?t.ao.sample(De.set(p.getX(c),p.getY(c)).x,De.y):1;Te.copy(l.albedo).multiplyScalar(.35+.65*u),i.push(Te.r,Te.g,Te.b),a.push(l.emissive.r,l.emissive.g,l.emissive.b)}}}),!n.length)return null;let s=new O;return s.setAttribute(`position`,new f(new Float32Array(n),3)),s.setAttribute(`normal`,new f(new Float32Array(r),3)),s.setAttribute(`color`,new f(new Float32Array(i),3)),s.setAttribute(`emis`,new f(new Float32Array(a),3)),s.computeBoundingSphere(),s.computeBoundingBox(),s}function ke(e,t){e.updateMatrixWorld(!0);let n=new Map,r=new y;return e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let e of[`position`,`normal`,`tangent`]){let t=a.getAttribute(e);if(!t||t.array instanceof Float32Array&&!t.normalized)continue;let n=new Float32Array(t.count*t.itemSize);for(let e=0;e<t.count;e++)for(let r=0;r<t.itemSize;r++)n[e*t.itemSize+r]=t.getComponent(e,r);a.setAttribute(e,new f(n,t.itemSize))}a.applyMatrix4(i.matrixWorld);let o=a.getAttribute(`position`),s=[];for(let e=0;e<o.count;e+=3)r.fromBufferAttribute(o,e).add(H.fromBufferAttribute(o,e+1)).add(H.fromBufferAttribute(o,e+2)).divideScalar(3),t(r.x,r.z)&&s.push(e);if(!s.length)return;let c=new O;for(let[e,t]of Object.entries(a.attributes)){let n=new Float32Array(s.length*3*t.itemSize),r=0;for(let e of s)for(let i=0;i<3;i++)for(let a=0;a<t.itemSize;a++)n[r++]=t.getComponent(e+i,a);c.setAttribute(e,new f(n,t.itemSize,t.normalized))}let l=n.get(i.material)??[];l.push(c),n.set(i.material,l)}),n}var Ae=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`);function je(e,t,n){let r=e.reduce((e,t)=>e+t.attributes.position.count,0),i=new b(e.length,r,0,t);return i.name=n,i.sortObjects=!1,{mesh:i,ids:e.map(e=>i.addInstance(i.addGeometry(e)))}}var Me=new u,Ne=class e{constructor(e){e||={},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new y,new y,new y,new y],far:[new y,new y,new y,new y]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,r=this.zFar,i=e.elements[11]===0;return Me.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(e){e.applyMatrix4(Me)}),this.vertices.far[0].set(1,1,r),this.vertices.far[1].set(1,-1,r),this.vertices.far[2].set(-1,-1,r),this.vertices.far[3].set(-1,1,r),this.vertices.far.forEach(function(e){e.applyMatrix4(Me);let n=Math.abs(e.z);i?e.z*=Math.min(t/n,1):e.multiplyScalar(Math.min(t/n,1))}),this.vertices}split(t,n){for(;t.length>n.length;)n.push(new e);n.length=t.length;let r=this.vertices.near[0].z,i=this.vertices.far[0].z;for(let e=0;e<t.length;e++){let a=n[e];if(e===0)for(let e=0;e<4;e++)a.vertices.near[e].copy(this.vertices.near[e]);else{let n=(t[e-1]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.near[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}if(e===t.length-1)for(let e=0;e<4;e++)a.vertices.far[e].copy(this.vertices.far[e]);else{let n=(t[e]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.far[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}},Pe={lights_fragment_begin:`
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
	`+M.lights_pars_begin},Fe=new u,Ie=new Ne({webGL:!0}),U=new y,Le=new y,W=new i,Re=[],ze=[],Be=new u,Ve=new u,He=new y(0,1,0),Ue=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||`practical`,this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new y(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new Ne({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let e=new C(0xffffff,this.lightIntensity);e.castShadow=!0,e.shadow.mapSize.width=this.shadowMapSize,e.shadow.mapSize.height=this.shadowMapSize,e.shadow.camera.near=this.lightNear,e.shadow.camera.far=this.lightFar,e.shadow.bias=this.shadowBias,this.parent.add(e),this.parent.add(e.target),this.lights.push(e)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let e=this.lights[t].shadow.camera,n=this.frustums[t],r=n.vertices.near,i=n.vertices.far,a=i[0],o;o=a.distanceTo(i[2])>a.distanceTo(r[2])?i[2]:r[2];let s=a.distanceTo(o);if(this.fade){let e=this.camera,t=Math.max(e.far,this.maxFar),r=.25*(n.vertices.far[0].z/(t-e.near))**2*(t-e.near);s+=r}e.left=-s/2,e.right=s/2,e.top=s/2,e.bottom=-s/2,e.updateProjectionMatrix()}}_getBreaks(){let t=this.camera,n=Math.min(t.far,this.maxFar);switch(this.breaks.length=0,this.mode){case`uniform`:r(this.cascades,t.near,n,this.breaks);break;case`logarithmic`:i(this.cascades,t.near,n,this.breaks);break;case`practical`:a(this.cascades,t.near,n,.5,this.breaks);break;case`custom`:this.customSplitsCallback===void 0&&console.error(`CSM: Custom split scheme callback not defined.`),this.customSplitsCallback(this.cascades,t.near,n,this.breaks)}function r(e,t,n,r){for(let i=1;i<e;i++)r.push((t+(n-t)*i/e)/n);r.push(1)}function i(e,t,n,r){for(let i=1;i<e;i++)r.push(t*(n/t)**(i/e)/n);r.push(1)}function a(t,n,a,o,s){Re.length=0,ze.length=0,i(t,n,a,ze),r(t,n,a,Re);for(let n=1;n<t;n++)s.push(e.lerp(Re[n-1],ze[n-1],o));s.push(1)}}update(){let e=this.camera,t=this.frustums;Be.lookAt(Le,this.lightDirection,He),Ve.copy(Be).invert();for(let n=0;n<t.length;n++){let r=this.lights[n],i=r.shadow.camera,a=(i.right-i.left)/this.shadowMapSize,o=(i.top-i.bottom)/this.shadowMapSize;Fe.multiplyMatrices(Ve,e.matrixWorld),t[n].toSpace(Fe,Ie);let s=Ie.vertices.near,c=Ie.vertices.far;W.makeEmpty();for(let e=0;e<4;e++)W.expandByPoint(s[e]),W.expandByPoint(c[e]);W.getCenter(U),U.z=W.max.z+this.lightMargin,U.x=Math.floor(U.x/a)*a,U.y=Math.floor(U.y/o)*o,U.applyMatrix4(Be),r.position.copy(U),r.target.position.copy(U),r.target.position.x+=this.lightDirection.x,r.target.position.y+=this.lightDirection.y,r.target.position.z+=this.lightDirection.z}}_injectInclude(){M.lights_fragment_begin=Pe.lights_fragment_begin,M.lights_pars_begin=Pe.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE=``);let t=[],n=this,r=this.shaders;e.onBeforeCompile=function(i){let a=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),i.uniforms.CSM_cascades={value:t},i.uniforms.cameraNear={value:n.camera.near},i.uniforms.shadowFar={value:a},r.set(e,i)},r.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,n){if(t!==null){let n=t.uniforms;this._getExtendedBreaks(n.CSM_cascades.value),n.cameraNear.value=this.camera.near,n.shadowFar.value=e}!this.fade&&`CSM_FADE`in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!(`CSM_FADE`in n.defines)&&(n.defines.CSM_FADE=``,n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new fe);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],r=this.breaks[t-1]||0;e[t].x=r,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(e,t){delete t.onBeforeCompile,delete t.defines.USE_CSM,delete t.defines.CSM_CASCADES,delete t.defines.CSM_FADE,e!==null&&(delete e.uniforms.CSM_cascades,delete e.uniforms.cameraNear,delete e.uniforms.shadowFar),t.needsUpdate=!0}),e.clear()}},We=new m({colorWrite:!1,depthWrite:!1});We.name=`shadow_proxy`;var Ge=new y;function Ke(e){let t=e.name.replace(/\.\d+$/,``);return e.transparent||e.visible===!1?!1:!R.groundMaterials.some(e=>t===e||t.startsWith(`${e}_`))}function qe(e,t){e.updateMatrixWorld(!0);let n=[],r=0;if(e.traverse(e=>{let t=e;if(!t.isMesh||t.isInstancedMesh||t.isSkinnedMesh)return;let i=t.material;if(t.castShadow=!1,!Ke(i))return;let a=t.geometry.getAttribute(`position`),o=t.geometry.index?.array??null;n.push({pos:a,index:o,mesh:t}),r+=(o?o.length:a.count)/3}),!r)return null;let i=new Float32Array(r*9),a=0;for(let{pos:e,index:t,mesh:r}of n){let n=t?t.length:e.count;for(let o=0;o<n;o++)Ge.fromBufferAttribute(e,t?t[o]:o).applyMatrix4(r.matrixWorld),i[a++]=Ge.x,i[a++]=Ge.y,i[a++]=Ge.z}let o=new O;o.setAttribute(`position`,new f(i,3)),o.computeBoundingSphere(),o.computeBoundingBox();let s=new d(o,We);return s.name=`${t}_shadow`,s.layers.set(3),s.castShadow=!0,s.receiveShadow=!1,s.matrixAutoUpdate=!1,s}var Je=class{before;csm;prepared=new WeakSet;frame=0;constructor(e,t,n,r,i){this.before=i,this.csm=new Ue({camera:t,parent:e,cascades:n.cascades,maxFar:n.maxFar,mode:`practical`,shadowMapSize:n.mapSize,shadowBias:R.bias,lightDirection:r.clone(),lightFar:R.lightFar,lightMargin:R.lightMargin}),this.csm.fade=!0;for(let e of this.csm.lights)e.shadow.normalBias=R.normalBias,e.shadow.autoUpdate=!1,e.shadow.camera.layers.enable(3);this.csm.updateFrustums()}get lights(){return this.csm.lights}setLight(e,t,n){for(let n of this.csm.lights)n.color.setRGB(e.r,e.g,e.b),n.intensity=t;this.csm.lightDirection.copy(n).negate().normalize()}prepare(e){e.traverseVisible(e=>{let t=e.material;if(t){for(let e of Array.isArray(t)?t:[t])if(!this.prepared.has(e)&&(this.prepared.add(e),this.before?.(e),e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)){let t=e.onBeforeCompile;this.csm.setupMaterial(e);let n=e.onBeforeCompile;t!==Object.getPrototypeOf(e).onBeforeCompile&&(e.onBeforeCompile=(r,i)=>{t.call(e,r,i),n.call(e,r,i)}),e.needsUpdate=!0}}})}update(e){this.prepare(e),this.csm.update(),this.frame++,this.csm.lights.forEach((e,t)=>{(t===0||(this.frame+t)%R.farCascadeEvery===0)&&(e.shadow.needsUpdate=!0)})}dispose(){this.csm.remove(),this.csm.dispose()}},Ye=`
uniform highp sampler2D uLampTex;
uniform vec4 uLampRect; // west, north edge (three.js x, z), cell size, lamps per cell
uniform vec3 uLampColor;
`,Xe=`
#if GW_LAMPS && defined( RE_Direct )
{
  vec3 lampAt = cameraPosition - vViewPosition * mat3(viewMatrix);
  ivec2 lampCell = ivec2(floor((lampAt.xz - uLampRect.xy) / uLampRect.z));
  ivec2 lampSize = textureSize(uLampTex, 0);
  int lampMax = int(uLampRect.w);
  if (lampCell.x >= 0 && lampCell.y >= 0 && lampCell.x * lampMax < lampSize.x && lampCell.y < lampSize.y) {
    IncidentLight lampLight;
    lampLight.visible = true;
    float lampOpen = smoothstep(${F.underground[0].toFixed(2)}, ${F.underground[1].toFixed(2)}, lampAt.y);
    for (int i = 0; i < lampMax; i++) {
      vec4 lamp = texelFetch(uLampTex, ivec2(lampCell.x * lampMax + i, lampCell.y), 0);
      if (lamp.w <= 0.0) break;
      vec3 toLamp = lamp.xyz - lampAt;
      float d2 = dot(toLamp, toLamp);
      float edge = max(0.0, 1.0 - d2 / ${(F.range**2).toFixed(1)});
      float down = smoothstep(${F.cone[0].toFixed(3)}, ${F.cone[1].toFixed(3)}, toLamp.y * inversesqrt(d2));
      lampLight.color = uLampColor * (lamp.w * lampOpen * down * edge * edge / (d2 + ${F.soft.toFixed(1)}));
      lampLight.direction = normalize((viewMatrix * vec4(toLamp, 0.0)).xyz);
      RE_Direct(lampLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
}
#endif
`,Ze=class{perCell;patched=new Set;on=!1;uniforms;cols;rows;data;constructor(e,r){this.perCell=r;let i=F.range,a=F.cell,o=Math.min(...e.map(e=>e.x))-i,c=Math.max(...e.map(e=>e.x))+i,u=Math.min(...e.map(e=>e.z))-i,d=Math.max(...e.map(e=>e.z))+i;this.cols=e.length?Math.ceil((c-o)/a):1,this.rows=e.length?Math.ceil((d-u)/a):1,this.data=new Float32Array(this.cols*r*this.rows*4);for(let t=0;t<this.rows;t++)for(let n=0;n<this.cols;n++){let s=o+(n+.5)*a,c=u+(t+.5)*a;e.map(e=>({l:e,d:Math.hypot(Math.max(0,Math.abs(e.x-s)-a/2),Math.max(0,Math.abs(e.z-c)-a/2)),c:Math.hypot(e.x-s,e.z-c)})).filter(e=>e.d<i).sort((e,t)=>e.c-t.c).slice(0,r).forEach(({l:e},i)=>this.data.set([e.x,e.y,e.z,e.power],((t*this.cols+n)*r+i)*4))}let f=new s(this.data,this.cols*r,this.rows,D,le);f.minFilter=f.magFilter=t,f.needsUpdate=!0,this.uniforms={uLampTex:{value:f},uLampRect:{value:new n(e.length?o:0,e.length?u:0,a,r)},uLampColor:{value:new l(0,0,0)}}}setColor(e){this.uniforms.uLampColor.value.copy(e),this.switch(e.r>0)}switch(e){if(e!==this.on){this.on=e;for(let t of this.patched)t.defines.GW_LAMPS=+!!e,t.needsUpdate=!0}}withOther(e){this.switch(!this.on),e(),this.switch(!this.on)}at(e){let t=this.uniforms.uLampRect.value,n=Math.floor((e.x-t.x)/t.z),r=Math.floor((e.z-t.y)/t.z);if(n<0||r<0||n>=this.cols||r>=this.rows||e.y<F.underground[0])return 0;let i=0;for(let t=0;t<this.perCell;t++){let a=((r*this.cols+n)*this.perCell+t)*4;if(this.data[a+3]<=0)break;let o=this.data[a]-e.x,s=this.data[a+1]-e.y,c=this.data[a+2]-e.z,l=o*o+s*s+c*c,u=Math.max(0,1-l/F.range**2);s>0&&(i+=this.data[a+3]*u*u/(l+F.soft))}return i}patch(e){if(this.patched.has(e))return;let t=e;if(!t.isMeshStandardMaterial&&!t.isMeshLambertMaterial&&!t.isMeshPhongMaterial)return;this.patched.add(e),e.addEventListener(`dispose`,()=>this.patched.delete(e));let n=e.onBeforeCompile,r=n!==Object.getPrototypeOf(e).onBeforeCompile;e.onBeforeCompile=(t,i)=>{r&&n.call(e,t,i),Object.assign(t.uniforms,this.uniforms),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#if GW_LAMPS\n${Ye}#endif`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${Xe}`)},e.defines={...e.defines,GW_LAMPS:+!!this.on},e.needsUpdate=!0}patchAll(e){e.traverseVisible(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.patch(e)})}},Qe=[{cell:`plain`,rough:.85,metal:0,glow:0,drop:0},{cell:`metal`,rough:.45,metal:.5,glow:0,drop:0},{cell:`ac`,rough:.6,metal:0,glow:0,drop:0},{cell:`tin`,rough:.5,metal:.4,glow:0,drop:.28},{cell:`cloth`,rough:.95,metal:0,glow:0,drop:0},...Array.from({length:8},(e,t)=>({cell:`sign${t}`,rough:.5,metal:0,glow:1,drop:0}))],G=0,K=1,$e=2,et=3,tt=4,nt=5,q=0,J=1,rt=9,it=class{data=[];color=[];get count(){return this.color.length/4}};function at(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ot=[[.84,.83,.8],[.62,.6,.57],[.5,.3,.24],[.8,.74,.62]],st=[[.16,.17,.18],[.5,.5,.5],[.3,.18,.13],[.2,.32,.36]],ct=[[.75,.2,.2],[.9,.85,.75],[.2,.35,.6],[.85,.65,.2],[.35,.55,.4],[.6,.35,.6]],lt=[.62,.62,.6],ut=[.6,.62,.63];function dt(e,t,n,r){let[i,a,o,s,c,,l,u,d,f,p]=e;if(!p)return;let m=Math.hypot(s-a,c-o),h=l*u+1,g=at(t),_=e=>e[Math.floor(g()*e.length)],v=n.spec,y=n.walls[i],b=ot[(i.length+Math.round(h))%ot.length],x=d?m/d:m,S=x/v.bay,C=l/v.floor,ee=i.startsWith(`facade_office`),te=i===`facade_shop_low`||i===`facade_arcade`;if(r(q,m/2,h-.06,m+.24,.12,-.3,.42,G,b),!d)return;if(i===`facade_office_band`){for(let e=0;e<u;e++){let t=(e?v.ribbon[1]:2.6)*C,n=(e?v.ribbon[0]:.4)*C;r(q,m/2,e*l+t,m+.3,.14,0,e?.4:.9,G,b),r(q,m/2,e*l+n-.1,m+.12,.1,0,.12,G,b);for(let i=0;i<=d*3;i++)r(J,i*m/(d*3),e*l+n,.06,t-n,0,.07,K,ut)}for(let e=0;e<=d;e+=3)r(q,Math.min(Math.max(e*x,.2),m-.2),0,.4,h,0,.14,G,y);return}if(ee){for(let e=0;e<=d*2;e++)r(q,e*m/(d*2),0,.07,l*u,0,e%2?.07:.16,K,ut);for(let e=1;e<=u;e++)r(q,m/2,e*l-.04,m,.07,0,.1,K,ut),r(J,m/2,(e-1)*l+(v.floor-v.spandrel)*C-.035,m,.07,0,.08,K,ut);p===2&&r(q,(Math.floor(d/2)+.5)*x,l-.35,Math.min(6.4,m),.18,0,1.6,K,[.8,.8,.8]);return}let w=g()<.45,T=_(st);for(let e=0;e<u;e++){let t=e*l;i===`facade_res_white`&&r(q,m/2,t+l-.22*C,m+.08,.22*C,0,.07,G,[.52,.5,.48]);for(let n=0;n<d;n++){let i=(f+n)%4,a=(n+.5)*x;if(te&&e===0){r(q,a-x/2+.1,0,.2,2.5*C,0,.09,G,y),n===d-1&&r(q,m-.1,0,.2,2.5*C,0,.09,G,y);let e=g()<.75;r(q,a,2.53*C,x-.14,.62*C,0,.16,e?nt+Math.floor(g()*8):G,e?[1,1,1]:[.35,.36,.38]),p===2&&g()<.6&&r(q,a,2.5*C,x-.1,.05,.02,1.05,et,_([[.75,.76,.78],[.45,.6,.72],[.72,.42,.3],[.5,.62,.5]]));continue}if(i===v.balconyColumn&&!te){if(e===0){r(q,a,2.5*C,2*S,.12,0,p===2?.8:.15,G,b);continue}let n=[v.balcony[0]*S,v.balcony[1]*S],i=n[1]-n[0],o=v.balcony[2],s=p===2?1.15:.12;if(r(q,a,t-.12,i,.14,0,s,G,b),p<2)continue;if(w){r(q,a,t+o-.05,i,.06,s-.07,.06,K,T),r(q,a,t+.1,i,.04,s-.06,.04,K,T);for(let e of[-1,1]){r(q,a+e*(i/2-.03),t,.06,o,s-.07,.06,K,T),r(q,a+e*(i/2-.02),t+o-.05,.04,.05,0,s,K,T);for(let n=1;n<7;n++)r(J,a+e*(i/2-.02),t,.02,o,n*s/7,.02,K,T)}let e=Math.round(i/.15);for(let n=1;n<e;n++)r(J,a-i/2+n*i/e,t+.1,.02,o-.12,s-.05,.02,K,T)}else{r(q,a,t,i,o-.06,s-.1,.1,G,y);for(let e of[-1,1])r(q,a+e*(i/2-.05),t,.1,o-.06,0,s-.1,G,y);r(q,a,t+o-.06,i+.06,.06,s-.14,.18,G,b)}if(g()<.35){let e=2+Math.floor(g()*4);for(let n=0;n<e;n++){let e=.4+g()*.5;r(q,a-i/2+.45+n*.5,t+1.95-e,.36+g()*.1,e,s-.25,.02,g()<.2?tt:G,_(ct))}r(J,a,t+1.95,i,.015,s-.25,.015,K,T)}continue}let[o,s,c,l]=[v.window[0]*S,v.window[1]*S,v.window[2]*C,v.window[3]*C],u=a-x/2+(o+s)/2;r(q,u,t+l+.08,s-o+.42,.09,0,p===2?.48:.15,G,b),r(q,u,t+c-.13,s-o+.2,.07,0,.12,G,b);for(let e of[-1,1])r(J,u+e*((s-o)/2+.03),t+c,.06,l-c,0,.05,G,b);if(r(J,u,t+l,s-o+.12,.06,0,.05,G,b),e>0&&p===2&&g()<.2){let e=u+(g()<.5?-.35:.35);r(q,e,t+.14,.82,.56,.08,.3,$e,[1,1,1]),r(J,e,t+.09,.7,.04,0,.4,K,[.4,.4,.4]),r(J,e+.46,t-.8,.035,1.2,0,.035,G,[.85,.85,.82])}}}for(let e=1+Math.floor(g()*2);e<d;e+=3+Math.floor(g()*2))r(q,e*x,.1,.1,h-.6,.02,.1,G,lt)}var ft=`
attribute vec4 aAnchor;
attribute vec4 aSize;
attribute float aFinish;
attribute vec4 aTint;
uniform vec3 uEye;
uniform vec2 uRange;
`,pt=`
  float reach = mix(uRange.x, uRange.y, aTint.a);
  float flat_ = 1.0 - smoothstep(0.75, 1.0, distance(uEye, aAnchor.xyz) / reach);
  float cy = cos(aAnchor.w), sy = sin(aAnchor.w);
  mat3 wallFrame = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y - (position.z * FINISH[int(aFinish)].w), (aSize.w + position.z * aSize.z) * max(flat_, 0.08));
  transformed = aAnchor.xyz + wallFrame * transformed;
`,mt=class e{mesh;walls=[];data;color;anchor;size;finish;tint;eye={value:new y};range={value:[L.far,L.near]};last=new y(1/0,0,0);casters=0;static async load(t,n){let[r,i]=await Promise.all([E.json(w(`facades.json`)),E.texture(`map/textures/facade_kit_basecolor.jpg`)]);i.flipY=!1,i.colorSpace=S;let a=new v({name:`facade_kit`,map:i,emissive:0xffffff,emissiveIntensity:0});return new e(r.walls,t,a,n)}constructor(e,t,n,i){this.range.value=[i.far,i.near];let a=new it;e.forEach((e,n)=>{let[,r,i,o,s,c,l,u]=e,d=Math.hypot(o-r,s-i),f=(o-r)/d,p=(s-i)/d,m=Math.atan2(p,f),h=[new it,new it];dt(e,n+1,t,(e,t,n,a,o,s,l,u,d)=>{let g=h[e];g.data.push(r+f*t,c+n,-(i+p*t),m,a,o,l,s,u),g.color.push(d[0]*255,d[1]*255,d[2]*255,e*255)});let g=h.map(e=>{let t=a.count;for(let t of e.data)a.data.push(t);for(let t of e.color)a.color.push(t);return[t,e.count]}),_=l*u+1;this.walls.push({x:(r+o)/2,y:c+_/2,z:-(i+s)/2,half:d/2,height:_,nx:p,nz:f,far:g[0],near:g[1]})}),this.data=Float32Array.from(a.data),this.color=Uint8Array.from(a.color);let s=new r(1,1,1).translate(0,.5,.5),c=new ce;c.setIndex(s.index);for(let e of[`position`,`normal`,`uv`])c.setAttribute(e,s.getAttribute(e));let l=this.capacity(),u=(e,t,n=!1)=>{let r=new ne(e,t,n);return r.setUsage(h),r};this.anchor=u(new Float32Array(l*4),4),this.size=u(new Float32Array(l*4),4),this.finish=u(new Float32Array(l),1),this.tint=u(new Uint8Array(l*4),4,!0),c.setAttribute(`aAnchor`,this.anchor),c.setAttribute(`aSize`,this.size),c.setAttribute(`aFinish`,this.finish),c.setAttribute(`aTint`,this.tint),c.instanceCount=0;let f=Qe.map(e=>t.rects[e.cell]),p=e=>e.toFixed(5),m=`const vec4 CELL[${f.length}] = vec4[](${f.map(e=>`vec4(${e.map(p).join(`,`)})`).join(`,`)});
      const vec4 FINISH[${Qe.length}] = vec4[](${Qe.map(e=>`vec4(${p(e.rough)},${p(e.metal)},${p(e.glow)},${p(e.drop)})`).join(`,`)});\n`,g=e=>Object.assign(e.uniforms,{uEye:this.eye,uRange:this.range});n.onBeforeCompile=e=>{g(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ft}${m}varying vec4 vPart;\nvarying vec3 vFinish;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          vec4 cell = normal.z > 0.5 ? CELL[int(aFinish)] : CELL[0];
          vMapUv = mix(cell.xy, cell.zw, vec2(uv.x, 1.0 - uv.y));
          vFinish = FINISH[int(aFinish)].xyz * vec3(1.0, 1.0, step(0.5, normal.z));
          // undersides and the back corner by the wall get less sky
          vPart = vec4(pow(aTint.rgb, vec3(2.2)), normal.y < -0.5 ? 0.6 : 0.8 + 0.2 * position.z);`).replace(`#include <beginnormal_vertex>`,`${pt}\nvec3 objectNormal = wallFrame * normal;`).replace(`#include <begin_vertex>`,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vPart;
varying vec3 vFinish;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vPart.rgb * vPart.a * 1.12;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb * vFinish.z;`)},n.customProgramCacheKey=()=>`facade_kit`,this.mesh=new d(c,n),this.mesh.name=`facade_parts`,this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let _=new o;_.onBeforeCompile=e=>{g(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ft}${m}`).replace(`#include <begin_vertex>`,pt)},_.customProgramCacheKey=()=>`facade_kit_depth`,this.mesh.customDepthMaterial=_;let v=0;this.mesh.onBeforeShadow=()=>{v=c.instanceCount,c.instanceCount=this.casters},this.mesh.onAfterShadow=()=>{c.instanceCount=v}}get total(){return this.color.length/4}distance(e,t,n,r){let i=t-e.x,a=r-e.z,o=i*e.nx+a*e.nz;if(o<-1.5)return 1/0;let s=Math.max(0,Math.abs(i*e.nz-a*e.nx)-e.half),c=Math.max(0,Math.abs(n-e.y)-e.height/2);return Math.hypot(o,s,c)}capacity(){let[e,t]=this.range.value,n=0;for(let r of this.walls)for(let i of[2,20]){let a=0;for(let n of this.walls){let o=this.distance(n,r.x+r.nx*8,i,r.z+r.nz*8);o<e&&(a+=n.far[1]),o<t&&(a+=n.near[1])}n=Math.max(n,a)}return Math.ceil(n*1.25)+1e3}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<L.refreshDistance**2)return this.eye.value.copy(e),!1;this.last.copy(e),this.eye.value.copy(e);let n=L.refreshDistance,[r,i]=this.range.value,a=this.finish.count,o=this.anchor.array,s=this.size.array,c=this.finish.array,l=this.tint.array,u=0,d=([e,t])=>{let n=Math.min(t,a-u);for(let t=0;t<n;t++,u++){let n=(e+t)*rt,r=this.data,i=u*4;o[i]=r[n],o[i+1]=r[n+1],o[i+2]=r[n+2],o[i+3]=r[n+3],s[i]=r[n+4],s[i+1]=r[n+5],s[i+2]=r[n+6],s[i+3]=r[n+7],c[u]=r[n+8];let a=(e+t)*4;l[i]=this.color[a],l[i+1]=this.color[a+1],l[i+2]=this.color[a+2],l[i+3]=this.color[a+3]}},f=this.walls.map(t=>this.distance(t,e.x,e.y,e.z));this.walls.forEach((e,t)=>f[t]<L.shadowDistance&&f[t]<r+n&&d(e.far)),this.casters=u,this.walls.forEach((e,t)=>f[t]>=L.shadowDistance&&f[t]<r+n&&d(e.far)),this.walls.forEach((e,t)=>f[t]<i+n&&d(e.near));for(let[e,t]of[[this.anchor,4],[this.size,4],[this.finish,1],[this.tint,4]])e.clearUpdateRanges(),e.addUpdateRange(0,u*t),e.needsUpdate=!0;return this.mesh.geometry.instanceCount=u,!0}},ht=[12.8,14.4],gt={value:0};function _t(){gt.value=performance.now()/1e3%3600}var vt=`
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
`,yt={road:`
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
    diffuseColor.rgb *= 1.0 - plaster * (0.1 * smoothstep(0.65, 0.95, damp) + 0.22 * smoothstep(1.6 * damp + 0.2, 0.0, vSurf.y));`},bt=M.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`#ifdef SURF_WORN
    mapN = mix(mapN, texture2D(uWornNormal, vSurf.xz / WORN_TILE).xyz * 2.0 - 1.0, surfWorn);
  #endif
  mapN.xy = mapN.xy * normalScale + surfBump;`),xt=`
  vec2 wp = vSurf.xz;
  vec3 w1 = texture2D(uRipple, wp / RIPPLE_A + uTime * vec2(0.021, 0.013)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(uRipple, wp.yx / RIPPLE_B - uTime * vec2(0.011, 0.017)).xyz * 2.0 - 1.0;
  vec2 slope = (w1.xy + w2.yx) * RIPPLE_STRENGTH;
  normal = normalize((viewMatrix * vec4(normalize(vec3(slope.x, 1.0, slope.y)), 0.0)).xyz);
`,St=e=>`vec2(${e.map(e=>e.toFixed(4)).join(`, `)})`,Ct=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`;function wt(e,t,n,r){let i=!!n.mask&&(t===`road`||t===`pave`||t===`soil`),a=!!r&&t===`road`,o=!!n.detail&&t===`facade`;e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNoise:{value:n.noise},uTone:{value:I.tone[t]}});let s=``;if(i&&(s+=`#define SURF_MASK
`,Object.assign(e.uniforms,{uGroundMask:{value:n.mask},uGroundRect:{value:n.rect}})),a&&(s+=`#define SURF_WORN
`,Object.assign(e.uniforms,{uWornMap:{value:r.map},uWornNormal:{value:r.normal}})),o&&(s+=`#define SURF_DETAIL\n#define FACADE_M ${St(ht)}\n#define DETAIL_TILE ${L.detailTile.toFixed(2)}\n#define DETAIL_NORMAL ${L.detailNormal.toFixed(2)}\n`,e.uniforms.uDetail={value:n.detail}),s+=`#define WORN_TILE ${I.wornTile.toFixed(2)}\n#define WORN_SHARE ${St(I.wornShare)}\n#define WEAR ${St(I.wear)}\n#define DEFAULT_AGE ${I.defaultAge.toFixed(2)}\n#define DUST ${Ct(I.dust)}\n#define DRY ${Ct(I.dryGrass)}\n`,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 surfPos = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          surfPos = batchingMatrix * surfPos;
        #endif
        vSurf = (modelMatrix * surfPos).xyz;`),t===`water`){e.uniforms.uRipple={value:n.ripple},e.uniforms.uTime=gt;let t=I.water;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vSurf;
          uniform sampler2D uRipple;
          uniform float uTime;
          #define RIPPLE_A ${t.tiles[0].toFixed(2)}
          #define RIPPLE_B ${t.tiles[1].toFixed(2)}
          #define RIPPLE_STRENGTH ${t.strength.toFixed(3)}`).replace(`#include <normal_fragment_maps>`,xt).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n#ifdef USE_ENVMAP\nradiance *= ${Ct(t.reflect)};\n#endif`)}else e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${s}${vt}`).replace(`#include <map_fragment>`,`#include <map_fragment>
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
          ${yt[t]}
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + surfRough, 0.05, 1.0);`),(a||o)&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,bt))},e.customProgramCacheKey=()=>`surf_${t}_${+!!i}${a||o?1:0}`}var Tt=128,Et=.65,Y=new Float32Array(512),X=new s(Y,Tt,1,D,le);X.needsUpdate=!0;var Z={uBroken:{value:X},uBrokenCount:{value:0}},Dt=0;function Ot(e){for(let t=0;t<Z.uBrokenCount.value;t++){let n=Y[t*4+3]*.75;if((e.x-Y[t*4])**2+(e.y-Y[t*4+1])**2+(e.z-Y[t*4+2])**2<n*n)return!0}return!1}function kt(e,t=Et){Y.set([e.x,e.y,e.z,t],Dt*4),Dt=(Dt+1)%Tt,Z.uBrokenCount.value=Math.min(Tt,Z.uBrokenCount.value+1),X.needsUpdate=!0}function At(e,t){for(let n=0;n<Z.uBrokenCount.value;n++)(e.x-Y[n*4])**2+(e.y-Y[n*4+1])**2+(e.z-Y[n*4+2])**2<t*t&&(Y[n*4+3]=0);X.needsUpdate=!0}function jt(){Y.fill(0),Dt=0,Z.uBrokenCount.value=0,X.needsUpdate=!0}function Mt(e,t,n=`true`){let r=e.customProgramCacheKey(),i=e.onBeforeCompile;e.onBeforeCompile=(r,a)=>{i.call(e,r,a),Object.assign(r.uniforms,Z),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|glass_${+!!t}_${n.length}`}var Nt={value:0};function Pt(){Nt.value=performance.now()/1e3%3600}function Ft(e,t){e.onBeforeCompile=e=>{e.uniforms.uTime=Nt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        totalEmissiveRadiance *= fairyBlink(vBlinkPos, ${t.toFixed(1)}, uTime);`)},e.customProgramCacheKey=()=>`fairy${t}`}var It=`
  vec4 propPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    propPos = batchingMatrix * propPos;
  #endif
  #ifdef USE_INSTANCING
    propPos = instanceMatrix * propPos;
  #endif
  propPos = modelMatrix * propPos;`,Lt=.24,Rt=[.06,.25],zt=(e,t)=>Math.abs(e-Rt[0])<.02&&Math.abs(t-Rt[1])<.05;function Bt(e,t){e.onBeforeCompile=e=>{e.uniforms.uNoise={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;
varying vec3 vProp;
varying float vBurnt;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vFinish = uv;
        vBurnt = 0.0;
        #ifdef USE_BATCHING_COLOR
          if (abs(uv.x - ${Lt.toFixed(2)}) > 0.02) vColor = vec4(color.rgb, 1.0);
          // a black instance colour marks a burnt-out wreck (PropField.burn)
          if (getBatchingColor(getIndirectIndex(gl_DrawID)).r < 0.001) {
            vBurnt = 1.0;
            vColor = vec4(color.rgb * 0.05 + vec3(0.014, 0.01, 0.008), 1.0);
          }
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${It}\nvProp = propPos.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vFinish;
        varying vec3 vProp;
        varying float vBurnt;
        uniform sampler2D uNoise;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float propFine = texture2D(uNoise, vec2(vProp.x + vProp.z, vProp.y * 1.7) / 1.9).g;
        float propWide = texture2D(uNoise, vec2(vProp.x - vProp.z, vProp.y) / 7.3).r;
        float propDirt = 0.55 * smoothstep(0.55, 0.0, vProp.y) * (0.35 + 0.65 * propFine) + 0.22 * smoothstep(0.6, 1.0, propWide * 0.6 + propFine * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.94 + 0.1 * propFine), vec3(${I.dust.map(e=>e.toFixed(3)).join(`, `)}), propDirt * 0.6);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = max(clamp(vFinish.x + 0.5 * propDirt + 0.08 * propFine, 0.05, 1.0), vBurnt * 0.92);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y * (1.0 - 0.6 * propDirt) * (1.0 - vBurnt);`)},e.customProgramCacheKey=()=>`prop_finish`,Mt(e,!1,`abs(vFinish.x - ${Rt[0]}) < 0.02 && abs(vFinish.y - ${Rt[1]}) < 0.05`)}function Vt(e,t=null){let n=z.foliage;e.onBeforeCompile=e=>{e.uniforms.uTime=Nt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        reflectedLight.indirectDiffuse *= ${n.skyShare.toFixed(2)};`)},e.customProgramCacheKey=()=>`prop_foliage_${t?t.join(`_`):``}`}var Ht=2,Ut=`grass`,Wt=[`paving`,`asphalt`,`water`,`sidewalk`];function Q(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function Gt(e){let[t,n]=z.grass.size,[r,i,a,o]=e,s=[],c=[],l=[],u=[],d=[];for(let e=0;e<Ht;e++){let f=e/Ht*Math.PI,p=Math.cos(f)*t/2,m=Math.sin(f)*t/2,h=s.length/3;s.push(-p,0,-m,p,0,m,p,n,m,-p,n,-m),c.push(r,o,a,o,a,i,r,i);for(let e=0;e<4;e++)l.push(0,1,0);u.push(.7,.7,.65,.7,.7,.65,1,1,.95,1,1,.95),d.push(h,h+1,h+2,h,h+2,h+3)}let p=new O;return p.setAttribute(`position`,new f(new Float32Array(s),3)),p.setAttribute(`normal`,new f(new Float32Array(l),3)),p.setAttribute(`uv`,new f(new Float32Array(c),2)),p.setAttribute(`color`,new f(new Float32Array(u),3)),p.setIndex(d),p}var Kt=class{radius;mesh;west;north;w;d;height;last=new y(1/0,0,0);dirty=!1;constructor(e,t,n,r){this.radius=r;let{cell:i,density:a}=z.grass,o=e.playArea;this.west=o.minE,this.north=-o.maxN,this.w=Math.ceil((o.maxE-o.minE)/i),this.d=Math.ceil((o.maxN-o.minN)/i),this.height=new Float32Array(this.w*this.d).fill(NaN);let s=t.clone();s.name=`grass_tufts`,Vt(s,[r*.65,r]);let c=Math.ceil(Math.PI*r*r*a*1.1);this.mesh=new se(Gt(n),s,c),this.mesh.name=`grass_tufts`,this.mesh.count=0,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}addGround(e){let t=e=>e.isMesh?e.material.name.replace(/\.\d+$/,``):``;e.updateMatrixWorld(!0);let n=[];e.traverse(e=>void(t(e)===Ut&&n.push(e))),e.traverse(e=>void(Wt.includes(t(e))&&n.push(e)));for(let e of n)this.raster(e,t(e)===Ut);this.dirty=!0}raster(e,t){let{cell:n}=z.grass,r=e.geometry.getAttribute(`position`),i=e.geometry.index,a=i?i.count:r.count,o=[new y,new y,new y];for(let s=0;s<a;s+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(r,i?i.getX(s+t):s+t).applyMatrix4(e.matrixWorld);let a=o[0].y;if(Math.abs(o[1].y-a)>.05||Math.abs(o[2].y-a)>.05||a<-.2||a>1)continue;let[c,l,u,d,f,p]=o.flatMap(e=>[(e.x-this.west)/n-.5,(e.z-this.north)/n-.5]),m=(u-c)*(p-l)-(f-c)*(d-l);if(Math.abs(m)<1e-6)continue;let h=Math.max(0,Math.ceil(Math.min(c,u,f))),g=Math.min(this.w-1,Math.floor(Math.max(c,u,f))),_=Math.max(0,Math.ceil(Math.min(l,d,p))),v=Math.min(this.d-1,Math.floor(Math.max(l,d,p)));for(let e=_;e<=v;e++)for(let n=h;n<=g;n++){let r=((u-c)*(e-l)-(n-c)*(d-l))/m,i=((f-u)*(e-d)-(n-u)*(p-d))/m,o=((c-f)*(e-p)-(n-f)*(l-p))/m;if(r<0||i<0||o<0)continue;let s=e*this.w+n;t?this.height[s]=a:a>this.height[s]-.02&&(this.height[s]=NaN)}}}update(e){let t=z.grass;if(!this.dirty&&e.distanceToSquared(this.last)<t.refreshDistance**2)return;this.dirty=!1,this.last.copy(e);let n=new u,r=this.radius+t.refreshDistance,i=t.density*t.cell*t.cell,a=(e.x-this.west)/t.cell,o=(e.z-this.north)/t.cell,s=r/t.cell,c=0,l=this.mesh.instanceMatrix.count;for(let e=Math.max(0,Math.floor(o-s));e<=Math.min(this.d-1,o+s);e++)for(let r=Math.max(0,Math.floor(a-s));r<=Math.min(this.w-1,a+s);r++){let u=this.height[e*this.w+r];if(Number.isNaN(u)||(r-a)**2+(e-o)**2>s*s||c>=l)continue;let d=.35+1.3*Q(r>>3,e>>3,9);if(Q(r,e,1)>i*d)continue;let f=.6+.8*Q(r,e,2),p=Q(r,e,3)*Math.PI,m=Math.cos(p)*f,h=Math.sin(p)*f;n.set(m,0,h,this.west+(r+Q(r,e,4))*t.cell,0,f,0,u,-h,0,m,this.north+(e+Q(r,e,5))*t.cell,0,0,0,1),this.mesh.setMatrixAt(c++,n)}this.mesh.count=c,this.mesh.visible=c>0,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,c*16),this.mesh.instanceMatrix.needsUpdate=!0}},qt={xmas_red:0,xmas_gold:0,xmas_white:0,xmas_green:1,xmas_blue:1},Jt=class t{base=new Map;nightEmissive=new Set;facadeKit;leafRects;zoneCache=new Map;surfaceHooks=new Map;static async load(e,n,r=z.anisotropy,i=!0){let a=new t,o=await E.json(`map/textures/materials.json`);a.facadeKit=o.facade_kit,a.leafRects=o.foliage.rects;let s=Math.min(r,e.capabilities.getMaxAnisotropy()),l=(e,t)=>E.texture(`map/textures/${e}`).then(e=>(e.flipY=!1,e.wrapS=e.wrapT=c,e.colorSpace=t?S:``,e.anisotropy=s,e)),u=n.playArea,[d,f,m,h]=await Promise.all([l(`ground_noise.png`,!1),l(`water_ripple.png`,!1),i?l(`ground_mask.png`,!1):null,i?l(`plaster_detail.png`,!1):null]);m&&(m.wrapS=m.wrapT=p);let g={noise:d,ripple:f,mask:m,detail:h,rect:[u.minE,u.minN,u.maxE-u.minE,u.maxN-u.minN]};return await Promise.all(Object.entries(o).map(async([e,t])=>{let n=new v({name:e,vertexColors:!!t.vertexColors});if(t.cutout)n.map=await l(`${e}_basecolor.png`,!0),n.map.wrapS=n.map.wrapT=p,n.roughness=t.rough??.7,n.alphaTest=z.foliage.alphaTest,n.side=2,Vt(n);else if(t.flat)n.color.setRGB(...t.color??[.8,.8,.8],S),n.roughness=t.rough??.7,n.metalness=t.metal??0,t.finish&&Bt(n,d),t.emissive&&(n.emissive.setRGB(...t.emissive,S),n.emissiveIntensity=t.emissiveStrength??1),t.alpha!==void 0&&(n.side=2,n.transparent=!0,n.opacity=t.alpha,n.depthWrite=!1);else{let[r,i,o]=await Promise.all([l(`${e}_basecolor.jpg`,!0),l(`${e}_orm.jpg`,!1),l(`${e}_normal.jpg`,!1)]);if(n.map=r,n.roughnessMap=i,n.metalnessMap=i,n.roughness=1,n.metalness=1,n.normalMap=o,t.repeat)for(let e of[r,i,o])e.repeat.setScalar(t.repeat);t.surface&&t.surface!==`facade`&&(n.metalnessMap=null,n.metalness=0),t.maps?.includes(`emissive`)&&(n.emissiveMap=await l(`${e}_emissive.jpg`,!0),n.emissive.set(0xffffff),n.emissiveIntensity=0,a.nightEmissive.add(n))}e===`invisible`&&(n.visible=!1);let r=I.overlayOffset[e];r&&(n.polygonOffset=!0,n.polygonOffsetFactor=r/4,n.polygonOffsetUnits=r);let o=ge.materials[e]===`glass`&&!t.emissive;if(o&&!t.surface){let r=e=>Mt(e,t.alpha!==void 0);a.surfaceHooks.set(e,r),r(n)}if(t.surface){let r=t.surface,s=t.worn&&i?{map:await l(`${t.worn}_basecolor.jpg`,!0),normal:await l(`${t.worn}_normal.jpg`,!1)}:null,c=e=>{wt(e,r,g,s),o&&Mt(e,!1)};a.surfaceHooks.set(e,c),c(n)}let s=qt[e];if(s!==void 0&&t.emissive){let t=e=>Ft(e,s);a.surfaceHooks.set(e,t),t(n)}a.base.set(e,n)})),a}get(e){let t=this.base.get(e.replace(/\.\d+$/,``));if(!t)throw Error(`material ${e} not in materials.json`);return t}forZone(e,t,n){if(!n||e.startsWith(`water`))return this.get(e);let r=`${t}|${e}`,i=this.zoneCache.get(r);if(!i){let t=this.get(e);i=t.clone(),this.surfaceHooks.get(t.name)?.(i),i.aoMap=n,i.aoMapIntensity=z.aoIntensity,this.nightEmissive.has(t)&&this.nightEmissive.add(i),this.zoneCache.set(r,i)}return i}lampStrength=new Map;setNight(t){for(let n of[`gate_led`,`lamp_glow`,`xmas_red`,`xmas_green`,`xmas_gold`,`xmas_blue`,`xmas_white`]){let r=this.base.get(n);r&&(this.lampStrength.has(n)||this.lampStrength.set(n,r.emissiveIntensity),r.emissiveIntensity=this.lampStrength.get(n)*e.clamp(t/z.nightWindowStrength,z.lampDay,1))}for(let e of this.nightEmissive)e.emissiveIntensity=t}},Yt=new te,Xt=new y,Zt=new y(0,1,0),Qt=new l;function $t(e){for(let[t,n]of Object.entries(e.attributes)){if(n.array instanceof Float32Array&&!n.isInterleavedBufferAttribute)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=n.getComponent(e,t);e.setAttribute(t,new f(r,n.itemSize))}return e}function en(e,t){let n=new Map;e.updateMatrixWorld(!0);for(let r of e.children){let e=[];r.traverse(n=>{let r=n;if(!r.isMesh)return;let i=$t(r.geometry.clone());i.applyMatrix4(r.matrixWorld),i.getAttribute(`color_1`)&&(i.setAttribute(`color`,i.getAttribute(`color_1`)),i.deleteAttribute(`color_1`)),e.push({geometry:i,material:t.get(r.material.name)})}),n.set(r.name,e)}return n}function tn(e){if(!e.index){let t=e.attributes.position.count,n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new f(n,1))}return e}var nn=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`),rn=e=>e.alphaTest>0;function an(e,t){let n=e.filter(e=>rn(e.material)===t).map(({geometry:e})=>{let n=new O;return n.setAttribute(`position`,e.getAttribute(`position`)),t&&n.setAttribute(`uv`,e.getAttribute(`uv`)),n.setIndex(tn(e).index),n});return n.length?de(n):null}var $=new _,on=new u,sn=new u,cn=new y,ln=new y,un=new y,dn=new y,fn=class{group=new oe;placements=[];byName=new Map;paintOf=new Map;last=new y(1/0,0,0);cullScale=1;shadowRange=R.defaultMaxFar+z.propShadow.margin;constructor(e,t,n){this.group.name=`props`;let r=new Map,i=[];for(let[a,o]of Object.entries(e.props??{})){let e=xe[a];if(!e)continue;let s=n[a]??{levels:[a],distances:[0],cull:1/0,tris:[],authored:!1},c=e.cull!==`small`,l=new Map;s.levels.forEach((e,n)=>{let i=new Map;for(let n of t.get(e)??[])i.set(n.material,[...i.get(n.material)??[],tn(n.geometry)]);for(let[e,t]of i){let i=t.length===1?t[0]:de(t);if(!i)continue;let a=`${e.uuid}|${nn(i)}|${c}`;r.has(a)||r.set(a,{key:a,material:e,cast:c,geos:[]}),r.get(a).geos.push(i);let o=l.get(a)??s.levels.map(()=>null);o[n]=i,l.set(a,o)}});let u=[];if(c){let e=Math.min(1,s.levels.length-1),n=a.startsWith(`tree_`)?e:s.levels.length-1;for(let r of[!1,!0]){let i=[e,n].map(e=>an(t.get(s.levels[e])??[],r));i[0]&&i[1]&&u.push({leafy:r,geos:[i[0],n===e?i[0]:i[1]]})}}i.push({name:a,chain:s,list:o,batches:l,shadows:u})}let a=new Map,o=new Map;for(let e of r.values()){let t=i.reduce((t,n)=>t+(n.batches.has(e.key)?n.list.length:0),0),n=e.geos.reduce((e,t)=>e+t.attributes.position.count,0),r=e.geos.reduce((e,t)=>e+t.index.count,0),s=new b(t,n,r,e.material);s.name=`props_${e.material.name}${e.cast?``:`_small`}`,s.castShadow=!1,s.receiveShadow=!0,s.sortObjects=!1;for(let t of e.geos)o.set(t,s.addGeometry(t));a.set(e.key,s),this.group.add(s)}let s=[!1,!0].map(e=>{let n=i.flatMap(t=>t.shadows.filter(t=>t.leafy===e).map(e=>({n:t.list.length,geos:new Set(e.geos)})));if(!n.length)return null;let r=n.flatMap(e=>[...e.geos]),a=[...t.values()].flat().find(e=>rn(e.material))?.material,s=new b(n.reduce((e,t)=>e+t.n,0),r.reduce((e,t)=>e+t.attributes.position.count,0),r.reduce((e,t)=>e+t.index.count,0),e?a:We);s.name=`props_shadow_${e?`leaves`:`solid`}`,s.layers.set(3),s.castShadow=!0,s.sortObjects=!1;for(let e of r)o.set(e,s.addGeometry(e));return this.group.add(s),s}),c=new u;for(let{name:e,chain:t,list:n,batches:r,shadows:l}of i){let i=z.paint[e];for(let[u,[d,f,p,m,h]]of n.entries()){c.compose(new y(d,p,-f),Yt.setFromAxisAngle(Zt,m),Xt.set(h,h,h));let n=[];for(let[e,t]of r){let r=a.get(e),s=t.map(e=>e?o.get(e):-1),l=s.find(e=>e>=0),d=r.addInstance(l);r.setMatrixAt(d,c),r.setVisibleAt(d,!1),i&&r.material.name===`props_atlas`&&r.setColorAt(d,Qt.setRGB(...i[u*7%i.length],S)),n.push({mesh:r,inst:d,geo:s})}let g=l.map(e=>{let t=s[+!!e.leafy],n=[o.get(e.geos[0]),o.get(e.geos[1])],r=t.addInstance(n[0]);return t.setMatrixAt(r,c),t.setVisibleAt(r,!1),{mesh:t,inst:r,geo:n}}),_={pos:new y(d,p,-f),near:t.distances,cull:t.cull,level:-2,entries:n,shadows:g,shadowLevel:-1};this.placements.push(_),this.byName.has(e)||this.byName.set(e,[]),this.byName.get(e)[u]=_}}}raycast(e,t,n){let r=n,i=!1,a=!1,o=new y;for(let n of this.placements){let s=n.pos.x-e.x,c=n.pos.z-e.z;if(!(s*s+c*c>90))for(let s of n.entries){if(rn(s.mesh.material)||s.geo[0]<0)continue;s.mesh.getMatrixAt(s.inst,on),$.origin.copy(e),$.direction.copy(t),$.applyMatrix4(sn.copy(on).invert());let n=$.direction.length(),{start:c,count:l}=s.mesh.getGeometryRangeAt(s.geo[0]),u=s.mesh.geometry.index,d=s.mesh.geometry.getAttribute(`position`);for(let e=c;e<c+l;e+=3){if(cn.fromBufferAttribute(d,u.getX(e)),ln.fromBufferAttribute(d,u.getX(e+1)),un.fromBufferAttribute(d,u.getX(e+2)),!$.intersectTriangle(cn,ln,un,!1,dn))continue;let t=dn.distanceTo($.origin)/n;if(t>=r)continue;r=t,i=!0;let c=s.mesh.geometry.getAttribute(`uv`);a=s.mesh.material.name===`props_atlas`&&!!c&&zt(c.getX(u.getX(e)),c.getY(u.getX(e))),o.copy(ln.sub(cn).cross(un.sub(cn))).transformDirection(on)}}}return i?(o.dot(t)>0&&o.negate(),{point:e.clone().addScaledVector(t,r),normal:o,glass:a}):null}burn(e,t,n){let r=this.byName.get(e)?.[t];if(r){for(let e of r.entries){let t=e.mesh.material.name;if(t===`lamp_glow`&&(e.off=n),t===`props_atlas`){if(n&&!this.paintOf.has(e)){let t=new l(1,1,1);e.mesh._colorsTexture&&e.mesh.getColorAt(e.inst,t),this.paintOf.set(e,t),e.mesh.setColorAt(e.inst,Qt.setRGB(0,0,0))}else!n&&this.paintOf.has(e)&&(e.mesh.setColorAt(e.inst,this.paintOf.get(e)),this.paintOf.delete(e))}}for(let e of r.entries)e.mesh.setVisibleAt(e.inst,!e.off&&r.level>=0&&e.geo[r.level]>=0)}}get instanceCount(){return this.placements.length}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<z.propRefreshDistance**2)return!1;this.last.copy(e);for(let t of this.placements){let n=t.pos.distanceTo(e),r=-1;if(n<t.cull*this.cullScale){for(let e=t.near.length-1;e>=0;e--)if(n>=t.near[e]){r=e;break}}let i=n>this.shadowRange?-1:n<z.propShadow.near?0:1;if(i!==t.shadowLevel){t.shadowLevel=i;for(let e of t.shadows)i!==-1&&e.mesh.setGeometryIdAt(e.inst,e.geo[i]),e.mesh.setVisibleAt(e.inst,i>=0)}if(r!==t.level){t.level=r;for(let e of t.entries){let t=r>=0?e.geo[r]:-1;t>=0&&e.mesh.setGeometryIdAt(e.inst,t),e.mesh.setVisibleAt(e.inst,t>=0&&!e.off)}}}return!0}},pn=class{scene;renderer;lib;meta;sun=new C;hemi=new T;lamps=null;preset=`golden`;onApply;onEnvironment;shareEnvironment(e){this.onEnvironment=e,this.scene.environment&&e(this.scene.environment,this.scene.environmentIntensity)}sky=new N;cameraFar=1/0;onParticleLight;shareParticleLight(e){this.onParticleLight=e,this.applyLamps()}constructor(e,t,n,r){this.scene=e,this.renderer=t,this.lib=n,this.meta=r;let i=z.shadow;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(i.mapSize,i.mapSize);let a=this.sun.shadow.camera;a.left=a.bottom=-i.halfExtent,a.right=a.top=i.halfExtent,a.near=1,a.far=i.far,this.sun.shadow.bias=i.bias,this.sun.shadow.normalBias=i.normalBias,this.sun.shadow.camera.layers.enable(3),e.add(this.sun,this.sun.target,this.hemi,this.sky.mesh)}cascades=null;useCascades(e,t){this.cascades?.dispose(),this.cascades=null,this.sun.visible=!t,t?(this.cascades=new Je(this.scene,e,t,this.sunDir(),e=>this.lamps?.patch(e)),this.apply(this.preset)):(this.sun.visible=!0,this.sun.castShadow=!1)}prepare(){this.cascades?this.cascades.prepare(this.scene):this.lamps?.patchAll(this.scene)}update(){this.cascades||this.prepare(),this.cascades?.update(this.scene)}useLamps(e){let t=[];for(let[e,n]of Object.entries(F.props))for(let[r,i,a,o]of this.meta.props?.[e]??[])t.push({x:r+Math.cos(o)*n.arm,y:a+n.height,z:-(i+Math.sin(o)*n.arm),power:n.power});t.length&&(this.lamps=new Ze(t,e)),this.applyLamps()}applyLamps(){let e=B[this.preset],t=new l().setRGB(...e.lamps.color,S).multiplyScalar(e.lamps.intensity);this.lamps?.setColor(t);let n=new l(...e.sky.lightTint).multiplyScalar(e.sky.environment),r=new l().setRGB(...e.sun.color,S).multiplyScalar(e.sun.intensity/Math.PI);this.onParticleLight?.(this.sunDir(),r,n,t.multiplyScalar(1/Math.PI))}warmOther(e){this.lamps?.withOther(e),pe(this.renderer,this.preset===`golden`?`night`:`golden`).then(e=>this.renderer.initTexture(e.dome),()=>void 0)}lampAt(e){return this.lamps?.at(e)??0}patchLamps(e){this.lamps?.patchAll(e)}sunDir(e=new y){let t=B[this.preset],n=t.sun.azimuthDeg*Math.PI/180,r=t.sun.elevationDeg*Math.PI/180;return e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}focus(e){let t=this.sunDir();this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(t,z.shadow.far/2),this.sun.target.updateMatrixWorld()}async applySky(e,t=B[e]){let n=await pe(this.renderer,e);if(this.preset!==e)return;let r=new l(...t.sky.tint).multiplyScalar(t.sky.background),i=n.horizon.clone().multiply(r);this.scene.fog.color.copy(i),this.scene.background=i;let a=new l().setRGB(...t.sun.color,S).multiplyScalar(t.sun.intensity*P.sunDiscStrength);this.sky.set(n,r,i,this.sunDir(),a),this.scene.environment=n.environment,this.scene.environmentIntensity=t.sky.environment,this.onEnvironment?.(n.environment,t.sky.environment),this.onApply?.()}apply(e){this.preset=e;let t=B[e],n=e=>new l().setRGB(...e,S);this.sun.color=n(t.sun.color),this.sun.intensity=t.sun.intensity,this.cascades?.setLight(this.sun.color,t.sun.intensity,this.sunDir()),this.hemi.color=n(t.hemi.sky),this.hemi.groundColor=n(t.hemi.ground),this.hemi.intensity=t.hemi.intensity;let r=n(t.sky.horizon);return this.scene.background=r.clone().lerp(n(t.sky.top),.35),this.scene.fog=new ie(n(t.fog.color),t.fog.near,Math.min(t.fog.far,this.cameraFar*P.fogFarFraction)),this.applySky(e,t),this.renderer.toneMappingExposure=t.exposure,this.lib.setNight(t.emissive*z.nightWindowStrength),this.applyLamps(),this.focus(this.sun.target.position),this.onApply?.(),t}};function mn(e,t){let n=E.manifest.priority.spawnRadius,r=e=>Math.hypot(Math.max(e.minE-t[0],0,t[0]-e.maxE),Math.max(e.minN-t[1],0,t[1]-e.maxN)),i=[...e.zones].sort((e,t)=>r(e)-r(t));return{critical:i.filter((e,t)=>t===0||r(e)<=n).map(e=>e.name),rest:[...i.filter((e,t)=>!(t===0||r(e)<=n)).map(e=>e.name),`skyline`]}}async function hn(e,t,n,r={}){let a=await E.init(t),o=r.focus??[n.spawns.A[0].p[0],n.spawns.A[0].p[1]],s=r.onStage??(()=>void 0),c=new oe;c.name=`environment`;let{critical:u,rest:f}=mn(n,o),p=[...n.zones.map(e=>e.name),`skyline`],m=new Set,h=[],g=null,_=0,v={colour:new l,intensity:0},b=()=>{if(!g||_===0)return;let e=performance.now();if(e>=_){g.emissive.copy(v.colour),g.emissiveIntensity=v.intensity,_=0;return}let t=e/1e3,{hz:n,peak:r}=he.lightShow;g.emissive.setHSL(t*n%1,1,.55),g.emissiveIntensity=v.intensity*(1+(r-1)*(.5+.5*Math.sin(t*Math.PI*2*n*4)))},x=[],S=new Se(t),C=[],ee=r.quality?.zoneFarDistance??me.farDistance,te=r.quality?.skylineImpostorDistance??me.skylineImpostorDistance,T=E.has(w(`pvs.json`))?await E.json(w(`pvs.json`)):null,ne=e=>T?T.zones.indexOf(e):-1,D=null,ie=e=>{let t=new oe;t.name=`skyline`;let n=new i().setFromObject(e),r=me.skylineBlock,a=[];for(let e=Math.floor(n.min.x/r)*r;e<n.max.x;e+=r)for(let t=Math.floor(n.min.z/r)*r;t<n.max.z;t+=r)a.push({box:new i(new y(e,n.min.y,t),new y(e+r,n.max.y,t+r)),keep:(n,i)=>n>=e&&n<e+r&&i>=t&&i<t+r});let o=new Map,s=[];a.forEach((t,n)=>{for(let[r,i]of ke(e,t.keep))for(let e of i){let t=`${r.uuid}|${Ae(e)}`;o.has(t)||o.set(t,{material:r,items:[]}),o.get(t).items.push({block:n,geo:e})}let r=Oe(e,{reader:S,keep:t.keep});r&&s.push({block:n,geo:r})});let c=new Set([...s.map(e=>e.block),...[...o.values()].flatMap(e=>e.items.map(e=>e.block))]),l=new Map;for(let e of c){let t={box:a[e].box,near:[],far:null,state:-1};l.set(e,t),C.push(t)}for(let{material:e,items:n}of o.values()){let{mesh:r,ids:i}=je(n.map(e=>e.geo),e,`skyline_${e.name}`);n.forEach((e,t)=>l.get(e.block).near.push({mesh:r,id:i[t]})),t.add(r)}if(s.length){let{mesh:e,ids:n}=je(s.map(e=>e.geo),V,`skyline_far`);s.forEach((t,r)=>l.get(t.block).far={mesh:e,id:n[r]}),t.add(e)}return t.traverse(e=>{e.castShadow=!1,e.receiveShadow=!0}),D=t,t},ae=new y,O=e=>{let t=-1;if(T){let n=Math.floor((e.x-T.minE)/T.cell),r=Math.floor((-e.z-T.minN)/T.cell);if(n>=0&&n<T.cols&&r>=0&&r<T.rows){let i=r*T.cols+n;t=e.y<T.undergroundBelow&&T.under[i]?T.under[i]:T.cells[i]}}let n=e=>e<0||!!(t&1<<e);for(let t of x){let r=n(t.bit),i=t.box.distanceToPoint(ae.set(e.x,Math.min(Math.max(e.y,t.box.min.y),t.box.max.y),e.z)),a=!!t.far&&i>ee,o=r&&k!==`photoreal`;t.full.visible=o&&!a,t.far&&(t.far.visible=o&&a)}se&&(se.visible=n(ne(`gate`))),D&&(D.visible=k===`osm`&&n(ne(`skyline`)));for(let t of C){let n=+(t.box.distanceToPoint(e)<te);if(n!==t.state){t.state=n;for(let e of t.near)e.mesh.setVisibleAt(e.id,n===1);t.far&&t.far.mesh.setVisibleAt(t.far.id,n===0)}}},se=null,k=`osm`,ce=()=>h.forEach(e=>e());s(`Materials`),E.prefetch([...u.map(e=>w(`${e}.glb`)),w(`gate.glb`),`map/props.glb`]);let A=await Jt.load(t,n,r.quality?.anisotropy,r.quality?.surfaceDetail);A.nightEmissive.add(V);let le=r.quality?.grassDistance??0,j=le>0?new Kt(n,A.get(`foliage`),A.leafRects.grass,le):null,de=async e=>{let t=w(`ao/ao_${e}.jpg`),[r,a]=await Promise.all([E.gltf(w(`${e}.glb`)),E.has(t)?E.texture(t):null]),o={scene:r.scene.clone(!0)};if(a&&(a.flipY=!1,a.channel=1,a.colorSpace=``),o.scene.traverse(t=>{let n=t;n.isMesh&&(n.material=A.forZone(n.material.name,e,a),n.matrixAutoUpdate=!1,n.updateMatrix(),n.castShadow=e!==`skyline`,n.receiveShadow=!0)}),o.scene.name=e,e===`skyline`)c.add(ie(o.scene));else{c.add(o.scene),j?.addGround(o.scene);let t=qe(o.scene,e);t&&c.add(t);let r=null;try{r=a?new Ce(S,a):null}catch{r=null}let s=Oe(o.scene,{reader:S,ao:r}),l=s?new d(s,V):null;l&&(l.name=`${e}_far`,l.receiveShadow=!0,l.visible=!1,c.add(l));let u=n.zones.find(t=>t.name===e);x.push({name:e,full:o.scene,far:l,box:new i(new y(u.minE,-10,-u.maxN),new y(u.maxE,200,-u.minN)),bit:ne(e)})}m.add(e),ce()},fe=E.gltf(w(`gate.glb`)).then(e=>{let t={scene:e.scene.clone(!0)},n=new re;n.name=`gate`;let{nodes:r,distances:i}=a.lods.gate;r.forEach((e,r)=>{let a=t.scene.getObjectByName(e);a&&(a.traverse(e=>{let t=e;t.isMesh&&(t.material=A.get(t.material.name),t.castShadow=!0,t.receiveShadow=!0)}),n.addLevel(a,i[r]))}),c.add(n),se=n;let o=t.scene.getObjectByName(r[1])??t.scene.getObjectByName(r[0]),s=o?qe(o,`gate`):null;n.traverse(e=>e.castShadow=!1),s&&c.add(s)}),pe=E.gltf(`map/props.glb`).then(e=>new fn(n,en(e.scene.clone(!0),A),a.lods.props));s(`Spawn zone`);let M=mt.load(A.facadeKit,r.quality?.facadeParts??L),[N,P]=await Promise.all([pe,M,fe,...u.map(de)]);c.add(N.group,P.mesh),j&&c.add(j.mesh),A.nightEmissive.add(P.mesh.material),e.add(c);let I=new pn(e,t,A,n);r.quality&&(I.cameraFar=r.quality.cameraFar,N.cullScale=r.quality.propCullScale,N.shadowRange=r.quality.shadows?r.quality.shadows.maxFar+z.propShadow.margin:0),I.useLamps(r.quality?.lampsPerSpot??F.perSpot);let R=ue().lighting&&ue().lighting in B?ue().lighting:ye;return I.apply(R),await I.applySky(R),I.onApply=ce,{root:c,props:N,lib:A,lighting:I,zones:p,loadedZones:m,streaming:(async()=>{let e=[...f];await Promise.all(Array.from({length:a.priority.streamConcurrency},async()=>{for(let t=e.shift();t;t=e.shift())await de(t)}))})(),update:e=>(O(e),b(),_t(),Pt(),j?.update(e),P.mesh.visible=k!==`photoreal`,P.update(e),N.update(e)),onChange:e=>void h.push(e),setRenderMode:e=>{k=e},lightShow:(e=he.lightShow.seconds)=>{g??=A.base.get(`gate_led`)??null,g&&(_===0&&(v={colour:g.emissive.clone(),intensity:g.emissiveIntensity}),_=performance.now()+e*1e3)}}}var gn=class{camera;size;frame;marker;image=document.createElement(`canvas`);dirty=!0;viaTarget=!1;develop=null;constructor(e,t,n=260){let r=t.playArea;this.size=n;let i=r.maxE-r.minE,a=r.maxN-r.minN,o=Math.max(i,a)/2+10;this.camera=new x(-o,o,o,-o,1,2e3);let s=(r.minE+r.maxE)/2,c=(r.minN+r.maxN)/2;if(this.camera.position.set(s,800,-c),this.camera.up.set(0,0,-1),this.camera.lookAt(s,0,-c),this.camera.layers.enable(1),this.frame=k(`div`,{id:`minimap-frame`}),this.frame.setAttribute(`role`,`button`),this.frame.setAttribute(`aria-label`,`Open the map`),this.frame.style.width=this.frame.style.height=`${n}px`,this.marker=k(`div`),Object.assign(this.marker.style,{position:`absolute`,width:`0`,height:`0`,borderLeft:`6px solid transparent`,borderRight:`6px solid transparent`,borderBottom:`14px solid #f6e05e`,transformOrigin:`50% 60%`}),Object.assign(this.image.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`}),this.frame.appendChild(this.image),this.frame.appendChild(this.marker),t.gate){let e=k(`div`,{title:`Biswa Bangla Gate`});e.innerHTML=`<svg width="14" height="18" viewBox="0 0 14 18"><g fill="none" stroke="#fff" stroke-width="1.6" style="filter:drop-shadow(0 0 1.5px #000)"><ellipse cx="7" cy="5" rx="5.6" ry="3.4" transform="rotate(-12 7 5)"/><path d="M4 8.5 L6 17 M10 8.5 L8 17 M5 13 H9"/></g></svg>`,Object.assign(e.style,{position:`absolute`,lineHeight:`0`}),this.place(e,0,0),this.frame.appendChild(e)}e.appendChild(this.frame),this.frame.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onTap()})}onTap=()=>{};toPx(e,t){let n=this.camera,r=(e-(n.position.x+n.left))/(n.right-n.left),i=(n.position.z*-1+n.top-t)/(n.top-n.bottom);return[r*this.size,i*this.size]}place(e,t,n){let[r,i]=this.toPx(t,n);e.style.left=`${r-7}px`,e.style.top=`${i-9}px`}invalidate(){this.dirty=!0}render(e,t,n,r){if(this.dirty&&this.bake(e,t),n){this.marker.style.display=`block`;let[e,t]=this.toPx(n.x,-n.z);this.marker.style.left=`${e-6}px`,this.marker.style.top=`${t-8}px`,this.marker.style.transform=`rotate(${r??0}rad)`}else this.marker.style.display=`none`}bake(e,t){this.dirty=!1;let n=e.getPixelRatio(),r=e.domElement.clientHeight,i=Math.max(this.size,Math.min(900,e.domElement.clientWidth-20,r-20)),o=Math.round(i*n);this.image.width=this.image.height=o;let s=t.fog instanceof ie?t.fog:null,c=s&&{near:s.near,far:s.far};s&&Object.assign(s,{near:1e6,far:2e6});let l=()=>{e.setScissorTest(!0),e.setViewport(9,9,i,i),e.setScissor(9,9,i,i)};if(this.viaTarget){let n=new a(o,o,{type:j}),r=e.getRenderTarget();e.setRenderTarget(n),e.clear(),e.render(t,this.camera),e.setRenderTarget(r),this.develop??=new _e(new g({name:`minimap`,uniforms:{map:{value:null}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}));let{map:i}=this.develop.material.uniforms;i.value=n.texture,l(),this.develop.render(e),i.value=null,n.dispose()}else l(),e.render(t,this.camera);s&&Object.assign(s,c),e.setScissorTest(!1),e.setViewport(0,0,e.domElement.clientWidth,r);let u=e.domElement;this.image.getContext(`2d`).drawImage(u,Math.round(9*n),u.height-Math.round((9+i)*n),o,o,0,0,o,o)}};export{At as a,Ot as i,hn as n,jt as o,kt as r,xe as s,gn as t};