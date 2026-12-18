/* =========================================================
   Effetti: suoni sintetizzati (WebAudio), coriandoli, neve
   ========================================================= */
(function () {
  /* ---------------- SUONI ---------------- */
  let ctx = null, master = null, muted = false;
  function ac() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, start, dur, type = 'sine', vol = 0.3, slideTo) {
    const c = ac(); const t = c.currentTime + start;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(start, dur, vol = 0.2, f1 = 800, f2 = 4000, q = 1) {
    const c = ac(); const t = c.currentTime + start;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate); const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = buf;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
    bp.frequency.setValueAtTime(f1, t); bp.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05);
  }
  function bell(freq, start, vol = 0.18) {
    tone(freq, start, 1.2, 'sine', vol);
    tone(freq * 2.01, start, 0.6, 'sine', vol * 0.4);
    tone(freq * 3.02, start, 0.3, 'triangle', vol * 0.15);
  }
  const N = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, E6: 1318.5, G6: 1568, G4: 392, C4: 261.63, E4: 329.63, A4: 440 };

  const SFX = {
    click() { if (muted) return; tone(900, 0, 0.08, 'triangle', 0.15, 1300); },
    pop() { if (muted) return; tone(500, 0, 0.12, 'sine', 0.25, 1200); },
    select() { if (muted) return; tone(660, 0, 0.1, 'triangle', 0.2); tone(990, 0.06, 0.12, 'triangle', 0.15); },
    correct() { if (muted) return; [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => bell(f, i * 0.08, 0.2)); },
    wrong() { if (muted) return; tone(220, 0, 0.25, 'sawtooth', 0.12, 150); tone(160, 0.22, 0.4, 'sawtooth', 0.12, 90); },
    whoosh() { if (muted) return; noise(0, 0.9, 0.25, 300, 3500, 0.8); },
    sparkle() { if (muted) return; [N.E6, N.G6, N.C6 * 2, N.G6, N.C6 * 2.5].forEach((f, i) => tone(f, i * 0.05, 0.25, 'sine', 0.06)); },
    tick() { if (muted) return; tone(1500, 0, 0.04, 'square', 0.04); },
    drumroll(d = 1.6) {
      if (muted) return;
      for (let i = 0; i < d * 22; i++) noise(i / 22, 0.06, 0.06 + i / (d * 22) * 0.12, 200, 300, 0.7);
    },
    fanfare() {
      if (muted) return;
      const m = [[N.G4, 0, .15], [N.C5, .15, .15], [N.E5, .3, .15], [N.G5, .45, .3], [N.E5, .75, .15], [N.G5, .9, .7]];
      m.forEach(([f, s, d]) => { tone(f, s, d + .1, 'square', 0.07); tone(f / 2, s, d + .1, 'triangle', 0.1); });
      [N.C6, N.E6, N.G6].forEach((f, i) => bell(f, 0.95 + i * 0.07, 0.1));
    },
    sad() { if (muted) return; [N.G4, 370, 349.2, 329.6].forEach((f, i) => tone(f, i * 0.35, 0.5, 'triangle', 0.15)); },
    jingle() {
      if (muted) return;
      // campanellini da slitta + arpeggio magico
      for (let i = 0; i < 16; i++) noise(i * 0.12, 0.08, 0.05, 6000, 9000, 4);
      [N.C5, N.E5, N.G5, N.C6, N.E6, N.G6].forEach((f, i) => bell(f, 0.1 + i * 0.12, 0.09));
    },
    countdown() { if (muted) return; tone(880, 0, 0.15, 'square', 0.08); },
    go() { if (muted) return; tone(1320, 0, 0.5, 'square', 0.08); bell(N.C6, 0, 0.15); }
  };

  /* ---------------- CORIANDOLI ---------------- */
  const confettiCanvas = () => document.getElementById('fx-confetti');
  let parts = [], running = false;
  const COLORS = ['#ff3b5c', '#ffd400', '#14a85a', '#1fa8ff', '#ff8a00', '#ff4f8b', '#7b5cff', '#ffffff'];
  function confetti(opts = {}) {
    const cv = confettiCanvas(); if (!cv) return;
    const n = opts.n || 180, x = opts.x ?? 0.5, y = opts.y ?? 0.45, spread = opts.spread || 1;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (6 + Math.random() * 14) * spread;
      parts.push({
        x: x * cv.width, y: y * cv.height, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 8,
        w: 8 + Math.random() * 10, h: 5 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
        c: (opts.colors || COLORS)[i % (opts.colors || COLORS).length], life: 0, max: 160 + Math.random() * 80,
        shape: Math.random() < .25 ? 'circle' : (Math.random() < .15 ? 'star' : 'rect')
      });
    }
    if (!running) { running = true; requestAnimationFrame(step); }
  }
  function rain(opts = {}) { // pioggia dall'alto
    const cv = confettiCanvas(); if (!cv) return;
    for (let i = 0; i < (opts.n || 200); i++) {
      parts.push({
        x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.6, vx: (Math.random() - .5) * 3, vy: 3 + Math.random() * 4,
        w: 8 + Math.random() * 10, h: 5 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
        c: (opts.colors || COLORS)[i % (opts.colors || COLORS).length], life: 0, max: 400, shape: Math.random() < .3 ? 'circle' : 'rect', soft: true
      });
    }
    if (!running) { running = true; requestAnimationFrame(step); }
  }
  function star(g, r) {
    g.beginPath();
    for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    g.closePath(); g.fill();
  }
  function step() {
    const cv = confettiCanvas(); const g = cv.getContext('2d');
    g.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(p => p.life < p.max && p.y < cv.height + 40);
    for (const p of parts) {
      p.life++;
      if (p.soft) { p.vx += Math.sin(p.life / 15) * .05; } else { p.vx *= .985; p.vy = p.vy * .985 + .38; }
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.min(1, (p.max - p.life) / 40);
      g.fillStyle = p.c;
      if (p.shape === 'circle') { g.beginPath(); g.arc(0, 0, p.h / 2, 0, 7); g.fill(); }
      else if (p.shape === 'star') star(g, p.w * .7);
      else { g.scale(1, Math.cos(p.life / 6)); g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
      g.restore();
    }
    if (parts.length) requestAnimationFrame(step); else { running = false; g.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------------- NEVE ---------------- */
  let flakes = [], snowOn = false;
  function snow(on) {
    snowOn = on;
    const cv = document.getElementById('fx-snow'); if (!cv) return;
    cv.style.opacity = on ? 1 : 0;
    if (on && !flakes.length) {
      for (let i = 0; i < 140; i++) flakes.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 3.5, s: .4 + Math.random() * 1.2, w: Math.random() * 6 });
      requestAnimationFrame(snowStep);
    }
  }
  function snowStep() {
    const cv = document.getElementById('fx-snow'); const g = cv.getContext('2d');
    g.clearRect(0, 0, cv.width, cv.height);
    g.fillStyle = 'rgba(255,255,255,.85)';
    for (const f of flakes) {
      f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .5;
      if (f.y > cv.height + 5) { f.y = -5; f.x = Math.random() * cv.width; }
      g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill();
    }
    if (snowOn) requestAnimationFrame(snowStep); else { flakes = []; g.clearRect(0, 0, cv.width, cv.height); }
  }

  window.FX = {
    sfx: SFX, confetti, rain, snow,
    unlock() { ac(); },
    get muted() { return muted; },
    toggleMute() { muted = !muted; return muted; }
  };
})();
