/* ============================================================
   BANK SOAL — TES KARAKTERISTIK PRIBADI (TKP)
   45 soal · setiap opsi diberi skor 1–5 (tidak ada jawaban "salah")
   kosong = 0 · skor maksimal = 225
   Skor mencerminkan seberapa ideal sikap tersebut bagi nilai-nilai ASN:
   pelayanan publik, integritas, profesionalisme, kerja sama, dan
   wawasan kebangsaan. Semakin proaktif & solutif suatu sikap → skor
   semakin tinggi.
   ============================================================ */

const TKP_QUESTIONS = [
  {
    id: 'tkp-01', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Seorang warga datang ke loket Anda dengan dokumen permohonan yang tidak lengkap. Warga tersebut sudah menempuh perjalanan jauh untuk mengurusnya. Sikap Anda adalah...',
    options: [
      'Menolak permohonan dengan nada ketus tanpa penjelasan apa pun',
      'Tetap memproses permohonan meskipun dokumen tidak lengkap agar warga tidak kecewa',
      'Melempar warga tersebut ke petugas lain agar tidak menjadi tanggung jawab saya',
      'Menjelaskan secara singkat bahwa dokumennya kurang lalu menyuruhnya datang kembali',
      'Menjelaskan dengan sopan dokumen apa yang masih kurang dan membantu mengarahkan cara melengkapinya'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Pelayanan publik yang ideal tetap berpegang pada prosedur (tidak memproses dokumen tidak lengkap) namun disampaikan dengan empati dan solusi konkret. Memproses dokumen tidak lengkap (skor 2) justru melanggar aturan meski terlihat "membantu". Sikap terbaik adalah jujur soal kekurangan dokumen sekaligus membantu warga menyelesaikannya.'
  },
  {
    id: 'tkp-02', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Antrean di loket layanan sangat panjang dan terdapat seorang lanjut usia (lansia) yang sudah menunggu cukup lama. Sikap Anda sebagai petugas adalah...',
    options: [
      'Mengabaikan kondisi lansia tersebut dan tetap meminta menunggu seperti warga lain tanpa keterangan',
      'Menyuruh lansia tetap menunggu di kursi tunggu biasa hingga antreannya tiba',
      'Menyarankan agar keluarga lansia tersebut yang mengurus saja, sedangkan lansianya disuruh pulang',
      'Memberi tahu bahwa ada jalur prioritas namun tetap meminta menunggu sebentar tanpa membantu langsung',
      'Segera mengarahkan ke jalur/kursi prioritas dan membantu mempercepat prosesnya sesuai SOP layanan prioritas'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Standar pelayanan publik di Indonesia mewajibkan adanya jalur prioritas bagi lansia, ibu hamil, dan penyandang disabilitas. ASN yang baik proaktif mengarahkan dan membantu kelompok prioritas, bukan sekadar membiarkan mereka menunggu sesuai urutan umum.'
  },
  {
    id: 'tkp-03', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Instansi Anda menerima keluhan masyarakat soal pelayanan yang lambat melalui kolom komentar media sosial resmi instansi. Sebagai admin yang mengelola akun tersebut, Anda...',
    options: [
      'Menghapus komentar tersebut agar tidak terlihat oleh warga lain',
      'Membiarkan komentar tersebut tanpa memberikan tanggapan apa pun',
      'Membalas dengan nada defensif dan menyalahkan warga yang mengeluh',
      'Membalas dengan singkat meminta maaf namun tanpa solusi yang konkret',
      'Membalas dengan sopan, meminta maaf, menjelaskan penyebabnya, dan menyampaikan langkah perbaikan yang akan dilakukan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Menyembunyikan kritik publik (menghapus komentar) adalah bentuk ketidaktransparanan yang justru merusak kepercayaan publik terhadap instansi. Sikap profesional ASN adalah merespons keluhan secara terbuka, empatik, dan disertai langkah tindak lanjut yang jelas.'
  },
  {
    id: 'tkp-04', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Seorang warga komplain karena merasa dipersulit dalam mengurus suatu layanan, padahal menurut Anda prosedur yang dijalankan sudah benar. Anda akan...',
    options: [
      'Bersikukuh pada pendirian dan menyalahkan warga karena tidak memahami prosedur',
      'Diam saja dan membiarkan warga tetap kebingungan',
      'Menjelaskan ulang prosedur namun dengan nada kurang sabar',
      'Menjelaskan ulang prosedur dengan sabar tanpa menawarkan solusi tambahan',
      'Menjelaskan dengan sabar dan empati, serta menawarkan alternatif solusi agar warga tidak merasa dipersulit'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Benar secara prosedural tidak cukup; ASN yang profesional juga harus mengomunikasikannya dengan empati dan mencari jalan keluar yang meringankan warga, bukan sekadar mempertahankan posisi formalnya.'
  },
  {
    id: 'tkp-05', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Seorang warga tiba di kantor pelayanan tepat setelah jam operasional berakhir, padahal ia telah menempuh perjalanan jauh untuk mengurus dokumen penting. Sikap Anda yang paling tepat adalah...',
    options: [
      'Menolak dengan ketus karena jam kerja sudah usai',
      'Menyuruhnya datang besok tanpa memberikan penjelasan atau alternatif apa pun',
      'Menerimanya namun dengan sikap dan wajah yang tidak ramah',
      'Menjelaskan kebijakan jam operasional dengan baik, lalu mengarahkan ke informasi loket/jadwal lain yang relevan',
      'Berusaha membantu sebisa mungkin sesuai aturan yang berlaku, misalnya tetap melayani seperlunya jika masih dimungkinkan atau mencari solusi terbaik lain'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'ASN tetap harus taat pada jam operasional resmi, namun bentuk pelayanan prima tetap dituntut: mengutamakan solusi dan empati kepada warga selama tidak melanggar aturan, bukan menolak secara kaku atau bersikap tidak ramah.'
  },
  {
    id: 'tkp-06', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Atasan Anda meminta agar kerabatnya didahulukan dalam antrean pelayanan publik di kantor Anda. Sikap Anda adalah...',
    options: [
      'Menuruti permintaan atasan dan mendahulukan kerabatnya tanpa mempertanyakan apa pun',
      'Menuruti permintaan tersebut meski merasa tidak nyaman, tanpa menyampaikan keberatan',
      'Menolak secara terang-terangan dan emosional di depan umum',
      'Menolak secara halus tanpa memberikan alasan yang jelas kepada atasan',
      'Menolak dengan sopan, menjelaskan pentingnya prinsip keadilan dalam pelayanan publik, dan tetap melayani sesuai antrean'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Keadilan dan kesetaraan layanan adalah prinsip dasar pelayanan publik. ASN yang berintegritas berani menolak intervensi yang melanggar prinsip ini, namun tetap dengan cara yang sopan dan beralasan jelas, bukan emosional atau diam-diam menolak.'
  },
  {
    id: 'tkp-07', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Sistem layanan daring instansi Anda tiba-tiba mengalami gangguan/error saat banyak warga mengajukan permohonan secara bersamaan. Sebagai petugas, Anda...',
    options: [
      'Membiarkan masalah tersebut karena dianggap bukan tanggung jawab Anda',
      'Menyalahkan warga dan menganggap mereka yang salah melakukan input',
      'Melaporkan ke tim IT namun tidak memberikan informasi apa pun kepada warga yang menunggu',
      'Melaporkan ke tim IT dan memberi tahu warga bahwa sedang terjadi gangguan sistem',
      'Segera melaporkan ke tim IT, menginformasikan kondisi secara transparan kepada warga, dan menawarkan alternatif solusi (misalnya layanan manual atau perpanjangan waktu)'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Sikap TIK/profesionalisme ASN yang baik mengutamakan transparansi dan solusi cepat saat terjadi gangguan teknis, bukan menyalahkan pihak lain atau membiarkan warga tanpa informasi.'
  },
  {
    id: 'tkp-08', category: 'TKP', sub: 'Pelayanan Publik',
    question: 'Anda menghadapi seorang warga yang marah-marah karena merasa pelayanan yang diberikan buruk. Reaksi Anda yang paling tepat adalah...',
    options: [
      'Membalas dengan emosi yang sama',
      'Diam tanpa merespons sama sekali',
      'Meminta warga untuk tenang tanpa mendengarkan keluhannya terlebih dahulu',
      'Mendengarkan keluhan dan meminta maaf, namun tidak menindaklanjutinya',
      'Tetap tenang, mendengarkan keluhan dengan empati, meminta maaf, dan segera mencari solusi atas keluhan tersebut'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Pengendalian emosi dan empati adalah kunci pelayanan publik yang baik. ASN dituntut tetap profesional menghadapi warga yang emosional, mendengarkan dengan baik, dan menindaklanjuti keluhan secara konkret.'
  },

  {
    id: 'tkp-09', category: 'TKP', sub: 'Jejaring Kerja',
    question: 'Rekan kerja satu tim Anda sering tidak menyelesaikan tugasnya tepat waktu sehingga menghambat capaian target tim. Anda akan...',
    options: [
      'Menegurnya dengan kasar di depan anggota tim lain',
      'Melaporkan langsung ke atasan tanpa membicarakannya dahulu dengan rekan tersebut',
      'Membiarkan saja dan mengambil alih seluruh tugasnya sendirian',
      'Membicarakan secara personal apa kendalanya, namun tidak menawarkan bantuan',
      'Membicarakan secara personal, mencari tahu kendalanya, dan menawarkan bantuan/solusi bersama agar target tim tetap tercapai'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Membangun jejaring kerja yang sehat membutuhkan komunikasi langsung dan suportif terhadap rekan, bukan menegur secara kasar di depan umum, melapor tanpa konfirmasi, atau menanggung beban sendirian.'
  },
  {
    id: 'tkp-10', category: 'TKP', sub: 'Jejaring Kerja',
    question: 'Anda diminta bekerja sama dengan tim dari instansi lain yang memiliki budaya kerja cukup berbeda dengan tim Anda. Sikap Anda adalah...',
    options: [
      'Menolak kerja sama tersebut karena dianggap merepotkan',
      'Bekerja sama seadanya tanpa berusaha memahami cara kerja mereka',
      'Mengikuti arahan kerja sama tersebut tanpa memberikan kontribusi aktif',
      'Beradaptasi dengan budaya kerja mereka namun bersikap pasif menunggu arahan',
      'Aktif beradaptasi, membangun komunikasi terbuka, dan berkontribusi penuh agar kerja sama lintas instansi berjalan efektif'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Jejaring kerja yang efektif menuntut sikap adaptif dan kontribusi aktif terhadap mitra kerja yang berbeda latar belakang, bukan sekadar mengikuti pasif atau menolak kerja sama.'
  },
  {
    id: 'tkp-11', category: 'TKP', sub: 'Jejaring Kerja',
    question: 'Dalam rapat tim, terjadi perbedaan pendapat mengenai solusi terbaik untuk sebuah proyek. Sikap Anda adalah...',
    options: [
      'Memaksakan pendapat sendiri tanpa mau mendengarkan pendapat orang lain',
      'Diam saja meski tidak setuju demi menghindari konflik',
      'Menyampaikan pendapat namun langsung menyerah saat dibantah sedikit',
      'Menyampaikan pendapat dengan data pendukung namun kurang terbuka pada masukan lain',
      'Menyampaikan pendapat secara terbuka dengan data pendukung, serta mendengarkan dan mempertimbangkan masukan rekan lain untuk mencapai solusi terbaik'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Kolaborasi tim yang sehat membutuhkan keberanian menyampaikan pendapat berbasis data sekaligus keterbukaan terhadap masukan orang lain, bukan memaksakan pendapat atau memilih diam demi menghindari konflik.'
  },
  {
    id: 'tkp-12', category: 'TKP', sub: 'Jejaring Kerja',
    question: 'Seorang rekan kerja baru di tim Anda terlihat kesulitan beradaptasi dengan pekerjaannya. Sikap Anda adalah...',
    options: [
      'Membiarkan rekan baru tersebut belajar sendiri tanpa bantuan apa pun',
      'Membantu hanya jika rekan tersebut meminta secara langsung',
      'Membantu sekadarnya tanpa memberikan penjelasan yang detail',
      'Membantu menjelaskan tugas-tugas dasar namun terbatas pada jam kerja saja',
      'Secara proaktif membimbing, berbagi pengetahuan, dan memastikan rekan baru tersebut nyaman beradaptasi dengan tim'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Membangun jejaring kerja yang solid termasuk sikap proaktif membantu rekan baru beradaptasi, bukan menunggu diminta atau membantu sekadarnya saja.'
  },
  {
    id: 'tkp-13', category: 'TKP', sub: 'Jejaring Kerja',
    question: 'Pembagian tugas dalam tim Anda dirasa tidak rata; sebagian rekan mendapat beban kerja yang lebih ringan. Sikap Anda adalah...',
    options: [
      'Memprotes ke atasan dengan emosi tanpa data pendukung yang jelas',
      'Mengerjakan tugas sendiri sambil menyimpan kekesalan tanpa mengomunikasikannya',
      'Membahasnya langsung ke rekan yang tugasnya lebih ringan namun dengan menyalahkan',
      'Mendiskusikan pembagian tugas secara personal dengan rekan yang bersangkutan',
      'Mendiskusikan permasalahan ini secara terbuka dan konstruktif dengan seluruh tim untuk mencapai pembagian tugas yang lebih adil dan efisien'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Penyelesaian masalah ketidakadilan beban kerja sebaiknya dilakukan secara terbuka, konstruktif, dan melibatkan tim, bukan dengan memendam kekesalan atau menyalahkan rekan secara langsung.'
  },
  {
    id: 'tkp-14', category: 'TKP', sub: 'Jejaring Kerja',
    question: 'Anda diundang menghadiri acara untuk membangun relasi (networking) lintas instansi demi efektivitas kerja sama di masa depan. Sikap Anda adalah...',
    options: [
      'Menolak hadir karena dianggap tidak penting dan hanya membuang waktu',
      'Hadir namun bersikap pasif dan tidak banyak berinteraksi',
      'Hadir dan berinteraksi dengan peserta lain seadanya',
      'Hadir, aktif berkenalan dengan peserta lain, namun tidak menindaklanjuti relasi yang terbentuk',
      'Hadir, aktif membangun relasi dengan peserta lain, dan menindaklanjutinya agar bermanfaat bagi kerja sama ke depan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Jejaring kerja yang bernilai tidak hanya soal kehadiran, tetapi juga keaktifan membangun relasi dan menindaklanjutinya secara konkret demi manfaat kerja sama jangka panjang.'
  },
  {
    id: 'tkp-15', category: 'TKP', sub: 'Jejaring Kerja',
    question: 'Atasan Anda meminta pendapat mengenai kinerja seorang rekan setim yang sebenarnya kurang baik. Sikap Anda adalah...',
    options: [
      'Memuji secara berlebihan agar tidak terjadi konflik dengan rekan tersebut',
      'Diam dan menghindar memberikan pendapat apa pun',
      'Mengkritik secara berlebihan dan menjatuhkan rekan tersebut',
      'Memberikan pendapat objektif namun tanpa menyertakan saran perbaikan',
      'Memberikan pendapat secara objektif dan konstruktif, lengkap dengan saran perbaikan demi kepentingan tim'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Kejujuran yang konstruktif dibutuhkan dalam membangun tim yang sehat. Memberi pendapat objektif disertai solusi perbaikan jauh lebih bernilai daripada memuji palsu, menghindar, atau menjatuhkan rekan secara berlebihan.'
  },

  {
    id: 'tkp-16', category: 'TKP', sub: 'Sosial Budaya',
    question: 'Tim kerja Anda terdiri dari rekan-rekan dengan suku, agama, dan daerah asal yang berbeda-beda. Sikap Anda sehari-hari adalah...',
    options: [
      'Hanya berinteraksi dengan rekan yang memiliki latar belakang sama dengan Anda',
      'Bersikap acuh terhadap perbedaan tersebut tanpa berusaha memahaminya',
      'Menghargai perbedaan tersebut namun jarang berinteraksi dengan rekan yang berbeda latar belakang',
      'Menghargai perbedaan dan sesekali berinteraksi lintas latar belakang',
      'Menghargai keberagaman, aktif berinteraksi dengan semua rekan, dan menjadikan perbedaan sebagai kekuatan kolaborasi tim'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Nilai sosial budaya ASN menuntut sikap aktif merawat keberagaman sebagai kekuatan, bukan sekadar toleransi pasif atau membatasi interaksi hanya dengan kelompok yang serupa.'
  },
  {
    id: 'tkp-17', category: 'TKP', sub: 'Sosial Budaya',
    question: 'Anda mendapat penugasan di suatu daerah dengan budaya dan kebiasaan masyarakat yang sangat berbeda dari daerah asal Anda. Sikap Anda adalah...',
    options: [
      'Menolak penugasan tersebut karena merasa tidak nyaman dengan budaya setempat',
      'Menerima penugasan namun menutup diri dari kebiasaan masyarakat lokal',
      'Menerima dan beradaptasi seadanya tanpa usaha lebih',
      'Menerima, mempelajari budaya lokal, namun belum aktif terlibat dalam kegiatan masyarakat',
      'Menerima dengan terbuka, mempelajari dan menghormati budaya lokal, serta aktif berbaur dalam kegiatan masyarakat setempat'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'ASN dituntut siap ditempatkan di berbagai daerah dengan keberagaman budaya. Sikap terbaik adalah terbuka, mempelajari, menghormati, dan aktif berbaur dengan budaya lokal, bukan menutup diri atau menolak penugasan.'
  },
  {
    id: 'tkp-18', category: 'TKP', sub: 'Sosial Budaya',
    question: 'Saat diskusi santai, seorang rekan kerja menyampaikan pandangan keagamaan/keyakinan yang berbeda dari keyakinan Anda. Sikap Anda adalah...',
    options: [
      'Mengejek atau merendahkan pandangan keyakinannya tersebut',
      'Mendebat dan memaksakan pandangan keyakinan Anda kepadanya',
      'Diam karena merasa tidak nyaman, lalu cenderung menjauhinya setelah itu',
      'Mendengarkan saja tanpa memberikan banyak respons',
      'Mendengarkan dengan terbuka, menghargai perbedaan keyakinan tersebut, dan tetap menjaga keharmonisan hubungan kerja'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Toleransi beragama merupakan bagian penting dari wawasan kebangsaan dan sosial budaya ASN. Sikap terbaik adalah mendengarkan dan menghargai perbedaan tanpa harus merendahkan, mendebat, ataupun menjauhi rekan tersebut.'
  },
  {
    id: 'tkp-19', category: 'TKP', sub: 'Sosial Budaya',
    question: 'Lingkungan tempat tinggal/kerja Anda mengadakan kegiatan gotong royong bersama warga sekitar. Sikap Anda adalah...',
    options: [
      'Tidak ikut berpartisipasi karena dianggap bukan kewajiban Anda',
      'Berpartisipasi hanya jika diawasi atau diminta langsung oleh atasan/RT',
      'Berpartisipasi namun dengan sikap pasif dan setengah hati',
      'Berpartisipasi dengan baik namun tidak mengajak rekan/tetangga lain',
      'Berpartisipasi secara aktif dan turut mengajak/menggerakkan rekan atau tetangga lain untuk turut serta'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Kepedulian sosial dan semangat gotong royong adalah nilai budaya yang diharapkan dari seorang ASN sebagai bagian dari masyarakat, idealnya ditunjukkan secara aktif dan menggerakkan orang lain, bukan sekadar formalitas.'
  },
  {
    id: 'tkp-20', category: 'TKP', sub: 'Sosial Budaya',
    question: 'Sebagai ASN yang bertugas di lingkungan masyarakat majemuk dengan berbagai adat istiadat, sikap Anda dalam menjalankan tugas adalah...',
    options: [
      'Mengabaikan adat istiadat lokal sepenuhnya dalam menjalankan tugas',
      'Menjalankan tugas tanpa mempertimbangkan kearifan lokal sama sekali',
      'Mempertimbangkan adat istiadat hanya jika muncul keluhan dari masyarakat',
      'Mempertimbangkan kearifan lokal secara umum dalam menjalankan tugas',
      'Secara proaktif memahami dan menghormati kearifan lokal agar pelayanan/tugas berjalan harmonis dengan masyarakat'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Memahami dan menghormati kearifan lokal secara proaktif membantu ASN menjalankan tugas secara lebih harmonis dan diterima oleh masyarakat majemuk, dibandingkan sikap mengabaikan atau baru bereaksi setelah ada keluhan.'
  },
  {
    id: 'tkp-21', category: 'TKP', sub: 'Sosial Budaya',
    question: 'Anda mengetahui ada rekan kerja yang berasal dari kelompok minoritas sering diejek oleh rekan-rekan lain di kantor. Sikap Anda adalah...',
    options: [
      'Ikut-ikutan mengejek agar diterima dalam kelompok pergaulan',
      'Diam saja meskipun Anda tahu hal tersebut salah',
      'Menegur pelaku secara pribadi tanpa membela korban secara terbuka',
      'Menegur pelaku dan memberi dukungan kepada korban secara personal',
      'Menegur secara tegas, melindungi korban, dan mendorong terciptanya lingkungan kerja yang inklusif dan saling menghargai'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'ASN diharapkan menjadi pelopor lingkungan kerja yang inklusif dan menghargai keberagaman, sehingga sikap aktif menegakkan keadilan dan melindungi korban perundungan jauh lebih bernilai daripada diam atau ikut serta.'
  },
  {
    id: 'tkp-22', category: 'TKP', sub: 'Sosial Budaya',
    question: 'Rekan kerja Anda yang berbeda kepercayaan sedang merayakan hari besar keagamaannya. Sikap Anda adalah...',
    options: [
      'Tidak peduli dan menganggap hal itu bukan urusan Anda',
      'Acuh tak acuh meskipun rekan tersebut mengundang atau memberi tahu Anda',
      'Menghormati secara pasif tanpa memberikan ucapan atau perhatian apa pun',
      'Memberikan ucapan selamat secara sederhana kepada rekan tersebut',
      'Memberikan ucapan selamat dan turut menghormati serta mendukung kelancaran perayaan rekan kerja tersebut'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Menghormati perayaan keagamaan rekan yang berbeda kepercayaan adalah salah satu wujud nyata toleransi dan kerukunan sosial budaya, idealnya ditunjukkan secara aktif, bukan sekadar bersikap pasif atau acuh.'
  },

  {
    id: 'tkp-23', category: 'TKP', sub: 'TIK & Digitalisasi',
    question: 'Instansi Anda menerapkan sistem aplikasi administrasi baru yang menggantikan cara kerja manual yang biasa Anda gunakan. Sikap Anda adalah...',
    options: [
      'Menolak menggunakan sistem baru dan tetap memakai cara manual',
      'Menggunakan sistem baru dengan terpaksa dan sering mengeluh',
      'Menggunakan sistem baru namun lambat beradaptasi dan terus membutuhkan bantuan',
      'Mempelajari sistem baru secara perlahan secara mandiri hingga bisa menggunakannya',
      'Antusias mempelajari dan beradaptasi dengan cepat terhadap sistem baru, bahkan membantu rekan lain yang kesulitan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Transformasi digital di lingkungan instansi pemerintah menuntut ASN untuk adaptif dan proaktif terhadap teknologi baru, bahkan menjadi penggerak bagi rekan lain, bukan menolak atau hanya mengeluh.'
  },
  {
    id: 'tkp-24', category: 'TKP', sub: 'TIK & Digitalisasi',
    question: 'Anda menemukan bahwa sistem keamanan data penting instansi Anda berpotensi rentan terhadap kebocoran. Sikap Anda adalah...',
    options: [
      'Mengabaikan temuan tersebut karena dianggap bukan tugas Anda',
      'Membahasnya hanya sebagai obrolan santai dengan rekan tanpa melapor',
      'Melaporkan temuan tersebut namun menunda-nunda waktu pelaporannya',
      'Segera melaporkan temuan tersebut kepada pihak terkait/tim IT',
      'Segera melaporkan kepada pihak berwenang, ikut menjaga kerahasiaan data, dan mengusulkan langkah pengamanan tambahan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Keamanan data instansi adalah tanggung jawab bersama. ASN yang baik proaktif melaporkan dan bahkan mengusulkan solusi pengamanan, bukan mengabaikan atau menjadikannya sekadar bahan obrolan.'
  },
  {
    id: 'tkp-25', category: 'TKP', sub: 'TIK & Digitalisasi',
    question: 'Anda diminta mempelajari sebuah aplikasi/perangkat lunak baru yang cukup rumit dalam waktu singkat untuk menunjang pekerjaan. Sikap Anda adalah...',
    options: [
      'Menolak dan tetap menggunakan cara kerja yang lama',
      'Mempelajarinya dengan setengah hati dan sering menyerah di tengah jalan',
      'Mempelajarinya secara pelan-pelan tanpa usaha ekstra',
      'Mempelajarinya secara mandiri dengan tekun hingga cukup mahir menggunakannya',
      'Mempelajarinya secara mandiri dengan tekun, mencari sumber belajar tambahan, dan berbagi ilmu tersebut dengan rekan kerja'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Kemampuan belajar mandiri terhadap teknologi baru serta kemauan berbagi ilmu ke rekan kerja merupakan bentuk profesionalisme digital yang diharapkan dari seorang ASN di era digitalisasi pemerintahan.'
  },
  {
    id: 'tkp-26', category: 'TKP', sub: 'TIK & Digitalisasi',
    question: 'Anda menerima informasi atau berita yang belum jelas kebenarannya (berpotensi hoaks) melalui grup media sosial kantor. Sikap Anda adalah...',
    options: [
      'Langsung membagikannya ke grup lain tanpa melakukan verifikasi',
      'Mempercayai informasi tersebut begitu saja tanpa menyebarkannya',
      'Merasa ragu-ragu namun tidak melakukan tindakan apa pun',
      'Mencari informasi tambahan untuk diri sendiri tanpa mengingatkan anggota grup lain',
      'Memverifikasi kebenaran informasi melalui sumber resmi sebelum mempercayai/menyebarkannya, dan mengingatkan rekan lain untuk bijak bermedia sosial'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Literasi digital ASN menuntut sikap kritis dalam memverifikasi informasi sebelum mempercayai atau menyebarkannya, serta keberanian untuk mengingatkan orang lain agar tidak ikut menyebarkan hoaks.'
  },
  {
    id: 'tkp-27', category: 'TKP', sub: 'TIK & Digitalisasi',
    question: 'Sistem yang Anda kelola menyimpan data pribadi warga yang bersifat rahasia. Sikap Anda terhadap data tersebut adalah...',
    options: [
      'Membagikan data tersebut kepada pihak luar yang memintanya tanpa izin resmi',
      'Membahas isi data tersebut secara santai dengan rekan kerja',
      'Menyimpan data dengan aman namun lalai terhadap pengaturan akses bagi pihak lain',
      'Menjaga kerahasiaan data tersebut sesuai dengan SOP yang berlaku',
      'Menjaga kerahasiaan data secara ketat sesuai SOP, serta aktif mengingatkan rekan kerja akan pentingnya keamanan data pribadi warga'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Perlindungan data pribadi adalah bagian dari integritas dan profesionalisme digital ASN. Membagikan data tanpa izin merupakan pelanggaran serius, sementara sikap terbaik adalah menjaga kerahasiaan secara ketat sekaligus mengedukasi rekan kerja lain.'
  },
  {
    id: 'tkp-28', category: 'TKP', sub: 'TIK & Digitalisasi',
    question: 'Anda mendapat tugas untuk mengelola media sosial resmi instansi. Sikap Anda dalam menjalankan tugas tersebut adalah...',
    options: [
      'Mengunggah konten tanpa memeriksa kebenaran maupun dampaknya terlebih dahulu',
      'Mengunggah konten yang sekadar menarik perhatian tanpa mempertimbangkan etika',
      'Mengunggah informasi resmi namun kurang memperhatikan kualitas/estetika konten',
      'Mengunggah informasi resmi yang akurat dan tepat waktu',
      'Mengunggah informasi resmi yang akurat, tepat waktu, mudah dipahami publik, dan tetap menjaga citra positif instansi'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Mengelola media sosial resmi instansi membutuhkan kehati-hatian terhadap keakuratan, ketepatan waktu, kualitas penyampaian, serta dampaknya terhadap citra institusi — bukan sekadar mengunggah konten secara asal.'
  },

  {
    id: 'tkp-29', category: 'TKP', sub: 'Profesionalisme',
    question: 'Anda diberi tugas tambahan secara mendadak oleh atasan di luar jam kerja menjelang sebuah deadline penting. Sikap Anda adalah...',
    options: [
      'Menolak mentah-mentah karena tugas tersebut di luar jam kerja',
      'Menerima dengan terpaksa sambil mengeluh kepada rekan-rekan lain',
      'Menerima namun mengerjakannya dengan asal-asalan',
      'Menerima dan menyelesaikan tugas dengan baik meskipun merasa keberatan',
      'Menerima dengan penuh tanggung jawab, menyelesaikannya dengan baik, dan berkomunikasi secara profesional apabila ada kendala waktu'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Profesionalisme ASN mencakup fleksibilitas dan tanggung jawab terhadap tugas mendesak, dengan tetap mengomunikasikan kendala secara profesional, bukan menolak ataupun mengerjakan dengan asal-asalan.'
  },
  {
    id: 'tkp-30', category: 'TKP', sub: 'Profesionalisme',
    question: 'Anda menemukan kesalahan dalam pekerjaan Anda sendiri setelah laporan tersebut terkirim kepada atasan. Sikap Anda adalah...',
    options: [
      'Mengubah data secara diam-diam tanpa melaporkannya kepada siapa pun',
      'Membiarkan kesalahan tersebut dan berharap tidak ada yang menyadarinya',
      'Menunggu hingga ditegur oleh atasan, baru kemudian mengakuinya',
      'Melaporkan kesalahan tersebut kepada atasan namun dengan waktu yang cukup terlambat',
      'Segera melaporkan kesalahan tersebut kepada atasan dan langsung mengajukan langkah perbaikan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Integritas menuntut kejujuran segera saat menyadari kesalahan sendiri. Mengubah data secara diam-diam adalah bentuk ketidakjujuran yang paling serius, sedangkan sikap terbaik adalah segera melapor dan memperbaiki.'
  },
  {
    id: 'tkp-31', category: 'TKP', sub: 'Profesionalisme',
    question: 'Seorang warga yang merasa terbantu oleh pelayanan Anda menawarkan "uang terima kasih" sebagai bentuk gratifikasi. Sikap Anda adalah...',
    options: [
      'Menerima uang tersebut dengan senang hati',
      'Menerima uang tersebut namun dengan sedikit perasaan ragu',
      'Menolak namun dengan alasan yang kurang jelas sehingga berpotensi menyinggung warga',
      'Menolak secara halus tanpa penjelasan lebih lanjut',
      'Menolak dengan sopan dan menjelaskan bahwa pelayanan tersebut adalah bagian dari tugas serta menerima gratifikasi melanggar aturan ASN'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Menerima gratifikasi dalam bentuk apa pun merupakan pelanggaran integritas ASN yang serius. Sikap terbaik adalah menolak secara sopan sekaligus memberikan edukasi singkat mengenai alasan penolakan tersebut.'
  },
  {
    id: 'tkp-32', category: 'TKP', sub: 'Profesionalisme',
    question: 'Anda diberi target kerja yang dirasa terlalu berat untuk diselesaikan dalam waktu yang terbatas. Sikap Anda adalah...',
    options: [
      'Menyerah dan tidak mengerjakan target tersebut',
      'Mengerjakan asal selesai tanpa memperhatikan kualitas hasil kerja',
      'Mengeluh terus-menerus tanpa berusaha mencari solusi apa pun',
      'Berusaha mengerjakan semaksimal mungkin sendirian meski hasilnya kurang optimal',
      'Menyusun strategi kerja, memprioritaskan tugas, dan berkoordinasi dengan atasan/tim apabila diperlukan agar target tetap tercapai dengan kualitas baik'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Profesionalisme dalam menghadapi target berat ditunjukkan melalui perencanaan, prioritas kerja, dan komunikasi/koordinasi yang baik, bukan sekadar memaksakan diri sendirian atau menyerah begitu saja.'
  },
  {
    id: 'tkp-33', category: 'TKP', sub: 'Profesionalisme',
    question: 'Atasan Anda memberikan kritik yang cukup keras terhadap hasil pekerjaan Anda di depan rekan-rekan lain. Sikap Anda adalah...',
    options: [
      'Membalas dengan emosi dan membantah secara terbuka di tempat',
      'Diam namun menyimpan dendam sehingga menjadi malas bekerja',
      'Menerima kritik tersebut namun tidak melakukan perbaikan apa pun',
      'Menerima kritik dengan tenang dan mencoba memperbaiki diri',
      'Menerima kritik secara profesional, merefleksikan diri, dan menjadikannya motivasi untuk memperbaiki kinerja ke depan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Kedewasaan profesional ditunjukkan melalui kemampuan menerima kritik secara terbuka dan menjadikannya bahan refleksi untuk perbaikan, bukan membantah secara emosional atau menyimpan dendam.'
  },
  {
    id: 'tkp-34', category: 'TKP', sub: 'Profesionalisme',
    question: 'Anda diminta menyelesaikan suatu pekerjaan yang sebenarnya bukan tugas utama Anda karena rekan yang bertanggung jawab sedang berhalangan. Sikap Anda adalah...',
    options: [
      'Menolak dengan alasan bahwa hal tersebut bukan tanggung jawab Anda',
      'Menerima dengan terpaksa dan mengerjakannya kurang sungguh-sungguh',
      'Menerima namun menyelesaikannya seadanya',
      'Menerima dan menyelesaikan pekerjaan tersebut dengan baik sesuai kemampuan',
      'Menerima dengan tanggap, menyelesaikannya dengan baik, dan tetap berkoordinasi agar pekerjaan utama rekan tidak terbengkalai'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Fleksibilitas dan kesediaan membantu di luar tugas utama, disertai koordinasi yang baik, merupakan wujud profesionalisme dan kerja sama tim yang diharapkan dari seorang ASN.'
  },
  {
    id: 'tkp-35', category: 'TKP', sub: 'Profesionalisme',
    question: 'Pekerjaan Anda menumpuk karena banyak tugas dengan prioritas tinggi datang secara bersamaan. Sikap Anda adalah...',
    options: [
      'Mengerjakan secara acak tanpa perencanaan yang jelas',
      'Hanya mengerjakan tugas yang disukai terlebih dahulu',
      'Mengerjakan secara berurutan sesuai waktu masuknya tugas tanpa mempertimbangkan urgensi',
      'Menyusun daftar prioritas berdasarkan urgensi secara mandiri',
      'Menyusun prioritas berdasarkan urgensi dan dampak, serta berkoordinasi dengan atasan/tim apabila diperlukan agar semua tugas selesai tepat waktu'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Manajemen waktu dan prioritas kerja yang baik, disertai koordinasi saat diperlukan, mencerminkan profesionalisme ASN dalam menangani beban kerja yang menumpuk.'
  },
  {
    id: 'tkp-36', category: 'TKP', sub: 'Profesionalisme',
    question: 'Anda mengetahui ada rekan kerja yang melakukan pelanggaran kode etik, misalnya memalsukan data kehadiran (absensi). Sikap Anda adalah...',
    options: [
      'Ikut menutupi pelanggaran tersebut agar rekan tidak terkena sanksi',
      'Diam saja karena tidak ingin ikut campur masalah orang lain',
      'Menegur secara langsung namun tidak melaporkannya kepada pihak berwenang',
      'Melaporkan kepada pihak berwenang/atasan sesuai prosedur yang berlaku',
      'Menegur secara baik sekaligus melaporkan sesuai prosedur demi menjaga integritas institusi'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Menjaga integritas institusi menuntut keberanian melaporkan pelanggaran kode etik sesuai prosedur, idealnya disertai dengan pendekatan personal yang baik kepada rekan yang bersangkutan, bukan menutupinya atau diam saja.'
  },

  {
    id: 'tkp-37', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Seorang teman mengajak Anda mengikuti kelompok pengajian/diskusi yang ternyata menyebarkan paham anti-Pancasila dan anti-NKRI. Sikap Anda adalah...',
    options: [
      'Mengikuti kelompok tersebut karena penasaran dan ajakan teman',
      'Mengikuti sesekali tanpa mempertimbangkan isi paham yang disampaikan',
      'Menolak ikut namun tidak melaporkan keberadaan kelompok tersebut kepada siapa pun',
      'Menolak ikut dan menasihati teman tersebut secara personal',
      'Menolak dengan tegas, menasihati teman, dan melaporkan kepada pihak berwenang apabila kelompok tersebut terindikasi mengancam ideologi NKRI'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Wawasan kebangsaan dan sikap anti-radikalisme menuntut ASN untuk menolak tegas paham yang mengancam Pancasila dan NKRI, serta berani melapor kepada pihak berwenang ketika diperlukan, bukan sekadar menolak secara diam-diam.'
  },
  {
    id: 'tkp-38', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Anda menemukan konten di media sosial yang berisi ujaran kebencian berbasis suku, agama, atau ras. Sikap Anda adalah...',
    options: [
      'Membagikan ulang konten tersebut karena dianggap menarik',
      'Menyukai (like) konten tersebut',
      'Mengabaikan konten tersebut tanpa melakukan apa pun',
      'Tidak menyebarkannya dan diam-diam melaporkan konten tersebut ke platform terkait',
      'Tidak menyebarkannya, melaporkan konten tersebut ke platform, dan mengingatkan orang lain untuk bijak bermedia sosial'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Sikap anti-radikalisme dan literasi digital ASN menuntut langkah aktif melaporkan konten ujaran kebencian serta mengedukasi lingkungan sekitar, bukan menyebarkan, menyukai, atau sekadar mengabaikannya.'
  },
  {
    id: 'tkp-39', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Seorang rekan kerja menyampaikan pandangan yang mengarah pada upaya menggantikan ideologi Pancasila dengan ideologi lain. Sikap Anda adalah...',
    options: [
      'Setuju dan turut mendukung pandangan tersebut',
      'Mendengarkan tanpa memberikan tanggapan apa pun',
      'Tidak setuju namun memilih untuk diam saja',
      'Menyampaikan ketidaksetujuan secara personal kepada rekan tersebut',
      'Menyampaikan ketidaksetujuan secara tegas, menjelaskan pentingnya Pancasila sebagai dasar negara, dan melaporkannya apabila berlanjut mengarah pada tindakan nyata'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Pancasila sebagai dasar dan ideologi negara wajib dijaga oleh setiap ASN. Sikap tegas menolak sekaligus melaporkan apabila berpotensi mengarah pada tindakan nyata adalah respons yang paling ideal.'
  },
  {
    id: 'tkp-40', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Anda diundang menghadiri sebuah kegiatan yang mengatasnamakan agama, namun ternyata isinya berupa provokasi kebencian terhadap kelompok lain. Sikap Anda adalah...',
    options: [
      'Tetap mengikuti kegiatan tersebut hingga selesai karena sudah datang',
      'Mengikuti sambil merekam kegiatan tersebut untuk dibagikan kepada orang lain',
      'Diam dan pergi meninggalkan kegiatan tersebut tanpa melaporkannya',
      'Segera meninggalkan kegiatan tersebut',
      'Segera meninggalkan kegiatan tersebut dan melaporkannya kepada pihak berwenang agar tidak meresahkan masyarakat'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Mengidentifikasi dan menjauhi kegiatan yang berisi provokasi kebencian, serta melaporkannya kepada pihak berwenang, merupakan wujud nyata sikap anti-radikalisme yang diharapkan dari seorang ASN.'
  },
  {
    id: 'tkp-41', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Anda mendapati bawahan Anda mulai terindikasi terpapar paham radikal dari lingkungan pertemanannya. Sikap Anda adalah...',
    options: [
      'Membiarkannya karena dianggap urusan pribadi bawahan tersebut',
      'Menjauhi dan mengabaikan bawahan tersebut',
      'Menegurnya secara keras tanpa memberikan pembinaan lebih lanjut',
      'Memberikan nasihat kepada bawahan tersebut secara personal',
      'Melakukan pendekatan personal secara bijak, memberikan pemahaman tentang bahaya radikalisme, dan melibatkan pihak berwenang untuk pembinaan lebih lanjut apabila diperlukan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Sebagai pemimpin, ASN bertanggung jawab membina bawahannya melalui pendekatan personal yang bijak, sekaligus melibatkan pihak berwenang jika situasinya memerlukan penanganan lebih lanjut, bukan membiarkan atau menegur secara keras tanpa pembinaan.'
  },
  {
    id: 'tkp-42', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Anda menemukan selebaran/pamflet yang berisi ajakan tindakan anti-NKRI di lingkungan kantor Anda. Sikap Anda adalah...',
    options: [
      'Mengabaikan dan membuang selebaran tersebut begitu saja',
      'Membagikannya kepada rekan lain karena merasa penasaran',
      'Menyimpannya tanpa melaporkannya kepada siapa pun',
      'Melaporkan temuan tersebut kepada atasan',
      'Segera melaporkan kepada pihak keamanan/atasan dan mengingatkan rekan kerja untuk waspada terhadap penyebaran paham tersebut'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Temuan selebaran anti-NKRI di lingkungan kerja harus segera dilaporkan kepada pihak yang berwenang, disertai upaya menyadarkan rekan kerja lain untuk tetap waspada, demi menjaga keutuhan NKRI.'
  },
  {
    id: 'tkp-43', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Anda mendapati salah satu kerabat dekat Anda aktif menyuarakan ujaran kebencian antargolongan di media sosial. Sikap Anda adalah...',
    options: [
      'Ikut membagikan ulang karena merasa itu adalah pendapat keluarga sendiri',
      'Mendiamkan saja karena dianggap urusan pribadi kerabat tersebut',
      'Menegurnya namun tidak menjelaskan dampak dari tindakannya',
      'Menegur dan menjelaskan dampak negatif dari ujaran kebencian tersebut',
      'Menegur dengan bijak, menjelaskan dampak ujaran kebencian terhadap persatuan bangsa, dan mendorong kerabat untuk lebih bijak bermedia sosial'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Sebagai ASN, menjaga persatuan bangsa juga berarti berani menegur perilaku yang merusak kerukunan, termasuk dari kerabat dekat sendiri, dengan cara yang bijak dan edukatif.'
  },
  {
    id: 'tkp-44', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Lingkungan kerja Anda mengadakan diskusi rutin kebangsaan untuk memperkuat wawasan kebangsaan dan toleransi antar-ASN. Sikap Anda adalah...',
    options: [
      'Tidak pernah berpartisipasi karena dianggap tidak penting',
      'Berpartisipasi hanya jika diwajibkan oleh atasan',
      'Berpartisipasi secara pasif tanpa memberikan kontribusi aktif',
      'Berpartisipasi aktif dengan menyampaikan pendapat dalam diskusi',
      'Berpartisipasi aktif, menyampaikan pendapat yang konstruktif, dan turut mendorong rekan lain untuk ikut memperkuat wawasan kebangsaan'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Penguatan wawasan kebangsaan sebaiknya menjadi kesadaran internal ASN, ditunjukkan melalui partisipasi aktif dan upaya mendorong rekan lain, bukan sekadar kewajiban formal yang dihindari.'
  },
  {
    id: 'tkp-45', category: 'TKP', sub: 'Anti-Radikalisme',
    question: 'Anda mendapati informasi adanya upaya rekrutmen anggota baru untuk gerakan separatis di wilayah kerja Anda. Sikap Anda adalah...',
    options: [
      'Mengabaikan informasi tersebut karena dianggap bukan urusan Anda',
      'Membahasnya sebagai gosip dengan rekan kerja tanpa melaporkannya',
      'Menunggu orang lain melapor terlebih dahulu sebelum Anda bertindak',
      'Melaporkan informasi tersebut kepada atasan',
      'Segera melaporkan kepada pihak berwenang/aparat keamanan terkait demi menjaga keutuhan NKRI'
    ],
    scores: [1, 2, 3, 4, 5],
    explanation: 'Informasi terkait gerakan separatis merupakan ancaman serius terhadap keutuhan NKRI dan wajib segera dilaporkan kepada pihak berwenang/aparat keamanan, bukan dibiarkan atau sekadar dijadikan bahan obrolan.'
  }
];
