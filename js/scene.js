/* The dig, in 3D. Drawn small and scaled up, so every surface reads as pixels.
   Scene.dig(share) lowers the camera; Scene.reveal(tier) brings a find out of the wall. */
(function () {
  const T = window.THREE, $ = id => document.getElementById(id);
  const DEPTH = 36;                         // world units from the surface to the bottom layer
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let api = { start() {}, dig() {}, reveal() {}, hide() {}, icon: () => '' };

  // Repeatable noise, so the ground is the same for everyone.
  const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const noise = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v);
    return (hash(i, j) * (1 - s) + hash(i + 1, j) * s) * (1 - t) + (hash(i, j + 1) * (1 - s) + hash(i + 1, j + 1) * s) * t;
  };
  const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1, y * 2.1) * .3 + noise(x * 4.3, y * 4.3) * .15;

  function build() {
    const V = (x, y) => new T.Vector2(x, y);
    const mat = (color, more) => new T.MeshStandardMaterial({ color, roughness: .85, flatShading: true, ...more });
    const M = {
      clay: mat('#c4653a'), slip: mat('#2a1a1c'), bronze: mat('#c08a3c', { metalness: .55, roughness: .38 }), green: mat('#4d9c86', { roughness: .7 }),
      gold: mat('#ffbe3d', { metalness: .6, roughness: .26, emissive: '#7a3a00', emissiveIntensity: .35 }), ruby: mat('#d0173f', { roughness: .2, emissive: '#7a0018', emissiveIntensity: .8 }),
      stone: mat('#c9b394'), dark: mat('#6f5a58'), red: mat('#b8483a'), brick: mat('#b5613c'), wood: mat('#7b4a2c'), cloth: mat('#e8dcc0', { side: T.DoubleSide }),
      leaf: mat('#6f9a3a'), flame: new T.MeshBasicMaterial({ color: '#ffd977' }), glow: new T.MeshBasicMaterial({ color: '#ff9c33' })
    };
    const mesh = (geo, m, x = 0, y = 0, z = 0) => {
      const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o;
    };
    const box = (w, h, d, m, x, y, z) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z);
    const cyl = (a, b, h, n, m, x, y, z) => mesh(new T.CylinderGeometry(a, b, h, n), m, x, y, z);
    const lathe = (pts, m, n = 20) => { const o = mesh(new T.LatheGeometry(pts.map(p => V(p[0], p[1])), n), m); o.material.side = T.DoubleSide; return o; };
    const group = (...kids) => { const g = new T.Group(); g.add(...kids); return g; };
    const flame = (x, y, z, s = 1) => { const f = mesh(new T.ConeGeometry(.07 * s, .26 * s, 6), M.flame, x, y, z); f.castShadow = false; return f; };

    // ---- the five finds, one per tier ----
    const FINDS = [
      () => {                               // a clay tea cup
        const g = group(lathe([[0, -.5], [.32, -.5], [.36, -.42], [.42, .1], [.52, .5], [.46, .5], [.36, .1], [.3, -.36], [0, -.38]], M.clay));
        [-.22, -.12, .22].forEach((y, i) => { const r = mesh(new T.TorusGeometry([.4, .41, .46][i], .018, 5, 24), M.slip, 0, y); r.rotation.x = Math.PI / 2; g.add(r); });
        return g;
      },
      () => {                               // a painted jar, black on red
        const g = group(lathe([[0, -.62], [.2, -.62], [.26, -.55], [.55, -.12], [.58, .1], [.46, .34], [.24, .46], [.22, .56], [.34, .66], [.28, .67], [.16, .56], [0, .5]], M.clay, 24));
        for (const [y, r] of [[-.02, .585], [.26, .52]]) { const b = mesh(new T.TorusGeometry(r, .025, 5, 28), M.slip, 0, y); b.rotation.x = Math.PI / 2; g.add(b); }
        for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, d = mesh(new T.OctahedronGeometry(.085), M.slip, Math.cos(a) * .565, .12, Math.sin(a) * .565); d.scale.y = 1.15; g.add(d); }
        return g;
      },
      () => {                               // a bronze oil lamp, five wicks
        const g = group(lathe([[0, -.75], [.44, -.75], [.44, -.68], [.2, -.6], [.09, -.5], [.14, -.4], [.07, -.3], [.07, -.05], [.15, .02], [.07, .1], [.1, .18], [.5, .3], [.54, .38], [.12, .3], [.06, .42], [.12, .52], [.04, .62], [0, .82]], M.bronze, 20));
        for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, x = Math.cos(a) * .54, z = Math.sin(a) * .54; g.add(mesh(new T.SphereGeometry(.09, 6, 5), M.green, x, .35, z), flame(x, .52, z)); }
        return g;
      },
      () => {                               // a carved stone wheel
        const rim = mesh(new T.TorusGeometry(.6, .1, 6, 32), M.stone), g = group(rim, mesh(new T.SphereGeometry(.17, 10, 8), M.stone));
        for (let i = 0; i < 12; i++) { const s = box(.06, .46, .08, M.stone); const a = i / 12 * Math.PI * 2; s.position.set(Math.cos(a) * .36, Math.sin(a) * .36, 0); s.rotation.z = a - Math.PI / 2; g.add(s); }
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.add(mesh(new T.SphereGeometry(.05, 6, 5), M.stone, Math.cos(a) * .6, Math.sin(a) * .6, .1)); }
        g.add(box(.3, .16, .3, M.dark, 0, -.76, 0)); return g;
      },
      () => {                               // the relique: a gold casket shaped like a stupa
        const g = group(lathe([[0, -.8], [.62, -.8], [.62, -.7], [.52, -.66], [.52, -.4], [.6, -.36], [.6, -.28], [.5, -.26], [.5, -.1], [.44, .1], [.3, .26], [.12, .33], [0, .34]], M.gold, 28));
        g.add(box(.24, .13, .24, M.gold, 0, .4, 0), cyl(.025, .025, .6, 6, M.gold, 0, .7, 0));
        [[.27, .56], [.2, .7], [.13, .84]].forEach(([r, y]) => g.add(cyl(r * .55, r, .07, 14, M.gold, 0, y, 0)));
        g.add(mesh(new T.OctahedronGeometry(.075), M.ruby, 0, 1.04, 0));
        for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.add(mesh(new T.OctahedronGeometry(.085), M.ruby, Math.cos(a) * .53, -.53, Math.sin(a) * .53)); const b = a + Math.PI / 8; g.add(mesh(new T.SphereGeometry(.045, 6, 5), M.gold, Math.cos(b) * .55, -.53, Math.sin(b) * .55)); }
        return g;
      }
    ];

    // ---- the ground ----
    const scene = new T.Scene();
    scene.background = new T.Color('#160a18');
    const SOIL = [['#a9633a', '#8a4b30'], ['#b5472f', '#91352a'], ['#8c5a3c', '#6d4333'], ['#8a3d4a', '#662c3e'], ['#6b4a63', '#4b324d']].map(p => p.map(c => new T.Color(c)));
    const layerAt = (x, y) => Math.max(0, Math.min(4.999, (-y + (fbm(x * .35, 7) - .5) * 1.6) / (DEPTH / 5)));
    // Hollows in the wall where something is still standing.
    const ROOMS = [[1.5, -10.6, 1.75, 2.1], [-.9, -18, 1.7, 2.2], [1.5, -25.2, 1.6, 2.3], [.2, -32.4, 2, 1.9]];
    const inRoom = (x, y) => ROOMS.some(([cx, cy, w, h]) => {
      const dx = Math.abs(x - cx) / w, dy = (y - cy) / h, n = (fbm(x * 1.3, y * 1.3) - .5) * .3;
      return dx < 1 + n && dy > -1 && dy < (dx < 1 ? Math.sqrt(1 - dx * dx * .75) : 0) + n * .5;
    });
    {
      const W = 30, H = DEPTH + 14, g = new T.PlaneGeometry(W, H, 150, 250), p = g.attributes.position, col = [];
      g.translate(0, -H / 2, 0);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), l = layerAt(x, y), k = Math.floor(l);
        const room = inRoom(x, y), seam = l - k < .06 && k > 0;
        p.setZ(i, room ? -1.9 + fbm(x, y) * .3 : (fbm(x * .8, y * .8) - .5) * 1.1 + (hash(i, 3) - .5) * .13 + (seam ? .14 : 0) + Math.min(0, y * 0));
        const band = noise(x * .25, y * 2.3 + k * 9);
        const c = SOIL[k][0].clone().lerp(SOIL[k][1], Math.min(1, band * 1.25));
        if (seam) c.multiplyScalar(.5);
        if (room) c.multiplyScalar(.6);
        c.offsetHSL(0, 0, (hash(i, 9) - .5) * .035);
        col.push(c.r, c.g, c.b);
      }
      g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      const flat = g.toNonIndexed(); flat.computeVertexNormals();
      const wall = mesh(flat, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }));
      wall.castShadow = false; scene.add(wall);
    }
    // Stones, sherds and bones stuck in the soil.
    const scatter = (geo, m, n, seed, size, zone) => {
      const o = new T.InstancedMesh(geo, m, n), d = new T.Object3D(); let c = 0;
      for (let i = 0; i < n * 3 && c < n; i++) {
        const x = (hash(i, seed) - .5) * 20, y = -(zone[0] + hash(i, seed + 1) * (zone[1] - zone[0]));
        if (inRoom(x, y)) continue;
        d.position.set(x, y, (fbm(x * .8, y * .8) - .5) * 1.1 + .03);
        d.rotation.set(hash(i, 5) * 6, hash(i, 6) * 6, hash(i, 7) * 6);
        d.scale.setScalar(size * (.4 + hash(i, 8) * .9)); d.updateMatrix(); o.setMatrixAt(c++, d.matrix);
      }
      o.count = c; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; scene.add(o);
    };
    const rock = new T.IcosahedronGeometry(1, 0); rock.scale(1.25, .8, .7);
    scatter(rock, mat('#a08a86'), 230, 21, .17, [.6, 46]); scatter(rock, mat('#59404c'), 170, 31, .24, [3, 48]);
    scatter(new T.CylinderGeometry(1, .8, .3, 7, 1, true, 0, 2.2), mat('#d9774a', { side: T.DoubleSide }), 120, 41, .24, [6, 46]);
    scatter(new T.CapsuleGeometry(.16, 1.3, 2, 6), mat('#e3d3b4'), 26, 51, .3, [3, 40]);

    // Things still standing in each hollow.
    const at = (g, i, s = 1) => { const [x, y, , h] = ROOMS[i]; g.position.set(x, y - h, -.55); g.scale.setScalar(s); scene.add(g); };
    {                                       // Mughal: a red sandstone cusped arch
      const s = new T.Shape(); s.moveTo(-1.35, 0); s.lineTo(-1.35, 3.1); s.lineTo(1.35, 3.1); s.lineTo(1.35, 0); s.lineTo(.85, 0); s.lineTo(.85, 1.4);
      [[.98, 1.75, .62, 1.85], [.68, 2.2, .34, 2.2], [.3, 2.5, 0, 2.66], [-.3, 2.5, -.34, 2.2], [-.68, 2.2, -.62, 1.85], [-.98, 1.75, -.85, 1.4]].forEach(q => s.quadraticCurveTo(...q)); s.lineTo(-.85, 0);
      const arch = mesh(new T.ExtrudeGeometry(s, { depth: .4, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1 }), M.red, 0, 0, -.3);
      const g = group(arch, box(2.9, .16, .6, M.stone, 0, 3.15, -.1), box(3, .2, .8, M.stone, 0, 0, 0));
      for (const x of [-1.08, 1.08]) { g.add(mesh(new T.OctahedronGeometry(.13), M.stone, x, 2.65, .16)); g.add(box(.3, .16, .3, M.stone, x, 1.3, .1)); }
      at(g, 0, .95); g.add(flame(0, .5, .2, 1.6), lathe([[0, .14], [.2, .14], [.26, .3], [.16, .3]], M.bronze));
    }
    {                                       // Chola: granite pillars and a bronze ring of flames
      const g = group(box(3, .24, .9, M.dark, 0, .05, 0)), P = x => g.add(box(.46, .5, .46, M.dark, x, .4, 0), cyl(.18, .2, .9, 8, M.dark, x, 1.05, 0), box(.42, .34, .42, M.dark, x, 1.6, 0), cyl(.18, .18, .6, 8, M.dark, x, 2.05, 0), cyl(.42, .2, .24, 8, M.dark, x, 2.45, 0), box(.8, .16, .5, M.dark, x, 2.65, 0));
      P(-1.15); P(1.15); g.add(box(3.1, .28, .6, M.dark, 0, 2.86, 0));
      const ring = mesh(new T.TorusGeometry(.58, .05, 6, 28), M.bronze, 0, 1.25, .1); g.add(ring, lathe([[0, .17], [.42, .17], [.42, .3], [.25, .4], [.32, .52], [0, .56]], M.bronze));
      for (let i = 0; i < 15; i++) { const a = -Math.PI * .4 + i / 14 * Math.PI * 1.8, f = mesh(new T.ConeGeometry(.06, .2, 5), M.bronze, Math.cos(a) * .7, 1.25 + Math.sin(a) * .7, .1); f.rotation.z = a - Math.PI / 2; g.add(f); }
      g.add(lathe([[0, .56], [.1, .56], [.16, .9], [.1, 1.12], [.2, 1.3], [.06, 1.42], [.11, 1.54], [.1, 1.66], [0, 1.76]], M.bronze, 10)); at(g, 1, .95);
    }
    {                                       // Maurya: a polished pillar with a bell and a lion's seat
      const g = group(cyl(.34, .42, 2, 18, M.stone, 0, 1, 0), lathe([[.3, 2], [.52, 2.1], [.56, 2.3], [.34, 2.62], [.3, 2.7]], M.stone, 18), cyl(.55, .55, .24, 18, M.stone, 0, 2.8, 0), box(2.8, .24, .9, M.brick, 0, 0, 0));
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.add(mesh(new T.TorusGeometry(.08, .02, 4, 10), M.dark, Math.cos(a) * .56, 2.8, Math.sin(a) * .56)); }
      const fallen = cyl(.3, .32, 1.3, 14, M.stone, -.95, .4, .3); fallen.rotation.z = 1.35; g.add(fallen); at(g, 2, 1);
    }
    {                                       // Indus: fired-brick steps and storage jars
      const g = new T.Group();
      for (let r = 0; r < 7; r++) for (let c = 0; c < 8 - Math.floor(r / 2); c++) if (hash(r, c + 60) > .07)
        g.add(box(.44, .19, .5, r * 3 + c & 1 ? M.brick : M.clay, -1.6 + c * .47 + (r % 2) * .23, .1 + r * .215, -.35 + (hash(c, r) - .5) * .08));
      const jar = (x, z, s) => { const j = FINDS[1](); j.position.set(x, .62 * s, z); j.scale.setScalar(s); g.add(j); }; jar(1.05, .45, .95); jar(.2, .55, .62); jar(-.9, .5, .75);
      at(g, 3, 1);
    }

    // ---- the surface ----
    const surface = new T.Group(); scene.add(surface);
    {
      const sky = new T.Mesh(new T.PlaneGeometry(90, 40, 1, 24), new T.MeshBasicMaterial({ vertexColors: true })), p = sky.geometry.attributes.position, c = [];
      const stops = ['#ffd27a', '#ff9d62', '#e8587a', '#7d3a86', '#33225f'].map(x => new T.Color(x));
      for (let i = 0; i < p.count; i++) { const t = Math.min(3.999, Math.max(0, (p.getY(i) + 18) / 38 * 5.4)), k = Math.floor(t), q = stops[k].clone().lerp(stops[k + 1], t - k); c.push(q.r, q.g, q.b); }
      sky.geometry.setAttribute('color', new T.Float32BufferAttribute(c, 3)); sky.position.set(0, 17, -26);
      const sun = new T.Mesh(new T.CircleGeometry(2.6, 28), new T.MeshBasicMaterial({ color: '#fff0b8' })); sun.position.set(5.5, 5.4, -25);
      surface.add(sky, sun);
      surface.add(box(60, 5, .1, new T.MeshBasicMaterial({ color: '#a34a3f' }), 0, -1.75, -13), box(60, 4, .1, new T.MeshBasicMaterial({ color: '#8a4a30' }), 0, -1.6, -9));
      // far temple towers and a fort, in two hazy planes
      const far = (m, z, list) => { const g = new T.Group(); g.position.z = z; list.forEach(f => f(g, m)); surface.add(g); };
      const tower = (x, s) => (g, m) => { for (let i = 0; i < 8; i++) g.add(box((2.1 - i * .2) * s, .52 * s, 1, m, x, (.2 + i * .5) * s, 0)); g.add(mesh(new T.SphereGeometry(.34 * s, 8, 6), m, x, 4.3 * s, 0), box(.09 * s, .8 * s, .1, m, x, 4.8 * s, 0)); };
      const dome = (x, s) => (g, m) => { g.add(box(2.4 * s, 1.6 * s, 1, m, x, .7 * s, 0), mesh(new T.SphereGeometry(1 * s, 12, 9), m, x, 1.9 * s, 0), box(.08 * s, 1 * s, .1, m, x, 3.2 * s, 0)); for (const d of [-1.6, 1.6]) g.add(cyl(.13 * s, .17 * s, 3.2 * s, 8, m, x + d * s, 1.5 * s, 0), mesh(new T.SphereGeometry(.24 * s, 8, 6), m, x + d * s, 3.2 * s, 0)); };
      far(new T.MeshBasicMaterial({ color: '#d2607a' }), -22, [tower(-11, 1.2), dome(1.5, 1.1), tower(11, 1), dome(-19, 1)]);
      far(new T.MeshBasicMaterial({ color: '#8d3c72' }), -15, [dome(-5.4, .8), tower(5.6, .95), tower(8, .6), dome(13, .8), tower(-12.5, .7)]);
      // palms
      const palm = (x, z, h) => { for (let i = 0; i < 7; i++) surface.add(cyl(.1, .13, h / 7 + .04, 6, M.wood, x + Math.sin(i * .28) * .5, h / 14 + i * h / 7, z)); for (let i = 0; i < 11; i++) { const f = new T.Group(); const C = q => [q * 1.75, .55 * Math.sin(q * 2.4) - q * q * 1.25]; for (let k = 0; k < 7; k++) { const [ax, ay] = C(k / 7), [bx, by] = C((k + 1) / 7), leaf = box(Math.hypot(bx - ax, by - ay) + .05, .04, .46 * (1 - k / 8), M.leaf, (ax + bx) / 2, (ay + by) / 2, 0); leaf.rotation.z = Math.atan2(by - ay, bx - ax); f.add(leaf); } f.position.set(x + Math.sin(6 * .28) * .5, h, z); f.rotation.y = i / 11 * Math.PI * 2 + .2; surface.add(f); }
        for (let i = 0; i < 3; i++) surface.add(mesh(new T.IcosahedronGeometry(.13, 0), M.wood, x + .5 + Math.cos(i * 2) * .16, h - .14, z + Math.sin(i * 2) * .16)); };
      palm(-4.4, -5, 4.2); palm(-3.5, -6.5, 3.3); palm(3.6, -4, 3.4);
      // dig tent, crates, winch over the shaft
      const tri = (w, h) => { const s = new T.Shape(); s.moveTo(-w, 0); s.lineTo(0, h); s.lineTo(w, 0); return s; };
      const tent = group(mesh(new T.ExtrudeGeometry(tri(1.15, 1.75), { depth: 2.2, bevelEnabled: false }), M.cloth), mesh(new T.ExtrudeGeometry(tri(.42, 1.2), { depth: .04, bevelEnabled: false }), M.slip, 0, 0, 2.2), cyl(.04, .04, .5, 5, M.wood, 0, 1.85, 2.1));
      tent.position.set(-2, 0, -4.4); tent.rotation.y = .55; surface.add(tent);
      surface.add(box(.6, .5, .5, M.wood, 2.1, .2, -.9), box(.45, .4, .45, M.wood, 2.65, .15, -.7), box(.42, .36, .4, M.wood, 2.2, .63, -.9));
      for (const s of [-1, 1]) { const l = cyl(.055, .055, 2.5, 6, M.wood, s * .5, 1.1, .1); l.rotation.z = s * .38; surface.add(l); }
      const bar = cyl(.08, .08, .7, 8, M.wood, 0, 2.15, .1); bar.rotation.x = Math.PI / 2; surface.add(bar);
      const tuft = new T.InstancedMesh(new T.ConeGeometry(.05, .32, 3), M.leaf, 420), d = new T.Object3D();
      for (let i = 0; i < 420; i++) { d.position.set((hash(i, 71) - .5) * 22, .06, .45 - hash(i, 72) ** 2 * 5); d.rotation.set((hash(i, 73) - .5) * .7, 0, (hash(i, 74) - .5) * .8); d.scale.setScalar(.6 + hash(i, 75)); d.updateMatrix(); tuft.setMatrixAt(i, d.matrix); }
      tuft.frustumCulled = false; surface.add(tuft, box(30, .22, .9, M.leaf, 0, -.08, .02));
      // roots hanging into the first layer
      for (let i = 0; i < 16; i++) { const x = (hash(i, 81) - .5) * 13, pts = Array.from({ length: 5 }, (_, k) => new T.Vector3(x + Math.sin(k * 1.3 + i) * .28 * k * .5, -.1 - k * (.25 + hash(i, 82) * .32), .42 - k * .02)); surface.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 12, .045 - .012 * hash(i, 83), 5), M.wood)); }
    }

    // ---- lantern, find, dust, light ----
    const lantern = group(cyl(.17, .22, .08, 8, M.bronze, 0, -.24, 0), cyl(.05, .19, .16, 8, M.bronze, 0, .27, 0), mesh(new T.SphereGeometry(.13, 8, 6), M.glow, 0, 0, 0));
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; lantern.add(cyl(.018, .018, .44, 4, M.bronze, Math.cos(a) * .17, 0, Math.sin(a) * .17)); }
    const rope = cyl(.022, .022, 1, 5, mat('#e8cf9a')); rope.castShadow = false;
    const lamp = new T.PointLight('#ffac55', 26, 13, 1.6); lamp.position.z = .35; lantern.add(lamp); scene.add(lantern, rope);

    const key = new T.SpotLight('#ffe0b4', 150, 26, .62, .7, 1.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.002; key.shadow.normalBias = .03;
    const hemi = new T.HemisphereLight('#ffd9b0', '#3a1c44', .75), sunLight = new T.DirectionalLight('#ffc07a', 2.6); sunLight.position.set(5, 7, 7);
    scene.add(key, key.target, hemi, sunLight, sunLight.target);

    const find = new T.Group(); scene.add(find);
    const rayMat = new T.MeshBasicMaterial({ vertexColors: true, blending: T.AdditiveBlending, transparent: true, side: T.DoubleSide, depthWrite: false }), rays = new T.Group();
    for (let i = 0; i < 12; i++) { const L = i % 2 ? 2 : 2.9, r = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, -.2, L, 0, .2, L, 0], 3)).setAttribute('color', new T.Float32BufferAttribute([1, .62, .2, 0, 0, 0, 0, 0, 0], 3)), rayMat); r.rotation.z = i / 12 * Math.PI * 2; rays.add(r); }
    rays.visible = false; scene.add(rays);
    const N = 90, bits = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat('#b0603c'), N), bit = Array.from({ length: N }, () => ({ p: new T.Vector3(0, 99, 0), v: new T.Vector3(), s: 0 }));
    bits.frustumCulled = false; scene.add(bits);
    const motes = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: 80 }, (_, i) => [(hash(i, 91) - .5) * 9, (hash(i, 92) - .5) * 9, 1 + hash(i, 93) * 2.5]).flat(), 3)), new T.PointsMaterial({ color: '#ffd99a', size: 1, sizeAttenuation: false })); motes.frustumCulled = false; scene.add(motes);

    // ---- drawing: small image, dithered to few tones, dark outlines ----
    const canvas = $('scene'), gl = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
    gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
    const cam = new T.PerspectiveCamera(38, 1, .5, 70), rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    rt.depthTexture = new T.DepthTexture(4, 4);
    const post = new T.ShaderMaterial({
      uniforms: { img: { value: rt.texture }, dep: { value: rt.depthTexture }, px: { value: V(1, 1) }, clear: { value: 0 } },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 u;uniform sampler2D img,dep;uniform vec2 px;uniform float clear;
        float z(vec2 o){float d=texture2D(dep,u+o*px).x;return .5*70./(70.-d*69.5);}
        float bayer(vec2 p){p=floor(mod(p,4.));float a=mod(p.x+p.y*2.,2.);vec2 h=floor(p/2.);vec2 l=mod(p,2.);
          float m=l.x*2.+l.y*3.-l.x*l.y*4.;float n=h.x*2.+h.y*3.-h.x*h.y*4.;return (m*4.+n)/16.-.47;}
        void main(){vec4 t=texture2D(img,u);vec3 c=t.rgb;c=c/(1.+c*.32)*1.18;c=pow(clamp(c,0.,1.),vec3(1./2.2));
          c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.16);
          float d=z(vec2(0.)),e=max(max(z(vec2(1.,0.))-d,z(vec2(-1.,0.))-d),max(z(vec2(0.,1.))-d,z(vec2(0.,-1.))-d));
          if(clear<.5||t.a>.5){float k=smoothstep(.16,.34,e)*step(d,30.);c=mix(c,c*vec3(.3,.2,.34),k);}
          c=floor(c*15.+.5+bayer(gl_FragCoord.xy)*.85)/15.;
          gl_FragColor=vec4(c,clear>.5?step(.5,t.a):1.);}`, depthTest: false, depthWrite: false
    });
    const quad = new T.Mesh(new T.PlaneGeometry(2, 2), post), qs = new T.Scene(), qc = new T.Camera(); quad.frustumCulled = false; qs.add(quad);

    // Small pictures of each find, for the score list.
    const icons = FINDS.map((make, i) => {
      const s = new T.Scene(), c = new T.PerspectiveCamera(30, 1, .5, 70), o = make(), k = new T.DirectionalLight('#ffe9cc', 3.4), R = 44;
      k.position.set(-2, 3, 4); o.rotation.set(.32, i === 3 ? .45 : .3, 0); s.add(o, k, new T.HemisphereLight('#ffd9b0', '#5a2c60', 1.6)); c.position.set(0, i === 4 ? .1 : -.05, i === 4 ? 4.1 : 3.6);
      const t = new T.WebGLRenderTarget(R, R, { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); t.depthTexture = new T.DepthTexture(R, R);
      gl.setSize(R, R, false); gl.setClearColor(0, 0); gl.setRenderTarget(t); gl.clear(); gl.render(s, c); gl.setRenderTarget(null);
      post.uniforms.img.value = t.texture; post.uniforms.dep.value = t.depthTexture; post.uniforms.px.value.set(1 / R, 1 / R); post.uniforms.clear.value = 1;
      gl.clear(); gl.render(qs, qc); const url = canvas.toDataURL(); t.dispose(); return url;
    });
    post.uniforms.img.value = rt.texture; post.uniforms.dep.value = rt.depthTexture; post.uniforms.clear.value = 0;

    let share = 0, y = 0, from = 0, moved = -9, shown = 0, born = -9, last = -1, dist = 9;
    const goal = () => 1.15 - share * (DEPTH + .4) ;
    function size() {
      const w = innerWidth, h = innerHeight, wide = w >= 760, px = wide ? 3 : 2, W = Math.ceil(w / px), H = Math.ceil(h / px);
      gl.setSize(W, H, false); rt.setSize(W, H); post.uniforms.px.value.set(1 / W, 1 / H);
      cam.aspect = W / H; dist = wide ? 9.6 : 13.5;
      // Slide the picture so its centre sits in the open part of the screen, beside or under the panel.
      cam.setViewOffset(W, H, wide ? -Math.round(W * .22) : 0, wide ? 0 : -Math.round(H * .22), W, H);
      last = -1;
    }
    function frame(ms) {
      requestAnimationFrame(frame);
      const t = ms / 1000; if (document.hidden || t - last < 1 / 32) return;
      const dt = Math.min(.05, last < 0 ? .03 : t - last), calm = still.matches; last = t;
      const q = calm ? 1 : Math.min(1, (t - moved) / 1.5), ease = q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
      y = from + (goal() - from) * ease;
      const shake = !calm && t - moved < .5 ? (.5 - t + moved) * .12 : 0;
      cam.position.set(Math.sin(t * .23) * (calm ? 0 : .22) + Math.sin(t * 61) * shake, y + .35 + Math.sin(t * 47) * shake, dist); cam.lookAt(0, y, 0);
      const swing = calm ? 0 : Math.sin(t * 1.5) * .07 + (q < 1 ? Math.sin(t * 7) * .1 * (1 - q) : 0), ly = Math.min(1.35, y + 1.15);
      const lx = -1.25; lantern.position.set(lx + swing, ly, 1.15); lantern.rotation.z = swing;
      const topY = ly + 9; rope.position.set(lx + swing * .5, (ly + .35 + topY) / 2, 1.15); rope.scale.y = topY - ly - .35; rope.rotation.z = swing * .1; rope.visible = y < -1;
      lantern.visible = y < -.2;
      const deep = Math.min(1, Math.max(0, -y / 4)); lamp.intensity = (lantern.visible ? 17 : 0) * (calm ? 1 : 1 + noise(t * 7, 1) * .22);
      key.position.set(-3.6, y + 4.2, 7.5); key.target.position.set(.4, y - .3, 0); key.intensity = 40 + 95 * deep;
      sunLight.intensity = 2.7 * (1 - deep); sunLight.target.position.set(0, 0, 0); hemi.intensity = 1.25 - .6 * deep; surface.visible = y > -8;
      motes.position.y = y; motes.rotation.z = calm ? 0 : t * .02; motes.visible = deep > .4;

      if (shown) {
        const a = calm ? 1 : Math.min(1, Math.max(0, (t - born) / .9)), b = 1 - (1 - a) ** 3, over = a < 1 ? Math.sin(a * Math.PI) * .22 : 0;
        find.visible = a > 0; find.position.set(.55, y - .45 + (calm ? 0 : Math.sin(t * 1.6) * .05), -.6 + b * 3); find.scale.setScalar((.35 + .65 * b + over) * 1.05);
        find.rotation.set(.16, calm ? .4 : (1 - b) * 5 + t * .7, 0); rays.visible = shown === 5 && a > .4; rays.position.set(.55, y - .3, 1.2); rays.rotation.z = calm ? 0 : t * .25;
      } else { find.visible = rays.visible = false; }

      const d = new T.Object3D();
      bit.forEach((b, i) => { if (b.s > 0) { b.v.y -= 9 * dt; b.p.addScaledVector(b.v, dt); if (b.p.y < y - 8) b.s = 0; } d.position.copy(b.p); d.rotation.set(t * 3 + i, i, t * 2); d.scale.setScalar(b.s); d.updateMatrix(); bits.setMatrixAt(i, d.matrix); });
      bits.instanceMatrix.needsUpdate = true;
      gl.setRenderTarget(rt); gl.render(scene, cam); gl.setRenderTarget(null); gl.render(qs, qc);
    }
    function burst(yy, n, force) {
      if (still.matches) return;
      for (const b of bit.slice(0, n)) { b.p.set(.55 + (Math.random() - .5) * 1.2, yy - .4 + (Math.random() - .5) * 1.2, .6); b.v.set((Math.random() - .5) * force, Math.random() * force * .8, Math.random() * force * .5); b.s = .05 + Math.random() * .13; }
    }
    return {
      start() { size(); addEventListener('resize', size); y = from = goal(); requestAnimationFrame(frame); },
      dig(to) { if (to === share) return; from = y; share = to; moved = performance.now() / 1000; burst(y, 90, 5); },
      reveal(tier) { find.clear(); shown = tier; if (tier) { find.add(FINDS[tier - 1]()); born = performance.now() / 1000 + (still.matches ? 0 : .95); setTimeout(() => burst(y, 55, 4), 1000); } },
      hide() { shown = 0; },
      icon: tier => tier ? icons[tier - 1] : ''
    };
  }

  // Without 3D the game still plays, on a plain earth-coloured ground.
  try { if (T) api = build(); } catch (e) { console.warn('No 3D here:', e.message); const c = $('scene'); if (c) c.hidden = true; }
  window.Scene = api;
})();
