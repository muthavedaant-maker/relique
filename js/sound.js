/* Small synthesised sounds. Nothing plays until the player clicks. */
(function () {
  let ctx = null, on = true;
  try { on = localStorage.getItem('relique-sound') !== 'off'; } catch {}
  const wake = () => { if (on && !ctx) try { ctx = new AudioContext(); } catch {} if (ctx?.state === 'suspended') ctx.resume().catch(() => {}); return on && ctx; };
  function tone(f, at, len, vol, type = 'triangle', slide = 1) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * slide, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
  }
  function thud(at) {
    const n = ctx.createBuffer(1, ctx.sampleRate * .22, ctx.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = n; f.type = 'lowpass'; f.frequency.value = 620; g.gain.value = .5; s.connect(f).connect(g).connect(ctx.destination); s.start(ctx.currentTime + at);
  }
  window.Sound = {
    wake, get on() { return on; },
    toggle() { on = !on; try { localStorage.setItem('relique-sound', on ? 'on' : 'off'); } catch {} if (on) wake(); return on; },
    dig() { if (wake()) [0, .17, .36].forEach(thud); },
    // Rarer finds climb further up a pentatonic scale.
    find(tier) { if (wake()) [294, 330, 392, 440, 523, 587, 784].slice(0, tier + 2).forEach((f, i) => tone(f, .95 + i * .09, .5, .13)); },
    no() { if (wake()) tone(150, 0, .16, .14, 'square', .7); },
    miss() { if (wake()) tone(220, 0, .5, .14, 'triangle', .5); },
    tick() { if (wake()) tone(880, 0, .05, .06, 'square'); }
  };
})();
