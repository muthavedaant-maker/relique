/* The round: rules, timer, scoring and screens. Works with any culture pack. */
{
  const PACK = window.CULTURES.india;   // a daily rotation would choose the pack here
  const TITLE = 'Relique';
  const SECONDS = 25;
  // Points are centimetres dug. Tier 1 is the commonest answer, tier 5 the rarest.
  const TIERS = [
    { name: 'Surface find', points: 10,  line: 'It was lying on top of the ground.' },
    { name: 'Loose soil',   points: 25,  line: 'A few strokes of the brush.' },
    { name: 'Packed clay',  points: 45,  line: 'You had to work for that.' },
    { name: 'Buried floor', points: 70,  line: 'Few people dig this far.' },
    { name: 'Relique',      points: 100, line: 'Hardly anyone would find this.' }
  ];

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const lists = PACK.prompts.map(window.Match.build);
  const total = PACK.prompts.length;
  const top = total * TIERS.at(-1).points;
  const U = ' cm';

  // phase: start | ask | reveal | end.  results[i] = { tier, name, typed } or { tier: 0 }
  let s = { phase: 'start', i: 0, results: [], refused: [], tip: null, left: SECONDS, typed: '' };
  let deadline = 0, tick = 0, note = '';

  const points = r => r.tier ? TIERS[r.tier - 1].points : 0;
  const score = () => s.results.reduce((n, r) => n + points(r), 0);

  const pic = tier => tier && window.Scene.icon(tier) ? `<img src="${window.Scene.icon(tier)}" alt="">` : '';
  const layerAt = n => PACK.layers[Math.min(PACK.layers.length - 1, Math.floor(n / top * PACK.layers.length))];

  const store = {
    get() { try { return Number(localStorage.getItem('relique-best-' + PACK.id)) || 0; } catch { return 0; } },
    set(v) { try { localStorage.setItem('relique-best-' + PACK.id, v); } catch {} }
  };

  function chrome() {
    $('height').textContent = s.phase === 'start' ? '' : score() + U;
    $('steps').innerHTML = PACK.prompts.map((p, i) => {
      const r = s.results[i];
      const c = r ? (r.tier ? 'hit' : 'miss') : (i === s.i && s.phase === 'ask' ? 'now' : '');
      const label = r ? (r.tier ? points(r) + U : 'no answer') : 'to come';
      return `<li class="${c}" aria-label="Prompt ${i + 1}: ${label}">${pic(r?.tier)}</li>`;
    }).join('');
    const l = layerAt(score());
    $('layer').innerHTML = s.phase === 'start' || s.phase === 'end' ? '' : `<b>${esc(l.name)}</b>${esc(l.when)}`;
    window.Scene.dig(score() / top);
    if (s.phase === 'ask' || s.phase === 'start') window.Scene.hide();
  }

  const screens = {
    start() {
      $('panel').innerHTML = `
        <h1 tabindex="-1">Dig up the answer nobody else finds</h1>
        <p>${total} prompts about Indian culture, ${SECONDS} seconds each. Type any answer that fits. The rarer it is, the deeper you dig. Wrong guesses cost only time.</p>
        <ul class="finds">${TIERS.map((t, i) => `<li>${pic(i + 1)}${esc(t.name)}<b>${t.points}${U}</b></li>`).join('')}</ul>
        <div class="row"><button id="go">Start digging</button></div>
        <p class="small" style="margin-top:14px">Pilot: rarity is our guess so far, not a count of real answers.</p>`;
      $('go').onclick = () => { window.Sound.wake(); ask(0); };
    },

    ask() {
      const p = PACK.prompts[s.i];
      $('panel').innerHTML = `
        <div id="clock" role="timer" aria-label="Seconds left"><b></b><i></i></div>
        <h1 id="prompt">${esc(p.ask)}</h1>
        <form><input id="answer" aria-labelledby="prompt" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" maxlength="80">
          <button>Dig</button></form>
        <p id="say" role="status"></p>
        <button class="link" id="skip">Skip this prompt</button>`;
      const box = $('answer');
      box.value = s.typed;
      $('say').textContent = note;
      box.oninput = () => { s.typed = box.value; };
      document.querySelector('form').onsubmit = e => { e.preventDefault(); if (s.phase === 'ask') submit(box.value); };
      $('skip').onclick = () => finish({ tier: 0 });
      box.focus();
      run();
    },

    reveal() {
      const r = s.results[s.i], t = r.tier ? TIERS[r.tier - 1] : null, last = s.i === total - 1;
      $('panel').innerHTML = (t ? `
        <p class="gain">+${t.points}${U}</p>
        <p class="tier">${esc(t.name)}. ${esc(t.line)}</p>
        <h1 tabindex="-1">${esc(r.name)}</h1>
        ${r.also ? `<p>You typed “${esc(r.typed)}”, which counts as ${esc(r.name)}.</p>` : ''}
        ${r.note ? `<p>${esc(r.note)}.</p>` : ''}` : `
        <h1 tabindex="-1">Nothing in the sieve</h1>
        <p>Your trench stays as deep as it was. ${last ? '' : 'The next prompt starts when you are ready.'}</p>`)
        + (s.tip ? `<p class="up"><b>Buried deeper:</b> ${esc(s.tip.name)}${s.tip.note ? '. ' + esc(s.tip.note) : ''}.</p>` : '')
        + `<div class="row"><button id="next">${last ? 'See how deep you got' : 'Next prompt'}</button></div>`;
      $('next').onclick = () => last ? end() : ask(s.i + 1);
      $('next').focus({ preventScroll: true });
      scrollTo(0, 0);
    },

    end() {
      const n = score(), best = Math.max(store.get(), n);
      store.set(best);
      const layer = layerAt(n);
      window.Scene.reveal(Math.max(...s.results.map(r => r.tier)));
      $('panel').innerHTML = `
        <h1 tabindex="-1">You dug ${n}${U} down</h1>
        <p>${n ? `That is the ${esc(layer.name)} layer${layer.when ? ', ' + esc(layer.when) : ''}. ` : ''}The trench is ${top}${U} deep. Your best on this device is ${best}${U}.</p>
        <div class="row"><button id="share">Copy result</button><button class="plain" id="again">Dig again</button></div>
        <p id="say" role="status"></p>
        <ol class="log">${s.results.map((r, i) => `<li>${pic(r.tier) || '<s></s>'}<b>${r.tier ? esc(r.name) : 'No answer'}</b>
          <span>${esc(PACK.prompts[i].ask)}${r.tier ? '. ' + esc(TIERS[r.tier - 1].name) : ''}</span><em>${points(r)}</em></li>`).join('')}</ol>
        ${s.refused.length ? `<h2>Answers we turned down</h2>
          <p>If any of these should have counted, copy them and send them to whoever shared this game with you.</p>
          <p id="refused">${s.refused.map(x => esc(x.typed)).join(', ')}</p>
          <button class="plain" id="report">Copy turned-down answers</button>` : ''}`;
      $('share').onclick = () => copy(`${TITLE}, ${PACK.name} pilot round\n${n}${U} of ${top}${U}\n${s.results.map(r => '·▁▂▄▆█'[r.tier]).join(' ')}`, 'Result copied.');
      $('again').onclick = () => { s.results = []; s.refused = []; ask(0); };
      if ($('report')) $('report').onclick = () => copy(s.refused.map(x => `${PACK.prompts[x.i].ask}: ${x.typed}`).join('\n'), 'Turned-down answers copied.');
      document.querySelector('h1').focus({ preventScroll: true });
      scrollTo(0, 0);
    }
  };

  function show() { chrome(); screens[s.phase](); }

  async function copy(text, done) {
    try { await navigator.clipboard.writeText(text); $('say').textContent = done; }
    catch { $('say').textContent = text; }
  }

  function ask(i) {
    Object.assign(s, { phase: 'ask', i, left: SECONDS, typed: '', tip: null });
    note = '';
    show();
  }

  // Counts from a fixed deadline, so a slow or hidden tab cannot stretch the time.
  function run() {
    clearInterval(tick);
    deadline = Date.now() + s.left * 1000;
    const draw = () => {
      s.left = Math.max(0, (deadline - Date.now()) / 1000);
      const c = $('clock');
      const sec = String(Math.ceil(s.left));
      if (c.firstElementChild.textContent !== sec) {
        c.firstElementChild.textContent = sec;
        if (s.left <= 5 && s.left > 0) window.Sound.tick();
      }
      c.style.setProperty('--left', s.left / SECONDS);
      c.classList.toggle('late', s.left <= 5);
      if (s.left <= 0) {          // whatever is in the box still gets one check
        const m = window.Match.match(lists[s.i], s.typed);
        if (m.status === 'no') refuse(s.typed);
        finish(m.status === 'ok' ? accept(m.answer, s.typed) : { tier: 0 });
      }
    };
    tick = setInterval(draw, 100);
    draw();
  }

  const same = (a, b) => a.trim().toLowerCase() === b.toLowerCase();
  const accept = (a, typed) => ({ tier: a.tier, name: a.name, note: a.note, typed: typed.trim(), also: !same(typed, a.name) });

  function refuse(typed) {
    const t = typed.trim();
    if (!s.refused.some(x => x.i === s.i && same(x.typed, t))) s.refused.push({ i: s.i, typed: t });
  }

  function submit(typed) {
    const m = window.Match.match(lists[s.i], typed);
    if (m.status === 'ok') return finish(accept(m.answer, typed));
    if (m.status === 'empty') return;
    if (m.status === 'no') refuse(typed);
    window.Sound.no();
    note = m.status === 'vague' ? `“${typed.trim()}” is too general. Name one.` : `“${typed.trim()}” is not on our list. Try another.`;
    $('say').textContent = note;
    $('answer').value = s.typed = '';
    $('answer').focus();
  }

  function finish(result) {
    clearInterval(tick);
    s.results[s.i] = result;
    window.Scene.reveal(result.tier);
    if (result.tier) { window.Sound.dig(); window.Sound.find(result.tier); } else window.Sound.miss();
    const higher = lists[s.i].answers.filter(a => a.tier > Math.max(result.tier, 2) && a.note);
    s.tip = higher.length ? higher[Math.floor(Math.random() * higher.length)] : null;
    s.phase = 'reveal';
    show();
  }

  function end() { s.phase = 'end'; show(); }

  // A new version of the page picks the round up where it was.
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ round: s }));
  const boot = d => {
    if (d?.round?.phase && d.round.i < total) s = { ...s, ...d.round };
    window.Scene.start();
    const mark = () => { $('sound').textContent = window.Sound.on ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', window.Sound.on); };
    $('sound').onclick = () => { window.Sound.toggle(); mark(); };
    mark();
    if (s.phase === 'reveal') window.Scene.reveal(s.results[s.i].tier);
    show();
  };
  hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
