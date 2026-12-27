// Landmarks and relics, built from simple shapes. Each returns one merged geometry with a colour per vertex.
// Landmark colours are tones (1 = full); relic colours are real colours.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const { PI, cos, sin } = Math;
const paint = (g, c) => {
  g = g.index ? g.toNonIndexed() : g;
  const k = Array.isArray(c) ? new T.Color(...c) : typeof c === 'number' ? new T.Color(c, c, c) : new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3);
  g.setAttribute('color', new T.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g;
};
const at = (g, x = 0, y = 0, z = 0, ry = 0, rz = 0, rx = 0) => g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1)));
const box = (w, h, d, x, y, z, c = 1, ry = 0) => paint(at(new T.BoxGeometry(w, h, d), x, y + h / 2, z, ry), c);
const cyl = (r1, r2, h, x, y, z, c = 1, n = 16, ry = 0) => paint(at(new T.CylinderGeometry(r1, r2, h, n), x, y + h / 2, z, ry), c);
const lathe = (pts, c = 1, n = 40, x = 0, y = 0, z = 0) => {
  const curve = new T.SplineCurve(pts.map(p => new T.Vector2(Math.max(p[0], .0005), p[1])));
  return paint(at(new T.LatheGeometry(curve.getPoints(pts.length * 5), n), x, y, z), c);
};
const tube = (pts, r, c = 1, closed = false, n = 40) => paint(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), closed), n, r, 8, closed), c);
const ring = (r, y, t, c) => paint(at(new T.TorusGeometry(r, t, 8, 48), 0, y, 0, 0, 0, PI / 2), c);
const palm = (x, z, h, c = .55) => [tube([[x, 0, z], [x + .02, h * .5, z], [x + .05, h, z]], .011, c, false, 6),
  ...[...Array(7)].map((_, i) => { const a = i * PI * 2 / 7; return tube([[x + .05, h, z], [x + .05 + cos(a) * .09, h + .05, z + sin(a) * .09], [x + .05 + cos(a) * .17, h - .03, z + sin(a) * .17]], .013, c * .8, false, 5); })];
