import NX from './scroll';

// A function that motion.js calls: a file that only runs, and exports nothing, is dropped by builds that remove unused code, such as Lovable's.
let started = false;
export default function start() {
if (started) return; started = true;   // React runs effects twice during development
const { calm, clamp, mix, soft, part, $, $$, pin, pass, pinAt } = NX;
const root = document.documentElement, wide = matchMedia('(min-width:901px)'), out = t => 1 - (1 - t) ** 4;

/* ---------------- The scene ----------------
 * Metres, seen from a driver's seat. One full-window surface paints sky, tarmac, lane marks, headlights, the green route
 * and the mirror image of the screens on the wet road. Screens, signs and steel are real models in front of it.
 * Two places share it: a junction with three roads, each ending at a screen (Build ahead, Automate left, Grow right),
 * and one long road with overhead signs.
 */
const F = 1.15, EYE = 1.35, RAD = Math.PI / 180;                     // lens, eye height
const BW = 23, BH = 11.5, B0 = 3, TOP = 17.3;                         // a screen: width, height, lower edge, top of its name sign
const SW = 7.4, SH = 3.5, S0 = 5.15, STEP = 36, PX = 9.8;                       // an overhead sign: width, height, lower edge, distance to the next, post to centre line
const TURN = [-1, 0, 1];                                             // which way each service lies
const cv = $('#road'), W = {}, S = { L: calm ? 1 : 0, G: calm ? 60 : 0, T: 0, look: 0, on: [0, 0, 0], roll: calm ? 0 : 9 };
const view = $('.ride .pin'), vh = () => view.clientHeight;   // stays the same when a phone hides its address bar
const ride = $('.ride'), drive = $('.drive'), end = $('.end'), head = $('.head'), ask = $('.ask'), stopsEl = $$('.stop'), plates = $$('.ask button');
let order = [0, 1, 2], hot = -1, chosen = -1, rideP = 0, driveP = 0, boost = 0, world = null, born = 0, raf = 0, prev = 0;

// Fits both places to the window: what has to be readable decides how near the car stops.
const fit = () => {
  const w = innerWidth, h = vh(), big = wide.matches; W.s = big ? 1 : .76; W.J = big ? 0 : -13; W.U = big ? 0 : 90; const tall = TOP * W.s - EYE;   // on a phone the screens are smaller and stand on the left verge, and the roads run on past them
  W.Z = big ? 58 : 100; W.A0 = W.A = (big ? 26 : 15) * RAD; W.A1 = (big ? 38 : 17.5) * RAD;
  const under = ask.offsetTop + ask.offsetHeight + (big ? 26 : 18), floor = big ? h * (h < 800 ? .84 : .79) : $('.btn', head).offsetTop - 70;
  const k0 = Math.min(Math.max(60, floor - under) / tall, big ? w / 92 : w * .63 / BW);   // the side signs stand nearest, so they set the scale
  W.z0 = Math.min(-4, W.Z * Math.cos(W.A) - 4.6 * Math.sin(W.A) - F * h / k0); W.H0 = 1 - Math.min(floor, under + tall * k0 + 8) / h;
  const px = big ? Math.min(w * .56, (h - 215) / (tall + 1.6) * BW) : w * .64, k1 = px / BW / W.s, y1 = big ? 98 + (h - 215 - (tall + 1.6) * k1) * .5 : 78;
  W.r = W.Z - F * h / k1; W.H1 = 1 - (y1 + tall * k1) / h; W.V1 = big ? (w / 2 - parseFloat(getComputedStyle(head).paddingLeft) - px / 2) / h : (parseFloat(getComputedStyle(head).paddingLeft) + px / 2 - w / 2 - W.J * k1) / h;
  ride.style.setProperty('--st', y1 + tall * k1 + 26 + 'px');
  const sy = big ? 134 : 168, ks = Math.min((big ? w * .47 : w - 40) / SW, (h * .84 - sy) / (S0 + SH - EYE)), sp = ks * SW;
  W.d = F * h / ks + .8; W.Hs = 1 - Math.min(h * .84, sy + (S0 + SH - EYE) * ks) / h; W.Vs = big ? Math.min(.16, (w / 2 - sp / 2 - 60) / h) : 0;
  // The form sign stands on the right verge, so the road is seen from its right-hand side and its edge line passes left of both feet.
  // On a phone the view is also higher, or the lanes would run off the narrow screen. The feet are 40 px below the horizon there.
  const ft = $('.feet', end).getBoundingClientRect(); W.Xe = big ? 1.8 : 4.9; W.Ye = big ? EYE : 4;
  W.He = big ? .21 : (end.getBoundingClientRect().bottom - ft.bottom + 40) / h; W.Ve = big ? -.32 * w / h : (Math.max(40, ft.left - 24 - 40 * (5.55 - W.Xe) / W.Ye) - w / 2) / h;
};

const FRAG = `precision highp float;
uniform vec2 R,Y; uniform vec3 C,N; uniform float H,V,L,G,T,A,Z,M,B,K,D,J,I,U; uniform sampler2D s0,s1,s2; out vec4 O;
const float F=${F},W=5.55;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
// a painted line of half width w at a, never thinner than a pixel
float line(float v,float a,float w,float px){float q=max(w,px*.7);return (1.-smoothstep(q-px*.6,q+px*.6,abs(v-a)))*min(1.,w/q);}
float join(float a,float b){float t=clamp(.5+(b-a)/9.,0.,1.);return mix(b,a,t)-4.5*t*(1.-t);}
float dash(float s,float ds){float q=fract(s/9.),e=clamp(ds/9.,.004,.5);return mix(smoothstep(0.,e,q)*(1.-smoothstep(.36,.36+e,q)),.36,clamp(ds/5.,0.,1.));}
vec3 pic(sampler2D s,vec2 u,float l,vec2 w){vec2 e=smoothstep(-w,w,u)*smoothstep(-w,w,1.-u);return pow(textureLod(s,clamp(u,0.,1.),l).rgb,vec3(.4545))*e.x*e.y;}
void main(){
  vec2 p=gl_FragCoord.xy/R.y; float x=p.x-R.x/R.y*.5-V,y=p.y-H; vec3 c=vec3(.0667);
  vec3 d=vec3(x/F*Y.y+Y.x,y/F,Y.y-x/F*Y.x);                          // the direction this pixel looks in
  c+=vec3(.12,.12,.125)*exp(-abs(y)*(y>0.?5.:16.))*exp(-x*x*1.5);
  float z=y<-.0006?C.y*F/-y:0.,px=z/(F*R.y),dz=z*z/(C.y*F*R.y),X=x/F*z; vec2 g=C.xz+d.xz*z;
  if(M<.5){                                                           // the junction
    vec3 mir=vec3(0.),spill=vec3(0.),air=vec3(0.);
    float wet=0.,rip=0.;
    if(z>0.){wet=smoothstep(.36,.66,n(g*.42)*.7+n(g*1.9)*.3);rip=(n(g*vec2(2.6,1.1))-.5)*mix(.24,.05,wet)*exp(-z*.022);}
    float lod=mix(5.2,2.6,wet);
    ${[0, 1, 2].map(k => `{vec2 m=vec2(sin(${TURN[k]}.*A),cos(A)),q=vec2(m.y,-m.x);float dn=dot(d.xz,m);vec3 av=vec3(${[[.92, .82, .55], [.32, .45, .36], [.42, .42, .72]][k]});
      if(dn>.05&&N[${k}]>.003){
        float u=(Z-dot(C.xz,m))/dn; vec2 Q=vec2(dot(C.xz+u*d.xz,q)-J,C.y+u*d.y)/I;
        air+=av*N[${k}]*.13*exp(-.22*length(max(abs(Q-vec2(0.,${B0 + BH / 2}))-vec2(${BW / 2},${BH / 2}),0.)));
        if(z>0.){float v=(Z-dot(g,m))/dn;vec2 E=vec2((dot(g+v*d.xz,q)-J)/I/${BW}.+.5,(-d.y*v/I-${B0}.)/${BH});E.y+=rip*(.35+E.y);E.x+=rip*.05;
          mir+=pic(s${k},E,lod,vec2(.03+z*.0008,.05+z*.0035))*N[${k}]*step(0.,v);
          float s=dot(g,m),l=dot(g,q)-J;spill+=av*N[${k}]*exp(-max(0.,Z-3.-s)/11.)*exp(-l*l/330.)*step(s,Z+6.);}
      }}`).join('\n')}
    c+=air;
    if(z>0.){
      float ca=cos(A),sa=sin(A); vec2 a=g,b=vec2(g.x*ca+g.y*sa,g.y*ca-g.x*sa),e=vec2(g.x*ca-g.y*sa,g.y*ca+g.x*sa);
      float da=abs(a.x)-W,db=max(abs(b.x)-W,-b.y),de=max(abs(e.x)-W,-e.y),far=max(max(a.y,b.y),e.y)-Z+5.-U;
      float sd=max(join(da,join(db,de)),far),road=1.-smoothstep(.35,.6+px,sd);
      float gr=mix(n(g*8.)*.45+n(g*27.)*.55,.5,clamp(z/30.,0.,1.)),beam=(exp(-z*.036)-.8*exp(-z*.42))*exp(-pow(X/(2.6+z*.17),2.));
      vec3 t=c+L*beam*(.10+.13*gr)*mix(.38,1.,road)+spill*(.16+.12*gr);
      float fres=.05+.95*pow(1.-clamp(-d.y/length(d),0.,1.),5.);
      t+=mir*fres*mix(.24,.55,wet)*mix(.16,1.,road);
      float retro=L*exp(-z*.010)*(.35+.65*exp(-pow(X/(5.+z*.24),2.)))+.25*dot(spill,vec3(.33));
      float ma=smoothstep(0.,1.4,min(db,de)),mb=smoothstep(0.,1.4,min(da,de)),me=smoothstep(0.,1.4,min(da,db));ma=max(ma,step(a.y,-3.));
      float pt=line(sd,-.12,.07,px*1.5)+(line(abs(a.x),1.85,.06,px)*ma*dash(a.y,dz)+line(abs(b.x),1.85,.06,px*1.1)*mb*dash(b.y,dz)+line(abs(e.x),1.85,.06,px*1.1)*me*dash(e.y,dz))*step(far,0.);
      t=mix(t,vec3(.95),clamp(pt*retro*(.75+.25*gr),0.,1.));
      vec2 bow=vec2(sin(T),cos(T)-1.),P,tg;float u=g.y;                 // the route: straight on, then into the chosen road
      for(int i=0;i<3;i++){float r=sqrt(u*u+40.);P=vec2(0.,u)+bow*(u+r)*.5;tg=normalize(vec2(0.,1.)+bow*(1.+u/r)*.5);u+=dot(g-P,tg);}
      float lat=dot(g-P,vec2(tg.y,-tg.x)),run=(1.-smoothstep(G-3.,G,u-C.z))*step(u,Z-5.+U);vec3 grn=vec3(.29,.87,.50);
      t=mix(t,grn*(.86+.24*gr),line(lat,0.,.085,px)*smoothstep(1.6,5.,z)*run*exp(-z*.003))+grn*exp(-abs(lat)*1.5/(1.+z*.03))*exp(-z*.018)*.08*run;
      c=mix(c,t,mix(K,1.,smoothstep(-.05,-.006,y))*mix(1.,smoothstep(-.86,-.4,x),D));
    }
  }else if(z>0.){                                                     // the long road
    X+=C.x-B*z*z*.0022;float s=z+C.z,gr=mix(mix(n(vec2(X*8.,s*2.)),n(vec2(X*31.,s*8.)),.55),.5,clamp(z/26.,0.,1.));
    float beam=(exp(-z*.036)-.8*exp(-z*.42))*exp(-pow(X/(2.6+z*.17),2.)),road=1.-smoothstep(5.9,6.1+px,abs(X));
    vec3 t=c+L*beam*(.10+.13*gr)*mix(.38,1.,road);
    float retro=L*exp(-z*.012)*(.3+.7*exp(-pow(X/(5.+z*.22),2.))),q=fract(s/9.);
    float pt=line(abs(X),W,.07,px)+line(abs(X),1.85,.06,px)*dash(s,dz),eye=exp(-pow((q*9.-6.2)/max(.12,dz),2.))*exp(-pow((abs(X)-1.85)/max(.06,px),2.));
    t=mix(t,vec3(.96),clamp(pt*retro*(.75+.25*gr),0.,1.))+vec3(.9)*eye*retro*.8;
    vec3 grn=vec3(.29,.87,.50);
    c=mix(t,grn,line(X,0.,.075,px)*smoothstep(1.7,5.,z)*exp(-z*.004))+grn*exp(-abs(X)*1.5/(1.+z*.03))*exp(-z*.02)*.07;
  }
  O=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);
}`;

async function build() {
  const T = THREE, r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); r.toneMapping = T.NeutralToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .3, 260), u = {};
  for (const k of 'HVLGTAZMBKDJIU') u[k] = { value: 1 }; u.R = { value: new T.Vector2() }; u.Y = { value: new T.Vector2(0, 1) }; u.C = { value: new T.Vector3() }; u.N = { value: new T.Vector3() };
  await Promise.all([document.fonts.load('400 90px Arimo'), document.fonts.load('700 60px "Noto Sans Mono"'), document.fonts.load('500 60px Inter')]);
  const pics = await Promise.all(['build', 'automate', 'grow'].map(async s => { const i = new Image(); i.src = `/assets/final-${s}.jpg`; await i.decode(); const t = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t; }));
  pics.forEach((t, k) => u['s' + k] = { value: t });
  const ground = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: u, vertexShader: 'void main(){gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: FRAG, depthTest: false, depthWrite: false }));
  ground.frustumCulled = false; ground.renderOrder = -1; scene.add(ground);

  const steel = new T.MeshStandardMaterial({ color: '#85858b', roughness: .62, metalness: .25 }), back = new T.MeshStandardMaterial({ color: '#4b4b50', roughness: .7, metalness: .3 });
  const V3 = (...a) => new T.Vector3(...a);
  // Steel members between two points, all in one draw.
  const frame = (list, to) => { const m = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 10), steel, list.length), o = new T.Object3D(), up = V3(0, 1, 0); list.forEach(([a, b, w], i) => { const d = b.clone().sub(a), l = d.length(); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(up, d.divideScalar(l)); o.scale.set(w, l, w); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; to.add(m); };
  const face = (w, h, paint) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d'); paint(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const board = (w, h, d, map, to) => { const m = new T.MeshBasicMaterial({ map, toneMapped: false }), b = new T.Mesh(new T.BoxGeometry(w, h, d), [back, back, back, back, m, back]); to.add(b); return b; };
  const sign = (w, h, d, rad, map, to) => {
    const q = new T.Shape(), a = w / 2, b = h / 2; q.moveTo(-a + rad, -b); q.lineTo(a - rad, -b); q.quadraticCurveTo(a, -b, a, -b + rad); q.lineTo(a, b - rad); q.quadraticCurveTo(a, b, a - rad, b); q.lineTo(-a + rad, b); q.quadraticCurveTo(-a, b, -a, b - rad); q.lineTo(-a, -b + rad); q.quadraticCurveTo(-a, -b, -a + rad, -b);
    map.repeat.set(1 / w, 1 / h); map.offset.set(.5, .5); const m = new T.MeshBasicMaterial({ map, toneMapped: false }), b2 = new T.Mesh(new T.ExtrudeGeometry(q, { depth: d, bevelEnabled: false, curveSegments: 10 }), [m, back]); to.add(b2); b2.front = m; return b2;
  };
  const plate = (x, w, h, r2, l) => { x.fillStyle = '#f5f5f5'; x.fillRect(0, 0, w, h); x.lineWidth = l; x.strokeStyle = '#111'; x.beginPath(); x.roundRect(l * 2.1, l * 2.1, w - l * 4.2, h - l * 4.2, r2 - l * 1.4); x.stroke(); x.fillStyle = '#111'; };

  /* Junction: three screens on steel legs */
  const fork = new T.Group(), screens = []; scene.add(fork);
  ['Build', 'Automate', 'Grow'].forEach((name, k) => {
    const g = new T.Group(), s = board(BW, BH, .7, pics[k], g), legs = []; s.position.y = B0 + BH / 2;
    const t = face(1024, 300, (x, w, h) => { plate(x, w, h, 40, 12); x.font = '400 196px Arimo'; x.letterSpacing = '-7px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, w / 2, h / 2 + 10); });
    const n = sign(9.2, 2.7, .25, .36, t, g); n.position.set(0, B0 + BH + 1.75, 0);
    for (const x of [-2.6, 2.6]) legs.push([V3(x, B0 + BH - .4, -.1), V3(x, B0 + BH + 1.2, -.1), .16]);
    for (const x of [-9, -3, 3, 9]) legs.push([V3(x, 0, -.2), V3(x, B0 + .3, -.2), .22], [V3(x, 0, -4.2), V3(x, B0 + 6, -.6), .14]);
    for (const x of [-9, -3, 3]) legs.push([V3(x, .3, -.2), V3(x + 6, B0, -.2), .08], [V3(x + 6, .3, -.2), V3(x, B0, -.2), .08]);
    frame(legs, g); fork.add(g); screens.push([g, s.material[4], n.front]);
  });

  /* Long road: five overhead signs */
  const row = new T.Group(), signs = []; scene.add(row);
  $$('.sgs li', drive).forEach((li, j) => {
    const g = new T.Group(), a = [], t = face(1480, 700, (x, w, h) => {
      plate(x, w, h, 48, 11); const n = $('.num', li).textContent, title = $('h3', li).textContent, m = 92;
      x.beginPath(); x.roundRect(m, 98, 178, 108, 54); x.fill(); x.fillStyle = '#f5f5f5'; x.font = '700 58px "Noto Sans Mono"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, m + 89, 155);
      x.fillStyle = '#111'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.letterSpacing = '-5px'; let fs = 172; do x.font = `400 ${fs}px Arimo`; while (x.measureText(title).width > w - 2 * m && (fs -= 4)); x.fillText(title, m - 6, 392);
      x.font = '500 63px Inter'; x.letterSpacing = '-1px'; x.fillStyle = '#2e2e31'; let l = '', y = 500; for (const q of $('p', li).textContent.split(' ')) { if (x.measureText(l + q).width > w - 2 * m) { x.fillText(l, m, y); y += 86; l = ''; } l += q + ' '; } x.fillText(l, m, y);
    }); r.initTexture(t);   // sent to the graphics chip now, not in the middle of a scroll
    const b = sign(SW, SH, .12, .24, t, g); b.position.set(0, S0 + SH / 2, .68);
    a.push([V3(PX, 0, 0), V3(PX, 9.7, 0), .3], [V3(PX, 0, 0), V3(PX, .4, 0), .7]);
    for (const y of [8.35, 9.35]) for (const z of [-.4, .4]) a.push([V3(-4.3, y, z), V3(PX, y, z), .075]);
    for (let i = 0, w = (PX + 4.3) / 9; i < 9; i++) { const x = -4.3 + i * w, f = i % 2; for (const z of [-.4, .4]) a.push([V3(x, f ? 9.35 : 8.35, z), V3(x + w, f ? 8.35 : 9.35, z), .045]); a.push([V3(x, 9.35, -.4), V3(x, 9.35, .4), .04], [V3(x, 8.35, -.4), V3(x, 8.35, .4), .04]); }
    for (const x of [-2.6, 2.6]) a.push([V3(x, S0 + .3, .62), V3(x, 9.35, .55), .08]);
    frame(a, g); row.add(g); signs.push([g, b.front]);
  });

  /* Headlights for the steel */
  const lamps = [-.7, .7].map(x => { const l = new T.SpotLight('#fff', 1, 0, 1, 1, .6); scene.add(l, l.target); return [l, x]; });
  scene.add(new T.HemisphereLight('#9a9aa2', '#1c1c1e', .5));

  let was = ''; const size = () => { const now = innerWidth + 'x' + vh(); if (now === was) return; was = now; r.setSize(innerWidth, vh(), false); same = ''; u.R.value.set(cv.width, cv.height); };
  const P = cam.projectionMatrix.elements, near = .3, farz = 260;
  // v: x, z, a (heading), H (horizon), V (sideways shift), M, B, K
  let same = '';
  const draw = v => {
    // A road that stands still is not drawn again: on a phone every new picture competes with the scroll.
    const now = [...Object.values(v), S.L, S.G, S.T, ...S.on, W.A, W.Z, W.s, W.J, cv.width, cv.height, innerWidth].join(); if (now === same) return; same = now;
    const k = vh() / innerWidth;
    P.fill(0); P[0] = 2 * F * k; P[8] = -2 * v.V * k; P[5] = 2 * F; P[9] = 1 - 2 * v.H; P[10] = -(farz + near) / (farz - near); P[11] = -1; P[14] = -2 * farz * near / (farz - near); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.position.set(v.M ? 0 : v.x, EYE, v.M ? 0 : -v.z); cam.rotation.y = -v.a;
    u.C.value.set(v.x, v.y ?? EYE, v.z); u.Y.value.set(Math.sin(v.a), Math.cos(v.a)); u.N.value.set(...S.on);
    Object.assign(u.H, { value: v.H }); u.V.value = v.V; u.L.value = S.L; u.G.value = S.G; u.T.value = S.T; u.A.value = W.A; u.Z.value = W.Z; u.M.value = v.M; u.B.value = v.B; u.K.value = v.K; u.D.value = v.D || 0; u.J.value = W.J; u.I.value = W.s; u.U.value = W.U;
    fork.visible = !v.M; row.visible = !!v.M && v.row;
    if (!v.M) screens.forEach(([g, m, n], i) => { const a = TURN[i] * W.A; g.position.set(Math.sin(a) * W.Z + Math.cos(a) * W.J, 0, Math.sin(a) * W.J - Math.cos(a) * W.Z); g.scale.setScalar(W.s); g.rotation.y = -a; m.color.setScalar(S.on[i]); n.color.setScalar(clamp(S.L * (.35 + .65 * S.on[i]))); });
    else signs.forEach(([g, m], j) => { const z = (j + 1) * STEP - v.z; g.visible = z > .5 && z < 150; g.position.set(v.B * z * z * .0022, 0, -z); m.color.setScalar(S.L * Math.exp(-Math.max(0, z - 10) * .017)); });
    const s = Math.sin(v.a), c = Math.cos(v.a), X = cam.position.x, Z = cam.position.z;
    lamps.forEach(([l, x]) => { l.position.set(X + x * c, .75, Z + x * s); l.target.position.set(X + s * 40, 3.4, Z - c * 40); l.intensity = 21 * S.L; });
    r.render(scene, cam);
  };
  pics.forEach(t => r.initTexture(t)); size(); addEventListener('resize', () => { size(); wake(); });
  fork.visible = row.visible = true; await r.compileAsync(scene, cam);
  return { draw };
}

/* ---------------- Driving ----------------
 * p runs 0 to 1 through the pinned junction:
 *   0  .05   the car stands at the junction
 *   .05 .40  it drives down the chosen road until the screen is readable
 *   .40 .56  first service       .66 .78  second       .88 1  third
 */
const DRIVE = [.05, .4], REST = [.41, .665, .885], PAN = [[.56, .66], [.78, .88]];
const angle = k => TURN[k] * W.A;
const place = p => {                                                 // where the car is and how it looks
  W.A = mix(W.A0, W.A1, part(part(p, ...DRIVE), .1, .92));
  const t = part(p, ...DRIVE), a0 = angle(order[0]), v = { M: 0, B: 0, x: 0, z: 0 };
  if (p < PAN[0][0]) {
    const s = mix(W.z0 - S.roll, W.r, t), q = Math.sqrt(s * s + 40), h = (s + q) / 2, dh = (1 + s / q) / 2, X = Math.sin(a0), Y = Math.cos(a0) - 1, e = part(t, .6, 1);
    v.x = mix(X * h, X * W.r, e); v.z = mix(s + Y * h, (Y + 1) * W.r, e); v.a = mix(Math.atan2(X * dh, 1 + Y * dh), a0, e) + S.look * (1 - part(t, 0, .3));
  } else {
    const n = p < PAN[1][0] ? 0 : 1, m = part(p, ...PAN[n]), a = mix(angle(order[n]), angle(order[n + 1]), m), r = W.r - Math.sin(Math.PI * m) * (W.Z - W.r) * .3;
    v.x = Math.sin(a) * r; v.z = Math.cos(a) * r; v.a = a; S.T = a;
  }
  const f = part(t, .15, .95); v.H = mix(W.H0, W.H1, f); v.V = mix(0, W.V1, f); v.K = wide.matches ? 1 : mix(1, .13, f); v.D = wide.matches ? f : 0; return v;
};
let shown = -2;
const showStop = p => {
  const i = p < .37 ? -1 : p < .555 ? 0 : p < .65 ? .5 : p < .775 ? 1 : p < .87 ? 1.5 : 2; if (i === shown) return; shown = i; const at = order[Math.round(i - .01)];
  stopsEl.forEach((s, k) => s.classList.toggle('on', i % 1 === 0 && i >= 0 && order[i] === k)); $('.three .stops').classList.toggle('in', i >= 0);
  $$('.three .stops button').forEach((b, k) => i >= 0 && at === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
};

function frame(ms) {
  raf = 0; const k = prev ? Math.min(3, (ms - prev) / 16.7) : 1; prev = 0; if (!world) return;
  const H = innerHeight, ra = ride.getBoundingClientRect(), rb = drive.getBoundingClientRect(), rc = end.getBoundingClientRect(), t = calm ? 1e4 : ms - born;
  const at = ra.bottom > 0 ? 0 : rb.top < H && rb.bottom > 0 ? 1 : rc.top < H ? 2 : 3;
  root.classList.toggle('on-road', ra.bottom > H * .85);   // the header stays solid where signs pass behind it
  cv.style.visibility = at < 3 ? 'visible' : 'hidden'; if (at > 2) return;
  const home = [view, $('.pin', drive), end][at]; if (cv.parentNode !== home) home.prepend(cv);
  let busy = t < 2700, near = (key, to, f) => { const d = to - S[key]; if (Math.abs(d) > .0015) { S[key] += d * (1 - Math.pow(f, k)); busy = true; } else S[key] = to; };
  S.L = calm ? 1 : clamp(t / 90) * .55 + .45 * out(clamp((t - 190) / 700));
  if (at === 0) {
    const p = rideP, stop = p < DRIVE[1] ? order[0] : p < .61 ? order[0] : p < .83 ? order[1] : order[2], lead = hot >= 0 ? hot : chosen >= 0 || wide.matches ? chosen : 0;   // a phone is too narrow for three screens, so it looks at the first one
    S.G = calm ? 90 : out(clamp((t - 650) / 1500)) * 90; S.roll = calm ? 0 : (1 - out(clamp(t / 1900))) * 9;
    if (p < PAN[0][0]) near('T', angle(p > .02 ? order[0] : lead >= 0 ? lead : 0), .86); near('look', p < .3 && lead >= 0 ? TURN[lead] * W.A * (wide.matches ? .16 : .85) : 0, .9);
    [0, 1, 2].forEach(i => { const s = t - [330, 560, 760][i], lit = calm ? 1 : s < 0 ? 0 : s < 60 ? .55 : s < 115 ? .12 : clamp((s - 115) / 260) * (1 + .25 * Math.sin(Math.PI * clamp((s - 115) / 520))), want = p > .06 ? (i === stop ? 1 : .42) : lead < 0 ? 1 : i === lead ? 1 : .34, d = want - (S['w' + i] ?? 1); if (Math.abs(d) > .003) { S['w' + i] = (S['w' + i] ?? 1) + d * (1 - Math.pow(.88, k)); busy = true; } else S['w' + i] = want; S.on[i] = lit * S['w' + i]; });
    world.draw(place(p));
  } else if (at === 1) {
    const q = driveP * 5, i = clamp(Math.floor(q), 0, 4), f = q - i, rest = j => (j + 1) * STEP - W.d, z = mix(i ? rest(i - 1) : rest(0) - STEP * .75, rest(i) - 1.3, soft(clamp(f / .72))) + part(f, .5, 1) * 1.3;
    world.draw({ M: 1, row: true, x: 0, z, a: 0, H: W.Hs, V: W.Vs, B: wide.matches ? .5 : .25, K: 1 });
    const now = f > .2 || !i ? i : i - 1; if (now !== frame.now) { frame.now = now; $$('.stops button', drive).forEach((b, j) => { j === now ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.classList.toggle('past', j < now); }); }
  } else {
    if (boost && ms - boost < 2300) busy = true;
    world.draw({ M: 1, row: false, x: W.Xe, y: W.Ye, z: 702 + (boost ? out(clamp((ms - boost) / 2200)) * 120 : 0), a: 0, H: W.He, V: W.Ve, B: wide.matches ? .22 : 0, K: 1 });
  }
  if (busy) { prev = ms; wake(); }
}
function wake() { if (!raf) raf = requestAnimationFrame(frame); }

/* Going somewhere: the page scrolls like a car, slow away and slow to stop. Any touch, wheel or key takes over. */
let trip = 0;
const goTo = (sec, p, ms, done) => {
  const r = sec.getBoundingClientRect(), a = scrollY, b = r.top + a + p * (r.height - innerHeight), id = ++trip; if (calm) return scrollTo(0, b), done?.();
  const t0 = performance.now(), step = t => { if (id !== trip) return; const k = clamp((t - t0) / ms), e = k < .4 ? k * k / .4 : 1 - (1 - k) ** 2 / .6; scrollTo({ top: mix(a, b, e), behavior: 'instant' }); k < 1 ? requestAnimationFrame(step) : done?.(); }; requestAnimationFrame(step);
};
for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, () => trip++, { passive: true, capture: true });

/* ---------------- The answer chooses the road and the form entry ---------------- */
plates.forEach(b => {
  const k = +b.dataset.k, need = b.dataset.need; b.setAttribute('aria-pressed', 'false');
  b.onpointerenter = b.onfocus = () => { hot = k; wake(); }; b.onpointerleave = b.onblur = () => { hot = -1; wake(); };
  b.onclick = () => {
    chosen = k; order = k === 2 ? [2, 1, 0] : [k, ...[0, 1, 2].filter(x => x !== k)]; shown = -2; plates.forEach(x => x.setAttribute('aria-pressed', x === b)); $('#f-need').value = need;
    if (!root.classList.contains('go')) return stopsEl[k].scrollIntoView(), stopsEl[k].focus({ preventScroll: true });
    goTo(ride, REST[0] + .03, 2300, () => stopsEl[k].focus({ preventScroll: true }));
  };
});
$('.three .stops').append(...['Build', 'Automate', 'Grow'].map((n, k) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => goTo(ride, REST[order.indexOf(k)] + .03, 1500); return b; }));
$('.stops', drive).append(...$$('h3', drive).map((h, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = h.textContent; b.onclick = () => goTo(drive, (i + .8) / 5, 1300); return b; }));
addEventListener('sent', () => { boost = performance.now(); $('.call').classList.add('sent'); wake(); });

/* ---------------- Start: the page first, then the scene ---------------- */
const load = src => new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src, onload: ok, onerror: no })));
const plain = e => { $('.three').prepend($('#services')); if (e) console.warn('No 3D here, showing the plain page.', e); root.classList.remove('go', 'on-road'); cv.remove(); };
if (!root.classList.contains('go')) plain(); else {
  // The screen height is fixed in pixels until the window really changes: a phone's address bar only changes the height.
  let lw = 0; const lock = () => { if (lw === innerWidth && matchMedia('(pointer:coarse)').matches) return; lw = innerWidth; root.style.removeProperty('--h'); root.style.setProperty('--h', view.clientHeight + 'px'); };
  const resized = () => { lock(); fit(); wake(); };
  lock(); fit(); addEventListener('resize', resized); wide.addEventListener('change', resized); document.fonts.ready.then(resized);   // Safari can report the new layout after the resize
  addEventListener('scroll', wake, { passive: true });
  const gone = [...$$('h1,.big,.btn', head), ask], topBtn = $('.top > .btn');
  pin(ride, p => { rideP = p; const g = part(p, .03, .13), v = p > .14 ? 'hidden' : ''; for (const e of gone) { e.style.opacity = 1 - g; e.style.visibility = v; } topBtn.style.opacity = g; topBtn.style.visibility = g ? '' : 'hidden'; showStop(p); wake(); });
  pin(drive, p => { driveP = p; wake(); });
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    try { await load('/vendor/three-0.187.0.js'); world = await build(); born = performance.now(); wake(); } catch (e) { plain(e); }
  }));
}

