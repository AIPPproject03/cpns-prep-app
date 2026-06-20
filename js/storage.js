/* ============================================================
   STORAGE.JS — localStorage helpers
   Menyimpan: riwayat tryout, bookmark soal, pengaturan
   ============================================================ */

const STORAGE_KEYS = {
  HISTORY: "cpns_history",
  BOOKMARKS: "cpns_bookmarks",
  SETTINGS: "cpns_settings",
};

/* ---------- helpers ---------- */
function _get(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
function _set(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch {
    return false;
  }
}

/* ---------- HISTORY (riwayat tryout) ---------- */
const History = {
  getAll() {
    return _get(STORAGE_KEYS.HISTORY) || [];
  },
  add(record) {
    // record: { date, mode, duration_sec, twk, tiu, tkp, total, lulus }
    const list = History.getAll();
    list.unshift({ id: Date.now(), ...record });
    if (list.length > 50) list.splice(50); // simpan maksimal 50 riwayat
    _set(STORAGE_KEYS.HISTORY, list);
  },
  clear() {
    _set(STORAGE_KEYS.HISTORY, []);
  },
  getStats() {
    const list = History.getAll();
    if (!list.length) return null;
    const tryouts = list.filter((r) => r.mode === "tryout");
    if (!tryouts.length) return null;
    const last = tryouts[0];
    const best = tryouts.reduce(
      (b, r) => (r.total > b.total ? r : b),
      tryouts[0],
    );
    const avgTotal = Math.round(
      tryouts.reduce((s, r) => s + r.total, 0) / tryouts.length,
    );
    const avgTWK = Math.round(
      tryouts.reduce((s, r) => s + (r.twk || 0), 0) / tryouts.length,
    );
    const avgTIU = Math.round(
      tryouts.reduce((s, r) => s + (r.tiu || 0), 0) / tryouts.length,
    );
    const avgTKP = Math.round(
      tryouts.reduce((s, r) => s + (r.tkp || 0), 0) / tryouts.length,
    );
    const lulusCount = tryouts.filter((r) => r.lulus).length;
    return {
      count: tryouts.length,
      last,
      best,
      avgTotal,
      avgTWK,
      avgTIU,
      avgTKP,
      lulusCount,
    };
  },
};

/* ---------- BOOKMARKS (soal yang ditandai) ---------- */
const Bookmarks = {
  getAll() {
    return _get(STORAGE_KEYS.BOOKMARKS) || {};
  },
  toggle(questionId) {
    const bm = Bookmarks.getAll();
    if (bm[questionId]) {
      delete bm[questionId];
    } else {
      bm[questionId] = Date.now();
    }
    _set(STORAGE_KEYS.BOOKMARKS, bm);
    return !!bm[questionId]; // true jika sekarang ter-bookmark
  },
  has(questionId) {
    const bm = Bookmarks.getAll();
    return !!bm[questionId];
  },
  clear() {
    _set(STORAGE_KEYS.BOOKMARKS, {});
  },
  count() {
    return Object.keys(Bookmarks.getAll()).length;
  },
};

/* ---------- SETTINGS ---------- */
const DEFAULT_SETTINGS = {
  theme: "light",
  fontSize: "normal", // 'small' | 'normal' | 'large'
  soundEnabled: false,
};
const Settings = {
  get() {
    return Object.assign(
      {},
      DEFAULT_SETTINGS,
      _get(STORAGE_KEYS.SETTINGS) || {},
    );
  },
  set(patch) {
    const current = Settings.get();
    _set(STORAGE_KEYS.SETTINGS, Object.assign(current, patch));
  },
};
