/* ============================================================
   APP.JS v2 — Animated Edition
   Router · Views · Nav · Interactive Animations
   ============================================================ */

/* ======= STATE ======= */
const App = {
  session: null,
  currentRoute: "beranda",
  latihanOpts: { category: "TWK", count: 20 },
  tryoutPhase: "setup",
  tryoutResult: null,
  belajarCat: "twk",
  tipsCat: "umum",
  streak: 0,
  totalCorrectSession: 0,
};

/* ======= UTILS ======= */
function el(id) {
  return document.getElementById(id);
}
function setHTML(id, html) {
  const e = el(id);
  if (e) e.innerHTML = html;
}
function fmtTime(sec) {
  const m = Math.floor(Math.abs(sec) / 60),
    s = Math.abs(sec) % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}
function fmtDate(isoStr) {
  return new Date(isoStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
const LETTERS = ["A", "B", "C", "D", "E"];

/* ======= RIPPLE ======= */
function addRipple(btn, e) {
  const r = document.createElement("span");
  r.className = "ripple";
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.5;
  const x = (e ? e.clientX - rect.left : rect.width / 2) - size / 2;
  const y = (e ? e.clientY - rect.top : rect.height / 2) - size / 2;
  r.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
  btn.appendChild(r);
  setTimeout(() => r.remove(), 600);
}

/* ======= FEEDBACK ANIMATIONS ======= */
function showFeedbackFlash(type) {
  // type: 'correct' | 'wrong' | 'tkp'
  const existing = document.querySelector(".feedback-flash");
  if (existing) existing.remove();

  const icons = { correct: "✅", wrong: "❌", tkp: "⭐" };
  const div = document.createElement("div");
  div.className = `feedback-flash ${type}-flash`;
  div.innerHTML = `<span class="feedback-icon">${icons[type]}</span>`;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 650);
}

function spawnParticles(x, y, colors) {
  const container = document.createElement("div");
  container.className = "particle-container";
  document.body.appendChild(container);
  const count = 14;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const angle = (i / count) * 360;
    const dist = 60 + Math.random() * 80;
    const rad = (angle * Math.PI) / 180;
    const tx = Math.cos(rad) * dist;
    const ty = Math.sin(rad) * dist - 30;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dur = (0.5 + Math.random() * 0.4).toFixed(2);
    const delay = (Math.random() * 0.1).toFixed(2);
    p.style.cssText = `left:${x}px;top:${y}px;background:${color};--tx:${tx}px;--ty:${ty}px;--dur:${dur}s;--delay:${delay}s`;
    container.appendChild(p);
  }
  setTimeout(() => container.remove(), 1200);
}

function showStreakBadge(streak) {
  const existing = document.querySelector(".streak-badge");
  if (existing) existing.remove();
  if (streak < 2) return;

  const badge = document.createElement("div");
  badge.className = "streak-badge";
  badge.style.cssText = "position:fixed;top:80px;right:16px;z-index:400";
  const emojis = { 2: "🔥", 3: "🔥🔥", 5: "💥", 8: "⚡", 10: "🌟" };
  const icon =
    emojis[streak] || (streak >= 10 ? "🌟" : streak >= 5 ? "⚡" : "🔥");
  badge.innerHTML = `${icon} ${streak}× Beruntun!`;
  document.body.appendChild(badge);
  setTimeout(() => {
    badge.style.opacity = "0";
    badge.style.transition = "opacity 0.3s";
    setTimeout(() => badge.remove(), 400);
  }, 2000);
}

/* ======= TOAST ======= */
function showToast(msg, dur) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove("show"), dur || 2000);
}

/* ======= ROUTER ======= */
function navigate(route) {
  App.currentRoute = route;
  window.location.hash = route;
  renderNav();
  renderView(route);
}
window.addEventListener("hashchange", () => {
  const route = window.location.hash.replace("#", "") || "beranda";
  if (["beranda", "belajar", "latihan", "tryout", "tips"].includes(route)) {
    App.currentRoute = route;
    renderNav();
    renderView(route);
  }
});

/* ======= NAV ======= */
const NAV_ITEMS = [
  { id: "beranda", icon: "🏠", label: "Beranda" },
  { id: "belajar", icon: "📚", label: "Belajar" },
  { id: "latihan", icon: "✏️", label: "Latihan" },
  { id: "tryout", icon: "🎯", label: "Tryout" },
  { id: "tips", icon: "💡", label: "Tips" },
];
function renderNav() {
  const nav = el("bottom-nav");
  if (!nav) return;
  nav.innerHTML = NAV_ITEMS.map(
    (n) => `
    <button class="nav-item ${App.currentRoute === n.id ? "active" : ""}" onclick="navigate('${n.id}')">
      <span class="nav-icon">${n.icon}</span>
      <span class="nav-label">${n.label}</span>
    </button>`,
  ).join("");
  // Ripple on nav items
  nav
    .querySelectorAll(".nav-item")
    .forEach((b) => b.addEventListener("click", (e) => addRipple(b, e)));
}

