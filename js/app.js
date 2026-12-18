/* =========================================================
   App: palco, stato, navigazione, intro, mappa, video zio,
   rivelazione finale.
   ========================================================= */
(function () {
  const C = window.CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = 'befane-state-v1';
  const STEPS = ['intro', 'game1', 'game2', 'game3', 'zio', 'reveal', 'show'];

  /* ---------------- stato persistente ---------------- */
  const fresh = () => ({ progress: 0, g1: null, g2: null, g3: null, risultati: {} });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = fresh(); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  /* ---------------- palco 1920x1080 scalato ---------------- */
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    $('#stage').style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  /* ---------------- navigazione ---------------- */
  const SCREENS = {};
  let current = null;
  let timers = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  function go(name, opts = {}) {
    const run = () => {
      clearTimers();
      if (current && current.destroy) current.destroy();
      FX.snow(false);
      const root = $('#screen');
      root.innerHTML = '';
      root.className = 'screen-' + name;
      current = SCREENS[name](root, opts) || {};
      current.name = name;
    };
    if (opts.instant) run(); else wipe(run);
  }

  function wipe(mid) {
    const w = $('#wipe');
    w.className = 'in';
    FX.sfx.whoosh();
    setTimeout(() => {
      mid();
      w.className = 'out';
      setTimeout(() => { w.className = ''; }, 800);
    }, 700);
  }

  // chiude una tappa e torna alla mappa con il volo verso la successiva
  function complete(step, risultato) {
    const i = STEPS.indexOf(step);
    if (risultato !== undefined) S.risultati[step] = risultato;
    const before = S.progress;
    S.progress = Math.max(S.progress, i + 1);
    save();
    go('map', { arrive: S.progress > before });
  }

  /* ---------------- utilità ---------------- */
  function flagIT(w = 60) {
    return `<svg class="flag" width="${w}" height="${w * 2 / 3}" viewBox="0 0 3 2"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce2b37"/></svg>`;
  }
  function flagBR(w = 60) {
    return `<svg class="flag" width="${w}" height="${w * 0.7}" viewBox="0 0 20 14"><rect width="20" height="14" fill="#009c3b"/><path d="M10 1.7 18.3 7 10 12.3 1.7 7Z" fill="#ffdf00"/><circle cx="10" cy="7" r="3.5" fill="#002776"/><path d="M6.6 6.3 Q10 5.4 13.4 7.4" stroke="#fff" stroke-width=".55" fill="none"/></svg>`;
  }
  function stars(n) {
    return Array.from({ length: n }, () => {
      const s = 1 + Math.random() * 3;
      return `<i class="star" style="left:${Math.random() * 100}%;top:${Math.random() * 70}%;width:${s}px;height:${s}px;animation-delay:${Math.random() * 3}s"></i>`;
    }).join('');
  }

  /* ---------------- risultato di un gioco (overlay) ---------------- */
  function result({ win, titolo, punti, max, soglia, testo, onContinue, onRetry }) {
    const el = document.createElement('div');
    el.className = 'result ' + (win ? 'win' : 'lose');
    const pct = Math.round(punti / max * 100), spct = Math.round(soglia / max * 100);
    el.innerHTML = `
      <div class="result-card">
        <div class="result-emoji">${win ? '🏆' : '😅'}</div>
        <h2>${win ? 'Prova superata!' : 'Ci siete quasi…'}</h2>
        <div class="result-game">${titolo}</div>
        <div class="result-score"><b>${punti}</b><span>/ ${max}</span></div>
        <div class="result-bar"><i style="width:0%" data-w="${pct}%"></i><em style="left:${spct}%"><span>obiettivo ${soglia}</span></em></div>
        <p>${testo || (win ? 'Le Befane ripartono verso la prossima tappa! 🧹✨' : `Servono almeno ${soglia} punti per far ripartire la scopa!`)}</p>
        <div class="result-actions">
          ${win ? '<button class="btn btn-big btn-go" data-r="go">Riparti in volo 🧹</button>'
                : '<button class="btn btn-big btn-retry" data-r="retry">🔁 Riprova</button><button class="btn btn-ghost" data-r="go">Continua lo stesso →</button>'}
        </div>
      </div>`;
    $('#screen').appendChild(el);
    requestAnimationFrame(() => { el.classList.add('show'); setTimeout(() => $('.result-bar i', el).style.width = pct + '%', 400); });
    if (win) { FX.sfx.fanfare(); setTimeout(() => FX.confetti({ n: 260 }), 300); setTimeout(() => FX.rain({ n: 150 }), 900); }
    else FX.sfx.sad();
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-r]'); if (!b) return;
      FX.sfx.click();
      if (b.dataset.r === 'go') onContinue(); else { el.remove(); onRetry(); }
    });
    el.onKey = k => { if (k === 'Enter' || k === 'ArrowRight') { win ? onContinue() : null; } };
    return el;
  }

  /* =========================================================
     SPLASH
     ========================================================= */
  SCREENS.splash = root => {
    root.innerHTML = `
      <div class="splash">
        <div class="sky">${stars(90)}</div>
        <div class="splash-lights">${Array.from({ length: 26 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
        <div class="splash-title">
          <div class="kicker">Natale 2026 · Missione speciale</div>
          <h1>Il Giro del Mondo<br><span>delle 3 Befane</span></h1>
        </div>
        <div class="splash-befane">${Befane.trio()}</div>
        <div class="splash-cta">
          ${S.progress > 0
            ? `<button class="btn btn-big btn-go" data-s="resume">▶ Riprendi l'avventura</button><button class="btn btn-ghost" data-s="restart">Ricomincia da capo</button>`
            : `<button class="btn btn-big btn-go pulse" data-s="start">▶ Inizia!</button>`}
          <div class="hint">premi <kbd>F</kbd> per lo schermo intero · <kbd>H</kbd> per l'aiuto</div>
        </div>
      </div>`;
    FX.snow(true);
    const act = a => {
      FX.unlock(); FX.sfx.jingle();
      if (a === 'restart') { if (!confirm('Ricominciare da capo? Si perdono i punteggi.')) return; S = fresh(); save(); a = 'start'; }
      if (a === 'start') go('intro'); else go('map');
    };
    root.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) act(b.dataset.s); });
    return { onKey: k => { if (k === 'Enter' || k === ' ' || k === 'ArrowRight') act(S.progress > 0 ? 'resume' : 'start'); } };
  };

  /* =========================================================
     INTRO ("video" animato)
     ========================================================= */
  SCREENS.intro = root => {
    if (C.media.introVideo) {
      root.innerHTML = `<div class="video-full"><video src="${C.media.introVideo}" autoplay playsinline></video></div>`;
      const v = $('video', root);
      v.onended = () => complete('intro');
      return { onKey: k => { if (k === 'ArrowRight' || k === 'Enter') complete('intro'); if (k === ' ') v.paused ? v.play() : v.pause(); } };
    }
    const giochi = C.tappe.slice(1, 4);
    root.innerHTML = `
      <div class="intro">
        <div class="sky">${stars(140)}</div>
        <div class="aurora"></div>
        <div class="moon"></div>
        ${townSVG()}
        <div class="intro-befane">${Befane.trio()}</div>
        <div class="intro-text">
          <h1 class="it-title"></h1>
          <p class="it-sub"></p>
          <div class="intro-games">${giochi.map((g, i) => `<div class="ig" style="--c:${g.colore};--d:${i * 0.35}s"><span>${g.icona}</span><b>Prova ${i + 1}</b><small>${g.nome}</small></div>`).join('')}</div>
        </div>
        <div class="countdown"></div>
        <div class="skip-hint">→ avanti</div>
      </div>`;
    FX.snow(true);
    const I = $('.intro', root);
    let line = -1, finished = false;
    later(() => { I.classList.add('fly-in'); FX.sfx.jingle(); }, 300);

    function showLine(n) {
      clearTimers();
      line = n;
      if (n >= C.intro.length) return countdown();
      const L = C.intro[n];
      const box = $('.intro-text', I);
      box.classList.remove('show');
      setTimeout(() => {
        $('.it-title', I).textContent = L.t;
        $('.it-sub', I).textContent = L.s || '';
        box.classList.toggle('big', !!L.big);
        box.classList.toggle('with-games', !!L.giochi);
        box.classList.add('show');
        FX.sfx.sparkle();
        if (L.big) { FX.confetti({ n: 120, y: 0.3 }); }
      }, 350);
      later(() => showLine(n + 1), L.big ? 5500 : (L.giochi ? 6500 : 4600));
    }
    function countdown() {
      clearTimers();
      $('.intro-text', I).classList.remove('show');
      const cd = $('.countdown', I);
      const seq = ['3', '2', '1', 'VIA!'];
      seq.forEach((s, i) => later(() => {
        cd.innerHTML = `<span class="${s === 'VIA!' ? 'via' : ''}">${s}</span>`;
        s === 'VIA!' ? FX.sfx.go() : FX.sfx.countdown();
        if (s === 'VIA!') { I.classList.add('leave'); FX.confetti({ n: 200 }); FX.sfx.whoosh(); }
      }, i * 1000));
      later(() => { finished = true; complete('intro'); }, seq.length * 1000 + 1400);
    }
    later(() => showLine(0), 2200);
    return {
      onKey: k => {
        if (finished) return;
        if (k === 'ArrowRight' || k === 'Enter' || k === ' ') {
          if (line >= C.intro.length) return;
          showLine(line + 1);
        }
      }
    };
  };

  function townSVG() {
    const houses = [
      [80, 120, '#ff4f8b'], [210, 90, '#ffcf33'], [330, 140, '#1fa8ff'], [470, 100, '#ff8a00'], [1380, 110, '#7b5cff'],
      [1500, 150, '#14a85a'], [1640, 95, '#ff3b5c'], [1760, 130, '#ffcf33']
    ];
    return `<svg class="town" viewBox="0 0 1920 360" preserveAspectRatio="none">
      <defs><linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f3ff"/><stop offset="1" stop-color="#b8cdf0"/></linearGradient>
      <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d7e4fa"/></linearGradient></defs>
      <path d="M0 200 C300 120 600 200 900 160 C1200 120 1500 210 1920 150 L1920 360 L0 360Z" fill="url(#hill1)" opacity=".8"/>
      ${houses.map(([x, h, c]) => `
        <g transform="translate(${x} ${300 - h})">
          <rect width="90" height="${h}" fill="${c}" rx="4"/>
          <path d="M-10 4 L45 -40 L100 4Z" fill="#fff"/><path d="M-10 4 L45 -40 L100 4" fill="none" stroke="#d7e4fa" stroke-width="4"/>
          <rect x="16" y="22" width="20" height="22" rx="3" fill="#fff2a8" class="win"/>
          <rect x="54" y="22" width="20" height="22" rx="3" fill="#fff2a8" class="win" style="animation-delay:1.3s"/>
          ${h > 110 ? `<rect x="35" y="${h - 40}" width="20" height="40" rx="8" fill="#7a3b1d"/>` : ''}
        </g>`).join('')}
      <g transform="translate(900 40)">
        <rect x="0" y="40" width="70" height="230" fill="#f3e3c3" rx="3"/>
        <rect x="-6" y="34" width="82" height="12" fill="#fff"/>
        <rect x="8" y="70" width="54" height="40" fill="#8bb4ff" opacity=".5"/>
        <circle cx="35" cy="140" r="18" fill="#fff8d0" stroke="#d6b98a" stroke-width="4"/>
        <path d="M35 140 l0 -12 M35 140 l9 4" stroke="#7a3b1d" stroke-width="3" stroke-linecap="round"/>
        <rect x="10" y="190" width="18" height="30" rx="9" fill="#fff2a8" class="win"/><rect x="42" y="190" width="18" height="30" rx="9" fill="#fff2a8" class="win"/>
        <path d="M2 40 L35 -50 L68 40Z" fill="#e6d2a8"/><path d="M35 -50 L35 -70" stroke="#ffd400" stroke-width="4"/>
        <circle cx="35" cy="-74" r="6" fill="#ffd400"/>
      </g>
      <path d="M0 290 C400 250 700 300 1000 280 C1300 260 1600 300 1920 270 L1920 360 L0 360Z" fill="url(#hill2)"/>
      ${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${120 + i * 210} ${275 + (i % 2) * 12})"><path d="M0 0 L18 -50 L36 0Z" fill="#1f8a55"/><path d="M4 -18 L18 -62 L32 -18Z" fill="#26a866"/><circle cx="18" cy="-66" r="4" fill="#ffd400"/></g>`).join('')}
    </svg>`;
  }

  /* =========================================================
     MAPPA DEL MONDO
     ========================================================= */
  const W = window.WORLD;
  const my = lat => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180));
  const Y0 = my(W.LATMAX), Y1 = my(W.LATMIN);
  function proj(lon, lat) { return [(lon + 180) / 360 * W.W, (Y0 - my(lat)) / (Y0 - Y1) * W.H]; }

  const PASTELS = ['#ffd6e7', '#ffeaa3', '#c6f1d3', '#cfe5ff', '#e4d8ff', '#ffd9b5', '#c9f3ee', '#fff0bd', '#ffc9d6', '#d8f0b8'];
  function countryPaths(cls = '') {
    return W.countries.map((c, i) =>
      `<path class="country ${cls}" id="c-${c.id}" d="${c.d}" fill="${PASTELS[(i * 7 + (c.id ? +c.id : 3)) % PASTELS.length]}"/>`).join('');
  }

  function curve(a, b) {
    const [x1, y1] = a, [x2, y2] = b;
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    const cx = (x1 + x2) / 2 + dy * 0.18, cy = (y1 + y2) / 2 - Math.min(260, len * 0.32);
    const pt = t => [(1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2, (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2];
    return { d: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, pt };
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const LABELPOS = { intro: 'l', game1: 'r', game2: 'b', game3: 'l', zio: 'l' };

  SCREENS.map = (root, opts = {}) => {
    const p = S.progress;
    const T = C.tappe;
    const pts = T.map(t => proj(t.lon, t.lat));
    const dest = proj(C.destinazione.lon, C.destinazione.lat);
    const loc = Math.min(Math.max(p, 0), T.length - 1);
    const revealed = p >= 6;

    root.innerHTML = `
      <div class="map-screen ${revealed ? 'revealed' : ''}">
        <svg id="world" viewBox="0 -40 2000 1125" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ocean" cx="50%" cy="45%" r="75%">
              <stop offset="0" stop-color="#3fb3ff"/><stop offset=".55" stop-color="#1a78e0"/><stop offset="1" stop-color="#0c3d9a"/>
            </radialGradient>
            <filter id="landShadow" x="-5%" y="-5%" width="110%" height="110%">
              <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#062a6b" flood-opacity=".45"/>
            </filter>
            <pattern id="waves" width="120" height="70" patternUnits="userSpaceOnUse">
              <path d="M10 20 q10 -8 20 0 t20 0" fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M70 55 q10 -8 20 0 t20 0" fill="none" stroke="#ffffff" stroke-opacity=".16" stroke-width="2.5" stroke-linecap="round"/>
            </pattern>
          </defs>
          <rect x="-500" y="-500" width="3000" height="2200" fill="url(#ocean)"/>
          <rect x="-500" y="-500" width="3000" height="2200" fill="url(#waves)"/>
          <g class="graticule">
            ${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 2000 / 12}" y1="-40" x2="${i * 2000 / 12}" y2="1085"/>`).join('')}
            ${[-40, -20, 0, 20, 40, 60, 80].map(l => { const y = proj(0, l)[1]; return `<line x1="0" y1="${y}" x2="2000" y2="${y}" class="${l === 0 ? 'eq' : ''}"/>`; }).join('')}
          </g>
          <g class="lands" filter="url(#landShadow)">${countryPaths()}</g>
          <g class="deco">
            <text x="420" y="560" class="sea-emoji">🐋</text>
            <text x="1680" y="640" class="sea-emoji s2">⛵</text>
            <text x="250" y="300" class="sea-emoji s3">⛵</text>
            <text x="1150" y="920" class="sea-emoji s2">🐬</text>
            <text x="1900" y="350" class="sea-emoji">🐙</text>
          </g>
          <g class="island" transform="translate(${pts[4][0]} ${pts[4][1]})">
            <ellipse rx="44" ry="16" fill="#ffe7a3" stroke="#fff" stroke-width="4"/>
            <text y="-6" text-anchor="middle" font-size="44">🌴</text>
          </g>
          <g class="routes">
            ${pts.slice(1).map((b, i) => `<path class="route ${i + 1 < loc || (i + 1 === loc && !opts.arrive) ? 'done' : 'future'}" data-leg="${i + 1}" d="${curve(pts[i], b).d}"/>`).join('')}
            <path class="route final" id="route-final" d="${curve(pts[4], dest).d}"/>
          </g>
        </svg>
        <div class="map-layer" id="map-layer"></div>

        <header class="map-head">
          <div class="map-title">🧹 ${C.titolo}</div>
          <div class="map-steps">${['Intro', '🎵', '🎄', '🏘️', '📼', '🎁'].map((s, i) => `<span class="${p > i ? 'ok' : (p === i ? 'now' : '')}">${p > i ? '✓' : s}</span>`).join('<i></i>')}</div>
        </header>

        <div class="mystery ${p >= 6 ? 'gone' : ''}">
          <div class="gift">🎁</div>
          <div><small>Destinazione finale</small><b>? ? ?</b></div>
        </div>
        <div class="compass">${compassSVG()}</div>
        <div class="map-cta"></div>
      </div>`;
    FX.snow(true);

    /* ---- viewBox / overlay ---- */
    const svg = $('#world', root), layer = $('#map-layer', root);
    let vb = { x: 0, y: -40, w: 2000, h: 1125 };
    const setVB = v => { vb = v; svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`); placeAll(); };
    const toStage = ([x, y]) => [(x - vb.x) / vb.w * 1920, (y - vb.y) / vb.h * 1080];

    // pin
    layer.innerHTML = T.map((t, i) => {
      const done = p > i, isGame = i >= 1;
      const st = done ? 'done' : (i === loc ? 'now' : 'locked');
      const r = S.risultati[t.id];
      return `<div class="pin pin-${st}" data-i="${i}" style="--c:${t.colore || '#ff3b5c'}">
        <div class="pin-dot"><span>${done && isGame ? '✓' : t.icona}</span></div>
        <div class="pin-label pos-${LABELPOS[t.id]}">
          <b>${i === 0 ? 'Partenza' : 'Tappa ' + i}</b>
          <span>${t.nome}</span>
          <small>📍 ${t.luogo}${r && r.punti !== undefined ? ` · ⭐ ${r.punti}/${r.max}` : ''}</small>
        </div>
      </div>`;
    }).join('') + `
      <div class="pin pin-dest ${revealed ? 'show' : ''}"><div class="pin-dot"><span>${flagBR(46)}</span></div></div>
      <div class="map-befane">${Befane.trio({ cls: 'small' })}</div>`;

    const befEl = $('.map-befane', layer);
    let befPos = revealed ? dest : pts[opts.arrive ? Math.max(loc - 1, 0) : loc];
    function placeAll() {
      $$('.pin[data-i]', layer).forEach(el => {
        const [x, y] = toStage(pts[+el.dataset.i]); el.style.left = x + 'px'; el.style.top = y + 'px';
      });
      const pd = $('.pin-dest', layer); const [dx, dy] = toStage(dest); pd.style.left = dx + 'px'; pd.style.top = dy + 'px';
      const [bx, by] = toStage(befPos);
      befEl.style.left = bx + 'px'; befEl.style.top = Math.max(by - 100, 190) + 'px';
    }
    placeAll();

    if (revealed) {
      svg.querySelector('#c-' + C.destinazione.paeseId).classList.add('brasil');
      setVB(zoomBox(dest, 1.0));
      svg.classList.add('zoomed');
      $('#route-final', svg).classList.add('done');
    }

    /* ---- volo animato ---- */
    function fly(from, to, dur, onDone, follow) {
      const c = curve(from, to);
      const leg = svg.querySelector(`.route[data-leg="${opts.legIndex}"]`);
      befEl.classList.toggle('to-left', to[0] < from[0]);
      befEl.classList.add('flying');
      FX.sfx.whoosh();
      const t0 = performance.now();
      const pathEl = follow || leg;
      let L = 0;
      if (pathEl) { L = pathEl.getTotalLength(); pathEl.classList.remove('future'); pathEl.classList.add('drawing'); pathEl.style.strokeDasharray = L; pathEl.style.strokeDashoffset = L; }
      function frame(now) {
        const k = Math.min(1, (now - t0) / dur), e = ease(k);
        befPos = c.pt(e); placeAll();
        if (pathEl) pathEl.style.strokeDashoffset = L * (1 - e);
        if (k < 1) requestAnimationFrame(frame);
        else {
          befEl.classList.remove('flying');
          if (pathEl) { pathEl.classList.remove('drawing'); pathEl.classList.add('done'); pathEl.style.strokeDasharray = ''; pathEl.style.strokeDashoffset = ''; }
          onDone && onDone();
        }
      }
      requestAnimationFrame(frame);
    }

    /* ---- pulsante principale ---- */
    const cta = $('.map-cta', root);
    const CTA = [
      ['▶ Inizia l\'avventura', () => go('intro')],
      [`▶ Tappa 1 · ${T[1].nome}`, () => go('game1')],
      [`▶ Tappa 2 · ${T[2].nome}`, () => go('game2')],
      [`▶ Tappa 3 · ${T[3].nome}`, () => go('game3')],
      [`▶ Tappa 4 · ${T[4].nome}`, () => go('zio')],
      ['🎁 Scopri la destinazione!', () => reveal()],
      ['▶ Guarda il regalo', () => go('show')]
    ];
    let ctaAction = null;
    function showCTA() {
      const [label, fn] = CTA[Math.min(p, 6)];
      cta.innerHTML = `<button class="btn btn-big btn-go pulse">${label}</button>`;
      cta.classList.add('show');
      ctaAction = () => { if (!ctaAction) return; ctaAction = null; FX.sfx.click(); fn(); };
      $('button', cta).onclick = () => ctaAction && ctaAction();
      $$('.pin-now', layer).forEach(el => el.classList.add('bounce'));
    }

    if (opts.arrive && p >= 1 && p <= 4) {
      opts.legIndex = loc;
      later(() => fly(pts[loc - 1], pts[loc], 3600, () => {
        FX.sfx.correct(); FX.confetti({ n: 80, x: toStage(pts[loc])[0] / 1920, y: toStage(pts[loc])[1] / 1080 });
        later(showCTA, 500);
      }), 900);
    } else later(showCTA, 600);

    /* ---- RIVELAZIONE FINALE ---- */
    function reveal() {
      cta.classList.remove('show');
      const m = $('.mystery', root);
      m.classList.add('center');
      FX.sfx.drumroll(2.4);
      later(() => m.classList.add('shake'), 700);
      later(() => {
        m.classList.add('burst'); FX.sfx.fanfare();
        FX.confetti({ n: 300, colors: ['#ffdf00', '#009c3b', '#002776', '#ffffff'] });
      }, 3000);
      later(() => {
        m.classList.add('gone');
        fly(pts[4], dest, 4200, () => {
          const br = svg.querySelector('#c-' + C.destinazione.paeseId);
          br.classList.add('brasil');
          $('.pin-dest', layer).classList.add('show');
          animateVB(vb, zoomBox(dest, 1.0), 2600, () => {
            svg.classList.add('zoomed');
            root.querySelector('.map-screen').classList.add('revealed');
            bigReveal();
          });
        }, $('#route-final', svg));
      }, 3800);
    }
    function zoomBox(c, k) {
      const w = 760 * k, h = w * 1125 / 2000;
      return { x: c[0] - 40 - w * 0.5, y: c[1] - 70 - h * 0.5, w, h };
    }
    function animateVB(a, b, dur, done) {
      const t0 = performance.now();
      (function f(now) {
        const k = ease(Math.min(1, (now - t0) / dur));
        setVB({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: a.w + (b.w - a.w) * k, h: a.h + (b.h - a.h) * k });
        if (k < 1) requestAnimationFrame(f); else done && done();
      })(t0);
    }
    function bigReveal() {
      S.progress = 6; save();
      const o = document.createElement('div');
      o.className = 'big-reveal';
      o.innerHTML = `
        <div class="br-rays"></div>
        <div class="br-card">
          <div class="br-flags">${flagIT(110)}<span>✈️</span>${flagBR(110)}</div>
          <div class="br-kicker">Quest'anno la scopa resta in garage…</div>
          <h1>si vola in<br><span>BRASILE!</span></h1>
          <button class="btn btn-big btn-go pulse">▶ Scopri il regalo</button>
        </div>`;
      root.appendChild(o);
      requestAnimationFrame(() => o.classList.add('show'));
      FX.sfx.fanfare();
      FX.confetti({ n: 320, colors: ['#ffdf00', '#009c3b', '#002776', '#ffffff', '#ff3b5c'] });
      later(() => FX.rain({ n: 260, colors: ['#ffdf00', '#009c3b', '#1fa8ff', '#ffffff'] }), 700);
      later(() => FX.confetti({ n: 200, x: .2, y: .6 }), 1600);
      later(() => FX.confetti({ n: 200, x: .8, y: .6 }), 2200);
      ctaAction = () => { ctaAction = null; go('show'); };
      $('button', o).onclick = () => ctaAction && ctaAction();
    }

    return { onKey: k => { if ((k === 'Enter' || k === ' ' || k === 'ArrowRight') && ctaAction) ctaAction(); } };
  };

  function compassSVG() {
    return `<svg viewBox="-60 -60 120 120" width="130" height="130">
      <circle r="54" fill="#fff8e6" stroke="#ffcf33" stroke-width="6"/>
      <circle r="44" fill="none" stroke="#f0d9a8" stroke-width="2" stroke-dasharray="4 4"/>
      <path d="M0 -46 L9 0 L0 46 L-9 0Z" fill="#ff3b5c"/><path d="M0 -46 L9 0 L-9 0Z" fill="#c4163a"/>
      <path d="M-46 0 L0 9 L46 0 L0 -9Z" fill="#1fa8ff"/><path d="M-46 0 L0 -9 L46 0Z" fill="#0b6fbd"/>
      <circle r="6" fill="#ffcf33"/>
      <text y="-30" text-anchor="middle" font-size="13" font-weight="800" fill="#7a3b1d" font-family="Baloo 2">N</text>
    </svg>`;
  }

  /* =========================================================
     VIDEO DELLO ZIO
     ========================================================= */
  SCREENS.zio = root => {
    root.innerHTML = `
      <div class="zio">
        <div class="sky">${stars(80)}</div>
        <h1 class="zio-title"><span>📡</span> Messaggio segreto in arrivo…</h1>
        <div class="tv">
          <div class="tv-antenna"><i></i><i></i></div>
          <div class="tv-body">
            <div class="tv-screen">
              <canvas class="static" width="320" height="180"></canvas>
              <video src="${C.media.zioVideo}" playsinline preload="auto"></video>
              <div class="tv-overlay"><button class="btn btn-big btn-go pulse">▶ Play</button></div>
              <div class="tv-missing hidden">
                <b>📼 Il video dello zio non è ancora qui!</b>
                <span>Salvalo come <code>${C.media.zioVideo}</code> e ricarica la pagina.</span>
              </div>
            </div>
            <div class="tv-side"><i></i><i></i><span></span><span></span><span></span></div>
          </div>
        </div>
        <div class="zio-next"><button class="btn btn-big btn-go">Continua il viaggio 🧹</button></div>
      </div>`;
    const v = $('video', root), ov = $('.tv-overlay', root), next = $('.zio-next', root);
    // effetto "neve" tv
    const cv = $('.static', root), g = cv.getContext('2d');
    let staticOn = true;
    (function noise() {
      if (!staticOn) return;
      const img = g.createImageData(320, 180);
      for (let i = 0; i < img.data.length; i += 4) { const c = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = c; img.data[i + 3] = 255; }
      g.putImageData(img, 0, 0); requestAnimationFrame(noise);
    })();
    let missing = false;
    v.onerror = () => { missing = true; $('.tv-missing', root).classList.remove('hidden'); ov.classList.add('hidden'); next.classList.add('show'); };
    const play = () => {
      if (missing) return;
      FX.sfx.click(); ov.classList.add('hidden'); staticOn = false; cv.classList.add('off');
      v.classList.add('on'); v.play();
    };
    $('button', ov).onclick = play;
    v.onended = () => { next.classList.add('show'); FX.sfx.sparkle(); };
    v.onclick = () => v.paused ? v.play() : v.pause();
    $('button', next).onclick = () => complete('zio');
    return {
      onKey: k => {
        if (k === ' ') { if (!v.classList.contains('on')) play(); else v.paused ? v.play() : v.pause(); }
        if (k === 'Enter' && !v.classList.contains('on')) play();
        if (k === 'ArrowRight' && next.classList.contains('show')) complete('zio');
      },
      destroy() { staticOn = false; v.pause(); }
    };
  };

  /* =========================================================
     AIUTO PRESENTATORE
     ========================================================= */
  function help(open) {
    const h = $('#help');
    if (open === undefined) open = h.classList.contains('hidden');
    if (!open) { h.classList.add('hidden'); return; }
    const jumps = [
      ['Schermata iniziale', 'splash', null], ['Intro', 'intro', 0], ['Mappa', 'map', null],
      ['Gioco 1 · Canzoni', 'game1', 1], ['Gioco 2 · Trivial', 'game2', 2], ['Gioco 3 · Mercatini', 'game3', 3],
      ['Video zio', 'zio', 4], ['Rivelazione (mappa)', 'map', 5], ['Presentazione', 'show', 6]
    ];
    h.innerHTML = `<div class="help-card">
      <h2>🎛️ Comandi del presentatore</h2>
      <div class="help-cols">
        <ul>
          <li><kbd>→</kbd> <kbd>Invio</kbd> avanti / conferma</li>
          <li><kbd>Spazio</kbd> play / pausa</li>
          <li><kbd>F</kbd> schermo intero</li>
          <li><kbd>M</kbd> effetti sonori on/off</li>
          <li><kbd>H</kbd> apri/chiudi questo pannello</li>
          <li><b>Canzoni:</b> <kbd>Spazio</kbd> ascolta · <kbd>R</kbd> rivela · <kbd>T</kbd> titolo · <kbd>A</kbd> artista</li>
          <li><b>Trivial:</b> <kbd>A</kbd><kbd>B</kbd><kbd>C</kbd><kbd>D</kbd> risposta</li>
          <li><b>Mercatini:</b> clicca città + cartolina (o trascina) · <kbd>V</kbd> verifica</li>
          <li><b>Presentazione:</b> <kbd>←</kbd><kbd>→</kbd> slide · <kbd>Spazio</kbd> pausa</li>
        </ul>
        <div class="help-jumps">
          <b>Salta a…</b>
          ${jumps.map((j, i) => `<button class="btn btn-small" data-j="${i}">${j[0]}</button>`).join('')}
          <button class="btn btn-small btn-danger" data-j="reset">🗑️ Azzera tutto</button>
        </div>
      </div>
      <button class="btn btn-ghost" data-j="close">Chiudi</button>
    </div>`;
    h.classList.remove('hidden');
    h.onclick = e => {
      const b = e.target.closest('[data-j]');
      if (!b) { if (e.target === h) help(false); return; }
      const j = b.dataset.j;
      if (j === 'close') return help(false);
      if (j === 'reset') {
        if (confirm('Azzerare tutti i progressi e i punteggi?')) { S = fresh(); save(); help(false); go('splash'); }
        return;
      }
      const [, scr, prog] = jumps[+j];
      if (prog !== null) { S.progress = prog; save(); }
      help(false); go(scr);
    };
  }

  /* =========================================================
     AVVIO
     ========================================================= */
  function boot() {
    fit(); addEventListener('resize', fit);
    document.addEventListener('keydown', e => {
      if (e.target.matches('input, textarea')) return;
      const k = e.key;
      if (k === 'f' || k === 'F') { toggleFull(); return; }
      if (k === 'h' || k === 'H' || k === '?') { help(); return; }
      if (k === 'Escape') { help(false); }
      if (k === 'm' || k === 'M') { mute(); return; }
      if (!$('#help').classList.contains('hidden')) return;
      const res = $('.result.show');
      if (res && res.onKey) { if (k === ' ') e.preventDefault(); res.onKey(k); return; }
      if (current && current.onKey) {
        if (k === ' ' || k.startsWith('Arrow')) e.preventDefault();
        current.onKey(k, e);
      }
    });
    $('#host-bar').addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'full') toggleFull();
      if (b.dataset.act === 'mute') mute();
      if (b.dataset.act === 'help') help();
    });
    document.addEventListener('pointerdown', () => FX.unlock(), { once: true });
    // index.html#map/3 apre direttamente una schermata (con avanzamento opzionale)
    const [h, prog, slide] = location.hash.slice(1).split('/');
    if (h && SCREENS[h]) {
      if (prog !== undefined) { S.progress = +prog; save(); }
      go(h, { instant: true, arrive: prog !== undefined && h === 'map', slide: +slide || 0 });
    } else go('splash', { instant: true });
  }
  function toggleFull() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen();
  }
  function mute() { const m = FX.toggleMute(); $('[data-act="mute"]').textContent = m ? '🔇' : '🔊'; }

  window.App = {
    boot, go, complete, result, later, clearTimers, save, flagIT, flagBR, stars, proj, curve, countryPaths,
    SCREENS, get S() { return S; }, $, $$
  };
})();
