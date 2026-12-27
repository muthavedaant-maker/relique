import * as T from 'three';
import { LOOKS } from './looks.js';
import { DIGS, TODAY, PLAY_URL } from './digs.js';
import { landmark, relic } from './models.js';

const $ = id => document.getElementById(id), { sin, cos, PI, min, max, abs, exp } = Math, R = PI / 180;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const LONG = { 'Dem. Rep. Congo': 'Democratic Republic of the Congo', 'Central African Rep.': 'Central African Republic', 'Dominican Rep.': 'Dominican Republic', 'Bosnia and Herz.': 'Bosnia and Herzegovina', 'S. Sudan': 'South Sudan', 'W. Sahara': 'Western Sahara', 'Eq. Guinea': 'Equatorial Guinea', 'Czechia': 'Czech Republic', 'eSwatini': 'Eswatini', 'Solomon Is.': 'Solomon Islands', 'Marshall Is.': 'Marshall Islands', 'Falkland Is.': 'Falkland Islands', 'Fr. Polynesia': 'French Polynesia', 'N. Cyprus': 'Northern Cyprus', 'Côte d\'Ivoire': 'Ivory Coast', 'St. Kitts and Nevis': 'Saint Kitts and Nevis', 'Antigua and Barb.': 'Antigua and Barbuda', 'St. Vin. and Gren.': 'Saint Vincent and the Grenadines' };
const full = n => LONG[n] || n;
const dir = (lon, lat, r = 1) => new T.Vector3(r * cos(lat * R) * sin(lon * R), r * sin(lat * R), r * cos(lat * R) * cos(lon * R));

/* ---------- colours shared by every material ---------- */
const U = { L: { value: new T.Vector3(.55, .62, .56).normalize() }, time: { value: 0 }, res: { value: new T.Vector2(1, 1) }, sunAt: { value: new T.Vector2() }, C: { value: new T.Vector3() }, rad: { value: 1 } };
const KEYS = ['top', 'mid', 'low', 'sun', 'haze', 'lit', 'shade', 'leaf', 'sea', 'shoal', 'mark', 'g1', 'g2', 'g3', 'hot'];
for (const k of KEYS) U[k] = { value: new T.Color(LOOKS[TODAY][k]) };
U.sunAt.value.set(...LOOKS[TODAY].sunAt);
let look = LOOKS[TODAY];
const goal = Object.fromEntries(KEYS.map(k => [k, new T.Color(look[k])])), goalSun = new T.Vector2(...look.sunAt);
const wear = k => { look = LOOKS[k]; for (const c of KEYS) goal[c].set(look[c]); goalSun.set(...look.sunAt); };

const NEEDS = `uniform vec3 L,top,mid,low,sun,haze,lit,shade,leaf,sea,shoal,mark,g1,g2,g3,hot,C;uniform vec2 res,sunAt;uniform float time,rad;
vec3 air(vec3 c,vec3 wp){vec3 n=normalize(wp-C);float d=1.-clamp(n.z,0.,1.);float up=smoothstep(-.5,1.,n.y);return mix(c,mix(haze,low,.35),smoothstep(.35,1.05,d)*(.45+.47*up));}
float band(float x){return smoothstep(-.35,.95,x);}`;
const OUT = `\n#include <colorspace_fragment>`;
const mat = (vs, fs, o = {}) => new T.ShaderMaterial({ uniforms: { ...U, ...(o.u || {}) }, vertexShader: vs, fragmentShader: NEEDS + fs, ...(o.p || {}) });

/* ---------- renderer ---------- */
const canvas = $('stage');
let gl; try { gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { document.body.classList.add('no3d'); $('load').textContent = 'This browser can’t draw the globe. You can still play today’s dig.'; throw new Error('WebGL is off'); }
const scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .1, 60); cam.position.z = 9;
const globe = new T.Group(), spin = new T.Group(); globe.add(spin); scene.add(globe);

