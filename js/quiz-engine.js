/* ============================================================
   QUIZ-ENGINE.JS
   Engine soal untuk mode Latihan (per-kategori, ada pembahasan
   langsung) dan Tryout (110 soal penuh, timed, skor resmi SKD).
   ============================================================ */

/* ---- Konstanta SKD ---- */
const SKD_CONFIG = {
  TWK:  { count: 30, benar: 5, salah: 0, max: 150, passGrade: 65,  label: 'TWK',  color: '#C9974C' },
  TIU:  { count: 35, benar: 5, salah: 0, max: 175, passGrade: 80,  label: 'TIU',  color: '#2E6B57' },
  TKP:  { count: 45, kosong: 0, max: 225,            passGrade: 166, label: 'TKP',  color: '#8C2F39' },
  TOTAL_MAX: 550,
  DURATION_SEC: 100 * 60, // 100 menit
};

/* ---- Utility ---- */
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---- Scoring ---- */
function scoreTWK_TIU(correct, answered, total) {
  return answered.reduce((sum, a, i) => {
    if (a === null || a === undefined) return sum;
    return sum + (a === correct[i] ? 5 : 0);
  }, 0);
}

function scoreTKP(scores, answered) {
  // answered[i] = index pilihan (0-4) atau null
  return answered.reduce((sum, a, i) => {
    if (a === null || a === undefined) return sum;
    return sum + scores[i][a];
  }, 0);
}

/* ============================================================
   QuizSession — satu sesi ujian (bisa latihan atau tryout)
   ============================================================ */
class QuizSession {
  /**
   * @param {Object} opts
   * opts.mode: 'latihan' | 'tryout'
   * opts.category: 'TWK'|'TIU'|'TKP'|'ALL' (ALL hanya untuk tryout)
   * opts.count: jumlah soal (ignored bila mode=tryout, selalu 110)
   * opts.shuffle: boolean
   */
  constructor(opts) {
    this.mode      = opts.mode || 'latihan';
    this.category  = opts.category || 'ALL';
    this.shuffle   = opts.shuffle !== false;
    this.startTime = null;
    this.endTime   = null;
    this._timer    = null;
    this.elapsed   = 0; // detik

    this._buildQuestions(opts);
    this.answers   = new Array(this.questions.length).fill(null);
    this.flagged   = new Array(this.questions.length).fill(false);
    this.current   = 0;
    this.finished  = false;
  }

  _buildQuestions(opts) {
    if (this.mode === 'tryout') {
      // Selalu gunakan SEMUA soal sesuai struktur resmi SKD
      let twk = TWK_QUESTIONS.slice();
      let tiu = TIU_QUESTIONS.slice();
      let tkp = TKP_QUESTIONS.slice();
      if (this.shuffle) {
        twk = shuffleArray(twk);
        tiu = shuffleArray(tiu);
        tkp = shuffleArray(tkp);
      }
      // Urutan resmi: TWK → TIU → TKP
      this.questions = [...twk, ...tiu, ...tkp];
    } else {
      // Latihan: pilih per kategori, jumlah soal bisa dibatasi
      let pool;
      if (this.category === 'TWK')     pool = TWK_QUESTIONS.slice();
      else if (this.category === 'TIU') pool = TIU_QUESTIONS.slice();
      else if (this.category === 'TKP') pool = TKP_QUESTIONS.slice();
      else                              pool = [...TWK_QUESTIONS, ...TIU_QUESTIONS, ...TKP_QUESTIONS];

      if (this.shuffle) pool = shuffleArray(pool);
      const count = opts.count && opts.count < pool.length ? opts.count : pool.length;
      this.questions = pool.slice(0, count);
    }
  }

  /* ---- Navigation ---- */
  goTo(index) {
    if (index >= 0 && index < this.questions.length) {
      this.current = index;
      return true;
    }
    return false;
  }
  next() { return this.goTo(this.current + 1); }
  prev() { return this.goTo(this.current - 1); }

