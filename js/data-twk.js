/* ============================================================
   BANK SOAL — TES WAWASAN KEBANGSAAN (TWK)
   30 soal · skor: benar = 5, salah/kosong = 0 · skor maksimal = 150
   ============================================================ */

const TWK_QUESTIONS = [
  {
    id: 'twk-01', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Pancasila berkedudukan sebagai sumber dari segala sumber hukum negara. Ketentuan ini secara eksplisit diatur dalam...',
    options: [
      'Undang-Undang Dasar 1945 Pasal 1 ayat (1)',
      'UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan',
      'Dekrit Presiden 5 Juli 1959',
      'Piagam Jakarta',
      'Surat Perintah Sebelas Maret'
    ],
    answer: 1,
    explanation: 'UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan menempatkan Pancasila sebagai sumber dari segala sumber hukum negara, melanjutkan ketentuan yang sebelumnya diatur dalam Tap MPR No. III/MPR/2000.'
  },
  {
    id: 'twk-02', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Makna pokok sila keempat Pancasila, "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan", adalah...',
    options: [
      'Mengutamakan kepentingan pribadi di atas kepentingan bersama',
      'Pengambilan keputusan diutamakan melalui musyawarah untuk mencapai mufakat',
      'Kekuasaan mutlak berada di tangan presiden',
      'Setiap keputusan harus melalui pemungutan suara tanpa diskusi',
      'Rakyat tidak memiliki peran dalam pengambilan keputusan'
    ],
    answer: 1,
    explanation: 'Sila keempat menekankan demokrasi Pancasila: keputusan diutamakan lewat musyawarah untuk mufakat, bukan sekadar pemungutan suara atau kekuasaan sepihak.'
  },
  {
    id: 'twk-03', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Salah satu fungsi pokok UUD 1945 sebagai konstitusi negara adalah...',
    options: [
      'Sebagai pedoman ibadah bagi warga negara',
      'Membatasi kekuasaan pemerintah agar tidak bertindak sewenang-wenang',
      'Mengatur tata cara pelaksanaan ibadah keagamaan',
      'Menentukan kurikulum pendidikan nasional secara rinci',
      'Menetapkan harga kebutuhan pokok'
    ],
    answer: 1,
    explanation: 'Konstitusi pada hakikatnya berfungsi membatasi (constraining) kekuasaan penyelenggara negara agar tetap berlandaskan hukum dan tidak sewenang-wenang.'
  },
  {
    id: 'twk-04', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Sejak era reformasi, UUD 1945 telah mengalami perubahan (amandemen) sebanyak...',
    options: ['2 kali', '3 kali', '4 kali', '5 kali', '6 kali'],
    answer: 2,
    explanation: 'UUD 1945 diamandemen empat kali secara berturut-turut oleh MPR, yaitu pada tahun 1999, 2000, 2001, dan 2002.'
  },
  {
    id: 'twk-05', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Lembaga pemegang kekuasaan kehakiman menurut UUD 1945 adalah...',
    options: [
      'DPR',
      'MPR',
      'Mahkamah Agung dan Mahkamah Konstitusi',
      'Kepolisian Republik Indonesia',
      'Komisi Yudisial'
    ],
    answer: 2,
    explanation: 'Pasal 24 UUD 1945 menyatakan kekuasaan kehakiman dilakukan oleh Mahkamah Agung beserta badan peradilan di bawahnya dan oleh Mahkamah Konstitusi, sementara Komisi Yudisial bersifat menunjang, bukan pemegang kekuasaan kehakiman.'
  },
  {
    id: 'twk-06', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Bentuk negara Indonesia menurut Pasal 1 ayat (1) UUD 1945 adalah...',
    options: [
      'Negara federal',
      'Negara kesatuan berbentuk republik',
      'Negara monarki konstitusional',
      'Negara serikat',
      'Negara kerajaan'
    ],
    answer: 1,
    explanation: 'Pasal 1 ayat (1) UUD 1945 menegaskan Indonesia adalah negara kesatuan yang berbentuk republik, bukan negara federal atau serikat.'
  },
  {
    id: 'twk-07', category: 'TWK', sub: 'Pilar Kebangsaan',
    question: 'Makna "Bhinneka Tunggal Ika" sebagai salah satu pilar kebangsaan adalah...',
    options: [
      'Keberagaman harus dihilangkan demi persatuan',
      'Walau berbeda-beda, tetap satu jua dalam bingkai NKRI',
      'Setiap daerah berhak memisahkan diri',
      'Kelompok mayoritas berhak menekan kelompok minoritas',
      'Persatuan hanya berlaku bagi satu suku tertentu'
    ],
    answer: 1,
    explanation: 'Bhinneka Tunggal Ika menegaskan keberagaman suku, agama, ras, dan budaya justru dirajut menjadi kekuatan persatuan dalam satu bangsa, bukan dihilangkan atau dijadikan alat dominasi.'
  },
  {
    id: 'twk-08', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Sistem pemerintahan yang dianut Indonesia setelah amandemen UUD 1945 adalah...',
    options: ['Parlementer murni', 'Presidensial', 'Monarki absolut', 'Federal parlementer', 'Semi-presidensial'],
    answer: 1,
    explanation: 'Indonesia menganut sistem presidensial: presiden berperan sebagai kepala negara sekaligus kepala pemerintahan dan tidak bertanggung jawab kepada parlemen.'
  },
  {
    id: 'twk-09', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Hak DPR untuk meminta keterangan kepada pemerintah terkait kebijakan yang berdampak luas pada masyarakat disebut hak...',
    options: ['Hak interpelasi', 'Hak angket', 'Hak budget', 'Hak imunitas', 'Hak inisiatif'],
    answer: 0,
    explanation: 'Hak interpelasi adalah hak DPR meminta keterangan kepada Presiden mengenai kebijakan penting yang berdampak luas, berbeda dengan hak angket yang berkaitan dengan penyelidikan suatu kebijakan.'
  },
  {
    id: 'twk-10', category: 'TWK', sub: 'Pancasila & Tata Negara',
    question: 'Lembaga yang berwenang menguji undang-undang terhadap UUD 1945 (judicial review) adalah...',
    options: ['Mahkamah Agung', 'Mahkamah Konstitusi', 'DPR', 'Komisi Yudisial', 'Kejaksaan Agung'],
    answer: 1,
    explanation: 'Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD 1945, sedangkan Mahkamah Agung berwenang menguji peraturan di bawah undang-undang terhadap undang-undang.'
  },
  {
    id: 'twk-11', category: 'TWK', sub: 'Sejarah Nasional',
    question: 'Peristiwa Sumpah Pemuda yang menegaskan tekad persatuan pemuda Indonesia terjadi pada tanggal...',
    options: ['17 Agustus 1945', '28 Oktober 1928', '1 Juni 1945', '10 November 1945', '20 Mei 1908'],
    answer: 1,
    explanation: 'Sumpah Pemuda dideklarasikan pada 28 Oktober 1928 dalam Kongres Pemuda II di Jakarta, menegaskan tekad satu nusa, satu bangsa, dan satu bahasa.'
  },
  {
    id: 'twk-12', category: 'TWK', sub: 'Sejarah Nasional',
    question: 'Organisasi pergerakan nasional bercorak modern pertama, didirikan tahun 1908, adalah...',
    options: ['Sarekat Islam', 'Budi Utomo', 'Indische Partij', 'Perhimpunan Indonesia', 'Partai Nasional Indonesia'],
    answer: 1,
    explanation: 'Budi Utomo didirikan pada 20 Mei 1908 dan dianggap sebagai organisasi modern pertama yang menandai awal kebangkitan nasional, meski awalnya berfokus pada pendidikan dan budaya.'
  },
  {
    id: 'twk-13', category: 'TWK', sub: 'Sejarah Nasional',
    question: 'Naskah Proklamasi Kemerdekaan Indonesia dirumuskan di rumah Laksamana Maeda oleh tiga tokoh, yaitu...',
    options: [
      'Soekarno, Hatta, dan Ahmad Soebardjo',
      'Soekarno, Sutan Syahrir, dan Muh. Yamin',
      'Hatta, Sjahrir, dan Soepomo',
      'Soekarno, Hatta, dan Soepomo',
      'Ahmad Soebardjo, Sjahrir, dan Tan Malaka'
    ],
    answer: 0,
    explanation: 'Naskah proklamasi dirumuskan pada dini hari 17 Agustus 1945 di rumah Laksamana Maeda oleh Soekarno, Mohammad Hatta, dan Ahmad Soebardjo, lalu diketik oleh Sayuti Melik.'
  },
  {
    id: 'twk-14', category: 'TWK', sub: 'Sejarah Nasional',
    question: 'Konferensi Meja Bundar (KMB) yang menghasilkan pengakuan kedaulatan Indonesia oleh Belanda dilaksanakan di kota...',
    options: ['Linggarjati', 'Renville', 'Den Haag', 'Yogyakarta', 'Bandung'],
    answer: 2,
    explanation: 'KMB diselenggarakan di Den Haag, Belanda pada akhir 1949 dan menghasilkan pengakuan kedaulatan Republik Indonesia Serikat oleh Kerajaan Belanda.'
  },
  {
    id: 'twk-15', category: 'TWK', sub: 'Sejarah Nasional',
    question: 'Peristiwa Gerakan 30 September (G30S) terjadi pada tahun...',
    options: ['1955', '1965', '1966', '1975', '1998'],
    answer: 1,
    explanation: 'G30S terjadi pada malam 30 September hingga dini hari 1 Oktober 1965, yang berdampak besar pada perubahan politik nasional sesudahnya.'
  },
  {
    id: 'twk-16', category: 'TWK', sub: 'Sejarah Nasional',
    question: 'Dekrit Presiden 5 Juli 1959 pada intinya menetapkan...',
    options: [
      'Pembentukan kabinet baru',
      'Pembubaran DPR hasil pemilu',
      'Kembali ke UUD 1945 dan membubarkan Konstituante',
      'Pengangkatan presiden seumur hidup',
      'Pembentukan negara federal'
    ],
    answer: 2,
    explanation: 'Dekrit Presiden 5 Juli 1959 menetapkan pembubaran Konstituante dan berlakunya kembali UUD 1945, sebagai respons atas kegagalan Konstituante menyusun konstitusi baru.'
  },
  {
    id: 'twk-17', category: 'TWK', sub: 'Bela Negara & Integritas',
    question: 'Bela negara bagi warga negara Indonesia tidak selalu berarti mengangkat senjata, tetapi dapat diwujudkan melalui...',
    options: [
      'Membayar pajak tepat waktu dan menaati hukum',
      'Menghindari segala bentuk kewajiban sosial',
      'Mengabaikan isu-isu kebangsaan',
      'Bersikap apatis terhadap pembangunan daerah',
      'Memprioritaskan kepentingan golongan di atas negara'
    ],
    answer: 0,
    explanation: 'Bela negara memiliki makna luas, termasuk kontribusi nonfisik seperti menaati hukum, membayar pajak, berprestasi, dan menjaga persatuan — tidak terbatas pada keterlibatan militer.'
  },
  {
    id: 'twk-18', category: 'TWK', sub: 'Bela Negara & Integritas',
    question: 'Seorang ASN menerima gratifikasi dari rekanan proyek dengan alasan "mempercepat" proses administrasi. Tindakan ini melanggar nilai...',
    options: ['Profesionalisme', 'Inovasi', 'Integritas', 'Kompetensi teknis', 'Loyalitas semu'],
    answer: 2,
    explanation: 'Menerima gratifikasi merupakan pelanggaran integritas karena bertentangan dengan prinsip kejujuran dan menyalahgunakan posisi untuk keuntungan pribadi, meski beralasan "mempercepat" pekerjaan.'
  },
  {
    id: 'twk-19', category: 'TWK', sub: 'Bela Negara & Integritas',
    question: 'Wujud nasionalisme seorang ASN dalam menjalankan tugas sehari-hari paling tepat ditunjukkan dengan...',
    options: [
      'Mendahulukan kepentingan kelompok atau golongan tertentu',
      'Bekerja profesional dan netral tanpa membedakan suku, agama, atau afiliasi politik masyarakat yang dilayani',
      'Hanya melayani masyarakat yang berasal dari daerah yang sama',
      'Menyebarkan pandangan politik pribadi saat bertugas',
      'Mengutamakan instansi tempat kerabat bekerja'
    ],
    answer: 1,
    explanation: 'Nasionalisme ASN diwujudkan melalui sikap netral, profesional, dan adil dalam pelayanan publik, tanpa diskriminasi suku, agama, ras, golongan, maupun preferensi politik.'
  },
  {
    id: 'twk-20', category: 'TWK', sub: 'Bela Negara & Integritas',
    question: 'Berikut yang termasuk ancaman nonmiliter terhadap keutuhan NKRI adalah...',
    options: [
      'Invasi militer negara lain',
      'Penyebaran hoaks dan ujaran kebencian yang memecah belah persatuan',
      'Latihan perang gabungan TNI',
      'Patroli perbatasan oleh aparat keamanan',
      'Pengadaan alutsista pertahanan'
    ],
    answer: 1,
    explanation: 'Ancaman nonmiliter mencakup disinformasi, ujaran kebencian, dan radikalisme yang merusak kohesi sosial, berbeda dengan ancaman militer berupa agresi fisik.'
  },
  {
    id: 'twk-21', category: 'TWK', sub: 'Bela Negara & Integritas',
    question: 'Salah satu nilai dasar bela negara yang berlaku secara nasional adalah...',
    options: ['Mengutamakan kepentingan pribadi', 'Cinta tanah air', 'Apatis terhadap kondisi bangsa', 'Individualisme tinggi', 'Menolak keberagaman'],
    answer: 1,
    explanation: 'Cinta tanah air adalah salah satu nilai dasar bela negara, di samping kesadaran berbangsa-bernegara, yakin pada Pancasila, rela berkorban, dan kemampuan awal bela negara.'
  },
  {
    id: 'twk-22', category: 'TWK', sub: 'Bela Negara & Integritas',
    question: 'Integritas seorang calon ASN paling utama tercermin dari konsistensi antara...',
    options: [
      'Pencapaian akademik dan jabatan yang diinginkan',
      'Ucapan, sikap, dan tindakan dengan nilai kebenaran meski tidak diawasi',
      'Penampilan fisik dengan jabatan struktural',
      'Jumlah relasi dengan pejabat tertentu',
      'Kecepatan kerja tanpa memperhatikan aturan'
    ],
    answer: 1,
    explanation: 'Integritas pada dasarnya adalah konsistensi antara ucapan, sikap, dan perbuatan sesuai nilai kebenaran dan etika, termasuk ketika tidak ada pihak yang mengawasi.'
  },
  {
    id: 'twk-23', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Penulisan kata baku yang tepat sesuai KBBI adalah...',
    options: ['Aktifitas', 'Aktivitas', 'Aktiviti', 'Activitas', 'Aktipitas'],
    answer: 1,
    explanation: 'Bentuk baku sesuai KBBI adalah "aktivitas", mengikuti pola penyerapan akhiran -itas, bukan -ifitas atau bentuk lainnya.'
  },
  {
    id: 'twk-24', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Kalimat yang menggunakan struktur baku dan efektif adalah...',
    options: [
      'Bagi para peserta yang terlambat tidak diperbolehkan masuk ruangan',
      'Para peserta yang terlambat tidak diperbolehkan masuk ruangan',
      'Daripada peserta terlambat tidak diperbolehkan masuk ruangan',
      'Untuk peserta terlambat dilarang tidak masuk ruangan',
      'Peserta terlambat akan tidak diperbolehkan untuk masuk ruangan'
    ],
    answer: 1,
    explanation: 'Kalimat efektif menghindari kata depan seperti "bagi/untuk/daripada" di awal yang membuat kalimat kehilangan subjek jelas; opsi B memiliki subjek langsung dan jelas.'
  },
  {
    id: 'twk-25', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Sinonim kata "konkret" adalah...',
    options: ['Abstrak', 'Nyata', 'Samar', 'Maya', 'Imajiner'],
    answer: 1,
    explanation: '"Konkret" bermakna nyata, berwujud, dan dapat dilihat/diraba, sehingga sinonimnya adalah "nyata", berlawanan dengan "abstrak".'
  },
  {
    id: 'twk-26', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Penulisan unsur serapan yang benar dari kata "quality" menurut kaidah bahasa Indonesia adalah...',
    options: ['Kwalitas', 'Kualitas', 'Qualitas', 'Kuwalitas', 'Kwalitet'],
    answer: 1,
    explanation: 'Kata serapan "quality" diserap menjadi "kualitas" sesuai pedoman ejaan bahasa Indonesia, bukan "kwalitas" atau bentuk lainnya.'
  },
  {
    id: 'twk-27', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Makna ungkapan "tangan kanan" dalam kalimat "Ia diangkat menjadi tangan kanan direktur" adalah...',
    options: [
      'Orang yang menggunakan tangan kanan',
      'Orang kepercayaan atau pembantu utama',
      'Orang yang bekerja paruh waktu',
      'Orang yang baru bergabung',
      'Orang yang sering berselisih'
    ],
    answer: 1,
    explanation: '"Tangan kanan" adalah ungkapan (idiom) bermakna orang kepercayaan atau pembantu utama seseorang, bukan makna harfiah anggota tubuh.'
  },
  {
    id: 'twk-28', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Kalimat berikut yang merupakan kalimat baku adalah...',
    options: [
      'Dia bilang kalau besok akan datang',
      'Dia mengatakan bahwa besok akan datang',
      'Dia ngomong besok bakal datang',
      'Katanya, besok dia akan datang kok',
      'Dia bicara besok mau datang'
    ],
    answer: 1,
    explanation: 'Kalimat baku menggunakan kata penghubung formal seperti "bahwa", bukan kata informal seperti "kalau", "bilang", "ngomong", atau "bakal".'
  },
  {
    id: 'twk-29', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Penggunaan tanda baca yang tepat terdapat pada kalimat...',
    options: [
      'Ia membeli; buku, pensil, dan penghapus.',
      'Ia membeli buku, pensil, dan penghapus.',
      'Ia membeli, buku pensil dan penghapus.',
      'Ia membeli buku; pensil; dan penghapus.',
      'Ia membeli buku pensil, dan, penghapus.'
    ],
    answer: 1,
    explanation: 'Tanda koma digunakan untuk memisahkan unsur dalam suatu perincian, sehingga penulisan tepat adalah "buku, pensil, dan penghapus" tanpa tanda titik koma yang tidak relevan di sini.'
  },
  {
    id: 'twk-30', category: 'TWK', sub: 'Bahasa Indonesia',
    question: 'Antonim dari kata "eksplisit" adalah...',
    options: ['Implisit', 'Jelas', 'Terang', 'Gamblang', 'Pasti'],
    answer: 0,
    explanation: '"Eksplisit" berarti dinyatakan secara tegas dan jelas, sehingga antonimnya adalah "implisit" yang berarti tersirat atau tidak dinyatakan langsung.'
  }
];
