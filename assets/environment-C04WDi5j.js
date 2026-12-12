import{$ as e,C as t,Cn as n,I as r,J as i,Mt as a,Ot as o,Tt as s,U as c,X as l,_ as u,a as d,ar as f,er as p,ft as m,g as h,gt as g,ht as _,jn as v,kn as y,kt as ee,m as b,mt as x,p as S,pt as C,r as w,tr as T,yt as E}from"./index-CO21xHOk.js";import{i as D,r as O,t as k}from"./render-DmZYvAqz.js";import{d as A}from"./sceneKit-T1glEubq.js";var j={_comment:`Time-of-day presets shared by Blender previews (build_env.py) and the client. Sun azimuth is a compass bearing (deg from north, clockwise). Colours are sRGB. One shadowed directional light + hemisphere ambient; at night a few unshadowed point lights at the streetlights nearest the gate.`,default:`golden`,presets:{golden:{sun:{azimuthDeg:252,elevationDeg:16,color:[1,.74,.48],intensity:3.2},hemi:{sky:[.62,.68,.82],ground:[.42,.33,.26],intensity:1.1},sky:{top:[.36,.52,.78],horizon:[.98,.76,.56]},fog:{color:[.92,.76,.62],near:300,far:1900},exposure:1,emissive:0,pointLights:{count:0,color:[1,.78,.5],intensity:0,distance:0}},night:{sun:{azimuthDeg:120,elevationDeg:38,color:[.62,.72,1],intensity:.35},hemi:{sky:[.16,.2,.36],ground:[.08,.07,.07],intensity:.55},sky:{top:[.02,.03,.07],horizon:[.12,.12,.2]},fog:{color:[.06,.07,.12],near:140,far:1300},exposure:1.25,emissive:1,pointLights:{count:8,color:[1,.8,.55],intensity:60,distance:26}}},bake:{aoDistance:6,aoSamples:48,aoSize:2048,margin:4}},M=j.presets,te=j.default,N={_comment:`Street props. Local frame: +x = forward/length, +y = left, +z = up, origin at the base centre. size = [length, width, height] m. colliders = [cx, cy, z0, sx, sy, sz] boxes in the local frame. cover: cover_low (crouch-height cover, < 1.7 m) | cover_high | null. Blender builds each model from these sizes (blender/scripts/props_kit.py); build_map.py places instances and adds the colliders.`,lodCullDistance:{small:120,medium:260,large:600},props:{tree_rain:{size:[12,12,10],colliders:[[0,0,0,.7,.7,3.5]],cover:null,cull:`large`},tree_gulmohar:{size:[9,9,8],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_neem:{size:[6,6,10],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_palm:{size:[5,5,9],colliders:[[0,0,0,.45,.45,6]],cover:null,cull:`large`},shrub:{size:[1.6,1.6,1.1],colliders:[],cover:null,cull:`small`},streetlight:{size:[2.4,.4,9],colliders:[[0,0,0,.3,.3,9]],cover:null,cull:`medium`},signal:{size:[.8,.4,4.6],colliders:[[0,0,0,.25,.25,4.6]],cover:null,cull:`medium`},railing:{size:[2.5,.1,1],colliders:[[0,0,0,2.5,.12,1]],cover:null,cull:`small`},bus_shelter:{size:[6,2,2.8],colliders:[[0,-.85,0,6,.25,2.5],[0,0,2.6,6,2,.2]],cover:`cover_high`,cull:`medium`},taxi:{size:[4.3,1.7,1.5],colliders:[[0,0,0,4.3,1.7,1.5]],cover:`cover_low`,cull:`medium`},car:{size:[4,1.7,1.5],colliders:[[0,0,0,4,1.7,1.5]],cover:`cover_low`,cull:`medium`},auto:{size:[2.7,1.4,1.75],colliders:[[0,0,0,2.7,1.4,1.75]],cover:`cover_high`,cull:`medium`},erickshaw:{size:[2.8,1.1,1.85],colliders:[[0,0,0,2.8,1.1,1.85]],cover:`cover_high`,cull:`medium`},bus:{size:[11.5,2.5,3.2],colliders:[[0,0,0,11.5,2.5,3.2]],cover:`cover_high`,cull:`large`},barricade:{size:[2,.5,1.1],colliders:[[0,0,0,2,.5,1.1]],cover:`cover_low`,cull:`small`},tea_stall:{size:[2.6,1.8,2.5],colliders:[[0,0,0,2.6,1.8,2.3]],cover:`cover_high`,cull:`medium`},hand_cart:{size:[2.4,1.1,1],colliders:[[0,0,0,2.4,1.1,1]],cover:`cover_low`,cull:`small`},bicycle:{size:[1.7,.5,1],colliders:[],cover:null,cull:`small`},hoarding_a:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_b:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_c:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_d:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},street_sign:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},manhole:{size:[.9,.9,.02],colliders:[],cover:null,cull:`small`},water_tank:{size:[1.3,1.3,1.6],colliders:[],cover:null,cull:`medium`},stair_room:{size:[3.2,3.2,2.7],colliders:[],cover:null,cull:`medium`}}},P=N.props;N.lodCullDistance;var F={_note:`Phase 9 UI, accessibility and polish tunables.`,fov:{min:60,max:100,step:1},fpFov:{min:70,max:110,step:1},adsSensitivity:{min:.2,max:2,step:.05},teamPalettes:{_note:`Team A / B colours (linear-ish RGB for the character tint, hex for the HUD). 'blueOrange' reads well with deuteranopia and protanopia, 'magentaTeal' with tritanopia.`,default:{label:`Blue / red (default)`,A:`#3b82f5`,B:`#ef4545`},blueOrange:{label:`Blue / orange (deuteranopia, protanopia)`,A:`#2f7de1`,B:`#f59a0b`},magentaTeal:{label:`Magenta / teal (tritanopia)`,A:`#d6338f`,B:`#14b8a6`}},crosshairColours:{white:`#ffffff`,green:`#3cff5a`,yellow:`#ffe14a`,cyan:`#35e8ff`,magenta:`#ff4ae0`},hitStop:{_note:`Melee hit: the world runs at this time scale for this many real seconds.`,seconds:.07,timeScale:.05},damageDirection:{seconds:1.4,radiusPx:120},objectiveMarker:{maxDistance:400,headroom:3},countdown:{_note:`Seconds of warm-up left when the 3-2-1 starts and the round-start voice line plays.`,from:3},lightShow:{_note:`Gate LED show when a match ends.`,seconds:12,hz:.6,peak:3},flyover:{_note:`Main-menu camera orbit around the gate at night.`,radius:95,height:32,lookHeight:18,periodSeconds:70,bob:6}},I=F,L=Object.keys(F.teamPalettes).filter(e=>e!==`_note`),R=Object.keys(F.crosshairColours),ne=class{r;scene=new v;cam=new s(-1,1,1,-1,0,1);mat=new g({toneMapped:!1});cache=new Map;constructor(e){this.r=e,this.scene.add(new _(new o(2,2),this.mat))}pixels(e,t){let n=new f(t,t),r=e.channel;e.channel=0,this.mat.map=e,this.mat.needsUpdate=!0;let i=this.r.getRenderTarget();this.r.setRenderTarget(n),this.r.render(this.scene,this.cam);let a=new Uint8Array(t*t*4);return this.r.readRenderTargetPixels(n,0,0,t,t,a),this.r.setRenderTarget(i),n.dispose(),e.channel=r,a}average(e){if(!e)return null;let n=this.cache.get(e.uuid);if(!n){let r=this.pixels(e,1);n=new t(r[0]/255,r[1]/255,r[2]/255),this.cache.set(e.uuid,n)}return n}},re=class{size;data;constructor(e,t,n=256){this.size=n,this.data=e.pixels(t,n)}sample(e,t){let n=this.size,r=Math.min(n-1,Math.max(0,Math.floor(e*n))),i=Math.min(n-1,Math.max(0,Math.floor(t*n)));return this.data[(i*n+r)*4]/255}};function z(e,n){return{albedo:(n.average(e.map)??new t(1,1,1)).clone().multiply(e.color),emissive:e.emissiveMap?(n.average(e.emissiveMap)??new t(0,0,0)).clone():new t(0,0,0)}}var B=new E({name:`far_merged`,vertexColors:!0,roughness:.92,metalness:0,emissive:0xffffff,emissiveIntensity:0});B.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 emis;
varying vec3 vEmis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEmis = emis;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEmis;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vEmis;`)},B.customProgramCacheKey=()=>`far_merged`;var V=new T,H=new t,U=new C,W=new p;function ie(e,t){e.updateMatrixWorld(!0);let n=[],r=[],i=[],a=[],o=[new T,new T,new T];if(e.traverse(e=>{let s=e;if(!s.isMesh||s.isInstancedMesh||s.layers.mask!==1)return;let c=s.material;if(!c.isMeshStandardMaterial||c.transparent||c.visible===!1||t.skip?.(c))return;let l=z(c,t.reader),u=s.geometry,d=u.getAttribute(`position`),f=u.getAttribute(`normal`),p=u.getAttribute(`uv1`),m=u.index,h=m?m.count:d.count;U.getNormalMatrix(s.matrixWorld);for(let e=0;e<h;e+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(d,m?m.getX(e+t):e+t).applyMatrix4(s.matrixWorld);if(!t.keep||t.keep((o[0].x+o[1].x+o[2].x)/3,(o[0].z+o[1].z+o[2].z)/3))for(let s=0;s<3;s++){let c=m?m.getX(e+s):e+s;n.push(o[s].x,o[s].y,o[s].z),f?V.fromBufferAttribute(f,c).applyMatrix3(U).normalize():V.set(0,1,0),r.push(V.x,V.y,V.z);let u=t.ao&&p?t.ao.sample(W.set(p.getX(c),p.getY(c)).x,W.y):1;H.copy(l.albedo).multiplyScalar(.35+.65*u),i.push(H.r,H.g,H.b),a.push(l.emissive.r,l.emissive.g,l.emissive.b)}}}),!n.length)return null;let s=new u;return s.setAttribute(`position`,new h(new Float32Array(n),3)),s.setAttribute(`normal`,new h(new Float32Array(r),3)),s.setAttribute(`color`,new h(new Float32Array(i),3)),s.setAttribute(`emis`,new h(new Float32Array(a),3)),s.computeBoundingSphere(),s.computeBoundingBox(),s}function ae(e,t){e.updateMatrixWorld(!0);let n=new Map,r=new T;return e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();a.applyMatrix4(i.matrixWorld);let o=a.getAttribute(`position`),s=[];for(let e=0;e<o.count;e+=3)r.fromBufferAttribute(o,e).add(V.fromBufferAttribute(o,e+1)).add(V.fromBufferAttribute(o,e+2)).divideScalar(3),t(r.x,r.z)&&s.push(e);if(!s.length)return;let c=new u;for(let[e,t]of Object.entries(a.attributes)){let n=new Float32Array(s.length*3*t.itemSize),r=0;for(let e of s)for(let i=0;i<3;i++)for(let a=0;a<t.itemSize;a++)n[r++]=t.getComponent(e+i,a);c.setAttribute(e,new h(n,t.itemSize,t.normalized))}let l=n.get(i.material)??[];l.push(c),n.set(i.material,l)}),n}var oe=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`);function se(e,t,n){let r=e.reduce((e,t)=>e+t.attributes.position.count,0),i=new S(e.length,r,0,t);return i.name=n,i.sortObjects=!1,{mesh:i,ids:e.map(e=>i.addInstance(i.addGeometry(e)))}}var G=new x,K=class e{constructor(e){e||={},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new T,new T,new T,new T],far:[new T,new T,new T,new T]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,r=this.zFar,i=e.elements[11]===0;return G.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(e){e.applyMatrix4(G)}),this.vertices.far[0].set(1,1,r),this.vertices.far[1].set(1,-1,r),this.vertices.far[2].set(-1,-1,r),this.vertices.far[3].set(-1,1,r),this.vertices.far.forEach(function(e){e.applyMatrix4(G);let n=Math.abs(e.z);i?e.z*=Math.min(t/n,1):e.multiplyScalar(Math.min(t/n,1))}),this.vertices}split(t,n){for(;t.length>n.length;)n.push(new e);n.length=t.length;let r=this.vertices.near[0].z,i=this.vertices.far[0].z;for(let e=0;e<t.length;e++){let a=n[e];if(e===0)for(let e=0;e<4;e++)a.vertices.near[e].copy(this.vertices.near[e]);else{let n=(t[e-1]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.near[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}if(e===t.length-1)for(let e=0;e<4;e++)a.vertices.far[e].copy(this.vertices.far[e]);else{let n=(t[e]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.far[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}},ce={lights_fragment_begin:`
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
	`+A.lights_pars_begin},le=new x,q=new K({webGL:!0}),J=new T,ue=new T,Y=new b,X=[],Z=[],Q=new x,de=new x,fe=new T(0,1,0),pe=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||`practical`,this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new T(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new K({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let e=new r(0xffffff,this.lightIntensity);e.castShadow=!0,e.shadow.mapSize.width=this.shadowMapSize,e.shadow.mapSize.height=this.shadowMapSize,e.shadow.camera.near=this.lightNear,e.shadow.camera.far=this.lightFar,e.shadow.bias=this.shadowBias,this.parent.add(e),this.parent.add(e.target),this.lights.push(e)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let e=this.lights[t].shadow.camera,n=this.frustums[t],r=n.vertices.near,i=n.vertices.far,a=i[0],o;o=a.distanceTo(i[2])>a.distanceTo(r[2])?i[2]:r[2];let s=a.distanceTo(o);if(this.fade){let e=this.camera,t=Math.max(e.far,this.maxFar),r=.25*(n.vertices.far[0].z/(t-e.near))**2*(t-e.near);s+=r}e.left=-s/2,e.right=s/2,e.top=s/2,e.bottom=-s/2,e.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case`uniform`:n(this.cascades,e.near,t,this.breaks);break;case`logarithmic`:r(this.cascades,e.near,t,this.breaks);break;case`practical`:i(this.cascades,e.near,t,.5,this.breaks);break;case`custom`:this.customSplitsCallback===void 0&&console.error(`CSM: Custom split scheme callback not defined.`),this.customSplitsCallback(this.cascades,e.near,t,this.breaks)}function n(e,t,n,r){for(let i=1;i<e;i++)r.push((t+(n-t)*i/e)/n);r.push(1)}function r(e,t,n,r){for(let i=1;i<e;i++)r.push(t*(n/t)**(i/e)/n);r.push(1)}function i(e,t,i,a,o){X.length=0,Z.length=0,r(e,t,i,Z),n(e,t,i,X);for(let t=1;t<e;t++)o.push(m.lerp(X[t-1],Z[t-1],a));o.push(1)}}update(){let e=this.camera,t=this.frustums;Q.lookAt(ue,this.lightDirection,fe),de.copy(Q).invert();for(let n=0;n<t.length;n++){let r=this.lights[n],i=r.shadow.camera,a=(i.right-i.left)/this.shadowMapSize,o=(i.top-i.bottom)/this.shadowMapSize;le.multiplyMatrices(de,e.matrixWorld),t[n].toSpace(le,q);let s=q.vertices.near,c=q.vertices.far;Y.makeEmpty();for(let e=0;e<4;e++)Y.expandByPoint(s[e]),Y.expandByPoint(c[e]);Y.getCenter(J),J.z=Y.max.z+this.lightMargin,J.x=Math.floor(J.x/a)*a,J.y=Math.floor(J.y/o)*o,J.applyMatrix4(Q),r.position.copy(J),r.target.position.copy(J),r.target.position.x+=this.lightDirection.x,r.target.position.y+=this.lightDirection.y,r.target.position.z+=this.lightDirection.z}}_injectInclude(){A.lights_fragment_begin=ce.lights_fragment_begin,A.lights_pars_begin=ce.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE=``);let t=[],n=this,r=this.shaders;e.onBeforeCompile=function(i){let a=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),i.uniforms.CSM_cascades={value:t},i.uniforms.cameraNear={value:n.camera.near},i.uniforms.shadowFar={value:a},r.set(e,i)},r.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,n){if(t!==null){let n=t.uniforms;this._getExtendedBreaks(n.CSM_cascades.value),n.cameraNear.value=this.camera.near,n.shadowFar.value=e}!this.fade&&`CSM_FADE`in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!(`CSM_FADE`in n.defines)&&(n.defines.CSM_FADE=``,n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new p);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],r=this.breaks[t-1]||0;e[t].x=r,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(e,t){delete t.onBeforeCompile,delete t.defines.USE_CSM,delete t.defines.CSM_CASCADES,delete t.defines.CSM_FADE,e!==null&&(delete e.uniforms.CSM_cascades,delete e.uniforms.cameraNear,delete e.uniforms.shadowFar),t.needsUpdate=!0}),e.clear()}},me=new g({colorWrite:!1,depthWrite:!1});me.name=`shadow_proxy`;var $=new T;function he(e){let t=e.name.replace(/\.\d+$/,``);return e.transparent||e.visible===!1?!1:!O.groundMaterials.some(e=>t===e||t.startsWith(`${e}_`))}function ge(e,t){e.updateMatrixWorld(!0);let n=[],r=0;if(e.traverse(e=>{let t=e;if(!t.isMesh||t.isInstancedMesh||t.isSkinnedMesh)return;let i=t.material;if(t.castShadow=!1,!he(i))return;let a=t.geometry.getAttribute(`position`),o=t.geometry.index?.array??null;n.push({pos:a,index:o,mesh:t}),r+=(o?o.length:a.count)/3}),!r)return null;let i=new Float32Array(r*9),a=0;for(let{pos:e,index:t,mesh:r}of n){let n=t?t.length:e.count;for(let o=0;o<n;o++)$.fromBufferAttribute(e,t?t[o]:o).applyMatrix4(r.matrixWorld),i[a++]=$.x,i[a++]=$.y,i[a++]=$.z}let o=new u;o.setAttribute(`position`,new h(i,3)),o.computeBoundingSphere(),o.computeBoundingBox();let s=new _(o,me);return s.name=`${t}_shadow`,s.layers.set(3),s.castShadow=!0,s.receiveShadow=!1,s.matrixAutoUpdate=!1,s}var _e=class{csm;prepared=new WeakSet;frame=0;constructor(e,t,n,r){this.csm=new pe({camera:t,parent:e,cascades:n.cascades,maxFar:n.maxFar,mode:`practical`,shadowMapSize:n.mapSize,shadowBias:O.bias,lightDirection:r.clone(),lightFar:O.lightFar,lightMargin:O.lightMargin}),this.csm.fade=!0;for(let e of this.csm.lights)e.shadow.normalBias=O.normalBias,e.shadow.autoUpdate=!1,e.shadow.camera.layers.enable(3);this.csm.updateFrustums()}get lights(){return this.csm.lights}setLight(e,t,n){for(let n of this.csm.lights)n.color.setRGB(e.r,e.g,e.b),n.intensity=t;this.csm.lightDirection.copy(n).negate().normalize()}prepare(e){e.traverseVisible(e=>{let t=e.material;if(t){for(let e of Array.isArray(t)?t:[t])if(!this.prepared.has(e)&&(this.prepared.add(e),e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)){let t=e.onBeforeCompile;this.csm.setupMaterial(e);let n=e.onBeforeCompile;t!==Object.getPrototypeOf(e).onBeforeCompile&&(e.onBeforeCompile=(r,i)=>{t.call(e,r,i),n.call(e,r,i)}),e.needsUpdate=!0}}})}update(e){this.prepare(e),this.csm.update(),this.frame++,this.csm.lights.forEach((e,t)=>{(t===0||(this.frame+t)%O.farCascadeEvery===0)&&(e.shadow.needsUpdate=!0)})}dispose(){this.csm.remove(),this.csm.dispose()}},ve=class e{base=new Map;nightEmissive=new Set;zoneCache=new Map;static async load(t,r=k.anisotropy){let i=new e,a=await w.json(`map/textures/materials.json`),o=Math.min(r,t.capabilities.getMaxAnisotropy()),s=(e,t)=>w.texture(`map/textures/${e}`).then(e=>(e.flipY=!1,e.wrapS=e.wrapT=n,e.colorSpace=t?y:``,e.anisotropy=o,e));return await Promise.all(Object.entries(a).map(async([e,t])=>{let n=new E({name:e});if(t.flat)n.color.setRGB(...t.color??[.8,.8,.8],y),n.roughness=t.rough??.7,n.metalness=t.metal??0,n.vertexColors=!!t.vertexColors,t.emissive&&(n.emissive.setRGB(...t.emissive,y),n.emissiveIntensity=t.emissiveStrength??1),t.alpha!==void 0&&(n.side=2,n.transparent=!0,n.opacity=t.alpha,n.depthWrite=!1);else{let[r,a,o]=await Promise.all([s(`${e}_basecolor.jpg`,!0),s(`${e}_orm.jpg`,!1),s(`${e}_normal.jpg`,!1)]);n.map=r,n.roughnessMap=a,n.metalnessMap=a,n.roughness=1,n.metalness=1,n.normalMap=o,t.maps?.includes(`emissive`)&&(n.emissiveMap=await s(`${e}_emissive.jpg`,!0),n.emissive.set(0xffffff),n.emissiveIntensity=0,i.nightEmissive.add(n)),e.startsWith(`foliage`)&&(n.side=2)}e===`invisible`&&(n.visible=!1),i.base.set(e,n)})),i}get(e){let t=this.base.get(e.replace(/\.\d+$/,``));if(!t)throw Error(`material ${e} not in materials.json`);return t}forZone(e,t,n){if(!n)return this.get(e);let r=`${t}|${e}`,i=this.zoneCache.get(r);if(!i){let t=this.get(e);i=t.clone(),i.aoMap=n,i.aoMapIntensity=k.aoIntensity,this.nightEmissive.has(t)&&this.nightEmissive.add(i),this.zoneCache.set(r,i)}return i}setNight(e){for(let t of this.nightEmissive)t.emissiveIntensity=e}},ye=new a,be=new T,xe=new T(0,1,0);function Se(e){for(let[t,n]of Object.entries(e.attributes)){if(n.array instanceof Float32Array&&!n.isInterleavedBufferAttribute)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=n.getComponent(e,t);e.setAttribute(t,new h(r,n.itemSize))}return e}function Ce(e,t){let n=new Map;e.updateMatrixWorld(!0);for(let r of e.children){let e=[];r.traverse(n=>{let r=n;if(!r.isMesh)return;let i=Se(r.geometry.clone());i.applyMatrix4(r.matrixWorld),i.getAttribute(`color_1`)&&(i.setAttribute(`color`,i.getAttribute(`color_1`)),i.deleteAttribute(`color_1`)),e.push({geometry:i,material:t.get(r.material.name)})}),n.set(r.name,e)}return n}function we(e){if(!e.index){let t=e.attributes.position.count,n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new h(n,1))}return e}var Te=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`),Ee=class{group=new i;placements=[];last=new T(1/0,0,0);cullScale=1;constructor(e,t,n){this.group.name=`props`;let r=new Map,i=[];for(let[a,o]of Object.entries(e.props??{})){let e=P[a];if(!e)continue;let s=n[a]??{levels:[a],distances:[0],cull:1/0,tris:[],authored:!1},c=e.cull!==`small`,l=new Map;s.levels.forEach((e,n)=>{let i=new Map;for(let n of t.get(e)??[])i.set(n.material,[...i.get(n.material)??[],we(n.geometry)]);for(let[e,t]of i){let i=t.length===1?t[0]:d(t);if(!i)continue;let a=`${e.uuid}|${Te(i)}|${c}`;r.has(a)||r.set(a,{key:a,material:e,cast:c,geos:[]}),r.get(a).geos.push(i);let o=l.get(a)??s.levels.map(()=>null);o[n]=i,l.set(a,o)}}),i.push({name:a,chain:s,list:o,batches:l})}let a=new Map,o=new Map;for(let e of r.values()){let t=i.reduce((t,n)=>t+(n.batches.has(e.key)?n.list.length:0),0),n=e.geos.reduce((e,t)=>e+t.attributes.position.count,0),r=e.geos.reduce((e,t)=>e+t.index.count,0),s=new S(t,n,r,e.material);s.name=`props_${e.material.name}${e.cast?``:`_small`}`,s.castShadow=e.cast,s.receiveShadow=!0,s.sortObjects=!1;for(let t of e.geos)o.set(t,s.addGeometry(t));a.set(e.key,s),this.group.add(s)}let s=new x;for(let{chain:e,list:t,batches:n}of i)for(let[r,i,c,l,u]of t){s.compose(new T(r,c,-i),ye.setFromAxisAngle(xe,l),be.set(u,u,u));let t=[];for(let[e,r]of n){let n=a.get(e),i=r.map(e=>e?o.get(e):-1),c=i.find(e=>e>=0),l=n.addInstance(c);n.setMatrixAt(l,s),n.setVisibleAt(l,!1),t.push({mesh:n,inst:l,geo:i})}this.placements.push({pos:new T(r,c,-i),near:e.distances,cull:e.cull,level:-2,entries:t})}}get instanceCount(){return this.placements.length}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<k.propRefreshDistance**2)return!1;this.last.copy(e);for(let t of this.placements){let n=t.pos.distanceTo(e),r=-1;if(n<t.cull*this.cullScale){for(let e=t.near.length-1;e>=0;e--)if(n>=t.near[e]){r=e;break}}if(r!==t.level){t.level=r;for(let e of t.entries){let t=r>=0?e.geo[r]:-1;t>=0&&e.mesh.setGeometryIdAt(e.inst,t),e.mesh.setVisibleAt(e.inst,t>=0)}}}return!0}},De=class{scene;renderer;lib;meta;sun=new r;hemi=new l;points=[];preset=`golden`;onApply;maxPointLights=1/0;constructor(e,t,n,r){this.scene=e,this.renderer=t,this.lib=n,this.meta=r;let i=k.shadow;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(i.mapSize,i.mapSize);let a=this.sun.shadow.camera;a.left=a.bottom=-i.halfExtent,a.right=a.top=i.halfExtent,a.near=1,a.far=i.far,this.sun.shadow.bias=i.bias,this.sun.shadow.normalBias=i.normalBias,this.sun.shadow.camera.layers.enable(3),e.add(this.sun,this.sun.target,this.hemi)}cascades=null;useCascades(e,t){this.cascades?.dispose(),this.cascades=null,this.sun.visible=!t,t?(this.cascades=new _e(this.scene,e,t,this.sunDir()),this.apply(this.preset)):(this.sun.visible=!0,this.sun.castShadow=!1)}update(){this.cascades?.update(this.scene)}sunDir(e=new T){let t=M[this.preset],n=t.sun.azimuthDeg*Math.PI/180,r=t.sun.elevationDeg*Math.PI/180;return e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}focus(e){let t=this.sunDir();this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(t,k.shadow.far/2),this.sun.target.updateMatrixWorld()}apply(e){this.preset=e;let n=M[e],r=e=>new t().setRGB(...e,y);this.sun.color=r(n.sun.color),this.sun.intensity=n.sun.intensity,this.cascades?.setLight(this.sun.color,n.sun.intensity,this.sunDir()),this.hemi.color=r(n.hemi.sky),this.hemi.groundColor=r(n.hemi.ground),this.hemi.intensity=n.hemi.intensity;let i=r(n.sky.horizon);this.scene.background=i.clone().lerp(r(n.sky.top),.35),this.scene.fog=new c(r(n.fog.color),n.fog.near,n.fog.far),this.renderer.toneMappingExposure=n.exposure,this.lib.setNight(n.emissive*k.nightWindowStrength);for(let e of this.points)this.scene.remove(e);this.points.length=0;let[a,o]=this.meta.gate.roundaboutCentre,s=[...this.meta.props?.streetlight??[]].sort((e,t)=>Math.hypot(e[0]-a,e[1]-o)-Math.hypot(t[0]-a,t[1]-o)).slice(0,Math.min(n.pointLights.count,this.maxPointLights));for(let[e,t,i,a]of s){let o=new ee(r(n.pointLights.color),n.pointLights.intensity,n.pointLights.distance,2),s=k.lampArm;o.position.set(e+Math.cos(a)*s[0],i+s[1],-(t+Math.sin(a)*s[0])),o.castShadow=!1,this.points.push(o),this.scene.add(o)}return this.focus(this.sun.target.position),this.onApply?.(),n}};function Oe(e,t){let n=w.manifest.priority.spawnRadius,r=e=>Math.hypot(Math.max(e.minE-t[0],0,t[0]-e.maxE),Math.max(e.minN-t[1],0,t[1]-e.maxN)),i=[...e.zones].sort((e,t)=>r(e)-r(t));return{critical:i.filter((e,t)=>t===0||r(e)<=n).map(e=>e.name),rest:[...i.filter((e,t)=>!(t===0||r(e)<=n)).map(e=>e.name),`skyline`]}}async function ke(n,r,a,o={}){let s=await w.init(r),c=o.focus??[s.spawns.A[0],s.spawns.A[1]],l=o.onStage??(()=>void 0),u=new i;u.name=`environment`;let{critical:d,rest:f}=Oe(a,c),p=[...a.zones.map(e=>e.name),`skyline`],m=new Set,h=[],g=null,v=0,y={colour:new t,intensity:0},ee=()=>{if(!g||v===0)return;let e=performance.now();if(e>=v){g.emissive.copy(y.colour),g.emissiveIntensity=y.intensity,v=0;return}let t=e/1e3,{hz:n,peak:r}=I.lightShow;g.emissive.setHSL(t*n%1,1,.55),g.emissiveIntensity=y.intensity*(1+(r-1)*(.5+.5*Math.sin(t*Math.PI*2*n*4)))},x=[],S=new ne(r),C=[],E=o.quality?.zoneFarDistance??D.farDistance,O=o.quality?.skylineImpostorDistance??D.skylineImpostorDistance,k=w.has(`map/pvs.json`)?await w.json(`map/pvs.json`):null,A=e=>k?k.zones.indexOf(e):-1,j=null,M=e=>{let t=new i;t.name=`skyline`;let n=new b().setFromObject(e),r=D.skylineBlock,a=[];for(let e=Math.floor(n.min.x/r)*r;e<n.max.x;e+=r)for(let t=Math.floor(n.min.z/r)*r;t<n.max.z;t+=r)a.push({box:new b(new T(e,n.min.y,t),new T(e+r,n.max.y,t+r)),keep:(n,i)=>n>=e&&n<e+r&&i>=t&&i<t+r});let o=new Map,s=[];a.forEach((t,n)=>{for(let[r,i]of ae(e,t.keep))for(let e of i){let t=`${r.uuid}|${oe(e)}`;o.has(t)||o.set(t,{material:r,items:[]}),o.get(t).items.push({block:n,geo:e})}let r=ie(e,{reader:S,keep:t.keep});r&&s.push({block:n,geo:r})});let c=new Set([...s.map(e=>e.block),...[...o.values()].flatMap(e=>e.items.map(e=>e.block))]),l=new Map;for(let e of c){let t={box:a[e].box,near:[],far:null,state:-1};l.set(e,t),C.push(t)}for(let{material:e,items:n}of o.values()){let{mesh:r,ids:i}=se(n.map(e=>e.geo),e,`skyline_${e.name}`);n.forEach((e,t)=>l.get(e.block).near.push({mesh:r,id:i[t]})),t.add(r)}if(s.length){let{mesh:e,ids:n}=se(s.map(e=>e.geo),B,`skyline_far`);s.forEach((t,r)=>l.get(t.block).far={mesh:e,id:n[r]}),t.add(e)}return t.traverse(e=>{e.castShadow=!1,e.receiveShadow=!0}),j=t,t},N=new T,P=e=>{let t=-1;if(k){let n=Math.floor((e.x-k.minE)/k.cell),r=Math.floor((-e.z-k.minN)/k.cell);if(n>=0&&n<k.cols&&r>=0&&r<k.rows){let i=r*k.cols+n;t=e.y<k.undergroundBelow&&k.under[i]?k.under[i]:k.cells[i]}}let n=e=>e<0||!!(t&1<<e);for(let t of x){let r=n(t.bit),i=t.box.distanceToPoint(N.set(e.x,Math.min(Math.max(e.y,t.box.min.y),t.box.max.y),e.z)),a=!!t.far&&i>E,o=r&&L!==`photoreal`;t.full.visible=o&&!a,t.far&&(t.far.visible=o&&a)}F&&(F.visible=n(A(`gate`))),j&&(j.visible=L===`osm`&&n(A(`skyline`)));for(let t of C){let n=+(t.box.distanceToPoint(e)<O);if(n!==t.state){t.state=n;for(let e of t.near)e.mesh.setVisibleAt(e.id,n===1);t.far&&t.far.mesh.setVisibleAt(t.far.id,n===0)}}},F=null,L=`osm`,R=()=>h.forEach(e=>e());l(`Materials`),w.prefetch([...d.map(e=>`map/${e}.glb`),`map/gate.glb`,`map/props.glb`]);let z=await ve.load(r,o.quality?.anisotropy);z.nightEmissive.add(B);let V=async e=>{let t=`map/ao/ao_${e}.jpg`,[n,r]=await Promise.all([w.gltf(`map/${e}.glb`),w.has(t)?w.texture(t):null]),i={scene:n.scene.clone(!0)};if(r&&(r.flipY=!1,r.channel=1,r.colorSpace=``),i.scene.traverse(t=>{let n=t;n.isMesh&&(n.material=z.forZone(n.material.name,e,r),n.matrixAutoUpdate=!1,n.updateMatrix(),n.castShadow=e!==`skyline`,n.receiveShadow=!0)}),i.scene.name=e,e===`skyline`)u.add(M(i.scene));else{u.add(i.scene);let t=ge(i.scene,e);t&&u.add(t);let n=null;try{n=r?new re(S,r):null}catch{n=null}let o=ie(i.scene,{reader:S,ao:n}),s=o?new _(o,B):null;s&&(s.name=`${e}_far`,s.receiveShadow=!0,s.visible=!1,u.add(s));let c=a.zones.find(t=>t.name===e);x.push({name:e,full:i.scene,far:s,box:new b(new T(c.minE,-10,-c.maxN),new T(c.maxE,200,-c.minN)),bit:A(e)})}m.add(e),R()},H=w.gltf(`map/gate.glb`).then(t=>{let n={scene:t.scene.clone(!0)},r=new e;r.name=`gate`;let{nodes:i,distances:a}=s.lods.gate;i.forEach((e,t)=>{let i=n.scene.getObjectByName(e);i&&(i.traverse(e=>{let t=e;t.isMesh&&(t.material=z.get(t.material.name),t.castShadow=!0,t.receiveShadow=!0)}),r.addLevel(i,a[t]))}),u.add(r),F=r;let o=n.scene.getObjectByName(i[1])??n.scene.getObjectByName(i[0]),c=o?ge(o,`gate`):null;r.traverse(e=>e.castShadow=!1),c&&u.add(c)}),U=w.gltf(`map/props.glb`).then(e=>new Ee(a,Ce(e.scene.clone(!0),z),s.lods.props));l(`Spawn zone`);let[W]=await Promise.all([U,H,...d.map(V)]);u.add(W.group),n.add(u);let G=new De(n,r,z,a);return o.quality&&(G.maxPointLights=o.quality.pointLights,W.cullScale=o.quality.propCullScale),G.apply(te),G.onApply=R,{root:u,props:W,lib:z,lighting:G,zones:p,loadedZones:m,streaming:(async()=>{let e=[...f];await Promise.all(Array.from({length:s.priority.streamConcurrency},async()=>{for(let t=e.shift();t;t=e.shift())await V(t)}))})(),update:e=>(P(e),ee(),W.update(e)),onChange:e=>void h.push(e),setRenderMode:e=>{L=e},lightShow:(e=I.lightShow.seconds)=>{g??=z.base.get(`gate_led`)??null,g&&(v===0&&(y={colour:g.emissive.clone(),intensity:g.emissiveIntensity}),v=performance.now()+e*1e3)}}}export{I as i,R as n,L as r,ke as t};