/* ============================================================
   APP.JS — Router · Views · Nav
   Hash-based SPA: #beranda · #belajar · #latihan · #tryout · #tips
   ============================================================ */

/* ======= STATE ======= */
const App = {
  session: null,
  currentRoute: 'beranda',
  latihanOpts: { category: 'TWK', count: 20 },
  tryoutPhase: 'setup', // 'setup' | 'running' | 'result'
  tryoutResult: null,
  belajarCat: 'twk',
  tipsCat: 'umum',
};

/* ======= UTILS ======= */
function el(id) { return document.getElementById(id); }
function setHTML(id, html) { const e = el(id); if (e) e.innerHTML = html; }
function show(id) { const e = el(id); if (e) e.style.display = ''; }
function hide(id) { const e = el(id); if (e) e.style.display = 'none'; }
function showToast(msg, dur) {
  dur = dur || 2000;
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), dur);
}
function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
}
function fmtDate(isoStr) {
  const d = new Date(isoStr);
  return d.toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' });
}
const LETTERS = ['A','B','C','D','E'];

/* ======= ROUTER ======= */
function navigate(route) {
  App.currentRoute = route;
  window.location.hash = route;
  renderNav();
  renderView(route);
}

window.addEventListener('hashchange', () => {
  const route = window.location.hash.replace('#','') || 'beranda';
  if (['beranda','belajar','latihan','tryout','tips'].includes(route)) {
    App.currentRoute = route;
    renderNav();
    renderView(route);
  }
});

/* ======= NAV ======= */
const NAV_ITEMS = [
  { id: 'beranda', icon: '🏠', label: 'Beranda' },
  { id: 'belajar', icon: '📚', label: 'Belajar' },
  { id: 'latihan', icon: '✏️', label: 'Latihan' },
  { id: 'tryout',  icon: '🎯', label: 'Tryout' },
  { id: 'tips',    icon: '💡', label: 'Tips' },
];

function renderNav() {
  const isExam = document.body.classList.contains('exam-mode');
  const nav = el('bottom-nav');
  if (!nav) return;
  nav.innerHTML = NAV_ITEMS.map(n => `
    <button class="nav-item ${App.currentRoute === n.id ? 'active' : ''}" onclick="navigate('${n.id}')">
      <span class="nav-icon">${n.icon}</span>
      <span class="nav-label">${n.label}</span>
    </button>
  `).join('');
}

/* ======= VIEW ROUTER ======= */
function renderView(route) {
  // Exit exam mode when leaving tryout result
  if (route !== 'tryout') {
    document.body.classList.remove('exam-mode');
  }
  const views = {
    beranda: viewBeranda,
    belajar: viewBelajar,
    latihan: viewLatihan,
    tryout:  viewTryout,
    tips:    viewTips,
  };
  const fn = views[route] || viewBeranda;
  setHTML('app-view', fn());
  attachViewEvents(route);
}

