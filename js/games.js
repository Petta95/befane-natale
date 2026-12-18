/* =========================================================
   I tre giochi
   ========================================================= */
(function () {
  const C = window.CONFIG, A = window.App, $ = A.$, $$ = A.$$;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const floaters = (chars, n) => Array.from({ length: n }, (_, i) =>
    `<i style="left:${(i * 97) % 100}%;animation-delay:${-(i * 1.7) % 14}s;animation-duration:${12 + (i % 5) * 2}s;font-size:${28 + (i % 4) * 14}px">${chars[i % chars.length]}</i>`).join('');

  /* =========================================================
     GIOCO 1 — GUESS THE XMAS TRACK
     ========================================================= */
  A.SCREENS.game1 = root => {
    const G = C.game1, N = G.brani.length, MAX = N * 2;
    const blank = () => ({ i: 0, pts: G.brani.map(() => [0, 0]), rev: G.brani.map(() => false) });
    let st = A.S.g1 || blank();
    const persist = () => { A.S.g1 = st; A.save(); };
    const audios = G.brani.map(b => { const a = new Audio(); a.preload = 'auto'; a.src = encodeURI(b.file); return a; });
    const fmt = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
    let missT = null;
    function missing(b) {
      const m = $('.g1-missing', root); if (!m) return;
      m.innerHTML = `🎵 Manca il brano: salvalo come <code>${esc(b.file)}</code>`;
      m.classList.remove('hidden'); clearTimeout(missT); missT = setTimeout(() => m.classList.add('hidden'), 6000);
    }
    let playing = null, raf = null;

    root.innerHTML = `
      <div class="game g1">
        <div class="floaters">${floaters(['🎵', '🎶', '❄️', '🎼', '⭐'], 18)}</div>
        <header class="g-head">
          <div class="g-badge" style="--c:#ff4f8b">🎵 Prova 1</div>
          <h1>Guess the <span>Xmas Track</span></h1>
          <div class="g-rules">1 punto per il <b>titolo</b> · 1 punto per l'<b>artista</b> · obiettivo <b>${G.sogliaVittoria} / ${MAX}</b></div>
        </header>
        <div class="g1-main">
          <section class="g1-player">
            <div class="g1-counter">Brano <b class="n"></b> <span>di ${N}</span></div>
            <div class="record-wrap">
              <svg class="ring" viewBox="0 0 220 220"><circle cx="110" cy="110" r="104" class="ring-bg"/><circle cx="110" cy="110" r="104" class="ring-fg" pathLength="100"/></svg>
              <div class="record"><div class="grooves"></div><div class="record-label"><span class="lbl">?</span></div></div>
              <div class="secs"></div>
            </div>
            <div class="g1-eq">${Array.from({ length: 28 }, (_, i) => `<i style="--d:${(i * 0.13) % 0.9}s;--h:${30 + (i * 37) % 70}%"></i>`).join('')}</div>
            <div class="g1-card"><div class="flip">
              <div class="face front"><span>🎁</span> Chi canta? Come si intitola?</div>
              <div class="face back"><div class="t"></div><div class="a"></div><div class="nota"></div></div>
            </div></div>
            <div class="g1-controls"></div>
            <div class="g1-missing hidden"></div>
          </section>
          <aside class="g1-board">
            <h3>🏆 Tabellone</h3>
            <ol class="board"></ol>
            <div class="total"><span>Punti</span><b class="tot"></b><small>/ ${MAX}</small></div>
            <div class="total-bar"><i></i><em style="left:${G.sogliaVittoria / MAX * 100}%"><span>${G.sogliaVittoria}</span></em></div>
          </aside>
        </div>
      </div>`;

    const total = () => st.pts.reduce((s, [t, a]) => s + t + a, 0);

    // Il brano suona per intero: lo ferma chi conduce (pulsante Stop o barra spaziatrice)
    function playBtn() {
      root.querySelectorAll('[data-a="play"]').forEach(x => { x.textContent = playing ? '⏹ Stop' : '▶ Ascolta'; });
    }
    function stop() {
      cancelAnimationFrame(raf);
      if (playing) { playing.pause(); playing.onended = null; }
      playing = null;
      $('.g1', root).classList.remove('playing');
      $('.secs', root).textContent = '';
      $('.ring-fg', root).style.strokeDashoffset = 100;
      playBtn();
    }
    function play(restart) {
      const b = G.brani[st.i], a = audios[st.i];
      if (playing && playing !== a) stop();
      if (restart || a.ended || a.currentTime < (b.start || 0)) a.currentTime = b.start || 0;
      a.volume = 1;
      a.onerror = () => { stop(); missing(b); };
      a.onended = () => { stop(); a.currentTime = b.start || 0; FX.sfx.tick(); };
      a.play().catch(() => { if (a.error) { stop(); missing(b); } });
      playing = a;
      $('.g1', root).classList.add('playing');
      playBtn();
      cancelAnimationFrame(raf);
      (function ring() {
        if (playing !== a) return;
        const d = a.duration, t = a.currentTime;
        $('.ring-fg', root).style.strokeDashoffset = isFinite(d) && d > 0 ? 100 - (t / d) * 100 : 100;
        $('.secs', root).textContent = fmt(t);
        raf = requestAnimationFrame(ring);
      })();
    }
    const togglePlay = () => playing ? stop() : play(false);
    function reveal() {
      if (st.rev[st.i]) return;
      st.rev[st.i] = true; persist();
      if (!playing) FX.sfx.drumroll(1);
      setTimeout(() => { FX.sfx.sparkle(); render(); }, 900);
      $('.flip', root).classList.add('spin');
    }
    function toggle(k) {
      if (!st.rev[st.i]) return;
      st.pts[st.i][k] ^= 1; persist();
      if (st.pts[st.i][k]) { FX.sfx.correct(); FX.confetti({ n: 70, x: 0.33, y: 0.62 }); } else FX.sfx.click();
      render();
    }
    function next() {
      stop();
      if (st.i < N - 1) { st.i++; persist(); FX.sfx.whoosh(); render(); }
      else finish();
    }
    function finish() {
      const p = total(), win = p >= G.sogliaVittoria;
      A.result({
        win, titolo: '🎵 Guess the Xmas Track', punti: p, max: MAX, soglia: G.sogliaVittoria,
        onContinue: () => A.complete('game1', { punti: p, max: MAX }),
        onRetry: () => { st = blank(); persist(); render(); }
      });
    }

    let shownI = -1;
    function render() {
      const b = G.brani[st.i], rev = st.rev[st.i];
      $('.n', root).textContent = st.i + 1;
      $('.lbl', root).textContent = rev ? b.emoji : '?';
      $('.record-label', root).classList.toggle('rev', rev);
      const fl = $('.flip', root);
      if (shownI !== st.i) {
        // cambio brano: la carta si gira subito, senza animazione, così il brano seguente non si intravede
        fl.style.transition = 'none';
        fl.classList.remove('spin');
        fl.classList.toggle('show', rev);
        void fl.offsetWidth;
        fl.style.transition = '';
        shownI = st.i;
      } else fl.classList.toggle('show', rev);
      $('.back .t', root).textContent = rev ? b.titolo : '';
      $('.back .a', root).textContent = rev ? b.artista : '';
      $('.back .nota', root).textContent = rev && b.nota ? '(' + b.nota + ')' : '';
      const [t, a] = st.pts[st.i];
      $('.g1-controls', root).innerHTML = rev ? `
          <button class="btn btn-toggle ${t ? 'on' : ''}" data-a="t">${t ? '✅' : '⬜'} Titolo <small>+1</small></button>
          <button class="btn btn-toggle ${a ? 'on' : ''}" data-a="a">${a ? '✅' : '⬜'} Artista <small>+1</small></button>
          <button class="btn btn-soft" data-a="play">${playing ? '⏹ Stop' : '▶ Ascolta'}</button>
          <button class="btn btn-go" data-a="next">${st.i < N - 1 ? 'Prossimo brano →' : '🏁 Risultato'}</button>`
        : `
          <button class="btn btn-big btn-play" data-a="play">${playing ? '⏹ Stop' : '▶ Ascolta'}</button>
          <button class="btn btn-soft" data-a="restart">⏮ Da capo</button>
          <button class="btn btn-reveal" data-a="rev">👀 Rivela</button>`;
      $('.board', root).innerHTML = G.brani.map((x, i) => {
        const r = st.rev[i], [tt, aa] = st.pts[i];
        return `<li class="${i === st.i ? 'cur' : ''} ${r ? 'rev' : ''}" data-i="${i}">
          <span class="num">${i + 1}</span>
          <span class="what">${r ? `<b>${esc(x.titolo)}</b><small>${esc(x.artista)}</small>` : '<em>? ? ?</em>'}</span>
          <span class="pt ${tt ? 'on' : ''}">T</span><span class="pt ${aa ? 'on' : ''}">A</span>
        </li>`;
      }).join('');
      const tot = total();
      $('.tot', root).textContent = tot;
      $('.total-bar i', root).style.width = (tot / MAX * 100) + '%';
      $('.total-bar', root).classList.toggle('reached', tot >= G.sogliaVittoria);
    }

    root.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (b) {
        const a = b.dataset.a;
        if (a === 'play') togglePlay();
        if (a === 'restart') play(true);
        if (a === 'rev') reveal();
        if (a === 't') toggle(0);
        if (a === 'a') toggle(1);
        if (a === 'next') next();
        return;
      }
      const li = e.target.closest('.board li');
      if (li) { stop(); st.i = +li.dataset.i; persist(); FX.sfx.click(); render(); }
    });
    render();
    return {
      onKey: k => {
        const kk = k.toLowerCase();
        if (k === ' ') togglePlay();
        if (kk === 'r') reveal();
        if (kk === 't') toggle(0);
        if (kk === 'a') toggle(1);
        if (k === 'ArrowRight' || k === 'Enter') { st.rev[st.i] ? next() : reveal(); }
        if (k === 'ArrowLeft' && st.i > 0) { stop(); st.i--; persist(); render(); }
      },
      destroy: stop
    };
  };

  /* =========================================================
     GIOCO 2 — TRIVIAL NATALIZIO
     ========================================================= */
  A.SCREENS.game2 = root => {
    const G = C.game2, Q = G.domande, N = Q.length;
    const blank = () => ({ i: 0, ans: Q.map(() => null) });
    let st = A.S.g2 || blank();
    const persist = () => { A.S.g2 = st; A.save(); };
    const L = ['A', 'B', 'C', 'D'];
    let raf = null, busy = false, lastTick = -1;

    root.innerHTML = `
      <div class="game g2">
        <div class="floaters">${floaters(['🎄', '❓', '⭐', '🍪', '🎅', '❄️'], 18)}</div>
        <header class="g-head">
          <div class="g-badge" style="--c:#1fa8ff">🎄 Prova 2</div>
          <h1>Trivial <span>Natalizio</span></h1>
          <div class="g-rules">10 domande · obiettivo <b>${G.sogliaVittoria} risposte giuste</b></div>
        </header>
        <div class="g2-dots"></div>
        <section class="q-card">
          <div class="q-top"><span class="q-cat"></span><span class="q-num"></span></div>
          <h2 class="q-text"></h2>
          <svg class="q-timer" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="tb"/><circle cx="50" cy="50" r="44" class="tf" pathLength="100"/><text x="50" y="62" text-anchor="middle"></text></svg>
        </section>
        <section class="answers"></section>
        <section class="q-fact"><div class="fact-box"><span>💡</span><p></p></div><button class="btn btn-go" data-a="next"></button></section>
        <div class="g2-score">✅ <b></b> giuste</div>
      </div>`;

    const score = () => st.ans.reduce((s, a, i) => s + (a === Q[i].ok ? 1 : 0), 0);

    function timer() {
      cancelAnimationFrame(raf);
      const t0 = performance.now(), dur = G.secondiTimer * 1000;
      const tf = $('.tf', root), tx = $('.q-timer text', root);
      $('.q-timer', root).classList.remove('over');
      (function f(now) {
        const k = Math.min(1, (now - t0) / dur), left = Math.ceil(G.secondiTimer * (1 - k));
        tf.style.strokeDashoffset = k * 100;
        tx.textContent = left;
        if (left <= 5 && left !== lastTick && left > 0) { FX.sfx.tick(); lastTick = left; }
        if (k < 1) raf = requestAnimationFrame(f);
        else { $('.q-timer', root).classList.add('over'); tx.textContent = '⏰'; FX.sfx.countdown(); }
      })(t0);
    }
    function render(fresh) {
      const q = Q[st.i], a = st.ans[st.i];
      $('.q-cat', root).textContent = q.cat;
      $('.q-num', root).textContent = `Domanda ${st.i + 1} / ${N}`;
      $('.q-text', root).textContent = q.d;
      $('.answers', root).innerHTML = q.r.map((r, k) => {
        let cls = '';
        if (a !== null) cls = k === q.ok ? 'right' : (k === a ? 'wrong' : 'dim');
        return `<button class="ans ans-${k} ${cls}" data-k="${k}" style="--d:${k * 0.08}s"><span class="L">${L[k]}</span><span class="txt">${esc(r)}</span><span class="mark">${k === q.ok ? '✓' : '✗'}</span></button>`;
      }).join('');
      const fact = $('.q-fact', root);
      fact.classList.toggle('show', a !== null);
      $('.fact-box p', root).textContent = q.fun;
      $('[data-a="next"]', root).textContent = st.i < N - 1 ? 'Prossima domanda →' : '🏁 Risultato';
      $('.g2-dots', root).innerHTML = Q.map((_, i) => {
        const x = st.ans[i];
        return `<i class="${i === st.i ? 'cur' : ''} ${x === null ? '' : (x === Q[i].ok ? 'ok' : 'ko')}">${i + 1}</i>`;
      }).join('');
      $('.g2-score b', root).textContent = score();
      $('.q-card', root).classList.remove('enter'); void root.offsetWidth; $('.q-card', root).classList.add('enter');
      if (a === null) timer(); else { cancelAnimationFrame(raf); $('.q-timer', root).classList.add('done'); }
      if (a === null) $('.q-timer', root).classList.remove('done');
    }
    function choose(k) {
      if (busy || st.ans[st.i] !== null) return;
      busy = true; cancelAnimationFrame(raf);
      const btn = $(`.ans-${k}`, root);
      btn.classList.add('picked'); FX.sfx.select();
      $$('.ans', root).forEach(b => b !== btn && b.classList.add('wait'));
      FX.sfx.drumroll(1.3);
      setTimeout(() => {
        st.ans[st.i] = k; persist(); busy = false;
        const ok = k === Q[st.i].ok;
        render();
        if (ok) { FX.sfx.correct(); const r = btn.getBoundingClientRect(), sr = $('#stage').getBoundingClientRect(); FX.confetti({ n: 140, x: (r.left + r.width / 2 - sr.left) / sr.width, y: (r.top - sr.top) / sr.height }); }
        else { FX.sfx.wrong(); $('.g2', root).classList.add('shake'); setTimeout(() => $('.g2', root).classList.remove('shake'), 600); }
      }, 1500);
    }
    function next() {
      if (st.ans[st.i] === null) return;
      if (st.i < N - 1) { st.i++; persist(); FX.sfx.whoosh(); render(); }
      else {
        const p = score(), win = p >= G.sogliaVittoria;
        A.result({
          win, titolo: '🎄 Trivial Natalizio', punti: p, max: N, soglia: G.sogliaVittoria,
          onContinue: () => A.complete('game2', { punti: p, max: N }),
          onRetry: () => { st = blank(); persist(); render(); }
        });
      }
    }
    root.addEventListener('click', e => {
      const a = e.target.closest('.ans'); if (a) return choose(+a.dataset.k);
      if (e.target.closest('[data-a="next"]')) return next();
      const d = e.target.closest('.g2-dots i');
      if (d) { st.i = [...d.parentNode.children].indexOf(d); persist(); render(); }
    });
    render();
    return {
      onKey: k => {
        const m = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 }[k.toLowerCase()];
        if (m !== undefined) choose(m);
        if (k === 'ArrowRight' || k === 'Enter') next();
        if (k === 'ArrowLeft' && st.i > 0) { st.i--; render(); }
      },
      destroy() { cancelAnimationFrame(raf); }
    };
  };

  /* =========================================================
     GIOCO 3 — INDOVINA IL MERCATINO
     ========================================================= */
  A.SCREENS.game3 = root => {
    const G = C.game3, F = G.foto, N = F.length;
    const cities = F.map(f => f.citta).sort((a, b) => a.localeCompare(b));
    const blank = () => ({ assign: F.map(() => null), checked: false });
    let st = A.S.g3 || blank();
    const persist = () => { A.S.g3 = st; A.save(); };
    let selCity = null, selCard = null, lb = null;
    const tilt = i => [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1, 3][i % 10];
    const stampColors = ['#ff3b5c', '#1fa8ff', '#ff8a00', '#14a85a', '#7b5cff', '#ff4f8b', '#ffb400', '#00b3a4', '#e0457b', '#3d6bff'];

    root.innerHTML = `
      <div class="game g3">
        <div class="floaters">${floaters(['🏘️', '🎄', '⭐', '❄️', '🕯️', '🥨'], 14)}</div>
        <header class="g-head">
          <div class="g-badge" style="--c:#ff8a00">🏘️ Prova 3</div>
          <h1>Indovina il <span>Mercatino</span></h1>
          <div class="g-rules">Abbinate ogni cartolina alla sua città · obiettivo <b>${G.sogliaVittoria} / ${N}</b></div>
        </header>
        <section class="pc-grid"></section>
        <aside class="g3-side">
          <h3>📍 Le città</h3>
          <div class="chips"></div>
          <div class="g3-help">Clicca una cartolina per ingrandirla<br>e trascinaci sopra la città</div>
          <button class="btn btn-big btn-go" data-a="verify">✅ Verifica</button>
          <div class="g3-score hidden">Giuste: <b></b> / ${N}</div>
        </aside>
        <div class="lightbox hidden"></div>
      </div>`;

    const score = () => st.assign.reduce((s, c, i) => s + (c === F[i].citta ? 1 : 0), 0);

    function render() {
      $('.pc-grid', root).innerHTML = F.map((f, i) => {
        const c = st.assign[i];
        let res = '';
        if (st.checked) res = c === F[i].citta ? 'ok' : 'ko';
        return `<div class="pc ${selCard === i ? 'sel' : ''} ${c ? 'filled' : ''} ${res}" data-i="${i}" style="--r:${tilt(i)}deg;--sc:${stampColors[i]};--d:${i * 0.06}s">
          <div class="pc-photo" style="background-image:url('${encodeURI(f.file)}')"></div>
          <div class="pc-num">${i + 1}</div>
          <button class="pc-zoom" data-z="${i}" title="Ingrandisci">🔍</button>
          <div class="pc-slot" ${c && !st.checked ? `draggable="true" data-drag="${esc(c)}"` : ''}>${c ? `<b>${esc(c)}</b>${st.checked ? '' : '<span class="x" data-x="' + i + '">✕</span>'}` : '<em>trascina qui la città</em>'}</div>
          <div class="pc-res">${res === 'ok' ? '✓' : (res === 'ko' ? `✗ <small>era</small> <b>${esc(F[i].citta)}</b>` : '')}</div>
        </div>`;
      }).join('');
      $('.chips', root).innerHTML = cities.map(c => {
        const at = st.assign.indexOf(c);
        return `<button class="chip ${at >= 0 ? 'used' : ''} ${selCity === c ? 'sel' : ''}" data-c="${esc(c)}" draggable="${!st.checked}">
          <span>${esc(c)}</span>${at >= 0 ? `<small>n° ${at + 1}</small>` : ''}</button>`;
      }).join('');
      const all = st.assign.every(Boolean);
      const v = $('[data-a="verify"]', root);
      v.classList.toggle('ready', all && !st.checked);
      v.textContent = st.checked ? '🏁 Risultato' : '✅ Verifica';
      $('.g3-score', root).classList.toggle('hidden', !st.checked);
      $('.g3-score b', root).textContent = score();
      if (lb !== null) renderLB();
    }
    function assign(i, city) {
      if (st.checked) return;
      const prev = st.assign.indexOf(city);
      if (prev >= 0) st.assign[prev] = null;
      st.assign[i] = city;
      selCity = null; selCard = null;
      persist(); FX.sfx.pop(); render();
      const el = $(`.pc[data-i="${i}"]`, root); el && el.classList.add('stamped');
      const ls = lb === i && $('.lb-slot', root); ls && ls.classList.add('stamped');
    }
    function verify() {
      if (st.checked) return finish();
      if (!st.assign.every(Boolean) && !confirm('Mancano alcune città. Verificare lo stesso?')) return;
      closeLB();
      st.checked = true; persist();
      FX.sfx.drumroll(1.4);
      $$('.pc', root).forEach(c => c.classList.add('pre'));
      // tutte le cartoline si girano insieme
      setTimeout(() => {
        render();
        $$('.pc', root).forEach(c => c.classList.add('flipin'));
        const p = score();
        if (p >= G.sogliaVittoria) { FX.sfx.correct(); FX.confetti({ n: 160 }); } else FX.sfx.wrong();
        setTimeout(finish, 3500);
      }, 1500);
    }
    function finish() {
      const p = score(), win = p >= G.sogliaVittoria;
      A.result({
        win, titolo: '🏘️ Indovina il Mercatino', punti: p, max: N, soglia: G.sogliaVittoria,
        onContinue: () => A.complete('game3', { punti: p, max: N }),
        onRetry: () => { st = blank(); persist(); render(); }
      });
    }
    // Zoom: foto grande a sinistra, elenco città a destra (trascina o clicca per assegnare)
    function renderLB(anim) {
      const i = lb, f = F[i], c = st.assign[i], box = $('.lightbox', root);
      let res = '';
      if (st.checked) res = c === f.citta ? 'ok' : 'ko';
      box.innerHTML = `<div class="lb-wrap">
          <div class="lb-main">
            <div class="lb-card ${anim ? 'anim' : ''} ${res}" style="--sc:${stampColors[i]}">
              <img src="${encodeURI(f.file)}" alt="">
              <div class="pc-num big">${i + 1}</div>
              <div class="lb-slot">${c ? `<b>${esc(c)}</b>${st.checked ? '' : '<span class="lb-x" title="Togli">✕</span>'}`
                : (st.checked ? '<em>nessuna città</em>' : '<em>trascina qui la città</em>')}
                ${res === 'ok' ? '<span class="lb-res">✓</span>' : ''}${res === 'ko' ? `<span class="lb-res">✗ era <b>${esc(f.citta)}</b></span>` : ''}</div>
              ${st.checked ? `<div class="lb-cap">${esc(f.indizio)}</div>` : ''}
            </div>
            <div class="lb-nav"><span data-n="-1">←</span> ${i + 1} / ${N} <span data-n="1">→</span></div>
          </div>
          <aside class="lb-side">
            <h3>📍 Le città</h3>
            <div class="chips">${cities.map(x => {
              const at = st.assign.indexOf(x);
              return `<button class="chip ${at >= 0 ? 'used' : ''} ${at === i ? 'here' : ''}" data-c="${esc(x)}" draggable="${!st.checked}">
                <span>${esc(x)}</span>${at >= 0 ? `<small>${at === i ? 'questa' : 'n° ' + (at + 1)}</small>` : ''}</button>`;
            }).join('')}</div>
            <div class="g3-help">Trascina una città sulla foto (o cliccala)<br>← → per cambiare cartolina</div>
            <button class="btn btn-soft lb-close" data-a="close">✕ Chiudi</button>
          </aside>
        </div>`;
    }
    function openLB(i) {
      const first = lb === null;
      lb = i; renderLB(first);
      $('.lightbox', root).classList.remove('hidden'); FX.sfx.pop();
    }
    const closeLB = () => { lb = null; $('.lightbox', root).classList.add('hidden'); };

    root.addEventListener('click', e => {
      if (e.target.closest('.lightbox')) {
        const n = e.target.closest('[data-n]'); if (n) return openLB((lb + N + +n.dataset.n) % N);
        if (e.target.closest('.lb-x')) { st.assign[lb] = null; persist(); FX.sfx.click(); return render(); }
        const lc = e.target.closest('.chip');
        if (lc) {
          if (st.checked) return;
          if (st.assign[lb] === lc.dataset.c) { st.assign[lb] = null; persist(); FX.sfx.click(); return render(); }
          return assign(lb, lc.dataset.c);
        }
        if (e.target.closest('[data-a="close"]') || e.target.classList.contains('lightbox') || e.target.classList.contains('lb-wrap')) closeLB();
        return;
      }
      const z = e.target.closest('[data-z]'); if (z) return openLB(+z.dataset.z);
      const x = e.target.closest('[data-x]'); if (x) { st.assign[+x.dataset.x] = null; persist(); FX.sfx.click(); return render(); }
      if (e.target.closest('[data-a="verify"]')) return verify();
      const ch = e.target.closest('.chip');
      if (ch && !st.checked) {
        const c = ch.dataset.c;
        if (selCard !== null) return assign(selCard, c);
        selCity = selCity === c ? null : c; FX.sfx.select(); return render();
      }
      const pc = e.target.closest('.pc');
      if (pc) {
        const i = +pc.dataset.i;
        if (!st.checked && selCity) return assign(i, selCity);
        return openLB(i);
      }
    });
    // drag & drop
    root.addEventListener('dragstart', e => {
      const ch = e.target.closest('.chip, [data-drag]'); if (!ch || st.checked) return;
      e.dataTransfer.setData('text/plain', ch.dataset.c || ch.dataset.drag);
      e.dataTransfer.effectAllowed = 'move';
    });
    const target = e => e.target.closest('.pc, .lb-card');
    root.addEventListener('dragover', e => { const pc = target(e); if (pc) { e.preventDefault(); $$('.over', root).forEach(p => p !== pc && p.classList.remove('over')); pc.classList.add('over'); } });
    root.addEventListener('dragleave', e => { const pc = target(e); if (pc && !pc.contains(e.relatedTarget)) pc.classList.remove('over'); });
    root.addEventListener('drop', e => {
      const pc = target(e); if (!pc) return;
      e.preventDefault(); pc.classList.remove('over');
      const c = e.dataTransfer.getData('text/plain'); if (!c) return;
      assign(pc.classList.contains('lb-card') ? lb : +pc.dataset.i, c);
    });
    render();
    return {
      onKey: k => {
        if (lb !== null) {
          if (k === 'Escape' || k === 'Enter' || k === ' ') closeLB();
          if (k === 'ArrowRight') openLB((lb + 1) % N);
          if (k === 'ArrowLeft') openLB((lb + N - 1) % N);
          return;
        }
        if (k.toLowerCase() === 'v' || k === 'Enter') verify();
        if (k === 'Escape') { selCity = null; selCard = null; render(); }
      }
    };
  };
})();