  /* ---- Answering ---- */
  answer(optionIndex) {
    if (this.finished) return;
    this.answers[this.current] = optionIndex;
  }
  toggleFlag() {
    this.flagged[this.current] = !this.flagged[this.current];
  }
  get currentQuestion()  { return this.questions[this.current]; }
  get currentAnswer()    { return this.answers[this.current]; }
  get isCurrentFlagged() { return this.flagged[this.current]; }
  get totalAnswered()    { return this.answers.filter(a => a !== null).length; }
  get totalFlagged()     { return this.flagged.filter(Boolean).length; }
  get progress()         { return Math.round((this.totalAnswered / this.questions.length) * 100); }

  /* ---- Timer ---- */
  startTimer(onTick, onEnd) {
    this.startTime = Date.now();
    this.elapsed = 0;
    const maxSec = this.mode === 'tryout' ? SKD_CONFIG.DURATION_SEC : Infinity;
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
    if (this._timer) { clearInterval(this._timer); this._timer = null; }
    this.endTime = Date.now();
  }

  /* ---- Finish & Score ---- */
  finish() {
    if (this.finished) return this._lastResult;
    this.finished = true;
    this.stopTimer();
    this._lastResult = this._computeScore();
    return this._lastResult;
  }

  _computeScore() {
    const qs = this.questions;
    const ans = this.answers;

    let twkScore = 0, tiuScore = 0, tkpScore = 0;
    let twkCorrect = 0, tiuCorrect = 0;
    let twkAnswered = 0, tiuAnswered = 0, tkpAnswered = 0;
    let twkCount = 0, tiuCount = 0, tkpCount = 0;

    qs.forEach((q, i) => {
      const a = ans[i];
      if (q.category === 'TWK') {
        twkCount++;
        if (a !== null) { twkAnswered++; if (a === q.answer) { twkScore += 5; twkCorrect++; } }
      } else if (q.category === 'TIU') {
        tiuCount++;
        if (a !== null) { tiuAnswered++; if (a === q.answer) { tiuScore += 5; tiuCorrect++; } }
      } else if (q.category === 'TKP') {
        tkpCount++;
        if (a !== null) { tkpAnswered++; tkpScore += q.scores[a]; }
      }
    });

    const total = twkScore + tiuScore + tkpScore;
    const lulusTWK = twkScore >= SKD_CONFIG.TWK.passGrade;
    const lulusTIU = tiuScore >= SKD_CONFIG.TIU.passGrade;
    const lulusTKP = tkpScore >= SKD_CONFIG.TKP.passGrade;
    const lulus = lulusTWK && lulusTIU && lulusTKP;

    const durationSec = this.endTime && this.startTime
      ? Math.floor((this.endTime - this.startTime) / 1000)
      : this.elapsed;

    return {
      mode: this.mode,
      date: new Date().toISOString(),
      twk: { score: twkScore, correct: twkCorrect, answered: twkAnswered, total: twkCount, lulus: lulusTWK, max: SKD_CONFIG.TWK.max, passGrade: SKD_CONFIG.TWK.passGrade },
      tiu: { score: tiuScore, correct: tiuCorrect, answered: tiuAnswered, total: tiuCount, lulus: lulusTIU, max: SKD_CONFIG.TIU.max, passGrade: SKD_CONFIG.TIU.passGrade },
      tkp: { score: tkpScore, answered: tkpAnswered, total: tkpCount, lulus: lulusTKP, max: SKD_CONFIG.TKP.max, passGrade: SKD_CONFIG.TKP.passGrade },
      total, lulus, durationSec,
    };
  }

  /* ---- Per-question result (untuk latihan & review) ---- */
  getQuestionResult(index) {
    const q = this.questions[index];
    const a = this.answers[index];
    if (!q) return null;
    const answered = a !== null;
    let correct = false;
    let earnedScore = 0;
    if (q.category === 'TKP') {
      earnedScore = answered ? q.scores[a] : 0;
    } else {
      correct = answered && a === q.answer;
      earnedScore = correct ? 5 : 0;
    }
    return { q, answered, userAnswer: a, correct, earnedScore };
  }
}
