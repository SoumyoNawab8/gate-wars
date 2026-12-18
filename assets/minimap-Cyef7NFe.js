import{$ as e,At as t,Et as n,Fn as r,L as i,Ln as a,Lt as o,Nt as s,On as c,Q as l,R as u,Rn as d,S as f,U as p,W as m,Wt as h,X as g,Y as _,Z as v,_t as y,b,bt as x,cr as S,d as C,et as ee,f as w,fr as T,gt as E,h as D,i as te,j as ne,lr as re,m as O,nt as ie,p as ae,sr as oe,t as k,vt as A,wn as se,wt as j,xt as ce,yt as le}from"./assets-BojY8r8Y.js";import{h as M,i as N,n as ue,r as de,t as fe}from"./sky-CXcO43XO.js";import{c as P,r as F,s as pe}from"./overlay-D2qQuZpn.js";import{c as I,f as me,i as L,l as R,n as z,s as B,t as V}from"./render-WUhnYq2Q.js";import{A as he,x as ge}from"./gameplay-CbBPy0OV.js";import{t as _e}from"./Pass-C-nBMLDs.js";var ve={_comment:`Street props. Local frame: +x = forward/length, +y = left, +z = up, origin at the base centre. size = [length, width, height] m. colliders = [cx, cy, z0, sx, sy, sz] boxes in the local frame. cover: cover_low (crouch-height cover, < 1.7 m) | cover_high | null. Blender builds each model from these sizes (blender/scripts/props_kit.py); build_map.py places instances and adds the colliders.`,lodCullDistance:{small:120,medium:260,large:600},props:{tree_rain:{size:[12,12,10],colliders:[[0,0,0,.7,.7,3.5]],cover:null,cull:`large`},tree_gulmohar:{size:[9,9,8],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_neem:{size:[6,6,10],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`large`},tree_palm:{size:[5,5,9],colliders:[[0,0,0,.45,.45,6]],cover:null,cull:`large`},shrub:{size:[1.6,1.6,1.1],colliders:[],cover:null,cull:`small`},streetlight:{size:[2.4,.4,9],colliders:[[0,0,0,.3,.3,9]],cover:null,cull:`medium`},signal:{size:[.8,.4,4.6],colliders:[[0,0,0,.25,.25,4.6]],cover:null,cull:`medium`},railing:{size:[2.5,.1,1],colliders:[[0,0,0,2.5,.12,1]],cover:null,cull:`small`},bus_shelter:{size:[6,2,2.8],colliders:[[0,-.85,0,6,.25,2.5],[0,0,2.6,6,2,.2]],cover:`cover_high`,cull:`medium`},taxi:{size:[4.3,1.7,1.5],colliders:[[0,0,0,4.3,1.7,1.5]],cover:`cover_low`,cull:`medium`},car:{size:[4,1.7,1.5],colliders:[[0,0,0,4,1.7,1.5]],cover:`cover_low`,cull:`medium`},auto:{size:[2.7,1.4,1.75],colliders:[[0,0,0,2.7,1.4,1.75]],cover:`cover_high`,cull:`medium`},erickshaw:{size:[2.8,1.1,1.85],colliders:[[0,0,0,2.8,1.1,1.85]],cover:`cover_high`,cull:`medium`},bus:{size:[11.5,2.5,3.2],colliders:[[0,0,0,11.5,2.5,3.2]],cover:`cover_high`,cull:`large`},barricade:{size:[2,.5,1.1],colliders:[[0,0,0,2,.5,1.1]],cover:`cover_low`,cull:`small`},tea_stall:{size:[2.6,1.8,2.5],colliders:[[0,0,0,2.6,1.8,2.3]],cover:`cover_high`,cull:`medium`},food_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},xmas_tree:{size:[4.8,4.8,9],colliders:[[0,0,0,.9,.9,4]],cover:null,cull:`large`},fairy_tree:{size:[3.2,3.2,6],colliders:[[0,0,0,.5,.5,3]],cover:null,cull:`medium`},xmas_star:{size:[1.4,.3,6.5],colliders:[[0,0,0,.25,.25,6.5]],cover:null,cull:`medium`},gift_stack:{size:[1.9,1.3,1.3],colliders:[[0,0,0,1.9,1.2,1.2]],cover:`cover_low`,cull:`small`},santa_cutout:{size:[1.3,.8,2.3],colliders:[[0,0,0,1.1,.25,1.2]],cover:`cover_low`,cull:`small`},cake_stall:{size:[2.8,1.6,2.6],colliders:[[0,.1,0,2.6,1,1.1]],cover:`cover_low`,cull:`medium`},street_sign_v1:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},street_sign_v2:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},hand_cart:{size:[2.4,1.1,1],colliders:[[0,0,0,2.4,1.1,1]],cover:`cover_low`,cull:`small`},bicycle:{size:[1.7,.5,1],colliders:[],cover:null,cull:`small`},hoarding_a:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_b:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_c:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},hoarding_d:{size:[6.4,.6,9],colliders:[[0,0,0,.5,.5,6]],cover:null,cull:`large`},street_sign:{size:[1.6,.1,3.2],colliders:[[0,0,0,.15,.15,3.2]],cover:null,cull:`small`},manhole:{size:[.9,.9,.02],colliders:[],cover:null,cull:`small`},water_tank:{size:[1.3,1.3,1.6],colliders:[],cover:null,cull:`medium`},stair_room:{size:[3.2,3.2,2.7],colliders:[],cover:null,cull:`medium`}}},ye=ve.props;ve.lodCullDistance;var be=class{r;scene=new a;cam=new t(-1,1,1,-1,0,1);mat=new x({toneMapped:!1});cache=new Map;constructor(e){this.r=e,this.scene.add(new le(new s(2,2),this.mat))}pixels(e,t){let n=new T(t,t),r=e.channel;e.channel=0,this.mat.map=e,this.mat.needsUpdate=!0;let i=this.r.getRenderTarget();this.r.setRenderTarget(n),this.r.render(this.scene,this.cam);let a=new Uint8Array(t*t*4);return this.r.readRenderTargetPixels(n,0,0,t,t,a),this.r.setRenderTarget(i),n.dispose(),e.channel=r,a}average(e){if(!e)return null;let t=this.cache.get(e.uuid);if(!t){let n=this.pixels(e,1);t=new f(n[0]/255,n[1]/255,n[2]/255),this.cache.set(e.uuid,t)}return t}},xe=class{size;data;constructor(e,t,n=256){this.size=n,this.data=e.pixels(t,n)}sample(e,t){let n=this.size,r=Math.min(n-1,Math.max(0,Math.floor(e*n))),i=Math.min(n-1,Math.max(0,Math.floor(t*n)));return this.data[(i*n+r)*4]/255}};function Se(e,t){return{albedo:(t.average(e.map)??new f(1,1,1)).clone().multiply(e.color),emissive:e.emissiveMap?(t.average(e.emissiveMap)??new f(0,0,0)).clone():new f(0,0,0)}}var H=new j({name:`far_merged`,vertexColors:!0,roughness:.92,metalness:0,emissive:0xffffff,emissiveIntensity:0});H.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 emis;
varying vec3 vEmis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEmis = emis;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEmis;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vEmis;`)},H.customProgramCacheKey=()=>`far_merged`;var U=new S,Ce=new f,we=new y,Te=new oe;function Ee(e,t){e.updateMatrixWorld(!0);let n=[],r=[],i=[],a=[],o=[new S,new S,new S];if(e.traverse(e=>{let s=e;if(!s.isMesh||s.isInstancedMesh||s.layers.mask!==1)return;let c=s.material;if(!c.isMeshStandardMaterial||c.transparent||c.visible===!1||t.skip?.(c))return;let l=Se(c,t.reader),u=s.geometry,d=u.getAttribute(`position`),f=u.getAttribute(`normal`),p=u.getAttribute(`uv1`),m=u.index,h=m?m.count:d.count;we.getNormalMatrix(s.matrixWorld);for(let e=0;e<h;e+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(d,m?m.getX(e+t):e+t).applyMatrix4(s.matrixWorld);if(!t.keep||t.keep((o[0].x+o[1].x+o[2].x)/3,(o[0].z+o[1].z+o[2].z)/3))for(let s=0;s<3;s++){let c=m?m.getX(e+s):e+s;n.push(o[s].x,o[s].y,o[s].z),f?U.fromBufferAttribute(f,c).applyMatrix3(we).normalize():U.set(0,1,0),r.push(U.x,U.y,U.z);let u=t.ao&&p?t.ao.sample(Te.set(p.getX(c),p.getY(c)).x,Te.y):1;Ce.copy(l.albedo).multiplyScalar(.35+.65*u),i.push(Ce.r,Ce.g,Ce.b),a.push(l.emissive.r,l.emissive.g,l.emissive.b)}}}),!n.length)return null;let s=new D;return s.setAttribute(`position`,new O(new Float32Array(n),3)),s.setAttribute(`normal`,new O(new Float32Array(r),3)),s.setAttribute(`color`,new O(new Float32Array(i),3)),s.setAttribute(`emis`,new O(new Float32Array(a),3)),s.computeBoundingSphere(),s.computeBoundingBox(),s}function De(e,t){e.updateMatrixWorld(!0);let n=new Map,r=new S;return e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let e of[`position`,`normal`,`tangent`]){let t=a.getAttribute(e);if(!t||t.array instanceof Float32Array&&!t.normalized)continue;let n=new Float32Array(t.count*t.itemSize);for(let e=0;e<t.count;e++)for(let r=0;r<t.itemSize;r++)n[e*t.itemSize+r]=t.getComponent(e,r);a.setAttribute(e,new O(n,t.itemSize))}a.applyMatrix4(i.matrixWorld);let o=a.getAttribute(`position`),s=[];for(let e=0;e<o.count;e+=3)r.fromBufferAttribute(o,e).add(U.fromBufferAttribute(o,e+1)).add(U.fromBufferAttribute(o,e+2)).divideScalar(3),t(r.x,r.z)&&s.push(e);if(!s.length)return;let c=new D;for(let[e,t]of Object.entries(a.attributes)){let n=new Float32Array(s.length*3*t.itemSize),r=0;for(let e of s)for(let i=0;i<3;i++)for(let a=0;a<t.itemSize;a++)n[r++]=t.getComponent(e+i,a);c.setAttribute(e,new O(n,t.itemSize,t.normalized))}let l=n.get(i.material)??[];l.push(c),n.set(i.material,l)}),n}var Oe=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`);function ke(e,t,n){let r=e.reduce((e,t)=>e+t.attributes.position.count,0),i=new C(e.length,r,0,t);return i.name=n,i.sortObjects=!1,{mesh:i,ids:e.map(e=>i.addInstance(i.addGeometry(e)))}}var Ae=new A,je=class e{constructor(e){e||={},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new S,new S,new S,new S],far:[new S,new S,new S,new S]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,r=this.zFar,i=e.elements[11]===0;return Ae.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(e){e.applyMatrix4(Ae)}),this.vertices.far[0].set(1,1,r),this.vertices.far[1].set(1,-1,r),this.vertices.far[2].set(-1,-1,r),this.vertices.far[3].set(-1,1,r),this.vertices.far.forEach(function(e){e.applyMatrix4(Ae);let n=Math.abs(e.z);i?e.z*=Math.min(t/n,1):e.multiplyScalar(Math.min(t/n,1))}),this.vertices}split(t,n){for(;t.length>n.length;)n.push(new e);n.length=t.length;let r=this.vertices.near[0].z,i=this.vertices.far[0].z;for(let e=0;e<t.length;e++){let a=n[e];if(e===0)for(let e=0;e<4;e++)a.vertices.near[e].copy(this.vertices.near[e]);else{let n=(t[e-1]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.near[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}if(e===t.length-1)for(let e=0;e<4;e++)a.vertices.far[e].copy(this.vertices.far[e]);else{let n=(t[e]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.far[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}},Me={lights_fragment_begin:`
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
	`+M.lights_pars_begin},Ne=new A,Pe=new je({webGL:!0}),W=new S,Fe=new S,G=new w,Ie=[],Le=[],Re=new A,ze=new A,Be=new S(0,1,0),Ve=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||`practical`,this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new S(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new je({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let e=new i(0xffffff,this.lightIntensity);e.castShadow=!0,e.shadow.mapSize.width=this.shadowMapSize,e.shadow.mapSize.height=this.shadowMapSize,e.shadow.camera.near=this.lightNear,e.shadow.camera.far=this.lightFar,e.shadow.bias=this.shadowBias,this.parent.add(e),this.parent.add(e.target),this.lights.push(e)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let e=this.lights[t].shadow.camera,n=this.frustums[t],r=n.vertices.near,i=n.vertices.far,a=i[0],o;o=a.distanceTo(i[2])>a.distanceTo(r[2])?i[2]:r[2];let s=a.distanceTo(o);if(this.fade){let e=this.camera,t=Math.max(e.far,this.maxFar),r=.25*(n.vertices.far[0].z/(t-e.near))**2*(t-e.near);s+=r}e.left=-s/2,e.right=s/2,e.top=s/2,e.bottom=-s/2,e.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case`uniform`:n(this.cascades,e.near,t,this.breaks);break;case`logarithmic`:r(this.cascades,e.near,t,this.breaks);break;case`practical`:i(this.cascades,e.near,t,.5,this.breaks);break;case`custom`:this.customSplitsCallback===void 0&&console.error(`CSM: Custom split scheme callback not defined.`),this.customSplitsCallback(this.cascades,e.near,t,this.breaks)}function n(e,t,n,r){for(let i=1;i<e;i++)r.push((t+(n-t)*i/e)/n);r.push(1)}function r(e,t,n,r){for(let i=1;i<e;i++)r.push(t*(n/t)**(i/e)/n);r.push(1)}function i(e,t,i,a,o){Ie.length=0,Le.length=0,r(e,t,i,Le),n(e,t,i,Ie);for(let t=1;t<e;t++)o.push(E.lerp(Ie[t-1],Le[t-1],a));o.push(1)}}update(){let e=this.camera,t=this.frustums;Re.lookAt(Fe,this.lightDirection,Be),ze.copy(Re).invert();for(let n=0;n<t.length;n++){let r=this.lights[n],i=r.shadow.camera,a=(i.right-i.left)/this.shadowMapSize,o=(i.top-i.bottom)/this.shadowMapSize;Ne.multiplyMatrices(ze,e.matrixWorld),t[n].toSpace(Ne,Pe);let s=Pe.vertices.near,c=Pe.vertices.far;G.makeEmpty();for(let e=0;e<4;e++)G.expandByPoint(s[e]),G.expandByPoint(c[e]);G.getCenter(W),W.z=G.max.z+this.lightMargin,W.x=Math.floor(W.x/a)*a,W.y=Math.floor(W.y/o)*o,W.applyMatrix4(Re),r.position.copy(W),r.target.position.copy(W),r.target.position.x+=this.lightDirection.x,r.target.position.y+=this.lightDirection.y,r.target.position.z+=this.lightDirection.z}}_injectInclude(){M.lights_fragment_begin=Me.lights_fragment_begin,M.lights_pars_begin=Me.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE=``);let t=[],n=this,r=this.shaders;e.onBeforeCompile=function(i){let a=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),i.uniforms.CSM_cascades={value:t},i.uniforms.cameraNear={value:n.camera.near},i.uniforms.shadowFar={value:a},r.set(e,i)},r.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,n){if(t!==null){let n=t.uniforms;this._getExtendedBreaks(n.CSM_cascades.value),n.cameraNear.value=this.camera.near,n.shadowFar.value=e}!this.fade&&`CSM_FADE`in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!(`CSM_FADE`in n.defines)&&(n.defines.CSM_FADE=``,n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new oe);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],r=this.breaks[t-1]||0;e[t].x=r,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(e,t){delete t.onBeforeCompile,delete t.defines.USE_CSM,delete t.defines.CSM_CASCADES,delete t.defines.CSM_FADE,e!==null&&(delete e.uniforms.CSM_cascades,delete e.uniforms.cameraNear,delete e.uniforms.shadowFar),t.needsUpdate=!0}),e.clear()}},He=new x({colorWrite:!1,depthWrite:!1});He.name=`shadow_proxy`;var Ue=new S;function We(e){let t=e.name.replace(/\.\d+$/,``);return e.transparent||e.visible===!1?!1:!B.groundMaterials.some(e=>t===e||t.startsWith(`${e}_`))}function Ge(e,t){e.updateMatrixWorld(!0);let n=[],r=0;if(e.traverse(e=>{let t=e;if(!t.isMesh||t.isInstancedMesh||t.isSkinnedMesh)return;let i=t.material;if(t.castShadow=!1,!We(i))return;let a=t.geometry.getAttribute(`position`),o=t.geometry.index?.array??null;n.push({pos:a,index:o,mesh:t}),r+=(o?o.length:a.count)/3}),!r)return null;let i=new Float32Array(r*9),a=0;for(let{pos:e,index:t,mesh:r}of n){let n=t?t.length:e.count;for(let o=0;o<n;o++)Ue.fromBufferAttribute(e,t?t[o]:o).applyMatrix4(r.matrixWorld),i[a++]=Ue.x,i[a++]=Ue.y,i[a++]=Ue.z}let o=new D;o.setAttribute(`position`,new O(i,3)),o.computeBoundingSphere(),o.computeBoundingBox();let s=new le(o,He);return s.name=`${t}_shadow`,s.layers.set(3),s.castShadow=!0,s.receiveShadow=!1,s.matrixAutoUpdate=!1,s}var Ke=class{before;csm;prepared=new WeakSet;frame=0;constructor(e,t,n,r,i){this.before=i,this.csm=new Ve({camera:t,parent:e,cascades:n.cascades,maxFar:n.maxFar,mode:`practical`,shadowMapSize:n.mapSize,shadowBias:B.bias,lightDirection:r.clone(),lightFar:B.lightFar,lightMargin:B.lightMargin}),this.csm.fade=!0;for(let e of this.csm.lights)e.shadow.normalBias=B.normalBias,e.shadow.autoUpdate=!1,e.shadow.camera.layers.enable(3);this.csm.updateFrustums()}get lights(){return this.csm.lights}setLight(e,t,n){for(let n of this.csm.lights)n.color.setRGB(e.r,e.g,e.b),n.intensity=t;this.csm.lightDirection.copy(n).negate().normalize()}prepare(e){e.traverseVisible(e=>{let t=e.material;if(t){for(let e of Array.isArray(t)?t:[t])if(!this.prepared.has(e)&&(this.prepared.add(e),this.before?.(e),e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)){let t=e.onBeforeCompile;this.csm.setupMaterial(e);let n=e.onBeforeCompile;t!==Object.getPrototypeOf(e).onBeforeCompile&&(e.onBeforeCompile=(r,i)=>{t.call(e,r,i),n.call(e,r,i)}),e.needsUpdate=!0}}})}update(e){this.prepare(e),this.csm.update(),this.frame++,this.csm.lights.forEach((e,t)=>{(t===0||(this.frame+t)%B.farCascadeEvery===0)&&(e.shadow.needsUpdate=!0)})}dispose(){this.csm.remove(),this.csm.dispose()}},qe=`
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
    float lampOpen = smoothstep(${L.underground[0].toFixed(2)}, ${L.underground[1].toFixed(2)}, lampAt.y);
    for (int i = 0; i < lampMax; i++) {
      vec4 lamp = texelFetch(uLampTex, ivec2(lampCell.x * lampMax + i, lampCell.y), 0);
      if (lamp.w <= 0.0) break;
      vec3 toLamp = lamp.xyz - lampAt;
      float d2 = dot(toLamp, toLamp);
      float edge = max(0.0, 1.0 - d2 / ${(L.range**2).toFixed(1)});
      float down = smoothstep(${L.cone[0].toFixed(3)}, ${L.cone[1].toFixed(3)}, toLamp.y * inversesqrt(d2));
      lampLight.color = uLampColor * (lamp.w * lampOpen * down * edge * edge / (d2 + ${L.soft.toFixed(1)}));
      lampLight.direction = normalize((viewMatrix * vec4(toLamp, 0.0)).xyz);
      RE_Direct(lampLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
}
#endif
`,Ye=class{perCell;patched=new Set;on=!1;uniforms;cols;rows;data;constructor(e,t){this.perCell=t;let r=L.range,i=L.cell,a=Math.min(...e.map(e=>e.x))-r,o=Math.max(...e.map(e=>e.x))+r,s=Math.min(...e.map(e=>e.z))-r,c=Math.max(...e.map(e=>e.z))+r;this.cols=e.length?Math.ceil((o-a)/i):1,this.rows=e.length?Math.ceil((c-s)/i):1,this.data=new Float32Array(this.cols*t*this.rows*4);for(let n=0;n<this.rows;n++)for(let o=0;o<this.cols;o++){let c=a+(o+.5)*i,l=s+(n+.5)*i;e.map(e=>({l:e,d:Math.hypot(Math.max(0,Math.abs(e.x-c)-i/2),Math.max(0,Math.abs(e.z-l)-i/2)),c:Math.hypot(e.x-c,e.z-l)})).filter(e=>e.d<r).sort((e,t)=>e.c-t.c).slice(0,t).forEach(({l:e},r)=>this.data.set([e.x,e.y,e.z,e.power],((n*this.cols+o)*t+r)*4))}let l=new ne(this.data,this.cols*t,this.rows,h,p);l.minFilter=l.magFilter=n,l.needsUpdate=!0,this.uniforms={uLampTex:{value:l},uLampRect:{value:new re(e.length?a:0,e.length?s:0,i,t)},uLampColor:{value:new f(0,0,0)}}}setColor(e){this.uniforms.uLampColor.value.copy(e),this.switch(e.r>0)}switch(e){if(e!==this.on){this.on=e;for(let t of this.patched)t.defines.GW_LAMPS=+!!e,t.needsUpdate=!0}}withOther(e){this.switch(!this.on),e(),this.switch(!this.on)}at(e){let t=this.uniforms.uLampRect.value,n=Math.floor((e.x-t.x)/t.z),r=Math.floor((e.z-t.y)/t.z);if(n<0||r<0||n>=this.cols||r>=this.rows||e.y<L.underground[0])return 0;let i=0;for(let t=0;t<this.perCell;t++){let a=((r*this.cols+n)*this.perCell+t)*4;if(this.data[a+3]<=0)break;let o=this.data[a]-e.x,s=this.data[a+1]-e.y,c=this.data[a+2]-e.z,l=o*o+s*s+c*c,u=Math.max(0,1-l/L.range**2);s>0&&(i+=this.data[a+3]*u*u/(l+L.soft))}return i}patch(e){if(this.patched.has(e))return;let t=e;if(!t.isMeshStandardMaterial&&!t.isMeshLambertMaterial&&!t.isMeshPhongMaterial)return;this.patched.add(e),e.addEventListener(`dispose`,()=>this.patched.delete(e));let n=e.onBeforeCompile,r=n!==Object.getPrototypeOf(e).onBeforeCompile;e.onBeforeCompile=(t,i)=>{r&&n.call(e,t,i),Object.assign(t.uniforms,this.uniforms),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#if GW_LAMPS\n${qe}#endif`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>\n${Je}`)},e.defines={...e.defines,GW_LAMPS:+!!this.on},e.needsUpdate=!0}patchAll(e){e.traverseVisible(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.patch(e)})}},Xe=[{cell:`plain`,rough:.85,metal:0,glow:0,drop:0},{cell:`metal`,rough:.45,metal:.5,glow:0,drop:0},{cell:`ac`,rough:.6,metal:0,glow:0,drop:0},{cell:`tin`,rough:.5,metal:.4,glow:0,drop:.28},{cell:`cloth`,rough:.95,metal:0,glow:0,drop:0},...Array.from({length:8},(e,t)=>({cell:`sign${t}`,rough:.5,metal:0,glow:1,drop:0}))],K=0,q=1,Ze=2,Qe=3,$e=4,et=5,J=0,Y=1,tt=9,nt=class{data=[];color=[];get count(){return this.color.length/4}};function rt(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var it=[[.84,.83,.8],[.62,.6,.57],[.5,.3,.24],[.8,.74,.62]],at=[[.16,.17,.18],[.5,.5,.5],[.3,.18,.13],[.2,.32,.36]],ot=[[.75,.2,.2],[.9,.85,.75],[.2,.35,.6],[.85,.65,.2],[.35,.55,.4],[.6,.35,.6]],st=[.62,.62,.6],ct=[.6,.62,.63];function lt(e,t,n,r){let[i,a,o,s,c,,l,u,d,f,p]=e;if(!p)return;let m=Math.hypot(s-a,c-o),h=l*u+1,g=rt(t),_=e=>e[Math.floor(g()*e.length)],v=n.spec,y=n.walls[i],b=it[(i.length+Math.round(h))%it.length],x=d?m/d:m,S=x/v.bay,C=l/v.floor,ee=i.startsWith(`facade_office`),w=i===`facade_shop_low`||i===`facade_arcade`;if(r(J,m/2,h-.06,m+.24,.12,-.3,.42,K,b),!d)return;if(i===`facade_office_band`){for(let e=0;e<u;e++){let t=(e?v.ribbon[1]:2.6)*C,n=(e?v.ribbon[0]:.4)*C;r(J,m/2,e*l+t,m+.3,.14,0,e?.4:.9,K,b),r(J,m/2,e*l+n-.1,m+.12,.1,0,.12,K,b);for(let i=0;i<=d*3;i++)r(Y,i*m/(d*3),e*l+n,.06,t-n,0,.07,q,ct)}for(let e=0;e<=d;e+=3)r(J,Math.min(Math.max(e*x,.2),m-.2),0,.4,h,0,.14,K,y);return}if(ee){for(let e=0;e<=d*2;e++)r(J,e*m/(d*2),0,.07,l*u,0,e%2?.07:.16,q,ct);for(let e=1;e<=u;e++)r(J,m/2,e*l-.04,m,.07,0,.1,q,ct),r(Y,m/2,(e-1)*l+(v.floor-v.spandrel)*C-.035,m,.07,0,.08,q,ct);p===2&&r(J,(Math.floor(d/2)+.5)*x,l-.35,Math.min(6.4,m),.18,0,1.6,q,[.8,.8,.8]);return}let T=g()<.45,E=_(at);for(let e=0;e<u;e++){let t=e*l;i===`facade_res_white`&&r(J,m/2,t+l-.22*C,m+.08,.22*C,0,.07,K,[.52,.5,.48]);for(let n=0;n<d;n++){let i=(f+n)%4,a=(n+.5)*x;if(w&&e===0){r(J,a-x/2+.1,0,.2,2.5*C,0,.09,K,y),n===d-1&&r(J,m-.1,0,.2,2.5*C,0,.09,K,y);let e=g()<.75;r(J,a,2.53*C,x-.14,.62*C,0,.16,e?et+Math.floor(g()*8):K,e?[1,1,1]:[.35,.36,.38]),p===2&&g()<.6&&r(J,a,2.5*C,x-.1,.05,.02,1.05,Qe,_([[.75,.76,.78],[.45,.6,.72],[.72,.42,.3],[.5,.62,.5]]));continue}if(i===v.balconyColumn&&!w){if(e===0){r(J,a,2.5*C,2*S,.12,0,p===2?.8:.15,K,b);continue}let n=[v.balcony[0]*S,v.balcony[1]*S],i=n[1]-n[0],o=v.balcony[2],s=p===2?1.15:.12;if(r(J,a,t-.12,i,.14,0,s,K,b),p<2)continue;if(T){r(J,a,t+o-.05,i,.06,s-.07,.06,q,E),r(J,a,t+.1,i,.04,s-.06,.04,q,E);for(let e of[-1,1]){r(J,a+e*(i/2-.03),t,.06,o,s-.07,.06,q,E),r(J,a+e*(i/2-.02),t+o-.05,.04,.05,0,s,q,E);for(let n=1;n<7;n++)r(Y,a+e*(i/2-.02),t,.02,o,n*s/7,.02,q,E)}let e=Math.round(i/.15);for(let n=1;n<e;n++)r(Y,a-i/2+n*i/e,t+.1,.02,o-.12,s-.05,.02,q,E)}else{r(J,a,t,i,o-.06,s-.1,.1,K,y);for(let e of[-1,1])r(J,a+e*(i/2-.05),t,.1,o-.06,0,s-.1,K,y);r(J,a,t+o-.06,i+.06,.06,s-.14,.18,K,b)}if(g()<.35){let e=2+Math.floor(g()*4);for(let n=0;n<e;n++){let e=.4+g()*.5;r(J,a-i/2+.45+n*.5,t+1.95-e,.36+g()*.1,e,s-.25,.02,g()<.2?$e:K,_(ot))}r(Y,a,t+1.95,i,.015,s-.25,.015,q,E)}continue}let[o,s,c,l]=[v.window[0]*S,v.window[1]*S,v.window[2]*C,v.window[3]*C],u=a-x/2+(o+s)/2;r(J,u,t+l+.08,s-o+.42,.09,0,p===2?.48:.15,K,b),r(J,u,t+c-.13,s-o+.2,.07,0,.12,K,b);for(let e of[-1,1])r(Y,u+e*((s-o)/2+.03),t+c,.06,l-c,0,.05,K,b);if(r(Y,u,t+l,s-o+.12,.06,0,.05,K,b),e>0&&p===2&&g()<.2){let e=u+(g()<.5?-.35:.35);r(J,e,t+.14,.82,.56,.08,.3,Ze,[1,1,1]),r(Y,e,t+.09,.7,.04,0,.4,q,[.4,.4,.4]),r(Y,e+.46,t-.8,.035,1.2,0,.035,K,[.85,.85,.82])}}}for(let e=1+Math.floor(g()*2);e<d;e+=3+Math.floor(g()*2))r(J,e*x,.1,.1,h-.6,.02,.1,K,st)}var ut=`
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
`,ft=class t{mesh;walls=[];data;color;anchor;size;finish;tint;eye={value:new S};range={value:[z.far,z.near]};last=new S(1/0,0,0);casters=0;static async load(e,n){let[i,a]=await Promise.all([k.json(P(`facades.json`)),k.texture(`map/textures/facade_kit_basecolor.jpg`)]);a.flipY=!1,a.colorSpace=r;let o=new j({name:`facade_kit`,map:a,emissive:0xffffff,emissiveIntensity:0});return new t(i.walls,e,o,n)}constructor(t,n,r,i){this.range.value=[i.far,i.near];let a=new nt;t.forEach((e,t)=>{let[,r,i,o,s,c,l,u]=e,d=Math.hypot(o-r,s-i),f=(o-r)/d,p=(s-i)/d,m=Math.atan2(p,f),h=[new nt,new nt];lt(e,t+1,n,(e,t,n,a,o,s,l,u,d)=>{let g=h[e];g.data.push(r+f*t,c+n,-(i+p*t),m,a,o,l,s,u),g.color.push(d[0]*255,d[1]*255,d[2]*255,e*255)});let g=h.map(e=>{let t=a.count;for(let t of e.data)a.data.push(t);for(let t of e.color)a.color.push(t);return[t,e.count]}),_=l*u+1;this.walls.push({x:(r+o)/2,y:c+_/2,z:-(i+s)/2,half:d/2,height:_,nx:p,nz:f,far:g[0],near:g[1]})}),this.data=Float32Array.from(a.data),this.color=Uint8Array.from(a.color);let o=new ae(1,1,1).translate(0,.5,.5),s=new e;s.setIndex(o.index);for(let e of[`position`,`normal`,`uv`])s.setAttribute(e,o.getAttribute(e));let c=this.capacity(),d=(e,t,n=!1)=>{let r=new l(e,t,n);return r.setUsage(u),r};this.anchor=d(new Float32Array(c*4),4),this.size=d(new Float32Array(c*4),4),this.finish=d(new Float32Array(c),1),this.tint=d(new Uint8Array(c*4),4,!0),s.setAttribute(`aAnchor`,this.anchor),s.setAttribute(`aSize`,this.size),s.setAttribute(`aFinish`,this.finish),s.setAttribute(`aTint`,this.tint),s.instanceCount=0;let f=Xe.map(e=>n.rects[e.cell]),p=e=>e.toFixed(5),m=`const vec4 CELL[${f.length}] = vec4[](${f.map(e=>`vec4(${e.map(p).join(`,`)})`).join(`,`)});
      const vec4 FINISH[${Xe.length}] = vec4[](${Xe.map(e=>`vec4(${p(e.rough)},${p(e.metal)},${p(e.glow)},${p(e.drop)})`).join(`,`)});\n`,h=e=>Object.assign(e.uniforms,{uEye:this.eye,uRange:this.range});r.onBeforeCompile=e=>{h(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ut}${m}varying vec4 vPart;\nvarying vec3 vFinish;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          vec4 cell = normal.z > 0.5 ? CELL[int(aFinish)] : CELL[0];
          vMapUv = mix(cell.xy, cell.zw, vec2(uv.x, 1.0 - uv.y));
          vFinish = FINISH[int(aFinish)].xyz * vec3(1.0, 1.0, step(0.5, normal.z));
          // undersides and the back corner by the wall get less sky
          vPart = vec4(pow(aTint.rgb, vec3(2.2)), normal.y < -0.5 ? 0.6 : 0.8 + 0.2 * position.z);`).replace(`#include <beginnormal_vertex>`,`${dt}\nvec3 objectNormal = wallFrame * normal;`).replace(`#include <begin_vertex>`,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vPart;
varying vec3 vFinish;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vPart.rgb * vPart.a * 1.12;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb * vFinish.z;`)},r.customProgramCacheKey=()=>`facade_kit`,this.mesh=new le(s,r),this.mesh.name=`facade_parts`,this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let g=new ce;g.onBeforeCompile=e=>{h(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ut}${m}`).replace(`#include <begin_vertex>`,dt)},g.customProgramCacheKey=()=>`facade_kit_depth`,this.mesh.customDepthMaterial=g;let _=0;this.mesh.onBeforeShadow=()=>{_=s.instanceCount,s.instanceCount=this.casters},this.mesh.onAfterShadow=()=>{s.instanceCount=_}}get total(){return this.color.length/4}distance(e,t,n,r){let i=t-e.x,a=r-e.z,o=i*e.nx+a*e.nz;if(o<-1.5)return 1/0;let s=Math.max(0,Math.abs(i*e.nz-a*e.nx)-e.half),c=Math.max(0,Math.abs(n-e.y)-e.height/2);return Math.hypot(o,s,c)}capacity(){let[e,t]=this.range.value,n=0;for(let r of this.walls)for(let i of[2,20]){let a=0;for(let n of this.walls){let o=this.distance(n,r.x+r.nx*8,i,r.z+r.nz*8);o<e&&(a+=n.far[1]),o<t&&(a+=n.near[1])}n=Math.max(n,a)}return Math.ceil(n*1.25)+1e3}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<z.refreshDistance**2)return this.eye.value.copy(e),!1;this.last.copy(e),this.eye.value.copy(e);let n=z.refreshDistance,[r,i]=this.range.value,a=this.finish.count,o=this.anchor.array,s=this.size.array,c=this.finish.array,l=this.tint.array,u=0,d=([e,t])=>{let n=Math.min(t,a-u);for(let t=0;t<n;t++,u++){let n=(e+t)*tt,r=this.data,i=u*4;o[i]=r[n],o[i+1]=r[n+1],o[i+2]=r[n+2],o[i+3]=r[n+3],s[i]=r[n+4],s[i+1]=r[n+5],s[i+2]=r[n+6],s[i+3]=r[n+7],c[u]=r[n+8];let a=(e+t)*4;l[i]=this.color[a],l[i+1]=this.color[a+1],l[i+2]=this.color[a+2],l[i+3]=this.color[a+3]}},f=this.walls.map(t=>this.distance(t,e.x,e.y,e.z));this.walls.forEach((e,t)=>f[t]<z.shadowDistance&&f[t]<r+n&&d(e.far)),this.casters=u,this.walls.forEach((e,t)=>f[t]>=z.shadowDistance&&f[t]<r+n&&d(e.far)),this.walls.forEach((e,t)=>f[t]<i+n&&d(e.near));for(let[e,t]of[[this.anchor,4],[this.size,4],[this.finish,1],[this.tint,4]])e.clearUpdateRanges(),e.addUpdateRange(0,u*t),e.needsUpdate=!0;return this.mesh.geometry.instanceCount=u,!0}},pt=[12.8,14.4],mt={value:0};function ht(){mt.value=performance.now()/1e3%3600}var gt=`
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
    diffuseColor.rgb *= 1.0 - plaster * (0.1 * smoothstep(0.65, 0.95, damp) + 0.22 * smoothstep(1.6 * damp + 0.2, 0.0, vSurf.y));`},vt=M.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`#ifdef SURF_WORN
    mapN = mix(mapN, texture2D(uWornNormal, vSurf.xz / WORN_TILE).xyz * 2.0 - 1.0, surfWorn);
  #endif
  mapN.xy = mapN.xy * normalScale + surfBump;`),yt=`
  vec2 wp = vSurf.xz;
  vec3 w1 = texture2D(uRipple, wp / RIPPLE_A + uTime * vec2(0.021, 0.013)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(uRipple, wp.yx / RIPPLE_B - uTime * vec2(0.011, 0.017)).xyz * 2.0 - 1.0;
  vec2 slope = (w1.xy + w2.yx) * RIPPLE_STRENGTH;
  normal = normalize((viewMatrix * vec4(normalize(vec3(slope.x, 1.0, slope.y)), 0.0)).xyz);
`,bt=e=>`vec2(${e.map(e=>e.toFixed(4)).join(`, `)})`,xt=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`;function St(e,t,n,r){let i=!!n.mask&&(t===`road`||t===`pave`||t===`soil`),a=!!r&&t===`road`,o=!!n.detail&&t===`facade`;e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNoise:{value:n.noise},uTone:{value:R.tone[t]}});let s=``;if(i&&(s+=`#define SURF_MASK
`,Object.assign(e.uniforms,{uGroundMask:{value:n.mask},uGroundRect:{value:n.rect}})),a&&(s+=`#define SURF_WORN
`,Object.assign(e.uniforms,{uWornMap:{value:r.map},uWornNormal:{value:r.normal}})),o&&(s+=`#define SURF_DETAIL\n#define FACADE_M ${bt(pt)}\n#define DETAIL_TILE ${z.detailTile.toFixed(2)}\n#define DETAIL_NORMAL ${z.detailNormal.toFixed(2)}\n`,e.uniforms.uDetail={value:n.detail}),s+=`#define WORN_TILE ${R.wornTile.toFixed(2)}\n#define WORN_SHARE ${bt(R.wornShare)}\n#define WEAR ${bt(R.wear)}\n#define DEFAULT_AGE ${R.defaultAge.toFixed(2)}\n#define DUST ${xt(R.dust)}\n#define DRY ${xt(R.dryGrass)}\n`,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 surfPos = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          surfPos = batchingMatrix * surfPos;
        #endif
        vSurf = (modelMatrix * surfPos).xyz;`),t===`water`){e.uniforms.uRipple={value:n.ripple},e.uniforms.uTime=mt;let t=R.water;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
roughnessFactor = clamp(roughnessFactor + surfRough, 0.05, 1.0);`),(a||o)&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,vt))},e.customProgramCacheKey=()=>`surf_${t}_${+!!i}${a||o?1:0}`}var Ct=128,wt=.65,X=new Float32Array(512),Tt=new ne(X,Ct,1,h,p);Tt.needsUpdate=!0;var Z={uBroken:{value:Tt},uBrokenCount:{value:0}},Et=0;function Dt(e){for(let t=0;t<Z.uBrokenCount.value;t++){let n=X[t*4+3]*.75;if((e.x-X[t*4])**2+(e.y-X[t*4+1])**2+(e.z-X[t*4+2])**2<n*n)return!0}return!1}function Ot(e,t=wt){X.set([e.x,e.y,e.z,t],Et*4),Et=(Et+1)%Ct,Z.uBrokenCount.value=Math.min(Ct,Z.uBrokenCount.value+1),Tt.needsUpdate=!0}function kt(e,t){for(let n=0;n<Z.uBrokenCount.value;n++)(e.x-X[n*4])**2+(e.y-X[n*4+1])**2+(e.z-X[n*4+2])**2<t*t&&(X[n*4+3]=0);Tt.needsUpdate=!0}function At(){X.fill(0),Et=0,Z.uBrokenCount.value=0,Tt.needsUpdate=!0}function jt(e,t,n=`true`){let r=e.customProgramCacheKey(),i=e.onBeforeCompile;e.onBeforeCompile=(r,a)=>{i.call(e,r,a),Object.assign(r.uniforms,Z),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${r}|glass_${+!!t}_${n.length}`}var Mt={value:0};function Nt(){Mt.value=performance.now()/1e3%3600}var Pt=6,Ft=.25;function It(e){e.onBeforeCompile=e=>{e.uniforms.uTime=Mt;let t=`vec2(floor(uTime / ${Pt.toFixed(1)}) * ${Ft}, 0.0)`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          diffuseColor *= texture2D(map, vMapUv + ${t});
        #endif`).replace(`#include <emissivemap_fragment>`,`#ifdef USE_EMISSIVEMAP
          totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv + ${t}).rgb;
        #endif`)},e.customProgramCacheKey=()=>`screenCycle`}function Lt(e,t){e.onBeforeCompile=e=>{e.uniforms.uTime=Mt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        totalEmissiveRadiance *= fairyBlink(vBlinkPos, ${t.toFixed(1)}, uTime);`)},e.customProgramCacheKey=()=>`fairy${t}`}var Rt=`
  vec4 propPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    propPos = batchingMatrix * propPos;
  #endif
  #ifdef USE_INSTANCING
    propPos = instanceMatrix * propPos;
  #endif
  propPos = modelMatrix * propPos;`,zt=.24,Bt=[.06,.25],Vt=(e,t)=>Math.abs(e-Bt[0])<.02&&Math.abs(t-Bt[1])<.05;function Ht(e,t){e.onBeforeCompile=e=>{e.uniforms.uNoise={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;
varying vec3 vProp;
varying float vBurnt;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vFinish = uv;
        vBurnt = 0.0;
        #ifdef USE_BATCHING_COLOR
          if (abs(uv.x - ${zt.toFixed(2)}) > 0.02) vColor = vec4(color.rgb, 1.0);
          // a black instance colour marks a burnt-out wreck (PropField.burn)
          if (getBatchingColor(getIndirectIndex(gl_DrawID)).r < 0.001) {
            vBurnt = 1.0;
            vColor = vec4(color.rgb * 0.05 + vec3(0.014, 0.01, 0.008), 1.0);
          }
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${Rt}\nvProp = propPos.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vFinish;
        varying vec3 vProp;
        varying float vBurnt;
        uniform sampler2D uNoise;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float propFine = texture2D(uNoise, vec2(vProp.x + vProp.z, vProp.y * 1.7) / 1.9).g;
        float propWide = texture2D(uNoise, vec2(vProp.x - vProp.z, vProp.y) / 7.3).r;
        float propDirt = 0.55 * smoothstep(0.55, 0.0, vProp.y) * (0.35 + 0.65 * propFine) + 0.22 * smoothstep(0.6, 1.0, propWide * 0.6 + propFine * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.94 + 0.1 * propFine), vec3(${R.dust.map(e=>e.toFixed(3)).join(`, `)}), propDirt * 0.6);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = max(clamp(vFinish.x + 0.5 * propDirt + 0.08 * propFine, 0.05, 1.0), vBurnt * 0.92);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y * (1.0 - 0.6 * propDirt) * (1.0 - vBurnt);`)},e.customProgramCacheKey=()=>`prop_finish`,jt(e,!1,`abs(vFinish.x - ${Bt[0]}) < 0.02 && abs(vFinish.y - ${Bt[1]}) < 0.05`)}function Ut(e,t=null){let n=V.foliage;e.onBeforeCompile=e=>{e.uniforms.uTime=Mt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        reflectedLight.indirectDiffuse *= ${n.skyShare.toFixed(2)};`)},e.customProgramCacheKey=()=>`prop_foliage_${t?t.join(`_`):``}`}var Wt=2,Gt=`grass`,Kt=[`paving`,`asphalt`,`water`,`sidewalk`];function Q(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function qt(e){let[t,n]=V.grass.size,[r,i,a,o]=e,s=[],c=[],l=[],u=[],d=[];for(let e=0;e<Wt;e++){let f=e/Wt*Math.PI,p=Math.cos(f)*t/2,m=Math.sin(f)*t/2,h=s.length/3;s.push(-p,0,-m,p,0,m,p,n,m,-p,n,-m),c.push(r,o,a,o,a,i,r,i);for(let e=0;e<4;e++)l.push(0,1,0);u.push(.7,.7,.65,.7,.7,.65,1,1,.95,1,1,.95),d.push(h,h+1,h+2,h,h+2,h+3)}let f=new D;return f.setAttribute(`position`,new O(new Float32Array(s),3)),f.setAttribute(`normal`,new O(new Float32Array(l),3)),f.setAttribute(`uv`,new O(new Float32Array(c),2)),f.setAttribute(`color`,new O(new Float32Array(u),3)),f.setIndex(d),f}var Jt=class{radius;mesh;west;north;w;d;height;last=new S(1/0,0,0);dirty=!1;constructor(e,t,n,r){this.radius=r;let{cell:i,density:a}=V.grass,o=e.playArea;this.west=o.minE,this.north=-o.maxN,this.w=Math.ceil((o.maxE-o.minE)/i),this.d=Math.ceil((o.maxN-o.minN)/i),this.height=new Float32Array(this.w*this.d).fill(NaN);let s=t.clone();s.name=`grass_tufts`,Ut(s,[r*.65,r]);let c=Math.ceil(Math.PI*r*r*a*1.1);this.mesh=new ee(qt(n),s,c),this.mesh.name=`grass_tufts`,this.mesh.count=0,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}addGround(e){let t=e=>e.isMesh?e.material.name.replace(/\.\d+$/,``):``;e.updateMatrixWorld(!0);let n=[];e.traverse(e=>void(t(e)===Gt&&n.push(e))),e.traverse(e=>void(Kt.includes(t(e))&&n.push(e)));for(let e of n)this.raster(e,t(e)===Gt);this.dirty=!0}raster(e,t){let{cell:n}=V.grass,r=e.geometry.getAttribute(`position`),i=e.geometry.index,a=i?i.count:r.count,o=[new S,new S,new S];for(let s=0;s<a;s+=3){for(let t=0;t<3;t++)o[t].fromBufferAttribute(r,i?i.getX(s+t):s+t).applyMatrix4(e.matrixWorld);let a=o[0].y;if(Math.abs(o[1].y-a)>.05||Math.abs(o[2].y-a)>.05||a<-.2||a>1)continue;let[c,l,u,d,f,p]=o.flatMap(e=>[(e.x-this.west)/n-.5,(e.z-this.north)/n-.5]),m=(u-c)*(p-l)-(f-c)*(d-l);if(Math.abs(m)<1e-6)continue;let h=Math.max(0,Math.ceil(Math.min(c,u,f))),g=Math.min(this.w-1,Math.floor(Math.max(c,u,f))),_=Math.max(0,Math.ceil(Math.min(l,d,p))),v=Math.min(this.d-1,Math.floor(Math.max(l,d,p)));for(let e=_;e<=v;e++)for(let n=h;n<=g;n++){let r=((u-c)*(e-l)-(n-c)*(d-l))/m,i=((f-u)*(e-d)-(n-u)*(p-d))/m,o=((c-f)*(e-p)-(n-f)*(l-p))/m;if(r<0||i<0||o<0)continue;let s=e*this.w+n;t?this.height[s]=a:a>this.height[s]-.02&&(this.height[s]=NaN)}}}update(e){let t=V.grass;if(!this.dirty&&e.distanceToSquared(this.last)<t.refreshDistance**2)return;this.dirty=!1,this.last.copy(e);let n=new A,r=this.radius+t.refreshDistance,i=t.density*t.cell*t.cell,a=(e.x-this.west)/t.cell,o=(e.z-this.north)/t.cell,s=r/t.cell,c=0,l=this.mesh.instanceMatrix.count;for(let e=Math.max(0,Math.floor(o-s));e<=Math.min(this.d-1,o+s);e++)for(let r=Math.max(0,Math.floor(a-s));r<=Math.min(this.w-1,a+s);r++){let u=this.height[e*this.w+r];if(Number.isNaN(u)||(r-a)**2+(e-o)**2>s*s||c>=l)continue;let d=.35+1.3*Q(r>>3,e>>3,9);if(Q(r,e,1)>i*d)continue;let f=.6+.8*Q(r,e,2),p=Q(r,e,3)*Math.PI,m=Math.cos(p)*f,h=Math.sin(p)*f;n.set(m,0,h,this.west+(r+Q(r,e,4))*t.cell,0,f,0,u,-h,0,m,this.north+(e+Q(r,e,5))*t.cell,0,0,0,1),this.mesh.setMatrixAt(c++,n)}this.mesh.count=c,this.mesh.visible=c>0,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,c*16),this.mesh.instanceMatrix.needsUpdate=!0}},Yt={xmas_red:0,xmas_gold:0,xmas_white:0,xmas_green:1,xmas_blue:1},Xt=class e{base=new Map;nightEmissive=new Set;facadeKit;leafRects;zoneCache=new Map;surfaceHooks=new Map;static async load(t,n,i=V.anisotropy,a=!0){let o=new e,s=await k.json(`map/textures/materials.json`);o.facadeKit=s.facade_kit,o.leafRects=s.foliage.rects;let l=Math.min(i,t.capabilities.getMaxAnisotropy()),u=(e,t)=>k.texture(`map/textures/${e}`).then(e=>(e.flipY=!1,e.wrapS=e.wrapT=c,e.colorSpace=t?r:``,e.anisotropy=l,e)),d=n.playArea,[f,p,m,h]=await Promise.all([u(`ground_noise.png`,!1),u(`water_ripple.png`,!1),a?u(`ground_mask.png`,!1):null,a?u(`plaster_detail.png`,!1):null]);m&&(m.wrapS=m.wrapT=b);let g={noise:f,ripple:p,mask:m,detail:h,rect:[d.minE,d.minN,d.maxE-d.minE,d.maxN-d.minN]};return await Promise.all(Object.entries(s).map(async([e,t])=>{let n=new j({name:e,vertexColors:!!t.vertexColors});if(t.cutout)n.map=await u(`${e}_basecolor.png`,!0),n.map.wrapS=n.map.wrapT=b,n.roughness=t.rough??.7,n.alphaTest=V.foliage.alphaTest,n.side=2,Ut(n);else if(t.flat)n.color.setRGB(...t.color??[.8,.8,.8],r),n.roughness=t.rough??.7,n.metalness=t.metal??0,t.finish&&Ht(n,f),t.emissive&&(n.emissive.setRGB(...t.emissive,r),n.emissiveIntensity=t.emissiveStrength??1),t.alpha!==void 0&&(n.side=2,n.transparent=!0,n.opacity=t.alpha,n.depthWrite=!1);else{let[r,i,a]=await Promise.all([u(`${e}_basecolor.jpg`,!0),u(`${e}_orm.jpg`,!1),u(`${e}_normal.jpg`,!1)]);if(n.map=r,n.roughnessMap=i,n.metalnessMap=i,n.roughness=1,n.metalness=1,n.normalMap=a,t.repeat)for(let e of[r,i,a])e.repeat.setScalar(t.repeat);t.surface&&t.surface!==`facade`&&(n.metalnessMap=null,n.metalness=0),t.maps?.includes(`emissive`)&&(n.emissiveMap=await u(`${e}_emissive.jpg`,!0),n.emissive.set(0xffffff),n.emissiveIntensity=0,o.nightEmissive.add(n))}e===`invisible`&&(n.visible=!1);let i=R.overlayOffset[e];i&&(n.polygonOffset=!0,n.polygonOffsetFactor=i/4,n.polygonOffsetUnits=i);let s=ge.materials[e]===`glass`&&!t.emissive;if(s&&!t.surface){let r=e=>jt(e,t.alpha!==void 0);o.surfaceHooks.set(e,r),r(n)}if(t.surface){let r=t.surface,i=t.worn&&a?{map:await u(`${t.worn}_basecolor.jpg`,!0),normal:await u(`${t.worn}_normal.jpg`,!1)}:null,c=e=>{St(e,r,g,i),s&&jt(e,!1)};o.surfaceHooks.set(e,c),c(n)}e===`mtsscreen`&&(o.surfaceHooks.set(e,It),It(n));let c=Yt[e];if(c!==void 0&&t.emissive){let t=e=>Lt(e,c);o.surfaceHooks.set(e,t),t(n)}o.base.set(e,n)})),o}get(e){let t=this.base.get(e.replace(/\.\d+$/,``));if(!t)throw Error(`material ${e} not in materials.json`);return t}forZone(e,t,n){if(!n||e.startsWith(`water`))return this.get(e);let r=`${t}|${e}`,i=this.zoneCache.get(r);if(!i){let t=this.get(e);i=t.clone(),this.surfaceHooks.get(t.name)?.(i),i.aoMap=n,i.aoMapIntensity=V.aoIntensity,this.nightEmissive.has(t)&&this.nightEmissive.add(i),this.zoneCache.set(r,i)}return i}lampStrength=new Map;setNight(e){for(let t of[`gate_led`,`lamp_glow`,`xmas_red`,`xmas_green`,`xmas_gold`,`xmas_blue`,`xmas_white`]){let n=this.base.get(t);n&&(this.lampStrength.has(t)||this.lampStrength.set(t,n.emissiveIntensity),n.emissiveIntensity=this.lampStrength.get(t)*E.clamp(e/V.nightWindowStrength,V.lampDay,1))}for(let t of this.nightEmissive)t.emissiveIntensity=e}},Zt=new o,Qt=new S,$t=new S(0,1,0),en=new f;function tn(e){for(let[t,n]of Object.entries(e.attributes)){if(n.array instanceof Float32Array&&!n.isInterleavedBufferAttribute)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=n.getComponent(e,t);e.setAttribute(t,new O(r,n.itemSize))}return e}function nn(e,t){let n=new Map;e.updateMatrixWorld(!0);for(let r of e.children){let e=[];r.traverse(n=>{let r=n;if(!r.isMesh)return;let i=tn(r.geometry.clone());i.applyMatrix4(r.matrixWorld),i.getAttribute(`color_1`)&&(i.setAttribute(`color`,i.getAttribute(`color_1`)),i.deleteAttribute(`color_1`)),e.push({geometry:i,material:t.get(r.material.name)})}),n.set(r.name,e)}return n}function rn(e){if(!e.index){let t=e.attributes.position.count,n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new O(n,1))}return e}var an=e=>Object.entries(e.attributes).map(([e,t])=>`${e}${t.itemSize}`).sort().join(`,`),on=e=>e.alphaTest>0;function sn(e,t){let n=e.filter(e=>on(e.material)===t).map(({geometry:e})=>{let n=new D;return n.setAttribute(`position`,e.getAttribute(`position`)),t&&n.setAttribute(`uv`,e.getAttribute(`uv`)),n.setIndex(rn(e).index),n});return n.length?te(n):null}var $=new se,cn=new A,ln=new A,un=new S,dn=new S,fn=new S,pn=new S,mn=class{group=new _;placements=[];byName=new Map;paintOf=new Map;last=new S(1/0,0,0);cullScale=1;shadowRange=B.defaultMaxFar+V.propShadow.margin;constructor(e,t,n){this.group.name=`props`;let i=new Map,a=[];for(let[r,o]of Object.entries(e.props??{})){let e=ye[r];if(!e)continue;let s=n[r]??{levels:[r],distances:[0],cull:1/0,tris:[],authored:!1},c=e.cull!==`small`,l=new Map;s.levels.forEach((e,n)=>{let r=new Map;for(let n of t.get(e)??[])r.set(n.material,[...r.get(n.material)??[],rn(n.geometry)]);for(let[e,t]of r){let r=t.length===1?t[0]:te(t);if(!r)continue;let a=`${e.uuid}|${an(r)}|${c}`;i.has(a)||i.set(a,{key:a,material:e,cast:c,geos:[]}),i.get(a).geos.push(r);let o=l.get(a)??s.levels.map(()=>null);o[n]=r,l.set(a,o)}});let u=[];if(c){let e=Math.min(1,s.levels.length-1),n=r.startsWith(`tree_`)?e:s.levels.length-1;for(let r of[!1,!0]){let i=[e,n].map(e=>sn(t.get(s.levels[e])??[],r));i[0]&&i[1]&&u.push({leafy:r,geos:[i[0],n===e?i[0]:i[1]]})}}a.push({name:r,chain:s,list:o,batches:l,shadows:u})}let o=new Map,s=new Map;for(let e of i.values()){let t=a.reduce((t,n)=>t+(n.batches.has(e.key)?n.list.length:0),0),n=e.geos.reduce((e,t)=>e+t.attributes.position.count,0),r=e.geos.reduce((e,t)=>e+t.index.count,0),i=new C(t,n,r,e.material);i.name=`props_${e.material.name}${e.cast?``:`_small`}`,i.castShadow=!1,i.receiveShadow=!0,i.sortObjects=!1;for(let t of e.geos)s.set(t,i.addGeometry(t));o.set(e.key,i),this.group.add(i)}let c=[!1,!0].map(e=>{let n=a.flatMap(t=>t.shadows.filter(t=>t.leafy===e).map(e=>({n:t.list.length,geos:new Set(e.geos)})));if(!n.length)return null;let r=n.flatMap(e=>[...e.geos]),i=[...t.values()].flat().find(e=>on(e.material))?.material,o=new C(n.reduce((e,t)=>e+t.n,0),r.reduce((e,t)=>e+t.attributes.position.count,0),r.reduce((e,t)=>e+t.index.count,0),e?i:He);o.name=`props_shadow_${e?`leaves`:`solid`}`,o.layers.set(3),o.castShadow=!0,o.sortObjects=!1;for(let e of r)s.set(e,o.addGeometry(e));return this.group.add(o),o}),l=new A;for(let{name:e,chain:t,list:n,batches:i,shadows:u}of a){let a=V.paint[e];for(let[d,[f,p,m,h,g]]of n.entries()){l.compose(new S(f,m,-p),Zt.setFromAxisAngle($t,h),Qt.set(g,g,g));let n=[];for(let[e,t]of i){let i=o.get(e),c=t.map(e=>e?s.get(e):-1),u=c.find(e=>e>=0),f=i.addInstance(u);i.setMatrixAt(f,l),i.setVisibleAt(f,!1),a&&i.material.name===`props_atlas`&&i.setColorAt(f,en.setRGB(...a[d*7%a.length],r)),n.push({mesh:i,inst:f,geo:c})}let _=u.map(e=>{let t=c[+!!e.leafy],n=[s.get(e.geos[0]),s.get(e.geos[1])],r=t.addInstance(n[0]);return t.setMatrixAt(r,l),t.setVisibleAt(r,!1),{mesh:t,inst:r,geo:n}}),v={pos:new S(f,m,-p),near:t.distances,cull:t.cull,level:-2,entries:n,shadows:_,shadowLevel:-1};this.placements.push(v),this.byName.has(e)||this.byName.set(e,[]),this.byName.get(e)[d]=v}}}raycast(e,t,n){let r=n,i=!1,a=!1,o=new S;for(let n of this.placements){let s=n.pos.x-e.x,c=n.pos.z-e.z;if(!(s*s+c*c>90))for(let s of n.entries){if(on(s.mesh.material)||s.geo[0]<0)continue;s.mesh.getMatrixAt(s.inst,cn),$.origin.copy(e),$.direction.copy(t),$.applyMatrix4(ln.copy(cn).invert());let n=$.direction.length(),{start:c,count:l}=s.mesh.getGeometryRangeAt(s.geo[0]),u=s.mesh.geometry.index,d=s.mesh.geometry.getAttribute(`position`);for(let e=c;e<c+l;e+=3){if(un.fromBufferAttribute(d,u.getX(e)),dn.fromBufferAttribute(d,u.getX(e+1)),fn.fromBufferAttribute(d,u.getX(e+2)),!$.intersectTriangle(un,dn,fn,!1,pn))continue;let t=pn.distanceTo($.origin)/n;if(t>=r)continue;r=t,i=!0;let c=s.mesh.geometry.getAttribute(`uv`);a=s.mesh.material.name===`props_atlas`&&!!c&&Vt(c.getX(u.getX(e)),c.getY(u.getX(e))),o.copy(dn.sub(un).cross(fn.sub(un))).transformDirection(cn)}}}return i?(o.dot(t)>0&&o.negate(),{point:e.clone().addScaledVector(t,r),normal:o,glass:a}):null}burn(e,t,n){let r=this.byName.get(e)?.[t];if(r){for(let e of r.entries){let t=e.mesh.material.name;if(t===`lamp_glow`&&(e.off=n),t===`props_atlas`){if(n&&!this.paintOf.has(e)){let t=new f(1,1,1);e.mesh._colorsTexture&&e.mesh.getColorAt(e.inst,t),this.paintOf.set(e,t),e.mesh.setColorAt(e.inst,en.setRGB(0,0,0))}else!n&&this.paintOf.has(e)&&(e.mesh.setColorAt(e.inst,this.paintOf.get(e)),this.paintOf.delete(e))}}for(let e of r.entries)e.mesh.setVisibleAt(e.inst,!e.off&&r.level>=0&&e.geo[r.level]>=0)}}get instanceCount(){return this.placements.length}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<V.propRefreshDistance**2)return!1;this.last.copy(e);for(let t of this.placements){let n=t.pos.distanceTo(e),r=-1;if(n<t.cull*this.cullScale){for(let e=t.near.length-1;e>=0;e--)if(n>=t.near[e]){r=e;break}}let i=n>this.shadowRange?-1:n<V.propShadow.near?0:1;if(i!==t.shadowLevel){t.shadowLevel=i;for(let e of t.shadows)i!==-1&&e.mesh.setGeometryIdAt(e.inst,e.geo[i]),e.mesh.setVisibleAt(e.inst,i>=0)}if(r!==t.level){t.level=r;for(let e of t.entries){let t=r>=0?e.geo[r]:-1;t>=0&&e.mesh.setGeometryIdAt(e.inst,t),e.mesh.setVisibleAt(e.inst,t>=0&&!e.off)}}}return!0}},hn=class{scene;renderer;lib;meta;sun=new i;hemi=new v;lamps=null;preset=`golden`;onApply;onEnvironment;shareEnvironment(e){this.onEnvironment=e,this.scene.environment&&e(this.scene.environment,this.scene.environmentIntensity)}sky=new fe;cameraFar=1/0;onParticleLight;shareParticleLight(e){this.onParticleLight=e,this.applyLamps()}constructor(e,t,n,r){this.scene=e,this.renderer=t,this.lib=n,this.meta=r;let i=V.shadow;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(i.mapSize,i.mapSize);let a=this.sun.shadow.camera;a.left=a.bottom=-i.halfExtent,a.right=a.top=i.halfExtent,a.near=1,a.far=i.far,this.sun.shadow.bias=i.bias,this.sun.shadow.normalBias=i.normalBias,this.sun.shadow.camera.layers.enable(3),e.add(this.sun,this.sun.target,this.hemi,this.sky.mesh)}cascades=null;useCascades(e,t){this.cascades?.dispose(),this.cascades=null,this.sun.visible=!t,t?(this.cascades=new Ke(this.scene,e,t,this.sunDir(),e=>this.lamps?.patch(e)),this.apply(this.preset)):(this.sun.visible=!0,this.sun.castShadow=!1)}prepare(){this.cascades?this.cascades.prepare(this.scene):this.lamps?.patchAll(this.scene)}update(){this.cascades||this.prepare(),this.cascades?.update(this.scene)}useLamps(e){let t=[];for(let[e,n]of Object.entries(L.props))for(let[r,i,a,o]of this.meta.props?.[e]??[])t.push({x:r+Math.cos(o)*n.arm,y:a+n.height,z:-(i+Math.sin(o)*n.arm),power:n.power});for(let[e,n,r,i]of this.meta.plazaLamps??[])t.push({x:e,y:r,z:-n,power:i});t.length&&(this.lamps=new Ye(t,e)),this.applyLamps()}applyLamps(){let e=N[this.preset],t=new f().setRGB(...e.lamps.color,r).multiplyScalar(e.lamps.intensity);this.lamps?.setColor(t);let n=new f(...e.sky.lightTint).multiplyScalar(e.sky.environment),i=new f().setRGB(...e.sun.color,r).multiplyScalar(e.sun.intensity/Math.PI);this.onParticleLight?.(this.sunDir(),i,n,t.multiplyScalar(1/Math.PI))}warmOther(e){this.lamps?.withOther(e),ue(this.renderer,this.preset===`golden`?`night`:`golden`).then(e=>this.renderer.initTexture(e.dome),()=>void 0)}lampAt(e){return this.lamps?.at(e)??0}patchLamps(e){this.lamps?.patchAll(e)}sunDir(e=new S){let t=N[this.preset],n=t.sun.azimuthDeg*Math.PI/180,r=t.sun.elevationDeg*Math.PI/180;return e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}focus(e){let t=this.sunDir();this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(t,V.shadow.far/2),this.sun.target.updateMatrixWorld()}async applySky(e,t=N[e]){let n=await ue(this.renderer,e);if(this.preset!==e)return;let i=new f(...t.sky.tint).multiplyScalar(t.sky.background),a=n.horizon.clone().multiply(i);this.scene.fog.color.copy(a),this.scene.background=a;let o=new f().setRGB(...t.sun.color,r).multiplyScalar(t.sun.intensity*I.sunDiscStrength);this.sky.set(n,i,a,this.sunDir(),o),this.scene.environment=n.environment,this.scene.environmentIntensity=t.sky.environment,this.onEnvironment?.(n.environment,t.sky.environment),this.onApply?.()}apply(e){this.preset=e;let t=N[e],n=e=>new f().setRGB(...e,r);this.sun.color=n(t.sun.color),this.sun.intensity=t.sun.intensity,this.cascades?.setLight(this.sun.color,t.sun.intensity,this.sunDir()),this.hemi.color=n(t.hemi.sky),this.hemi.groundColor=n(t.hemi.ground),this.hemi.intensity=t.hemi.intensity;let i=n(t.sky.horizon);return this.scene.background=i.clone().lerp(n(t.sky.top),.35),this.scene.fog=new m(n(t.fog.color),t.fog.near,Math.min(t.fog.far,this.cameraFar*I.fogFarFraction)),this.applySky(e,t),this.renderer.toneMappingExposure=t.exposure,this.lib.setNight(t.emissive*V.nightWindowStrength),this.applyLamps(),this.focus(this.sun.target.position),this.onApply?.(),t}};function gn(e,t){let n=k.manifest.priority.spawnRadius,r=e=>Math.hypot(Math.max(e.minE-t[0],0,t[0]-e.maxE),Math.max(e.minN-t[1],0,t[1]-e.maxN)),i=[...e.zones].sort((e,t)=>r(e)-r(t));return{critical:i.filter((e,t)=>t===0||r(e)<=n).map(e=>e.name),rest:[...i.filter((e,t)=>!(t===0||r(e)<=n)).map(e=>e.name),`skyline`]}}async function _n(e,t,n,r={}){let i=await k.init(t),a=r.focus??[n.spawns.A[0].p[0],n.spawns.A[0].p[1]],o=r.onStage??(()=>void 0),s=new _;s.name=`environment`;let{critical:c,rest:l}=gn(n,a),u=[...n.zones.map(e=>e.name),`skyline`],d=new Set,p=[],m=null,h=0,g={colour:new f,intensity:0},v=()=>{if(!m||h===0)return;let e=performance.now();if(e>=h){m.emissive.copy(g.colour),m.emissiveIntensity=g.intensity,h=0;return}let t=e/1e3,{hz:n,peak:r}=he.lightShow;m.emissive.setHSL(t*n%1,1,.55),m.emissiveIntensity=g.intensity*(1+(r-1)*(.5+.5*Math.sin(t*Math.PI*2*n*4)))},y=[],b=new be(t),x=[],C=r.quality?.zoneFarDistance??me.farDistance,ee=r.quality?.skylineImpostorDistance??me.skylineImpostorDistance,T=k.has(P(`pvs.json`))?await k.json(P(`pvs.json`)):null,E=e=>T?T.zones.indexOf(e):-1,D=null,te=e=>{let t=new _;t.name=`skyline`;let n=new w().setFromObject(e),r=me.skylineBlock,i=[];for(let e=Math.floor(n.min.x/r)*r;e<n.max.x;e+=r)for(let t=Math.floor(n.min.z/r)*r;t<n.max.z;t+=r)i.push({box:new w(new S(e,n.min.y,t),new S(e+r,n.max.y,t+r)),keep:(n,i)=>n>=e&&n<e+r&&i>=t&&i<t+r});let a=new Map,o=[];i.forEach((t,n)=>{for(let[r,i]of De(e,t.keep))for(let e of i){let t=`${r.uuid}|${Oe(e)}`;a.has(t)||a.set(t,{material:r,items:[]}),a.get(t).items.push({block:n,geo:e})}let r=Ee(e,{reader:b,keep:t.keep});r&&o.push({block:n,geo:r})});let s=new Set([...o.map(e=>e.block),...[...a.values()].flatMap(e=>e.items.map(e=>e.block))]),c=new Map;for(let e of s){let t={box:i[e].box,near:[],far:null,state:-1};c.set(e,t),x.push(t)}for(let{material:e,items:n}of a.values()){let{mesh:r,ids:i}=ke(n.map(e=>e.geo),e,`skyline_${e.name}`);n.forEach((e,t)=>c.get(e.block).near.push({mesh:r,id:i[t]})),t.add(r)}if(o.length){let{mesh:e,ids:n}=ke(o.map(e=>e.geo),H,`skyline_far`);o.forEach((t,r)=>c.get(t.block).far={mesh:e,id:n[r]}),t.add(e)}return t.traverse(e=>{e.castShadow=!1,e.receiveShadow=!0}),D=t,t},ne=new S,re=e=>{let t=-1;if(T){let n=Math.floor((e.x-T.minE)/T.cell),r=Math.floor((-e.z-T.minN)/T.cell);if(n>=0&&n<T.cols&&r>=0&&r<T.rows){let i=r*T.cols+n;t=e.y<T.undergroundBelow&&T.under[i]?T.under[i]:T.cells[i]}}let n=e=>e<0||!!(t&1<<e);for(let t of y){let r=n(t.bit),i=t.box.distanceToPoint(ne.set(e.x,Math.min(Math.max(e.y,t.box.min.y),t.box.max.y),e.z)),a=!!t.far&&i>C,o=r&&ae!==`photoreal`;t.full.visible=o&&!a,t.far&&(t.far.visible=o&&a)}O&&(O.visible=n(E(`gate`))),D&&(D.visible=ae===`osm`&&n(E(`skyline`)));for(let t of x){let n=+(t.box.distanceToPoint(e)<ee);if(n!==t.state){t.state=n;for(let e of t.near)e.mesh.setVisibleAt(e.id,n===1);t.far&&t.far.mesh.setVisibleAt(t.far.id,n===0)}}},O=null,ae=`osm`,oe=()=>p.forEach(e=>e());o(`Materials`),k.prefetch([...c.map(e=>P(`${e}.glb`)),P(`gate.glb`),`map/props.glb`]);let A=await Xt.load(t,n,r.quality?.anisotropy,r.quality?.surfaceDetail);A.nightEmissive.add(H);let se=r.quality?.grassDistance??0,j=se>0?new Jt(n,A.get(`foliage`),A.leafRects.grass,se):null,ce=async e=>{let t=P(`ao/ao_${e}.jpg`),[r,i]=await Promise.all([k.gltf(P(`${e}.glb`)),k.has(t)?k.texture(t):null]),a={scene:r.scene.clone(!0)};if(i&&(i.flipY=!1,i.channel=1,i.colorSpace=``),a.scene.traverse(t=>{let n=t;n.isMesh&&(n.material=A.forZone(n.material.name,e,i),n.matrixAutoUpdate=!1,n.updateMatrix(),n.castShadow=e!==`skyline`,n.receiveShadow=!0)}),a.scene.name=e,e===`skyline`)s.add(te(a.scene));else{s.add(a.scene),j?.addGround(a.scene);let t=Ge(a.scene,e);t&&s.add(t);let r=null;try{r=i?new xe(b,i):null}catch{r=null}let o=Ee(a.scene,{reader:b,ao:r}),c=o?new le(o,H):null;c&&(c.name=`${e}_far`,c.receiveShadow=!0,c.visible=!1,s.add(c));let l=n.zones.find(t=>t.name===e);y.push({name:e,full:a.scene,far:c,box:new w(new S(l.minE,-10,-l.maxN),new S(l.maxE,200,-l.minN)),bit:E(e)})}d.add(e),oe()},M=k.gltf(P(`gate.glb`)).then(e=>{let t={scene:e.scene.clone(!0)},n=new ie;n.name=`gate`;let{nodes:r,distances:a}=i.lods.gate;r.forEach((e,r)=>{let i=t.scene.getObjectByName(e);i&&(i.traverse(e=>{let t=e;t.isMesh&&(t.material=A.get(t.material.name),t.castShadow=!0,t.receiveShadow=!0)}),n.addLevel(i,a[r]))}),s.add(n),O=n;let o=t.scene.getObjectByName(r[1])??t.scene.getObjectByName(r[0]),c=o?Ge(o,`gate`):null;n.traverse(e=>e.castShadow=!1),c&&s.add(c)}),ue=k.gltf(`map/props.glb`).then(e=>new mn(n,nn(e.scene.clone(!0),A),i.lods.props));o(`Spawn zone`);let fe=ft.load(A.facadeKit,r.quality?.facadeParts??z),[F,I]=await Promise.all([ue,fe,M,...c.map(ce)]);s.add(F.group,I.mesh),j&&s.add(j.mesh),A.nightEmissive.add(I.mesh.material),e.add(s);let R=new hn(e,t,A,n);r.quality&&(R.cameraFar=r.quality.cameraFar,F.cullScale=r.quality.propCullScale,F.shadowRange=r.quality.shadows?r.quality.shadows.maxFar+V.propShadow.margin:0),R.useLamps(r.quality?.lampsPerSpot??L.perSpot);let B=pe().lighting&&pe().lighting in N?pe().lighting:de;return R.apply(B),await R.applySky(B),R.onApply=oe,{root:s,props:F,lib:A,lighting:R,zones:u,loadedZones:d,streaming:(async()=>{let e=[...l];await Promise.all(Array.from({length:i.priority.streamConcurrency},async()=>{for(let t=e.shift();t;t=e.shift())await ce(t)}))})(),update:e=>(re(e),v(),ht(),Nt(),j?.update(e),I.mesh.visible=ae!==`photoreal`,I.update(e),F.update(e)),onChange:e=>void p.push(e),setRenderMode:e=>{ae=e},lightShow:(e=he.lightShow.seconds)=>{m??=A.base.get(`gate_led`)??null,m&&(h===0&&(g={colour:m.emissive.clone(),intensity:m.emissiveIntensity}),h=performance.now()+e*1e3)}}}var vn=class{camera;size;frame;marker;image=document.createElement(`canvas`);dirty=!0;viaTarget=!1;develop=null;constructor(e,n,r=260){let i=n.playArea;this.size=r;let a=i.maxE-i.minE,o=i.maxN-i.minN,s=Math.max(a,o)/2+10;this.camera=new t(-s,s,s,-s,1,2e3);let c=(i.minE+i.maxE)/2,l=(i.minN+i.maxN)/2;if(this.camera.position.set(c,800,-l),this.camera.up.set(0,0,-1),this.camera.lookAt(c,0,-l),this.camera.layers.enable(1),this.frame=F(`div`,{id:`minimap-frame`}),this.frame.setAttribute(`role`,`button`),this.frame.setAttribute(`aria-label`,`Open the map`),this.frame.style.width=this.frame.style.height=`${r}px`,this.marker=F(`div`),Object.assign(this.marker.style,{position:`absolute`,width:`0`,height:`0`,borderLeft:`6px solid transparent`,borderRight:`6px solid transparent`,borderBottom:`14px solid #f6e05e`,transformOrigin:`50% 60%`}),Object.assign(this.image.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`}),this.frame.appendChild(this.image),this.frame.appendChild(this.marker),n.gate){let e=F(`div`,{title:`Biswa Bangla Gate`});e.innerHTML=`<svg width="14" height="18" viewBox="0 0 14 18"><g fill="none" stroke="#fff" stroke-width="1.6" style="filter:drop-shadow(0 0 1.5px #000)"><ellipse cx="7" cy="5" rx="5.6" ry="3.4" transform="rotate(-12 7 5)"/><path d="M4 8.5 L6 17 M10 8.5 L8 17 M5 13 H9"/></g></svg>`,Object.assign(e.style,{position:`absolute`,lineHeight:`0`}),this.place(e,0,0),this.frame.appendChild(e)}e.appendChild(this.frame),this.frame.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onTap()})}onTap=()=>{};toPx(e,t){let n=this.camera,r=(e-(n.position.x+n.left))/(n.right-n.left),i=(n.position.z*-1+n.top-t)/(n.top-n.bottom);return[r*this.size,i*this.size]}place(e,t,n){let[r,i]=this.toPx(t,n);e.style.left=`${r-7}px`,e.style.top=`${i-9}px`}invalidate(){this.dirty=!0}render(e,t,n,r){if(this.dirty&&this.bake(e,t),n){this.marker.style.display=`block`;let[e,t]=this.toPx(n.x,-n.z);this.marker.style.left=`${e-6}px`,this.marker.style.top=`${t-8}px`,this.marker.style.transform=`rotate(${r??0}rad)`}else this.marker.style.display=`none`}bake(e,t){this.dirty=!1;let n=e.getPixelRatio(),r=e.domElement.clientHeight,i=Math.max(this.size,Math.min(900,e.domElement.clientWidth-20,r-20)),a=Math.round(i*n);this.image.width=this.image.height=a;let o=t.fog instanceof m?t.fog:null,s=o&&{near:o.near,far:o.far};o&&Object.assign(o,{near:1e6,far:2e6});let c=()=>{e.setScissorTest(!0),e.setViewport(9,9,i,i),e.setScissor(9,9,i,i)};if(this.viaTarget){let n=new T(a,a,{type:g}),r=e.getRenderTarget();e.setRenderTarget(n),e.clear(),e.render(t,this.camera),e.setRenderTarget(r),this.develop??=new _e(new d({name:`minimap`,uniforms:{map:{value:null}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}));let{map:i}=this.develop.material.uniforms;i.value=n.texture,c(),this.develop.render(e),i.value=null,n.dispose()}else c(),e.render(t,this.camera);o&&Object.assign(o,s),e.setScissorTest(!1),e.setViewport(0,0,e.domElement.clientWidth,r);let l=e.domElement;this.image.getContext(`2d`).drawImage(l,Math.round(9*n),l.height-Math.round((9+i)*n),a,a,0,0,a,a)}};export{kt as a,Dt as i,_n as n,At as o,Ot as r,ye as s,vn as t};