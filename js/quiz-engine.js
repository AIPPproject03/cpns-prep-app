/* ============================================================
   QUIZ-ENGINE.JS v2 — Multi-bank support
   TWK: 90 soal pool → pilih 30 per tryout
   TIU: 100 soal pool → pilih 35 per tryout
   TKP: 135 soal pool → pilih 45 per tryout
   Total pool: 325 soal | Per tryout: 110 soal acak
   ============================================================ */

const SKD_CONFIG = {
  TWK: {
    count: 30,
    benar: 5,
    salah: 0,
    max: 150,
    passGrade: 65,
    label: "TWK",
    color: "#C9974C",
  },
  TIU: {
    count: 35,
    benar: 5,
    salah: 0,
    max: 175,
    passGrade: 80,
    label: "TIU",
    color: "#2E6B57",
  },
  TKP: {
    count: 45,
    kosong: 0,
    max: 225,
    passGrade: 166,
    label: "TKP",
    color: "#8C2F39",
  },
  TOTAL_MAX: 550,
  DURATION_SEC: 100 * 60,
};

/* Gabungkan bank 1 + bank 2 (dipanggil setelah semua script dimuat) */
function getAllTWK() {
  return [
    ...TWK_QUESTIONS,
    ...(typeof TWK_QUESTIONS2 !== "undefined" ? TWK_QUESTIONS2 : []),
  ];
}
function getAllTIU() {
  return [
    ...TIU_QUESTIONS,
    ...(typeof TIU_QUESTIONS2 !== "undefined" ? TIU_QUESTIONS2 : []),
  ];
}
function getAllTKP() {
  return [
    ...TKP_QUESTIONS,
    ...(typeof TKP_QUESTIONS2 !== "undefined" ? TKP_QUESTIONS2 : []),
  ];
}

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom(arr, n) {
  return shuffleArray(arr).slice(0, Math.min(n, arr.length));
}

function scoreTryout(questions, answers) {
  let twk = 0,
    tiu = 0,
    tkp = 0;
  let twkC = 0,
    tiuC = 0;
  let twkAns = 0,
    tiuAns = 0,
    tkpAns = 0;
  let twkN = 0,
    tiuN = 0,
    tkpN = 0;
  questions.forEach((q, i) => {
    const a = answers[i];
    if (q.category === "TWK") {
      twkN++;
      if (a !== null && a !== undefined) {
        twkAns++;
        if (a === q.answer) {
          twk += 5;
          twkC++;
        }
      }
    } else if (q.category === "TIU") {
      tiuN++;
      if (a !== null && a !== undefined) {
        tiuAns++;
        if (a === q.answer) {
          tiu += 5;
          tiuC++;
        }
      }
    } else {
      tkpN++;
      if (a !== null && a !== undefined) {
        tkpAns++;
        tkp += q.scores[a];
      }
    }
  });
  const total = twk + tiu + tkp;
  return {
    twk: {
      score: twk,
      correct: twkC,
      answered: twkAns,
      total: twkN,
      lulus: twk >= SKD_CONFIG.TWK.passGrade,
      max: 150,
      passGrade: 65,
    },
    tiu: {
      score: tiu,
      correct: tiuC,
      answered: tiuAns,
      total: tiuN,
      lulus: tiu >= SKD_CONFIG.TIU.passGrade,
      max: 175,
      passGrade: 80,
    },
    tkp: {
      score: tkp,
      answered: tkpAns,
      total: tkpN,
      lulus: tkp >= SKD_CONFIG.TKP.passGrade,
      max: 225,
      passGrade: 166,
    },
    total,
    lulus: twk >= 65 && tiu >= 80 && tkp >= 166,
  };
}

class QuizSession {
  constructor(opts) {
    this.mode = opts.mode || "latihan";
    this.category = opts.category || "ALL";
    this.shuffle = opts.shuffle !== false;
    this.startTime = null;
    this.endTime = null;
    this._timer = null;
    this.elapsed = 0;
    this._buildQuestions(opts);
    this.answers = new Array(this.questions.length).fill(null);
    this.flagged = new Array(this.questions.length).fill(false);
    this.current = 0;
    this.finished = false;
  }

