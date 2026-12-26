import{Ct as e,Lt as t,Q as n,Sr as r,St as i,Wn as a,f as o,gr as s,hr as c,y as l,zt as u}from"./assets-C_mmHENI.js";import{s as d}from"./gameplay-Dj_5ZN7t.js";var f=d.scopes,p=[`duplex`,`mildot`,`chevron`],m=Math.tan(d.viewmodelFov*Math.PI/360),h=Math.PI/360,g=`
  uniform int uReticle;
  float seg(float d, float w, float aa) { return 1.0 - smoothstep(w, w + aa, abs(d)); }
  /** Black lines in x, lit marks in y. */
  vec2 reticle(vec2 p, float aa) {
    vec2 a = abs(p);
    float along = max(a.x, a.y), across = min(a.x, a.y), line = 0.0, lit = 0.0;
    if (uReticle == 2) { // chevron with drop marks
      float v = abs(p.y + a.x * 1.25);
      lit = seg(v, 0.006, aa) * step(a.x, 0.05) * step(p.y, 0.004);
      for (int i = 1; i < 4; i++) line = max(line, seg(p.y + 0.07 + 0.065 * float(i), 0.0022, aa) * step(a.x, 0.055 - 0.011 * float(i)));
      line = max(line, seg(p.x, 0.0022, aa) * step(p.y, -0.1) * step(-0.36, p.y));
      line = max(line, seg(p.y, 0.008, aa) * step(0.55, a.x));
      line = max(line, seg(p.x, 0.008, aa) * step(p.y, -0.6));
    } else {
      line = seg(across, 0.0018, aa) * step(0.03, along);
      line = max(line, seg(across, 0.009, aa) * step(uReticle == 1 ? 0.66 : 0.5, along));
      if (uReticle == 1) { // mil dots, and ranging lines under the centre
        float m = abs(fract(along / 0.11 + 0.5) - 0.5) * 0.11;
        line = max(line, (1.0 - smoothstep(0.008, 0.008 + aa, length(vec2(m, across)))) * step(0.06, along) * step(along, 0.62));
      }
      lit = 1.0 - smoothstep(0.008, 0.008 + aa, length(p));
    }
    return vec2(line * (1.0 - lit), lit);
  }
  const vec3 LIT = vec3(1.6, 0.06, 0.03);
`,_=`
  varying vec2 vP;
  varying vec2 vEye;
  uniform float uRadius;
  void main() {
    vP = position.xy / uRadius;
    vec3 e = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz; // the eye, seen from the lens
    vEye = e.xy / uRadius;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,v=`
  varying vec2 vP;
  varying vec2 vEye;
  uniform sampler2D uWorld;
  uniform float uLive;
  ${g}
  void main() {
    float r = length(vP);
    float aa = fwidth(vP.x) * 1.2;
    vec2 q = vP * (0.97 + 0.03 * r * r); // a touch of barrel distortion at the rim
    vec3 world = texture2D(uWorld, q * 0.5 + 0.5).rgb;
    // the dark edge of the tube slides in when the eye is off the axis, but never reaches the centre
    vec2 off = vEye * 0.5;
    off *= min(1.0, 0.3 / max(length(off), 1e-4));
    float clear = (1.0 - smoothstep(0.91, 0.945, r)) * (1.0 - smoothstep(0.9, 1.08, length(vP + off)));
    vec2 m = reticle(vP, aa);
    vec3 c = world * (1.0 - 0.18 * r * r * r);
    c = mix(c, vec3(0.004), m.x * 0.94);
    c = mix(c, LIT, m.y);
    c *= clear;
    // not aimed: coated glass with a soft sheen
    vec3 idle = vec3(0.008, 0.014, 0.022) + vec3(0.05, 0.075, 0.1) * smoothstep(0.9, 0.2, length(vP - vec2(-0.35, 0.45)));
    gl_FragColor = vec4(mix(idle, c, uLive), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,y=`
  varying vec3 vQ;
  varying vec3 vE;
  varying vec2 vP;
  uniform vec2 uHalf;
  void main() {
    vQ = position;
    vP = position.xy / uHalf;
    vE = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,b=`
  varying vec3 vQ;
  varying vec3 vE;
  varying vec2 vP;
  uniform float uDot;
  void main() {
    vec3 d = vQ - vE;
    vec2 t = d.xy / max(abs(d.z), 1e-4); // direction through this point of the glass, off the sight line
    float r = length(t), aa = max(fwidth(t.x), 1e-5);
    float on = d.z < 0.0 ? 1.0 : 0.0; // only from behind the sight
    float lit = on * (1.0 - smoothstep(uDot, uDot + aa, r));
    float halo = on * 0.22 * exp(-r * r / (uDot * uDot * 9.0));
    float edge = smoothstep(0.82, 1.0, max(abs(vP.x), abs(vP.y)));
    vec3 tint = mix(vec3(0.05, 0.1, 0.12), vec3(0.12, 0.2, 0.22), edge);
    float a = mix(0.05, 0.3, edge);
    vec3 c = mix(tint, mix(vec3(1.3, 0.004, 0.004), vec3(2.2, 0.16, 0.1), lit * (1.0 - smoothstep(0.0, uDot * 0.7, r))), clamp(lit + halo, 0.0, 1.0));
    gl_FragColor = vec4(c, max(a, max(lit, halo)));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,x=`
  varying vec2 vUv2;
  void main() {
    vUv2 = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,S=`
  varying vec2 vUv2;
  uniform float uAspect;
  uniform float uShow;
  ${g}
  void main() {
    vec2 p = vUv2 * vec2(uAspect, 1.0) / 0.92;
    float r = length(p);
    float aa = fwidth(p.y) * 1.2;
    float dark = max(smoothstep(0.96, 1.0, r), 0.35 * smoothstep(0.75, 1.0, r));
    vec2 m = reticle(p, aa) * (1.0 - step(1.0, r));
    float a = max(dark, max(m.x * 0.94, m.y));
    gl_FragColor = vec4(LIT * m.y * 0.6, a * uShow);
    #include <colorspace_fragment>
  }
`,C={transparent:!0,depthWrite:!1,side:2},w=class{picture;world;target;cam=new t(20,1,.05,6e3);overlay;active;live=0;constructor(t,n,r){if(this.picture=t,this.world=n,t)return;let i=new a({name:`scope_overlay`,vertexShader:x,fragmentShader:S,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uReticle:{value:0},uAspect:{value:1},uShow:{value:0}}});this.overlay=new e(new u(2,2),i),this.overlay.name=`scope_overlay`,this.overlay.frustumCulled=!1,this.overlay.renderOrder=100,this.overlay.visible=!1,r.add(this.overlay)}fit(t,n){let r=n.getObjectByName(`${t}_sight`),h={eye:d.adsEye,relief:d.adsEye*.5};if(!r)return h;n.updateMatrixWorld(!0);let g=new i().copy(r.matrixWorld).invert(),x=e=>{let t;if(n.traverse(n=>{let r=n;r.isMesh&&r.material.name===e&&(t=r)}),t)return t.geometry.computeBoundingBox(),{mesh:t,box:new o().copy(t.geometry.boundingBox).applyMatrix4(new i().multiplyMatrices(g,t.matrixWorld))}},S=(e,t,n)=>(t.visible=!1,n.getCenter(e.position),e.rotation.y=Math.PI,e.renderOrder=10,r.add(e),e),w=f[t],T=w&&x(`w_scope`);if(w&&T){let n=T.box.getSize(new s).x/2,r=n/(w.lens*m),i=S(new e(new l(n,64),new a({name:`scope_lens`,vertexShader:_,fragmentShader:v,...C,uniforms:{uWorld:{value:null},uLive:{value:0},uRadius:{value:n},uReticle:{value:p.indexOf(w.reticle)}}})),T.mesh,T.box);return i.name=`${t}_lens`,i.position.z=T.box.min.z,{eye:r-T.box.min.z,relief:r,scope:{...w,mesh:i,radius:n}}}let E=x(`w_reflex`);if(E){let n=E.box.getSize(new s),r=S(new e(new u(n.x,n.y),new a({name:`reflex_lens`,vertexShader:y,fragmentShader:b,...C,uniforms:{uHalf:{value:new c(n.x/2,n.y/2)},uDot:{value:.005}}})),E.mesh,E.box);return r.name=`${t}_reflex`,{eye:d.adsEyeReflex-r.position.z,relief:d.adsEyeReflex*.5}}return h}fovMul(e,t){return e?.scope&&this.picture?e.scope.view:t}update(e,t,n,r,i){let a=t>0?e?.scope:void 0;if(this.active=a?e:void 0,this.overlay){let e=a?Math.min(1,Math.max(0,(t-.82)/.12)):0;this.overlay.visible=e>0;let n=this.overlay.material.uniforms;return n.uShow.value=e,n.uAspect.value=i.aspect,a&&(n.uReticle.value=p.indexOf(a.reticle)),e<1}return this.live=a?Math.min(1,Math.max(0,(t-.3)/.4)):0,e?.scope&&(e.scope.mesh.material.uniforms.uLive.value=this.live),!a||!this.live||(this.cam.fov=Math.atan(a.lens*Math.tan(n*r*h))/h,this.cam.near=i.near,this.cam.far=i.far,this.cam.layers.mask=i.layers.mask,this.cam.position.copy(i.position),this.cam.quaternion.copy(i.quaternion),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()),!0}get overlayShown(){return!!this.overlay?.visible}render(e,t){let i=this.active?.scope;if(!this.picture||!i||!this.live)return;let a=Math.round(this.picture.size*t);this.target??=new r(a,a,{type:n,samples:this.picture.samples}),this.target.width!==a&&this.target.setSize(a,a),i.mesh.material.uniforms.uWorld.value=this.target.texture;let o=e.getRenderTarget();e.setRenderTarget(this.target),e.clear(),e.render(this.world,this.cam),e.setRenderTarget(o)}};export{w as t};