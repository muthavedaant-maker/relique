/* Turns a pack's answer text into a lookup, and matches typed answers to it.
   Order: exact spelling, then sound-alike spelling, then a small typo. */
(function (root) {
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  // Ignore spaces and the generic words a prompt lists ("dance", "festival").
  function squash(s, drop) {
    const words = plain(s).split(' ');
    const kept = words.filter(w => w !== 'the' && !drop.includes(w));
    return (kept.length ? kept : words).join('');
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

  function build(prompt) {
    const drop = prompt.drop || [];
    const answers = prompt.answers.trim().split('\n').map(line => {
      const [tier, name, also = '', note = ''] = line.split('|');
      return { tier: Number(tier), name, note, also: also.split(',').filter(Boolean) };
    });
    const exact = new Map(), sound = new Map(), clashes = [];
    const add = (map, key, a) => {
      if (!map.has(key)) map.set(key, a);
      else if (map.get(key) !== a) clashes.push([key, map.get(key).name, a.name, map === exact ? 'exact' : 'sound']);
    };
    for (const a of answers) for (const s of [a.name, ...a.also]) {
      const key = squash(s, drop);
      add(exact, key, a);
      add(sound, fold(key), a);
    }
    return { answers, exact, sound, clashes, drop, vague: (prompt.vague || []).map(plain), reject: (prompt.reject || []).map(plain) };
  }

  // -> { status: 'ok', answer } | { status: 'vague' } | { status: 'no' } | { status: 'empty' }
  function match(list, typed) {
    if (!plain(typed)) return { status: 'empty' };
    const key = squash(typed, list.drop);
    if (list.exact.has(key)) return { status: 'ok', answer: list.exact.get(key) };
    if (list.vague.includes(plain(typed))) return { status: 'vague' };
    if (list.reject.includes(plain(typed))) return { status: 'no' };
    const f = fold(key);
    if (list.sound.has(f)) return { status: 'ok', answer: list.sound.get(f) };

    const room = f.length < 5 ? 0 : f.length < 8 ? 1 : 2;
    const digits = f.replace(/\D/g, '');
    let best = room + 1, hit = null, tie = false;
    if (room) for (const [k, a] of list.sound) {
      if (Math.abs(k.length - f.length) > room || k.length < 5) continue;
      if (k[0] !== f[0] || k.replace(/\D/g, '') !== digits) continue;
      const n = distance(k, f);
      if (n < best) { best = n; hit = a; tie = false; }
      else if (n === best && hit !== a) tie = true;
    }
    return hit && !tie ? { status: 'ok', answer: hit } : { status: 'no' };
  }

  root.Match = { build, match };
})(typeof window === 'undefined' ? globalThis : window);
