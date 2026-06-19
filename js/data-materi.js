/* ============================================================
   MATERI BELAJAR SKD CPNS
   Rangkuman ringkas per kategori untuk bagian "Belajar"
   ============================================================ */

const MATERI = [
  {
    id: 'twk',
    label: 'TWK',
    title: 'Tes Wawasan Kebangsaan',
    icon: '🏛️',
    color: '#C9974C',
    desc: '30 soal · Skor benar = 5 · Skor salah/kosong = 0 · Maksimal = 150',
    topics: [
      {
        title: 'Pancasila & Tata Negara',
        icon: '⚖️',
        points: [
          'Pancasila adalah dasar negara dan sumber dari segala sumber hukum (UU No. 12 Tahun 2011).',
          'Sila ke-4: Pengambilan keputusan utamanya melalui musyawarah untuk mufakat, bukan sekadar voting.',
          'UUD 1945 telah diamandemen 4 kali (1999–2002). Amandemen tidak mengganti Pembukaan UUD 1945.',
          'MA (Mahkamah Agung) berwenang mengadili perkara kasasi; MK (Mahkamah Konstitusi) menguji undang-undang terhadap UUD.',
          'Hak Interpelasi DPR: hak DPR meminta keterangan kepada pemerintah/presiden.',
          'Sistem pemerintahan Indonesia: Presidensial (presiden sebagai kepala negara sekaligus kepala pemerintahan).',
          'NKRI berbentuk republik. Negara kesatuan berarti tidak ada negara-negara bagian.',
          'Judicial Review: pengujian konstitusionalitas UU terhadap UUD 1945 menjadi wewenang MK.',
          'Dekrit Presiden 5 Juli 1959: pemberlakuan kembali UUD 1945 dan pembubaran Konstituante.',
        ]
      },
      {
        title: 'Pilar Kebangsaan',
        icon: '🦅',
        points: [
          '4 Pilar Kebangsaan: Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.',
          'Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karangan Mpu Tantular (era Majapahit).',
          'Artinya: "Berbeda-beda tetapi tetap satu jua" — menegaskan persatuan di tengah keberagaman.',
          'NKRI dibentuk atas dasar kesepakatan bersama seluruh suku, agama, ras, dan golongan.',
          'Bhineka Tunggal Ika menjadi semboyan negara yang tertulis pada lambang Garuda Pancasila.',
        ]
      },
      {
        title: 'Sejarah Nasional',
        icon: '📜',
        points: [
          'Budi Utomo (20 Mei 1908) — organisasi pergerakan modern pertama, diperingati sebagai Hari Kebangkitan Nasional.',
          'Sumpah Pemuda (28 Oktober 1928): satu bangsa Indonesia, satu tanah air Indonesia, satu bahasa Indonesia.',
          'Proklamasi Kemerdekaan RI: 17 Agustus 1945, dibacakan Soekarno-Hatta di Jl. Pegangsaan Timur 56 Jakarta.',
          'Naskah proklamasi dirumuskan di rumah Laksamana Maeda (kini Museum Perumusan Naskah Proklamasi).',
          'KMB (Konferensi Meja Bundar) 1949 di Den Haag: Belanda mengakui kedaulatan Indonesia.',
          'G30S/PKI (30 September 1965): penculikan dan pembunuhan 7 perwira TNI AD.',
          'Dekrit Presiden 5 Juli 1959: Soekarno membubarkan Konstituante dan kembali ke UUD 1945.',
          'Orde Baru berakhir 21 Mei 1998 ketika Soeharto mengundurkan diri.',
        ]
      },
      {
        title: 'Bela Negara & Integritas',
        icon: '🛡️',
        points: [
          'Bela negara tidak hanya bermakna militer/perang, tetapi juga melalui bidang pendidikan, ekonomi, sosial, dan budaya.',
          '5 Nilai Dasar Bela Negara: Cinta tanah air · Sadar berbangsa & bernegara · Yakin Pancasila sebagai ideologi · Rela berkorban · Kemampuan awal bela negara.',
          'Gratifikasi: pemberian uang/barang ke ASN yang berkaitan dengan jabatan — dilarang dan wajib dilaporkan ke KPK dalam 30 hari.',
          'Ancaman nonmiliter: ujaran kebencian, hoaks, radikalisme daring, separatisme, narkoba, korupsi.',
          'Netralitas ASN: tidak boleh memihak partai politik mana pun, termasuk di media sosial.',
          'Integritas = konsistensi antara ucapan, sikap, dan tindakan sesuai norma dan nilai yang berlaku.',
        ]
      },
      {
        title: 'Bahasa Indonesia',
        icon: '📖',
        points: [
          'Kata baku: "aktivitas" (bukan "aktifitas"), "izin" (bukan "ijin"), "praktik" (bukan "praktek"), "analisis" (bukan "analisa").',
          'Kalimat efektif: hemat kata, jelas subjek-predikat, tidak ambigu, tidak bertele-tele.',
          'Kata serapan: "kualitas" (quality), "teknik" (technique), "sistem" (system).',
          'Idiom: "tangan kanan" = orang kepercayaan; "kambing hitam" = pihak yang disalahkan.',
          'Tanda koma (,) digunakan untuk memisahkan unsur-unsur perincian dalam suatu bilangan atau daftar.',
          'Sinonim "konkret" = nyata, jelas, berwujud. Antonim "eksplisit" = implisit (tersirat).',
          'Surat resmi/formal: kalimat baku, tidak menggunakan kata ganti "saya" secara berlebihan, hindari singkatan tidak baku.',
        ]
      },
    ]
  },

  {
    id: 'tiu',
    label: 'TIU',
    title: 'Tes Intelegensia Umum',
    icon: '🧠',
    color: '#2E6B57',
    desc: '35 soal · Skor benar = 5 · Skor salah/kosong = 0 · Maksimal = 175',
    topics: [
      {
        title: 'Verbal — Sinonim & Antonim',
        icon: '🔤',
        points: [
          'Sinonim = kata berpadanan makna. Strategi: cari kata yang paling dekat artinya, bukan kata yang mirip bunyinya.',
          'Antonim = kata berlawanan makna. Hati-hati dengan antonim tidak langsung (misal: "aktif" ≠ "pasif" dalam konteks tertentu).',
          'Kata-kata sering muncul: sporadis (jarang/terpencar), otonom (mandiri), konvergen (menyatu), statis (tidak bergerak), elaborasi (pengembangan rinci).',
          'Imun = kebal/tahan terhadap penyakit/pengaruh. Polemik = perdebatan sengit. Asumsi = anggapan/dugaan tanpa bukti.',
          'Tips: jika ragu, eliminasi dulu opsi yang jelas salah, baru pilih dari opsi yang tersisa.',
        ]
      },
      {
        title: 'Verbal — Analogi Kata',
        icon: '🔗',
        points: [
          'Analogi kata: temukan hubungan logis antara pasangan kata pertama, lalu cari pasangan yang memiliki hubungan serupa.',
          'Jenis hubungan: profesi–klien (dokter:pasien), bahan–hasil (padi:beras), tempat penyimpanan (buku:perpustakaan), sebab–akibat (lapar:makan).',
          'Perhatikan urutan hubungannya — "A adalah B" berbeda dengan "B adalah A".',
          'Hindari asosiasi bebas; fokus pada hubungan logis yang paling spesifik dan konsisten.',
        ]
      },
      {
        title: 'Numerik — Aritmetika & Soal Cerita',
        icon: '🔢',
        points: [
          'Kuasai operasi dasar: persentase, diskon, bunga, kecepatan (v = s/t), pekerjaan (1/waktu per orang), perbandingan/rasio.',
          'Rumus kecepatan rata-rata untuk pergi-pulang: v_rata = (2 × v1 × v2) / (v1 + v2) — bukan rata-rata biasa!',
          'Masalah kerja (work problem): jika A selesai dalam x hari dan B dalam y hari, bersama selesai dalam xy/(x+y) hari.',
          'Selalu baca soal cerita dua kali. Identifikasi: apa yang diketahui, apa yang ditanya, satuan apa yang digunakan.',
          'Cek kewajaran jawaban — jika hasilnya tidak masuk akal, kemungkinan ada kesalahan operasi.',
        ]
      },
      {
        title: 'Numerik — Deret Angka',
        icon: '📈',
        points: [
          'Deret aritmetika: selisih antar suku tetap (a, a+d, a+2d, ...). Cari pola selisihnya terlebih dahulu.',
          'Deret geometri: rasio antar suku tetap (a, ar, ar², ...). Cari pola perkaliannya.',
          'Deret kuadrat: suku ke-n = n². Misal: 1, 4, 9, 16, 25, ...',
          'Deret dengan selisih berubah: perhatikan selisih antara selisih (selisih tingkat dua).',
          'Deret gabungan: kadang ada dua deret yang disisipkan bergantian (ganjil dan genap terpisah).',
          'Tips cepat: hitung selisih suku pertama, lalu selisih dari selisih itu, cari polanya.',
        ]
      },
      {
        title: 'Numerik — Perbandingan Kuantitatif',
        icon: '⚖️',
        points: [
          'Bandingkan dua kuantitas: A vs B. Jawaban: A > B / A < B / A = B / tidak dapat ditentukan.',
          'Ubah semua ke satuan yang sama sebelum membandingkan (pecahan → desimal, atau samakan penyebut).',
          'Hati-hati dengan jebakan angka yang terlihat serupa tapi berbeda secara nilai (misal: 3/7 vs 0.43).',
          '"Tidak dapat ditentukan" dipilih hanya jika hasil bergantung pada nilai variabel yang tidak diketahui.',
        ]
      },
      {
        title: 'Figural — Analogi, Serial & Ketidaksamaan',
        icon: '🔷',
        points: [
          'Analogi gambar: temukan aturan transformasi dari gambar pertama ke gambar kedua, terapkan pada gambar ketiga.',
          'Pola transformasi umum: rotasi (90°/180°/270°), refleksi/cermin, penambahan/pengurangan elemen, perubahan isi (solid↔outline), perubahan ukuran.',
          'Serial gambar: temukan aturan yang berlaku secara konsisten dari gambar ke gambar berikutnya.',
          'Ketidaksamaan gambar: cari satu gambar yang berbeda dari kelompoknya — bedanya bisa dari jumlah sisi, arah, isi, atau simetri.',
          'Kerjakan figural dengan cepat — jangan terlalu lama di satu soal. Jika buntu, lanjut dan kembali di akhir.',
        ]
      },
    ]
  },

  {
    id: 'tkp',
    label: 'TKP',
    title: 'Tes Karakteristik Pribadi',
    icon: '🤝',
    color: '#8C2F39',
    desc: '45 soal · Setiap opsi bernilai 1–5 · Kosong = 0 · Maksimal = 225',
    topics: [
      {
        title: 'Cara Mengerjakan TKP',
        icon: '💡',
        points: [
          'Tidak ada jawaban "salah" dalam TKP — setiap opsi memiliki nilai antara 1 hingga 5.',
          'Opsi dengan nilai 5 selalu mencerminkan sikap yang PALING PROAKTIF, SOLUTIF, EMPATIK, dan SESUAI SOP/aturan.',
          'Opsi dengan nilai 1 biasanya mencerminkan sikap yang PALING PASIF, DESTRUKTIF, atau MELANGGAR ATURAN.',
          'JANGAN PERNAH mengosongkan jawaban TKP — jawaban kosong = skor 0, sedangkan opsi terburuk pun = 1.',
          'Bayangkan diri sebagai ASN teladan: apa yang dilakukan seorang pegawai pemerintah yang ideal?',
          'Hindari opsi yang menyalahkan, menghindari tanggung jawab, bersikap pasif, atau emosional berlebihan.',
        ]
      },
      {
        title: 'Pelayanan Publik',
        icon: '🏢',
        points: [
          'Prinsip utama: ramah, cepat, tepat, transparan, adil, dan tidak diskriminatif.',
          'Selalu utamakan penyelesaian masalah warga dengan cara yang sopan dan beralasan jelas.',
          'Jika ada keluhan: dengarkan, akui, minta maaf, beri solusi konkret — jangan defensif atau mengabaikan.',
          'Kelompok prioritas (lansia, ibu hamil, disabilitas) harus dilayani melalui jalur khusus.',
          'Menghapus kritik publik di media sosial instansi adalah bentuk ketidaktransparanan yang harus dihindari.',
          'Gratifikasi (hadiah/uang tanda terima kasih dari warga) WAJIB ditolak — terima = pelanggaran integritas.',
        ]
      },
      {
        title: 'Jejaring Kerja & Profesionalitas',
        icon: '🤝',
        points: [
          'Komunikasi terbuka adalah kunci: sampaikan masalah, pendapat, atau ketidaksetujuan secara langsung dan konstruktif.',
          'Jika ada rekan bermasalah: bicarakan secara personal terlebih dahulu sebelum melapor ke atasan.',
          'Terima dan respons kritik secara profesional — jangan emosional, jangan menyimpan dendam.',
          'Proaktif membantu rekan baru beradaptasi mencerminkan semangat kerja tim yang kuat.',
          'Jaga objektivitas saat diminta menilai kinerja orang lain — hindari pujian berlebihan atau menjatuhkan.',
          'Aktif dalam kegiatan networking/relasi lintas instansi dan tindak lanjuti koneksi yang terbentuk.',
        ]
      },
      {
        title: 'Sosial Budaya',
        icon: '🌏',
        points: [
          'Hargai keberagaman SARA (suku, agama, ras, antargolongan) secara aktif, bukan sekadar toleransi pasif.',
          'Siap ditempatkan di berbagai daerah dan aktif beradaptasi dengan budaya serta kearifan lokal setempat.',
          'Jika menyaksikan perundungan/diskriminasi di tempat kerja: tegur pelaku, bela korban, dorong inklusivitas.',
          'Partisipasi aktif dalam kegiatan sosial (gotong royong, dll.) mencerminkan kepedulian ASN terhadap masyarakat.',
          'Hormati perayaan hari besar keagamaan rekan yang berbeda keyakinan — berikan ucapan selamat secara tulus.',
        ]
      },
      {
        title: 'TIK & Digitalisasi',
        icon: '💻',
        points: [
          'Adaptif terhadap teknologi baru: pelajari dengan cepat, bantu rekan lain yang kesulitan.',
          'Literasi digital: verifikasi informasi sebelum mempercayai/menyebarkan, terutama dari grup media sosial.',
          'Keamanan data instansi adalah tanggung jawab bersama — laporkan kerentanan sesegera mungkin.',
          'Data pribadi warga bersifat rahasia — bagikan hanya berdasarkan izin dan prosedur resmi.',
          'Saat terjadi gangguan sistem: laporkan ke tim teknis DAN informasikan kepada pengguna/warga, serta siapkan alternatif.',
          'Media sosial resmi instansi: utamakan akurasi, ketepatan waktu, dan citra positif lembaga.',
        ]
      },
      {
        title: 'Profesionalisme',
        icon: '🎯',
        points: [
          'Laporkan kesalahan sendiri sesegera mungkin — jangan tunggu ketahuan atau tutupi secara diam-diam.',
          'Hadapi tugas mendadak/target berat dengan strategi, prioritas, dan komunikasi yang jelas ke atasan.',
          'Lakukan tugas di luar deskripsi jabatan dengan semangat saat dibutuhkan — ini mencerminkan loyalitas tim.',
          'Manajemen waktu: prioritaskan berdasarkan urgensi dan dampak, bukan sekadar urutan kedatangan tugas.',
          'Laporkan pelanggaran kode etik rekan sesuai prosedur — diam berarti membiarkan kerusakan berlanjut.',
          'Menerima kritik dari atasan: dengarkan, refleksikan, dan jadikan motivasi untuk berkembang.',
        ]
      },
      {
        title: 'Anti-Radikalisme',
        icon: '🛡️',
        points: [
          'Tolak dengan tegas segala paham yang bertentangan dengan Pancasila, UUD 1945, dan keutuhan NKRI.',
          'Temuan/indikasi radikalisme di lingkungan kerja wajib dilaporkan kepada pihak berwenang.',
          'Ujaran kebencian berbasis SARA di media sosial: jangan dibagikan, laporkan ke platform, ingatkan orang lain.',
          'Bina bawahan yang terindikasi terpapar paham radikal dengan pendekatan bijak + libatkan pihak berwenang.',
          'Ikut aktif dalam kegiatan penguatan wawasan kebangsaan, jangan menganggapnya tidak penting.',
          'ASN wajib menjaga netralitas dan tidak terlibat dalam kegiatan yang mengancam ideologi negara.',
        ]
      },
    ]
  }
];