/* ======= VIEW ROUTER ======= */
function renderView(route) {
  if (route !== "tryout") document.body.classList.remove("exam-mode");
  const views = {
    beranda: viewBeranda,
    belajar: viewBelajar,
    latihan: viewLatihan,
    tryout: viewTryout,
    tips: viewTips,
  };
  setHTML("app-view", (views[route] || viewBeranda)());
  // Attach ripple to all .btn elements
  document.querySelectorAll("#app-view .btn").forEach((b) => {
    b.addEventListener("click", (e) => addRipple(b, e));
  });
}

/* ======= BERANDA ======= */
function viewBeranda() {
  const stats = History.getStats();
  const scores = stats
    ? { twk: stats.avgTWK, tiu: stats.avgTIU, tkp: stats.avgTKP }
    : { twk: 0, tiu: 0, tkp: 0 };
  const radarSvg = buildRadarChart(scores, 260, 230);
  const pgRows = [
    { label: "TWK", pg: 65, max: 150, score: scores.twk },
    { label: "TIU", pg: 80, max: 175, score: scores.tiu },
    { label: "TKP", pg: 166, max: 225, score: scores.tkp },
  ];
  return `
  <div class="view">
    <div class="hero-banner">
      <div class="hero-badge">📋 Simulasi SKD CPNS</div>
      <div class="hero-title">Siap Lulus<br>SKD CPNS</div>
      <div class="hero-sub">325 soal bank · Tryout 110 soal acak tiap sesi</div>
    </div>
    <div class="quick-stats">
      <div class="stat-card"><div class="stat-label">Tryout</div><div class="stat-value" style="color:var(--gold)">${stats ? stats.count : "—"}</div><div class="stat-sub">sesi</div></div>
      <div class="stat-card"><div class="stat-label">Rata-rata</div><div class="stat-value" style="color:var(--teal)">${stats ? stats.avgTotal : "—"}</div><div class="stat-sub">/550</div></div>
      <div class="stat-card"><div class="stat-label">Lulus</div><div class="stat-value" style="color:var(--maroon)">${stats ? stats.lulusCount : "—"}</div><div class="stat-sub">kali</div></div>
    </div>
    <div class="chart-card">
      <div class="card-title">📊 Profil Nilai Rata-rata</div>
      ${stats ? radarSvg : `<div style="text-align:center;padding:20px;color:var(--ink-muted);font-size:0.82rem">Selesaikan tryout pertama untuk melihat grafik ini.</div>`}
      ${stats ? `<table class="pg-table" style="margin-top:14px"><thead><tr><th>Subtes</th><th>Rata-rata</th><th>Ambang</th><th>Status</th></tr></thead><tbody>${pgRows.map((r) => `<tr><td><strong>${r.label}</strong></td><td class="score-mono">${r.score}</td><td class="score-mono">≥${r.pg}</td><td class="${r.score >= r.pg ? "lulus" : "gagal"}">${r.score >= r.pg ? "✔ Lulus" : "✘ Belum"}</td></tr>`).join("")}</tbody></table>` : ""}
    </div>
    <div style="padding:0 16px 8px">
      <div class="info-box">
        <strong>ℹ️ Catatan Nilai Ambang Batas</strong>
        Ditetapkan ulang tiap tahun oleh Kepmenpan-RB. Selalu cek pengumuman resmi BKN/SSCASN untuk ujian yang kamu ikuti.
      </div>
    </div>
    <div style="padding:0 16px 24px;display:flex;gap:8px">
      <button class="btn btn-primary" style="flex:1" onclick="navigate('tryout')">🎯 Mulai Tryout</button>
      <button class="btn btn-secondary" style="flex:1" onclick="navigate('latihan')">✏️ Latihan Soal</button>
    </div>
    ${stats ? `<div style="padding:0 16px 24px"><div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px">Tryout Terakhir</div>${renderHistoryItem(stats.last)}</div>` : ""}
  </div>`;
}
function renderHistoryItem(r) {
  if (!r) return "";
  const icon = r.lulus ? "🏆" : "📝";
  return `<div class="history-item">
    <div class="history-icon">${icon}</div>
    <div class="history-info">
      <div class="history-date">${fmtDate(r.date)}</div>
      <div class="history-score" style="color:${r.lulus ? "var(--teal)" : "var(--gold)"}">${r.total}/550 ${r.lulus ? "✔ LULUS" : ""}</div>
      <div class="history-detail">TWK ${r.twk}${r.twk >= 65 ? "✔" : "✘"} · TIU ${r.tiu}${r.tiu >= 80 ? "✔" : "✘"} · TKP ${r.tkp}${r.tkp >= 166 ? "✔" : "✘"}</div>
    </div>
  </div>`;
}

/* ======= BELAJAR ======= */
function viewBelajar() {
  const cat = MATERI.find((m) => m.id === App.belajarCat) || MATERI[0];
  const tabs = MATERI.map(
    (m) =>
      `<button class="cat-tab ${m.id === App.belajarCat ? "active" : ""}" onclick="setBelajarCat('${m.id}')">${m.icon} ${m.label}</button>`,
  ).join("");
  const accordions = cat.topics
    .map(
      (t, i) => `
    <div class="accordion" id="acc-${i}">
      <button class="accordion-header" onclick="toggleAccordion(${i})">
        <span>${t.icon} ${t.title}</span><span class="accordion-arrow">▾</span>
      </button>
      <div class="accordion-body" id="acc-body-${i}">
        ${t.points.map((p) => `<div class="materi-point">${p}</div>`).join("")}
      </div>
    </div>`,
    )
    .join("");
  return `
  <div class="view">
    <div class="view-header"><div class="view-title">📚 Belajar</div><div class="view-subtitle">Materi ringkas per kategori SKD</div></div>
    <div class="cat-tabs">${tabs}</div>
    <div class="view-body">
      <div class="cat-info">
        <div class="cat-info-icon">${cat.icon}</div>
        <div class="cat-info-text"><h3>${cat.title}</h3><p>${cat.desc}</p></div>
      </div>
      ${accordions}
    </div>
  </div>`;
}
function setBelajarCat(id) {
  App.belajarCat = id;
  renderView("belajar");
}
function toggleAccordion(i) {
  const header = document.querySelector(`#acc-${i} .accordion-header`),
    body = el(`acc-body-${i}`);
  if (!header || !body) return;
  const isOpen = body.classList.contains("open");
  document
    .querySelectorAll(".accordion-body")
    .forEach((b) => b.classList.remove("open"));
  document
    .querySelectorAll(".accordion-header")
    .forEach((h) => h.classList.remove("open"));
  if (!isOpen) {
    body.classList.add("open");
    header.classList.add("open");
  }
}