/* ======= BERANDA ======= */
function viewBeranda() {
  const stats = History.getStats();
  const hasStats = !!stats;
  const scores = hasStats
    ? { twk: stats.avgTWK, tiu: stats.avgTIU, tkp: stats.avgTKP }
    : { twk: 0, tiu: 0, tkp: 0 };

  const radarSvg = buildRadarChart(scores, 260, 230);

  const statCards = [
    { label: 'Tryout', value: hasStats ? stats.count : '—', sub: 'sesi', color: 'var(--gold)' },
    { label: 'Rata-rata', value: hasStats ? stats.avgTotal : '—', sub: '/550', color: 'var(--teal)' },
    { label: 'Lulus', value: hasStats ? stats.lulusCount : '—', sub: 'kali', color: 'var(--maroon)' },
  ];

  const pgRows = [
    { label: 'TWK', pg: 65,  max: 150, score: scores.twk },
    { label: 'TIU', pg: 80,  max: 175, score: scores.tiu },
    { label: 'TKP', pg: 166, max: 225, score: scores.tkp },
  ];

  return `
  <div class="view">
    <div class="hero-banner">
      <div class="hero-badge">📋 Simulasi SKD CPNS</div>
      <div class="hero-title">Siap Lulus<br>SKD CPNS</div>
      <div class="hero-sub">TWK · TIU · TKP — 110 soal · 100 menit</div>
    </div>

    <div class="quick-stats">
      ${statCards.map(s => `
        <div class="stat-card">
          <div class="stat-label">${s.label}</div>
          <div class="stat-value" style="color:${s.color}">${s.value}</div>
          <div class="stat-sub">${s.sub}</div>
        </div>
      `).join('')}
    </div>

    <div class="chart-card">
      <div class="card-title">📊 Profil Nilai Rata-rata</div>
      ${hasStats ? radarSvg : `<div style="text-align:center;padding:20px;color:var(--ink-muted);font-size:0.82rem">Selesaikan tryout pertama untuk melihat grafik ini.</div>`}
      ${hasStats ? `
      <table class="pg-table" style="margin-top:14px">
        <thead><tr><th>Subtes</th><th>Rata-rata</th><th>Ambang</th><th>Status</th></tr></thead>
        <tbody>
          ${pgRows.map(r => `<tr>
            <td><strong>${r.label}</strong></td>
            <td class="score-mono">${r.score}</td>
            <td class="score-mono">≥${r.pg}</td>
            <td class="${r.score >= r.pg ? 'lulus' : 'gagal'}">${r.score >= r.pg ? '✔ Lulus' : '✘ Belum'}</td>
          </tr>`).join('')}
        </tbody>
      </table>` : ''}
    </div>

    <div style="padding: 0 16px 8px">
      <div class="info-box">
        <strong>ℹ️ Catatan Nilai Ambang Batas</strong>
        Nilai ambang batas resmi ditetapkan tiap tahun oleh Kepmenpan-RB. Angka yang ditampilkan berdasarkan referensi formasi umum terbaru. Selalu cek pengumuman resmi BKN dan SSCASN untuk ujian yang kamu ikuti.
      </div>
    </div>

    <div style="padding: 0 16px 24px; display:flex; gap:8px;">
      <button class="btn btn-primary" style="flex:1" onclick="navigate('tryout')">🎯 Mulai Tryout</button>
      <button class="btn btn-secondary" style="flex:1" onclick="navigate('latihan')">✏️ Latihan Soal</button>
    </div>

    ${hasStats ? `
    <div style="padding: 0 16px 24px;">
      <div class="card-title" style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px">Tryout Terakhir</div>
      ${renderHistoryItem(stats.last)}
    </div>` : ''}
  </div>`;
}

function renderHistoryItem(r) {
  if (!r) return '';
  const icon = r.lulus ? '🏆' : '📝';
  const twkL = r.twk >= 65, tiuL = r.tiu >= 80, tkpL = r.tkp >= 166;
  return `<div class="history-item">
    <div class="history-icon">${icon}</div>
    <div class="history-info">
      <div class="history-date">${fmtDate(r.date)}</div>
      <div class="history-score" style="color:${r.lulus ? 'var(--teal)' : 'var(--gold)'}">${r.total}/550 ${r.lulus ? '✔ LULUS' : ''}</div>
      <div class="history-detail">TWK ${r.twk}${twkL?'✔':'✘'} · TIU ${r.tiu}${tiuL?'✔':'✘'} · TKP ${r.tkp}${tkpL?'✔':'✘'}</div>
    </div>
  </div>`;
}

/* ======= BELAJAR ======= */
function viewBelajar() {
  const cat = MATERI.find(m => m.id === App.belajarCat) || MATERI[0];
  const tabs = MATERI.map(m => `
    <button class="cat-tab ${m.id === App.belajarCat ? 'active' : ''}" onclick="setBelajarCat('${m.id}')">${m.icon} ${m.label}</button>
  `).join('');

  const accordions = cat.topics.map((t,i) => `
    <div class="accordion" id="acc-${i}">
      <button class="accordion-header" onclick="toggleAccordion(${i})">
        <span>${t.icon} ${t.title}</span>
        <span class="accordion-arrow">▾</span>
      </button>
      <div class="accordion-body" id="acc-body-${i}">
        ${t.points.map(p => `<div class="materi-point">${p}</div>`).join('')}
      </div>
    </div>
  `).join('');

  return `
  <div class="view">
    <div class="view-header">
      <div class="view-title">📚 Belajar</div>
      <div class="view-subtitle">Materi ringkas per kategori SKD</div>
    </div>
    <div class="cat-tabs">${tabs}</div>
    <div class="view-body">
      <div class="cat-info">
        <div class="cat-info-icon">${cat.icon}</div>
        <div class="cat-info-text">
          <h3>${cat.title}</h3>
          <p>${cat.desc}</p>
        </div>
      </div>
      ${accordions}
    </div>
  </div>`;
}

function setBelajarCat(catId) {
  App.belajarCat = catId;
  setHTML('app-view', viewBelajar());
  attachViewEvents('belajar');
}

function toggleAccordion(i) {
  const header = document.querySelector(`#acc-${i} .accordion-header`);
  const body   = el(`acc-body-${i}`);
  if (!header || !body) return;
  const isOpen = body.classList.contains('open');
  // close all
  document.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('open'));
  if (!isOpen) {
    body.classList.add('open');
    header.classList.add('open');
  }
}

