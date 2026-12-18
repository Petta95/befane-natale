/* =========================================================
   Presentazione finale del regalo (con "Rise Up")
   ========================================================= */
(function () {
  const C = window.CONFIG, A = window.App, $ = A.$, $$ = A.$$;
  const img = n => `assets/regalo/${n}`;
  const bunting = (n = 22) => `<div class="bunting">${Array.from({ length: n }, (_, i) =>
    `<i style="--c:${['#009c3b', '#ffdf00', '#002776', '#ffffff', '#ff4f8b', '#1fa8ff'][i % 6]};--d:${i * .05}s"></i>`).join('')}</div>`;
  const lights = (n = 30) => `<div class="lights">${Array.from({ length: n }, (_, i) =>
    `<i style="--c:${['#ff3b5c', '#ffd400', '#14a85a', '#1fa8ff', '#ff4f8b'][i % 5]};--d:${(i % 5) * .3}s"></i>`).join('')}</div>`;
  const leaves = () => `<i class="leaf l1"></i><i class="leaf l2"></i><i class="leaf l3"></i><i class="leaf l4"></i>`;
  const floaty = (list) => list.map(([e, x, y, s, d]) => `<span class="floaty" style="left:${x}%;top:${y}%;font-size:${s}px;animation-delay:${d}s">${e}</span>`).join('');

  const LUOGHI1 = [
    ['cristo-redentore.jpg', 'Cristo Redentore', 'Rio de Janeiro', 'Il simbolo del Brasile a braccia aperte sul Corcovado: al tramonto la vista sulla baia è da pelle d\'oca.', '#14a85a'],
    ['pao-de-acucar.jpg', 'Pão de Açúcar', 'Rio de Janeiro', 'Su con la funivia fino al Pan di Zucchero: tutta Rio ai vostri piedi, Copacabana compresa.', '#ff3b5c'],
    ['copacabana.jpg', 'Copacabana', 'Rio de Janeiro', 'Il lungomare con le onde bianche e nere, il cocco fresco e… le Befane già in allenamento!', '#1fa8ff'],
    ['iguacu.jpg', 'Cascate dell\'Iguaçu', 'Paraná', '275 cascate in mezzo alla giungla: la Garganta do Diabo lascia senza fiato (e un po\' bagnate).', '#7b5cff'],
    ['lencois.jpg', 'Lençóis Maranhenses', 'Maranhão', 'Dune bianchissime e lagune turchesi: un deserto che sembra un sogno, pieno d\'acqua da giugno a settembre.', '#ff8a00'],
    ['pelourinho.jpg', 'Pelourinho', 'Salvador de Bahia', 'Case color pastello, chiese barocche, tamburi e capoeira: il cuore africano e coloratissimo del Brasile.', '#c2410c']
  ];
  const LUOGHI2 = [
    ['fortaleza.jpg', 'Fortaleza', 'Ceará', 'Praia de Iracema, la Ponte dos Ingleses al tramonto e le jangadas con le vele colorate. Tappa obbligata!', '#14a85a'],
    ['jericoacoara.jpg', 'Jericoacoara', 'Ceará', 'La Pedra Furada, le amache nella Lagoa do Paraíso e l\'applauso al sole sulla Duna do Pôr do Sol.', '#ff3b5c'],
    ['canoa-quebrada.jpg', 'Canoa Quebrada', 'Ceará', 'Falesie rosse e dorate con la luna e la stella scolpite, buggy sulle dune e spiagge infinite.', '#1fa8ff'],
    ['noronha.jpg', 'Fernando de Noronha', 'Pernambuco', 'Isola paradiso: delfini, tartarughe e la Baía do Sancho, spesso votata spiaggia più bella del mondo.', '#7b5cff'],
    ['paraty.jpg', 'Paraty', 'Rio de Janeiro', 'Borgo coloniale con case bianche dalle porte colorate, barche variopinte e baie da esplorare.', '#ff8a00'],
    ['amazzonia.jpg', 'Amazzonia', 'Manaus', 'Il polmone verde del pianeta: il fiume, i pappagalli e l\'incontro delle acque scure e chiare.', '#c2410c']
  ];
  const CIBO = [
    ['feijoada', 'Feijoada', 'fagioli neri e carne, il piatto nazionale'],
    ['pao-de-queijo', 'Pão de queijo', 'palline di formaggio, una tira l\'altra'],
    ['coxinha', 'Coxinha', 'crocchetta di pollo a goccia'],
    ['moqueca', 'Moqueca', 'stufato di pesce al cocco, bahiano'],
    ['tapioca', 'Tapioca', 'la crêpe del Nordeste, a Fortaleza ovunque'],
    ['acai', 'Açaí na tigela', 'crema viola ghiacciata con frutta'],
    ['brigadeiro', 'Brigadeiro', 'tartufini al cioccolato, a ogni festa'],
    ['caju', 'Caju', 'il frutto dell\'anacardo, re del Ceará'],
    ['agua-de-coco', 'Água de coco', 'dritta dal cocco, in spiaggia']
  ];
  // 3 = ottimo, 2 = buono, 1 = così così, 0 = piogge
  const CAL = [
    ['Rio de Janeiro', [2, 2, 2, 3, 3, 2, 2, 3, 3, 3, 3, 2]],
    ['Fortaleza / Ceará', [2, 1, 0, 0, 1, 2, 3, 3, 3, 3, 3, 3]],
    ['Salvador de Bahia', [3, 3, 2, 1, 0, 1, 1, 2, 3, 3, 3, 3]],
    ['Lençóis Maranhenses', [1, 1, 0, 1, 2, 3, 3, 3, 3, 2, 1, 1]],
    ['Cascate dell\'Iguaçu', [3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 3]]
  ];
  const ITIN = [
    { t: 'Ceará, sole e dune', k: 'Breve · 8 giorni', e: '🏖️', c: '#ff8a00', note: 'Ideale per staccare la spina senza troppi spostamenti.', g: [
      ['G 1–2', '<b>Fortaleza</b>: Beira-Mar, Praia de Iracema al tramonto, Mercado Central e Praia do Futuro.'],
      ['G 3', 'Gita alle falesie colorate di <b>Morro Branco</b> e Praia das Fontes.'],
      ['G 4–6', '<b>Jericoacoara</b>: Pedra Furada, Lagoa do Paraíso con le amache in acqua, tramonto sulla duna.'],
      ['G 7–8', 'Rientro a Fortaleza, buggy a <b>Cumbuco</b>, ultimo gnocco e volo di ritorno.']] },
    { t: 'Rio & Fortaleza', k: 'Media · 11 giorni', e: '🌊', c: '#ff4f8b', note: 'Il mix perfetto: un po\' di città, tanto mare.', g: [
      ['G 1–4', '<b>Rio de Janeiro</b>: Cristo Redentore, Pão de Açúcar, Copacabana e Ipanema, Santa Teresa e la scalinata Selarón.'],
      ['G 5', 'Volo interno Rio → Fortaleza (circa 3 ore e mezza).'],
      ['G 6–8', '<b>Fortaleza</b>, <b>Morro Branco</b> e <b>Canoa Quebrada</b> con le falesie rosse.'],
      ['G 9–11', 'Due giorni a <b>Jericoacoara</b> e rientro da Fortaleza.']] },
    { t: 'Il grande giro', k: 'Lunga · 15 giorni', e: '🌎', c: '#14a85a', note: 'Per chi vuole vedere (quasi) tutto. Scarpe comode obbligatorie!', g: [
      ['G 1–4', '<b>Rio de Janeiro</b>, con una gita a Paraty se avanza tempo.'],
      ['G 5–6', '<b>Cascate dell\'Iguaçu</b>, lato brasiliano e lato argentino.'],
      ['G 7–9', '<b>Salvador de Bahia</b>: Pelourinho, moqueca e Praia do Forte.'],
      ['G 10–12', '<b>Fortaleza</b> e <b>Canoa Quebrada</b>.'],
      ['G 13–15', '<b>Jericoacoara</b> (o i Lençóis Maranhenses tra giugno e settembre) e volo di ritorno.']] }
  ];
  const PASS = [
    ['Rita', 'Fra<br>e Matte', '#14a85a'],
    ['Paola', 'Enri<br>e Alle', '#ff4f8b'],
    ['Carla', 'Dade, Giangi<br>e Gio', '#ff8a00']
  ];

  function flightMap() {
    const P = A.proj, mo = P(10.9, 44.6), rio = P(-43.2, -22.9), fo = P(-38.5, -3.7);
    const r1 = A.curve(mo, rio).d, r2 = A.curve(mo, fo).d;
    const plane = `<g><path d="M-26 0 L18 -4 Q30 0 18 4 Z" fill="#fff" stroke="#002776" stroke-width="2.5"/><path d="M2 -3 L-8 -22 L-2 -22 L12 -3Z M2 3 L-8 22 L-2 22 L12 3Z" fill="#14a85a" stroke="#002776" stroke-width="2"/><path d="M-22 -1 L-28 -11 L-24 -11 L-16 -1Z" fill="#ffd400" stroke="#002776" stroke-width="1.5"/></g>`;
    const lab = (p, t, s, dx = 18, dy = 6) => `<g transform="translate(${p[0] + dx} ${p[1] + dy})"><text class="ml-t">${t}</text><text class="ml-s" y="24">${s}</text></g>`;
    return `<svg class="flight-map" viewBox="555 270 790 552" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="fmOcean" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc8ff"/><stop offset="1" stop-color="#1c6fd6"/></linearGradient></defs>
      <rect x="0" y="0" width="2000" height="1200" fill="url(#fmOcean)"/>
      <g class="fm-lands">${A.countryPaths('fm')}</g>
      <line x1="0" x2="2000" y1="${P(0, 0)[1]}" y2="${P(0, 0)[1]}" stroke="#ffd400" stroke-dasharray="8 8" stroke-width="2"/>
      <text x="570" y="${P(0, 0)[1] - 8}" class="ml-s">Equatore</text>
      <path d="${r2}" class="fm-route r2"/>
      <path d="${r1}" class="fm-route r1"/>
      <g class="fm-plane">${plane}<animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path="${r1}" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"/></g>
      ${[mo, rio, fo].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ff3b5c" stroke="#fff" stroke-width="4"/>`).join('')}
      ${lab(mo, 'Modena', 'partenza!', 18, -4)}
      ${lab(fo, 'Fortaleza', 'sole & gnocco fritto')}
      ${lab(rio, 'Rio de Janeiro', 'Copacabana')}
      <text x="960" y="330" class="ml-c">Europa</text><text x="1060" y="540" class="ml-c">Africa</text>
      <text x="800" y="560" class="ml-o" transform="rotate(-40 800 560)">Oceano Atlantico</text>
    </svg>`;
  }

  function slides() {
    return [
      /* 1 — titolo */
      `<div class="s-title">
        ${lights(34)}${leaves()}
        <div class="diamond"></div><div class="globe"></div>
        ${floaty([['🌺', 9, 12, 70, 0], ['🦜', 84, 22, 80, 1], ['🍍', 8, 76, 64, 2], ['🥥', 86, 74, 60, .5], ['🎄', 12, 40, 66, 1.5], ['🎁', 82, 50, 64, 2.5]])}
        <div class="st-inner">
          <div class="pill">Natale 2026 · Edizione speciale</div>
          <div class="flags">${A.flagIT(84)}<span class="plane">✈️</span>${A.flagBR(84)}</div>
          <h1>Auguri di<br>Buon Natale</h1>
          <h2>alle 3 Befane!</h2>
          <p>Quest'anno la scopa resta in garage…<br>si vola in <b>Brasile!</b></p>
        </div>
        <div class="feliz">Feliz Natal &amp; Boas Festas!</div>
      </div>`,

      /* 2 — avvistamento */
      `<div class="s-sighting">
        ${bunting(24)}
        <div class="sg-text">
          <div class="kick">Avvistamento eccezionale</div>
          <h1>Le 3 Befane</h1>
          <p>già in allenamento sul lungomare di <b>Copacabana</b></p>
          <div class="sg-names"><span style="--c:#14a85a">Rita</span><span style="--c:#ff4f8b">Paola</span><span style="--c:#ff8a00">Carla</span></div>
        </div>
        <div class="polaroid"><i class="tape"></i><div class="ph"><img src="${img('zie-copacabana.jpg')}" alt=""></div><div class="cap">Rio de Janeiro… prossimamente!</div></div>
        ${floaty([['🌴', 4, 70, 90, 0], ['🌺', 92, 14, 60, 1], ['☀️', 6, 18, 80, 2]])}
      </div>`,

      /* 3 — biglietti */
      `<div class="s-passes">
        <div class="kick">Sotto l'albero quest'anno</div>
        <h1>Il vostro regalo</h1>
        <div class="passes">${PASS.map(([n, da, c], i) => `
          <div class="bp" style="--c:${c};--d:${0.8 + i * 1.6}s">
            <div class="bp-side">BOARDING PASS</div>
            <div class="bp-main">
              <div class="bp-row"><small>PASSEGGERA</small><small>CLASSE</small></div>
              <div class="bp-row"><b class="bp-name">${n}</b><b>Mamma Speciale</b></div>
              <div class="bp-route"><div><b>ITA</b><small>Italia ${A.flagIT(26)}</small></div><div class="bp-line"><span>✈</span></div><div class="r"><b>BRA</b><small>Brasile ${A.flagBR(26)}</small></div></div>
              <div class="bp-row f"><span><b>Posti:</b> 1</span><span><b>Data:</b> a scelta</span><span><b>Gate:</b> Felicidade</span></div>
            </div>
            <div class="bp-stub"><small>REGALO DA</small><b>${da}</b><span>❤</span></div>
          </div>`).join('')}
        </div>
      </div>`,

      /* 4 — recap */
      `<div class="s-recap">
        <div class="recap-card">
          <h1>Il recap del regalo 🎁</h1>
          <ul>
            <li style="--d:.6s"><span>✈️</span><p><b>Un volo dall'Italia al Brasile</b> per ciascuna befana.</p></li>
            <li style="--d:3.4s"><span>❤️</span><p><b>Un biglietto a persona</b>: ognuno di noi lo regala alla propria mamma. Tre mamme, tre biglietti, un'unica avventura insieme.</p></li>
            <li style="--d:7.4s"><span>📅</span><p><b>Date a scelta</b>, nel periodo più bello, dopo il parere ufficiale di <b>Zio Mario</b>.</p></li>
            <li style="--d:11s"><span>🍹</span><p><b>Inclusi, senza sovrapprezzo:</b> missione Gnocco Fritto Modenese DOC e degustazione di caipirinha. Sole, mare e chiacchiere a volontà.</p></li>
          </ul>
        </div>
        ${floaty([['🎄', 6, 10, 80, 0], ['🎁', 88, 12, 80, 1], ['🌺', 6, 80, 60, 2], ['🥥', 90, 80, 60, .7]])}
      </div>`,

      /* 5 — piano di volo */
      `<div class="s-flight">
        ${bunting(24)}
        <div class="fl-head"><div class="kick">Piano di volo</div><h1>Dall'Italia al Brasile</h1></div>
        <div class="fl-map">${flightMap()}</div>
        <div class="fl-stats">
          <div class="stat" style="--c:#14a85a;--d:1s"><b>~9.300 km</b><span>fino a Rio de Janeiro</span></div>
          <div class="stat" style="--c:#ff4f8b;--d:2.5s"><b>~7.300 km</b><span>fino a Fortaleza</span></div>
          <div class="stat" style="--c:#002776;--d:4s"><b>-4 / -5 ore</b><span>di fuso rispetto all'Italia</span></div>
          <div class="stat" style="--c:#ff8a00;--d:5.5s"><b>11–13 ore</b><span>di volo, di solito con uno scalo</span></div>
          <p class="fl-note">Un film, una dormita, un pasto… e siete arrivate! ✈</p>
        </div>
      </div>`,

      /* 6 — cartoline 1 */
      postcards('Luoghi bellissimi da visitare · parte 1', LUOGHI1, 'blue'),
      /* 7 — cartoline 2 */
      postcards('Luoghi bellissimi da visitare · parte 2 (con il Ceará!)', LUOGHI2, 'sunset'),

      /* 8 — cibo */
      `<div class="s-food">
        ${bunting(24)}
        <div class="kick">Cardápio · il menù</div>
        <h1>Sapori del Brasile</h1>
        <p class="sub">Da assaggiare tutti, nessuna scusa. (La dieta riprende al ritorno.)</p>
        <div class="foods">${CIBO.map(([f, n, d], i) => `<div class="food" style="--d:${0.5 + i * 1.4}s"><div class="fimg" style="background-image:url('${img('food-' + f + '.jpg')}')"></div><div><b>${n}</b><span>${d}</span></div></div>`).join('')}</div>
      </div>`,

      /* 9 — quando partire */
      `<div class="s-dates">
        <div class="kick">Quando partire</div>
        <h1>Le date migliori</h1>
        <p class="sub">In Brasile le stagioni sono al contrario: quando da noi è inverno, lì è piena estate! ☀️</p>
        <div class="cal">
          <div class="cal-row head"><span></span>${'GFMAMGLASOND'.split('').map((m, i) => `<em class="${i >= 8 && i <= 10 ? 'gold' : ''}">${m}</em>`).join('')}</div>
          ${CAL.map(([n, v], r) => `<div class="cal-row"><span>${n}</span>${v.map((x, i) => `<i class="lv${x}" style="--d:${0.4 + r * 0.35 + i * 0.05}s"></i>`).join('')}</div>`).join('')}
          <div class="cal-leg"><span><i class="lv3"></i>ottimo</span><span><i class="lv2"></i>buono</span><span><i class="lv1"></i>così così</span><span><i class="lv0"></i>piogge, meglio evitare</span></div>
        </div>
        <div class="dates-side">
          <div class="gold-card"><small>★ La finestra d'oro</small><b>settembre – novembre</b><p>Rio è in primavera (24–28°C, poca pioggia), il Ceará è asciutto, ventilato e soleggiatissimo. Meno folla e prezzi più tranquilli.</p></div>
          <div class="note" style="--c:#ff3b5c"><b>Alternativa:</b> agosto o dicembre. Bel tempo quasi ovunque, ma sono i mesi più cari.</div>
          <div class="note" style="--c:#7b5cff"><b>Per il Carnevale:</b> 6–10 febbraio 2027. Caldissimo e affollato, ma indimenticabile!</div>
          <div class="note" style="--c:#c2410c"><b>Da evitare:</b> marzo–maggio a Fortaleza e nel Nordeste, è la stagione delle piogge.</div>
        </div>
        <div class="zio-stamp">☎ <b>E soprattutto… chiedere a Zio Mario!</b> Consulente ufficiale per date, voli, spiagge segrete e dove si mangia meglio. Nessuna prenotazione senza il suo timbro!</div>
      </div>`,

      /* 10 — itinerari */
      `<div class="s-itin">
        ${bunting(24)}
        <div class="kick">Idee di viaggio</div>
        <h1>Tre itinerari</h1>
        <p class="sub">Tutti passano da <b>Fortaleza</b>: sole tutto l'anno, spiagge infinite e base perfetta per il gnocco.</p>
        <div class="itins">${ITIN.map((it, i) => `
          <div class="itin" style="--c:${it.c};--d:${0.6 + i * 2.2}s">
            <div class="it-head"><span>${it.e}</span><div><h3>${it.t}</h3><em>${it.k}</em></div></div>
            <ul>${it.g.map(([g, t]) => `<li><b>${g}</b><p>${t}</p></li>`).join('')}</ul>
            <div class="it-note">${it.note}</div>
          </div>`).join('')}
        </div>
      </div>`,

      /* 11 — gnocco */
      `<div class="s-gnocco">
        <div class="kick">Missione speciale n° 1</div>
        <h1>Gnocco Fritto Modenese DOC</h1>
        <h2>in terra brasiliana</h2>
        <div class="gn-card">
          <div class="gn-img"><img src="${img('gnocco-fritto.jpg')}" alt=""><span>con prosciutto e salame</span></div>
          <div class="gn-text">
            <p>Il Brasile ha la feijoada, la coxinha e il pão de queijo…<br>ma <b>il gnocco fritto non ce l'ha!</b></p>
            <p>Andrete in missione a <b>friggere il Gnocco Fritto Modenese DOC</b> in terra brasiliana: farina, strutto e orgoglio emiliano, da Copacabana a Fortaleza.</p>
            <p class="hand">Previsione: dopo il primo morso chiederanno la cittadinanza modenese.</p>
          </div>
        </div>
        <div class="gn-flags">${A.flagIT(70)} <span>🤝</span> ${A.flagBR(70)}</div>
      </div>`,

      /* 12 — caipirinha */
      `<div class="s-caipi">
        <div class="kick">Missione speciale n° 2</div>
        <h1>Degustazione… di caipirinha!</h1>
        <div class="cp-intro"><span class="wine">🍷</span><p>Quest'anno siete andate insieme alla <b>degustazione di vini</b>, e ormai vi sentite delle sommelier.<br>Mi spiace, in Brasile niente Chianti: <b class="red">vi dovrete accontentare di una degustazione di caipirinha!</b></p><span class="glass">🍹</span></div>
        <div class="cps">
          ${[['Caipirinha clássica', 'cachaça, lime, zucchero, ghiaccio', 'Colore verde lime brillante. Al naso: spiaggia e zero pensieri. Finale lunghissimo.', '#14a85a', '🍋'],
             ['Caipirinha de maracujá', 'cachaça, frutto della passione', 'Note tropicali intense. Persistenza: fino al tramonto (e oltre).', '#ff8a00', '🥭'],
             ['Caipiroska de morango', 'vodka, fragole, lime', 'Il "rosé" brasiliano. Pericolosamente facile da bere.', '#ff3b5c', '🍓']].map(([t, i, d, c, e], k) => `
            <div class="cp" style="--c:${c};--d:${1 + k * 1.8}s"><span class="cp-e">${e}</span><h3>${t}</h3><em>${i}</em><p>${d}</p><div class="cp-stars">☆☆☆☆☆ <small>voto in loco</small></div></div>`).join('')}
        </div>
        <div class="cp-foot">Abbinamento consigliato dal sommelier: gnocco fritto. Ovviamente. 😉</div>
      </div>`,

      /* 13 — finale */
      `<div class="s-final">
        <div class="sky">${A.stars(120)}</div>
        ${lights(34)}${leaves()}
        <div class="fin-flags">${A.flagIT(90)}<span>♥</span>${A.flagBR(90)}</div>
        <h1>Boa viagem,<br>Befane!</h1>
        <p>Vi auguriamo un Natale pieno di gioia e un 2027 pieno di sole, mare, risate e caipirinha.<br>Ve lo meritate tutto: grazie per tutto quello che fate per noi, ogni giorno.</p>
        <h2>Buon Natale e Feliz Ano Novo!</h2>
        <div class="sign">Con tutto il nostro amore, i vostri figli ❤</div>
        <div class="fin-befane">${Befane.trio()}</div>
      </div>`
    ];
  }

  function postcards(sub, list, theme) {
    return `<div class="s-cards ${theme}">
      <h1>Cartoline dal Brasile</h1>
      <div class="kick">${sub}</div>
      <div class="cards">${list.map(([f, t, r, d, c], i) => `
        <div class="card" style="--c:${c};--d:${0.4 + i * 0.25}s;--h:${2 + i * 3}s">
          <div class="cimg"><img src="${img(f)}" alt=""><span class="stamp">${A.flagBR(46)}</span></div>
          <div class="cbody"><div class="ctitle"><b>${t}</b><em>${r}</em></div><p>${d}</p></div>
        </div>`).join('')}
      </div>
    </div>`;
  }

  A.SCREENS.show = (root, opts = {}) => {
    const D = C.show.durate;
    const html = slides();
    root.innerHTML = `
      <div class="gift-show">
        <div class="slides">${html.map((s, i) => `<section class="slide" data-i="${i}">${s}</section>`).join('')}</div>
        <div class="show-bar">${html.map((_, i) => `<i data-i="${i}"><b></b></i>`).join('')}</div>
        <div class="show-paused hidden">⏸ pausa</div>
        <div class="music-missing hidden">🎵 Manca la canzone: salvala come <code>${C.media.riseUp}</code></div>
      </div>`;
    const S = $$('.slide', root), bars = $$('.show-bar i', root);
    const audio = new Audio(encodeURI(C.media.riseUp));
    audio.volume = 0;
    audio.loop = true; // se la canzone finisce prima delle slide, riparte
    audio.onerror = () => { const m = $('.music-missing', root); m.classList.remove('hidden'); setTimeout(() => m.classList.add('hidden'), 6000); };
    let i = -1, elapsed = 0, last = performance.now(), paused = false, raf, confT;

    function goTo(n) {
      n = Math.max(0, Math.min(S.length - 1, n));
      if (n === i) return;
      S.forEach((s, k) => { s.classList.toggle('active', k === n); s.classList.toggle('past', k < n); });
      bars.forEach((b, k) => { b.classList.toggle('done', k < n); b.querySelector('b').style.width = k < n ? '100%' : '0%'; });
      i = n; elapsed = 0;
      clearInterval(confT);
      if (n === 0) setTimeout(() => FX.confetti({ n: 160, colors: ['#ffdf00', '#009c3b', '#ffffff', '#ff3b5c'] }), 900);
      if (n === 2) [0.8, 2.4, 4].forEach(t => setTimeout(() => i === 2 && FX.sfx.sparkle(), t * 1000));
      if (n === S.length - 1) {
        FX.confetti({ n: 300 }); setTimeout(() => FX.rain({ n: 200 }), 800);
        confT = setInterval(() => { if (!paused) FX.confetti({ n: 90, x: .15 + Math.random() * .7, y: .3 + Math.random() * .3 }); }, 3500);
      }
    }
    function loop(now) {
      const dt = now - last; last = now;
      if (!paused && i < S.length - 1) {
        elapsed += dt;
        const dur = (D[i] || 15) * 1000;
        bars[i].querySelector('b').style.width = Math.min(100, elapsed / dur * 100) + '%';
        if (elapsed >= dur) goTo(i + 1);
      }
      raf = requestAnimationFrame(loop);
    }
    function fadeIn() {
      audio.play().then(() => {
        let v = 0; const f = setInterval(() => { v = Math.min(1, v + 0.05); audio.volume = v; if (v >= 1) clearInterval(f); }, 80);
      }).catch(() => {});
    }
    function togglePause() {
      paused = !paused;
      $('.show-paused', root).classList.toggle('hidden', !paused);
      root.querySelector('.gift-show').classList.toggle('is-paused', paused);
      paused ? audio.pause() : audio.play().catch(() => {});
    }
    goTo(opts.slide || 0); fadeIn(); raf = requestAnimationFrame(loop);
    $('.show-bar', root).addEventListener('click', e => { const b = e.target.closest('i'); if (b) goTo(+b.dataset.i); });
    return {
      onKey: k => {
        if (k === 'ArrowRight') goTo(i + 1);
        if (k === 'ArrowLeft') goTo(i - 1);
        if (k === ' ') togglePause();
        if (k === 'Home') goTo(0);
      },
      destroy() {
        cancelAnimationFrame(raf); clearInterval(confT);
        let v = audio.volume; const f = setInterval(() => { v -= 0.1; if (v <= 0) { audio.pause(); clearInterval(f); } else audio.volume = v; }, 60);
      }
    };
  };
})();