/* ======= LATIHAN SETUP ======= */
function viewLatihan() {
  if (App.session && !App.session.finished && App.session.mode === "latihan")
    return viewLatihanSession();
  const cats = [
    {
      id: "TWK",
      icon: "🏛️",
      label: "TWK",
      sub: "Wawasan Kebangsaan · 30 soal",
    },
    { id: "TIU", icon: "🧠", label: "TIU", sub: "Intelegensia Umum · 35 soal" },
    {
      id: "TKP",
      icon: "🤝",
      label: "TKP",
      sub: "Karakteristik Pribadi · 45 soal",
    },
    { id: "ALL", icon: "📋", label: "Semua", sub: "Campuran · 110 soal" },
  ];
  const counts = [10, 20, 30, 50];
  const showCount = App.latihanOpts.category !== "ALL";
  return `
  <div class="view">
    <div class="view-header"><div class="view-title">✏️ Latihan Soal</div><div class="view-subtitle">Pilih kategori dan jumlah soal</div></div>
    <div class="view-body">
      <div class="setup-section">
        <h3>Kategori Soal</h3>
        <div class="cat-select-grid">${cats
          .map(
            (c) => `
          <button class="cat-select-btn ${App.latihanOpts.category === c.id ? "selected" : ""}" onclick="setLatihanCat('${c.id}')">
            <div class="cs-icon">${c.icon}</div><div class="cs-label">${c.label}</div><div class="cs-sub">${c.sub}</div>
          </button>`,
          )
          .join("")}</div>
      </div>
      <div class="setup-section" ${!showCount ? 'style="display:none"' : ""}>
        <h3>Jumlah Soal</h3>
        <div class="count-select-row">${counts.map((n) => `<button class="count-btn ${App.latihanOpts.count === n ? "selected" : ""}" onclick="setLatihanCount(${n})">${n} soal</button>`).join("")}</div>
      </div>
      <div class="info-box"><strong>Mode Latihan</strong>Jawaban benar dan pembahasan langsung muncul setelah kamu memilih. Cocok untuk belajar dan memperkuat pemahaman.</div>
      <button class="btn btn-primary btn-full" onclick="startLatihan()">Mulai Latihan →</button>
      <div style="margin-top:20px">
        <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:10px">Soal yang Ditandai (${Bookmarks.count()})</div>
        ${Bookmarks.count() > 0 ? `<button class="btn btn-secondary btn-full" onclick="startBookmarkLatihan()">📌 Latihan Soal Ditandai</button>` : `<div style="font-size:0.82rem;color:var(--ink-muted)">Tandai soal saat latihan/tryout untuk belajar ulang di sini.</div>`}
      </div>
    </div>
  </div>`;
}
function setLatihanCat(id) {
  App.latihanOpts.category = id;
  if (id === "ALL") App.latihanOpts.count = 110;
  renderView("latihan");
}
function setLatihanCount(n) {
  App.latihanOpts.count = n;
  renderView("latihan");
}
function startLatihan() {
  App.streak = 0;
  App.totalCorrectSession = 0;
  App.session = new QuizSession({
    mode: "latihan",
    category: App.latihanOpts.category,
    count: App.latihanOpts.count,
    shuffle: true,
  });
  App.session.startTimer((elapsed) => {
    const t = el("quiz-timer");
    if (t) t.textContent = fmtTime(elapsed);
  });
  renderView("latihan");
}
function startBookmarkLatihan() {
  const ids = Object.keys(Bookmarks.getAll());
  if (!ids.length) {
    showToast("Belum ada soal yang ditandai");
    return;
  }
  const pool = [...TWK_QUESTIONS, ...TIU_QUESTIONS, ...TKP_QUESTIONS].filter(
    (q) => ids.includes(q.id),
  );
  App.streak = 0;
  App.totalCorrectSession = 0;
  App.session = new QuizSession({
    mode: "latihan",
    category: "ALL",
    count: pool.length,
    shuffle: false,
  });
  App.session.questions = pool;
  App.session.answers = new Array(pool.length).fill(null);
  App.session.flagged = new Array(pool.length).fill(false);
  App.session.startTimer((elapsed) => {
    const t = el("quiz-timer");
    if (t) t.textContent = fmtTime(elapsed);
  });
  renderView("latihan");
}

