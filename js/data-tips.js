/* ============================================================
   TIPS & TRIK SKD CPNS
   Strategi umum dan per-kategori
   ============================================================ */

const TIPS = [
  {
    id: 'umum',
    label: 'Umum',
    icon: '🎯',
    title: 'Strategi Umum SKD',
    sections: [
      {
        heading: 'Pahami Aturan Nilai Ambang Batas',
        body: 'SKD menggunakan sistem nilai ambang batas (passing grade) per subtes — kamu harus LULUS KETIGANYA sekaligus. Nilai total tinggi tidak berarti lulus jika salah satu subtes di bawah ambang. Passing grade formasi umum: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166. Cek pengumuman BKN/SSCASN untuk nilai terbaru setiap tahun.'
      },
      {
        heading: 'Urutan Pengerjaan yang Disarankan',
        body: 'Kerjakan TKP terlebih dahulu (paling bisa diperkirakan dan tidak ada jawaban salah = tidak ada risiko minus). Lanjut ke TWK (berbasis hafalan dan pemahaman). Terakhir TIU yang butuh konsentrasi dan kalkulasi. Strategi ini memastikan skor TKP terpenuhi dulu sebelum menghabiskan energi di TIU.'
      },
      {
        heading: 'Manajemen Waktu',
        body: '110 soal dalam 100 menit = rata-rata 54 detik per soal. Alokasi waktu per subtes yang disarankan: TKP 35 menit (45 soal) · TWK 25 menit (30 soal) · TIU 40 menit (35 soal). Jika satu soal memakan lebih dari 90 detik, lewati dan tandai untuk dikerjakan di akhir.'
      },
      {
        heading: 'Strategi Eliminasi',
        body: 'Untuk TWK dan TIU, eliminasi opsi yang jelas salah terlebih dahulu. Dari 5 opsi, biasanya 2–3 opsi dapat dieliminasi dengan cepat. Tebakan dari 2 opsi yang tersisa jauh lebih baik secara peluang daripada melewati soal. Ingat: TWK dan TIU yang kosong = 0, jadi tebak jika tidak yakin daripada kosong.'
      },
      {
        heading: 'Teknis Ujian CAT (Computer Assisted Test)',
        body: 'SKD dilaksanakan secara CAT. Kamu dapat mengubah jawaban selama masih dalam waktu yang tersisa. Gunakan fitur "tandai soal" untuk soal yang ingin kamu kembali lagi. Biasakan diri dengan antarmuka CAT BKN melalui simulasi daring di cat.bkn.go.id.'
      },
      {
        heading: 'Persiapan Hari-H',
        body: 'Datang minimal 30 menit sebelum jadwal ujian. Bawa dokumen yang diwajibkan (KTP asli, kartu peserta). Hindari begadang malam sebelum ujian — otak yang segar jauh lebih berharga dari 1 jam belajar ekstra tengah malam. Bawa air minum jika diizinkan.'
      },
    ]
  },
  {
    id: 'twk',
    label: 'TWK',
    icon: '🏛️',
    title: 'Tips & Trik TWK',
    sections: [
      {
        heading: 'Fokus Materi Prioritas',
        body: 'Pancasila & UUD 1945 mendominasi soal TWK (sekitar 10 dari 30 soal). Hafal: isi tiap sila, fungsi Pancasila, pasal-pasal penting UUD 1945 (pasal 1, 2, 4, 18, 24, 27, 28, 29, 33), dan sejarah amandemen UUD. Materi sejarah nasional (Budi Utomo, Sumpah Pemuda, Proklamasi, G30S) juga sering muncul.'
      },
      {
        heading: 'Hafal Tanggal & Tokoh Kunci',
        body: 'SKD sering menguji detail tanggal dan tokoh: Budi Utomo (20 Mei 1908, dr. Wahidin Sudirohusodo), Sumpah Pemuda (28 Oktober 1928), Proklamasi (17 Agustus 1945, Soekarno-Hatta), KMB (23 Agustus–2 November 1949 di Den Haag), Dekrit Presiden (5 Juli 1959).'
      },
      {
        heading: 'Lembaga Negara & Wewenangnya',
        body: 'Bedakan wewenang: MA (kasasi, pengujian peraturan di bawah UU), MK (judicial review UU terhadap UUD, sengketa pemilu, pembubaran parpol), MPR (amandemen UUD, pelantikan presiden), DPR (legislasi, anggaran, pengawasan, hak interpelasi/angket/menyatakan pendapat), KPK (pemberantasan korupsi).'
      },
      {
        heading: 'Bela Negara & Integritas ASN',
        body: 'Soal bela negara sering dipadukan dengan nilai ASN: netralitas (tidak berpolitik praktis), anti-gratifikasi, anti-korupsi. Ingat: bela negara tidak hanya bermakna militer, juga mencakup pendidikan, lingkungan, ekonomi, dan budaya. Gratifikasi wajib dilaporkan ke KPK maksimal 30 hari kerja setelah diterima.'
      },
      {
        heading: 'Bahasa Indonesia — Titik Rawan',
        body: 'Soal Bahasa Indonesia sering menjebak di kata baku vs tidak baku: aktivitas (bukan aktifitas), izin (bukan ijin), praktik (bukan praktek), risiko (bukan resiko), objek (bukan obyek), analisis (bukan analisa). Pelajari juga PUEBI (Pedoman Umum Ejaan Bahasa Indonesia) untuk tanda baca dan penulisan huruf kapital.'
      },
    ]
  },
  {
    id: 'tiu',
    label: 'TIU',
    icon: '🧠',
    title: 'Tips & Trik TIU',
    sections: [
      {
        heading: 'Verbal: Perbanyak Kosakata',
        body: 'Baca artikel berita atau teks formal setiap hari untuk memperluas kosakata. Buat daftar kata-kata sulit beserta artinya. Untuk sinonim/antonim yang tidak diketahui: gunakan proses eliminasi dari opsi yang diketahui artinya. Perhatikan kata berimbuhan — "mempermasalahkan" berbeda dengan "mempersoalkan".'
      },
      {
        heading: 'Analogi Kata: Cari Pola Hubungan',
        body: 'Susun kalimat yang menggambarkan hubungan: "A adalah [hubungan] dari B". Contoh: "Dokter adalah penyedia layanan bagi Pasien". Lalu terapkan ke opsi: opsi mana yang memiliki hubungan serupa? Hati-hati dengan opsi yang memiliki kata terkait secara tematis tapi hubungannya berbeda.'
      },
      {
        heading: 'Numerik: Teknik Cepat',
        body: 'Persentase: pindahkan koma dua tempat ke kiri untuk persentase × bilangan besar. Contoh: 15% × 200 = 0,15 × 200 = 30. Pecahan: silangkan untuk membandingkan (a/b vs c/d: bandingkan a×d vs b×c). Deret: hitung selisih antar suku terlebih dahulu sebelum mencari polanya.'
      },
      {
        heading: 'Soal Cerita: URAI—RUMUS—HITUNG',
        body: 'Langkah: (1) URAI — apa yang diketahui dan ditanya, (2) RUMUS — tentukan rumus yang tepat, (3) HITUNG — kerjakan dengan teliti, (4) CEK — masuk akal tidak hasilnya? Jangan langsung menghitung tanpa memahami soal. Soal cerita yang panjang sering kali memiliki "jebakan" informasi yang tidak perlu digunakan.'
      },
      {
        heading: 'Figural: Latihan Visual Intensif',
        body: 'Figural membutuhkan kemampuan rotasi mental yang hanya terasah lewat latihan. Latih diri melihat pola: perputaran searah/berlawanan jarum jam, bayangan cermin, penambahan/pengurangan elemen, perubahan posisi, dan penggantian isi. Saat ujian, jangan analisis terlalu lama — percayakan insting pertama jika sudah terlatih.'
      },
      {
        heading: 'Manajemen TIU',
        body: 'TIU adalah subtes dengan passing grade paling tinggi (≥80 = ≥16 benar dari 35 soal). Jangan habiskan waktu lebih dari 2 menit per soal figural. Jika buntu, langsung lewati dan tandai. Kerjakan semua soal verbal dan numerik yang dikuasai dulu, baru kembali ke soal yang sulit.'
      },
    ]
  },
  {
    id: 'tkp',
    label: 'TKP',
    icon: '🤝',
    title: 'Tips & Trik TKP',
    sections: [
      {
        heading: 'Mindset ASN Teladan',
        body: 'Kunci TKP: bayangkan diri sebagai ASN yang paling ideal. Selalu pilih opsi yang paling PROAKTIF (mengambil inisiatif), paling SOLUTIF (menawarkan solusi nyata), paling EMPATIK (mempertimbangkan perasaan orang lain), dan paling SESUAI ATURAN (tidak melanggar SOP dan prosedur).'
      },
      {
        heading: 'Kenali Hierarki Respons',
        body: 'Dari skor terendah ke tertinggi: (1) Reaksi emosional/merusak → (2) Pasif/menghindar → (3) Reaktif tanpa solusi → (4) Reaktif dengan solusi parsial → (5) Proaktif dengan solusi menyeluruh. Pelajari pola ini dan terapkan ke setiap soal TKP.'
      },
      {
        heading: 'Jangan Pernah Kosong!',
        body: 'TKP tidak mengenal jawaban salah — opsi paling buruk pun bernilai 1 poin. Melewati (kosong) berarti 0 poin. Jika ragu antara dua opsi, pilih yang lebih proaktif. Dalam 100 menit, TKP seharusnya bisa diselesaikan kurang dari 35 menit (rata-rata 45 detik per soal).'
      },
      {
        heading: 'Waspada Jebakan "Terlalu Ideal"',
        body: 'Kadang ada opsi yang terdengar "ideal" secara moral tapi melanggar prosedur. Contoh: "memproses permohonan meski dokumen tidak lengkap" terdengar baik tapi melanggar SOP. Ingat: ASN yang ideal tetap berpegang pada aturan SAMBIL bersikap empatik dan solutif, bukan mengabaikan aturan demi terlihat baik.'
      },
      {
        heading: 'Passing Grade TKP: 166 Poin',
        body: 'Ambang batas TKP = 166 dari maksimal 225. Artinya rata-rata nilai per soal harus ≥ 3,69 dari skala 5. Dengan kata lain, sebagian besar jawabanmu harus masuk pada opsi bernilai 4 atau 5. Hindari terlalu sering memilih opsi bernilai 2–3 karena secara kumulatif bisa membuat skor di bawah ambang.'
      },
      {
        heading: 'Latihan dengan Refleksi Nilai',
        body: 'Setelah mengerjakan soal latihan TKP, baca penjelasan (pembahasan) dengan seksama — jangan hanya cek skor. Setiap penjelasan mengungkap nilai mana yang sedang diukur (pelayanan publik, integritas, kerja sama, dll.). Refleksikan apakah pilihan instingtifmu sudah selaras dengan nilai-nilai ASN yang diharapkan.'
      },
    ]
  }
];
