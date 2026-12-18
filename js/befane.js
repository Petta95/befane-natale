/* =========================================================
   Le 3 Befane — illustrazioni SVG originali
   Ogni befana: fazzoletto a pois, occhialini, guance rosa,
   mantello rattoppato, calze a righe e scopa di saggina.
   ========================================================= */
(function () {
  const PALETTES = {
    rita:  { name: 'Rita',  main: '#14a85a', mainLight: '#3fd07f', dark: '#0b6b3a', scarf: '#ff3b5c', dot: '#ffffff', sock1: '#ff3b5c', sock2: '#ffffff', shawl: '#ffcf33', patch: '#7b5cff' },
    paola: { name: 'Paola', main: '#ff4f8b', mainLight: '#ff86b0', dark: '#b8235a', scarf: '#7b5cff', dot: '#ffe14d', sock1: '#7b5cff', sock2: '#ffffff', shawl: '#2ec4ff', patch: '#ffcf33' },
    carla: { name: 'Carla', main: '#ff8a00', mainLight: '#ffb347', dark: '#c25400', scarf: '#1fa8ff', dot: '#ffffff', sock1: '#14a85a', sock2: '#ffe14d', shawl: '#ff4f8b', patch: '#14a85a' }
  };

  let uid = 0;

  function svg(key, opts = {}) {
    const c = PALETTES[key];
    const p = 'bf' + key + (uid++);
    const skin = '#ffd9c2', skinDark = '#f4b39a';
    return `
<svg class="befana-svg" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" aria-label="Befana ${c.name}">
  <defs>
    <pattern id="${p}dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
      <rect width="9" height="9" fill="${c.scarf}"/>
      <circle cx="2.2" cy="2.2" r="1.6" fill="${c.dot}"/>
      <circle cx="6.7" cy="6.7" r="1.6" fill="${c.dot}"/>
    </pattern>
    <linearGradient id="${p}dress" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.mainLight}"/><stop offset="1" stop-color="${c.main}"/>
    </linearGradient>
    <linearGradient id="${p}cloak" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="${c.dark}"/><stop offset="1" stop-color="${c.main}"/>
    </linearGradient>
    <linearGradient id="${p}straw" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#ffd25e"/><stop offset="1" stop-color="#d98a1c"/>
    </linearGradient>
    <linearGradient id="${p}stick" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c47a3d"/><stop offset="1" stop-color="#7a4520"/>
    </linearGradient>
    <radialGradient id="${p}face" cx="0.6" cy="0.4" r="0.7">
      <stop offset="0" stop-color="#ffe7d8"/><stop offset="1" stop-color="${skin}"/>
    </radialGradient>
  </defs>

  <!-- mantello che svolazza -->
  <g class="bf-cloak">
    <path d="M168 60 C150 44 118 40 88 50 C74 54 64 52 54 48 C62 60 70 64 66 74 C76 78 78 84 70 92 C84 94 88 100 82 110 C106 112 132 106 156 100 Z" fill="url(#${p}cloak)"/>
    <path d="M54 48 C62 60 70 64 66 74 C76 78 78 84 70 92 C84 94 88 100 82 110" fill="none" stroke="${c.dark}" stroke-width="2" opacity=".5"/>
    <path d="M150 58 C128 56 104 64 84 80" fill="none" stroke="${c.dark}" stroke-width="2" opacity=".35"/>
    <g transform="rotate(-8 100 80)">
      <rect x="92" y="72" width="16" height="14" rx="2" fill="${c.patch}"/>
      <rect x="92" y="72" width="16" height="14" rx="2" fill="none" stroke="#fff" stroke-width="1.3" stroke-dasharray="3 2.5"/>
    </g>
    <g transform="rotate(14 128 66)">
      <rect x="122" y="60" width="12" height="11" rx="2" fill="${c.shawl}"/>
      <rect x="122" y="60" width="12" height="11" rx="2" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 2.5"/>
    </g>
  </g>

  <!-- saggina -->
  <g class="bf-broom-tail">
    <path d="M62 129 C44 118 22 110 2 110 C10 124 9 141 4 158 C22 154 44 147 64 139 Z" fill="url(#${p}straw)"/>
    <g stroke="#b86a10" stroke-width="1.3" stroke-linecap="round" opacity=".7">
      <line x1="58" y1="132" x2="6" y2="115"/><line x1="58" y1="133" x2="8" y2="127"/>
      <line x1="58" y1="134" x2="7" y2="139"/><line x1="58" y1="135" x2="6" y2="151"/>
      <line x1="58" y1="133" x2="20" y2="121"/><line x1="58" y1="135" x2="22" y2="146"/>
    </g>
    <g transform="rotate(-7 60 132)">
      <rect x="54" y="124" width="10" height="17" rx="2" fill="${c.main}"/>
      <rect x="57.5" y="124" width="3" height="17" fill="#ffe14d"/>
    </g>
  </g>
  <!-- manico -->
  <line x1="58" y1="132" x2="282" y2="104" stroke="url(#${p}stick)" stroke-width="8" stroke-linecap="round"/>
  <line x1="70" y1="129" x2="278" y2="103" stroke="#e7a568" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>

  <!-- sacco dei doni -->
  <g class="bf-sack">
    <rect x="113" y="38" width="18" height="16" rx="2" fill="#ff3b5c" transform="rotate(-12 122 46)"/>
    <rect x="120" y="37" width="4" height="17" fill="#ffe14d" transform="rotate(-12 122 46)"/>
    <path d="M134 40 C138 30 148 30 147 38" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M134 40 C138 30 148 30 147 38" fill="none" stroke="#ff3b5c" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 3"/>
    <line x1="134" y1="40" x2="136" y2="56" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <line x1="134" y1="40" x2="136" y2="56" stroke="#ff3b5c" stroke-width="5" stroke-dasharray="3 3"/>
    <path d="M110 56 C100 70 104 98 124 104 C142 108 154 92 150 74 C148 62 142 54 132 52 C124 50 116 51 110 56 Z" fill="#c08850"/>
    <path d="M110 56 C120 60 134 60 142 56" fill="none" stroke="#8d5a2b" stroke-width="2.5"/>
    <path d="M118 74 l4 4 m-4 0 l4 -4" stroke="#8d5a2b" stroke-width="1.6"/>
    <path d="M128 88 l4 4 m-4 0 l4 -4" stroke="#8d5a2b" stroke-width="1.6"/>
  </g>

  <!-- gambe con calze a righe -->
  <g class="bf-legs">
    <path d="M160 130 Q168 154 184 164" fill="none" stroke="${c.sock1}" stroke-width="9" stroke-linecap="round"/>
    <path d="M160 130 Q168 154 184 164" fill="none" stroke="${c.sock2}" stroke-width="9" stroke-dasharray="4.5 4.5"/>
    <path d="M178 158 C186 160 194 162 202 158 C206 155 209 159 206 162 C200 169 188 171 178 169 Z" fill="#4a1f3d"/>
    <g class="bf-leg-front">
    <path d="M174 128 Q186 148 204 154" fill="none" stroke="${c.sock1}" stroke-width="9.5" stroke-linecap="round"/>
    <path d="M174 128 Q186 148 204 154" fill="none" stroke="${c.sock2}" stroke-width="9.5" stroke-dasharray="4.5 4.5"/>
    <path d="M198 147 C207 149 216 151 224 146 C229 142 233 147 229 151 C222 159 209 161 198 159 Z" fill="#5b2a4d"/>
    <rect x="202" y="148" width="6" height="5" rx="1" fill="#ffd400"/>
    <circle cx="229.5" cy="144.5" r="2.4" fill="#ffd400"/>
    </g>
  </g>

  <!-- gonna drappeggiata sulla scopa -->
  <path d="M142 80 C132 98 130 118 135 138 C150 145 174 143 192 132 C188 112 182 96 174 80 Z" fill="url(#${p}dress)"/>
  <path d="M135 138 q5 5 10 0 q5 5 10 0 q5 5 10 0 q5 5 10 0 q5 5 10 0 q5 5 7 -6" fill="none" stroke="${c.dark}" stroke-width="2"/>
  <!-- grembiule -->
  <path d="M158 86 C154 104 155 120 161 134 C171 136 181 133 188 128 C184 112 180 98 174 86 Z" fill="#fff6e3"/>
  <path d="M161 134 q3 3 6 0 q3 3 6 0 q3 3 6 0 q3 3 6 0 q2 2 3 -6" fill="none" stroke="#f0d8b0" stroke-width="1.6"/>
  <rect x="164" y="108" width="12" height="9" rx="2" fill="${c.shawl}" opacity=".85"/>
  <!-- toppa sulla gonna -->
  <g transform="rotate(10 146 116)">
    <rect x="139" y="109" width="12" height="12" rx="2" fill="${c.patch}"/>
    <rect x="139" y="109" width="12" height="12" rx="2" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 2.5"/>
  </g>

  <!-- busto e scialle -->
  <path d="M148 60 C158 53 172 53 180 61 L184 92 C172 99 154 99 143 91 Z" fill="url(#${p}dress)"/>
  <path d="M146 62 C158 72 174 72 184 62 L186 74 C172 84 156 84 143 74 Z" fill="${c.shawl}"/>
  <path d="M148 76 l-3 9 m8 -6 l-2 9 m8 -7 l-1 9" stroke="${c.shawl}" stroke-width="2" stroke-linecap="round"/>

  <!-- braccio che tiene la scopa -->
  <path d="M170 72 Q190 96 214 108" fill="none" stroke="${c.main}" stroke-width="10" stroke-linecap="round"/>
  <circle cx="215" cy="107" r="6.5" fill="${skin}"/>

  <!-- code del fazzoletto al vento -->
  <g class="bf-scarf-tails">
    <path d="M170 64 C156 70 146 62 132 68 C138 72 150 78 170 68 Z" fill="url(#${p}dots)"/>
    <path d="M170 66 C160 78 148 76 138 86 C148 86 162 84 172 70 Z" fill="url(#${p}dots)"/>
  </g>

  <!-- testa -->
  <g class="bf-head">
    <path d="M152 44 C150 22 168 8 188 10 C206 12 214 27 208 41 C205 51 197 59 187 63 L167 65 C158 61 153 53 152 44 Z" fill="url(#${p}dots)"/>
    <circle cx="186" cy="41" r="17.5" fill="url(#${p}face)"/>
    <circle cx="174" cy="30" r="4.2" fill="#eeeaf4" stroke="#cfcadb" stroke-width=".8"/>
    <circle cx="181" cy="27" r="4.2" fill="#eeeaf4" stroke="#cfcadb" stroke-width=".8"/>
    <circle cx="188" cy="26" r="4" fill="#eeeaf4" stroke="#cfcadb" stroke-width=".8"/>
    <path d="M166 34 C172 20 196 17 206 30 C196 24 176 25 166 39 Z" fill="url(#${p}dots)"/>
    <path d="M166 34 C172 20 196 17 206 30" fill="none" stroke="${c.dark}" stroke-width="1" opacity=".35"/>
    <!-- sopracciglia -->
    <path d="M187 33 q4 -3 8 0" fill="none" stroke="#a49cb4" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M176 34 q3 -2 6 0" fill="none" stroke="#a49cb4" stroke-width="1.4" stroke-linecap="round"/>
    <!-- occhi -->
    <g class="bf-eyes">
      <ellipse cx="191" cy="40" rx="2.4" ry="3.2" fill="#2b1d2e"/>
      <ellipse cx="179.5" cy="40.5" rx="2.1" ry="2.9" fill="#2b1d2e"/>
      <circle cx="192" cy="38.8" r=".9" fill="#fff"/><circle cx="180.4" cy="39.4" r=".8" fill="#fff"/>
    </g>
    <!-- occhialini -->
    <circle cx="191" cy="40" r="6" fill="#fff" fill-opacity=".18" stroke="#7a4d2a" stroke-width="1.6"/>
    <circle cx="179" cy="40.5" r="5.2" fill="#fff" fill-opacity=".18" stroke="#7a4d2a" stroke-width="1.5"/>
    <path d="M184.2 40 q1.4 -1.4 0.8 0" stroke="#7a4d2a" stroke-width="1.5" fill="none"/>
    <!-- naso da befana -->
    <path d="M195 43 C203 42 209 47 206 51 C203 54 197 52 195 49 Z" fill="${skinDark}"/>
    <circle cx="203" cy="46" r="1.1" fill="#fff" opacity=".6"/>
    <!-- guance -->
    <ellipse cx="194" cy="51" rx="4.6" ry="3" fill="#ff6f96" opacity=".5"/>
    <ellipse cx="177" cy="50" rx="3.6" ry="2.6" fill="#ff6f96" opacity=".45"/>
    <!-- sorriso con un dentino -->
    <path d="M182 53.5 Q189 61 196 54 Q189 57 182 53.5 Z" fill="#a8324f"/>
    <rect x="187.2" y="55.2" width="3.2" height="2.8" rx=".6" fill="#fff"/>
    <path d="M182 53.5 Q189 61 196 54" fill="none" stroke="#7a2a3a" stroke-width="1.5" stroke-linecap="round"/>
    <!-- nodo -->
    <ellipse cx="172" cy="63" rx="5" ry="4" fill="url(#${p}dots)" stroke="${c.dark}" stroke-width=".6" stroke-opacity=".4"/>
  </g>

  <!-- braccio che saluta -->
  <g class="bf-wave">
    <path d="M176 68 Q198 74 216 58" fill="none" stroke="${c.main}" stroke-width="10" stroke-linecap="round"/>
    <path d="M209 62 l5 -5" stroke="${c.shawl}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="219" cy="55" r="6.8" fill="${skin}"/>
    <circle cx="214.5" cy="52" r="2.8" fill="${skin}" stroke="${skinDark}" stroke-width=".8"/>
  </g>
</svg>`;
  }

  /* Befana completa con scia di stelline e targhetta col nome */
  function figure(key, opts = {}) {
    const c = PALETTES[key];
    const sparkles = Array.from({ length: 7 }, (_, i) =>
      `<i class="spark" style="--i:${i};--c:${['#ffe14d', '#fff', c.mainLight, '#7bdcff'][i % 4]}"></i>`).join('');
    return `<div class="befana befana-${key}" data-key="${key}">
      <div class="befana-trail">${sparkles}</div>
      <div class="befana-body">${svg(key)}</div>
      ${opts.noName ? '' : `<div class="befana-name" style="--c:${c.main}">${c.name}</div>`}
    </div>`;
  }

  function trio(opts = {}) {
    return `<div class="befane-trio ${opts.cls || ''}">
      ${figure('paola', opts)}${figure('rita', opts)}${figure('carla', opts)}
    </div>`;
  }

  window.Befane = { svg, figure, trio, PALETTES };
})();