/* ======= LATIHAN SESSION ======= */
function viewLatihanSession() {
  const s = App.session;
  if (!s) return viewLatihan();
  const q = s.currentQuestion;
  const userAns = s.currentAnswer;
  const answered = userAns !== null;
  const isBm = Bookmarks.has(q.id);

  const optionsHtml = q.options
    .map((opt, i) => {
      let cls = "option-btn";
      if (answered) {
        if (q.category === "TKP") {
          if (i === userAns) cls += " selected";
        } else {
          if (i === q.answer) cls += " correct";
          else if (i === userAns) cls += " wrong";
        }
      }
      const scoreTag =
        q.category === "TKP"
          ? `<span class="option-score">${q.scores[i]}</span>`
          : "";
      return `<button class="${cls}" onclick="${answered ? "" : "answerLatihan(" + i + ")"}" ${answered ? "disabled" : ""}>
      <span class="option-letter">${LETTERS[i]}</span>
      <span style="flex:1">${opt}</span>${scoreTag}
    </button>`;
    })
    .join("");

  let explHtml = "";
  if (answered) {
    const res = s.getQuestionResult(s.current);
    let badgeClass,
      badgeText,
      explBorderClass = "";
    if (q.category === "TKP") {
      const sc = q.scores[userAns];
      badgeClass = "tkp";
      badgeText = `⭐ Skor kamu: ${sc}/5`;
      explBorderClass = "tkp-expl";
    } else if (res.correct) {
      badgeClass = "benar";
      badgeText = "✅ Benar!";
    } else {
      badgeClass = "salah";
      badgeText = `❌ Salah · Jawaban: ${LETTERS[q.answer]}`;
      explBorderClass = "wrong-expl";
    }
    explHtml = `<div class="explanation-box ${explBorderClass}">
      <div class="expl-title">💬 Pembahasan</div>
      <div class="expl-result-badge ${badgeClass}">${badgeText}</div>
      ${q.explanation}
    </div>`;
  }

  const isLast = s.current === s.questions.length - 1;
  const streakHtml =
    App.streak >= 2
      ? `<span class="streak-badge" style="position:static;font-size:0.7rem">🔥 ${App.streak}×</span>`
      : "";

  return `
  <div class="view">
    <div class="quiz-header">
      <span class="quiz-timer" id="quiz-timer">00:00</span>
      <div class="progress-bar-wrap">
        <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${s.progress}%"></div></div>
      </div>
      <span class="quiz-count">${s.totalAnswered}/${s.questions.length}</span>
      ${streakHtml}
      <button class="q-flag-btn ${isBm ? "flagged" : ""}" id="bm-btn" onclick="toggleBookmark()" title="Tandai soal">📌</button>
    </div>

    <div class="question-wrap">
      <div class="q-meta">
        <span class="q-num">${s.current + 1} / ${s.questions.length}</span>
        <span class="q-cat-badge ${q.category}">${q.category}</span>
        <span class="q-sub">${q.sub}</span>
      </div>
      <div class="question-text slide-in">${q.question}</div>
    </div>

    <div class="options-list">${optionsHtml}</div>
    ${explHtml}

    <div class="quiz-nav">
      <button class="btn btn-secondary" onclick="prevQuestionLatihan()" ${s.current === 0 ? "disabled" : ""}>◀ Prev</button>
      ${
        isLast
          ? `<button class="btn btn-primary" onclick="finishLatihan()">Selesai ✓</button>`
          : `<button class="btn btn-primary" onclick="nextQuestionLatihan()" ${!answered ? "disabled" : ""}>Next ▶</button>`
      }
    </div>
  </div>`;
}

