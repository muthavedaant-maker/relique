/* Turns a pack's answer text into a lookup, and matches typed answers to it.
   Order: exact spelling, sound-alike spelling, a combination of known words, then a small typo. */
(function (root) {
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const words = s => plain(s).split(' ').filter(Boolean);
  const list = s => (s || '').split(',').map(x => x.trim()).filter(Boolean);
  const caps = s => s.charAt(0).toUpperCase() + s.slice(1);

  // Words that carry no meaning in a combined answer.
  const FILL = 'the a an and with n in of on or ka ki ke wala wali waala style fusion mix mixed flavoured flavored flavour flavor stuffed filled topped covered dipped infused loaded homemade special fried deep baked steamed grilled frozen hot cold warm crispy inspired version type twist'.split(' ');

  // Ignore spaces and the generic words a prompt lists ("dance", "festival").
  function squash(s, drop) {
    const all = words(s), kept = all.filter(w => w !== 'the' && !drop.includes(w));
    return (kept.length ? kept : all).join('');
  }

  // Fold the usual ways one Indic sound gets written in Latin letters.
  function fold(s) {
    s = s.replace(/x/g, 'ks').replace(/ph/g, 'f').replace(/sh/g, 's')
      .replace(/c+h+/g, 'C').replace(/c/g, 'k').replace(/q/g, 'k')
      .replace(/([kgtdbj])h/g, '$1').replace(/z/g, 'j').replace(/w/g, 'v')
      .replace(/ee/g, 'i').replace(/oo|ou/g, 'u').replace(/y/g, 'i')
      .replace(/([^0-9])\1+/g, '$1');
    return s.length > 3 ? s.replace(/a$/, '') : s;
  }

  // Edit distance where swapping two neighbouring letters counts once.
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }

  // The closest key within `room` edits. Between equals, the commoner (lower tier) answer wins.
  function closest(map, f, room) {
    const digits = f.replace(/\D/g, '');
    let best = room + 1, hit = null;
    if (room) for (const [k, a] of map) {
      if (Math.abs(k.length - f.length) > room || k.length < 5) continue;
      if (k[0] !== f[0] || k.replace(/\D/g, '') !== digits) continue;
      if (a.bulk && f.length < 7) continue;      // short words sit too close to some obscure name
      const n = distance(k, f);
      if (n < best || (n === best && hit && a.tier < hit.tier)) { best = n; hit = a; }
    }
    return hit;
  }

  function build(prompt) {
    const drop = prompt.drop || [], exact = new Map(), sound = new Map(), answers = [], bulk = [];
    for (const line of prompt.answers.trim().split('\n')) {
      const [tier, name, also = '', note = ''] = line.split('|');
      if (tier.endsWith('*')) for (const n of name.split(/[,=]/)) { if (n.trim()) bulk.push({ tier: parseInt(tier, 10), name: caps(n.trim()), note: '', also: [], bulk: true }); }
      else answers.push({ tier: Number(tier), name, note, also: list(also) });
    }
    const clashes = [];
    for (const a of answers) for (const s of [a.name, ...a.also]) {
      const key = squash(s, drop), f = fold(key);
      if (exact.has(key) && exact.get(key) !== a) clashes.push([key, exact.get(key).name, a.name]);
      if (!exact.has(key)) exact.set(key, a);
      if (!sound.has(f)) sound.set(f, a);
    }
    for (const a of bulk) {
      const key = squash(a.name, drop), f = fold(key);
      if (exact.has(key)) continue;
      exact.set(key, a); answers.push(a);
      if (!sound.has(f)) sound.set(f, a);
    }

    // Every word or phrase a combination may use: folded key -> [{ group, label, answer }]
    let parts = null;
    const mix = prompt.mix;
    if (mix) {
      parts = new Map();
      const put = (key, part) => { if (!parts.has(key)) parts.set(key, []); if (!parts.get(key).some(p => p.group === part.group)) parts.get(key).push(part); };
      for (const [key, a] of exact) put(fold(key), { group: 'native', label: a.name, answer: a });
      for (const g in mix.groups) for (const w of list(mix.groups[g]))
        put(fold(words(w).join('')), { group: g, label: w, answer: g === 'native' ? { tier: 3, name: caps(w), note: '' } : null });
    }
    return {
      answers, exact, sound, clashes, drop, parts, rules: mix?.rules || [], prefix: !!prompt.prefix,
      fill: new Set([...FILL, ...drop, ...list(mix?.fillers)]),
      vague: (prompt.vague || []).map(plain), reject: (prompt.reject || []).map(plain)
    };
  }

  // Splits the typed words into known parts and looks for an allowed pair.
  function combine(l, typed) {
    let ws = words(typed);
    if (ws.length > 8) return null;
    const near = new Map();
    const lookup = (key, single) => {
      if (l.parts.has(key)) return l.parts.get(key);
      if (!single || key.length < 6) return null;
      if (!near.has(key)) {
        let hit = null;
        for (const [k, p] of l.parts) if (k.length > 5 && k[0] === key[0] && Math.abs(k.length - key.length) < 2 && distance(k, key) === 1) { hit = p; break; }
        near.set(key, hit);
      }
      return near.get(key);
    };
    let best = null;
    const consider = (tier, a) => { if (!best || tier < best.tier) best = { ...a, tier }; };
    const walk = (i, found) => {
      if (found.length > 4) return;
      if (i === ws.length) {
        if (found.length === 1 && found[0].answer && l.exact.has(squash(found[0].answer.name, l.drop))) consider(found[0].answer.tier, found[0].answer);
        for (const [g, h, tier] of l.rules) for (const a of found) for (const b of found) {
          if (a === b || a.group !== g || b.group !== h || fold(plain(a.label)) === fold(plain(b.label))) continue;
          if (tier === 'base') { if (found.length === 2) consider(a.answer.tier, a.answer); }
          else consider(Math.max(tier, a.answer && tier < 4 ? a.answer.tier : 0), { name: caps(found.map(p => p.label.toLowerCase()).join(' ')), note: 'A combination, so it counts even though it is not on our list', also: [] });
        }
        return;
      }
      for (let n = Math.min(4, ws.length - i); n; n--) {
        const hit = lookup(fold(ws.slice(i, i + n).join('')), n === 1);
        if (hit) for (const p of hit) walk(i + n, [...found, p]);
      }
      if (l.fill.has(ws[i])) walk(i + 1, found);
    };
    walk(0, []);
    if (!best && ws.length === 1 && ws[0].length > 7)       // "nutelladosa"
      for (let c = 3; c < ws[0].length - 2 && !best; c++) {
        const one = ws[0]; ws = [one.slice(0, c), one.slice(c)];
        if (l.parts.has(fold(ws[0])) && l.parts.has(fold(ws[1]))) walk(0, []);
        ws = [one];
      }
    return best;
  }

  // -> { status: 'ok', answer } | { status: 'vague' } | { status: 'no' } | { status: 'empty' }
  function match(l, typed) {
    const said = plain(typed), ok = answer => ({ status: 'ok', answer });
    if (!said) return { status: 'empty' };
    if (l.reject.includes(said)) return { status: 'no' };
    if (l.vague.includes(said)) return { status: 'vague' };
    const key = squash(typed, l.drop), f = fold(key);
    if (l.exact.has(key)) return ok(l.exact.get(key));
    if (l.sound.has(f)) return ok(l.sound.get(f));
    if (l.prefix && words(typed).length > 1 && key.length > 6) {
      const hits = new Set([...l.exact].filter(([k]) => k.startsWith(key)).map(([, a]) => a));
      if (hits.size === 1) return ok([...hits][0]);
    }
    const mixed = l.parts && combine(l, typed);
    if (mixed) return ok(mixed);
    const hit = closest(l.sound, f, f.length < 5 ? 0 : f.length < 8 ? 1 : 2);
    return hit ? ok(hit) : { status: 'no' };
  }

  root.Match = { build, match };
})(typeof window === 'undefined' ? globalThis : window);
