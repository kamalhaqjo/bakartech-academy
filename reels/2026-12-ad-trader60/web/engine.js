// The render engine of the ad: linear HDR scene -> N jittered sub-frames averaged (true motion blur + anti-aliasing) -> bloom -> ACES, grain,
// vignette -> 2D type on top. Everything is a pure function of time, so any frame can be rendered alone and twice the same.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import outlines from './outlines.json';
export { THREE };
export const W = 1080, H = 1920, FPS = 30;
export const C = { bg: 0x0d1117, gold: '#D4AF37', gold2: '#E8C96A', ink: '#EDE6D6', green: '#26A69A', red: '#E63212' };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, frac = x => x - Math.floor(x);
export const rnd = (i, s = 0) => frac(Math.sin(i * 127.1 + s * 311.7 + 17.3) * 43758.5453);
export const out = x => { x = clamp(x); return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x) * (1 - x * 0.0); }, io = x => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const inq = x => { x = clamp(x); return x * x * x; }, smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const seg = (t, a, b, e = io) => e((t - a) / (b - a));
// keyframes: [[t, v | [v..], ease?], ...]  the ease belongs to the move INTO that key
export function kf(t, K) {
  if (t <= K[0][0]) return K[0][1]; const n = K.length; if (t >= K[n - 1][0]) return K[n - 1][1];
  for (let i = 1; i < n; i++) if (t < K[i][0]) { const k = (K[i][2] || io)((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? a.map((x, j) => lerp(x, b[j], k)) : lerp(a, b, k); }
}
export const lin = x => clamp(x);
export function shake(t, hits, amp = 0.05, k = 9) {   // [x,y,roll] from impacts [[time, strength]]
  let x = 0, y = 0, r = 0; for (const [h, s] of hits) { const d = t - h; if (d < 0 || d > 0.8) continue; const e = s * amp * Math.exp(-k * d); x += e * Math.sin(d * 71 + h * 9); y += e * Math.cos(d * 83 + h * 5); r += e * 0.25 * Math.sin(d * 59 + h * 3); }
  return [x, y, r];
}
// ---------- geometry from the shaped Persian outlines
const toShape = s => { const sh = new THREE.Shape(s.outer.map(p => new THREE.Vector2(p[0], p[1]))); sh.holes = s.holes.map(h => new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1])))); return sh; };
function toCreasedNormals(g, crease) {   // flat caps stay perfectly flat; the bevel rolls off smoothly from the cap normal
  if (g.index) g = g.toNonIndexed(); const p = g.attributes.position.array, n = p.length / 9, N = new Float32Array(p.length), fn = new Float32Array(n * 3), ar = new Float32Array(n), map = new Map(), key = i => Math.round(p[i] * 2e4) + ',' + Math.round(p[i + 1] * 2e4) + ',' + Math.round(p[i + 2] * 2e4), cc = Math.cos(crease);
  for (let t = 0; t < n; t++) { const o = t * 9, ax = p[o + 3] - p[o], ay = p[o + 4] - p[o + 1], az = p[o + 5] - p[o + 2], bx = p[o + 6] - p[o], by = p[o + 7] - p[o + 1], bz = p[o + 8] - p[o + 2]; let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; const l = Math.hypot(x, y, z) || 1e-9; fn[t * 3] = x / l; fn[t * 3 + 1] = y / l; fn[t * 3 + 2] = z / l; ar[t] = l; for (let k = 0; k < 3; k++) { const q = key(o + k * 3); let a = map.get(q); if (!a) map.set(q, a = []); a.push(t); } }
  const cap = t => Math.abs(fn[t * 3 + 2]) > 0.9999;
  for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) { const o = t * 9 + k * 3, a = fn[t * 3], b = fn[t * 3 + 1], c = fn[t * 3 + 2]; let x = a, y = b, z = c; if (!cap(t)) { x = y = z = 0; let hit = 0; for (const u of map.get(key(o))) { const d = a * fn[u * 3] + b * fn[u * 3 + 1] + c * fn[u * 3 + 2]; if (cap(u)) { if (d > 0.7) { hit = Math.sign(fn[u * 3 + 2]); break; } } else if (d > cc) { x += fn[u * 3] * ar[u]; y += fn[u * 3 + 1] * ar[u]; z += fn[u * 3 + 2] * ar[u]; } } if (hit) { x = y = 0; z = hit; } const l = Math.hypot(x, y, z); if (l > 1e-9) { x /= l; y /= l; z /= l; } else { x = a; y = b; z = c; } } N[o] = x; N[o + 1] = y; N[o + 2] = z; }
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return g;
}
export function balloon(text, o = {}) {   // a foil-balloon word: distance field of the shaped text -> smooth inflated skin (front and back)
  const F = 320, { puff = 0.17, R0 = 0.115 } = o, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); x.font = `900 ${F}px ${FA}`; const w = c.width = Math.ceil(x.measureText(text).width) + 60, h = c.height = Math.ceil(F * 1.45); x.font = `900 ${F}px ${FA}`; x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = 14; x.fillText(text, w / 2, F * 0.98); x.strokeText(text, w / 2, F * 0.98); const A = x.getImageData(0, 0, w, h).data, INF = 1e9, d = new Float32Array(w * h); for (let i = 0; i < w * h; i++) d[i] = A[i * 4 + 3] > 127 ? INF : 0;
  const edt = (f, n, off, st) => { const v = new Int32Array(n), z = new Float32Array(n + 1), q = new Float32Array(n); for (let i = 0; i < n; i++) q[i] = f[off + i * st]; let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let i = 1; i < n; i++) { let s; do { const r = v[k]; s = (q[i] + i * i - q[r] - r * r) / (2 * i - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = i; z[k] = s; z[k + 1] = INF; } k = 0; for (let i = 0; i < n; i++) { while (z[k + 1] < i) k++; const r = v[k]; f[off + i * st] = q[r] + (i - r) * (i - r); } }; for (let a = 0; a < w; a++) edt(d, h, a, w); for (let b = 0; b < h; b++) edt(d, w, b * w, 1);
  let H1 = new Float32Array(w * h); for (let i = 0; i < w * h; i++) { const u = Math.min(1, Math.sqrt(d[i]) / F / R0); H1[i] = Math.sqrt(1 - (1 - u) * (1 - u)); } for (let it = 0; it < 9; it++) { const T = H1.slice(); for (let b = 1; b < h - 1; b++) for (let a = 1; a < w - 1; a++) { const i = b * w + a; if (d[i] > 0) H1[i] = (T[i] * 4 + (T[i - 1] + T[i + 1] + T[i - w] + T[i + w]) * 2 + T[i - w - 1] + T[i - w + 1] + T[i + w - 1] + T[i + w + 1]) / 16; } }
  const id = new Int32Array(w * h).fill(-1), P = [], N = [], I = []; for (const s of [1, -1]) { id.fill(-1); for (let b = 1; b < h - 1; b++) for (let a = 1; a < w - 1; a++) { const i = b * w + a; if (d[i] > 0 || d[i - 1] > 0 || d[i - w] > 0 || d[i - w - 1] > 0) { id[i] = P.length / 3; const z = H1[i] * puff; P.push((a - w / 2) / F, (F * 0.98 - b) / F, s * z); const gx = (H1[i + 1] - H1[i - 1]) * puff * F / 2, gy = -(H1[i + w] - H1[i - w]) * puff * F / 2, l = Math.hypot(gx, gy, 1); N.push(-gx / l, -gy / l, s / l); } } for (let b = 1; b < h - 2; b++) for (let a = 1; a < w - 2; a++) { const i = b * w + a; if (d[i] <= 0) continue; const q = [id[i], id[i + 1], id[i + w], id[i + w + 1]]; if (q.some(v => v < 0)) continue; if (s > 0) I.push(q[0], q[2], q[1], q[1], q[2], q[3]); else I.push(q[0], q[1], q[2], q[1], q[3], q[2]); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
export function word(key, o = {}) {
  const { depth = 0.2, bevel = 0.02, thick = 0.03, segs = 3, crease = 0.55 } = o;
  let g = new THREE.ExtrudeGeometry(outlines[key].shapes.map(toShape), { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: thick, bevelSegments: segs, curveSegments: 1 });
  g.translate(0, 0, -depth / 2); g.deleteAttribute('uv'); return toCreasedNormals(g, crease);
}
export function digits(key, o = {}) {   // each digit its own geometry around its own centre: [{g, x}]
  const { depth = 0.2, bevel = 0.018, thick = 0.03, segs = 3 } = o;
  return outlines[key].shapes.map(s => { const xs = s.outer.map(p => p[0]), x = (Math.min(...xs) + Math.max(...xs)) / 2;
    let g = new THREE.ExtrudeGeometry(toShape(s), { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: thick, bevelSegments: segs, curveSegments: 1 }); g.translate(-x, 0, -depth / 2); g.deleteAttribute('uv'); return { g: toCreasedNormals(g, 0.55), x }; }).sort((a, b) => a.x - b.x);
}
export const outline = k => outlines[k];
export function rbox(w, h, d, r = 0.05, segs = 3) { const s = new THREE.Shape(), x = w / 2 - 0, y = h / 2; r = Math.min(r, x, y);
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  const b = Math.min(0.02, d * 0.3), g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: segs, bevelOffset: -b, curveSegments: 8 }); g.translate(0, 0, -(d - 2 * b) / 2); return toCreasedNormals(g, 0.5); }
// ---------- 2D canvases
export const FA = 'Vaz', num = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
export function canvasTex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle'; draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = o.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { x, c }; return t; }
export function type(x, s, px, py, size, o = {}) { x.save(); x.font = `${o.w || 900} ${size}px ${FA}`; x.textAlign = o.align || 'center'; x.textBaseline = 'middle'; x.direction = o.dir || 'rtl'; x.globalAlpha *= o.a ?? 1;
  if (o.shadow) { x.shadowColor = o.shadow; x.shadowBlur = o.blur || 24; x.shadowOffsetY = o.sy || 0; } x.fillStyle = o.fill || C.ink; x.fillText(s, px, py); x.restore(); }
export const goldFill = (x, y0, y1) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#FFF0B8'); g.addColorStop(0.45, '#E8C96A'); g.addColorStop(0.75, '#D4AF37'); g.addColorStop(1, '#A87F1F'); return g; };
export function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }
// ---------- renderer
export const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; document.body.appendChild(canvas);
export const R = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
R.setPixelRatio(1); R.setSize(W, H, false); R.toneMapping = THREE.NoToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.autoClear = true;
const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
let SS = 1, scn, acc; const mips = [0, 1, 2, 3, 4].map(i => [rt(W >> (i + 1), H >> (i + 1)), rt(W >> (i + 1), H >> (i + 1))]);
export function setScale(s) { SS = s; scn?.dispose(); acc?.dispose(); scn = rt(Math.round(W * s), Math.round(H * s), { depthBuffer: true }); acc = rt(Math.round(W * s), Math.round(H * s), { type: THREE.FloatType }); }
setScale(1);
const vs = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const pass = (fs, u, o = {}) => new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 vUv;' + fs, uniforms: u, depthTest: false, depthWrite: false, ...o }));
const add = pass('uniform sampler2D t; uniform float k; void main(){ vec3 c=texture2D(t,vUv).rgb; c=min(max(c,0.),vec3(9.)); gl_FragColor=vec4(c*k,1.); }', { t: { value: null }, k: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true });
const down = pass('uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1., (i==0||i==2)?-1.:1.); c+=texture2D(t,vUv+o*px).rgb; } c*=.25; float l=max(c.r,max(c.g,c.b)); if(th>0.) c*=smoothstep(th,th*2.2,l); gl_FragColor=vec4(c,1.); }', { t: { value: null }, px: { value: new THREE.Vector2() }, th: { value: 0 } });
const blur = pass('uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,vUv).rgb*.227; c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316; c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.0705; gl_FragColor=vec4(c,1.); }', { t: { value: null }, d: { value: new THREE.Vector2() } });
const ov = document.createElement('canvas'); ov.width = W; ov.height = H; export const ox = ov.getContext('2d'); const ovT = new THREE.CanvasTexture(ov); ovT.colorSpace = THREE.NoColorSpace; ovT.premultiplyAlpha = true; ovT.generateMipmaps = false; ovT.minFilter = THREE.LinearFilter;
const fin = pass(`uniform sampler2D t,b0,b1,b2,b3,b4,o; uniform float bl,ex,vg,tm,fade,ca; uniform vec3 tint;
 vec3 aces(vec3 x){ x*=.72; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
 float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
 void main(){ vec2 q=vUv-.5; vec2 d=q*dot(q,q)*ca; vec3 c=vec3(texture2D(t,vUv+d).r,texture2D(t,vUv).g,texture2D(t,vUv-d).b);
  vec3 b=texture2D(b0,vUv).rgb*.30+texture2D(b1,vUv).rgb*.26+texture2D(b2,vUv).rgb*.20+texture2D(b3,vUv).rgb*.15+texture2D(b4,vUv).rgb*.13; c+=b*bl; c*=ex*tint;
  float v=1.-vg*smoothstep(.25,.95,length(q*vec2(.92,1.))*1.35); c*=v; c=aces(c); c=pow(c,vec3(1./2.2)); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);
  float g=h(gl_FragCoord.xy*.5+fract(tm*7.13)*311.)-.5; c+=g*.028*(1.-c.g*.6); c*=fade; vec4 u=texture2D(o,vUv); c=u.rgb+c*(1.-u.a); gl_FragColor=vec4(c,1.); }`,
  { t: { value: null }, b0: { value: null }, b1: { value: null }, b2: { value: null }, b3: { value: null }, b4: { value: null }, o: { value: ovT }, bl: { value: 0.9 }, ex: { value: 1 }, vg: { value: 0.55 }, tm: { value: 0 }, fade: { value: 1 }, ca: { value: 0.012 }, tint: { value: new THREE.Vector3(1, 1, 1) } });