function answerLatihan(optIdx) {
  const s = App.session;
  if (!s || s.currentAnswer !== null) return;
  s.answer(optIdx);

  const q = s.currentQuestion;
  // Determine result for animation
  let feedbackType = "tkp";
  if (q.category !== "TKP") {
    feedbackType = optIdx === q.answer ? "correct" : "wrong";
    if (feedbackType === "correct") {
      App.streak++;
      App.totalCorrectSession++;
    } else {
      App.streak = 0;
    }
  } else {
    const sc = q.scores[optIdx];
    feedbackType = sc >= 4 ? "correct" : sc <= 2 ? "wrong" : "tkp";
    if (sc >= 4) {
      App.streak++;
      App.totalCorrectSession++;
    } else {
      App.streak = 0;
    }
  }

  // Show feedback flash
  showFeedbackFlash(feedbackType);

  // Show particles on correct
  if (feedbackType === "correct") {
    const colors = ["#C9974C", "#2E6B57", "#F5E4C3", "#fff", "#9C722E"];
    spawnParticles(window.innerWidth / 2, window.innerHeight / 2, colors);
  }

  // Show streak badge
  showStreakBadge(App.streak);

  // Re-render after short delay so animation is visible
  setTimeout(() => {
    setHTML("app-view", viewLatihanSession());
    attachBtnRipples();
  }, 80);
}

function nextQuestionLatihan() {
  if (!App.session) return;
  App.session.next();
  setHTML("app-view", viewLatihanSession());
  attachBtnRipples();
}
function prevQuestionLatihan() {
  if (!App.session) return;
  App.session.prev();
  setHTML("app-view", viewLatihanSession());
  attachBtnRipples();
}
function finishLatihan() {
  if (!App.session) return;
  const correct = App.totalCorrectSession;
  App.session.finish();
  App.session = null;
  App.streak = 0;
  App.totalCorrectSession = 0;
  navigate("latihan");
  showToast(`Latihan selesai! ${correct} soal benar 🎉`);
}
function toggleBookmark() {
  if (!App.session) return;
  const qId = App.session.currentQuestion.id;
  const now = Bookmarks.toggle(qId);
  const btn = el("bm-btn");
  if (btn) {
    btn.classList.toggle("flagged", now);
    btn.style.animation = "none";
    void btn.offsetWidth;
    btn.style.animation = "streakPop 0.3s cubic-bezier(0.34,1.56,0.64,1)";
  }
  showToast(now ? "📌 Soal ditandai" : "Tanda dibatalkan");
}

