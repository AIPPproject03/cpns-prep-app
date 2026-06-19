/* ============================================================
   CHARTS.JS — SVG radar / segitiga chart generator
   Menampilkan skor pengguna vs garis ambang batas per subtes
   ============================================================ */

/**
 * Membuat SVG radar 3-sumbu (TWK · TIU · TKP).
 * @param {Object} scores  - { twk: number, tiu: number, tkp: number }
 * @param {number} w       - lebar SVG (default 280)
 * @param {number} h       - tinggi SVG (default 260)
 * @returns {string}       - markup SVG
 */
function buildRadarChart(scores, w, h) {
  w = w || 280;
  h = h || 260;
  const cx = w / 2;
  const cy = h / 2 + 10;
  const R  = Math.min(w, h) * 0.38;

  // 3 sumbu: TWK (atas), TIU (kanan bawah), TKP (kiri bawah)
  const axes = [
    { label: 'TWK', max: 150, pg: 65,  angle: -90 },
    { label: 'TIU', max: 175, pg: 80,  angle:  30 },
    { label: 'TKP', max: 225, pg: 166, angle: 150 },
  ];

  function pt(angle, r) {
    const rad = (angle * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function polyStr(pts) {
    return pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  }

  // ---- Grid rings (5 rings @ 20% each) ----
  let gridSVG = '';
  for (let l = 1; l <= 5; l++) {
    const r = (R * l) / 5;
    const ringPts = axes.map(a => pt(a.angle, r));
    gridSVG += `<polygon points="${polyStr(ringPts)}" fill="none" stroke="var(--grid-line,#c8b99a)" stroke-width="0.8" opacity="0.5"/>`;
  }

  // ---- Axis lines ----
  let axisLinesSVG = '';
  axes.forEach(a => {
    const [x, y] = pt(a.angle, R);
    axisLinesSVG += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--grid-line,#c8b99a)" stroke-width="1" opacity="0.6"/>`;
  });

  // ---- Passing-grade polygon (dotted) ----
  const pgPts = axes.map(a => {
    const val   = a.label === 'TWK' ? (scores.twk !== undefined ? a.pg : a.pg)
                : a.label === 'TIU' ? a.pg : a.pg;
    const ratio = a.pg / a.max;
    return pt(a.angle, R * ratio);
  });
  const pgSVG = `<polygon points="${polyStr(pgPts)}" fill="rgba(140,47,57,0.08)" stroke="#8C2F39" stroke-width="1.5" stroke-dasharray="4 3" fill-rule="evenodd"/>`;

  // ---- User score polygon ----
  const vals = { TWK: scores.twk || 0, TIU: scores.tiu || 0, TKP: scores.tkp || 0 };
  const scorePts = axes.map(a => {
    const ratio = Math.min(vals[a.label] / a.max, 1);
    return pt(a.angle, R * ratio);
  });
  const scoreColor = (scores.twk >= 65 && scores.tiu >= 80 && scores.tkp >= 166)
    ? '#2E6B57' : '#C9974C';
  const scoreSVG = `<polygon points="${polyStr(scorePts)}" fill="${scoreColor}33" stroke="${scoreColor}" stroke-width="2" stroke-linejoin="round"/>`;

  // Dots at score vertices
  let dotsSVG = '';
  scorePts.forEach(([x, y]) => {
    dotsSVG += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${scoreColor}" stroke="#fff" stroke-width="1.5"/>`;
  });

  // ---- Axis labels ---- 
  let labelsSVG = '';
  const labelOffset = 22;
  axes.forEach(a => {
    const [lx, ly] = pt(a.angle, R + labelOffset);
    const score = vals[a.label];
    const pg    = a.pg;
    const lulus = score >= pg;
    const col   = lulus ? '#2E6B57' : '#8C2F39';
    labelsSVG += `
      <text x="${lx.toFixed(1)}" y="${(ly - 8).toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="11" font-weight="700" fill="var(--ink,#1C1B18)">${a.label}</text>
      <text x="${lx.toFixed(1)}" y="${(ly + 6).toFixed(1)}" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-size="10" fill="${col}">${score}/${a.max}</text>
    `;
  });

  // ---- Legend ----
  const legendY = h - 18;
  const legendSVG = `
    <line x1="${(cx-50).toFixed(0)}" y1="${legendY}" x2="${(cx-38).toFixed(0)}" y2="${legendY}" stroke="#8C2F39" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="${(cx-34).toFixed(0)}" y="${legendY+4}" font-family="'Plus Jakarta Sans',sans-serif" font-size="9" fill="var(--ink-soft,#5B5645)">Ambang batas</text>
    <line x1="${(cx+20).toFixed(0)}" y1="${legendY}" x2="${(cx+32).toFixed(0)}" y2="${legendY}" stroke="${scoreColor}" stroke-width="2"/>
    <text x="${(cx+36).toFixed(0)}" y="${legendY+4}" font-family="'Plus Jakarta Sans',sans-serif" font-size="9" fill="var(--ink-soft,#5B5645)">Skor kamu</text>
  `;

  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" class="radar-chart" role="img" aria-label="Diagram radar skor SKD">
    ${gridSVG}
    ${axisLinesSVG}
    ${pgSVG}
    ${scoreSVG}
    ${dotsSVG}
    ${labelsSVG}
    ${legendSVG}
  </svg>`;
}

/**
 * Mini progress bar SVG untuk skor per subtes
 * @param {number} score - skor yang diraih
 * @param {number} max   - skor maksimal
 * @param {number} pg    - passing grade
 * @param {string} color - hex warna bar
 * @param {number} w     - lebar (default 200)
 */
function buildScoreBar(score, max, pg, color, w) {
  w = w || 200;
  const h = 12;
  const fillPct  = Math.min(score / max, 1);
  const pgPct    = pg / max;
  const fillW    = fillPct * w;
  const pgX      = pgPct * w;
  const lulus    = score >= pg;
  const barColor = lulus ? color : '#C9974C';

  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${w}" height="${h}" rx="6" fill="var(--paper-dim,#EDE6D3)"/>
    <rect x="0" y="0" width="${fillW.toFixed(1)}" height="${h}" rx="6" fill="${barColor}"/>
    <line x1="${pgX.toFixed(1)}" y1="0" x2="${pgX.toFixed(1)}" y2="${h}" stroke="#8C2F39" stroke-width="2"/>
  </svg>`;
}

/**
 * Confetti burst (hanya dipakai saat LULUS semua subtes)
 * Mengembalikan array of <circle>/<rect> SVG elements string
 */
function buildConfettiBurst(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const colors = ['#C9974C','#2E6B57','#8C2F39','#F7F3E8','#2C4470'];
  let pieces = '';
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 320;
    const y = -10;
    const size = 6 + Math.random() * 8;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const delay = (Math.random() * 0.8).toFixed(2);
    const dur = (1.2 + Math.random() * 0.8).toFixed(2);
    const rot = Math.floor(Math.random() * 360);
    pieces += `<rect x="${x.toFixed(0)}" y="${y}" width="${size.toFixed(0)}" height="${(size*0.5).toFixed(0)}" fill="${color}" rx="1" transform="rotate(${rot} ${x} ${y})" style="animation: confettiFall ${dur}s ${delay}s ease-in forwards"/>`;
  }
  const svg = `<svg class="confetti-svg" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>
      @keyframes confettiFall {
        0%  { transform: translateY(0) rotate(0deg); opacity:1; }
        100%{ transform: translateY(220px) rotate(720deg); opacity:0; }
      }
    </style>
    ${pieces}
  </svg>`;
  container.innerHTML = svg;
  setTimeout(() => { if (container) container.innerHTML = ''; }, 3000);
}