/* sky: gradient, sun, drifting streaks of cloud, a few stars when it is dark */
const quad = new T.PlaneGeometry(2, 2);
const sky = new T.Mesh(quad, mat(`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}`, `varying vec2 v;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*8.7)*.08;}
void main(){vec2 p=(v-.5)*res/min(res.x,res.y);float y=v.y;
vec3 c=mix(low,mid,smoothstep(.26,.66,y));c=mix(c,top,smoothstep(.56,1.08,y));
vec2 s=p-sunAt*vec2(res.x/min(res.x,res.y)*.98,res.y/min(res.x,res.y))*vec2(1.,.5);float d=length(s);
c+=sun*(.34*exp(-d*3.4)+.22*exp(-d*9.));
float k=fb(vec2(p.x*1.1+time*.006,p.y*7.5));float w=smoothstep(.5,.8,k)*smoothstep(.25,.5,y)*(1.-smoothstep(.75,1.,y));c=mix(c,mix(low,sun,.5),w*.42);
c=mix(c,sun,smoothstep(.092,.088,d));
float dark=1.-smoothstep(.02,.14,dot(top,vec3(.3,.6,.1)));vec2 q=floor(gl_FragCoord.xy/3.);c+=step(.9988,h(q))*dark*smoothstep(.6,.95,y)*(.5+.5*sin(time*1.5+h(q+4.)*40.))*.8;
c+=(h(gl_FragCoord.xy)-.5)/160.;gl_FragColor=vec4(c,1.);${OUT}}`, { p: { depthWrite: false, depthTest: false } }));
sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
/* glow around the globe */
const glow = new T.Mesh(quad, mat(`varying vec2 v;uniform vec3 C;uniform float rad;void main(){v=(uv-.5)*3.2;gl_Position=projectionMatrix*viewMatrix*vec4(C+vec3(position.xy*1.6*rad,-.2),1.);}`, `varying vec2 v;void main(){float d=length(v);float up=smoothstep(-.8,1.,v.y);float a=exp(-max(d-.98,0.)*7.)*(.25+.6*up)*smoothstep(1.6,1.15,d);gl_FragColor=vec4(mix(haze,sun,.35),a);${OUT}}`, { p: { transparent: true, depthWrite: false } }));
glow.renderOrder = -5; glow.frustumCulled = false; scene.add(glow);

/* ---------- data ---------- */
const pull = async (u, w) => { const r = await fetch(u); if (!r.ok) throw new Error(u); const b = await r.arrayBuffer(); step(w); return b; };
let got = 0; const step = w => { got += w; $('load').textContent = 'Shaping the globe, ' + Math.round(got) + '%'; };
const pic = (u, w) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { step(w); ok(i); }; i.onerror = no; i.src = u; });
const tex = i => { const t = new T.Texture(i); t.wrapS = T.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; return t; };
const [bin, list, idsPic, reliefPic, seaPic, heightPic] = await Promise.all([pull('data/globe.json', 50).then(b => Uint8Array.from(atob(JSON.parse(new TextDecoder().decode(b)).base64), c => c.charCodeAt(0)).buffer), pull('data/countries.json', 10).then(b => JSON.parse(new TextDecoder().decode(b))), pic('data/ids.png', 10), pic('data/relief.webp', 10), pic('data/sea.webp', 10), pic('data/height.png', 10)]).catch(e => { $('load').textContent = 'The globe didn’t load. Refresh to try again.'; throw e; });
const read = i => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return { w: i.width, h: i.height, d: x.getImageData(0, 0, i.width, i.height).data }; };
const ids = read(idsPic), hgt = read(heightPic);
const px = (m, lon, lat) => m.d[(min(m.h - 1, max(0, (90 - lat) / 180 * m.h | 0)) * m.w + (((lon + 180) / 360 * m.w | 0) + m.w) % m.w) * 4];
const byName = new Map(list.map((c, i) => [c.n, i])), digOf = new Array(list.length).fill(null);
for (const k in DIGS) for (const n of DIGS[k].countries) if (byName.has(n)) digOf[byName.get(n)] = k;