/* ---------------- Lanes and story route, redrawn for each window size ---------------- */
const merge = $('.merge'), mSvg = $('svg', merge), tripEl = $('.trip'), tSvg = $('svg', tripEl); let flow = [], tp, tl = 1, ys = [], tripP = calm ? 1 : 0;
const GAP = 212;   // one dash every GAP along a lane; four lanes fit between them like cars that merge in turn
let drawn = '';
function plot() {
  const w = merge.clientWidth, h = merge.clientHeight, big = wide.matches, now = [w, h, tripEl.clientWidth, tripEl.clientHeight, big].join(); if (now === drawn) return; drawn = now;   // an address bar that slides away resizes the window, but not these
  mSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const ln = [0, 1, 2, 3].map(i => big
    ? `M-40 ${h * (.125 + i * .25)}H${w * .3}C${w * .47} ${h * (.125 + i * .25)} ${w * .45} ${h / 2} ${w * .62} ${h / 2}`
    : `M${w * (.14 + i * .24)} 58V${h * .28}C${w * (.14 + i * .24)} ${h * .48} ${w / 2} ${h * .44} ${w / 2} ${h * .64}`), tail = big ? `H${w + 40}` : `V${h + 40}`;
  mSvg.innerHTML = ln.map(d => `<path class="r" d="${d}${tail}"/>`).join('') + ln.map(d => `<path class="g" d="${d}"/>`).join('');
  flow = $$('.g', mSvg).map((g, i) => { const l = g.getTotalLength(); g.setAttribute('d', ln[i] + tail); g.style.strokeDasharray = `26 ${GAP - 26}`; return [g, [0, 2, 1, 3][i] * GAP / 4 - l]; }); flowTo(flowP);
  const tw = tripEl.clientWidth, T = tripEl.clientHeight; tSvg.setAttribute('viewBox', `0 0 ${tw} ${T}`);
  const d = big ? `M${tw * .7} -40C${tw * .7} ${T * .17} ${tw * .3} ${T * .15} ${tw * .3} ${T * .34}S${tw * .7} ${T * .42} ${tw * .7} ${T * .59}S${tw * .3} ${T * .67} ${tw * .3} ${T * .84}V${T + 60}` : `M26 -20C26 ${T * .1} 44 ${T * .16} 26 ${T * .25}S10 ${T * .42} 26 ${T * .5}S44 ${T * .68} 26 ${T * .76}V${T + 40}`;
  tSvg.innerHTML = `<path class="r" d="${d}"/><path class="m" d="${d}"/><path class="g" d="${d}"/>`; tp = $('.g', tSvg); tl = tp.getTotalLength(); tp.style.strokeDasharray = tl; ys = Array.from({ length: 301 }, (_, i) => tp.getPointAtLength(tl * i / 300).y / T); steer(tripP);
}
let flowP = .4; const flowTo = p => { flowP = p; flow.forEach(([g, l]) => g.style.strokeDashoffset = l - p * 1500); };
// Draws the green line down to height y (0 to 1 of the road). Its tip stays level on the screen, so it cannot bob against the scroll.
const steer = y => { tripP = y; const i = ys.findIndex(v => v > y); tp.style.strokeDashoffset = tl * (i < 0 ? 0 : i ? 1 - (i - 1 + (y - ys[i - 1]) / (ys[i] - ys[i - 1])) / 300 : 1); };
plot(); addEventListener('resize', plot);
if (!calm) { pass(merge, flowTo); 
  pass(tripEl, p => { const r = tripEl.offsetHeight, v = innerHeight; steer((p * (r + v) - v * .4) / r); });
}

