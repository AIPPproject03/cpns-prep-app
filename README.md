# CPNS SKD Prep — Aplikasi Belajar & Simulasi SKD

Aplikasi web mobile-first untuk persiapan ujian **Seleksi Kompetensi Dasar (SKD) CPNS**, mencakup materi belajar, latihan soal, simulasi tryout penuh, dan tips & trik.

---

## Cara Membuka

### Cara 1 — VS Code + Live Server (Direkomendasikan)
1. Buka folder `cpns-prep-app` di VS Code.
2. Install ekstensi **Live Server** (Ritwick Dey) jika belum ada.
3. Klik kanan pada `index.html` → **Open with Live Server**.
4. Aplikasi akan terbuka di browser secara otomatis.

Cara ini direkomendasikan karena `localStorage` (riwayat & bookmark) bekerja dengan baik via `http://localhost`.

### Cara 2 — Buka Langsung di Browser
1. Klik dua kali `index.html` untuk membukanya di browser.
2. Fitur soal dan materi berjalan normal. Riwayat tryout dan bookmark soal bergantung pada `localStorage` — biasanya tetap berfungsi di Chrome/Edge/Firefox, namun perilaku bisa berbeda antarbrowser.

---

## Fitur

| Menu | Deskripsi |
|------|-----------|
| 🏠 Beranda | Dashboard skor rata-rata, grafik radar TWK/TIU/TKP vs ambang batas, riwayat tryout terakhir |
| 📚 Belajar | Materi ringkas per kategori (TWK, TIU, TKP) dengan akordion topik |
| ✏️ Latihan | Latihan soal per kategori dengan pembahasan langsung; bookmark soal yang ingin diulang |
| 🎯 Tryout | Simulasi penuh 110 soal × 100 menit sesuai format resmi SKD; review pembahasan setelah selesai |
| 💡 Tips | Strategi dan tips & trik per subtes (Umum, TWK, TIU, TKP) |

---

## Struktur Soal

| Subtes | Soal | Skor Benar | Skor Salah/Kosong | Maks |
|--------|------|-----------|-------------------|------|
| TWK — Tes Wawasan Kebangsaan | 30 | 5 | 0 | 150 |
| TIU — Tes Intelegensia Umum | 35 | 5 | 0 | 175 |
| TKP — Tes Karakteristik Pribadi | 45 | 1–5 per opsi | 0 jika kosong | 225 |
| **Total** | **110** | | | **550** |

---

## Nilai Ambang Batas (Formasi Umum)

> ⚠️ Nilai ambang batas **ditetapkan ulang setiap tahun** oleh Kepmenpan-RB. Angka di bawah berdasarkan Kepmenpan-RB No. 321/2024 sebagai referensi. **Selalu periksa pengumuman resmi [BKN](https://www.bkn.go.id) dan [SSCASN](https://sscasn.bkn.go.id) untuk ujian yang kamu ikuti.**

| Subtes | Ambang Batas |
|--------|-------------|
| TWK | ≥ 65 |
| TIU | ≥ 80 |
| TKP | ≥ 166 |

Seluruh subtes **harus lulus secara bersamaan**. Nilai total tinggi tidak berarti lulus jika salah satu subtes di bawah ambang.

---

## Menambah / Mengedit Soal

Soal disimpan sebagai array JavaScript di folder `js/`:

- **`js/data-twk.js`** — 30 soal TWK (format: `answer` = index 0–4 opsi benar)
- **`js/data-tiu.js`** — 35 soal TIU (format sama)
- **`js/data-tkp.js`** — 45 soal TKP (format: `scores` = array 5 nilai [1–5], satu per opsi)

Salin format objek yang sudah ada, ubah kontennya, pastikan:
- `id` unik (misal `twk-31`, `tiu-36`, `tkp-46`)
- `options` selalu berisi tepat 5 elemen
- `answer` adalah index 0–4 (untuk TWK/TIU)
- `scores` adalah array 5 angka unik 1–5 dalam urutan acak (untuk TKP)

---

## Teknologi

- **Vanilla HTML/CSS/JavaScript** — tidak perlu build tools atau npm
- **Google Fonts** (Fraunces · Plus Jakarta Sans · IBM Plex Mono) — dimuat saat online
- **localStorage** — penyimpanan riwayat dan bookmark di browser lokal
- **SVG** — grafik radar dibuat murni dengan SVG, tanpa library eksternal

---

## Catatan Penting

- Aplikasi ini bukan produk resmi BKN/Kepmenpan-RB. Soal dan materi disusun berdasarkan referensi publik yang tersedia.
- Soal figural (TIU) menggunakan simbol Unicode untuk menggantikan gambar nyata karena keterbatasan format teks. Untuk latihan figural visual yang sesungguhnya, gunakan buku latihan soal CPNS bergambar.
- Selalu verifikasi informasi tentang ujian (jadwal, dokumen, passing grade) melalui sumber resmi: **bkn.go.id** dan **sscasn.bkn.go.id**.
