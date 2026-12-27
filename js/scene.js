/* The picture. A tall painted world on a 2D canvas: dawn at the surface, then one buried hall per
   layer of history, each with its own light. The score lowers the camera. Finds are small 3D models.
   Scene.dig(share) moves down; Scene.reveal(tier) shows a find; Scene.icon(tier) is its small picture. */
(function () {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const { PI, sin, cos, min, max, floor, abs } = Math;
  const rnd = n => { const v = sin(n * 127.1 + 311.7) * 43758.5453; return v - floor(v); };

  // Colours of each layer: sky top, middle, low; sun; hills far to near; panel ground is the nearest hill.
  const LOOK = [
    { top: '#1d5470', mid: '#e58f7b', low: '#ffd9a1', sun: '#fff3cf', g1: '#b9606a', g2: '#6d3a55', g3: '#2c1c35' },
    { top: '#5d2447', mid: '#df6550', low: '#ffc681', sun: '#fff0c4', g1: '#b34a50', g2: '#6f2947', g3: '#2d1630' },
    { top: '#2c2453', mid: '#a94f80', low: '#ffb594', sun: '#ffe9d2', g1: '#80416f', g2: '#4b2858', g3: '#21163a' },
    { top: '#0e2f45', mid: '#34848a', low: '#d3ecc6', sun: '#fbfff0', g1: '#3a7d82', g2: '#1f5060', g3: '#10253a' },
    { top: '#0c1230', mid: '#3d4390', low: '#f3b08e', sun: '#fff1dc', g1: '#514b8c', g2: '#2b2a60', g3: '#12132f' }
  ];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const fade = (h, a) => `rgba(${rgb(h).join()},${a})`;

  // ---- silhouettes. Origin on the floor, y goes down, sizes in units of about a pixel ----
  // A shape is a list of paths filled one by one, so overlapping parts never cancel out.
  const P = d => d.split(/(?=M)/).map(x => new Path2D(x));
  const holed = (d, rule = 'nonzero') => [Object.assign(new Path2D(d), { rule })];
  const join = (...list) => list.flatMap(([shape, x = 0, y = 0, s = 1, flip = 1]) => shape.map(q => { const p = new Path2D(); p.addPath(q, new DOMMatrix([s * flip, 0, 0, s, x, y])); p.rule = q.rule; return p; }));
  const paintShape = shape => { c.strokeStyle = c.fillStyle; c.lineWidth = .8; fill(shape); };
  const fill = shape => { for (const p of shape) { c.fill(p, p.rule || 'nonzero'); if (!p.rule) c.stroke(p); } };   // the thin stroke closes seams
  const box = (x, y, w, h) => P(`M${x} ${y}h${w}v${h}h${-w}z`);

  const onion = P('M-50 2C-64-34-46-62-20-82Q-6-92 0-112Q6-92 20-82C46-62 64-34 50 2zM-3-106h6v-26h-6zM-6-120h12v5h-12z');
  const minaret = P('M-13 0L-9-300H9L13 0zM-17-190h34v8h-34zM-16-300h32v9h-32zM-9-300v-26h18v26zM-13-326Q-14-344 0-358Q14-344 13-326zM-1.500-356h3v-18h-3z');
  const chhatri = P('M-40 0v-8h80v8zM-34-8v-50h7v50zM27-8v-50h7v50zM-4-8v-50h8v50zM-44-58h88v7h-88zM-34-58Q-34-96 0-104Q34-96 34-58zM-2-102h4v-18h-4z');
  // A cusped arch opening, drawn as a hole.
  const cusp = (x, w, h) => { const r = w / 2, t = -h; return `M${x} 0V${t + r * 1.1}q${r * .16} ${-r * .06} ${r * .12} ${-r * .3}q${r * .26} ${-r * .02} ${r * .2} ${-r * .34}q${r * .3} ${-r * .02} ${r * .3} ${-r * .26}q${r * .2} ${-r * .04} ${r * .38} ${-r * .26}q${r * .18} ${r * .22} ${r * .38} ${r * .26}q0 ${r * .24} ${r * .3} ${r * .26}q${-r * .06} ${r * .32} ${r * .2} ${r * .34}q${-r * .04} ${r * .24} ${r * .12} ${r * .3}V0z`; };
  const arcade = (n, w, h, wall) => { let d = `M0 0h${n * w}V${-wall}H0z`; for (let i = 0; i < n; i++) d += cusp(i * w + w * .14, w * .72, h); return holed(d); };
  const merlons = (n, w) => { let d = ''; for (let i = 0; i < n; i++) d += `M${i * w + w * .12} 0v${-w * .5}q0 ${-w * .3} ${w * .38} ${-w * .5}q${w * .38} ${w * .2} ${w * .38} ${w * .5}v${w * .5}z`; return P(d); };

  // Chola: a temple gateway tower, and a pillared hall.
  const gopuram = (() => { let d = 'M-120 0V-92h78V0zM42 0v-92h78V0zM-42-92h84v-10h-84z', w = 118, y = -92; for (let i = 0; i < 7; i++) { const h = 44 - i * 3, n = w * .885; d += `M${-w - 6} ${y}h${w * 2 + 12}v-7h${-w * 2 - 12}zM${-w} ${y - 7}L${-n} ${y - h}H${n}L${w} ${y - 7}z`; for (let k = -3; k <= 3; k++) d += `M${k * n * .27 - 6} ${y - h}v-8q6-9 12 0v8z`; w = n; y -= h; } return holed(d + `M${-w - 6} ${y}h${w * 2 + 12}v-10h${-w * 2 - 12}zM${-w} ${y - 10}q${-w * .16}-54 ${w * .34}-56h${w * 1.32}q${w * .5} 2 ${w * .34} 56z` + [-.6, -.3, 0, .3, .6].map(k => `M${k * w - 3} ${y - 62}q-6-8 0-14l3-12l3 12q6 6 0 14z`).join(''), 'evenodd'); })();
  const pillar = P('M-27 0v-22h54V0zM-19-22v-40h38v40zM-13-62v-60h26v60zM-19-122v-34h38v34zM-12-156v-44h24v44zM-22-200q22 14 44 0v-10h-44zM-58-210q18 0 24-22h68q6 22 24 22v10q-22 2-34-4h-48q-12 6-34 4z');
  const colonnade = n => join([box(-90, -266, n * 180, 36)], [box(-90, -276, n * 180, 8)], ...Array.from({ length: n }, (_, i) => [pillar, i * 180, 0]));
  const hanging = P('M-.8-400h1.6V-40h-1.600zM-20-20Q0-34 20-20Q14-2 4-1L6 6h-12l2-7Q-14-2-20-20zM-5-40h10v14h-10z');

  // Maurya: a great stupa, a polished pillar carrying a lion, railings.
  const stupa = P('M-250 0v-34h500V0zM-226-34v-22h452v22zM-196-56C-196-190-100-248 0-248S196-190 196-56zM-34-244v-34h68v34zM-42-278h84v-9h-84zM-3-287h6v-78h-6zM-36-300q36-20 72 0zM-27-322q27-16 54 0zM-17-342q17-12 34 0z');
  const lion = P('M-30 0v-7h11q-7-20 2-40q-9-9-6-22l-7-4q3-7 11-8q4-10 15-10q15 0 20 15q14 15 14 40q0 16 5 29h11q9-3 6-13q9 14-6 20H-30z');
  const ashoka = join([P('M-15 0L-10-330H10L15 0zM-32 0h64v-9h-64zM-12-330q-16 8-15 26q0 14 9 18h36q9-4 9-18q1-18-15-26zM-24-348h48v-14h-48z')], [lion, 0, -362, .78]);
  const rail = n => { let d = ''; for (let i = 0; i <= n; i++) d += `M${i * 30} 0v-52q5-7 10 0V0z`; return P(d + `M0-44h${n * 30 + 10}v7H0zM0-29h${n * 30 + 10}v7H0zM0-14h${n * 30 + 10}v7H0z`); };

  // Indus: flat-roofed brick city, the great steps, storage jars, a well.
  const city = seed => { let d = '', x = 0; for (let i = 0; i < 13; i++) { const w = 52 + rnd(seed + i) * 70, h = 60 + rnd(seed + i * 3) * 150; d += `M${x} 0v${-h}h${w}V0z`; if (rnd(i + seed * 2) > .45) d += `M${x + 8} ${-h}v-16h${w * .4}v16z`; for (let k = 0; k < 2; k++) if (h > 90) d += `M${x + 14 + k * w * .44} ${-h + 24}v20h11v-20z`; x += w - 1; } return holed(d); };
  const steps = P('M-420 0' + Array.from({ length: 9 }, () => 'v-17h26').join('') + 'h70v-90h26v90h90v-90h26v90h90v-90h26v90h70' + Array.from({ length: 9 }, () => 'v17h26').join('').replace(/v17h26$/, 'v17') + 'zM-134-243h374v-16h-374z');
  const jar = P('M-14 0C-40-20-48-52-40-74C-34-92-18-98-14-108Q-24-112-22-119h44q2 7-8 11c4 10 20 16 26 34C48-52 40-20 14 0z');

  // Things that grow, dig and fly.
  const palm = P('M-5 0Q4-80-3-168l6 0Q10-80 7 0zM0-166Q-40-196-76-150Q-42-172-4-160Q-52-160-62-112Q-38-146 0-158Q38-146 62-112Q52-160 4-160Q42-172 76-150Q40-196 0-166Q-14-208-50-206Q-20-196-2-166Q16-200 50-206Q14-208 0-166z');
  const banyan = P('M-22 0Q-10-50-30-84Q-120-70-150-104Q-178-138-130-160Q-122-206-66-198Q-34-232 20-212Q74-230 96-190Q152-184 146-138Q170-100 116-92Q70-74 30-84Q12-50 24 0zM-92-88q3 40-1 88h5q3-50 0-88zM74-88q-2 44 2 88h5q-3-50-1-88zM108-92q0 40 1 92h3q0-50-1-92z');
  const tent = P('M-92 0L-54-72L34-80L84 0zM-54-72v-18h3v18zM-51-90l20 6l-20 6zM33-80v-14h3v14z');
  const tripod = P('M-40 0L-2-86H2L40 0h-5L0-78L-35 0zM-1-78h2v36h-2zM-12-42h24l-4 16h-16z');
  const digger = P('M-9 0l2-24q-5-16 2-26q9-6 15 2l3 24L16 0h-6L4-20L-3 0zM2-61a7.500 7.500 0 1 0 .1 0zM-12-59q12-5 25 0q-13 4-25 0zM-6-60q-1-11 6-9q8-3 7 9zM8-44l17 12l-2 4l-18-9zM27-52l3 1L18 2l-4-1z');
  const seat = P('M-1.200-2000h2.400V-58h-2.400zM-10-14h22v4h-22zM-6-14q-5-20 2-31q9-6 14 3l1 16l14 2l2 22l-5 1l-4-15h-22zM3-56a7.500 7.500 0 1 0 .1 0zM-10-54q13-5 26 0q-13 4-26 0zM-4-55q-1-11 6-9q8-3 7 9zM5-42L1-66l4-1l5 23z');
  const bird = P('M-14-4Q-6-9 0 0Q6-9 14-4Q6-5 0 4Q-6-5-14-4z');
  const paperKite = P('M0-26L20 0L0 24L-20 0zM0 24l-7 12h14z');
  const fern = P('M0 0Q-4-26-30-34Q-10-34-2-20Q-6-46-22-58Q-2-50 1-26Q6-52 24-60Q12-44 6-22Q14-36 34-34Q12-28 6 0z');
  const rocks = P('M-70 4Q-60-22-34-24Q-18-46 8-34Q38-38 46-14Q70-14 78 4z');
  const root = k => { let d = ''; for (let i = 0; i < 3; i++) { const l = 40 + rnd(k + i * 7) * 90, b = (rnd(k * 3 + i) - .5) * 60; d += `M${i * 8 - 4} -6Q${i * 6 + b * .2} ${l * .5} ${b} ${l}Q${i * 6 + b * .2 + 7} ${l * .5} ${i * 8 + 4} -6z`; } return P(d); };

  // Each layer of history: far, middle and near silhouettes as [path, x, y, size, flip].
  const HALLS = [
    { far: [[onion, -250, -96, 1.1], [box(-60, -100, 120, 100), -250], [minaret, -350, 0, .62], [minaret, -150, 0, .62], [gopuram, 330, 0, .5], [palm, 150, 0, .6], [palm, 480, 0, .7, -1], [palm, -520, 0, .75]],
      mid: [[banyan, -420, 12, 1.05], [palm, 420, 8, 1.1], [palm, 470, 10, .85, -1], [chhatri, 140, 4, .7]],
      near: [[tent, 235, 6, 1.05], [tripod, 395, 7, 1], [digger, 352, 6, 1], [fern, -560, 6, 1], [fern, 545, 8, .9]], birds: true },
    { far: [[arcade(16, 92, 118, 168), -736], [merlons(46, 32), -736, -167], [onion, -60, -166, 1.5], [onion, -250, -166, .8], [onion, 130, -166, .8], [minaret, -420, 0, 1.02], [minaret, 300, 0, 1.02]],
      mid: [[arcade(4, 148, 178, 236), -790], [merlons(18, 33), -790, -235], [chhatri, -480, -236, .95], [chhatri, -270, -236, .95], [arcade(4, 148, 178, 236), 330], [merlons(18, 33), 330, -235], [chhatri, 420, -236, .95]],
      near: [[rocks, -330, 4, .8], [jar, 300, 6, .5], [jar, 336, 8, .36], [fern, 520, 8, 1], [fern, -520, 8, 1.1]] },
    { far: [[gopuram, -20, 0, 1.06], [gopuram, 420, 0, .62], [gopuram, -420, 0, .68]],
      mid: [[colonnade(4), -860, 6, 1.05], [colonnade(4), 330, 6, 1.05]], lamps: [[-250, 1], [205, .8], [290, 1.15]],
      near: [[rocks, 420, 4, .9], [fern, -400, 8, 1], [jar, -350, 8, .45], [fern, 500, 6, 1]] },
    { far: [[stupa, 40, 0, 1.12], [stupa, -520, 0, .5], [stupa, 560, 0, .45], [palm, -330, 0, .7], [palm, 390, 0, .75, -1]],
      mid: [[ashoka, -285, 6, 1], [rail(16), -780, 8, .95], [rail(16), 250, 8, .95], [ashoka, 520, 6, .8, -1]],
      near: [[P('M-120 0q2-26 14-28L96-46q14 0 14 22L-108 4z'), 400, 4, .9], [fern, -430, 6, 1.1], [fern, 250, 8, .9], [rocks, -560, 4, 1]] },
    { far: [[city(4), -900, 0, 1.15], [city(9), -60, 0, 1.15]],
      mid: [[steps, 160, 6, .9], [city(21), -1000, 6, .9]], lamps: [[-300, .7], [300, .9]],
      near: [[jar, -430, 8, .9], [jar, -360, 9, .62], [jar, 420, 8, 1.05], [jar, 500, 9, .7], [rocks, 270, 6, .7], [fern, -500, 8, .9]] }
  ].map(h => ({ ...h, far: join(...h.far), mid: join(...h.mid), near: join(...h.near) }));
  const ROOTS = Array.from({ length: 15 }, (_, i) => root(i + 1));

  // ---- painting ----
  const cv = $('scene'), c = cv.getContext('2d');
  let W = 0, H = 0, Hs = 0, u = 1, dpr = 1;
  let cam = 0, from = 0, goal = 0, moved = -9, last = 0, share = 0;
  const now = () => performance.now() / 1000;

  function ridge(y, amp, k, t) {           // a soft hill line that fills everything below it
    c.beginPath(); c.moveTo(-5, H + 5);
    for (let i = 0; i <= 24; i++) { const x = W * i / 24; c.lineTo(x, y + (sin(i * .42 + k * 2.1 + t) * .6 + sin(i * .19 + k * 4.7) * .8) * amp); }
    c.lineTo(W + 5, H + 5); c.closePath();
  }
  const vert = (y0, y1, ...stops) => { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([p, col]) => g.addColorStop(p, col)); return g; };
  const glow = (x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, fade(col, a)); g.addColorStop(.35, fade(col, a * .42)); g.addColorStop(1, fade(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

  function hall(i, t) {
    const L = LOOK[i], K = HALLS[i], o = (i - cam) * Hs * 1.34, floorY = Hs + o, top = i ? floorY - Hs * .985 : -5;
    if (top > Hs + 60 || floorY + Hs * .4 < 0) return;
    const mx = W / 2, drift = calm.matches ? 0 : t;
    c.save();
    if (i) { c.beginPath(); c.rect(0, top - 2, W, H); c.clip(); }
    const skyTop = i ? top : min(-5, floorY - Hs * 1.1);
    c.fillStyle = vert(skyTop, floorY - Hs * .1, [0, L.top], [.52, L.mid], [.92, L.low], [1, L.low]); c.fillRect(0, skyTop, W, floorY - skyTop + 5);

    // The sun, or below ground the light falling in from far away.
    const sx = mx + (i % 2 ? .2 : -.17) * min(W, 1300), sy = floorY - Hs * [.6, .56, .62, .64, .52][i], r = min(Hs * .105, 74);
    glow(sx, sy, r * 6.5, L.sun, .62); c.fillStyle = L.sun; c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill();
    // long thin clouds, or mist underground
    for (let k = 0; k < 5; k++) { const w = (260 + rnd(k + i * 9) * 420) * u, x = ((rnd(k * 5 + i) * (W + w * 2) + drift * (3 + k)) % (W + w * 2)) - w, y = floorY - Hs * (.34 + rnd(k * 7 + i) * .5); const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, fade(L.low, 0)); g.addColorStop(.5, fade(L.low, .26)); g.addColorStop(1, fade(L.low, 0)); c.fillStyle = g; c.beginPath(); c.ellipse(x + w / 2, y, w / 2, (5 + rnd(k) * 9) * u, 0, 0, 7); c.fill(); }
    if (K.birds && !calm.matches) { c.fillStyle = fade(L.g2, .8); for (let k = 0; k < 6; k++) { const x = (t * 16 + k * 34 + 200) % (W + 300) - 80, y = floorY - Hs * .72 + sin(k * 2) * 16 * u + sin(t + k) * 3; c.save(); c.translate(x, y); c.scale(.7, .55 + .35 * sin(t * 6 + k * 1.7)); paintShape(bird); c.restore(); } }
    if (i === 0) for (const [kx, ky, col, k] of [[.33, .66, '#c8324f', 1], [.1, .5, '#fff4d2', .7], [-.36, .74, '#1d5470', .62]]) {   // paper kites
      const x = mx + kx * min(W, 1200) + sin(drift * .6 + kx * 9) * 14, y = floorY - Hs * ky + cos(drift * .8 + kx * 5) * 9; c.strokeStyle = fade(L.g3, .45); c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 50 * u, y + 130 * u, x - 150 * u, floorY - 60 * u); c.stroke();
      c.save(); c.translate(x, y); c.rotate(.25 + sin(drift * .9 + kx * 7) * .14); c.scale(k * u * 1.15, k * u * 1.15); c.fillStyle = col; paintShape(paperKite); c.restore();
    }

    const layer = (path, base, col, par, k, amp, lit) => {
      const y = floorY - Hs * base + o * (par - 1) * .5, x = mx + sin(drift * .05 + k) * 5 * par;
      c.save(); c.translate(x, y); c.scale(u, u); c.fillStyle = vert(-330, 20, [0, mix(col, L.top, .1)], [.55, col], [1, mix(col, L.low, lit)]); paintShape(path); c.restore();
      ridge(y - 3 * u, amp * u, k + i, 0); c.fillStyle = vert(y - 20 * u, y + Hs * .2, [0, mix(col, L.low, lit)], [1, col]); c.fill();
    };
    const veil = (y, a) => { c.fillStyle = vert(floorY - Hs * (y + .24), floorY - Hs * (y - .05), [0, fade(L.low, 0)], [1, fade(L.low, a)]); c.fillRect(0, floorY - Hs * (y + .24), W, Hs * .3); };
    // very far hills give the horizon some depth
    ridge(floorY - Hs * .3, 26 * u, 5 + i, 0); c.fillStyle = mix(L.g1, L.low, .62); c.fill(); veil(.24, .5);
    layer(K.far, .175, mix(L.g1, L.low, .2), .8, 1, 9, .3); veil(.13, .42);
    if (i) {                                // a shaft of light between the far and middle halls
      const lx = sx + 40 * u, g = c.createLinearGradient(lx, top, lx - 170 * u, floorY); g.addColorStop(0, fade(L.sun, .5)); g.addColorStop(1, fade(L.sun, 0)); c.fillStyle = g;
      for (const [a, b, w] of [[0, -210, 90], [70, -60, 46]]) { c.beginPath(); c.moveTo(lx + a * u, top); c.lineTo(lx + (a + w * .5) * u, top); c.lineTo(lx + (b + w * 2.6) * u, floorY); c.lineTo(lx + b * u, floorY); c.closePath(); c.fill(); }
    }
    layer(K.mid, .085, L.g2, 1, 2, 7, .14);
    for (const [x, k] of K.lamps || []) {   // hanging oil lamps
      const lx = mx + x * u, ly = floorY - Hs * (.42 + k * .1), sw = calm.matches ? 0 : sin(t * .9 + x) * .04; c.save(); c.translate(lx, ly - 400 * u * k); c.rotate(sw); c.translate(0, 400 * u * k); glow(0, -22 * u, 120 * u * k, '#ffcf7a', .55); c.scale(u * k * 1.2, u * k * 1.2); c.fillStyle = L.g3; paintShape(hanging); c.fillStyle = '#fff0b8'; for (const f of [-13, 0, 13]) { c.beginPath(); c.ellipse(f, -30 - abs(sin(t * 7 + f)) * 2, 2.300, 6, 0, 0, 7); c.fill(); } c.restore();
    }
    // nearest ground: the same colour as the panel below it
    const y = floorY - 14 * u; c.save(); c.translate(mx, y); c.scale(u, u); c.fillStyle = L.g3; paintShape(K.near); c.restore();
    ridge(y - 1, 5 * u, 3 + i, 0); c.fillStyle = L.g3; c.fill();
    // stones and small finds inside the earth band below the floor
    for (let k = 0; k < 22; k++) { const x = rnd(k + i * 31) * W, yy = floorY + Hs * (.17 + rnd(k * 3 + i) * .26); c.fillStyle = mix(L.g3, L.g2, .35 + rnd(k) * .4); c.beginPath(); c.ellipse(x, yy, (5 + rnd(k * 9) * 15) * u, (3 + rnd(k * 4) * 7) * u, rnd(k * 2) * 3, 0, 7); c.fill(); }
    if (i) {                                // the rock ceiling, with roots hanging through it
      const col = LOOK[i - 1].g3; c.fillStyle = col; c.beginPath(); c.moveTo(-5, top - 5);
      for (let k = 0; k <= 30; k++) { const x = W * k / 30, open = max(0, 1 - abs(x - sx - 30 * u) / (150 * u)); c.lineTo(x, top + (16 + rnd(k + i * 13) * 34 + abs(x - mx) / W * 90) * u * (1 - open * .9)); } c.lineTo(W + 5, top - 5); c.closePath(); c.fill();
      ROOTS.forEach((p, k) => { const x = (k + .5) / ROOTS.length * W + (rnd(k + i) - .5) * 40; if (abs(x - sx) < 130 * u) return; c.save(); c.translate(x, top + (18 + abs(x - mx) / W * 78) * u); c.rotate(calm.matches ? 0 : sin(t * .7 + k) * .025); c.scale(u, u * (.6 + rnd(k * 5 + i) * .6)); paintShape(p); c.restore(); });
    }
    c.restore();
  }

  function paint(ms) {
    requestAnimationFrame(paint);
    const t = ms / 1000; if (document.hidden || t - last < 1 / 48) return; last = t;
    const q = calm.matches ? 1 : max(0, min(1, (t - moved) / 1.9)), e = q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
    cam = from + (goal - from) * e;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const a = min(4, floor(cam)), b = min(4, a + 1);
    c.fillStyle = LOOK[a].g3; c.fillRect(0, 0, W, H);
    hall(a, t); if (b !== a) hall(b, t);

    // the explorer rides a rope down, lantern in hand
    const near = min(1, cam * 3.2);
    if (near > .02) { const x = W * (W > 900 ? .24 : .17), y = Hs * (.62 - (1 - near) * .95), sw = calm.matches ? 0 : sin(t * 1.1) * .035 + (q < 1 ? sin(t * 4) * .06 * (1 - q) : 0);
      c.save(); c.translate(x, y - 900 * u); c.rotate(sw); c.translate(0, 900 * u); glow(24 * u, 8 * u, 110 * u, '#ffd98a', .7); c.scale(u * 1.25, u * 1.25); c.fillStyle = mix(LOOK[a].g3, '#000000', .12); paintShape(seat); c.fillRect(22, 2, 1.5, 7); c.fillRect(18, 9, 10, 14); c.fillStyle = '#fff2c0'; c.fillRect(20.5, 11, 5, 9); c.restore(); }
    // dust in the light
    if (!calm.matches) for (let k = 0; k < 34; k++) { const x = (rnd(k) * W + sin(t * .3 + k) * 26 + t * 4) % W, y = Hs * (1 - ((rnd(k * 3) + t * .012 * (1 + rnd(k))) % 1)); c.fillStyle = fade(LOOK[a].sun, (.25 + .3 * sin(t * 1.2 + k)) * min(1, cam + .25)); c.beginPath(); c.arc(x, y, 1 + rnd(k * 7) * 1.4, 0, 7); c.fill(); }

    // the ground under the words follows the layer you are in
    const p = cam - a > .5 ? b : a, g3 = mix(LOOK[a].g3, LOOK[b].g3, max(0, min(1, (cam - a - .3) / .5)));
    if (paint.g !== g3) { paint.g = g3; document.documentElement.style.setProperty('--ground', g3); document.documentElement.style.setProperty('--g2', LOOK[p].g2); }
    find3d(t);
  }

  function size() {
    W = innerWidth; H = innerHeight; dpr = min(2, devicePixelRatio || 1);
    const box = $('view').getBoundingClientRect(); Hs = max(120, box.bottom); document.documentElement.style.setProperty('--view', Hs + 'px');
    u = max(.5, min(1.25, Hs / 560)) * (W < 600 ? .86 : 1);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  }

  // ---- the finds, in 3D ----
  let find3d = () => {}, reveal = () => {}, icons = [];
  function models() {
    const T = window.THREE, el = $('find'), gl = new T.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
    const scene = new T.Scene(), cam3 = new T.PerspectiveCamera(28, 1, .1, 30), sun = new T.DirectionalLight('#fff0d0', 3), rim = new T.DirectionalLight('#ff9a86', 1.6);
    cam3.position.set(0, .35, 5.1); cam3.lookAt(0, 0, 0); sun.position.set(-3, 4, 4); rim.position.set(4, 1, -2); scene.add(sun, rim, new T.HemisphereLight('#ffe6cc', '#7a4a78', 1.7));
    const mat = (color, more) => new T.MeshStandardMaterial({ color, roughness: .74, side: T.DoubleSide, ...more }), g = (...k) => { const o = new T.Group(); o.add(...k); return o; };
    const put = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); return o; };
    const lathe = (pts, m, soft = 6) => put(new T.LatheGeometry(soft ? new T.SplineCurve(pts.map(p => new T.Vector2(max(p[0], .0005), p[1]))).getPoints(pts.length * soft) : pts.map(p => new T.Vector2(...p)), 72), m);
    const ring = (r, y, t, m) => { const o = put(new T.TorusGeometry(r, t, 10, 72), m, 0, y); o.rotation.x = PI / 2; return o; };
    const clay = mat('#d2703f'), ink = mat('#3b2430'), bronze = mat('#d09543', { roughness: .82 }), old = mat('#a5652a'), stone = mat('#dcc6a2'), dark = mat('#9b7f6c'), gold = mat('#f2b544', { roughness: .85, emissive: '#8a4a08', emissiveIntensity: .3 }), ruby = mat('#d22f56', { roughness: .6, emissive: '#7a0f2c', emissiveIntensity: .5 }), flame = new T.MeshBasicMaterial({ color: '#fff0b4' });
    const FINDS = [
      () => g(lathe([[0, -.72], [.4, -.72], [.46, -.64], [.55, 0], [.7, .62], [.73, .7], [.66, .7], [.5, .05], [.4, -.55], [0, -.58]], clay), ring(.5, -.36, .02, old), ring(.535, -.12, .02, old), ring(.63, .36, .02, old)),
      () => { const o = g(lathe([[0, -.92], [.3, -.92], [.36, -.86], [.62, -.5], [.8, -.05], [.72, .34], [.4, .6], [.3, .72], [.36, .86], [.46, .93], [.36, .92], [.24, .74], [.1, .6]], clay), ring(.795, .06, .022, ink), ring(.74, .32, .022, ink), ring(.71, -.36, .022, ink), ring(.44, .92, .025, ink)); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, d = put(new T.SphereGeometry(.1, 16, 12), ink, cos(a) * .735, .19, sin(a) * .735); d.scale.set(.75, 1, .75); d.rotation.y = -a; o.add(d); const l = put(new T.TorusGeometry(.17, .017, 8, 20, PI), ink, cos(a) * .755, -.33, sin(a) * .755); l.rotation.y = PI / 2 - a; l.rotation.order = 'YXZ'; l.rotation.x = -.12; o.add(l); } return o; },
      () => { const o = g(lathe([[0, -1], [.56, -1], [.58, -.94], [.3, -.84], [.12, -.72], [.17, -.6], [.08, -.48], [.08, -.2], [.18, -.1], [.08, 0], [.12, .1], [.6, .22], [.7, .34], [.62, .34], [.16, .26], [.08, .4], [.16, .52], [.05, .66], [.07, .76], [0, .98]], bronze)); for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + .3, x = cos(a) * .7, z = sin(a) * .7, f = put(new T.SphereGeometry(.062, 14, 12), flame, x, .52, z); f.scale.set(.8, 1.9, .8); const s = put(new T.SphereGeometry(.12, 16, 12), old, x, .33, z); s.scale.y = .55; o.add(s, f); } return o; },
      () => { const o = g(put(new T.TorusGeometry(.8, .11, 18, 80), stone), put(new T.TorusGeometry(.62, .025, 10, 80), dark), put(new T.SphereGeometry(.2, 28, 20), stone), put(new T.TorusGeometry(.24, .03, 10, 40), dark)); for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, s = put(new T.CylinderGeometry(.03, .022, .56, 10), stone, cos(a) * .47, sin(a) * .47); s.rotation.z = a - PI / 2; o.add(s); if (i % 2) for (const z of [.1, -.1]) o.add(put(new T.SphereGeometry(.036, 12, 10), dark, cos(a) * .8, sin(a) * .8, z)); } return o; },
      () => { const o = g(lathe([[0, -1.02], [.74, -1.02], [.74, -.9], [.62, -.86], [.62, -.52], [.72, -.48], [.72, -.38], [.6, -.36]], gold, 0), lathe([[.6, -.36], [.62, -.2], [.56, .04], [.4, .24], [.18, .34], [0, .35]], gold), put(new T.BoxGeometry(.28, .15, .28), gold, 0, .41, 0), put(new T.CylinderGeometry(.022, .022, .6, 12), gold, 0, .72, 0), ring(.61, -.3, .02, old)); [[.33, .58], [.24, .74], [.15, .89]].forEach(([r, y]) => o.add(put(new T.ConeGeometry(r, .1, 40), gold, 0, y, 0))); o.add(put(new T.SphereGeometry(.075, 20, 16), ruby, 0, 1.03, 0)); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, b = a + PI / 10, r = put(new T.SphereGeometry(.085, 18, 14), ruby, cos(a) * .62, -.69, sin(a) * .62); r.scale.set(.7, 1.15, .7); o.add(r, put(new T.SphereGeometry(.04, 12, 10), gold, cos(b) * .63, -.69, sin(b) * .63)); } return o; }
    ];
    icons = FINDS.map((make, i) => { const o = make(); o.rotation.set(.12, i === 3 ? .4 : .2, 0); scene.add(o); gl.setPixelRatio(1); gl.setSize(144, 144, false); gl.render(scene, cam3); const url = el.toDataURL(); scene.remove(o); return url; });
    let shown = null, tier = 0, born = 0, side = 0;
    reveal = n => { if (shown) scene.remove(shown); shown = null; tier = n; el.classList.toggle('on', !!n); $('burst').classList.toggle('on', !!n); $('burst').dataset.tier = n; if (n) { shown = FINDS[n - 1](); scene.add(shown); born = now() + (calm.matches ? 0 : 1.05); el.style.opacity = 0; $('burst').style.opacity = 0; } };
    find3d = t => {
      if (!shown) return;
      const px = min(2, devicePixelRatio || 1), w = el.clientWidth; if (side !== w * px && w) { side = w * px; } gl.setPixelRatio(1); if (el.width !== Math.round(side)) gl.setSize(Math.round(side), Math.round(side), false);
      const a = calm.matches ? 1 : max(0, min(1, (t - born) / 1)), e = 1 - (1 - a) ** 4;
      el.style.opacity = min(1, a * 2.5); $('burst').style.opacity = e; shown.scale.setScalar(.55 + .45 * e); shown.position.y = (1 - e) * -.7 + (calm.matches ? 0 : sin(t * 1.3) * .035); shown.rotation.set(.12, calm.matches ? .4 : (tier === 4 ? sin(t * .55) * .75 : t * .45) - (1 - e) * 4, 0);
      gl.render(scene, cam3);
    };
  }

  window.Scene = {
    start() {
      size(); addEventListener('resize', size); const ro = new ResizeObserver(size); ro.observe($('view'));
      try { models(); } catch (e) { console.warn('No 3D finds here:', e.message); $('find').hidden = true; }
      cam = from = goal; requestAnimationFrame(paint);
    },
    // Within a layer the view sinks a little; a new layer brings a new hall.
    dig(to) { if (to === share) return; share = to; const d = min(4.999, to * 5), z = floor(d); from = cam; goal = z + (d - z) * .1; moved = now(); },
    reveal: n => reveal(n), hide: () => reveal(0),
    icon: n => icons[n - 1] || ''
  };
})();