{
/* ---------------- Client work: two halves come from opposite sides and lock, the logo goes in last ---------------- */
const work = $('.work'), pick = $('.pick'), fit = matchMedia('(min-width:901px) and (min-height:43rem)'), UNITS = 4.6;   // five clients rest for .6, four handovers take .4
const locks = $$('.lock').map(el => [$('.L1', el), $('.L2', el), $('.mid', el)]), slam = (v, a, b) => 1 - (1 - clamp((v - a) / (b - a))) ** 3;
const tabs = locks.map(([, text, logo], i) => {
  const li = document.createElement('li'), b = document.createElement('button'), im = Object.assign(new Image(), { src: '/assets/' + logo.dataset.logo, alt: $('h3', text).textContent });
  b.type = 'button'; b.append(im); li.append(b); pick.append(li); b.onclick = () => pinAt(work, (i + .3) / UNITS); return b;
});
if (!calm) {
  let u = 0, near = 0;
  const show = () => locks.forEach(([img, text, logo], i) => {
    const v = i ? u - i : near - 1, a = slam(v, -.4, -.08), b = i ? slam(v, -.33, -.02) : 1, key = slam(v, -.2, -.02);
    img.style.transform = a < 1 ? `translateX(${(1 - a) * 80}vw)` : ''; text.style.transform = b < 1 ? `translateY(calc(${1 - b} * (100% + 3rem)))` : '';
    // The new result drops onto the old one from the front, like the cube, while the new name arrives.
    logo.style.transform = key < 1 ? `scale(${1.25 - key * .25})` : ''; logo.style.opacity = clamp(key * 12);
  });
  pin(work, p => { if (!fit.matches) return; u = p * UNITS; show(); const n = Math.min(4, Math.floor(u + .27)); tabs.forEach((b, i) => i === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); });
  pass(work, p => { if (!fit.matches) return; near = clamp(p * (work.offsetHeight + innerHeight) / innerHeight); show(); });
  locks.forEach(([img, text, logo]) => pass(img.parentNode, p => { if (fit.matches) return; const o = 1 - slam(p, .04, .34); img.style.transform = `translateX(${o * 26}vw)`; text.style.transform = `translateX(${-o * 26}vw)`; logo.style.transform = `scale(${1 + part(o, 0, .5) * .25})`; logo.style.opacity = 1 - part(o, .15, .5); }));
}
}
/* ---------------- The menu underlines the part of the page in view ---------------- */
const spots = { services: '/services', work: '/work', contractors: '/contractor-growth-engine', process: '', about: '/about', contact: '' };   // the empty ones have no menu item
let spot;
const spy = () => {
  const now = Object.keys(spots).findLast(id => $('#' + id).getBoundingClientRect().top <= innerHeight / 2); if (now === spot) return; spot = now;
  $$('.top nav a, .menu li a').forEach(a => a.getAttribute('href') === spots[now] ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
spy(); addEventListener('scroll', spy, { passive: true });

root.classList.add('up');
}