/* ---------- land: every country is its own raised slab ---------- */
const N = 256, state = new Float32Array(N * 4), lift = new Float32Array(N), warm = new Float32Array(N), stateTex = new T.DataTexture(state, N, 1, T.RGBAFormat, T.FloatType);
list.forEach((c, i) => { state[i * 4 + 2] = [.0, .32, .55, .78, 1][c.c]; state[i * 4 + 3] = c.n === 'Antarctica' || c.n === 'Greenland' ? 1 : 0; }); stateTex.needsUpdate = true;
{
  const head = new Uint32Array(bin, 0, 2), V = head[0], q = new Int16Array(bin, 8, V * 3), o2 = 8 + V * 6 + (4 - V * 6 % 4) % 4, k = new Uint8Array(bin, o2, V * 2), o3 = o2 + V * 2 + (4 - V * 2 % 4) % 4;
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(q, 3, true)); g.setAttribute('kind', new T.BufferAttribute(k, 2)); g.setIndex(new T.BufferAttribute(new Uint32Array(bin, o3, head[1]), 1));
  const VS = `attribute vec2 kind;uniform sampler2D st,ht;varying vec3 n,wp,o;varying float up,cap,tone,ice,hotk;
  void main(){vec4 s=texture2D(st,vec2((kind.x+.5)/256.,.5));vec3 p=normalize(position);o=p;vec2 uv=vec2(atan(p.x,p.z)/6.2831853+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5);
  float e=texture2D(ht,uv).r;up=kind.y>.5?1.:0.;cap=kind.y>.5&&kind.y<1.5?1.:0.;tone=s.z;ice=s.w;hotk=s.y;
  float r=up>.5?1.016+e*.055+s.x:.975;vec4 w=modelMatrix*vec4(p*r,1.);wp=w.xyz;n=normalize(mat3(modelMatrix)*p);gl_Position=projectionMatrix*viewMatrix*w;}`;
  const land = new T.Mesh(g, mat(VS, `uniform sampler2D rl;varying vec3 n,wp,o;varying float up,cap,tone,ice,hotk;
  void main(){float l=band(dot(n,L));vec3 p=normalize(o);vec2 uv=vec2(atan(p.x,p.z)/6.2831853+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5);float r=texture2D(rl,uv).r-.5;
  vec3 a=mix(mix(lit,shade,.16),mix(lit,sun,.5),tone);a=mix(a,mix(lit,leaf,.55),smoothstep(.45,.62,tone)*(1.-smoothstep(.7,.85,tone)));a=mix(a,mix(sun,vec3(1.),.4),ice);a=mix(a,hot,hotk);
  vec3 b=mix(shade,a,.34);vec3 c=mix(b,a,clamp(l+r*1.5,0.,1.15));
  if(cap<.5){float k=up;float s=fract(k*3.);vec3 w1=mix(shade,lit,.55),w2=mix(shade,lit,.2),w3=shade*.8;c=(k>.72?w1:k>.42?w3:w2);c=mix(c*.8,c*1.1,l);c=mix(c,hot,hotk*step(.72,k)*.6);}
  gl_FragColor=vec4(air(c,wp),1.);${OUT}}`, { u: { st: { value: stateTex }, ht: { value: tex(heightPic) }, rl: { value: tex(reliefPic) } }, p: { side: T.DoubleSide } })); land.frustumCulled = false; spin.add(land);
}
/* sea */
spin.add(new T.Mesh(new T.SphereGeometry(1, 128, 96), mat(`varying vec3 n,wp,o;void main(){o=normalize(position);vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;n=normalize(mat3(modelMatrix)*o);gl_Position=projectionMatrix*viewMatrix*w;}`, `uniform sampler2D sm;varying vec3 n,wp,o;
void main(){vec3 p=normalize(o);vec2 uv=vec2(atan(p.x,p.z)/6.2831853+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5);float s=texture2D(sm,uv).r;float l=band(dot(n,L));
vec3 c=mix(mix(sea,top,.45)*.8,sea,l);c=mix(c,shoal,smoothstep(.35,1.,s)*.55*(.4+.6*l));float f=smoothstep(.025,.0,abs(fract(s*3.-time*.05)-.5)-.0)*smoothstep(.3,.9,s);c=mix(c,mix(shoal,sun,.6),f*.45*l);
vec3 h=normalize(L+vec3(0.,0.,1.));float g=pow(max(dot(n,h),0.),26.);c+=sun*g*.3;gl_FragColor=vec4(air(c,wp),1.);${OUT}}`, { u: { sm: { value: tex(seaPic) } } })));