// ---------- a glossy black floor (y = 0): the scene mirrored once per frame, blurred with distance
const refl = rt(W / 2, H / 2, { depthBuffer: true }), rA = rt(W / 4, H / 4), rB = rt(W / 4, H / 4), rcam = new THREE.PerspectiveCamera(), rmat = new THREE.Matrix4();
export function mirrorFloor(size = 60, o = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({ uniforms: { t: { value: refl.texture }, s: { value: rA.texture }, m: { value: rmat }, k: { value: o.k ?? 0.55 }, base: { value: new THREE.Color(o.base ?? 0x05070b) }, far: { value: o.far ?? 16 }, bg: { value: new THREE.Color(o.bg ?? 0x04060a) }, rough: { value: o.rough ?? 1 } },
    vertexShader: 'uniform mat4 m; varying vec4 vR; varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vR=m*w; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform sampler2D t,s; uniform float k,far,rough; uniform vec3 base,bg; varying vec4 vR; varying vec3 vW; float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){ vec3 V=normalize(cameraPosition-vW); float fr=pow(1.-max(V.y,0.),3.); vec2 uv=vR.xy/vR.w; float q=n(vW.xz*3.)*.6+n(vW.xz*11.)*.4; uv+=(q-.5)*.008*rough; vec3 r=vec3(0.); for(int i=-3;i<=3;i++) r+=texture2D(s,uv+vec2(0.,float(i)*.007*rough)).rgb; r=mix(r/7.,texture2D(t,uv).rgb,.22*(1.-q)); vec3 c=base*(.7+.6*q)+min(r,vec3(5.))*(k*(.35+.65*fr)); float d=length(vW.xz); c=mix(c,bg,smoothstep(far*.25,far,d)); gl_FragColor=vec4(c,1.); }` }));
  m.rotation.x = -Math.PI / 2; m.userData.mirror = true; return m;
}
function mirror(scene, cam) {
  const fl = []; scene.traverse(o => { if (o.userData.mirror || o.userData.noMirror) fl.push([o, o.visible]); }); if (!fl.some(f => f[0].userData.mirror && f[1])) return;
  cam.updateMatrixWorld(); const p = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld), q = new THREE.Vector3(0, 0, -1).applyMatrix4(new THREE.Matrix4().extractRotation(cam.matrixWorld)).add(p), u = new THREE.Vector3(0, 1, 0).applyMatrix4(new THREE.Matrix4().extractRotation(cam.matrixWorld));
  rcam.position.set(p.x, -p.y, p.z); rcam.up.set(u.x, -u.y, u.z); rcam.lookAt(q.x, -q.y, q.z); rcam.near = cam.near; rcam.far = cam.far; rcam.updateMatrixWorld(); rcam.projectionMatrix.copy(cam.projectionMatrix); rcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
  rmat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(rcam.projectionMatrix).multiply(rcam.matrixWorldInverse);
  // a point above the floor and its reflection share the pixel of the floor point seen by the mirrored camera
  for (const [o] of fl) o.visible = false; R.setRenderTarget(refl); R.clear(); R.render(scene, rcam); for (const [o, v] of fl) o.visible = v;
  down.material.uniforms.t.value = refl.texture; down.material.uniforms.px.value.set(0.5 / refl.width, 0.5 / refl.height); down.material.uniforms.th.value = 0; R.setRenderTarget(rA); down.render(R); for (const it of [1, 1.6, 2.4]) { blur.material.uniforms.t.value = rA.texture; blur.material.uniforms.d.value.set(it / rA.width, 0); R.setRenderTarget(rB); blur.render(R); blur.material.uniforms.t.value = rB.texture; blur.material.uniforms.d.value.set(0, it * 1.4 / rA.height); R.setRenderTarget(rA); blur.render(R); }
}
// ---------- studio light: a dark room with warm strips and one cool rim, as an environment map
export function studio(o = {}) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x05060a); const P = (w, h, c, k, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  const w = o.warm ?? 1, c = o.cool ?? 1; P(7, 1.6, 0xfff0d0, 11 * w, [0, 7, 3]); P(1.2, 9, 0xffd9a0, 9 * w, [-7, 1, 3]); P(1, 8, 0xffe6c0, 7 * w, [7, 2, 1.5]); P(2, 6, 0x6f9cff, 3.2 * c, [6, 0, -6]); P(2, 6, 0x4d78d8, 2.2 * c, [-6, 1, -6]); P(10, 0.5, 0xffc878, 5 * w, [0, -1.5, 8]); P(12, 12, 0x2a2015, 0.6, [0, -8, 0]); P(18, 12, 0x5c4a2c, 0.75 * w, [0, 2, 12]); P(1.5, 9, 0xfff2d8, 5.5 * w, [-3.1, 1.5, 9]); P(0.7, 9, 0xfff2d8, 4.5 * w, [0.6, 1.5, 9.4]); P(1.9, 9, 0xffe7bf, 4.5 * w, [3.6, 1.5, 9]); P(9, 1.1, 0xfff4dd, 4 * w, [0, 5.4, 8]);
  if (o.red) P(3, 7, 0xff2a10, 6 * o.red, [-5, 0, 5]); const g = new THREE.PMREMGenerator(R), t = g.fromScene(s, 0.02).texture; return t;
}
// gold with a slightly uneven, hand-cast surface, so flat letter faces carry moving reflections
export const gold = (o = {}) => { const { wave = 0.085, freq = 1, ...q } = o, m = new THREE.MeshStandardMaterial({ color: 0xf0c25a, metalness: 1, roughness: 0.2, envMapIntensity: 1.15, ...q });
  if (wave) { m.onBeforeCompile = h => { h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;');
    h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{ vec3 p=vOP*${freq.toFixed(2)}; vec3 w=vec3(sin(p.y*6.1+1.7*sin(p.x*4.3)),sin(p.x*5.3+1.9*sin(p.y*5.7+1.)),sin(p.x*4.7+p.y*6.9+p.z*5.)); w+=.35*vec3(sin(p.y*17.+2.*sin(p.x*13.)),sin(p.x*15.+2.*sin(p.y*19.)),0.); normal=normalize(normal+${wave.toFixed(3)}*w); }`); }; m.customProgramCacheKey = () => 'g' + wave + '_' + freq; } return m; };
export const dark = (o = {}) => new THREE.MeshStandardMaterial({ color: 0x0b0e14, metalness: 0.6, roughness: 0.32, envMapIntensity: 0.9, ...o });
export const glow = (c, k = 1, o = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), ...o });
const dotT = canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }, { data: 1 });
export const softDot = dotT;
export function dust(n, box, o = {}) {   // drifting gold dust: camera-facing points
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { p[i * 3] = (rnd(i, 1) - .5) * box[0] + (box[3] || 0); p[i * 3 + 1] = rnd(i, 2) * box[1] + (box[4] || 0); p[i * 3 + 2] = (rnd(i, 3) - .5) * box[2] + (box[5] || 0); s[i * 2] = rnd(i, 4); s[i * 2 + 1] = rnd(i, 5); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 2));
  const m = new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, c: { value: new THREE.Color(o.c || '#E8C96A').multiplyScalar(o.k || 1) }, z: { value: (o.size || 0.03) * H * 1.1 }, h: { value: box[1] }, y0: { value: box[4] || 0 }, d: { value: dotT }, a: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec2 s; uniform float t,z,h,y0; varying float a; void main(){ vec3 p=position; p.x+=sin(t*.5+s.x*30.)*.25; p.y=y0+mod(p.y-y0+t*(.05+.16*s.y),h); p.z+=cos(t*.4+s.y*30.)*.2; vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp(z*(.35+s.x)/max(.2,-q.z),1.,90.); a=(.25+.75*s.y)*(.55+.45*sin(t*1.7+s.x*40.))*smoothstep(.2,1.2,-q.z); }',
    fragmentShader: 'uniform sampler2D d; uniform vec3 c; varying float a; void main(){ float k=texture2D(d,gl_PointCoord).r; gl_FragColor=vec4(c*k*a,1.); }' }); const q = new THREE.Points(g, m); q.frustumCulled = false; q.userData.noMirror = true; q.tick = t => { m.uniforms.t.value = t; }; return q;
}
export function label(draw, w, h, sx, o = {}) { const t = canvasTex(w, h, draw); const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sx * h / w), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, ...o })); m.material.color.multiplyScalar(o.k || 1); return m; }
// ---------- shots
export const shots = []; export function shot(a, b, make) { const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, W / H, 0.02, 120); const s = { a, b, scene, cam, ...make(scene, cam) }; shots.push(s); return s; }
export function look(cam, p, l, fov, sh = [0, 0, 0], roll = 0) { cam.position.set(p[0] + sh[0], p[1] + sh[1], p[2]); cam.up.set(0, 1, 0); cam.lookAt(l[0] + sh[0], l[1] + sh[1], l[2]); cam.rotateZ(roll + sh[2]); if (fov) cam.fov = fov; cam.updateProjectionMatrix(); }
const at = t => shots.find(s => t >= s.a && t < s.b) || (t < shots[0].a ? shots[0] : shots[shots.length - 1]);
export function frame(t, N, overlay, shutter = 0.6) {
  const s = at(t); N = Math.max(1, Math.round(N * (s.n ? s.n(t) : 1))); s.scene.updateMatrixWorld(); s.update(t); R.setClearColor(s.clear ?? 0x04060a, 1); s.scene.updateMatrixWorld();
  R.shadowMap.needsUpdate = true; mirror(s.scene, s.cam);
  R.setRenderTarget(acc); R.setClearColor(0, 1); R.clear();
  for (let i = 0; i < N; i++) {
    const ti = t + ((i + 0.5) / N - 0.5) * shutter / FPS, tt = clamp(ti, s.a, s.b); s.update(tt); s.cam.setViewOffset(W, H, (frac((i + 1) * 0.7548777) - 0.5) * 1.1, (frac((i + 1) * 0.5698403) - 0.5) * 1.1, W, H); s.cam.updateProjectionMatrix();
    R.setRenderTarget(scn); R.setClearColor(s.clear ?? 0x04060a, 1); R.clear(); R.render(s.scene, s.cam); R.autoClear = false; add.material.uniforms.t.value = scn.texture; add.material.uniforms.k.value = 1 / N; R.setRenderTarget(acc); add.render(R); R.autoClear = true;
  }
  s.cam.clearViewOffset(); let src = acc.texture, w = acc.width, h = acc.height;
  for (let i = 0; i < 5; i++) { const [a, b] = mips[i]; down.material.uniforms.t.value = src; down.material.uniforms.px.value.set(0.5 / w, 0.5 / h); down.material.uniforms.th.value = i ? 0 : 0.85; R.setRenderTarget(a); down.render(R); src = a.texture; w = a.width; h = a.height; }
  for (let i = 0; i < 5; i++) for (const it of [1, 1.8]) { const [a, b] = mips[i]; blur.material.uniforms.t.value = a.texture; blur.material.uniforms.d.value.set(it / a.width, 0); R.setRenderTarget(b); blur.render(R); blur.material.uniforms.t.value = b.texture; blur.material.uniforms.d.value.set(0, it / a.height); R.setRenderTarget(a); blur.render(R); }
  ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalAlpha = 1; ox.clearRect(0, 0, W, H); overlay(ox, t, s); ovT.needsUpdate = true;
  const u = fin.material.uniforms, P = s.post ? s.post(t) : {}; u.t.value = acc.texture; mips.forEach((m, i) => { u['b' + i].value = m[0].texture; }); u.bl.value = P.bloom ?? 0.9; u.ex.value = P.ex ?? 1; u.fade.value = P.fade ?? 1; u.vg.value = P.vig ?? 0.55; u.ca.value = P.ca ?? 0.012; u.tm.value = t; R.setRenderTarget(null); fin.render(R);
}