/* ======= TRYOUT ======= */
function viewTryout() {
  if (App.tryoutPhase === "running" && App.session && !App.session.finished)
    return viewTryoutSession();
  if (App.tryoutPhase === "result" && App.tryoutResult)
    return viewTryoutResult();
  return viewTryoutSetup();
}
function viewTryoutSetup() {
  return `
  <div class="view">
    <div class="view-header"><div class="view-title">🎯 Tryout SKD</div><div class="view-subtitle">Simulasi ujian resmi 110 soal · 100 menit</div></div>
    <div class="view-body">
      <div class="info-box"><strong>📋 Struktur Tryout</strong>TWK 30 · TIU 35 · TKP 45 = 110 soal dalam 100 menit.<br>Ambang batas (formasi umum): TWK ≥65 · TIU ≥80 · TKP ≥166.<br>Semua subtes harus lulus secara bersamaan.</div>
      <div class="card" style="margin-bottom:12px">
        <h3 style="font-weight:700;font-size:0.9rem;margin-bottom:10px">⚠️ Sebelum Mulai</h3>
        <ul style="font-size:0.83rem;line-height:1.8;color:var(--ink-soft);list-style:disc;padding-left:18px">
          <li>Pastikan kamu punya waktu 100 menit penuh tanpa gangguan.</li>
          <li>Tidak ada pembahasan saat ujian berlangsung.</li>
          <li>Pembahasan ditampilkan setelah seluruh soal selesai.</li>
          <li>Timer berjalan otomatis dan tidak bisa dijeda.</li>
        </ul>
      </div>
      <button class="btn btn-primary btn-full" style="font-size:1rem;padding:16px" onclick="startTryout()">🚀 Mulai Tryout Sekarang</button>
      <div style="margin-top:20px">
        <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:10px">Riwayat Tryout</div>
        ${renderRiwayat()}
      </div>
    </div>
  </div>`;
}
function startTryout() {
  App.session = new QuizSession({ mode: "tryout", shuffle: true });
  App.tryoutPhase = "running";
  document.body.classList.add("exam-mode");
  App.session.startTimer(
    (elapsed, remaining) => {
      const t = el("quiz-timer");
      if (t) {
        t.textContent = fmtTime(remaining);
        t.className =
          "quiz-timer" +
          (remaining < 300 ? " danger" : remaining < 600 ? " warning" : "");
      }
    },
    () => finishTryout(true),
  );
  setHTML("app-view", viewTryoutSession());
  attachBtnRipples();
}
function viewTryoutSession() {
  const s = App.session;
  if (!s) return viewTryoutSetup();
  const q = s.currentQuestion,
    userAns = s.currentAnswer;
  const remaining = Math.max(0, SKD_CONFIG.DURATION_SEC - s.elapsed);
  const isLast = s.current === s.questions.length - 1;
  const isFlagged = s.isCurrentFlagged;

  const optionsHtml = q.options
    .map((opt, i) => {
      const cls = "option-btn" + (i === userAns ? " selected" : "");
      const scoreTag =
        q.category === "TKP"
          ? `<span class="option-score">${q.scores[i]}</span>`
          : "";
      return `<button class="${cls}" onclick="answerTryout(${i})">
      <span class="option-letter">${LETTERS[i]}</span>
      <span style="flex:1">${opt}</span>${scoreTag}
    </button>`;
    })
    .join("");

  return `
  <div class="view" style="background:var(--navy-950)">
    <div class="quiz-header">
      <span class="quiz-timer ${remaining < 300 ? "danger" : remaining < 600 ? "warning" : ""}" id="quiz-timer">${fmtTime(remaining)}</span>
      <div class="progress-bar-wrap"><div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${s.progress}%"></div></div></div>
      <span class="quiz-count">${s.current + 1}/${s.questions.length}</span>
    </div>
    <div class="question-wrap">
      <div class="q-meta">
        <span class="q-num">${s.current + 1} / ${s.questions.length}</span>
        <span class="q-cat-badge ${q.category}">${q.category}</span>
        <span class="q-sub">${q.sub}</span>
        <button class="q-flag-btn ${isFlagged ? "flagged" : ""}" onclick="flagTryout()" title="Tandai soal">⚑</button>
      </div>
      <div class="question-text slide-in">${q.question}</div>
    </div>
    <div class="options-list">${optionsHtml}</div>
    <div class="quiz-nav">
      <button class="btn btn-secondary" onclick="prevTryout()" ${s.current === 0 ? "disabled" : ""}>◀</button>
      <button class="btn btn-secondary" onclick="showGridNav()">☰ ${s.totalAnswered}/${s.questions.length}</button>
      ${isLast ? `<button class="btn btn-primary" onclick="confirmFinishTryout()">Selesai ✓</button>` : `<button class="btn btn-primary" onclick="nextTryout()">▶</button>`}
    </div>
    <div id="grid-nav-modal"></div>
  </div>`;
}
function answerTryout(optIdx) {
  const s = App.session;
  if (!s) return;
  const wasNull = s.currentAnswer === null;
  s.answer(optIdx);
  // Animate selected option only
  const opts = document.querySelectorAll(".option-btn");
  opts.forEach((b, i) => {
    b.classList.toggle("selected", i === optIdx);
  });
  if (wasNull) {
    const cnt = document.querySelector(".quiz-count");
    if (cnt) cnt.textContent = `${s.current + 1}/${s.questions.length}`;
    const fill = document.querySelector(".progress-bar-fill");
    if (fill) fill.style.width = s.progress + "%";
    const gridBtn = document.querySelector(
      `.q-grid-btn:nth-child(${s.current + 1})`,
    );
    if (gridBtn) gridBtn.classList.add("answered");
  }
}
function nextTryout() {
  if (App.session && App.session.next()) {
    setHTML("app-view", viewTryoutSession());
    attachBtnRipples();
  }
}
function prevTryout() {
  if (App.session && App.session.prev()) {
    setHTML("app-view", viewTryoutSession());
    attachBtnRipples();
  }
}
function flagTryout() {
  if (App.session) {
    App.session.toggleFlag();
    setHTML("app-view", viewTryoutSession());
    attachBtnRipples();
  }
}

