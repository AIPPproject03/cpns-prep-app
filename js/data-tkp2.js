/* TKP BANK 2 — soal tkp-46 s/d tkp-135 (90 soal tambahan) */
const TKP_QUESTIONS2 = [
  /* ===== PELAYANAN PUBLIK (15 soal) ===== */
  {
    id: "tkp-46",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Anda menyadari bahwa prosedur layanan di instansi Anda selama ini memakan waktu lebih lama dari yang seharusnya karena alur yang tidak efisien. Sikap Anda adalah...",
    options: [
      "Membiarkan karena itu sudah aturan yang berlaku sejak lama",
      "Mengeluh kepada rekan kerja tanpa mengusulkan perbaikan",
      "Mengubah prosedur sendiri tanpa pemberitahuan kepada atasan",
      "Mengusulkan perbaikan prosedur kepada atasan disertai analisis dan solusi konkret",
      "Menunggu atasan yang berinisiatif memperbaiki prosedur tersebut",
    ],
    scores: [1, 2, 3, 5, 4],
    explanation:
      "ASN yang baik proaktif mengidentifikasi ketidakefisienan dan mengusulkan perbaikan kepada atasan dengan data dan solusi konkret, bukan sekadar mengeluh atau menunggu.",
  },

  {
    id: "tkp-47",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Seorang warga berkebutuhan khusus (tunanetra) datang ke kantor Anda dan membutuhkan bantuan mengisi formulir pelayanan. Sikap Anda adalah...",
    options: [
      "Menyuruhnya membawa pendamping terlebih dahulu",
      "Memberikan formulir dan membiarkan warga berusaha sendiri",
      "Meminta rekan lain yang menangani karena Anda sedang sibuk",
      "Dengan sopan membantu membacakan dan mengisikan formulir sesuai kebutuhannya",
      "Hanya membantu sebagian karena khawatir ada pekerjaan lain yang menunggu",
    ],
    scores: [1, 2, 3, 5, 4],
    explanation:
      "Pelayanan prima kepada warga berkebutuhan khusus adalah kewajiban ASN. Membantu secara penuh dengan sabar dan empati mencerminkan nilai inklusivitas dalam pelayanan publik.",
  },

  {
    id: "tkp-48",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Anda mendapati antrean layanan sangat panjang karena satu dari dua loket yang beroperasi tutup mendadak. Anda sedang istirahat makan siang. Sikap Anda adalah...",
    options: [
      "Menikmati istirahat penuh karena itu hak Anda",
      "Memperpendek istirahat sedikit tapi tidak memberitahu atasan",
      "Langsung kembali ke loket tanpa memberitahu atasan atau rekan",
      "Segera mempersingkat istirahat, memberitahu kondisi kepada atasan, dan kembali membantu melayani antrean",
      "Menunggu rekan lain yang berinisiatif kembali lebih dulu",
    ],
    scores: [1, 2, 3, 5, 4],
    explanation:
      "Kepentingan pelayanan publik adalah prioritas. ASN yang profesional rela mempersingkat waktu istirahat saat kondisi mendesak sambil tetap berkomunikasi dengan atasan.",
  },

  {
    id: "tkp-49",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      'Warga meminta layanan yang sebenarnya bisa diselesaikan lebih cepat jika menggunakan "jalur khusus" tidak resmi. Warga berjanji akan memberikan imbalan jika Anda membantunya. Sikap Anda adalah...',
    options: [
      "Menerima karena warga yang meminta duluan",
      "Menolak namun membantu melalui jalur tidak resmi tanpa imbalan",
      "Menolak imbalan dan jalur tidak resmi, menjelaskan prosedur yang sebenarnya",
      "Menerima imbalan tapi tetap memproses sesuai prosedur",
      "Menolak membantu sama sekali",
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      "Menerima imbalan untuk layanan yang menjadi tugas pokok adalah gratifikasi/suap. ASN wajib menolak dan tetap memberikan layanan melalui jalur resmi dengan penjelasan prosedur yang jelas.",
  },

  {
    id: "tkp-50",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Instansi Anda berencana menerapkan sistem pelayanan daring yang baru, namun banyak warga lanjut usia di wilayah Anda kurang familiar dengan teknologi. Pendapat Anda adalah...",
    options: [
      "Digitalisasi harus diprioritaskan penuh tanpa kompromi",
      "Tunda saja digitalisasi sampai semua warga siap",
      "Terapkan digitalisasi tapi sediakan juga jalur manual sementara, serta aktif mengedukasi warga",
      "Biarkan warga belajar sendiri seiring berjalannya waktu",
      "Cukup buat brosur petunjuk digital dan tempel di kantor",
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      "Transformasi digital harus inklusif. Menyediakan jalur paralel (digital dan manual) sambil aktif mengedukasi warga adalah pendekatan terbaik agar tidak ada yang tertinggal.",
  },

  {
    id: "tkp-51",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Anda menerima pengaduan warga terkait kelambatan proses layanan yang ternyata disebabkan oleh kesalahan rekan kerja Anda. Sikap Anda adalah...",
    options: [
      "Langsung menyalahkan rekan kerja tersebut kepada warga",
      "Berbohong kepada warga bahwa itu kesalahan sistem",
      "Meminta maaf kepada warga atas keterlambatan dan berkomitmen menyelesaikannya, lalu membahas masalah ini secara internal dengan rekan",
      "Diam dan tidak berbuat apa-apa",
      "Hanya meminta maaf tanpa menindaklanjuti penyelesaian masalah",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Tidak perlu menyalahkan rekan di depan warga — fokus pada solusi untuk warga, kemudian selesaikan masalah internal secara konstruktif bersama rekan yang bersangkutan.",
  },

  {
    id: "tkp-52",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Warga menghubungi nomor layanan di luar jam kerja untuk keperluan yang tidak darurat. Sebagai petugas yang mengangkat telepon, Anda...",
    options: [
      "Langsung menutup telepon tanpa penjelasan",
      "Membantu sepenuhnya meski itu di luar jam kerja dan tidak darurat",
      "Menjelaskan dengan sopan bahwa di luar jam kerja, memberikan informasi jam layanan dan alternatif kontak yang tersedia",
      "Memarahi warga karena menelepon di luar jam kerja",
      "Diam membiarkan telepon berbunyi tanpa mengangkat",
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      "Meski di luar jam kerja, ASN tetap dapat memberikan respons yang sopan dengan menginformasikan jam layanan resmi dan alternatif yang tersedia, tanpa harus langsung menutup atau mengabaikan telepon.",
  },

  {
    id: "tkp-53",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Survey kepuasan menunjukkan nilai rendah untuk aspek kecepatan layanan di unit Anda. Reaksi Anda sebagai anggota tim adalah...",
    options: [
      "Menyalahkan peralatan dan sistem yang digunakan",
      "Mengabaikan survei karena dianggap tidak representatif",
      "Ikut menganalisis akar masalah dan aktif mengusulkan perbaikan",
      "Hanya menyerahkan permasalahan kepada atasan untuk diselesaikan",
      "Menyalahkan rekan kerja yang bekerja lambat",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Hasil survei kepuasan adalah masukan berharga. ASN yang profesional merespons dengan menganalisis akar masalah secara objektif dan berpartisipasi aktif dalam mencari solusi perbaikan.",
  },

  {
    id: "tkp-54",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Seseorang yang mengaku kerabat pejabat tinggi meminta layanan dipercepat dan diprioritaskan. Sikap Anda adalah...",
    options: [
      "Mendahulukan karena takut mendapat masalah dengan pejabat",
      "Menolak dengan kasar dan mempermasalahkan klaimnya",
      "Diam-diam mendahulukan agar tidak ada konflik",
      "Menjelaskan secara sopan bahwa layanan diberikan berdasarkan antrean dan prosedur yang sama untuk semua",
      "Melaporkan kejadian ini langsung ke media sosial",
    ],
    scores: [2, 3, 1, 5, 4],
    explanation:
      "Keadilan dalam pelayanan publik adalah prinsip utama. ASN wajib menolak segala bentuk intervensi yang melanggar prinsip antrian dan kesetaraan layanan, namun dengan cara yang sopan dan profesional.",
  },

  {
    id: "tkp-55",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Di akhir jam kerja, seorang warga datang dengan masalah yang cukup kompleks dan memerlukan waktu lama untuk diselesaikan. Sikap Anda...",
    options: [
      "Menolak melayani karena sudah hampir jam pulang",
      "Melayani tapi dengan sikap terburu-buru dan tidak fokus",
      "Melayani dengan sepenuh hati sambil berkoordinasi dengan atasan jika diperlukan lembur",
      "Meminta warga datang besok meski masalahnya mendesak",
      "Melayani seadanya dan menyuruh warga menyelesaikan sisanya besok",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "Komitmen terhadap pelayanan prima tidak mengenal batas waktu. Jika situasi mendesak, ASN berkoordinasi dengan atasan dan melayani sepenuh hati sambil tetap menjaga keseimbangan dengan aturan yang berlaku.",
  },

  {
    id: "tkp-56",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Anda menemukan cara baru yang lebih efektif untuk melayani warga, namun cara tersebut sedikit menyimpang dari SOP yang berlaku. Sikap Anda adalah...",
    options: [
      "Langsung menerapkan cara baru tanpa memberitahu siapa pun",
      "Mengusulkan inovasi tersebut kepada atasan dan meminta evaluasi resmi sebelum diterapkan",
      "Membuktikan efektivitasnya pada sejumlah kasus, lalu melapor",
      "Merahasiakan inovasi agar tidak ditiru orang lain",
      "Tidak melakukan apa pun karena sudah ada SOP",
    ],
    scores: [2, 5, 4, 1, 3],
    explanation:
      "Inovasi harus melalui jalur resmi. Mengusulkan perubahan kepada atasan untuk dievaluasi sebelum diterapkan adalah cara yang paling tepat — menghargai sistem sambil mendorong perbaikan.",
  },

  {
    id: "tkp-57",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Warga menyampaikan keluhan bahwa informasi di website instansi Anda sudah tidak akurat dan membingungkan. Padahal itu bukan tugas utama Anda. Sikap Anda...",
    options: [
      "Mengabaikan karena bukan tugas Anda",
      "Menyampaikan keluhan warga kepada tim yang bertanggung jawab atas website",
      "Langsung mengubah konten website tanpa koordinasi",
      "Memarahi warga karena mestinya menghubungi unit yang tepat",
      "Mempersilakan warga mencari informasi di tempat lain",
    ],
    scores: [2, 5, 4, 1, 3],
    explanation:
      "Meskipun bukan tugas utama, meneruskan masukan warga kepada pihak yang berwenang adalah bentuk tanggung jawab dan kepedulian ASN terhadap kualitas pelayanan publik secara keseluruhan.",
  },

  {
    id: "tkp-58",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Anda mendapatkan feedback positif langsung dari warga atas layanan yang Anda berikan. Sikap Anda adalah...",
    options: [
      "Meminta imbalan karena sudah memberikan layanan yang baik",
      "Meminta warga menulis review positif di media sosial agar Anda dipromosikan",
      "Berterima kasih dengan tulus dan menjadikannya motivasi untuk terus memberikan pelayanan terbaik",
      "Meremehkan feedback tersebut karena itu memang sudah tugas Anda",
      "Menceritakan kepada atasan agar mendapat penilaian kinerja yang bagus",
    ],
    scores: [1, 3, 5, 2, 4],
    explanation:
      "Menerima apresiasi dengan tulus dan menjadikannya motivasi adalah sikap profesional yang tepat. Pelayanan prima adalah kewajiban, bukan alat untuk mencari keuntungan pribadi.",
  },

  {
    id: "tkp-59",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Saat rapat evaluasi pelayanan, atasan mengkritik kinerja tim Anda tanpa memberikan solusi. Reaksi Anda...",
    options: [
      "Balik mengkritik atasan di depan peserta rapat",
      "Diam saja dan memendam kekesalan",
      "Meminta klarifikasi dengan sopan dan mengusulkan solusi konkret",
      "Menangis karena merasa dikritik tidak adil",
      "Menyalahkan rekan kerja sebagai penyebab masalah",
    ],
    scores: [1, 3, 5, 2, 4],
    explanation:
      "ASN yang matang merespons kritik dengan dewasa: meminta klarifikasi secara sopan dan segera mengusulkan solusi konkret, bukan emosional atau defensif.",
  },

  {
    id: "tkp-60",
    category: "TKP",
    sub: "Pelayanan Publik",
    question:
      "Instansi Anda membuka layanan pengaduan online. Anda mendapati banyak pengaduan yang belum direspons sejak lama. Padahal itu bukan tugas Anda langsung. Sikap Anda...",
    options: [
      "Membiarkan karena memang bukan tanggung jawab Anda",
      "Merespons semua pengaduan sendiri tanpa koordinasi",
      "Melaporkan kondisi tersebut kepada atasan atau pihak yang berwenang agar segera ditindaklanjuti",
      "Menutup akses pengaduan online tersebut",
      "Membalas semua pengaduan dengan template standar tanpa isi yang bermakna",
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      "Menginformasikan masalah kepada pihak yang berwenang adalah bentuk tanggung jawab bersama. ASN yang peduli tidak diam melihat pengaduan publik terbengkalai meski itu bukan tugas langsung.",
  },

  /* ===== JEJARING KERJA (15 soal) ===== */
  {
    id: "tkp-61",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda ditugaskan memimpin sebuah proyek lintas unit yang anggotanya belum pernah bekerja sama sebelumnya. Langkah pertama Anda adalah...",
    options: [
      "Langsung membagi tugas tanpa perkenalan",
      "Memulai dengan perkenalan dan membangun kesepahaman bersama tentang tujuan proyek",
      "Menunggu anggota tim berinisiatif memperkenalkan diri",
      "Fokus pada tugas teknis dahulu, urusan tim bisa belakangan",
      "Menunjuk satu orang untuk mengurus segala koordinasi tim",
    ],
    scores: [2, 5, 4, 3, 1],
    explanation:
      "Membangun rapport dan kesamaan visi di awal adalah fondasi kerja sama tim yang efektif, terutama tim yang baru dan lintas unit.",
  },

  {
    id: "tkp-62",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Dalam perjalanan dinas, Anda bertemu dengan pejabat dari instansi lain yang memiliki program yang relevan dengan tugas Anda. Sikap Anda...",
    options: [
      "Hanya menyapa secara basa-basi",
      "Langsung meminta bantuan finansial dari instansi mereka",
      "Memperkenalkan diri, bertukar informasi, dan menjajaki kemungkinan kerja sama",
      "Menghindari interaksi karena dianggap tidak relevan",
      "Hanya menerima kartu nama tanpa menindaklanjuti",
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      "Membangun jejaring kerja dengan instansi lain secara proaktif dan menindaklanjuti potensi kerja sama adalah salah satu kompetensi penting ASN.",
  },

  {
    id: "tkp-63",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda mengetahui ada konflik tersembunyi antara dua rekan kerja yang mulai mempengaruhi produktivitas tim. Sikap Anda...",
    options: [
      "Berpihak pada salah satu rekan yang lebih dekat dengan Anda",
      "Menyebarkan informasi konflik ke rekan lain",
      "Memfasilitasi dialog antara keduanya secara privat dan konstruktif",
      "Melaporkan langsung ke HRD tanpa mencoba mediasi lebih dulu",
      "Pura-pura tidak tahu dan membiarkan konflik berlanjut",
    ],
    scores: [2, 1, 5, 4, 3],
    explanation:
      "Konflik yang dibiarkan merusak produktivitas tim. Upaya mediasi yang proaktif dan netral oleh rekan kerja adalah langkah terbaik sebelum eskalasi ke atasan atau HRD.",
  },

  {
    id: "tkp-64",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda mendapat proyek penting namun merasa tidak memiliki keahlian teknis yang cukup. Sikap Anda...",
    options: [
      "Menolak proyek tersebut secara langsung",
      "Menerima lalu mengerjakan seadanya",
      "Menerima dan diam-diam mencontek pekerjaan rekan lain",
      "Menerima, berkomunikasi jujur tentang keterbatasan Anda, dan aktif mencari mentor atau bantuan yang tepat",
      "Menerima tapi menunda-nunda memulai pengerjaan",
    ],
    scores: [2, 3, 1, 5, 4],
    explanation:
      "Transparansi tentang keterbatasan kemampuan dan proaktif mencari solusi (mentor, pelatihan, kolaborasi) adalah sikap profesional yang lebih baik daripada menolak atau berpura mampu.",
  },

  {
    id: "tkp-65",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Atasan memberikan apresiasi atas hasil kerja tim, namun hanya menyebut nama Anda saja meski banyak rekan yang berkontribusi. Sikap Anda...",
    options: [
      "Menikmati apresiasi tersebut sendirian",
      "Diam saja dan membiarkan rekan kecewa",
      "Segera meluruskan kepada atasan bahwa itu hasil kerja tim dan menyebut kontribusi rekan",
      "Mengucapkan terima kasih kepada atasan lalu diam-diam berterima kasih ke rekan",
      "Meminta atasan mengulang apresiasi di depan umum",
    ],
    scores: [1, 2, 5, 4, 3],
    explanation:
      "Kejujuran dan penghargaan terhadap kontribusi rekan adalah bentuk integritas dan pembangun kepercayaan dalam tim.",
  },

  {
    id: "tkp-66",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda melihat rekan kerja yang lebih senior melakukan cara kerja yang sudah ketinggalan zaman dan tidak efisien, namun hasilnya masih diterima. Sikap Anda...",
    options: [
      "Mengejeknya di depan rekan lain",
      "Membiarkan karena dia lebih senior",
      "Menawarkan metode baru secara sopan sambil menghargai pengalamannya",
      "Melapor ke atasan bahwa rekan tersebut tidak efisien",
      "Secara diam-diam mengubah cara kerjanya tanpa persetujuannya",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "Pendekatan yang menghargai pengalaman senior sambil menawarkan metode baru secara sopan adalah cara yang paling efektif untuk membawa perubahan positif tanpa merusak hubungan.",
  },

  {
    id: "tkp-67",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda menerima undangan menjadi narasumber di kegiatan yang diselenggarakan oleh komunitas masyarakat di luar instansi Anda. Sikap Anda...",
    options: [
      "Menolak karena dianggap di luar tugas pokok",
      "Menerima tanpa lapor ke atasan",
      "Meminta atasan yang menghadiri sebagai ganti Anda",
      "Melapor ke atasan, minta izin, dan berpartisipasi jika sesuai dengan kompetensi dan etika ASN",
      "Menerima asal ada honorarium yang ditawarkan",
    ],
    scores: [2, 3, 1, 5, 4],
    explanation:
      "Berpartisipasi dalam kegiatan masyarakat adalah bagian dari peran ASN sebagai abdi negara. Namun harus mendapat izin atasan dan tidak bertentangan dengan etika/peraturan kepegawaian.",
  },

  {
    id: "tkp-68",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Rekan kerja Anda terlihat sangat stres dan overworked, namun tidak mau meminta bantuan. Sikap Anda...",
    options: [
      "Membiarkan karena itu urusan pribadinya",
      "Menunggu sampai dia meminta bantuan",
      "Secara proaktif mendekati, menawarkan bantuan konkret, dan memastikan dia baik-baik saja",
      "Melaporkan kondisinya ke atasan tanpa berbicara dengannya terlebih dahulu",
      "Membicarakan kondisinya dengan rekan lain",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Kepedulian terhadap kesejahteraan rekan kerja adalah bagian dari membangun tim yang sehat. Pendekatan proaktif dan personal lebih efektif daripada menunggu atau langsung melapor.",
  },

  {
    id: "tkp-69",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Keputusan tim yang sudah disepakati bersama ternyata tidak sesuai dengan pendapat pribadi Anda. Sikap Anda...",
    options: [
      "Menolak melaksanakan keputusan tersebut",
      "Melaksanakan sambil terus-menerus mengeluh kepada rekan",
      "Melaksanakan dengan sepenuh hati sambil tetap mencatat catatan kritis untuk evaluasi ke depan",
      "Mengubah keputusan secara sepihak saat implementasi",
      "Menyabotase implementasi secara diam-diam",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      '"Disagree and commit" adalah prinsip tim yang matang — hormati keputusan kolektif sambil tetap menyimpan catatan kritis untuk dievaluasi di forum yang tepat.',
  },

  {
    id: "tkp-70",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda diminta merekomendasikan rekan untuk posisi jabatan yang lebih tinggi. Anda mengenal seorang rekan yang kompeten tapi hubungan pribadi Anda kurang baik. Sikap Anda...",
    options: [
      "Tidak merekomendasikan karena hubungan pribadi kurang baik",
      "Merekomendasikan rekan yang lebih dekat meski kurang kompeten",
      "Merekomendasikan rekan yang paling kompeten secara objektif tanpa dipengaruhi hubungan pribadi",
      "Menolak memberikan rekomendasi apa pun",
      "Merekomendasikan diri sendiri saja",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Objektivitas dalam penilaian dan rekomendasi adalah bentuk integritas ASN. Kepentingan organisasi harus didahulukan di atas preferensi personal.",
  },

  {
    id: "tkp-71",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Program kolaborasi lintas instansi yang Anda ikuti mengalami hambatan karena perbedaan regulasi antarlembaga. Sikap Anda...",
    options: [
      "Menyerah dan menghentikan kolaborasi",
      "Mengabaikan perbedaan regulasi dan melanjutkan asal jalan",
      "Mendorong adanya pertemuan lintas instansi untuk mencari solusi regulatif bersama",
      "Menyalahkan instansi lain sebagai pihak yang mempersulit",
      "Hanya melaporkan hambatan kepada atasan tanpa usulan solusi",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Hambatan regulatif dalam kolaborasi lintas instansi memerlukan pendekatan koordinatif dan diplomatis — mendorong dialog antar-lembaga untuk menemukan landasan hukum yang saling mengakomodasi.",
  },

  {
    id: "tkp-72",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda menghadiri sebuah pelatihan dan bertemu dengan peserta dari daerah terpencil yang kurang familiar dengan teknologi terkini. Sikap Anda...",
    options: [
      "Mengabaikan karena tidak ada kepentingan langsung",
      "Menertawakan ketidaktahuan mereka",
      "Berbagi pengetahuan dan pengalaman secara sukarela untuk membantu mereka",
      "Hanya membantu jika diminta saja",
      "Memberikan bantuan hanya kepada yang dianggap akan menguntungkan Anda",
    ],
    scores: [2, 1, 5, 4, 3],
    explanation:
      "Berbagi pengetahuan secara sukarela dalam lingkungan pelatihan memperkuat jejaring dan mencerminkan semangat ASN sebagai pelayan publik yang peduli.",
  },

  {
    id: "tkp-73",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Saat mempresentasikan hasil kerja tim kepada pimpinan, terdapat pertanyaan teknis yang tidak bisa Anda jawab. Sikap Anda...",
    options: [
      "Mengarang jawaban agar terlihat kompeten",
      "Menyalahkan rekan tim yang kurang persiapan",
      "Mengakui dengan jujur bahwa Anda tidak tahu dan berkomitmen akan mencari jawabannya",
      "Mengalihkan pembicaraan ke topik lain",
      "Diam dan menunggu pimpinan melanjutkan sendiri",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Kejujuran tentang keterbatasan pengetahuan adalah tanda profesionalisme sejati. Mengakui ketidaktahuan dan berkomitmen mencari jawaban jauh lebih baik daripada mengarang atau menghindari pertanyaan.",
  },

  {
    id: "tkp-74",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Anda merasa tugas yang diberikan kepada Anda tidak sesuai dengan latar belakang pendidikan/keahlian Anda. Sikap Anda...",
    options: [
      "Menolak mengerjakan tugas tersebut",
      "Mengerjakan asal jadi tanpa berusaha memahami",
      "Mempelajarinya dengan tekun sambil berkomunikasi tentang kebutuhan pengembangan kapasitas kepada atasan",
      "Meminta dipindah unit kerja segera",
      "Hanya mengerjakan bagian yang sesuai keahlian",
    ],
    scores: [1, 2, 5, 4, 3],
    explanation:
      "Adaptabilitas dan kemauan belajar adalah nilai penting ASN. Mempelajari hal baru sambil berkomunikasi tentang kebutuhan pelatihan/pengembangan kapasitas adalah respons yang paling konstruktif.",
  },

  {
    id: "tkp-75",
    category: "TKP",
    sub: "Jejaring Kerja",
    question:
      "Dalam rapat tim virtual, koneksi internet salah satu rekan sering putus sehingga mengganggu jalannya rapat. Sikap Anda...",
    options: [
      "Menyalahkan rekan tersebut di depan semua peserta",
      "Mengabaikan kontribusi rekan tersebut selama koneksi bermasalah",
      "Mengusulkan solusi praktis seperti merekam rapat dan memastikan rekan tersebut mendapat semua informasi setelah rapat",
      "Melanjutkan rapat tanpa mempedulikan rekan yang terputus",
      "Menghentikan rapat dan menjadwalkan ulang",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Inklusivitas dalam tim virtual memerlukan kreativitas dalam memastikan semua anggota dapat berkontribusi dan mendapat informasi yang sama, meski ada kendala teknis.",
  },

  /* ===== SOSIAL BUDAYA (15 soal) ===== */
  {
    id: "tkp-76",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Kantor Anda memperingati Hari Kemerdekaan RI. Beberapa rekan menganggap upacara bendera membuang waktu kerja. Sikap Anda...",
    options: [
      "Setuju dan ikut absen dari upacara",
      "Menghadiri karena dipaksa saja",
      "Antusias mengikuti dan mengajak rekan untuk bersama menghayati makna kemerdekaan",
      "Menghadiri sambil bekerja dengan ponsel",
      "Menghadiri hanya jika ada sanksi ketidakhadiran",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Upacara bendera adalah wujud nasionalisme dan penghormatan terhadap perjuangan bangsa. ASN diharapkan menghayatinya dengan tulus, bukan sekadar formalitas atau karena tekanan.",
  },

  {
    id: "tkp-77",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda ditugaskan di suatu daerah yang memiliki tradisi lokal berupa pantangan memakai pakaian warna tertentu pada hari tertentu. Sikap Anda...",
    options: [
      "Mengabaikan tradisi tersebut karena tidak masuk akal",
      "Mematuhi tradisi dengan penuh penghargaan selama tidak bertentangan dengan aturan nasional",
      "Mempertanyakan tradisi tersebut kepada warga secara kritis",
      "Melapor ke atasan agar tradisi tersebut dihapuskan",
      "Mewajibkan semua rekan mematuhinya tanpa penjelasan",
    ],
    scores: [1, 5, 3, 2, 4],
    explanation:
      "Menghormati kearifan lokal yang tidak bertentangan dengan hukum nasional adalah bentuk penghargaan terhadap keberagaman budaya dan memperlancar penerimaan masyarakat terhadap ASN.",
  },

  {
    id: "tkp-78",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Di kantor baru Anda, terdapat kebiasaan makan siang bersama sebagai tradisi mempererat hubungan tim. Anda sebenarnya lebih suka makan sendiri. Sikap Anda...",
    options: [
      "Selalu menolak karena itu preferensi pribadi",
      "Sesekali ikut bergabung untuk menghargai tradisi tim sambil tetap punya waktu sendiri",
      "Memaksa semua orang mengubah tradisi karena tidak semua suka",
      "Ikut tapi terus-menerus menunjukkan ketidaknyamanan",
      "Selalu ikut meski sangat tidak nyaman, demi tidak dikucilkan",
    ],
    scores: [2, 5, 3, 4, 1],
    explanation:
      "Menyeimbangkan preferensi pribadi dengan kebutuhan sosial tim adalah kecerdasan sosial. Ikut sesekali dengan tulus menunjukkan penghargaan terhadap budaya tim tanpa mengkhianati kebutuhan pribadi.",
  },

  {
    id: "tkp-79",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Seorang rekan kerja dari budaya yang berbeda menggunakan cara komunikasi yang lebih langsung dan lugas dibandingkan kebiasaan di lingkungan Anda. Beberapa rekan menganggap dia tidak sopan. Sikap Anda...",
    options: [
      "Ikut menganggap rekan tersebut tidak sopan dan menjauhinya",
      "Mendiamkan saja tanpa mengambil tindakan",
      "Membantu rekan lain memahami bahwa perbedaan gaya komunikasi bisa bersumber dari latar belakang budaya",
      "Meminta rekan tersebut mengubah cara bicaranya total",
      "Melaporkan ke atasan bahwa rekan tersebut tidak sopan",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Pemahaman lintas budaya (cross-cultural competence) adalah kompetensi penting. Membantu tim memahami perbedaan gaya komunikasi mencegah kesalahpahaman dan membangun lingkungan yang inklusif.",
  },

  {
    id: "tkp-80",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda menyaksikan kegiatan adat yang melibatkan pemotongan hewan yang membuat sebagian rekan tidak nyaman. Sikap Anda...",
    options: [
      "Memaksa rekan yang tidak nyaman untuk tetap menyaksikan",
      "Mengecam tradisi tersebut secara terbuka",
      "Menghormati tradisi tersebut dan memberi pilihan kepada rekan untuk tidak hadir tanpa paksaan",
      "Mengabadikan kegiatan dan menyebarkan ke media sosial tanpa izin",
      "Meminta tradisi tersebut dihentikan",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Toleransi budaya berarti menghormati tradisi yang sah secara hukum, sekaligus menghargai pilihan pribadi rekan yang kurang nyaman. Tidak ada paksaan, tidak ada penghinaan.",
  },

  {
    id: "tkp-81",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda adalah anggota kelompok mayoritas di kantor. Ada kebijakan baru yang memberikan fasilitas khusus kepada kelompok minoritas untuk mendorong inklusi. Sikap Anda...",
    options: [
      "Protes keras karena dianggap diskriminasi terhadap mayoritas",
      "Diam namun memendam perasaan tidak setuju",
      "Memahami bahwa kebijakan afirmatif bertujuan menciptakan kesetaraan dan mendukungnya",
      "Menolak bekerja sama dengan rekan dari kelompok yang mendapat fasilitas khusus",
      "Meminta fasilitas yang sama untuk kelompok mayoritas",
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      'Kebijakan afirmatif (positive discrimination) bertujuan menyeimbangkan kesempatan. ASN yang matang memahami perbedaan antara "perlakuan yang sama" dan "kesetaraan hasil" dalam membangun inklusi.',
  },

  {
    id: "tkp-82",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda baru saja pindah ke daerah baru dan mendapati tetangga mengundang ke kegiatan kerja bakti rutin. Meskipun sangat sibuk, sikap Anda...",
    options: [
      "Menolak secara terus-menerus karena terlalu sibuk",
      "Datang sebentar, berpartisipasi seadanya, lalu pergi",
      "Berpartisipasi semaksimal mungkin sesuai waktu dan kemampuan, menunjukkan kehadiran sebagai bentuk penghargaan",
      "Meminta orang lain hadir mewakili Anda",
      "Memberikan sumbangan uang sebagai pengganti kehadiran",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "Partisipasi dalam kegiatan sosial masyarakat adalah bagian dari integrasi diri sebagai anggota komunitas. Hadir dan berkontribusi sesuai kemampuan adalah bentuk penghargaan yang paling bermakna.",
  },

  {
    id: "tkp-83",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Rekan kerja menceritakan pengalaman diskriminasi yang pernah dia alami di tempat kerja sebelumnya berdasarkan latar belakang etnisnya. Sikap Anda...",
    options: [
      "Meremehkan pengalamannya karena dianggap terlalu sensitif",
      "Mendengarkan dengan empati dan menyatakan bahwa diskriminasi semacam itu tidak dapat diterima",
      "Mengabaikan ceritanya karena dianggap tidak relevan",
      "Menceritakan pengalaman diskriminasi Anda sendiri sebagai tanggapan",
      'Menyarankan agar dia "move on" dan tidak terlalu membawa-bawa masa lalu',
    ],
    scores: [1, 5, 2, 3, 4],
    explanation:
      "Mendengarkan dengan empati dan menegaskan bahwa diskriminasi tidak dapat diterima adalah respons yang paling tepat. Ini membangun kepercayaan dan rasa aman dalam tim.",
  },

  {
    id: "tkp-84",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda bertugas menjadi MC dalam acara resmi instansi yang dihadiri berbagai latar belakang budaya. Sikap Anda dalam membawakan acara...",
    options: [
      "Menggunakan lelucon berbasis SARA agar suasana cair",
      "Membawakan acara formal tanpa mempertimbangkan inklusivitas bahasa",
      "Menggunakan bahasa yang inklusif, menghindari stereotip, dan memastikan semua peserta merasa dihargai",
      "Berpihak pada budaya mayoritas dalam setiap pengumuman",
      "Hanya menyapa kelompok yang dianggap dominan",
    ],
    scores: [1, 3, 5, 2, 4],
    explanation:
      "Sebagai MC di acara multikultural, penggunaan bahasa yang inklusif dan bebas dari stereotip adalah kunci membuat semua peserta merasa dihargai dan setara.",
  },

  {
    id: "tkp-85",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Rekan kerja mengajak Anda bergabung dalam komunitas sosial di luar pekerjaan yang bergerak di bidang pemberdayaan masyarakat. Sikap Anda...",
    options: [
      "Menolak karena dianggap membuang waktu di luar jam kerja",
      "Bergabung hanya jika ada manfaat finansial",
      "Bergabung dengan antusias karena ini memperluas wawasan sosial dan memperkuat empati sebagai pelayan publik",
      "Menolak karena bukan bidang keahlian Anda",
      "Bergabung hanya jika semua rekan ikut serta",
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      "Keterlibatan dalam kegiatan sosial kemasyarakatan memperkaya perspektif dan empati ASN sebagai pelayan publik, sekaligus mempererat jejaring sosial yang bermanfaat.",
  },

  {
    id: "tkp-86",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda melihat konten media sosial yang merendahkan budaya dari suatu suku tertentu. Konten tersebut diunggah oleh teman pribadi Anda. Sikap Anda...",
    options: [
      "Menyukai dan membagikan konten tersebut",
      "Diam dan mengabaikan karena itu teman Anda",
      "Memberikan komentar yang menegur dengan baik dan menjelaskan mengapa konten itu tidak tepat",
      "Langsung memblokir teman tersebut tanpa penjelasan",
      "Membagikan ke grup kantor sebagai contoh perilaku buruk",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Menegur dengan baik dan memberikan edukasi kepada teman adalah bentuk kepedulian aktif terhadap kerukunan dan toleransi, lebih efektif daripada diam atau langsung memblokir.",
  },

  {
    id: "tkp-87",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Terdapat perbedaan pendapat dalam tim tentang cara merayakan keberhasilan proyek — sebagian ingin makan-makan di restoran yang menjual alkohol, sebagian lain keberatan karena alasan agama. Peran Anda...",
    options: [
      "Berpihak pada pilihan mayoritas tanpa mempertimbangkan yang keberatan",
      "Membatalkan perayaan karena tidak bisa mencapai kesepakatan",
      "Mencari alternatif tempat yang bisa diterima semua pihak dan memfasilitasi diskusi untuk mencapai solusi bersama",
      "Memaksa pihak yang keberatan untuk toleran",
      "Menganggap ini masalah sepele yang tidak perlu dibahas",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Menghormati keberagaman keyakinan dalam tim berarti aktif mencari solusi yang mengakomodasi semua pihak, bukan sekadar mengikuti mayoritas atau membatalkan kegiatan.",
  },

  {
    id: "tkp-88",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda sedang bertugas di daerah terpencil yang infrastrukturnya sangat terbatas dibandingkan kota asal Anda. Sikap Anda...",
    options: [
      "Terus mengeluh dan membandingkan dengan kota asal",
      "Mengajukan permohonan pindah segera",
      "Beradaptasi dengan penuh semangat, fokus pada kontribusi yang dapat Anda berikan di daerah tersebut",
      "Menghitung hari sampai masa penugasan berakhir",
      "Bekerja minimal karena merasa tidak kondusif",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Pengabdian ASN justru paling bermakna di daerah yang membutuhkan. Beradaptasi dengan semangat dan fokus pada kontribusi adalah wujud nyata nasionalisme dan dedikasi.",
  },

  {
    id: "tkp-89",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Kantor Anda membuat kebijakan menggunakan batik setiap hari Jumat sebagai bentuk melestarikan budaya nasional. Namun ada rekan yang keberatan karena alasan kenyamanan. Sikap Anda...",
    options: [
      "Mendukung kebijakan dan membantu rekan yang keberatan menemukan batik yang nyaman",
      "Ikut-ikutan keberatan meski sebenarnya tidak masalah",
      "Mengabaikan kebijakan dan memakai pakaian biasa",
      "Memaksa semua rekan mematuhi kebijakan",
      "Membawa keberatan rekan langsung ke media tanpa coba bicara internal",
    ],
    scores: [5, 3, 1, 4, 2],
    explanation:
      "Mendukung kebijakan pelestarian budaya sekaligus membantu rekan yang kesulitan adalah sikap yang paling harmonis — menjembatani kebijakan dan kebutuhan individu.",
  },

  {
    id: "tkp-90",
    category: "TKP",
    sub: "Sosial Budaya",
    question:
      "Anda memiliki kebiasaan kerja yang berbeda dengan kebiasaan umum di kantor (misalnya lebih produktif di malam hari, sedangkan budaya kantor lebih mengutamakan kehadiran pagi). Sikap Anda...",
    options: [
      "Memaksakan budaya baru kepada rekan-rekan agar mengikuti cara Anda",
      "Mengabaikan aturan jam kerja dan bekerja sesuai preferensi Anda",
      "Berusaha menyesuaikan diri dengan budaya kantor sambil mendiskusikan kebutuhan fleksibilitas kerja secara profesional kepada atasan",
      "Selalu datang terlambat karena merasa tidak cocok dengan budaya tersebut",
      "Hanya mengikuti aturan saat diawasi",
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      "Beradaptasi dengan budaya kerja tim adalah kewajiban, namun mengomunikasikan kebutuhan fleksibilitas secara profesional adalah hak. Keseimbangan keduanya mencerminkan kematangan profesional.",
  },

  /* ===== TIK & DIGITALISASI (15 soal) ===== */
  {
    id: "tkp-91",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Atasan Anda meminta laporan dalam format yang tidak Anda kuasai (misalnya Power BI atau software analitik tertentu). Sikap Anda...",
    options: [
      "Menolak karena bukan keahlian Anda",
      "Menyerahkan dalam format biasa tanpa memberi tahu atasan",
      "Berkata mampu tapi menyerahkan pekerjaan ke orang lain",
      "Jujur tentang keterbatasan, minta waktu belajar, dan menyerahkan hasil terbaik dalam tenggat yang disepakati",
      "Meminta atasan mengubah permintaannya ke format yang Anda kuasai",
    ],
    scores: [1, 2, 3, 5, 4],
    explanation:
      "Kejujuran dan kemauan belajar dalam konteks digitalisasi adalah sikap profesional yang diharapkan. Meminta waktu belajar sambil berkomitmen pada hasil adalah pendekatan yang paling bertanggung jawab.",
  },

  {
    id: "tkp-92",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda melihat rekan kerja menggunakan komputer kantor untuk keperluan pribadi (streaming film) saat jam kerja. Sikap Anda...",
    options: [
      "Membiarkan karena dianggap istirahat sejenak",
      "Ikut-ikutan menggunakan fasilitas kantor untuk keperluan pribadi",
      "Menegur secara pribadi dengan sopan dan mengingatkan bahwa fasilitas kantor digunakan untuk keperluan dinas",
      "Melaporkan langsung ke atasan tanpa berbicara dengan rekan terlebih dahulu",
      "Merekam buktinya untuk dilaporkan kapan pun perlu",
    ],
    scores: [2, 1, 5, 4, 3],
    explanation:
      "Penyalahgunaan fasilitas negara adalah pelanggaran etika. Teguran pribadi yang sopan adalah langkah pertama yang tepat sebelum eskalasi ke atasan.",
  },

  {
    id: "tkp-93",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      'Instansi Anda memiliki sistem presensi digital baru. Beberapa rekan menemukan cara untuk "memanipulasi" sistem agar terlihat hadir padahal tidak. Sikap Anda...',
    options: [
      "Ikut memanfaatkan celah tersebut",
      "Diam saja karena tidak mau membuat masalah",
      "Melaporkan celah keamanan sistem kepada atasan/tim IT agar segera diperbaiki",
      "Memanfaatkan celah sekali untuk mencoba saja",
      "Mengunggah informasi tentang celah tersebut di grup media sosial",
    ],
    scores: [1, 3, 5, 2, 4],
    explanation:
      "Melaporkan celah sistem kepada pihak yang berwenang adalah tindakan berintegritas sekaligus bertanggung jawab terhadap kepentingan institusi.",
  },

  {
    id: "tkp-94",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      'Anda menerima email yang tampak resmi dari "atasan" meminta Anda segera mentransfer data sensitif ke alamat email yang tidak dikenal. Sikap Anda...',
    options: [
      "Langsung mengirimkan data yang diminta",
      "Mengirimkan sebagian data sambil menunggu konfirmasi",
      "Memverifikasi keaslian permintaan dengan menghubungi atasan melalui saluran lain sebelum melakukan apa pun",
      "Mengabaikan email dan tidak memberitahu siapa pun",
      "Bertanya kepada rekan apakah mereka mendapat email yang sama",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Email mencurigakan yang meminta data sensitif bisa jadi serangan phishing atau social engineering. Verifikasi melalui saluran komunikasi lain (telepon langsung, tatap muka) sebelum bertindak adalah prosedur keamanan yang wajib.",
  },

  {
    id: "tkp-95",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda diminta menjadi admin grup WhatsApp resmi instansi. Salah satu anggota grup kerap mengirimkan pesan tidak relevan (spam). Sikap Anda...",
    options: [
      "Membiarkan karena tidak ingin konflik",
      "Langsung mengeluarkan dari grup tanpa peringatan",
      "Memberikan peringatan pribadi terlebih dahulu, dan mengeluarkan dari grup jika diabaikan setelah peringatan",
      "Merespons spam dengan pesan panjang di grup",
      "Membubarkan grup karena tidak bisa dikelola",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Pengelolaan grup resmi instansi memerlukan ketegasan dengan prosedur yang adil: peringatan terlebih dahulu, baru eskalasi. Ini menjaga ketertiban tanpa menimbulkan konflik tidak perlu.",
  },

  {
    id: "tkp-96",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda menemukan bahwa laporan keuangan instansi mengandung kesalahan data yang disebabkan oleh bug pada sistem. Sikap Anda...",
    options: [
      "Mengubah data secara manual tanpa melaporkan bug",
      "Membiarkan kesalahan tersebut karena bukan tanggung jawab Anda",
      "Melaporkan bug kepada tim IT, mendokumentasikan kesalahan, dan memastikan data diperbaiki dengan benar",
      "Menyalahkan tim IT tanpa memberikan informasi teknis yang jelas",
      "Menunda pelaporan sampai laporan sudah jatuh tempo",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Integritas data adalah kritis dalam pelaporan keuangan pemerintah. Melaporkan bug dengan segera dan memastikan data diperbaiki secara prosedural adalah kewajiban.",
  },

  {
    id: "tkp-97",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Dalam rapat daring, Anda menyadari ada peserta yang tidak aktif kamera dan terdengar sedang melakukan aktivitas lain. Sikap Anda sebagai fasilitator rapat...",
    options: [
      "Langsung menegur di depan semua peserta dengan keras",
      "Membiarkan karena itu gaya masing-masing peserta",
      "Mengajak peserta tersebut berinteraksi dengan pertanyaan yang relevan agar kembali fokus",
      "Mengakhiri rapat karena tidak ada yang serius",
      "Melaporkan peserta tersebut ke atasan setelah rapat",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Memfasilitasi rapat daring yang efektif termasuk menjaga keterlibatan peserta dengan cara yang tidak mempermalukan — bertanya dengan tujuan mengajak berpartisipasi adalah teknik fasilitasi yang tepat.",
  },

  {
    id: "tkp-98",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda menerima tautan (link) unduhan dokumen dari nomor tidak dikenal yang mengklaim sebagai rekan kerja. Sikap Anda...",
    options: [
      "Langsung mengklik karena tautan tersebut terlihat resmi",
      "Mengklik dan mendownload, lalu verifikasi belakangan",
      "Memverifikasi identitas pengirim melalui jalur lain sebelum mengklik tautan apa pun",
      "Memforward ke semua rekan untuk ditindaklanjuti bersama",
      "Mengklik dari perangkat pribadi agar aman dari perangkat kantor",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Tautan mencurigakan dari sumber tidak dikenal berpotensi mengandung malware. Verifikasi identitas pengirim melalui jalur komunikasi lain adalah langkah keamanan siber yang wajib.",
  },

  {
    id: "tkp-99",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Instansi Anda berencana mengadopsi kecerdasan buatan (AI) untuk membantu proses pelayanan. Sebagian pegawai khawatir peran mereka akan digantikan. Sikap Anda...",
    options: [
      "Menolak adopsi AI karena mengancam pekerjaan ASN",
      "Bersikap acuh karena dianggap masalah manajemen",
      "Mendukung adopsi AI sambil aktif mengembangkan kompetensi untuk bisa berkolaborasi dengan teknologi baru tersebut",
      "Mendukung tanpa mempersiapkan diri sama sekali",
      "Menolak ikut pelatihan terkait AI karena dianggap tidak perlu",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Sikap paling tepat menghadapi transformasi digital adalah proaktif mengembangkan kompetensi untuk berkolaborasi dengan teknologi baru, bukan menolak atau pasif.",
  },

  {
    id: "tkp-100",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda ditugaskan membuat konten edukasi digital untuk masyarakat tentang layanan online instansi. Namun Anda tidak memiliki keahlian desain grafis. Sikap Anda...",
    options: [
      "Menolak tugas tersebut",
      "Membuat konten seadanya tanpa memperhatikan kualitas",
      "Berkolaborasi dengan rekan yang memiliki keahlian desain dan berkontribusi pada konten/substansinya",
      "Meminta vendor eksternal tanpa meminta persetujuan atasan",
      "Menggunakan template gratisan asal jadi",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "Kolaborasi yang memadukan keahlian berbeda menghasilkan output terbaik. Berkontribusi sesuai keahlian Anda (substansi) sambil memanfaatkan keahlian rekan lain (desain) adalah solusi paling efektif.",
  },

  {
    id: "tkp-101",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda mendapat info bahwa ada kelompok yang menyebarkan hoaks tentang kebijakan instansi Anda melalui media sosial dan menyebabkan keresahan publik. Sikap Anda...",
    options: [
      "Ikut berkomentar di media sosial secara pribadi membela instansi tanpa koordinasi",
      "Membiarkan publik mencari tahu sendiri",
      "Melaporkan kepada atasan dan tim humas untuk segera mengeluarkan klarifikasi resmi yang faktual",
      "Menyebarkan informasi tandingan dari akun pribadi",
      "Mengontak media dan memberikan pernyataan sendiri",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Penanganan hoaks yang menyangkut institusi harus terkoordinasi melalui humas/pejabat berwenang, bukan secara sporadis oleh individu, agar pesan yang disampaikan konsisten dan kredibel.",
  },

  {
    id: "tkp-102",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda diminta mengikuti pelatihan literasi data yang diadakan instansi selama 3 hari. Pelatihan tersebut berbenturan dengan beberapa agenda rutinitas Anda. Sikap Anda...",
    options: [
      "Menolak karena jadwal terlalu padat",
      "Hadir sebagian saja dan keluar saat ada agenda lain",
      "Hadir penuh dengan mengatur ulang prioritas dan mendelegasikan agenda rutinitas yang bisa ditunda",
      "Meminta resume pelatihan saja tanpa hadir",
      "Hadir tapi sambil mengerjakan pekerjaan lain",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "Investasi waktu untuk peningkatan kompetensi digital adalah prioritas. Mendelegasikan dan mengatur ulang jadwal untuk mengikuti pelatihan penuh mencerminkan komitmen terhadap pengembangan diri.",
  },

  {
    id: "tkp-103",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Anda mengoperasikan akun media sosial resmi instansi dan mendapatkan pesan langsung (DM) dari warga yang marah dan menggunakan kata-kata kasar. Sikap Anda...",
    options: [
      "Membalas dengan nada marah yang sama",
      "Memblokir akun warga tersebut tanpa respons",
      "Merespons dengan sopan, berempati, dan mengarahkan ke saluran pengaduan resmi yang tepat",
      "Mengabaikan pesan tersebut",
      "Menyebarkan screenshot pesan tersebut ke media untuk mempermalukan warga",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Pengelolaan media sosial instansi memerlukan profesionalisme penuh bahkan di bawah tekanan. Respons yang empatik dan mengarahkan ke saluran resmi adalah standar manajemen komplain digital yang baik.",
  },

  {
    id: "tkp-104",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Laptop kerja Anda terkena ransomware (virus enkripsi). Sikap Anda...",
    options: [
      "Membayar tebusan yang diminta hacker",
      "Mematikan laptop dan diam",
      "Segera melaporkan ke tim IT, mengisolasi perangkat dari jaringan, dan mengikuti prosedur pemulihan yang ditetapkan",
      "Mencoba memperbaiki sendiri dengan cara apapun",
      "Menggunakan laptop pribadi untuk melanjutkan pekerjaan tanpa melaporkan",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Insiden siber harus dilaporkan segera kepada tim IT untuk penanganan profesional. Mengisolasi perangkat dari jaringan mencegah penyebaran lebih lanjut.",
  },

  {
    id: "tkp-105",
    category: "TKP",
    sub: "TIK & Digitalisasi",
    question:
      "Aplikasi layanan yang Anda gunakan memiliki fitur baru yang belum pernah ada pelatihannya. Anda membutuhkan fitur tersebut segera. Sikap Anda...",
    options: [
      "Mengabaikan fitur tersebut dan menggunakan cara lama",
      "Menunggu jadwal pelatihan meski urgen",
      "Secara mandiri mengeksplorasi fitur tersebut dengan panduan online, dan memastikan penggunaannya sesuai prosedur",
      "Meminta rekan lain menggunakannya untuk Anda",
      "Menggunakan fitur tersebut sembarangan tanpa memahaminya",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Kemampuan belajar mandiri dan adaptasi cepat terhadap teknologi adalah kompetensi digital penting ASN di era transformasi.",
  },

  /* ===== PROFESIONALISME (15 soal) ===== */
  {
    id: "tkp-106",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda sedang mengerjakan laporan penting ketika rekan kerja datang bercerita panjang lebar tentang masalah pribadinya. Sikap Anda...",
    options: [
      "Mengabaikan cerita rekan dan fokus bekerja",
      "Meninggalkan pekerjaan sepenuhnya untuk mendengarkan",
      "Mendengarkan sejenak dengan empati, lalu menjelaskan bahwa Anda sedang dalam tenggat dan menawarkan untuk berbicara nanti",
      "Menyuruh rekan pergi dengan kasar",
      "Pura-pura mendengarkan sambil terus bekerja",
    ],
    scores: [2, 4, 5, 1, 3],
    explanation:
      "Menyeimbangkan empati terhadap rekan dengan komitmen pada tenggat adalah kecerdasan emosional yang penting. Mendengarkan sejenak lalu secara jujur mengomunikasikan keterbatasan waktu adalah respons yang matang.",
  },

  {
    id: "tkp-107",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda tidak sengaja membuat kesalahan yang menyebabkan proyek tim terlambat. Sikap Anda...",
    options: [
      "Menyembunyikan kesalahan dan berharap tidak ketahuan",
      "Menyalahkan faktor eksternal",
      "Segera mengakui kesalahan, meminta maaf, dan aktif berkontribusi dalam mempercepat penyelesaian",
      "Menunggu sampai ada yang bertanya baru mengaku",
      "Hanya mengakui pada atasan tapi tidak pada tim",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Akuntabilitas adalah fondasi kepercayaan dalam tim. Mengakui kesalahan segera, meminta maaf, dan aktif memperbaiki menunjukkan karakter profesional yang matang.",
  },

  {
    id: "tkp-108",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda diundang menjadi pembicara dalam seminar yang waktunya berbenturan dengan rapat internal. Sikap Anda...",
    options: [
      "Langsung menerima undangan tanpa berkonsultasi",
      "Menolak keduanya untuk menghindari konflik",
      "Berkonsultasi dengan atasan, menimbang prioritas, dan memberikan keputusan yang terbaik bagi kepentingan instansi",
      "Menerima undangan eksternal karena lebih bergengsi",
      "Menghadiri rapat internal tapi meninggalkan lebih awal untuk seminar",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Manajemen konflik jadwal memerlukan komunikasi dan konsultasi dengan atasan untuk menentukan prioritas berdasarkan kepentingan instansi, bukan kepentingan pribadi.",
  },

  {
    id: "tkp-109",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Hasil evaluasi kinerja tahunan Anda lebih rendah dari yang Anda harapkan. Sikap Anda...",
    options: [
      "Mengajukan keberatan kepada atasan dengan emosi",
      "Menerima hasil tersebut pasif tanpa refleksi",
      "Merefleksikan apa yang perlu diperbaiki, meminta feedback konstruktif dari atasan, dan membuat rencana pengembangan diri",
      "Menyalahkan sistem evaluasi yang tidak adil",
      "Membandingkan nilai Anda dengan rekan yang lebih tinggi dengan nada iri",
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      "Evaluasi kinerja yang kurang memuaskan adalah kesempatan untuk tumbuh. Refleksi diri, meminta feedback, dan membuat rencana konkret adalah respons yang paling produktif.",
  },

  {
    id: "tkp-110",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda sedang sangat kelelahan dan mendapat tugas mendadak dari atasan yang harus diselesaikan hari ini. Sikap Anda...",
    options: [
      "Menolak karena sudah kelelahan",
      "Mengerjakan tanpa memberitahu kondisi Anda kepada siapapun hingga sakit",
      "Mengerjakan sambil mengomunikasikan kondisi Anda kepada atasan dan meminta dukungan jika diperlukan",
      "Mengerjakan seadanya dan pulang lebih awal",
      "Mendelegasikan seluruhnya ke rekan tanpa koordinasi dengan atasan",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Profesionalisme termasuk mengelola keterbatasan fisik dengan bijak. Mengerjakan tugas sambil berkomunikasi tentang kondisi kepada atasan memungkinkan solusi bersama yang lebih baik.",
  },

  {
    id: "tkp-111",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda mendapati prosedur pengadaan yang dilakukan rekan berbeda dari ketentuan. Rekan tersebut berargumen bahwa cara tersebut lebih efisien. Sikap Anda...",
    options: [
      "Mendukung karena memang lebih efisien",
      "Melaporkan langsung ke aparat penegak hukum",
      "Membicarakannya dengan rekan dan menyampaikan bahwa prosedur wajib diikuti, serta mendorong untuk mengusulkan perubahan prosedur melalui jalur resmi",
      "Pura-pura tidak tahu",
      'Meminta jatah dari "efisiensi" yang dihasilkan',
    ],
    scores: [3, 2, 5, 4, 1],
    explanation:
      "Kepatuhan pada prosedur pengadaan adalah kritis untuk mencegah korupsi. Mendorong kepatuhan sambil membuka ruang untuk perbaikan prosedur secara resmi adalah pendekatan yang tepat.",
  },

  {
    id: "tkp-112",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda mendapatkan tugas yang sama sekali tidak sesuai minat Anda. Sikap Anda...",
    options: [
      "Mengeluh terus-menerus kepada siapapun yang mau mendengar",
      "Mengerjakan dengan malas-malasan",
      "Mengerjakan dengan sepenuh hati sambil pelan-pelan mengomunikasikan minat dan keahlian Anda kepada atasan untuk pertimbangan penugasan berikutnya",
      "Meminta langsung dipindah tugas sebelum menyelesaikannya",
      "Menolak karena tidak sesuai kompetensi",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Profesionalisme berarti mampu berkontribusi penuh pada tugas yang diberikan meski bukan bidang yang diminati, sambil secara proaktif mengomunikasikan kesiapan untuk peran yang lebih sesuai.",
  },

  {
    id: "tkp-113",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda mengetahui bahwa salah satu rekanan atau vendor yang bekerja sama dengan instansi memberikan fee khusus kepada pejabat tertentu. Sikap Anda...",
    options: [
      "Ikut meminta bagian dari fee tersebut",
      "Diam karena tidak ingin terlibat masalah",
      "Melaporkan kepada atasan atau unit yang berwenang (inspektorat/KPK) sesuai prosedur yang berlaku",
      "Membicarakannya dengan sesama rekan tetapi tidak melaporkan",
      "Menggunakan informasi tersebut sebagai leverage untuk kepentingan pribadi",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Fee dari vendor kepada pejabat adalah bentuk suap yang merugikan keuangan negara. Melaporkan kepada pihak berwenang sesuai prosedur adalah kewajiban hukum dan etika ASN.",
  },

  {
    id: "tkp-114",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda diminta membuat konten pelatihan yang harus selesai dalam waktu singkat. Anda menyadari kualitasnya tidak akan optimal dalam waktu tersebut. Sikap Anda...",
    options: [
      "Menyerahkan konten berkualitas rendah tanpa memberi tahu atasan",
      "Menolak membuat konten karena waktu terlalu singkat",
      "Mengkomunikasikan kepada atasan tentang trade-off waktu vs kualitas dan membahas opsi yang ada",
      "Menyerahkan konten lama yang pernah dibuat sebagai konten baru",
      "Mengulur waktu tanpa berkomunikasi",
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      "Komunikasi tentang trade-off antara kualitas dan tenggat kepada atasan memungkinkan pengambilan keputusan yang informasinya lengkap — apakah memperpanjang waktu, menyederhanakan scope, atau menerima kualitas yang lebih rendah.",
  },

  {
    id: "tkp-115",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda dan rekan setingkat mendapat tugas serupa, namun rekan Anda mengerjakannya jauh lebih cepat. Sikap Anda...",
    options: [
      "Merasa iri dan menghambat progres rekan",
      "Tidak peduli dengan cara kerja rekan",
      "Mengamati metode rekan, belajar dari pendekatannya, dan meningkatkan efisiensi kerja Anda sendiri",
      "Meminta rekan mengerjakan bagian Anda juga",
      "Menyalahkan sistem atau alat kerja yang menyebabkan Anda lebih lambat",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "Rekan yang lebih efisien adalah sumber belajar yang berharga. Mengamati dan mengadopsi metode yang lebih baik adalah sikap profesional yang mendorong pertumbuhan.",
  },

  {
    id: "tkp-116",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda memiliki janji menemui warga pada jam tertentu, namun rapat mendadak dengan atasan dijadwalkan pada waktu yang sama. Sikap Anda...",
    options: [
      "Batalkan janji warga tanpa pemberitahuan",
      "Tinggalkan rapat tanpa izin",
      "Segera berkomunikasi dengan atasan, jelaskan situasinya, dan cari solusi (rapat dimulai lebih awal/terlambat atau warga dihubungi untuk reschedule)",
      "Hadiri keduanya secara bergantian",
      "Minta rekan menggantikan Anda menemui warga tanpa memberitahu warga",
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      "Konflik jadwal antara komitmen eksternal dan internal memerlukan komunikasi cepat ke semua pihak untuk mencari solusi yang paling sedikit merugikan, bukan mengorbankan salah satu secara sepihak.",
  },

  {
    id: "tkp-117",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda baru saja menyelesaikan proyek besar yang sukses. Seorang kolega yang tidak terlibat meminta Anda mencantumkan namanya dalam laporan agar terlihat berkontribusi. Sikap Anda...",
    options: [
      "Mencantumkannya karena sudah berteman lama",
      "Mencantumkan dengan syarat kolega membantu proyek berikutnya",
      "Menolak dengan sopan karena tidak sesuai dengan fakta kontribusi yang sebenarnya",
      "Bertanya ke atasan untuk memutuskan",
      "Mencantumkan tapi di urutan terakhir saja",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Integritas dalam pelaporan berarti hanya mencantumkan nama mereka yang benar-benar berkontribusi. Menolak dengan sopan sambil menjelaskan alasannya adalah tindakan yang jujur dan profesional.",
  },

  {
    id: "tkp-118",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda menyadari bahwa cara kerja Anda selama ini kurang sistematis dan sering menyebabkan keterlambatan. Sikap Anda...",
    options: [
      "Menyalahkan beban kerja yang terlalu berat",
      "Membiarkan saja karena sudah terbiasa",
      "Secara aktif mencari metode manajemen kerja yang lebih baik dan menerapkannya secara konsisten",
      "Menunggu atasan yang menegur terlebih dahulu",
      "Hanya berubah saat sedang diawasi",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Kesadaran diri (self-awareness) dan inisiatif untuk perbaikan diri adalah tanda profesionalisme sejati — tidak perlu menunggu ditegur untuk berubah menjadi lebih baik.",
  },

  {
    id: "tkp-119",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Kebijakan baru instansi membatasi penggunaan media sosial pribadi selama jam kerja. Sikap Anda...",
    options: [
      "Menggunakan media sosial menggunakan data pribadi agar tidak terdeteksi",
      "Protes keras karena dianggap pelanggaran kebebasan pribadi",
      "Mematuhi kebijakan sepenuhnya dan memahami tujuannya untuk menjaga produktivitas",
      "Menggunakan media sosial saat tidak ada pengawasan",
      "Hanya mematuhi saat sedang di penilaian kinerja",
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      "Kepatuhan terhadap kebijakan instansi adalah kewajiban profesional. Memahami dan menginternalisasi tujuan kebijakan (bukan sekadar patuh karena pengawasan) adalah tanda kedewasaan profesional.",
  },

  {
    id: "tkp-120",
    category: "TKP",
    sub: "Profesionalisme",
    question:
      "Anda mendapat promosi jabatan yang membuat beberapa rekan seumuran merasa tidak senang. Sikap Anda...",
    options: [
      "Memamerkan promosi tersebut di depan rekan",
      "Menolak promosi agar tidak merusak hubungan",
      "Menerima dengan rendah hati, tetap menghargai rekan, dan membuktikan diri melalui kinerja",
      "Menghindari rekan yang tampak tidak senang",
      "Hanya merayakan dengan rekan yang mendukung",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Promosi yang diterima dengan rendah hati, disertai dengan tetap menghargai rekan dan membuktikan diri melalui kinerja, adalah cara terbaik mempertahankan hubungan tim yang sehat.",
  },

  /* ===== ANTI-RADIKALISME (15 soal) ===== */
  {
    id: "tkp-121",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Anda mendapati adik Anda mulai tertarik pada konten-konten yang berbau intoleransi dan ujaran kebencian di media sosial. Sikap Anda...",
    options: [
      "Membiarkan karena itu hak pribadi adik",
      "Marah dan menarik semua perangkat elektronik adik",
      "Melakukan pendekatan yang hangat, membahas bahaya konten tersebut, dan membantu adik menemukan konten positif alternatif",
      "Melaporkan adik ke pihak berwajib",
      "Mendiskusikan di media sosial sebagai peringatan umum",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Pendekatan berbasis kasih sayang dan pendidikan lebih efektif dalam membimbing orang yang mulai terpapar konten berbahaya, terutama anggota keluarga.",
  },

  {
    id: "tkp-122",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      'Di media sosial beredar narasi bahwa pemerintah "anti-agama" dan ASN diminta untuk menentang kebijakan tertentu atas nama agama. Sikap Anda sebagai ASN...',
    options: [
      "Menyebarkan narasi tersebut karena merasa sesuai keyakinan",
      "Diam dan tidak berbuat apa-apa",
      "Mengklarifikasi bahwa narasi tersebut tidak akurat, mendukung kebijakan yang legal, dan melaporkan konten provokatif kepada pihak berwenang",
      "Meminta atasan mengeluarkan pernyataan resmi terlebih dahulu baru bersikap",
      "Ikut berdemonstrasi menentang kebijakan atas nama agama",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "ASN wajib netral dan patuh pada hukum. Narasi yang membenturkan agama dengan negara perlu diklarifikasi secara aktif, bukan diikuti atau dibiarkan menyebar.",
  },

  {
    id: "tkp-123",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Di lingkungan RT/RW Anda terdapat komunitas yang mengadakan kajian rutin namun mulai menampakkan eksklusivitas dan menganggap kelompok lain sebagai musuh. Sikap Anda...",
    options: [
      "Bergabung untuk mengetahui isinya lebih jauh",
      "Membakar tempat kajian tersebut",
      "Melaporkan kepada tokoh masyarakat/RT dan pihak berwenang jika terindikasi menyebarkan paham radikalisme",
      "Mengajak seluruh warga untuk memusuhi kelompok tersebut",
      "Mengabaikan karena dianggap urusan internal komunitas tersebut",
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      "Tanda-tanda eksklusivisme yang menganggap pihak lain musuh adalah indikator awal radikalisme. Melaporkan kepada tokoh masyarakat dan aparat adalah langkah preventif yang tepat.",
  },

  {
    id: "tkp-124",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Anda diminta menandatangani petisi online yang berisi tuntutan agar kebijakan pemerintah yang sah dianulir dengan ancaman kekerasan jika tidak dipenuhi. Sikap Anda...",
    options: [
      "Menandatangani karena isi petisinya sesuai aspirasi pribadi",
      "Menandatangani tapi anonim agar aman",
      "Menolak menandatangani karena mengandung ancaman kekerasan dan tidak sesuai dengan prosedur hukum yang berlaku",
      "Menandatangani asal tidak ketahuan atasan",
      "Membagikan petisi ke rekan tanpa ikut menandatangani",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "ASN tidak boleh terlibat dalam gerakan yang menggunakan ancaman kekerasan, meski kontennya tampak sesuai aspirasi. Aspirasi sah disalurkan melalui mekanisme hukum yang tersedia.",
  },

  {
    id: "tkp-125",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Rekan kerja Anda mengajak berdiskusi tentang ideologi yang mendukung sistem pemerintahan berdasarkan tafsiran agama tertentu menggantikan sistem NKRI yang ada. Sikap Anda...",
    options: [
      "Mengikuti diskusi dengan antusias",
      "Mendengarkan dan mulai tertarik dengan argumennya",
      "Menolak dengan tegas, menjelaskan komitmen Anda terhadap Pancasila dan NKRI, serta tidak melanjutkan diskusi tersebut",
      "Melaporkan rekan tersebut ke polisi tanpa berbicara langsung",
      "Merekam diskusi tersebut untuk dijadikan bukti",
    ],
    scores: [1, 2, 5, 4, 3],
    explanation:
      "Diskusi yang bertujuan mengajak mengganti sistem NKRI dengan ideologi lain adalah bentuk radikalisme. Penolakan tegas disertai reafirmasi komitmen pada Pancasila adalah respons yang paling tepat.",
  },

  {
    id: "tkp-126",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Anda melihat bendera atau simbol organisasi terlarang terpampang di suatu lokasi umum. Sikap Anda...",
    options: [
      "Mengabadikan dan menyebarkan di media sosial",
      "Menurunkan sendiri bendera tersebut",
      "Segera melaporkan kepada pihak keamanan/aparat setempat dengan informasi lokasi yang jelas",
      "Mengabaikan karena bukan urusan Anda",
      "Bertanya kepada warga sekitar apa makna simbol tersebut sebelum melapor",
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      "Simbol organisasi terlarang di ruang publik adalah pelanggaran hukum yang harus segera dilaporkan kepada aparat berwenang. Tidak perlu menurunkan sendiri atau mengabaikannya.",
  },

  {
    id: "tkp-127",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      'Dalam percakapan formal, seorang tokoh yang Anda hormati menyatakan bahwa kelompok agama minoritas "tidak layak" mendapat hak yang sama sebagai warga negara. Sikap Anda...',
    options: [
      "Setuju karena tokoh tersebut Anda hormati",
      "Diam karena tidak mau berselisih dengan tokoh yang dihormati",
      "Secara sopan namun tegas menyatakan bahwa setiap warga negara memiliki hak yang sama berdasarkan UUD 1945",
      "Berpura-pura tidak mendengar",
      "Meninggalkan percakapan tanpa penjelasan",
    ],
    scores: [1, 3, 5, 2, 4],
    explanation:
      "Menghormati seseorang tidak berarti setuju dengan pernyataan yang melanggar prinsip hak asasi manusia dan konstitusi. Menyatakan ketidaksetujuan secara sopan namun tegas adalah tanggung jawab moral setiap warga negara.",
  },

  {
    id: "tkp-128",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Anda diminta mengisi kegiatan pembinaan tentang wawasan kebangsaan di sebuah komunitas yang sebelumnya pernah terpapar paham radikal. Sikap Anda...",
    options: [
      "Menolak karena dianggap berbahaya",
      "Menerima tapi memberikan materi yang tidak relevan",
      "Menerima dengan antusias, mempersiapkan materi yang relevan, dan menggunakan pendekatan yang inklusif dan empatik",
      "Memberikan ceramah yang menghakimi dan keras",
      "Melaporkan semua peserta kepada aparat tanpa memberikan materi pembinaan",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Pembinaan wawasan kebangsaan kepada komunitas yang pernah terpapar radikalisme memerlukan pendekatan yang empatik, bukan menghakimi — tujuannya adalah membuka pemahaman, bukan mempermalukan atau mengintimidasi.",
  },

  {
    id: "tkp-129",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      'Teman dekat Anda tiba-tiba berubah menjadi sangat tertutup, menolak bergaul dengan orang berbeda keyakinan, dan sering menyebut kelompok lain sebagai "kafir/musuh". Sikap Anda...',
    options: [
      "Memutus pertemanan tanpa penjelasan",
      "Membiarkan karena itu pilihannya",
      "Mendekati dengan perhatian yang tulus, mencoba memahami apa yang terjadi, dan jika perlu melibatkan konselor atau pihak yang berkompeten untuk membantu",
      "Langsung melaporkan ke polisi",
      "Menceritakan perubahan temannya ke semua kenalan bersama",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Perubahan perilaku menuju eksklusivisme memerlukan respons yang peduli dan proaktif dari orang-orang terdekat. Pendekatan personal yang hangat lebih efektif daripada langsung melapor atau membiarkan.",
  },

  {
    id: "tkp-130",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      'Anda mendapati di grup WhatsApp keluarga beredar pesan berantai yang mengandung narasi bahwa "membayar pajak berarti mendukung kezaliman pemerintah". Sikap Anda...',
    options: [
      "Setuju dan meneruskan pesan tersebut",
      "Meminta admin grup menghapus pesan tersebut saja",
      "Meluruskan dengan sopan bahwa narasi tersebut tidak berdasar, menjelaskan fungsi pajak, dan mendorong anggota keluarga untuk mengecek kebenaran informasi sebelum menyebarkan",
      "Keluar dari grup tanpa penjelasan",
      "Diam karena tidak ingin membuat suasana keluarga menjadi tegang",
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      "Narasi yang membenturkan kewajiban warga negara dengan agama perlu diluruskan segera, dimulai dari lingkungan terdekat seperti keluarga, dengan cara yang sopan dan berbasis fakta.",
  },

  {
    id: "tkp-131",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Instansi Anda berencana mengadakan dialog lintas agama dan budaya untuk meningkatkan kerukunan. Beberapa rekan merasa kegiatan ini tidak perlu dan membuang anggaran. Sikap Anda...",
    options: [
      "Setuju dengan rekan yang menganggap tidak perlu",
      "Diam saja tanpa berpendapat",
      "Mendukung program tersebut dan menjelaskan pentingnya membangun kerukunan secara proaktif, terutama di lingkungan majemuk",
      "Menolak hadir tapi tidak mempermasalahkan",
      "Setuju dengan syarat anggaran dikurangi",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Dialog lintas agama dan budaya adalah investasi dalam kerukunan jangka panjang. ASN yang memiliki wawasan kebangsaan yang baik memahami pentingnya upaya preventif membangun toleransi.",
  },

  {
    id: "tkp-132",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      'Seorang kenalan mengajak Anda bergabung dalam organisasi yang katanya bertujuan "memurnikan" ajaran agama dan menolak nilai-nilai yang dianggap asing/Barat, termasuk demokrasi. Sikap Anda...',
    options: [
      "Bergabung karena tertarik dengan tujuannya",
      "Bergabung untuk menyelidiki dari dalam",
      "Menolak dengan tegas karena organisasi yang menolak demokrasi berpotensi bertentangan dengan konstitusi, dan melaporkan kepada pihak berwenang jika perlu",
      "Menolak tanpa alasan yang jelas",
      "Bertanya lebih lanjut selama beberapa waktu sebelum memutuskan",
    ],
    scores: [1, 3, 5, 2, 4],
    explanation:
      "Organisasi yang menolak demokrasi dan nilai konstitusional berpotensi merupakan kelompok radikal. Penolakan tegas disertai pelaporan jika diperlukan adalah respons yang paling bertanggung jawab.",
  },

  {
    id: "tkp-133",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Anda mengajar di pelatihan kepemimpinan untuk pegawai baru dan salah satu peserta mengajukan pertanyaan yang bernuansa mendukung ideologi tertentu yang bertentangan dengan Pancasila. Sikap Anda...",
    options: [
      "Menjawab secara netral tanpa meluruskan",
      "Memarahi peserta di depan semua",
      "Memberikan jawaban yang tegas namun mendidik, meluruskan pemahaman yang keliru tentang ideologi negara, dan membuka diskusi yang sehat",
      "Mengabaikan pertanyaan tersebut dan melanjutkan materi",
      "Melaporkan peserta tersebut tanpa memberikan klarifikasi terlebih dahulu",
    ],
    scores: [3, 1, 5, 2, 4],
    explanation:
      "Pelatihan adalah momen terbaik untuk meluruskan pemahaman yang keliru tentang ideologi. Respons yang tegas namun mendidik dan membuka diskusi sehat jauh lebih efektif daripada memarahi atau mengabaikan.",
  },

  {
    id: "tkp-134",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Anda mendengar rencana teman untuk berpartisipasi dalam kegiatan yang berisi muatan propaganda menghasut kebencian antar kelompok. Sikap Anda...",
    options: [
      "Ikut serta karena mengikuti teman",
      "Membiarkan karena itu pilihan teman",
      "Mencegah teman dari berpartisipasi dengan menjelaskan bahaya dan dampak hukumnya, dan jika diperlukan melaporkan rencana kegiatan kepada pihak berwenang",
      "Diam dan menunggu kegiatan selesai",
      "Hanya mengingatkan teman satu kali tanpa tindak lanjut",
    ],
    scores: [1, 2, 5, 4, 3],
    explanation:
      "Mencegah teman dari keterlibatan dalam propaganda kebencian adalah bentuk kepedulian dan tanggung jawab sosial. Jika potensi ancamannya besar, melaporkan kepada pihak berwenang adalah tindakan yang tepat.",
  },

  {
    id: "tkp-135",
    category: "TKP",
    sub: "Anti-Radikalisme",
    question:
      "Sebagai ASN yang aktif di media sosial, Anda mendapati akun resmi pejabat palsu yang menyebarkan informasi provokatif mengatasnamakan instansi Anda. Sikap Anda...",
    options: [
      "Membalas langsung dari akun pribadi",
      "Membiarkan karena orang pasti tahu itu palsu",
      "Melaporkan akun tersebut ke platform media sosial dan memberitahu tim humas instansi untuk mengeluarkan klarifikasi resmi",
      "Membuat akun tandingan untuk melawan",
      "Menyebarkan info tentang akun palsu tersebut tanpa koordinasi",
    ],
    scores: [2, 3, 5, 4, 1],
    explanation:
      "Akun pejabat palsu yang menyebarkan informasi provokatif adalah ancaman serius. Penanganannya harus terkoordinasi: lapor ke platform (untuk penghapusan) dan informasikan humas instansi (untuk klarifikasi resmi).",
  },
];