/* ---------- things standing on the land ---------- */
const solid = (own = false) => mat(`attribute vec3 color;varying vec3 n,wp,k;varying float y;void main(){k=color;mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=modelMatrix*instanceMatrix;
#endif
vec4 w=m*vec4(position,1.);wp=w.xyz;y=position.y;n=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
  `uniform float mode;varying vec3 n,wp,k;varying float y;void main(){vec3 N=normalize(n);float l=band(dot(N,L));vec3 a=mode<.5?mark*k:mode<1.5?mix(leaf,lit,.18)*k:k;vec3 b=mode<1.5?a*mix(shade,vec3(1.),.6):a*mix(shade,vec3(1.),.3);
  vec3 c=mix(b,a,l);if(mode>1.5){float s=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.),40.);float rim=pow(1.-max(N.z,0.),3.);c+=sun*s*.4+haze*rim*.45;gl_FragColor=vec4(c,1.);}else gl_FragColor=vec4(air(c,wp),1.);${OUT}}`, { u: { mode: { value: own === 'relic' ? 2 : own === 'leaf' ? 1 : 0 } }, p: { side: T.DoubleSide } });
const stone = solid(), leafy = solid('leaf'), clayed = solid('relic'); clayed.transparent = true; // drawn after the light behind it
const plant = (o, lon, lat, r, s, yaw = 0) => { const d = dir(lon, lat); o.position.copy(d).multiplyScalar(r); const n = d.clone(), e = new T.Vector3(cos(lon * R), 0, -sin(lon * R)), z = new T.Vector3().crossVectors(e, n); o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(e, n, z)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw)); o.scale.setScalar(s); return o; };
const ground = (lon, lat) => 1.014 + px(hgt, lon, lat) / 255 * .055;
const marks = {}, SIZE = { india: .17, america: .17, mexico: .165, china: .2, arab: .17, nigeria: .125, italy: .15 };
for (const k in DIGS) { const d = DIGS[k], m = plant(new T.Mesh(landmark(k), stone), d.lon, d.lat, ground(d.lon, d.lat), SIZE[k], .45); m.userData.dig = k; marks[k] = m; spin.add(m); }
for (const [k, lon, lat, s] of [['paris', 2.3, 47.6, .085], ['fuji', 138, 35.8, .06], ['giza', 30, 28, .09]]) spin.add(plant(new T.Mesh(landmark(k), stone), lon, lat, ground(lon, lat), s, .4));
/* trees, away from deserts, ice and landmarks */
{
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const dry = [[-17, 34, 15, 33], [34, 60, 12, 36], [113, 143, -31, -19], [75, 112, 36, 47], [12, 24, -30, -18], [52, 72, 25, 46], [-118, -103, 27, 40], [-72, -66, -28, -18], [68, 74, 24, 29]];
  const spots = []; for (let t = 0; spots.length < 1500 && t < 60000; t++) { const lat = Math.asin(rnd() * 1.55 - .68) / R, lon = rnd() * 360 - 180, c = px(ids, lon, lat); if (!c || lat > 68 || lat < -54 || list[c - 1].n === 'Greenland') continue; if (dry.some(b => lon > b[0] && lon < b[1] && lat > b[2] && lat < b[3]) && rnd() < .96) continue; if (!px(ids, lon + .8, lat) || !px(ids, lon - .8, lat) || !px(ids, lon, lat - .8)) continue; if (px(hgt, lon, lat) > 95) continue;
    const grove = sin(lon * .31 + lat * .12) + sin(lat * .43 - lon * .17) + (abs(lat) < 9 || lat > 48 ? .7 : 0); if (grove < .25 + rnd() * .5) continue;
    if (Object.values(DIGS).some(d => Math.hypot((lon - d.lon) * cos(lat * R), lat - d.lat) < 11 * .95)) continue; spots.push([lon, lat, c - 1]); }
  const cone = new T.ConeGeometry(.5, 1.7, 6); cone.translate(0, .85, 0); const ball = new T.IcosahedronGeometry(.62, 1); ball.scale(1, 1.15, 1); ball.translate(0, .7, 0);
  for (const [g, keep] of [[cone, l => l > 40], [ball, l => l <= 40]]) { const s = spots.filter(p => keep(abs(p[1]))), n = g.attributes.position.count, col = new Float32Array(n * 3).fill(1); g.setAttribute('color', new T.BufferAttribute(col, 3)); const m = new T.InstancedMesh(g, leafy, s.length), o = new T.Object3D(); s.forEach((p, i) => { plant(o, p[0], p[1], ground(p[0], p[1]) - .001, .013 + rnd() * .013); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; spin.add(m); }
  /* sails */
  const hull = new T.BufferGeometry(); const S = [[0, .1, 0, 0, 1.5, 0, .75, .16, 0], [0, .1, 0, 0, 1.1, 0, -.5, .16, 0], [-.7, .1, 0, .8, .1, 0, 0, -.12, .16], [-.7, .1, 0, .8, .1, 0, 0, -.12, -.16]].flat(); hull.setAttribute('position', new T.Float32BufferAttribute(S, 3)); hull.computeVertexNormals(); hull.setAttribute('color', new T.Float32BufferAttribute(S.map((_, i) => i < 18 ? 1 : .5), 3));
  for (const [lon, lat, y] of [[66, 13, .4], [88, 12, 2.6], [-40, 32, .8], [-28, 12, 3], [-130, 22, .5], [4, -8, .9], [72, -8, 2.2], [128, 24, .6], [18, 36, .2], [-88, 25, 2.8], [60, -24, .9], [150, 8, .2]]) spin.add(plant(new T.Mesh(hull, stone), lon, lat, 1.001, .032, y));
}
/* clouds: soft flat puffs that circle slowly */
const clouds = new T.Group(); spin.add(clouds);
{ const g = new T.SphereGeometry(1, 20, 14), m = mat(`varying vec3 n,wp;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);wp=p.xyz;n=normalize(mat3(modelMatrix*instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`, `varying vec3 n,wp;void main(){vec3 c=mix(mix(mid,low,.6),mix(sun,vec3(1.),.4),band(dot(normalize(n),L)+.15));gl_FragColor=vec4(air(c,wp),1.);${OUT}}`);
  const spec = [[95, 4], [60, -14], [-55, 40], [-30, -8], [-120, 8], [20, -32], [128, -4], [165, 30], [-85, -38], [48, 52], [-10, 22], [112, 56], [-150, -20], [-72, 12]], im = new T.InstancedMesh(g, m, spec.length * 5), base = new T.Object3D(), o = new T.Object3D(); let i = 0;
  spec.forEach(([lon, lat], c) => { plant(base, lon, lat, 1.13 + (c % 3) * .02, 1, sin(c * 2.3) * .25); base.updateMatrix(); [[0, .052, 0], [.055, .038, .008], [-.055, .036, -.006], [.1, .024, 0], [-.095, .022, .006]].forEach(([x, r, z]) => { o.position.set(x, r * .32, z); o.scale.set(r * 1.25, r * .5, r * .7); o.updateMatrix(); im.setMatrixAt(i++, new T.Matrix4().multiplyMatrices(base.matrix, o.matrix)); }); }); im.frustumCulled = false; clouds.add(im); }

/* ---------- relics: held up in front of the globe once found ---------- */
const relics = {}, hold = new T.Group(); scene.add(hold);
for (const k in DIGS) { const g = relic(k); g.translate(0, -.5, 0); const m = new T.Mesh(g, clayed); m.visible = false; relics[k] = m; hold.add(m); }
const halo = new T.Mesh(quad, mat(`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position*1.5,1.);}`, `uniform float on;varying vec2 v;void main(){float d=length(v)*2.,a=atan(v.y,v.x);float ray=.62+.38*sin(a*9.+time*.25)*sin(a*5.-time*.18);gl_FragColor=vec4(sun,on*(exp(-d*3.2)*.95+.32*ray*exp(-d*2.4))*smoothstep(1.,.55,d));${OUT}}`, { u: { on: { value: 0 } }, p: { transparent: true, depthWrite: false, depthTest: false } })); halo.position.z = -.5; halo.renderOrder = 5; hold.add(halo); for (const k in relics) relics[k].renderOrder = 6;
/* flying soil */
const NB = 150, soil = new T.InstancedMesh(new T.TetrahedronGeometry(.016), solid('relic'), NB), bits = []; soil.geometry.setAttribute('color', new T.Float32BufferAttribute(Array.from({ length: soil.geometry.attributes.position.count * 3 }, (_, i) => [.42, .22, .14][i % 3]), 3)); soil.frustumCulled = false; soil.visible = false; spin.add(soil);

/* ---------- state ---------- */
// The game saves a best score per culture on this device. A finished round there means its relic is already found here.
const earned = k => { try { return Number(localStorage.getItem('relique-best-' + k)) > 0; } catch { return false; } };
const S = { dig: TODAY, country: byName.get('India'), found: new Set(Object.keys(DIGS).filter(earned)), hover: -1, yaw: -40, tilt: 4, zoom: 1, tz: 1, vy: 0, vt: 0, to: null, busy: false, pop: 0, idle: 0 };
const AIM = 40;                                // a chosen place sits this many degrees above the middle, so its landmark is seen from the side
const face = (lon, lat) => { let y = lon; while (y - S.yaw > 180) y -= 360; while (y - S.yaw < -180) y += 360; S.to = [y, max(-66, min(62, lat - AIM))]; S.vy = S.vt = 0; };
const say = () => {
  const k = S.dig, c = S.country, d = k && DIGS[k], has = k && S.found.has(k), b = $('go'), a = $('play'), two = $('again');
  const cn = c >= 0 ? full(list[c].n) : '';
  $('name').textContent = has ? d.relic : k === TODAY ? 'Today we dig in India' : k ? (k === 'arab' && !DIGS.arab.whole ? 'Dig in ' + d.name : 'Dig in ' + d.name) : cn;
  $('about').textContent = has ? d.about : k === TODAY ? 'Seven questions, 25 seconds each. The rarer your answer, the deeper you dig.' : k ? 'Something is buried here. The questions aren’t written yet, so this preview digs straight down to it.' : 'No dig here yet. The nearest one is in ' + DIGS[near(c)].name + '.';
  a.hidden = k !== TODAY; b.hidden = k === TODAY && !has || !!has && earned(k); two.hidden = k !== TODAY || has;
  b.textContent = has ? 'Bury it again' : k ? 'Dig here' : 'Go to ' + DIGS[near(c)].name; b.classList.toggle('quiet', !!has);
  $('back').hidden = k === TODAY;
  document.querySelectorAll('#shelf button').forEach(e => { e.classList.toggle('found', S.found.has(e.dataset.k)); e.setAttribute('aria-pressed', e.dataset.k === k); });
  
};
const near = c => { const [lo, la] = list[c].p, p = dir(lo, la); return Object.keys(DIGS).reduce((b, k) => dir(DIGS[k].lon, DIGS[k].lat).dot(p) > dir(DIGS[b].lon, DIGS[b].lat).dot(p) ? k : b); };
const choose = (c, k = digOf[c]) => { if (S.busy) return; S.country = c; S.dig = k; S.idle = 0; if (k) { wear(k); face(DIGS[k].lon, DIGS[k].lat); } else face(...list[c].p); S.tz = !k && list[c].a < .004 ? 1.35 : 1; S.pop = 0; say(); };
const goDig = k => choose(byName.get(DIGS[k].countries[0]), k);
const wait = ms => new Promise(r => setTimeout(r, still.matches ? 0 : ms));
const unearth = async () => { const k = S.dig; if (S.busy || !k) return; S.busy = true; $('panel').classList.add('digging'); face(DIGS[k].lon, DIGS[k].lat); S.tz = 1.5; await wait(850);
  if (!still.matches) { bits.length = 0; const d = DIGS[k], n = dir(d.lon, d.lat), e = new T.Vector3(cos(d.lon * R), 0, -sin(d.lon * R)), z = new T.Vector3().crossVectors(e, n); for (let i = 0; i < NB; i++) { const a = Math.random() * 6.283, s = .15 + Math.random() * .4; bits.push({ p: n.clone().multiplyScalar(ground(d.lon, d.lat)).addScaledVector(e, cos(a) * .1).addScaledVector(z, sin(a) * .1), v: n.clone().multiplyScalar(.5 + Math.random() * .75).addScaledVector(e, cos(a) * s).addScaledVector(z, sin(a) * s), n, r: Math.random() * 6, s: .5 + Math.random() }); } soil.visible = true; }
  S.sink = k; await wait(420); S.found.add(k); S.pop = 0; S.tz = 1; S.busy = false; $('panel').classList.remove('digging'); say(); };

/* ---------- foreground: ridges and the camp ---------- */
const ridges = [...document.querySelectorAll('#land path.r')];
const ridge = (i, w, h) => { const [y0, a, f, p] = [[.42, .3, 1.1, .4], [.62, .2, 1.7, 2.1], [.86, .1, 1.2, 4.2]][i]; let d = `M-200 ${h + 2}`; for (let x = -200; x <= w + 200; x += 12) { const u = x / 520; d += `L${x} ${(h * (y0 - a * (sin(u * f + p) * .62 + sin(u * f * 2.3 + p * 1.7) * .26 + sin(u * f * 5.1 + p) * .08))).toFixed(1)}`; } return d + `L${w + 200} ${h + 2}Z`; };
let W = 0, H = 0, wide = true;
const size = () => { W = innerWidth; H = innerHeight; wide = W > 760; gl.setPixelRatio(min(devicePixelRatio || 1, 2)); gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); const s = gl.getDrawingBufferSize(new T.Vector2()); U.res.value.copy(s);
  const svg = $('land'), r = svg.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); ridges.forEach((p, i) => p.setAttribute('d', ridge(i, r.width, r.height))); const x = r.width * (wide ? .86 : .8), u = i => { const f = 1.2, p = 4.2, q = i / 520; return r.height * (.86 - .1 * (sin(q * f + p) * .62 + sin(q * f * 2.3 + p * 1.7) * .26 + sin(q * f * 5.1 + p) * .08)); }; $('camp').setAttribute('transform', `translate(${x} ${u(x) + 4}) scale(${wide ? 1 : .72})`); };
addEventListener('resize', size);

/* ---------- touch, mouse, wheel, keys ---------- */
const ray = new T.Raycaster(), ball = new T.Sphere(), hit = new T.Vector3(), m2 = new T.Vector2();
const pick = (x, y) => { m2.set(x / W * 2 - 1, 1 - y / H * 2); ray.setFromCamera(m2, cam); const mk = ray.intersectObjects(Object.values(marks), false)[0]; if (mk) return { c: byName.get(DIGS[mk.object.userData.dig].countries[0]), k: mk.object.userData.dig };
  ball.set(globe.position, globe.scale.x * 1.03); if (!ray.ray.intersectSphere(ball, hit)) return null; spin.worldToLocal(hit).normalize(); const lat = Math.asin(hit.y) / R, lon = Math.atan2(hit.x, hit.z) / R;
  let v = px(ids, lon, lat); for (let r = .5; !v && r <= 2.2 / S.zoom; r += .5) for (let a = 0; a < 8 && !v; a++) v = px(ids, lon + r * cos(a * PI / 4) / max(.2, cos(lat * R)), lat + r * sin(a * PI / 4)); return v ? { c: v - 1, k: digOf[v - 1] } : null; };
const P = new Map(); let moved = 0, gap = 0;
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) moved = 0; S.to = null; S.vy = S.vt = 0; gap = 0; });
canvas.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') { const h = pick(e.clientX, e.clientY); S.hover = h ? h.c : -1; canvas.style.cursor = h ? 'pointer' : 'grab'; const t = $('tip'); t.hidden = !h; if (h) { t.textContent = full(list[h.c].n); t.style.transform = `translate(${min(e.clientX + 14, W - 170)}px,${e.clientY - 34}px)`; } } return; }
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) S.tz = max(.75, min(3, S.tz * g / gap)); gap = g; moved = 99; return; }
  moved += abs(dx) + abs(dy); const s = 62 / (globe.userData.px || 300); S.vy = -dx * s; S.vt = dy * s; S.yaw += S.vy; S.tilt = max(-80, min(80, S.tilt + S.vt)); S.idle = 0; $('tip').hidden = true; canvas.style.cursor = 'grabbing'; });
const up = e => { if (!P.delete(e.pointerId)) return; gap = 0; canvas.style.cursor = 'grab'; if (moved < 8 && e.type === 'pointerup') { const h = pick(e.clientX, e.clientY); if (h) choose(h.c, h.k); } };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => { S.hover = -1; $('tip').hidden = true; });
canvas.addEventListener('wheel', e => { e.preventDefault(); S.tz = max(.75, min(3, S.tz * exp(-e.deltaY * .0012))); S.idle = 0; }, { passive: false });
canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]; if (k) { e.preventDefault(); S.to = [S.yaw + k[0], max(-80, min(80, S.tilt + k[1]))]; S.idle = 0; } else if (e.key === '+' || e.key === '=') S.tz = min(3, S.tz * 1.2); else if (e.key === '-') S.tz = max(.75, S.tz / 1.2); });

/* ---------- words and buttons ---------- */
const names = $('names'), tag = {};
for (const k in DIGS) { const b = document.createElement('button'); b.textContent = k === 'arab' ? 'Arab world' : DIGS[k].name; b.tabIndex = -1; b.addEventListener('click', () => goDig(k)); names.append(b); tag[k] = b; }
{ /* small portraits of the relics for the shelf */
  const s = new T.Scene(), c = new T.OrthographicCamera(-.62, .62, .62, -.62, .1, 10), rt = 144; c.position.set(0, 1.1, 3); c.lookAt(0, 0, 0); gl.setPixelRatio(1); gl.setSize(rt, rt, false); gl.setClearColor(0, 0);
  const t = new T.WebGLRenderTarget(rt, rt, { samples: 4, colorSpace: T.SRGBColorSpace }), buf = new Uint8Array(rt * rt * 4), keep = U.L.value.clone();
  for (const k in DIGS) { const m = new T.Mesh(relics[k].geometry, clayed); m.rotation.y = .5; s.add(m); gl.setRenderTarget(t); gl.clear(); gl.render(s, c); gl.readRenderTargetPixels(t, 0, 0, rt, rt, buf); s.remove(m); const v = document.createElement('canvas'); v.width = v.height = rt; const x = v.getContext('2d'), im = x.createImageData(rt, rt); for (let y = 0; y < rt; y++) for (let i = 0; i < rt; i++) { const a = ((rt - 1 - y) * rt + i) * 4, b = (y * rt + i) * 4; const al = buf[a + 3]; for (let j = 0; j < 3; j++) { const q = buf[a + j] / 255; im.data[b + j] = 255 * (q <= .0031308 ? q * 12.92 : 1.055 * q ** (1 / 2.4) - .055); } im.data[b + 3] = al; } x.putImageData(im, 0, 0);
    const b = document.createElement('button'); b.dataset.k = k; b.setAttribute('aria-label', (k === 'arab' ? 'Arab world' : DIGS[k].name)); b.append(v); b.addEventListener('click', () => goDig(k)); $('shelf').append(b); }
  gl.setRenderTarget(null); U.L.value.copy(keep); t.dispose(); }
$('play').href = PLAY_URL; $('again').addEventListener('click', unearth);
$('go').addEventListener('click', () => { if (S.dig && S.found.has(S.dig)) { S.found.delete(S.dig); S.sink = null; say(); } else if (S.dig) unearth(); else goDig(near(S.country)); });
$('back').addEventListener('click', () => goDig(TODAY));
$('all').append(...list.map((c, i) => [full(c.n), i]).sort((a, b) => a[0].localeCompare(b[0])).map(([n]) => { const o = document.createElement('option'); o.value = n; return o; }));
const ALIAS = { usa: 'united states of america', us: 'united states of america', america: 'united states of america', uk: 'united kingdom', uae: 'united arab emirates', england: 'united kingdom', congo: 'congo', burma: 'myanmar', holland: 'netherlands', turkey: 'turkey' };
const seek = strict => { let q = $('find').value.trim().toLowerCase(); if (!q) return; q = ALIAS[q] || q; let i = list.findIndex(c => full(c.n).toLowerCase() === q); if (i < 0 && !strict) i = list.findIndex(c => full(c.n).toLowerCase().startsWith(q)); if (i < 0) { if (!strict) $('find').setCustomValidity('No country by that name'), $('find').reportValidity(); return; } $('find').value = ''; $('find').blur(); choose(i); };
$('find').addEventListener('input', e => { $('find').setCustomValidity(''); if (!e.inputType || e.inputType === 'insertReplacementText') seek(true); });
$('search').addEventListener('submit', e => { e.preventDefault(); seek(false); });

/* ---------- every frame ---------- */
const v3 = new T.Vector3(), v4 = new T.Vector3(), obj = new T.Object3D(); let last = 0;
const css = c => '#' + c.getHexString();
export const frame = dt => {
  const ease = r => still.matches ? 1 : 1 - exp(-dt * r); U.time.value += still.matches ? 0 : dt;
  for (const k of KEYS) U[k].value.lerp(goal[k], ease(2.2)); U.sunAt.value.lerp(goalSun, ease(1.6));
  if (S.to) { const e = ease(3.1); S.yaw += (S.to[0] - S.yaw) * e; S.tilt += (S.to[1] - S.tilt) * e; if (abs(S.to[0] - S.yaw) + abs(S.to[1] - S.tilt) < .05) S.to = null; }
  else if (!P.size) { const f = exp(-dt * 2.6); S.yaw += S.vy * dt * 60 * .9; S.tilt = max(-80, min(80, S.tilt + S.vt * dt * 60 * .9)); S.vy *= f; S.vt *= f; S.idle += dt; if (S.idle > 7 && !still.matches && !S.busy && S.zoom < 1.2) S.yaw += dt * 1.6 * min(1, (S.idle - 7) / 3); }
  S.zoom += (S.tz - S.zoom) * ease(3.4);
  /* globe size and place: big, its lower part sinking behind the hills */
  const vh = 2 * 9 * Math.tan(12 * R), vw = vh * W / H, r0 = wide ? min(vh * .47, vw * .3) : min(vw * .47, vh * .27), r = r0 * S.zoom;
  const cy = (wide ? .5 - .56 : .5 - .42) * vh - (S.zoom - 1) * r0 * .62; globe.position.set(0, cy, -r); globe.scale.setScalar(r); globe.userData.px = r / vh * H; U.C.value.copy(globe.position); U.rad.value = r * 1.0;
  globe.rotation.set(S.tilt * R, 0, 0); spin.rotation.y = -S.yaw * R; if (!still.matches) clouds.rotation.y += dt * .006;
  /* countries rise when pointed at or chosen */
  list.forEach((c, i) => { const mine = S.dig ? digOf[i] === S.dig : i === S.country, h = S.hover === i || (S.hover >= 0 && digOf[i] && digOf[i] === digOf[S.hover]), a = mine ? .02 : h ? .013 : 0, b = mine ? .62 : h ? .4 : 0; lift[i] += (a - lift[i]) * ease(7); warm[i] += (b - warm[i]) * ease(7); state[i * 4] = lift[i]; state[i * 4 + 1] = warm[i]; }); stateTex.needsUpdate = true;
  for (const k in marks) { const m = marks[k], d = DIGS[k], on = S.dig === k, big = SIZE[k] * (on ? 1.22 : 1); const s = m.scale.x + (big - m.scale.x) * ease(5); m.scale.setScalar(s); m.position.copy(dir(d.lon, d.lat)).multiplyScalar(ground(d.lon, d.lat) + lift[byName.get(d.countries[0])]); }
  /* soil */
  if (soil.visible) { let alive = 0; for (let i = 0; i < NB; i++) { const b = bits[i]; b.v.addScaledVector(b.n, -1.7 * dt); b.p.addScaledVector(b.v, dt * .55); b.r += dt * 7; const l = b.p.length(); obj.position.copy(b.p); obj.rotation.set(b.r, b.r * .7, 0); obj.scale.setScalar(l > 1.0 ? b.s : 0); if (l > 1.0) alive++; obj.updateMatrix(); soil.setMatrixAt(i, obj.matrix); } soil.instanceMatrix.needsUpdate = true; if (!alive) soil.visible = false; }
  /* the found relic */
  const has = S.dig && S.found.has(S.dig) && !S.busy; S.pop += ((has ? 1 : 0) - S.pop) * ease(has ? 3.2 : 9); const po = S.pop, bounce = 1 + .14 * sin(min(1, po) * PI); const sz = (wide ? vh * .31 : min(vh * .24, vw * .5));
  hold.position.set(wide ? min(vw * .255, r0 * 1.02) : 0, (wide ? .06 : .245) * vh - (1 - po) * vh * .16 + sin(U.time.value * 1.3) * vh * .006, 1.2); hold.scale.setScalar(max(.0001, sz * po * bounce) * .87); hold.rotation.x = .22; for (const k in relics) { relics[k].visible = S.dig === k && po > .01; relics[k].rotation.y = U.time.value * .55 + (1 - po) * 5; } halo.material.uniforms.on.value = po; halo.visible = po > .01;
  /* names */
  scene.updateMatrixWorld(); for (const k in DIGS) { const m = marks[k]; m.getWorldPosition(v3); v4.copy(v3).sub(globe.position).normalize(); const vis = v4.z > .16 && v4.y > -.72; v3.addScaledVector(v4, -.012 * r); v3.project(cam); const e = tag[k]; e.style.opacity = vis && !(po > .5 && !wide) ? 1 : 0; e.style.pointerEvents = vis ? 'auto' : 'none'; e.style.transform = `translate(-50%,0) translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * H + 6).toFixed(1)}px)`; e.classList.toggle('on', S.dig === k); }
  ridges.forEach((p, i) => p.setAttribute('transform', `translate(${(sin(S.yaw * R) * [16, 34, 0][i]).toFixed(1)} 0)`)); ridges[0].style.fill = css(U.g1.value); ridges[1].style.fill = css(U.g2.value); ridges[2].style.fill = $('camp').style.fill = $('camp').style.stroke = css(U.g3.value); document.documentElement.style.setProperty('--ground', css(U.g3.value));
  gl.render(scene, cam);
};
size(); say(); face(DIGS[TODAY].lon, DIGS[TODAY].lat); document.body.classList.add('ready');
if (still.matches) { S.yaw = S.to[0]; S.tilt = S.to[1]; }
let run = true; const loop = t => { if (!run) return; const dt = min(.05, (t - last) / 1000 || .016); last = t; if (!document.hidden) frame(dt); requestAnimationFrame(loop); };
window.relique = { S, frame, stop: () => run = false, choose: n => choose(byName.get(n)), unearth, size };
requestAnimationFrame(loop);