function showGridNav() {
  const s = App.session;
  if (!s) return;
  const btns = s.questions
    .map((q, i) => {
      let cls = "q-grid-btn";
      if (i === s.current) cls += " current";
      else if (s.answers[i] !== null) cls += " answered";
      if (s.flagged[i]) cls += " flagged";
      return `<button class="${cls}" onclick="gridNavGo(${i})">${i + 1}</button>`;
    })
    .join("");
  const unanswered = s.questions.length - s.totalAnswered;
  el("grid-nav-modal").innerHTML = `
    <div class="grid-nav-modal" onclick="closeGridNav(event)">
      <div class="grid-nav-sheet">
        <h3>Navigasi Soal · ${s.totalAnswered}/${s.questions.length} dijawab${unanswered > 0 ? ` · <span style="color:var(--maroon)">${unanswered} belum</span>` : ""}</h3>
        <div class="q-grid">${btns}</div>
        <div class="grid-legend">
          <div class="gl-item"><div class="gl-dot" style="background:var(--gold)"></div>Saat ini</div>
          <div class="gl-item"><div class="gl-dot" style="background:var(--gold-light);border:1.5px solid var(--gold)"></div>Dijawab</div>
          <div class="gl-item"><div class="gl-dot" style="background:var(--paper-card);border:1.5px solid var(--paper-dim)"></div>Belum</div>
          <div class="gl-item"><div class="gl-dot" style="border:1.5px solid var(--maroon)"></div>Ditandai</div>
        </div>
      </div>
    </div>`;
}
function closeGridNav(e) {
  if (e.target.classList.contains("grid-nav-modal"))
    el("grid-nav-modal").innerHTML = "";
}
function gridNavGo(i) {
  if (App.session) {
    App.session.goTo(i);
    el("grid-nav-modal").innerHTML = "";
    setHTML("app-view", viewTryoutSession());
    attachBtnRipples();
  }
}
function confirmFinishTryout() {
  const s = App.session;
  if (!s) return;
  const u = s.questions.length - s.totalAnswered;
  if (
    u > 0 &&
    !confirm(`Masih ada ${u} soal belum dijawab. Yakin selesai sekarang?`)
  )
    return;
  finishTryout(false);
}
function finishTryout(timeUp) {
  if (!App.session) return;
  const result = App.session.finish();
  App.tryoutResult = result;
  History.add({
    date: result.date,
    mode: "tryout",
    duration_sec: result.durationSec,
    twk: result.twk.score,
    tiu: result.tiu.score,
    tkp: result.tkp.score,
    total: result.total,
    lulus: result.lulus,
  });
  App.tryoutPhase = "result";
  document.body.classList.remove("exam-mode");
  setHTML("app-view", viewTryoutResult());
  attachBtnRipples();
  if (result.lulus)
    setTimeout(() => buildConfettiBurst("confetti-container"), 300);
}
function viewTryoutResult() {
  const r = App.tryoutResult;
  if (!r) return viewTryoutSetup();
  const lulus = r.lulus;
  const radarSvg = buildRadarChart(
    { twk: r.twk.score, tiu: r.tiu.score, tkp: r.tkp.score },
    270,
    240,
  );
  const subtests = [
    { key: "twk", label: "TWK · Wawasan Kebangsaan", d: r.twk },
    { key: "tiu", label: "TIU · Intelegensia Umum", d: r.tiu },
    { key: "tkp", label: "TKP · Karakteristik Pribadi", d: r.tkp },
  ];
  const subtestHtml = subtests
    .map((st) => {
      const d = st.d;
      const barSvg = buildScoreBar(
        d.score,
        d.max,
        d.passGrade,
        d.lulus ? "#2E6B57" : "#C9974C",
        220,
      );
      const detail =
        st.key === "tkp"
          ? `${d.answered} soal dijawab · Rata-rata ${d.answered ? (d.score / d.answered).toFixed(1) : 0}/soal`
          : `${d.correct || 0} benar · ${d.answered - (d.correct || 0)} salah · ${d.total - d.answered} kosong`;
      return `<div class="subtest-row">
      <div class="subtest-row-head"><span class="label">${st.label}</span><span class="status ${d.lulus ? "lulus" : "gagal"}">${d.lulus ? "✔ Lulus" : "✘ Belum"}</span></div>
      <div class="score-row"><span class="score-num" style="color:${d.lulus ? "var(--teal)" : "var(--gold)"}">${d.score}</span>${barSvg}<span style="font-family:var(--ff-mono);font-size:0.72rem;color:var(--ink-muted)">/${d.max}</span></div>
      <div class="score-detail">Ambang: ≥${d.passGrade} · ${detail}</div>
    </div>`;
    })
    .join("");
  return `
  <div class="view">
    <div class="result-header" style="position:relative;overflow:hidden">
      <div id="confetti-container" style="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none"></div>
      <div class="result-status">${lulus ? "🏆" : "📝"}</div>
      <div class="result-title">${lulus ? "LULUS SKD!" : "Belum Lulus"}</div>
      <div class="result-sub">${lulus ? "Selamat! Kamu memenuhi semua nilai ambang batas." : "Cek subtes mana yang masih perlu ditingkatkan."}</div>
      <div class="result-total">${r.total}</div>
      <div class="result-total-sub">dari 550 poin · ${fmtTime(r.durationSec)}</div>
    </div>
    <div style="margin:16px 16px 0"><div class="chart-card" style="margin:0 0 12px"><div class="card-title">📊 Profil Nilai</div>${radarSvg}</div></div>
    <div class="subtest-scores">${subtestHtml}</div>
    <div style="padding:16px;display:flex;flex-direction:column;gap:8px">
      <button class="btn btn-secondary btn-full" onclick="reviewTryout()">🔍 Review Soal & Pembahasan</button>
      <button class="btn btn-primary btn-full" onclick="resetTryout()">🔄 Tryout Ulang</button>
      <button class="btn btn-ghost btn-full" onclick="navigate('beranda')">← Kembali ke Beranda</button>
    </div>
  </div>`;
}
function reviewTryout() {
  if (App.session) {
    App.session.current = 0;
    setHTML("app-view", viewTryoutReview(0));
    attachBtnRipples();
  }
}
function viewTryoutReview(idx) {
  const s = App.session;
  if (!s) return viewTryoutResult();
  const q = s.questions[idx],
    userAns = s.answers[idx],
    res = s.getQuestionResult(idx);
  const isLast = idx === s.questions.length - 1;
  const optionsHtml = q.options
    .map((opt, i) => {
      let cls = "option-btn";
      if (q.category === "TKP") {
        if (i === userAns) cls += " selected";
      } else {
        if (i === q.answer) cls += " correct";
        if (i === userAns && userAns !== q.answer) cls += " wrong";
      }
      const scoreTag =
        q.category === "TKP"
          ? `<span class="option-score">${q.scores[i]}</span>`
          : "";
      return `<button class="${cls}" disabled><span class="option-letter">${LETTERS[i]}</span><span style="flex:1">${opt}</span>${scoreTag}</button>`;
    })
    .join("");
  let badgeClass,
    badgeText,
    explBorderClass = "";
  if (q.category === "TKP") {
    const sc = userAns !== null ? q.scores[userAns] : 0;
    badgeClass = "tkp";
    badgeText =
      userAns !== null
        ? `⭐ Pilihan kamu: ${LETTERS[userAns]} (skor ${sc})`
        : "❌ Tidak dijawab (0)";
    explBorderClass = "tkp-expl";
  } else if (userAns === null) {
    badgeClass = "salah";
    badgeText = "❌ Tidak dijawab";
    explBorderClass = "wrong-expl";
  } else if (res.correct) {
    badgeClass = "benar";
    badgeText = "✅ Benar!";
  } else {
    badgeClass = "salah";
    badgeText = `❌ Salah · Jawaban benar: ${LETTERS[q.answer]}`;
    explBorderClass = "wrong-expl";
  }
  return `
  <div class="view">
    <div class="quiz-header">
      <button class="btn btn-ghost btn-sm" onclick="setHTML('app-view',viewTryoutResult());attachBtnRipples()">← Hasil</button>
      <div class="progress-bar-wrap" style="flex:1;margin:0 8px"><div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${Math.round(((idx + 1) / s.questions.length) * 100)}%"></div></div></div>
      <span class="quiz-count">${idx + 1}/${s.questions.length}</span>
    </div>
    <div class="question-wrap">
      <div class="q-meta"><span class="q-num">${idx + 1}/${s.questions.length}</span><span class="q-cat-badge ${q.category}">${q.category}</span><span class="q-sub">${q.sub}</span></div>
      <div class="question-text slide-in">${q.question}</div>
    </div>
    <div class="options-list">${optionsHtml}</div>
    <div class="explanation-box ${explBorderClass}">
      <div class="expl-title">💬 Pembahasan</div>
      <div class="expl-result-badge ${badgeClass}">${badgeText}</div>
      ${q.explanation}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-secondary" onclick="setHTML('app-view',viewTryoutReview(${idx - 1}));attachBtnRipples()" ${idx === 0 ? "disabled" : ""}>◀ Prev</button>
      ${isLast ? `<button class="btn btn-primary" onclick="setHTML('app-view',viewTryoutResult());attachBtnRipples()">✓ Selesai Review</button>` : `<button class="btn btn-primary" onclick="setHTML('app-view',viewTryoutReview(${idx + 1}));attachBtnRipples()">Next ▶</button>`}
    </div>
  </div>`;
}
function resetTryout() {
  App.tryoutPhase = "setup";
  App.tryoutResult = null;
  App.session = null;
  renderView("tryout");
}
function renderRiwayat() {
  const list = History.getAll()
    .filter((r) => r.mode === "tryout")
    .slice(0, 5);
  if (!list.length)
    return `<div class="history-empty"><div class="hi-icon">📋</div><p>Belum ada riwayat tryout.<br>Mulai tryout pertamamu sekarang!</p></div>`;
  return list.map(renderHistoryItem).join("");
}