const onion = (r, x, y, z, c = 1) => lathe([[r * .82, 0], [r, r * .45], [r * .86, r * 1.0], [r * .4, r * 1.5], [r * .08, r * 1.85], [0, r * 2.2]], c, 28, x, y, z);
const LAND = {
  india() {
    const o = [box(1.5, .1, 1.5, 0, 0, 0, .86), box(.86, .5, .86, 0, .1, 0, 1), box(.7, .5, .98, 0, .1, 0, 1), box(.98, .5, .7, 0, .1, 0, 1), cyl(.25, .27, .16, 0, .6, 0, .95, 28), onion(.3, 0, .74, 0)];
    for (const a of [0, 1, 2, 3]) { const f = a * PI / 2, X = sin(f), Z = cos(f);
      o.push(box(.3, .42, .02, X * .49, .1, Z * .49, .52, f), box(.1, .17, .02, X * .49 + Z * .25, .1, Z * .49 - X * .25, .6, f), box(.1, .17, .02, X * .49 - Z * .25, .1, Z * .49 + X * .25, .6, f)); }
    for (const x of [-1, 1]) for (const z of [-1, 1]) { o.push(cyl(.075, .085, .1, x * .29, .6, z * .29, .9), onion(.09, x * .29, .7, z * .29), cyl(.04, .055, .86, x * .69, .08, z * .69, .98, 12), cyl(.066, .066, .025, x * .69, .42, z * .69, .8, 12), cyl(.066, .066, .025, x * .69, .68, z * .69, .8, 12), onion(.052, x * .69, .94, z * .69)); }
    return o;
  },
  america() {
    const o = [box(.36, .5, .36, 0, 0, 0, .86), box(.28, .86, .28, 0, 0, 0, .95), box(.19, 1.12, .19, 0, 0, 0, 1), cyl(.05, .08, .14, 0, 1.12, 0, .9, 8), cyl(.004, .016, .3, 0, 1.24, 0, .8, 6)];
    [[-.42, .1, .24, .74, .8], [.4, -.08, .22, .84, .88], [-.3, -.34, .2, .5, .74], [.34, .34, .24, .46, .78], [.02, .44, .2, .36, .7], [-.62, -.16, .18, .42, .72], [.64, .16, .18, .56, .8], [-.52, .42, .2, .3, .7], [.66, -.36, .2, .34, .72]].forEach(([x, z, w, h, c], i) => { o.push(box(w, h, w, x, 0, z, c)); if (i % 2) o.push(box(w * .6, .1, w * .6, x, h, z, c)); });
    return o;
  },
  mexico() {
    const o = []; for (let i = 0; i < 8; i++) { const w = 1.45 - i * .145; o.push(box(w, .095, w, 0, i * .095, 0, i % 2 ? .84 : 1)); }
    for (let k = 0; k < 4; k++) { const f = k * PI / 2; const g = new T.BoxGeometry(.24, 1.03, .05); at(g, 0, .4, .43, 0, 0, -.6); at(g, 0, 0, 0, f); o.push(paint(g, .68)); }
    o.push(box(.36, .22, .36, 0, .76, 0, 1), box(.12, .15, .37, 0, .76, 0, .45), box(.42, .04, .42, 0, .98, 0, .85)); return o;
  },
  china() {
    const o = [box(.95, .08, .95, 0, 0, 0, .7)]; let y = .08;
    for (let i = 0; i < 5; i++) { const w = .33 - i * .042, h = .17 - i * .008;
      o.push(cyl(w * .78, w * .78, h, 0, y, 0, i % 2 ? [1, .86, .66] : [.95, .78, .56], 8)); y += h;
      o.push(paint(at(new T.LatheGeometry([[w * .3, .13], [w * .62, .075], [w * 1.05, .035], [w * 1.42, .045], [w * 1.42, .025], [w * .8, 0]].map(p => new T.Vector2(...p)), 8), 0, y, 0), [.78, .13, .09])); y += .085; }
    o.push(lathe([[.03, 0], [.045, .05], [.012, .1], [.025, .14], [0, .3]], .6, 10, 0, y, 0)); return o;
  },
  arab() {
    const o = [box(1.05, .34, .7, 0, 0, 0, .9), box(.5, .5, .5, -.2, 0, -.05, .98)];
    for (const [x, z, h] of [[.36, .18, 1.0], [-.42, -.18, .78]]) { o.push(box(.2, h, .2, x, 0, z, 1), box(.235, .035, .235, x, h, z, .8)); for (const s of [-.05, .05]) for (const f of [0, 1]) o.push(f ? box(.03, .2, .205, x + s, h - .27, z, .45) : box(.205, .2, .03, x, h - .27, z + s, .45)); }
    for (let i = 0; i < 9; i++) o.push(box(.06, .05, .06, -.48 + i * .12, .34, .32, .9)); for (let i = 0; i < 4; i++) o.push(box(.06, .1, .02, -.36 + i * .24, .12, .35, .5));
    return o.concat(palm(.66, .3, .46), palm(-.7, .28, .56), palm(.72, -.2, .36));
  },
  nigeria() {
    const g = new T.SphereGeometry(.55, 40, 28), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.atan2(z, x), k = 1 + .035 * sin(a * 11) + .03 * sin(a * 5 + 1); const u = Math.max(y, -.05) / .55; const sq = 1 + .28 * (1 - u * u * u * u) ; p.setXYZ(i, x * k * sq, Math.max(y, -.05) * 1.75 + .04, z * k * sq * .8); }
    g.computeVertexNormals();
    return [paint(g, [.42, .27, .2]), ...palm(.95, .3, .5, .8), ...palm(-.92, .35, .42, .8), ...palm(.8, -.5, .36, .8)];
  },
  italy() {
    const o = [cyl(.215, .22, .24, 0, 0, 0, .92, 32)]; let y = .24;
    for (let i = 0; i < 6; i++) { o.push(cyl(.17, .17, .125, 0, y, 0, .66, 24), cyl(.225, .225, .022, 0, y + .125, 0, 1, 32)); for (let k = 0; k < 16; k++) { const a = k * PI / 8; o.push(cyl(.014, .014, .125, cos(a) * .2, y, sin(a) * .2, 1, 6)); } y += .147; }
    o.push(cyl(.15, .15, .14, 0, y, 0, .9, 24), cyl(.165, .165, .02, 0, y + .14, 0, 1, 24)); o.forEach(g => at(g, 0, 0, 0, 0, -.075));
    for (const [x, z, h] of [[.48, .1, .5], [.6, .3, .38], [-.46, .2, .44], [-.6, -.05, .56], [.42, -.32, .36]]) o.push(paint(at(new T.SphereGeometry(.07, 10, 10).scale(1, h * 7, 1), x, h * .5, z), .36)); return o;
  },
  paris() { const f = [[.3, 0], [.17, .3], [.09, .6], [.045, .95], [.012, 1.3]]; return [paint(at(new T.LatheGeometry(f.map(p => new T.Vector2(...p)), 4), 0, 0, 0, PI / 4), .85), box(.36, .03, .36, 0, .3, 0, 1), box(.2, .03, .2, 0, .62, 0, 1)]; },
  fuji() { return [lathe([[.95, 0], [.6, .18], [.33, .42], [.17, .62], [.13, .63], [0, .6]], .62, 28), lathe([[.36, .4], [.25, .51], [.172, .625], [.13, .64], [0, .61]], 1.15, 28)]; },
  giza() { return [[0, 0, .62, .5], [.6, .34, .46, .37], [-.52, .4, .3, .24]].map(([x, z, r, h], i) => cyl(0, r, h, x, 0, z, 1 - i * .08, 4, PI / 4)); }
};
const RELIC = {
  india() { const b = '#e0a03c', d = '#a5652a', o = [lathe([[0, 0], [.17, 0], [.19, .03], [.13, .07], [.2, .12], [.36, .27], [.41, .42], [.36, .57], [.22, .68], [.165, .74], [.17, .82], [.27, .93], [.31, .97], [.3, 1], [.26, .97], [.15, .84], [.13, .74], [0, .72]], b, 56)]; [[.42, .412], [.355, .395], [.49, .398], [.725, .172]].forEach(([y, r]) => o.push(ring(r, y, .01, d))); return o; },
  america() { const b = '#b9783f', o = [lathe([[.43, .03], [.47, 0], [.475, .05], [.45, .12], [.36, .27], [.29, .45], [.265, .6], [.24, .68], [.13, .74], [0, .75]], b, 56), box(1, .15, .16, 0, .8, 0, '#6d4030'), box(.06, .2, .18, .2, .72, 0, '#8d5a30'), box(.06, .2, .18, -.2, .72, 0, '#8d5a30')]; [[.13, .45], [.17, .428], [.6, .27]].forEach(([y, r]) => o.push(ring(r, y, .011, '#8d5a30'))); const a = 1.3; o.push(tube([[.472 * cos(a), .03, .472 * sin(a)], [.447 * cos(a + .05), .14, .447 * sin(a + .05)], [.375 * cos(a - .03), .27, .375 * sin(a - .03)], [.31 * cos(a + .08), .42, .31 * sin(a + .08)]], .013, '#3a211d')); return o; },
  mexico() { const s = '#8b8284', o = [lathe([[0, .24], [.2, .25], [.4, .36], [.5, .52], [.52, .64], [.47, .66], [.43, .6], [.33, .46], [.17, .4], [0, .39]], s, 48)]; for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + PI / 2; o.push(paint(at(new T.CylinderGeometry(.13, .07, .36, 14), .31 * cos(a), .17, .31 * sin(a)), '#756b70')); } o.push(paint(at(new T.CapsuleGeometry(.09, .5, 8, 16), .22, .74, .06, 0, -.6), '#a39a99'), tube([[-.3, .67, .18], [-.12, .71, .28], [.1, .69, .33]], .045, '#e04a34'), tube([[-.3, .67, .18], [-.37, .73, .13]], .016, '#6f9a4e')); return o; },
  china() { const B = '#2f57b0', o = [lathe([[0, 0], [.17, 0], [.18, .03], [.16, .08], [.2, .2], [.31, .42], [.35, .56], [.3, .67], [.17, .74], [.1, .8], [.095, .88], [.13, .96], [.16, .99], [.14, 1], [.08, .93], [0, .85]], '#f6f3ea', 56)]; [[.035, .182], [.2, .204], [.655, .312], [.75, .158], [.97, .142]].forEach(([y, r]) => o.push(ring(r, y, .011, B))); const R = y => { const t = [[.2, .2], [.31, .42], [.35, .56], [.3, .67]]; for (let i = 0; i < 3; i++) if (y <= t[i + 1][1]) { const u = (y - t[i][1]) / (t[i + 1][1] - t[i][1]); return t[i][0] + (t[i + 1][0] - t[i][0]) * u - .002 + .012 * sin(u * PI); } return .3; };
    o.push(tube([...Array(48)].map((_, i) => { const a = i * PI / 24, y = .42 + .1 * sin(a * 5); return [R(y) * cos(a), y, R(y) * sin(a)]; }), .012, B, true, 200)); for (let i = 0; i < 5; i++) for (const s of [0, 1]) { const a = (i + .25 + s * .5) * 2 * PI / 5, y = s ? .5 : .33; o.push(paint(at(new T.SphereGeometry(.04, 12, 10), R(y) * cos(a) * .93, y, R(y) * sin(a) * .93), B)); } return o; },
  arab() { const s = '#e3d3b4', d = '#a88754', o = [lathe([[0, 0], [.25, 0], [.27, .03], [.27, .08], [.2, .2], [.13, .33], [.125, .38], [.17, .46], [.19, .55], [.15, .6], [.16, .62], [.12, .7], [.05, .77], [.03, .82], [.05, .86], [.02, .92], [0, 1]], s, 48), tube([[.12, .43, 0], [.27, .47, 0], [.38, .6, 0], [.52, .63, 0]], .04, s), tube([[-.15, .57, 0], [-.33, .58, 0], [-.37, .4, 0], [-.3, .2, 0], [-.22, .14, 0]], .028, d)]; [[.1, .265], [.36, .132], [.6, .16]].forEach(([y, r]) => o.push(ring(r, y, .013, d))); return o; },
  nigeria() { const o = [lathe([[.3, .05], [.27, .16], [.15, .38], [.12, .5], [.15, .62], [.27, .84], [.3, .95]], '#8c4a2c', 40), cyl(.33, .33, .07, 0, 0, 0, '#f2e2bf', 44), cyl(.33, .33, .07, 0, .93, 0, '#f2e2bf', 44), ring(.335, .08, .022, '#d8452f'), ring(.335, .92, .022, '#d8452f'), ring(.222, .5, .018, '#d8452f')]; for (let i = 0; i < 26; i++) { const a = i * PI / 13, b = a + PI / 13 * (i % 2 ? .5 : -.5); o.push(tube([[.33 * cos(a), .08, .33 * sin(a)], [.225 * cos((a + b) / 2), .5, .225 * sin((a + b) / 2)], [.33 * cos(b), .92, .33 * sin(b)]], .0085, '#f0cf85', false, 8)); } return o; },
  italy() { const K = '#3b2430', o = [lathe([[0, 0], [.13, 0], [.14, .03], [.08, .07], [.13, .16], [.28, .38], [.31, .52], [.26, .63], [.12, .71], [.09, .78], [.095, .9], [.15, .95], [.155, 1], [.12, 1], [.07, .92], [0, .88]], '#d9744a', 52)]; [[.29, .222], [.58, .3], [.03, .142], [.97, .156]].forEach(([y, r]) => o.push(ring(r, y, .015, K))); for (let i = 0; i < 18; i++) { const a = i * PI / 9; o.push(tube([[.236 * cos(a), .32, .236 * sin(a)], [.303 * cos(a), .43, .303 * sin(a)], [.312 * cos(a), .52, .312 * sin(a)]], .015, K, false, 6)); } for (const s of [1, -1]) o.push(tube([[s * .09, .9, 0], [s * .26, .9, 0], [s * .3, .76, 0], [s * .24, .63, 0]], .026, K)); return o; }
};
const build = parts => { const g = mergeGeometries(parts.map(p => { for (const k of Object.keys(p.attributes)) if (!['position', 'normal', 'color'].includes(k)) p.deleteAttribute(k); return p; })); return g; };
export const landmark = k => build(LAND[k]()), relic = k => build(RELIC[k]());
