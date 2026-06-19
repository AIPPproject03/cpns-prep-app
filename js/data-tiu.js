/* ============================================================
   BANK SOAL — TES INTELEGENSIA UMUM (TIU)
   35 soal · skor: benar = 5, salah/kosong = 0 · skor maksimal = 175
   Terdiri dari: Verbal (12), Numerik (12), Figural (11)
   Catatan figural: direpresentasikan dengan simbol Unicode
   (●○■□▲△★☆► dst.) karena format teks, menggantikan gambar asli,
   namun logika penalaran polanya identik dengan soal figural CAT.
   ============================================================ */

const TIU_QUESTIONS = [
  // ---------- VERBAL: SINONIM ----------
  {
    id: 'tiu-01', category: 'TIU', sub: 'Verbal · Sinonim',
    question: 'Sinonim kata "ASUMSI" adalah...',
    options: ['Kepastian', 'Anggapan', 'Kenyataan', 'Bukti', 'Penolakan'],
    answer: 1,
    explanation: '"Asumsi" berarti anggapan dasar yang dianggap benar tanpa pembuktian, sehingga sinonim terdekatnya adalah "anggapan".'
  },
  {
    id: 'tiu-02', category: 'TIU', sub: 'Verbal · Sinonim',
    question: 'Sinonim kata "POLEMIK" adalah...',
    options: ['Kesepakatan', 'Perdebatan', 'Keheningan', 'Kerja sama', 'Kepatuhan'],
    answer: 1,
    explanation: '"Polemik" bermakna perdebatan atau pertentangan pendapat di muka umum mengenai suatu masalah.'
  },
  {
    id: 'tiu-03', category: 'TIU', sub: 'Verbal · Sinonim',
    question: 'Sinonim kata "IMUN" adalah...',
    options: ['Rentan', 'Kebal', 'Lemah', 'Sakit', 'Reaktif'],
    answer: 1,
    explanation: '"Imun" berarti kebal atau tidak mudah terkena penyakit/pengaruh tertentu.'
  },
  {
    id: 'tiu-04', category: 'TIU', sub: 'Verbal · Sinonim',
    question: 'Sinonim kata "ELABORASI" adalah...',
    options: ['Penyederhanaan', 'Penjabaran secara rinci', 'Pemotongan', 'Penghapusan', 'Penyingkatan'],
    answer: 1,
    explanation: '"Elaborasi" berarti penggarapan atau penjelasan secara tekun dan rinci.'
  },
  // ---------- VERBAL: ANTONIM ----------
  {
    id: 'tiu-05', category: 'TIU', sub: 'Verbal · Antonim',
    question: 'Antonim kata "SPORADIS" adalah...',
    options: ['Jarang', 'Terus-menerus', 'Acak', 'Langka', 'Kadang-kadang'],
    answer: 1,
    explanation: '"Sporadis" berarti terjadi sekali-sekali atau tidak tentu, sehingga antonimnya adalah "terus-menerus".'
  },
  {
    id: 'tiu-06', category: 'TIU', sub: 'Verbal · Antonim',
    question: 'Antonim kata "OTONOM" adalah...',
    options: ['Mandiri', 'Bergantung', 'Bebas', 'Berdaulat', 'Independen'],
    answer: 1,
    explanation: '"Otonom" berarti berdiri sendiri/mandiri, sehingga antonimnya adalah "bergantung" pada pihak lain.'
  },
  {
    id: 'tiu-07', category: 'TIU', sub: 'Verbal · Antonim',
    question: 'Antonim kata "KONVERGEN" adalah...',
    options: ['Memusat', 'Menyatu', 'Divergen', 'Searah', 'Sejalan'],
    answer: 2,
    explanation: '"Konvergen" berarti mengarah ke satu titik pusat, sedangkan "divergen" berarti menyebar atau bercabang ke arah berbeda.'
  },
  {
    id: 'tiu-08', category: 'TIU', sub: 'Verbal · Antonim',
    question: 'Antonim kata "STATIS" adalah...',
    options: ['Tetap', 'Diam', 'Dinamis', 'Konstan', 'Stabil'],
    answer: 2,
    explanation: '"Statis" berarti tidak bergerak/tetap, sehingga antonimnya adalah "dinamis" yang berarti penuh perubahan dan pergerakan.'
  },
  // ---------- VERBAL: ANALOGI KATA ----------
  {
    id: 'tiu-09', category: 'TIU', sub: 'Verbal · Analogi',
    question: 'DOKTER : PASIEN = GURU : ...',
    options: ['Sekolah', 'Murid', 'Buku', 'Kelas', 'Papan tulis'],
    answer: 1,
    explanation: 'Hubungan dokter-pasien adalah pihak pemberi layanan dengan pihak yang dilayani; analognya, guru berhubungan dengan murid yang diajarnya.'
  },
  {
    id: 'tiu-10', category: 'TIU', sub: 'Verbal · Analogi',
    question: 'PADI : BERAS = ... : TEPUNG',
    options: ['Sawah', 'Gandum', 'Roti', 'Kue', 'Gudang'],
    answer: 1,
    explanation: 'Padi diolah menjadi beras, sebagaimana gandum diolah menjadi tepung — hubungannya adalah bahan mentah dengan hasil olahannya.'
  },
  {
    id: 'tiu-11', category: 'TIU', sub: 'Verbal · Analogi',
    question: 'BUKU : PERPUSTAKAAN = OBAT : ...',
    options: ['Dokter', 'Apotek', 'Pasien', 'Resep', 'Klinik'],
    answer: 1,
    explanation: 'Buku disimpan dan dikelola di perpustakaan, sebagaimana obat disimpan dan dikelola di apotek — hubungannya adalah objek dengan tempat penyimpanannya.'
  },
  {
    id: 'tiu-12', category: 'TIU', sub: 'Verbal · Analogi',
    question: 'LAPAR : MAKAN = ... : MINUM',
    options: ['Kenyang', 'Haus', 'Segar', 'Dingin', 'Air'],
    answer: 1,
    explanation: 'Rasa lapar diatasi dengan makan, sebagaimana rasa haus diatasi dengan minum — hubungannya adalah kondisi kebutuhan dengan tindakan pemenuhannya.'
  },
  // ---------- NUMERIK: ARITMETIKA ----------
  {
    id: 'tiu-13', category: 'TIU', sub: 'Numerik · Aritmetika',
    question: 'Seorang pegawai membeli barang seharga Rp250.000 dan mendapat diskon 20%. Berapa yang harus dibayar?',
    options: ['Rp180.000', 'Rp190.000', 'Rp200.000', 'Rp210.000', 'Rp225.000'],
    answer: 2,
    explanation: 'Diskon 20% dari Rp250.000 = Rp50.000, sehingga yang dibayar = Rp250.000 − Rp50.000 = Rp200.000.'
  },
  {
    id: 'tiu-14', category: 'TIU', sub: 'Numerik · Aritmetika',
    question: 'Jika 3x + 7 = 22, maka nilai x adalah...',
    options: ['3', '4', '5', '6', '7'],
    answer: 2,
    explanation: '3x + 7 = 22 → 3x = 15 → x = 5.'
  },
  {
    id: 'tiu-15', category: 'TIU', sub: 'Numerik · Aritmetika',
    question: 'Suatu pekerjaan dapat diselesaikan 8 orang dalam 15 hari. Jika hanya ada 5 orang dengan kecepatan kerja sama, pekerjaan selesai dalam...',
    options: ['20 hari', '22 hari', '24 hari', '25 hari', '28 hari'],
    answer: 2,
    explanation: 'Total kerja = 8 × 15 = 120 orang-hari. Dengan 5 orang, waktu = 120 ÷ 5 = 24 hari.'
  },
  // ---------- NUMERIK: DERET ANGKA ----------
  {
    id: 'tiu-16', category: 'TIU', sub: 'Numerik · Deret Angka',
    question: 'Lanjutan deret berikut: 2, 5, 10, 17, 26, ...',
    options: ['35', '36', '37', '38', '39'],
    answer: 2,
    explanation: 'Selisih antarsuku adalah 3, 5, 7, 9 (naik 2 setiap kali), sehingga selisih berikutnya 11 → 26 + 11 = 37.'
  },
  {
    id: 'tiu-17', category: 'TIU', sub: 'Numerik · Deret Angka',
    question: 'Lanjutan deret berikut: 3, 6, 12, 24, 48, ...',
    options: ['72', '84', '96', '100', '108'],
    answer: 2,
    explanation: 'Setiap suku adalah dua kali suku sebelumnya, sehingga suku berikutnya = 48 × 2 = 96.'
  },
  {
    id: 'tiu-18', category: 'TIU', sub: 'Numerik · Deret Angka',
    question: 'Lanjutan deret berikut: 1, 4, 9, 16, 25, ...',
    options: ['30', '32', '36', '40', '49'],
    answer: 2,
    explanation: 'Pola ini adalah kuadrat bilangan asli (1², 2², 3², 4², 5²), sehingga suku berikutnya adalah 6² = 36.'
  },
  {
    id: 'tiu-19', category: 'TIU', sub: 'Numerik · Deret Angka',
    question: 'Lanjutan deret berikut: 100, 95, 85, 70, 50, ...',
    options: ['20', '25', '30', '35', '40'],
    answer: 1,
    explanation: 'Selisih antarsuku adalah −5, −10, −15, −20 (kelipatan 5 yang membesar), sehingga selisih berikutnya −25 → 50 − 25 = 25.'
  },
  // ---------- NUMERIK: PERBANDINGAN KUANTITATIF ----------
  {
    id: 'tiu-20', category: 'TIU', sub: 'Numerik · Perbandingan Kuantitatif',
    question: 'P = 3/4 dan Q = 0,8. Manakah hubungan yang benar?',
    options: ['P > Q', 'P < Q', 'P = Q', 'Hubungan tidak dapat ditentukan', 'P dan Q bernilai negatif'],
    answer: 1,
    explanation: '3/4 = 0,75, sedangkan Q = 0,8. Karena 0,75 < 0,8, maka P < Q.'
  },
  {
    id: 'tiu-21', category: 'TIU', sub: 'Numerik · Perbandingan Kuantitatif',
    question: 'Umur Andi 5 tahun lebih tua dari Budi. Lima tahun lalu, umur Andi dua kali umur Budi. P = umur Andi sekarang, Q = 15. Manakah hubungan yang benar?',
    options: ['P > Q', 'P < Q', 'P = Q', 'Hubungan tidak dapat ditentukan', 'Data tidak cukup'],
    answer: 2,
    explanation: 'Misal umur Budi sekarang = b, Andi = b+5. Lima tahun lalu: b = 2(b−5) → b = 10, sehingga Andi sekarang = 15. Maka P = Q.'
  },
  {
    id: 'tiu-22', category: 'TIU', sub: 'Numerik · Perbandingan Kuantitatif',
    question: 'P = luas persegi dengan sisi 6 cm. Q = luas persegi panjang 8 cm × 4 cm. Manakah hubungan yang benar?',
    options: ['P > Q', 'P < Q', 'P = Q', 'Hubungan tidak dapat ditentukan', 'P dan Q tidak dapat dihitung'],
    answer: 0,
    explanation: 'Luas P = 6×6 = 36 cm², luas Q = 8×4 = 32 cm². Karena 36 > 32, maka P > Q.'
  },
  // ---------- NUMERIK: SOAL CERITA ----------
  {
    id: 'tiu-23', category: 'TIU', sub: 'Numerik · Soal Cerita',
    question: 'Sebuah bus berangkat pukul 07.15 dan tiba pukul 10.45 menempuh jarak 210 km. Berapa kecepatan rata-ratanya?',
    options: ['50 km/jam', '55 km/jam', '60 km/jam', '65 km/jam', '70 km/jam'],
    answer: 2,
    explanation: 'Waktu tempuh = 3,5 jam. Kecepatan = jarak ÷ waktu = 210 ÷ 3,5 = 60 km/jam.'
  },
  {
    id: 'tiu-24', category: 'TIU', sub: 'Numerik · Soal Cerita',
    question: 'Dalam kelas berisi 40 siswa, perbandingan siswa laki-laki dan perempuan adalah 3:5. Jumlah siswa perempuan adalah...',
    options: ['15', '20', '24', '25', '30'],
    answer: 3,
    explanation: 'Total bagian = 3+5 = 8. Jumlah siswa perempuan = (5/8) × 40 = 25 siswa.'
  },
  // ---------- FIGURAL: ANALOGI GAMBAR ----------
  {
    id: 'tiu-25', category: 'TIU', sub: 'Figural · Analogi',
    question: 'Perhatikan hubungan: △ berubah menjadi ▲ (bentuk sama, dari outline menjadi solid/terisi penuh). Berdasarkan pola itu, □ akan berubah menjadi...',
    options: ['△', '○', '■', '▢', '▽'],
    answer: 2,
    explanation: 'Pola hubungannya: outline berubah menjadi versi solid dengan bentuk yang sama (△→▲), sehingga □ (persegi outline) menjadi ■ (persegi solid).'
  },
  {
    id: 'tiu-26', category: 'TIU', sub: 'Figural · Analogi',
    question: 'Perhatikan hubungan: ○ menjadi ○○, dan ● menjadi ●●. Berdasarkan pola itu, ★ akan berubah menjadi...',
    options: ['★', '☆☆', '★★', '●●', '○○'],
    answer: 2,
    explanation: 'Pola hubungannya adalah penggandaan jumlah simbol yang sama (bentuk & jenis tetap, jumlah jadi dua), sehingga ★ menjadi ★★.'
  },
  {
    id: 'tiu-27', category: 'TIU', sub: 'Figural · Analogi',
    question: 'Perhatikan hubungan: ▲ (mengarah ke atas) berubah menjadi ▼ (mengarah ke bawah) — dirotasi 180°. Berdasarkan pola itu, ► (mengarah kanan) akan berubah menjadi...',
    options: ['▲', '◄', '▼', '►', '●'],
    answer: 1,
    explanation: 'Pola hubungannya adalah rotasi 180°, sehingga arah simbol berbalik total; ► yang mengarah kanan akan menjadi ◄ yang mengarah kiri.'
  },
  {
    id: 'tiu-28', category: 'TIU', sub: 'Figural · Analogi',
    question: 'Perhatikan hubungan: ■ (besar, solid) berubah menjadi □ (kecil, outline). Berdasarkan pola itu, ● (besar, solid) akan berubah menjadi...',
    options: ['● (besar, solid)', '○ (kecil, outline)', '■ (kecil, solid)', '⬤ (besar, solid)', '▲ (kecil, outline)'],
    answer: 1,
    explanation: 'Pola hubungannya adalah perubahan ukuran (besar→kecil) sekaligus isi (solid→outline) dengan bentuk dasar tetap, sehingga ● menjadi ○.'
  },
  // ---------- FIGURAL: SERIAL GAMBAR ----------
  {
    id: 'tiu-29', category: 'TIU', sub: 'Figural · Serial',
    question: 'Lanjutkan deret simbol berikut: ● ●● ●●● ●●●● ____',
    options: ['●●●', '●●●●●', '●●●●●●', '○○○○○', '●●●●'],
    answer: 1,
    explanation: 'Pola deret menambahkan satu simbol sejenis pada setiap suku, sehingga setelah empat simbol, suku berikutnya berisi lima simbol.'
  },
  {
    id: 'tiu-30', category: 'TIU', sub: 'Figural · Serial',
    question: 'Lanjutkan deret simbol berikut: ▲ △ ▲ △ ▲ ____',
    options: ['▲', '△', '●', '■', '▼'],
    answer: 1,
    explanation: 'Pola deret berselang-seling antara bentuk solid (▲) dan outline (△), sehingga setelah ▲ pada suku kelima, suku keenam adalah △.'
  },
  {
    id: 'tiu-31', category: 'TIU', sub: 'Figural · Serial',
    question: 'Lanjutkan deret simbol berikut: ○ ○○ ○ ○○○ ○ ____',
    options: ['○', '○○', '○○○○', '○○○', '○○○○○'],
    answer: 2,
    explanation: 'Pola deret menyelipkan "○" tunggal di antara kelompok yang jumlahnya bertambah satu setiap kali (○○, lalu ○○○), sehingga kelompok berikutnya berisi empat simbol.'
  },
  {
    id: 'tiu-32', category: 'TIU', sub: 'Figural · Serial',
    question: 'Lanjutkan deret simbol berikut: ■ □ ■■ □□ ■■■ ____',
    options: ['□', '□□', '□□□', '■■■■', '■□'],
    answer: 2,
    explanation: 'Pola deret berpasangan dengan jumlah bertambah satu setiap pasangan, sehingga setelah ■■■ (tiga), pasangannya adalah □□□ (tiga).'
  },
  // ---------- FIGURAL: KETIDAKSAMAAN GAMBAR ----------
  {
    id: 'tiu-33', category: 'TIU', sub: 'Figural · Ketidaksamaan',
    question: 'Manakah kelompok simbol yang berbeda pola dari kelompok lainnya?',
    options: ['▲ ▲ ▲', '● ● ●', '■ ■ ■', '▲ ● ■', '★ ★ ★'],
    answer: 3,
    explanation: 'Empat opsi lain terdiri atas pengulangan simbol yang sama tiga kali, sedangkan opsi "▲ ● ■" berisi tiga simbol berbeda bentuk sehingga tidak konsisten dengan kelompok lainnya.'
  },
  {
    id: 'tiu-34', category: 'TIU', sub: 'Figural · Ketidaksamaan',
    question: 'Manakah simbol yang tidak sekelompok dengan yang lain berdasarkan arah?',
    options: ['►', '▼', '▲', '◄', '●'],
    answer: 4,
    explanation: 'Empat opsi lainnya berbentuk panah/segitiga yang memiliki arah tertentu, sedangkan ● (lingkaran) tidak memiliki arah sehingga tidak sekelompok.'
  },
  {
    id: 'tiu-35', category: 'TIU', sub: 'Figural · Ketidaksamaan',
    question: 'Manakah pasangan yang memiliki hubungan berbeda dari pasangan lainnya?',
    options: ['△ – ▲', '□ – ■', '☆ – ★', '○ – ●', '▲ – ►'],
    answer: 4,
    explanation: 'Empat pasangan lain konsisten menunjukkan bentuk outline berubah menjadi solid dengan bentuk sama, sedangkan "▲ – ►" adalah dua bentuk solid yang berbeda, bukan hubungan outline-solid.'
  }
];