/* ======= TIPS ======= */
function viewTips() {
  const cat = TIPS.find((t) => t.id === App.tipsCat) || TIPS[0];
  const tabs = TIPS.map(
    (t) =>
      `<button class="cat-tab ${t.id === App.tipsCat ? "active" : ""}" onclick="setTipsCat('${t.id}')">${t.icon} ${t.label}</button>`,
  ).join("");
  const sectionsHtml = cat.sections
    .map(
      (s) =>
        `<div class="tips-section"><div class="tips-card"><div class="tips-section-heading">${s.heading}</div><div class="tips-body">${s.body}</div></div></div>`,
    )
    .join("");
  return `
  <div class="view">
    <div class="view-header"><div class="view-title">💡 Tips & Trik</div><div class="view-subtitle">Strategi jitu lulus SKD CPNS</div></div>
    <div class="cat-tabs">${tabs}</div>
    <div class="view-body"><h2 style="font-size:1rem;font-weight:700;margin-bottom:14px">${cat.icon} ${cat.title}</h2>${sectionsHtml}</div>
  </div>`;
}
function setTipsCat(id) {
  App.tipsCat = id;
  renderView("tips");
}

/* ======= RIPPLE HELPER ======= */
function attachBtnRipples() {
  document.querySelectorAll("#app-view .btn").forEach((b) => {
    if (b._rippleAttached) return;
    b._rippleAttached = true;
    b.addEventListener("click", (e) => addRipple(b, e));
  });
}

/* ======= INIT ======= */
window.addEventListener("DOMContentLoaded", () => {
  const route = window.location.hash.replace("#", "") || "beranda";
  App.currentRoute = [
    "beranda",
    "belajar",
    "latihan",
    "tryout",
    "tips",
  ].includes(route)
    ? route
    : "beranda";
  renderNav();
  renderView(App.currentRoute);
});