  _buildQuestions(opts) {
    if (this.mode === "tryout") {
      /* Tryout: acak 30+35+45 dari pool lengkap */
      const twk = pickRandom(getAllTWK(), SKD_CONFIG.TWK.count);
      const tiu = pickRandom(getAllTIU(), SKD_CONFIG.TIU.count);
      const tkp = pickRandom(getAllTKP(), SKD_CONFIG.TKP.count);
      /* Urutan resmi: TWK → TIU → TKP, tapi soal dalam tiap subtes diacak */
      this.questions = [
        ...shuffleArray(twk),
        ...shuffleArray(tiu),
        ...shuffleArray(tkp),
      ];
    } else {
      /* Latihan: pilih dari pool kategori, shuffle opsional */
      let pool;
      if (this.category === "TWK") pool = getAllTWK();
      else if (this.category === "TIU") pool = getAllTIU();
      else if (this.category === "TKP") pool = getAllTKP();
      else pool = [...getAllTWK(), ...getAllTIU(), ...getAllTKP()];
      if (this.shuffle) pool = shuffleArray(pool);
      const n =
        opts.count && opts.count < pool.length ? opts.count : pool.length;
      this.questions = pool.slice(0, n);
    }
  }

  goTo(i) {
    if (i >= 0 && i < this.questions.length) {
      this.current = i;
      return true;
    }
    return false;
  }
  next() {
    return this.goTo(this.current + 1);
  }
  prev() {
    return this.goTo(this.current - 1);
  }

  answer(idx) {
    if (!this.finished) this.answers[this.current] = idx;
  }
  toggleFlag() {
    this.flagged[this.current] = !this.flagged[this.current];
  }

  get currentQuestion() {
    return this.questions[this.current];
  }
  get currentAnswer() {
    return this.answers[this.current];
  }
  get isCurrentFlagged() {
    return this.flagged[this.current];
  }
  get totalAnswered() {
    return this.answers.filter((a) => a !== null).length;
  }
  get progress() {
    return Math.round((this.totalAnswered / this.questions.length) * 100);
  }

  startTimer(onTick, onEnd) {
    this.startTime = Date.now();
    this.elapsed = 0;
    const maxSec = this.mode === "tryout" ? SKD_CONFIG.DURATION_SEC : Infinity;
    this._timer = setInterval(() => {
      this.elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      if (onTick) onTick(this.elapsed, Math.max(0, maxSec - this.elapsed));
      if (this.elapsed >= maxSec) {
        this.stopTimer();
        this.finish();
        if (onEnd) onEnd();
      }
    }, 1000);
  }
  stopTimer() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
    this.endTime = Date.now();
  }

  finish() {
    if (this.finished) return this._lastResult;
    this.finished = true;
    this.stopTimer();
    const dur =
      this.endTime && this.startTime
        ? Math.floor((this.endTime - this.startTime) / 1000)
        : this.elapsed;
    const sc = scoreTryout(this.questions, this.answers);
    this._lastResult = {
      ...sc,
      mode: this.mode,
      date: new Date().toISOString(),
      durationSec: dur,
    };
    return this._lastResult;
  }

  getQuestionResult(i) {
    const q = this.questions[i],
      a = this.answers[i];
    if (!q) return null;
    const answered = a !== null && a !== undefined;
    const correct = q.category !== "TKP" && answered && a === q.answer;
    const earnedScore =
      q.category === "TKP" ? (answered ? q.scores[a] : 0) : correct ? 5 : 0;
    return { q, answered, userAnswer: a, correct, earnedScore };
  }
}

/* ---- Info pool untuk UI ---- */
function getPoolInfo() {
  return {
    twk: getAllTWK().length,
    tiu: getAllTIU().length,
    tkp: getAllTKP().length,
    total: getAllTWK().length + getAllTIU().length + getAllTKP().length,
  };
}