/* ======= LATIHAN ======= */
function viewLatihan() {
  if (App.session && !App.session.finished && App.session.mode === 'latihan') {
    return viewLatihanSession();
  }
  // Setup screen
  const cats = [
    { id:'TWK', icon:'🏛️', label:'TWK', sub:'Wawasan Kebangsaan · 30 soal' },
    { id:'TIU', icon:'🧠', label:'TIU', sub:'Intelegensia Umum · 35 soal' },
    { id:'TKP', icon:'🤝', label:'TKP', sub:'Karakteristik Pribadi · 45 soal' },
    { id:'ALL', icon:'📋', label:'Semua', sub:'Campuran · 110 soal' },
  ];
  const counts = [5, 10, 20, 30];
  const showCount = App.latihanOpts.category !== 'ALL';

  return `
  <div class="view">
    <div class="view-header">
      <div class="view-title">✏️ Latihan Soal</div>
      <div class="view-subtitle">Pilih kategori dan jumlah soal</div>
    </div>
    <div class="view-body">
      <div class="setup-section">
        <h3>Kategori Soal</h3>
        <div class="cat-select-grid">
          ${cats.map(c => `
            <button class="cat-select-btn ${App.latihanOpts.category===c.id?'selected':''}" onclick="setLatihanCat('${c.id}')">
              <div class="cs-icon">${c.icon}</div>
              <div class="cs-label">${c.label}</div>
              <div class="cs-sub">${c.sub}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="setup-section" ${!showCount?'style="display:none"':''} id="count-section">
        <h3>Jumlah Soal</h3>
        <div class="count-select-row">
          ${counts.map(n => `<button class="count-btn ${App.latihanOpts.count===n?'selected':''}" onclick="setLatihanCount(${n})">${n} soal</button>`).join('')}
        </div>
      </div>

      <div class="info-box">
        <strong>Mode Latihan</strong>
        Setiap soal langsung menampilkan jawaban benar dan pembahasan setelah kamu menjawab. Cocok untuk belajar dan memperkuat pemahaman.
      </div>

      <button class="btn btn-primary btn-full" onclick="startLatihan()">Mulai Latihan →</button>

      <div style="margin-top:20px">
        <div class="card-title" style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:10px">Soal yang Ditandai (${Bookmarks.count()})</div>
        ${Bookmarks.count() > 0
          ? `<button class="btn btn-secondary btn-full" onclick="startBookmarkLatihan()">📌 Latihan Soal Ditandai</button>`
          : `<div style="font-size:0.82rem;color:var(--ink-muted)">Tandai soal saat latihan/tryout untuk belajar ulang di sini.</div>`}
      </div>
    </div>
  </div>`;
}

function setLatihanCat(catId) {
  App.latihanOpts.category = catId;
  if (catId === 'ALL') App.latihanOpts.count = 110;
  setHTML('app-view', viewLatihan());
  attachViewEvents('latihan');
}
function setLatihanCount(n) {
  App.latihanOpts.count = n;
  setHTML('app-view', viewLatihan());
  attachViewEvents('latihan');
}
function startLatihan() {
  App.session = new QuizSession({
    mode: 'latihan',
    category: App.latihanOpts.category,
    count: App.latihanOpts.count,
    shuffle: true,
  });
  App.session.startTimer((elapsed, remaining) => {
    const timerEl = el('quiz-timer');
    if (timerEl) { timerEl.textContent = fmtTime(elapsed); }
  });
  setHTML('app-view', viewLatihanSession());
  attachViewEvents('latihan');
}
function startBookmarkLatihan() {
  const bm = Bookmarks.getAll();
  const ids = Object.keys(bm);
  if (!ids.length) { showToast('Belum ada soal yang ditandai'); return; }
  const allQ = [...TWK_QUESTIONS, ...TIU_QUESTIONS, ...TKP_QUESTIONS];
  const pool = allQ.filter(q => ids.includes(q.id));
  // temporarily extend the engine via custom pool
  App.session = new QuizSession({ mode:'latihan', category:'ALL', count: pool.length, shuffle: false });
  App.session.questions = pool;
  App.session.answers = new Array(pool.length).fill(null);
  App.session.flagged = new Array(pool.length).fill(false);
  App.session.startTimer((elapsed) => { const t=el('quiz-timer'); if(t) t.textContent=fmtTime(elapsed); });
  setHTML('app-view', viewLatihanSession());
  attachViewEvents('latihan');
}

function viewLatihanSession() {
  const s = App.session;
  if (!s) return viewLatihan();
  const q = s.currentQuestion;
  const userAns = s.currentAnswer;
  const showExpl = userAns !== null; // latihan: tampilkan langsung
  const result = showExpl ? s.getQuestionResult(s.current) : null;

  const optionsHtml = q.options.map((opt, i) => {
    let cls = 'option-btn';
    if (userAns !== null) {
      if (q.category === 'TKP') {
        if (i === userAns) cls += ' selected';
      } else {
        if (i === q.answer) cls += ' correct';
        else if (i === userAns && userAns !== q.answer) cls += ' wrong';
      }
    } else if (i === userAns) {
      cls += ' selected';
    }
    const scoreTag = q.category === 'TKP'
      ? `<span class="option-score">${q.scores[i]}</span>` : '';
    return `<button class="${cls}" onclick="answerLatihan(${i})" ${userAns !== null ? 'disabled' : ''}>
      <span class="option-letter">${LETTERS[i]}</span>
      <span style="flex:1">${opt}</span>
      ${scoreTag}
    </button>`;
  }).join('');

  const explHtml = showExpl ? `
    <div class="explanation-box">
      <div class="expl-title">💬 Pembahasan</div>
      ${q.category === 'TKP'
        ? `<div style="margin-bottom:6px"><strong>Skor pilihan kamu: ${q.scores[userAns]}/5</strong></div>`
        : `<div style="margin-bottom:6px">${result.correct ? '✅ <strong>Benar!</strong>' : `❌ <strong>Salah.</strong> Jawaban benar: <strong>${LETTERS[q.answer]}</strong>`}</div>`}
      ${q.explanation}
    </div>` : '';

  const isBm = Bookmarks.has(q.id);
  const isDone = s.finished || (s.current === s.questions.length - 1 && userAns !== null);

  return `
  <div class="view">
    <div class="quiz-header">
      <span class="quiz-timer" id="quiz-timer">00:00</span>
      <div class="progress-bar-wrap">
        <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${s.progress}%"></div></div>
      </div>
      <span class="quiz-count">${s.totalAnswered}/${s.questions.length}</span>
      <button class="q-flag-btn ${isBm?'flagged':''}" id="bm-btn" onclick="toggleBookmark()" title="Tandai soal">📌</button>
    </div>

    <div class="question-wrap">
      <div class="q-meta">
        <span class="q-num">${s.current + 1} / ${s.questions.length}</span>
        <span class="q-cat-badge ${q.category}">${q.category}</span>
        <span class="q-sub">${q.sub}</span>
      </div>
      <div class="question-text">${q.question}</div>
    </div>

    <div class="options-list">${optionsHtml}</div>
    ${explHtml}

    <div class="quiz-nav">
      <button class="btn btn-secondary" onclick="prevQuestionLatihan()" ${s.current===0?'disabled':''}>◀ Prev</button>
      ${s.current < s.questions.length - 1
        ? `<button class="btn btn-primary" onclick="nextQuestionLatihan()" ${userAns===null?'disabled':''}>Next ▶</button>`
        : `<button class="btn btn-primary" onclick="finishLatihan()">Selesai ✓</button>`}
    </div>
  </div>`;
}

function answerLatihan(optIdx) {
  if (!App.session || App.session.currentAnswer !== null) return;
  App.session.answer(optIdx);
  setHTML('app-view', viewLatihanSession());
  attachViewEvents('latihan');
}
function nextQuestionLatihan() {
  if (!App.session) return;
  App.session.next();
  setHTML('app-view', viewLatihanSession());
  attachViewEvents('latihan');
}
function prevQuestionLatihan() {
  if (!App.session) return;
  App.session.prev();
  setHTML('app-view', viewLatihanSession());
  attachViewEvents('latihan');
}
function finishLatihan() {
  if (!App.session) return;
  App.session.finish();
  App.session = null;
  navigate('latihan');
  showToast('Latihan selesai! 🎉');
}
function toggleBookmark() {
  if (!App.session) return;
  const qId = App.session.currentQuestion.id;
  const isNowBm = Bookmarks.toggle(qId);
  const bmBtn = el('bm-btn');
  if (bmBtn) { bmBtn.classList.toggle('flagged', isNowBm); }
  showToast(isNowBm ? '📌 Soal ditandai' : 'Tanda dibatalkan');
}

/* ======= TRYOUT ======= */
function viewTryout() {
  if (App.tryoutPhase === 'running' && App.session && !App.session.finished) {
    return viewTryoutSession();
  }
  if (App.tryoutPhase === 'result' && App.tryoutResult) {
    return viewTryoutResult();
  }
  return viewTryoutSetup();
}

function viewTryoutSetup() {
  return `
  <div class="view">
    <div class="view-header">
      <div class="view-title">🎯 Tryout SKD</div>
      <div class="view-subtitle">Simulasi ujian resmi 110 soal · 100 menit</div>
    </div>
    <div class="view-body">
      <div class="info-box">
        <strong>📋 Struktur Tryout</strong>
        TWK 30 soal · TIU 35 soal · TKP 45 soal = 110 soal dalam 100 menit.<br>
        Nilai ambang batas (formasi umum): TWK ≥65 · TIU ≥80 · TKP ≥166.<br>
        Semua subtes harus lulus secara bersamaan.
      </div>

      <div class="card" style="margin-bottom:12px">
        <h3 style="font-weight:700;font-size:0.9rem;margin-bottom:10px">⚠️ Sebelum Mulai</h3>
        <ul style="font-size:0.83rem;line-height:1.8;color:var(--ink-soft);list-style:disc;padding-left:18px">
          <li>Pastikan kamu punya waktu 100 menit penuh tanpa gangguan.</li>
          <li>Tryout ini mensimulasikan kondisi ujian nyata — tidak ada pembahasan saat ujian berlangsung.</li>
          <li>Pembahasan ditampilkan setelah seluruh soal selesai dikerjakan.</li>
          <li>Timer berjalan otomatis dan tidak bisa dijeda.</li>
        </ul>
      </div>

      <div style="display:flex;gap:8px">
        <button class="btn btn-primary btn-full" style="font-size:1rem;padding:16px" onclick="startTryout()">🚀 Mulai Tryout Sekarang</button>
      </div>

      <div style="margin-top:20px">
        <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:10px">Riwayat Tryout</div>
        ${renderRiwayat()}
      </div>
    </div>
  </div>`;
}

function startTryout() {
  App.session = new QuizSession({ mode:'tryout', shuffle: true });
  App.tryoutPhase = 'running';
  document.body.classList.add('exam-mode');
  App.session.startTimer(
    (elapsed, remaining) => {
      const timerEl = el('quiz-timer');
      if (timerEl) {
        timerEl.textContent = fmtTime(remaining);
        timerEl.className = 'quiz-timer' + (remaining < 300 ? ' danger' : remaining < 600 ? ' warning' : '');
      }
    },
    () => { // time up
      finishTryout(true);
    }
  );
  setHTML('app-view', viewTryoutSession());
  attachViewEvents('tryout');
}

function viewTryoutSession() {
  const s = App.session;
  if (!s) return viewTryoutSetup();
  const q = s.currentQuestion;
  const userAns = s.currentAnswer;
  const remaining = SKD_CONFIG.DURATION_SEC - s.elapsed;

  const optionsHtml = q.options.map((opt, i) => {
    const cls = 'option-btn' + (i === userAns ? ' selected' : '');
    const scoreTag = q.category === 'TKP'
      ? `<span class="option-score">${q.scores[i]}</span>` : '';
    return `<button class="${cls}" onclick="answerTryout(${i})">
      <span class="option-letter">${LETTERS[i]}</span>
      <span style="flex:1">${opt}</span>
      ${scoreTag}
    </button>`;
  }).join('');

  const isFlagged = s.isCurrentFlagged;
  const isLast = s.current === s.questions.length - 1;

  return `
  <div class="view" style="background:var(--navy-950)">
    <div class="quiz-header">
      <span class="quiz-timer quiz-timer--countdown ${remaining<300?'danger':remaining<600?'warning':''}" id="quiz-timer">${fmtTime(Math.max(0, remaining))}</span>
      <div class="progress-bar-wrap">
        <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${s.progress}%"></div></div>
      </div>
      <span class="quiz-count">${s.current+1}/${s.questions.length}</span>
    </div>

    <div class="question-wrap">
      <div class="q-meta">
        <span class="q-num">${s.current + 1} / ${s.questions.length}</span>
        <span class="q-cat-badge ${q.category}">${q.category}</span>
        <span class="q-sub">${q.sub}</span>
        <button class="q-flag-btn ${isFlagged?'flagged':''}" onclick="flagTryout()" title="Tandai soal">⚑</button>
      </div>
      <div class="question-text">${q.question}</div>
    </div>

    <div class="options-list">${optionsHtml}</div>

    <div class="quiz-nav">
      <button class="btn btn-secondary" onclick="prevTryout()" ${s.current===0?'disabled':''}>◀</button>
      <button class="btn btn-secondary" onclick="showGridNav()">☰ ${s.totalAnswered}/${s.questions.length}</button>
      ${isLast
        ? `<button class="btn btn-primary" onclick="confirmFinishTryout()">Selesai ✓</button>`
        : `<button class="btn btn-primary" onclick="nextTryout()">▶</button>`}
    </div>

    <div id="grid-nav-modal"></div>
  </div>`;
}

function answerTryout(optIdx) {
  if (!App.session) return;
  App.session.answer(optIdx);
  // re-render just the options area
  const optsList = document.querySelector('.options-list');
  if (optsList) {
    const s = App.session;
    const q = s.currentQuestion;
    optsList.innerHTML = q.options.map((opt, i) => {
      const cls = 'option-btn' + (i === optIdx ? ' selected' : '');
      const scoreTag = q.category === 'TKP' ? `<span class="option-score">${q.scores[i]}</span>` : '';
      return `<button class="${cls}" onclick="answerTryout(${i})">
        <span class="option-letter">${LETTERS[i]}</span>
        <span style="flex:1">${opt}</span>${scoreTag}
      </button>`;
    }).join('');
    // update count
    const countEl = document.querySelector('.quiz-count');
    if (countEl) countEl.textContent = `${s.current+1}/${s.questions.length}`;
  }
}
function nextTryout() { if (App.session && App.session.next()) { setHTML('app-view', viewTryoutSession()); attachViewEvents('tryout'); } }
function prevTryout() { if (App.session && App.session.prev()) { setHTML('app-view', viewTryoutSession()); attachViewEvents('tryout'); } }
function flagTryout() { if (App.session) { App.session.toggleFlag(); setHTML('app-view', viewTryoutSession()); attachViewEvents('tryout'); } }

function showGridNav() {
  const s = App.session;
  if (!s) return;
  const btns = s.questions.map((q, i) => {
    let cls = 'q-grid-btn';
    if (i === s.current) cls += ' current';
    else if (s.answers[i] !== null) cls += ' answered';
    if (s.flagged[i]) cls += ' flagged';
    return `<button class="${cls}" onclick="gridNavGo(${i})">${i+1}</button>`;
  }).join('');

  const legend = [
    { cls:'q-grid-btn current', dot:'background:var(--gold)', label:'Soal saat ini' },
    { cls:'', dot:'background:var(--gold-light);border:1.5px solid var(--gold)', label:'Sudah dijawab' },
    { cls:'', dot:'background:var(--paper-card);border:1.5px solid var(--paper-dim)', label:'Belum dijawab' },
    { cls:'', dot:'background:transparent;border:1.5px solid var(--maroon)', label:'Ditandai' },
  ].map(l => `<div class="gl-item"><div class="gl-dot" style="${l.dot}"></div>${l.label}</div>`).join('');

  const unanswered = s.questions.length - s.totalAnswered;

  el('grid-nav-modal').innerHTML = `
    <div class="grid-nav-modal" onclick="closeGridNav(event)">
      <div class="grid-nav-sheet">
        <h3>Navigasi Soal · ${s.totalAnswered}/${s.questions.length} dijawab${unanswered>0?` · <span style="color:var(--maroon)">${unanswered} belum</span>`:''}</h3>
        <div class="q-grid">${btns}</div>
        <div class="grid-legend">${legend}</div>
      </div>
    </div>`;
}
function closeGridNav(e) {
  if (e.target.classList.contains('grid-nav-modal')) el('grid-nav-modal').innerHTML = '';
}
function gridNavGo(i) {
  if (App.session) { App.session.goTo(i); el('grid-nav-modal').innerHTML = ''; setHTML('app-view', viewTryoutSession()); attachViewEvents('tryout'); }
}

function confirmFinishTryout() {
  const s = App.session;
  if (!s) return;
  const unanswered = s.questions.length - s.totalAnswered;
  if (unanswered > 0) {
    if (!confirm(`Masih ada ${unanswered} soal belum dijawab. Yakin selesai sekarang?`)) return;
  }
  finishTryout(false);
}

function finishTryout(timeUp) {
  if (!App.session) return;
  const result = App.session.finish();
  App.tryoutResult = result;
  // Save to history
  History.add({
    date: result.date,
    mode: 'tryout',
    duration_sec: result.durationSec,
    twk: result.twk.score,
    tiu: result.tiu.score,
    tkp: result.tkp.score,
    total: result.total,
    lulus: result.lulus,
  });
  App.tryoutPhase = 'result';
  document.body.classList.remove('exam-mode');
  setHTML('app-view', viewTryoutResult());
  attachViewEvents('tryout');
  // Confetti hanya jika lulus
  if (result.lulus) {
    setTimeout(() => buildConfettiBurst('confetti-container'), 300);
  }
}

function viewTryoutResult() {
  const r = App.tryoutResult;
  if (!r) return viewTryoutSetup();
  const lulus = r.lulus;
  const icon  = lulus ? '🏆' : '📝';
  const title = lulus ? 'LULUS SKD!' : 'Belum Lulus';
  const sub   = lulus ? 'Selamat! Kamu memenuhi semua nilai ambang batas.' : 'Cek subtes mana yang masih perlu ditingkatkan.';

  const radarSvg = buildRadarChart({ twk: r.twk.score, tiu: r.tiu.score, tkp: r.tkp.score }, 270, 240);

  const subtests = [
    { key:'twk', label:'TWK · Tes Wawasan Kebangsaan', d: r.twk },
    { key:'tiu', label:'TIU · Tes Intelegensia Umum',  d: r.tiu },
    { key:'tkp', label:'TKP · Tes Karakteristik Pribadi', d: r.tkp },
  ];

  const subtestHtml = subtests.map(st => {
    const d = st.d;
    const barSvg = buildScoreBar(d.score, d.max, d.passGrade, d.lulus ? '#2E6B57' : '#C9974C', 220);
    const detail = st.key === 'tkp'
      ? `${d.answered} soal dijawab · Rata-rata ${d.answered ? (d.score/d.answered).toFixed(1) : 0}/soal`
      : `${d.correct || 0} benar · ${d.answered - (d.correct||0)} salah · ${d.total - d.answered} kosong`;
    return `<div class="subtest-row">
      <div class="subtest-row-head">
        <span class="label">${st.label}</span>
        <span class="status ${d.lulus?'lulus':'gagal'}">${d.lulus ? '✔ Lulus' : '✘ Belum'}</span>
      </div>
      <div class="score-row">
        <span class="score-num" style="color:${d.lulus?'var(--teal)':'var(--gold)'}">${d.score}</span>
        ${barSvg}
        <span style="font-family:var(--ff-mono);font-size:0.72rem;color:var(--ink-muted)">/${d.max}</span>
      </div>
      <div class="score-detail">Ambang: ≥${d.passGrade} · ${detail}</div>
    </div>`;
  }).join('');

  return `
  <div class="view">
    <div class="result-header" style="position:relative;overflow:hidden">
      <div id="confetti-container" style="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none"></div>
      <div class="result-status">${icon}</div>
      <div class="result-title">${title}</div>
      <div class="result-sub">${sub}</div>
      <div class="result-total">${r.total}</div>
      <div class="result-total-sub">dari 550 poin · ${fmtTime(r.durationSec)}</div>
    </div>

    <div style="margin:16px 16px 0">
      <div class="chart-card" style="margin:0 0 12px">
        <div class="card-title">📊 Profil Nilai</div>
        ${radarSvg}
      </div>
    </div>

    <div class="subtest-scores">${subtestHtml}</div>

    <div style="padding:16px;display:flex;flex-direction:column;gap:8px">
      <button class="btn btn-secondary btn-full" onclick="reviewTryout()">🔍 Review Soal & Pembahasan</button>
      <button class="btn btn-primary btn-full" onclick="resetTryout()">🔄 Tryout Ulang</button>
      <button class="btn btn-ghost btn-full" onclick="navigate('beranda')">← Kembali ke Beranda</button>
    </div>
  </div>`;
}

function reviewTryout() {
  if (!App.session && App.tryoutResult) {
    // session masih ada (finish tidak null session)
  }
  // Buka review view — gunakan session yang ada
  if (App.session) {
    App.session.current = 0;
    App.tryoutPhase = 'running'; // pakai flag berbeda
    setHTML('app-view', viewTryoutReview(0));
    attachViewEvents('tryout');
  }
}

function viewTryoutReview(idx) {
  const s = App.session;
  if (!s) return viewTryoutResult();
  const q = s.questions[idx];
  const userAns = s.answers[idx];
  const res = s.getQuestionResult(idx);

  const optionsHtml = q.options.map((opt, i) => {
    let cls = 'option-btn';
    if (q.category === 'TKP') {
      if (i === userAns) cls += ' selected';
    } else {
      if (i === q.answer) cls += ' correct';
      if (i === userAns && userAns !== q.answer) cls += ' wrong';
    }
    const scoreTag = q.category === 'TKP' ? `<span class="option-score">${q.scores[i]}</span>` : '';
    return `<button class="${cls}" disabled>
      <span class="option-letter">${LETTERS[i]}</span>
      <span style="flex:1">${opt}</span>${scoreTag}
    </button>`;
  }).join('');

  const isLast = idx === s.questions.length - 1;

  return `
  <div class="view">
    <div class="quiz-header">
      <button class="btn btn-ghost btn-sm" onclick="setHTML('app-view', viewTryoutResult()); attachViewEvents('tryout')">← Hasil</button>
      <div class="progress-bar-wrap" style="flex:1;margin:0 8px">
        <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${Math.round(((idx+1)/s.questions.length)*100)}%"></div></div>
      </div>
      <span class="quiz-count">${idx+1}/${s.questions.length}</span>
    </div>
    <div class="question-wrap">
      <div class="q-meta">
        <span class="q-num">${idx+1} / ${s.questions.length}</span>
        <span class="q-cat-badge ${q.category}">${q.category}</span>
        <span class="q-sub">${q.sub}</span>
      </div>
      <div class="question-text">${q.question}</div>
    </div>
    <div class="options-list">${optionsHtml}</div>
    <div class="explanation-box">
      <div class="expl-title">💬 Pembahasan</div>
      ${q.category === 'TKP'
        ? (userAns !== null ? `<div style="margin-bottom:6px"><strong>Pilihan kamu: ${LETTERS[userAns]} (skor ${q.scores[userAns]})</strong></div>` : '<div style="margin-bottom:6px"><em>Tidak dijawab (skor 0)</em></div>')
        : (userAns === null ? '<div style="margin-bottom:6px"><em>Tidak dijawab</em></div>'
           : `<div style="margin-bottom:6px">${res.correct ? '✅ <strong>Benar!</strong>' : `❌ <strong>Salah.</strong> Jawaban benar: <strong>${LETTERS[q.answer]}</strong>`}</div>`)}
      ${q.explanation}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-secondary" onclick="setHTML('app-view', viewTryoutReview(${idx-1})); attachViewEvents('tryout')" ${idx===0?'disabled':''}>◀ Prev</button>
      ${isLast
        ? `<button class="btn btn-primary" onclick="setHTML('app-view', viewTryoutResult()); attachViewEvents('tryout')">✓ Selesai Review</button>`
        : `<button class="btn btn-primary" onclick="setHTML('app-view', viewTryoutReview(${idx+1})); attachViewEvents('tryout')">Next ▶</button>`}
    </div>
  </div>`;
}

function resetTryout() {
  App.tryoutPhase = 'setup';
  App.tryoutResult = null;
  App.session = null;
  setHTML('app-view', viewTryoutSetup());
  attachViewEvents('tryout');
}

function renderRiwayat() {
  const list = History.getAll().filter(r => r.mode === 'tryout').slice(0, 5);
  if (!list.length) return `<div class="history-empty"><div class="hi-icon">📋</div><p>Belum ada riwayat tryout.<br>Mulai tryout pertamamu sekarang!</p></div>`;
  return list.map(renderHistoryItem).join('');
}

/* ======= TIPS ======= */
function viewTips() {
  const cat = TIPS.find(t => t.id === App.tipsCat) || TIPS[0];
  const tabs = TIPS.map(t => `
    <button class="cat-tab ${t.id === App.tipsCat ? 'active' : ''}" onclick="setTipsCat('${t.id}')">${t.icon} ${t.label}</button>
  `).join('');

  const sectionsHtml = cat.sections.map(s => `
    <div class="tips-section">
      <div class="tips-card">
        <div class="tips-section-heading">${s.heading}</div>
        <div class="tips-body">${s.body}</div>
      </div>
    </div>
  `).join('');

  return `
  <div class="view">
    <div class="view-header">
      <div class="view-title">💡 Tips & Trik</div>
      <div class="view-subtitle">Strategi jitu lulus SKD CPNS</div>
    </div>
    <div class="cat-tabs">${tabs}</div>
    <div class="view-body">
      <h2 style="font-size:1rem;font-weight:700;margin-bottom:14px">${cat.icon} ${cat.title}</h2>
      ${sectionsHtml}
    </div>
  </div>`;
}

function setTipsCat(catId) {
  App.tipsCat = catId;
  setHTML('app-view', viewTips());
  attachViewEvents('tips');
}

/* ======= EVENT ATTACHMENT ======= */
function attachViewEvents(route) {
  // Most events are inline onclick; this handles keyboard shortcuts etc.
  // Keep for future extensibility
}

/* ======= INIT ======= */
window.addEventListener('DOMContentLoaded', () => {
  const route = window.location.hash.replace('#','') || 'beranda';
  App.currentRoute = ['beranda','belajar','latihan','tryout','tips'].includes(route) ? route : 'beranda';
  renderNav();
  renderView(App.currentRoute);
});
