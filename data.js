/* ==========================================================================
   DATA.JS — E-Learning Pelatihan Audit Internal
   Sistem Manajemen Integrasi (SMI) BPSDMP — Berbasis ISO 19011:2026
   Mencakup ISO 9001:2015, ISO 37001:2025, ISO 21001:2025
   Sumber: Bahan_Claude_Elearning_ISO_19011_2026_Audit_Internal_SMI_BPSDMP
   Status: DRAFT pengembangan e-learning — perlu direview oleh Tim SMI/FKAP
   ========================================================================== */

/* ---------------------------------------------------------------------
   10 MODUL PELATIHAN (outline tetap sesuai template sertifikat)
   --------------------------------------------------------------------- */
const MODULE_OUTLINE = [
  "Pengantar Audit Internal dan Sistem Manajemen Integrasi",
  "ISO 19011 dan Prinsip Audit",
  "Pengelolaan Program Audit",
  "Perencanaan Audit Internal",
  "Persiapan dan Pelaksanaan Audit",
  "Teknik Wawancara dan Pengumpulan Bukti",
  "Sampling, Audit Trail, dan Verifikasi Bukti",
  "Evaluasi Bukti dan Perumusan Temuan",
  "Rapat Penutupan dan Laporan Audit",
  "Tindak Lanjut dan Verifikasi Efektivitas",
  "Audit Internal Terintegrasi ISO 9001, ISO 37001, dan ISO 21001",
  "Simulasi Audit Internal SMI BPSDMP"
];

/* ---------------------------------------------------------------------
   10 SIMULASI KASUS AUDIT (peserta berperan sebagai AUDITOR)
   Struktur: latar, proses, kriteria, infoAwal, wawancara, dokumen,
   pertanyaan, pilihan[ {text, correct, feedback} ], kesimpulan, temuan
   --------------------------------------------------------------------- */
const CASES = {
  c1: {
    id: "c1",
    judul: "Kasus 1 — Penerbitan Sertifikat",
    ringkas: "Sampling 10 penerbitan sertifikat, 3 di antaranya melewati standar waktu layanan.",
    latar: "Anda sedang mengaudit proses penerbitan sertifikat pengembangan kompetensi di BPSDMP.",
    proses: "Penerbitan sertifikat pelatihan/kompetensi.",
    kriteria: "Standar waktu layanan penerbitan sertifikat, SOP verifikasi data peserta, dan sasaran mutu layanan yang berlaku.",
    infoAwal: "Anda mengambil sampel 10 penerbitan sertifikat dari periode berjalan.",
    wawancara: "Dari 10 sampel, 3 sertifikat diterbitkan melewati standar waktu layanan. Auditee menyatakan: \u201cBiasanya semua selesai tepat waktu. Tiga kasus ini karena sedang banyak pekerjaan.\u201d",
    dokumen: "Rekaman waktu terima berkas dan waktu terbit sertifikat untuk 10 sampel; SOP layanan penerbitan sertifikat.",
    pertanyaan: "Apa tindakan berikutnya yang paling tepat sebagai auditor?",
    pilihan: [
      { text: "Langsung membuat ketidaksesuaian berdasarkan 3 dari 10 sampel.", correct: false, feedback: "Terlalu cepat menyimpulkan. Auditor perlu memahami kriteria dan bukti pendukung terlebih dahulu sebelum merumuskan temuan." },
      { text: "Menyalahkan petugas penerbit sertifikat atas keterlambatan.", correct: false, feedback: "Audit menilai sistem dan proses, bukan mencari siapa yang salah secara personal." },
      { text: "Memeriksa standar layanan, prosedur, rekaman ke-10 sampel, penyebab keterlambatan, serta pengendalian yang telah dilakukan.", correct: true, feedback: "Tepat. Auditor perlu memperoleh kriteria dan bukti yang cukup — termasuk pola, penyebab, dan pengendalian yang ada — sebelum menyimpulkan temuan." },
      { text: "Mengabaikan karena hanya tiga dari sepuluh kasus.", correct: false, feedback: "Mengabaikan tanpa analisis berisiko melewatkan pola sistemik. Perlu ditelusuri lebih lanjut, bukan langsung diabaikan." }
    ],
    lanjutan: "Setelah memeriksa lebih lanjut, auditor perlu menilai: apa kriteria waktu layanan yang berlaku, apakah 3 kasus tersebut memiliki pola yang sama (mis. jenis pelatihan atau periode yang sama), apakah sampling perlu diperluas untuk memastikan cukup representatif, dan apakah pengendalian yang ada (misalnya eskalasi saat beban kerja tinggi) sudah berjalan.",
    temuanContoh: {
      kriteria: "SOP Layanan Penerbitan Sertifikat menetapkan batas waktu penerbitan sertifikat maksimal X hari kerja sejak data peserta dinyatakan lengkap dan valid.",
      bukti: "Dari 10 sampel penerbitan sertifikat yang diperiksa, 3 sertifikat diterbitkan melewati batas waktu yang ditetapkan tanpa rekaman eskalasi atau mitigasi beban kerja.",
      gap: "Proses penerbitan sertifikat belum sepenuhnya konsisten memenuhi standar waktu layanan yang dipersyaratkan pada periode beban kerja tinggi."
    }
  },
  c2: {
    id: "c2",
    judul: "Kasus 2 — Kompetensi Personel",
    ringkas: "Personel melaksanakan proses yang memengaruhi mutu layanan tanpa bukti kompetensi yang jelas.",
    latar: "Seorang personel melaksanakan proses yang memengaruhi mutu layanan di unit yang Anda audit.",
    proses: "Pelaksanaan tugas oleh personel pada proses yang berdampak pada mutu layanan.",
    kriteria: "Persyaratan kompetensi personel untuk proses tersebut sebagaimana ditetapkan organisasi.",
    infoAwal: "Auditee menyatakan: \u201cBeliau sudah lama bekerja di sini, jadi pasti kompeten.\u201d",
    wawancara: "Auditor belum menemukan bukti kompetensi, pelatihan, asesmen, atau evaluasi kompetensi yang relevan untuk personel tersebut.",
    dokumen: "Belum ada rekaman pelatihan, sertifikat kompetensi, atau hasil evaluasi kinerja yang ditunjukkan pada saat wawancara awal.",
    pertanyaan: "Apa tindakan yang paling tepat sebagai auditor?",
    pilihan: [
      { text: "Menerima pernyataan auditee karena masa kerja yang lama dianggap cukup.", correct: false, feedback: "Masa kerja bukan bukti objektif kompetensi. Auditor tetap perlu bukti yang dapat diverifikasi." },
      { text: "Menetapkan ketidaksesuaian karena tidak ada sertifikat pelatihan.", correct: false, feedback: "Terlalu cepat menyimpulkan NC hanya karena tidak ada sertifikat — kompetensi bisa dibuktikan lewat cara lain (evaluasi kinerja, asesmen, dsb). Kriteria kompetensi yang berlaku perlu diperjelas dahulu." },
      { text: "Menanyakan kompetensi yang dipersyaratkan untuk proses tersebut dan mencari bukti pencapaian kompetensi sesuai kriteria.", correct: true, feedback: "Tepat. Auditor harus lebih dulu memahami kriteria kompetensi yang berlaku, baru menilai bukti yang tersedia terhadap kriteria tersebut." },
      { text: "Meminta pegawai tersebut langsung mengikuti pelatihan.", correct: false, feedback: "Auditor tidak menentukan solusi/tindakan bagi auditee. Auditor melaporkan kondisi berdasarkan bukti; tindak lanjut adalah tanggung jawab pemilik proses." }
    ],
    lanjutan: "Auditor tidak menentukan solusi sebelum memahami kriteria dan bukti. Jika kriteria kompetensi memang menuntut bukti formal dan bukti tersebut tidak tersedia setelah ditelusuri secara memadai, barulah gap dapat dirumuskan menjadi temuan.",
    temuanContoh: {
      kriteria: "Persyaratan kompetensi personel untuk proses yang berdampak pada mutu layanan sebagaimana ditetapkan dalam uraian jabatan/standar kompetensi unit.",
      bukti: "Belum ditemukan rekaman pelatihan, asesmen, atau evaluasi kompetensi yang relevan untuk personel yang melaksanakan proses tersebut.",
      gap: "Bukti pemenuhan persyaratan kompetensi untuk personel pada proses ini belum dapat ditunjukkan sesuai kriteria yang berlaku."
    }
  },
  c3: {
    id: "c3",
    judul: "Kasus 3 — Risiko Penyuapan / Due Diligence",
    ringkas: "Kerja sama dengan mitra eksternal berisiko penyuapan, tanpa bukti due diligence yang dipersyaratkan.",
    latar: "Anda mengaudit proses kerja sama BPSDMP dengan pihak eksternal yang telah diidentifikasi memiliki risiko penyuapan.",
    proses: "Kerja sama/pengadaan dengan pihak eksternal (mitra, penyedia, narasumber).",
    kriteria: "Kebijakan dan prosedur due diligence/pengendalian risiko penyuapan terhadap rekan bisnis sebagaimana ditetapkan organisasi.",
    infoAwal: "Auditee menyatakan: \u201cPihak ini sudah lama menjadi mitra, jadi kami percaya.\u201d",
    wawancara: "Auditor belum menemukan bukti bahwa pengendalian/due diligence yang dipersyaratkan kriteria internal telah dilakukan terhadap mitra tersebut.",
    dokumen: "Belum ditunjukkan formulir/rekaman due diligence, hasil penilaian risiko mitra, atau dokumentasi keputusan kerja sama.",
    pertanyaan: "Sebagai auditor, apa yang perlu Anda tentukan lebih lanjut?",
    pilihan: [
      { text: "Menerima bahwa hubungan mitra yang lama adalah bukti kepercayaan yang cukup.", correct: false, feedback: "Kepercayaan bukan pengganti bukti pemenuhan pengendalian yang dipersyaratkan. Auditor tetap perlu bukti objektif." },
      { text: "Menyimpulkan telah terjadi penyuapan karena tidak ada due diligence.", correct: false, feedback: "Tidak adanya due diligence adalah gap terhadap kriteria pengendalian, bukan bukti bahwa penyuapan telah terjadi. Jangan menyimpulkan melampaui bukti." },
      { text: "Menelusuri kriteria due diligence yang berlaku, dokumen yang seharusnya ada, pihak yang perlu diwawancarai, dan bukti objektif pengendalian yang telah/dilakukan.", correct: true, feedback: "Tepat. Auditor menelusuri kriteria dan bukti secara sistematis sebelum menyimpulkan apakah pengendalian risiko penyuapan telah dipenuhi." },
      { text: "Mengabaikan karena bukan area yang bermasalah secara langsung.", correct: false, feedback: "Risiko penyuapan pada kerja sama pihak eksternal adalah area yang relevan diaudit sesuai program audit berbasis risiko." }
    ],
    lanjutan: "Fokus audit adalah apakah pengendalian/due diligence yang dipersyaratkan telah diterapkan dan dapat dibuktikan — bukan menyimpulkan ada-tidaknya penyuapan itu sendiri, yang bukan kewenangan auditor internal untuk menginvestigasi.",
    temuanContoh: {
      kriteria: "Prosedur due diligence terhadap rekan bisnis berisiko sebagaimana ditetapkan dalam kebijakan pengendalian risiko penyuapan yang berlaku.",
      bukti: "Tidak ditemukan rekaman due diligence atau penilaian risiko untuk mitra eksternal yang termasuk kategori berisiko pada proses kerja sama yang diperiksa.",
      gap: "Pengendalian due diligence terhadap rekan bisnis berisiko belum dapat dibuktikan diterapkan sesuai kriteria yang ditetapkan."
    }
  },
  c4: {
    id: "c4",
    judul: "Kasus 4 — Konflik Kepentingan",
    ringkas: "Personel dalam proses pemilihan mitra memiliki hubungan dengan pihak terkait.",
    latar: "Dalam proses pemilihan penyedia/mitra, Anda menemukan personel yang memiliki hubungan dengan pihak terkait yang diusulkan.",
    proses: "Pemilihan penyedia/mitra eksternal.",
    kriteria: "Kebijakan pengelolaan konflik kepentingan, termasuk kewajiban deklarasi dan mekanisme mitigasi.",
    infoAwal: "Auditee menyatakan: \u201cTidak ada masalah karena yang bersangkutan profesional.\u201d",
    wawancara: "Belum ditemukan bukti deklarasi konflik kepentingan maupun rekaman mekanisme mitigasi yang diterapkan pada proses pemilihan tersebut.",
    dokumen: "Berkas pemilihan penyedia/mitra; formulir deklarasi konflik kepentingan (jika ada); rekaman keputusan.",
    pertanyaan: "Apa fokus audit yang tepat pada kasus ini?",
    pilihan: [
      { text: "Menyimpulkan telah terjadi penyuapan karena ada hubungan personel dengan pihak terkait.", correct: false, feedback: "Konflik kepentingan tidak otomatis berarti penyuapan. Auditor menilai apakah risiko konflik kepentingan telah diidentifikasi dan dikendalikan, bukan menuduh." },
      { text: "Menerima pernyataan bahwa yang bersangkutan profesional sebagai bukti yang cukup.", correct: false, feedback: "Pernyataan subjektif bukan bukti objektif. Auditor tetap memerlukan bukti deklarasi dan mekanisme pengendalian sesuai kriteria." },
      { text: "Menilai apakah risiko konflik kepentingan telah diidentifikasi dan dikendalikan sesuai kriteria: bukti deklarasi, mekanisme pengelolaan, dan tindakan mitigasi.", correct: true, feedback: "Tepat. Fokus audit adalah pada penerapan pengendalian terhadap risiko konflik kepentingan, dinilai berdasarkan kriteria dan bukti yang ada." },
      { text: "Membatalkan proses pemilihan mitra atas nama audit.", correct: false, feedback: "Auditor tidak berwenang mengambil tindakan operasional/manajerial. Auditor melaporkan temuan; tindak lanjut menjadi tanggung jawab pemilik proses." }
    ],
    lanjutan: "Jangan menyimpulkan terjadi penyuapan hanya karena terdapat hubungan. Yang dinilai adalah kecukupan pengendalian atas risiko konflik kepentingan sesuai kriteria yang berlaku.",
    temuanContoh: {
      kriteria: "Kebijakan pengelolaan konflik kepentingan mewajibkan deklarasi dan mitigasi pada proses pemilihan penyedia/mitra.",
      bukti: "Tidak ditemukan formulir deklarasi konflik kepentingan maupun rekaman mitigasi pada berkas pemilihan mitra yang diperiksa.",
      gap: "Mekanisme pengelolaan konflik kepentingan pada proses pemilihan mitra belum dapat dibuktikan diterapkan sesuai kriteria."
    }
  },
  c5: {
    id: "c5",
    judul: "Kasus 5 — Gratifikasi",
    ringkas: "Informasi adanya pemberian dari pihak eksternal kepada pegawai setelah suatu kegiatan.",
    latar: "Anda memperoleh informasi adanya pemberian dari pihak eksternal kepada pegawai setelah pelaksanaan suatu kegiatan.",
    proses: "Interaksi pegawai dengan pihak eksternal pada pelaksanaan kegiatan.",
    kriteria: "Kebijakan gratifikasi/hadiah dan jamuan serta kewajiban pelaporan yang berlaku di organisasi.",
    infoAwal: "Informasi awal diperoleh dari observasi/wawancara pada saat audit, belum diverifikasi lebih lanjut.",
    wawancara: "Belum diketahui sifat pemberian, apakah telah dilaporkan, dan bagaimana ketentuan yang berlaku terhadap situasi tersebut.",
    dokumen: "Kebijakan/ketentuan terkait gratifikasi dan hadiah/jamuan; rekaman pelaporan (jika ada).",
    pertanyaan: "Apa langkah paling tepat sebagai auditor?",
    pilihan: [
      { text: "Langsung menyebutnya sebagai pelanggaran penyuapan.", correct: false, feedback: "Tidak semua pemberian otomatis merupakan penyuapan. Auditor tidak boleh menyimpulkan pelanggaran tanpa memeriksa kriteria dan bukti secara memadai." },
      { text: "Mengabaikan informasi tersebut karena bukan bagian dari ruang lingkup audit.", correct: false, feedback: "Jika relevan dengan kriteria/risiko yang diaudit, informasi ini perlu ditelusuri lebih lanjut, bukan diabaikan." },
      { text: "Mengumpulkan fakta terlebih dahulu: kebijakan yang berlaku, sifat pemberian, kewajiban pelaporan, bukti pelaporan, dan pengendalian organisasi — baru mengevaluasi terhadap kriteria.", correct: true, feedback: "Tepat. Auditor mengumpulkan fakta, memeriksa kriteria, mengevaluasi bukti, baru membuat kesimpulan yang proporsional." },
      { text: "Melakukan investigasi langsung terhadap pegawai yang bersangkutan.", correct: false, feedback: "Auditor internal tidak melakukan investigasi sendiri atas dugaan pelanggaran. Hal ini diarahkan ke mekanisme resmi dan pihak yang berwenang (mis. fungsi kepatuhan/FKAP)." }
    ],
    lanjutan: "Jika hasil pemeriksaan awal menunjukkan indikasi yang memerlukan penelusuran lebih lanjut, auditor mengarahkannya melalui mekanisme resmi organisasi dan pihak yang berwenang — bukan melakukan investigasi sendiri.",
    temuanContoh: {
      kriteria: "Kebijakan gratifikasi/hadiah dan jamuan mewajibkan pelaporan pemberian dari pihak eksternal dalam kondisi tertentu.",
      bukti: "Ditemukan indikasi pemberian dari pihak eksternal kepada pegawai setelah suatu kegiatan, belum ada bukti pelaporan sesuai ketentuan pada saat audit dilaksanakan.",
      gap: "Kepatuhan terhadap kewajiban pelaporan gratifikasi pada kasus ini belum dapat dipastikan sesuai kriteria; perlu ditindaklanjuti melalui mekanisme resmi yang berwenang."
    }
  },
  c6: {
    id: "c6",
    judul: "Kasus 6 — Organisasi Pendidikan",
    ringkas: "Kepuasan peserta tinggi secara rata-rata, tetapi ada keluhan berulang pada aspek tertentu.",
    latar: "Evaluasi peserta pelatihan menunjukkan beberapa keluhan berulang terhadap pelaksanaan pembelajaran.",
    proses: "Evaluasi pembelajaran dan tindak lanjut umpan balik peserta.",
    kriteria: "Ketentuan evaluasi pembelajaran, penanganan umpan balik/keluhan, dan pemantauan hasil belajar yang berlaku.",
    infoAwal: "Auditee menyatakan: \u201cNilai kepuasan secara keseluruhan masih tinggi.\u201d",
    wawancara: "Belum ditemukan bukti bahwa keluhan berulang tersebut dianalisis secara khusus maupun tindak lanjutnya dievaluasi efektivitasnya.",
    dokumen: "Rekap hasil evaluasi kepuasan peserta; rekaman keluhan; capaian hasil belajar (jika tersedia).",
    pertanyaan: "Apa yang perlu ditentukan auditor pada kasus ini?",
    pilihan: [
      { text: "Menerima bahwa rata-rata kepuasan tinggi sudah cukup membuktikan efektivitas pembelajaran.", correct: false, feedback: "Kepuasan peserta tidak otomatis sama dengan efektivitas pembelajaran. Rata-rata yang tinggi dapat menutupi pola keluhan berulang pada aspek tertentu." },
      { text: "Menilai apakah keluhan berulang telah dianalisis, bukti evaluasinya, tindakan perbaikan yang diambil, dan efektivitas tindak lanjutnya.", correct: true, feedback: "Tepat. Auditor menelusuri apakah pola keluhan berulang ditangani secara sistematis — dianalisis, ditindaklanjuti, dan diverifikasi efektivitasnya." },
      { text: "Mengabaikan keluhan karena hanya sebagian kecil peserta yang komplain.", correct: false, feedback: "Keluhan berulang pada aspek yang sama merupakan pola yang perlu dianalisis, bukan diabaikan hanya karena proporsinya kecil." },
      { text: "Menetapkan target kepuasan baru yang lebih tinggi bagi auditee.", correct: false, feedback: "Auditor tidak menetapkan target atau solusi bagi auditee; itu wewenang pemilik proses/manajemen." }
    ],
    lanjutan: "Hubungkan dengan kriteria ISO 21001 (fokus pembelajar dan hasil belajar) dan ISO 9001 (kepuasan pelanggan dan peningkatan) sesuai kriteria yang tersedia — keduanya saling melengkapi, bukan saling menggantikan.",
    temuanContoh: {
      kriteria: "Ketentuan penanganan umpan balik peserta mewajibkan analisis dan tindak lanjut terhadap keluhan yang berulang.",
      bukti: "Rekaman evaluasi menunjukkan keluhan berulang pada aspek yang sama tanpa bukti analisis penyebab atau tindak lanjut yang terverifikasi efektif.",
      gap: "Penanganan keluhan berulang terhadap pelaksanaan pembelajaran belum sepenuhnya memenuhi kriteria analisis dan tindak lanjut yang ditetapkan."
    }
  },
  c7: {
    id: "c7",
    judul: "Kasus 7 — Pengendalian Dokumen",
    ringkas: "Dua versi SOP berbeda digunakan oleh dua personel pada proses yang sama.",
    latar: "Anda menemukan dua versi SOP berbeda digunakan oleh dua personel dalam proses yang sama.",
    proses: "Pengendalian dokumen/informasi terdokumentasi pada proses operasional.",
    kriteria: "Prosedur pengendalian dokumen: penerbitan, persetujuan, distribusi, dan penarikan dokumen kedaluwarsa.",
    infoAwal: "Auditee menyatakan: \u201cIsinya hampir sama.\u201d",
    wawancara: "Belum jelas versi mana yang sah berlaku, bagaimana distribusi dilakukan, dan apakah versi lama telah ditarik dari peredaran.",
    dokumen: "SOP versi A dan versi B; riwayat persetujuan dan distribusi dokumen.",
    pertanyaan: "Apa yang perlu ditentukan auditor?",
    pilihan: [
      { text: "Menerima bahwa perbedaan tidak signifikan karena isinya hampir sama.", correct: false, feedback: "'Hampir sama' bukan penilaian yang berbasis bukti. Auditor perlu memastikan versi yang berlaku dan pengendalian distribusinya, terlepas dari seberapa besar perbedaan isinya." },
      { text: "Menentukan versi yang sah berlaku, mekanisme persetujuan dan distribusi, pengendalian perubahan, risiko penggunaan dokumen kedaluwarsa, serta bukti objektifnya.", correct: true, feedback: "Tepat. Auditor menelusuri kriteria pengendalian dokumen secara sistematis — versi resmi, distribusi, dan risiko penggunaan dokumen yang tidak berlaku." },
      { text: "Menegur personel yang menggunakan SOP lama.", correct: false, feedback: "Menegur individu bukan peran auditor. Fokus audit adalah pada sistem pengendalian dokumen, bukan tindakan disipliner terhadap personel." },
      { text: "Mengabaikan karena bukan area berisiko tinggi.", correct: false, feedback: "Penggunaan dokumen yang tidak terkendali berpotensi memengaruhi konsistensi proses dan perlu ditelusuri, bukan diabaikan." }
    ],
    lanjutan: "Telusuri juga apakah personel memahami (awareness) versi dokumen yang berlaku, dan apakah ini terjadi karena distribusi yang tidak terkendali atau ketidaktahuan atas pembaruan dokumen.",
    temuanContoh: {
      kriteria: "Prosedur pengendalian dokumen mewajibkan hanya versi dokumen yang disetujui dan terkini yang digunakan pada titik penggunaan.",
      bukti: "Ditemukan dua versi SOP berbeda digunakan secara bersamaan oleh dua personel pada proses yang sama, tanpa bukti penarikan versi lama.",
      gap: "Pengendalian distribusi dan penarikan dokumen kedaluwarsa pada proses ini belum sepenuhnya diterapkan sesuai kriteria."
    }
  },
  c8: {
    id: "c8",
    judul: "Kasus 8 — Tindakan Korektif",
    ringkas: "Keterlambatan penerbitan dokumen berulang meski sudah ada 'tindakan' pada audit sebelumnya.",
    latar: "Audit sebelumnya menemukan keterlambatan penerbitan dokumen. Auditee melakukan tindakan berupa 'mengingatkan pegawai agar lebih teliti dan tepat waktu.' Pada audit berikutnya, masalah yang sama terjadi kembali.",
    proses: "Tindak lanjut ketidaksesuaian dan verifikasi efektivitas tindakan korektif.",
    kriteria: "Ketentuan pengelolaan tindak lanjut ketidaksesuaian: koreksi, analisis penyebab, tindakan korektif, dan verifikasi efektivitas.",
    infoAwal: "Tindakan yang dilaporkan auditee sebelumnya hanya berupa imbauan lisan kepada pegawai.",
    wawancara: "Tidak ditemukan bukti analisis akar penyebab yang mendasari tindakan tersebut.",
    dokumen: "Laporan tindak lanjut audit sebelumnya; rekaman kejadian keterlambatan pada periode berjalan.",
    pertanyaan: "Apa yang perlu dinilai auditor?",
    pilihan: [
      { text: "Menutup temuan karena auditee sudah melakukan sesuatu (mengingatkan pegawai).", correct: false, feedback: "Melakukan sesuatu bukan berarti tindakan tersebut adalah tindakan korektif yang efektif. Perlu dinilai apakah akar penyebab sudah ditangani." },
      { text: "Menilai apakah 'mengingatkan pegawai' merupakan koreksi atau tindakan korektif, apakah akar penyebab telah dianalisis, dan apakah tindakan tersebut terbukti efektif mencegah keberulangan.", correct: true, feedback: "Tepat. Mengingatkan pegawai lebih menyerupai koreksi sesaat, bukan tindakan korektif berbasis akar penyebab. Terulangnya masalah adalah indikasi tindakan sebelumnya belum efektif." },
      { text: "Menyalahkan auditee karena tidak serius menangani temuan.", correct: false, feedback: "Fokus audit adalah pada efektivitas sistem tindak lanjut, bukan menyalahkan individu atau unit secara personal." },
      { text: "Menutup temuan karena sudah melewati satu siklus audit.", correct: false, feedback: "Penutupan temuan harus didasarkan pada bukti efektivitas, bukan semata-mata karena waktu telah berlalu." }
    ],
    lanjutan: "Contoh analog: sertifikat salah nama → koreksi adalah memperbaiki sertifikat tersebut; tindakan korektif adalah memperbaiki sumber data/proses verifikasi agar kesalahan serupa tidak berulang. 'Mengingatkan pegawai' tanpa analisis penyebab cenderung hanya koreksi, bukan tindakan korektif.",
    temuanContoh: {
      kriteria: "Ketentuan tindak lanjut ketidaksesuaian mewajibkan analisis akar penyebab dan verifikasi efektivitas tindakan korektif.",
      bukti: "Tindakan yang dilaporkan berupa imbauan lisan tanpa analisis akar penyebab; keterlambatan serupa terjadi kembali pada periode berikutnya.",
      gap: "Tindakan korektif atas temuan keterlambatan sebelumnya belum terbukti efektif mencegah keberulangan sesuai kriteria yang ditetapkan."
    }
  },
  c9: {
    id: "c9",
    judul: "Kasus 9 — Auditee Tidak Setuju",
    ringkas: "Auditee menyatakan tidak setuju dengan temuan yang disampaikan pada rapat penutupan.",
    latar: "Anda menyampaikan temuan pada rapat penutupan. Auditee berkata: \u201cSaya tidak setuju. Selama ini tidak pernah ada masalah.\u201d",
    proses: "Rapat penutupan (closing meeting) dan penyampaian temuan.",
    kriteria: "Kriteria audit yang telah dikonfirmasi pada rapat pembukaan dan digunakan dalam evaluasi bukti.",
    infoAwal: "Auditee menyampaikan ketidaksetujuan secara langsung di forum rapat penutupan.",
    wawancara: "Auditee belum menunjukkan bukti tambahan yang mendukung ketidaksetujuannya pada saat forum berlangsung.",
    dokumen: "Bukti objektif dan kriteria yang telah digunakan dalam evaluasi temuan.",
    pertanyaan: "Apa respons yang paling tepat sebagai auditor?",
    pilihan: [
      { text: "Berdebat untuk mempertahankan pendapat pribadi auditor.", correct: false, feedback: "Auditor tidak perlu 'menang' dalam perdebatan. Fokusnya adalah bukti dan kriteria, bukan opini pribadi." },
      { text: "Tetap tenang, tidak berdebat, menjelaskan kriteria yang digunakan, menunjukkan bukti objektif, dan memberi kesempatan klarifikasi/bukti tambahan.", correct: true, feedback: "Tepat. Auditor menjaga profesionalisme, menjelaskan dasar temuan secara objektif, dan tetap terbuka terhadap klarifikasi tanpa memaksakan kesimpulan tanpa dasar." },
      { text: "Langsung membatalkan temuan agar rapat tidak memanas.", correct: false, feedback: "Membatalkan temuan yang berbasis bukti hanya karena ketidaksetujuan verbal juga tidak tepat, kecuali ada bukti baru yang valid dan relevan." },
      { text: "Mencatat bahwa auditee 'tidak kooperatif' dalam laporan.", correct: false, feedback: "Auditor mencatat fakta dan proses klarifikasi secara objektif, bukan memberi label subjektif terhadap sikap auditee." }
    ],
    lanjutan: "Jika auditee memberikan bukti tambahan yang relevan dan valid, auditor perlu mengevaluasi ulang bukti tersebut secara objektif. Jika tidak ada bukti baru yang mengubah kesimpulan, temuan tetap dicatat sesuai bukti dan kriteria, dengan perbedaan pendapat yang belum terselesaikan dicatat dalam laporan.",
    temuanContoh: null
  },
  c10: {
    id: "c10",
    judul: "Kasus 10 — Audit Terintegrasi: Penyelenggaraan Pelatihan BPSDMP",
    ringkas: "Satu audit terhadap satu proses, menelusuri aspek ISO 9001, ISO 37001, dan ISO 21001 sekaligus.",
    latar: "Anda ditugaskan mengaudit proses Penyelenggaraan Pelatihan BPSDMP secara terintegrasi terhadap ISO 9001:2015, ISO 37001:2025, dan ISO 21001:2025.",
    proses: "Penyelenggaraan Pelatihan BPSDMP — dari perencanaan program, pemilihan narasumber, pelaksanaan, hingga evaluasi.",
    kriteria: "Persyaratan mutu layanan pelatihan (ISO 9001), pengendalian risiko penyuapan pada pemilihan narasumber/mitra (ISO 37001), dan pemenuhan kebutuhan pembelajar serta hasil belajar (ISO 21001).",
    infoAwal: "Anda akan menelusuri satu proses yang sama dari tiga sudut pandang kriteria yang berbeda namun saling terkait.",
    wawancara: "Tim penyelenggara menjelaskan alur perencanaan, pemilihan narasumber, pelaksanaan kelas, dan evaluasi peserta.",
    dokumen: "Rencana program pelatihan, dokumen pemilihan narasumber, materi kurikulum, hasil asesmen peserta, evaluasi kepuasan dan hasil belajar.",
    pertanyaan: "Untuk audit terintegrasi ini, aspek apa saja yang perlu ditelusuri pada masing-masing standar?",
    pilihan: [
      { text: "Cukup menelusuri satu standar saja yang dianggap paling penting.", correct: false, feedback: "Audit terintegrasi menelusuri satu proses terhadap beberapa kriteria sekaligus — mengurangi duplikasi wawancara, bukan mengabaikan persyaratan standar lain." },
      { text: "Menelusuri ISO 9001 (kebutuhan pengguna, mutu layanan, kompetensi, pengendalian proses, monitoring, kepuasan, perbaikan), ISO 37001 (risiko penyuapan, konflik kepentingan, gratifikasi, due diligence pihak eksternal), dan ISO 21001 (kebutuhan pembelajar, tujuan pembelajaran, aksesibilitas, evaluasi dan efektivitas hasil belajar) pada proses yang sama.", correct: true, feedback: "Tepat. Satu proses — Penyelenggaraan Pelatihan — dapat diuji terhadap ketiga kriteria sekaligus menggunakan pendekatan berbasis proses, tanpa mengabaikan persyaratan unik masing-masing standar." },
      { text: "Mengaudit ISO 9001 dan ISO 21001 saja karena keduanya sama-sama tentang mutu.", correct: false, feedback: "Menghilangkan aspek ISO 37001 (risiko penyuapan) berisiko melewatkan area penting, terutama pada proses yang melibatkan pemilihan narasumber/mitra eksternal." },
      { text: "Melakukan tiga audit terpisah pada waktu berbeda untuk masing-masing standar.", correct: false, feedback: "Ini menghilangkan manfaat audit terintegrasi berbasis proses, yaitu efisiensi dan pandangan menyeluruh atas satu proses yang sama." }
    ],
    lanjutan: "Contoh audit trail terintegrasi: pemilihan narasumber dapat diuji dari sisi mutu/kompetensi (ISO 9001/21001), konflik kepentingan dan due diligence (ISO 37001), serta evaluasi hasil pembelajaran peserta (ISO 21001) — semuanya dari satu rangkaian bukti yang sama (dokumen pemilihan, kontrak, evaluasi).",
    temuanContoh: {
      kriteria: "Kriteria gabungan: standar mutu layanan pelatihan (ISO 9001), kebijakan due diligence/konflik kepentingan pemilihan narasumber (ISO 37001), dan ketentuan evaluasi hasil belajar (ISO 21001).",
      bukti: "Uraikan bukti objektif yang ditemukan pada masing-masing aspek berdasarkan dokumen dan wawancara yang tersedia.",
      gap: "Rumuskan gap secara spesifik per aspek yang tidak terpenuhi — jangan menggabungkan tiga standar menjadi satu pernyataan umum yang kabur."
    }
  }
};

/* ---------------------------------------------------------------------
   12 MODUL — konten lengkap microlearning
   --------------------------------------------------------------------- */
const MODULES = [
{
  id: 1,
  title: "Pengantar Audit Internal dan Sistem Manajemen Integrasi",
  icon: "📘",
  hook: "Saat mendengar kata 'audit', banyak orang membayangkan pemeriksaan yang mencari-cari kesalahan. Modul ini akan mengubah cara pandang itu.",
  objectives: [
    "Menjelaskan pengertian dan tujuan audit internal.",
    "Menjelaskan manfaat audit internal bagi organisasi dan proses kerja.",
    "Memahami ruang lingkup Audit Internal Sistem Manajemen Integrasi (SMI) BPSDMP.",
    "Membedakan peran auditor dan tanggung jawab pemilik proses."
  ],
  materi: [
    { heading: "Apa itu audit internal?", points: [
      "Audit internal memberikan informasi apakah sistem sesuai dengan kriteria yang ditetapkan, diterapkan, dipelihara, dan efektif.",
      "Audit BUKAN inspeksi personal, sidang, atau kegiatan mencari siapa yang salah.",
      "Fokus audit adalah sistem, proses, bukti, efektivitas pengendalian, dan hasil — bukan orang."
    ]},
    { heading: "Peran auditor vs pemilik proses", points: [
      "Auditor tidak bertanggung jawab memperbaiki proses auditee.",
      "Auditor mengidentifikasi dan melaporkan kondisi berdasarkan bukti dan kriteria.",
      "Pemilik proses bertanggung jawab menentukan dan melaksanakan tindakan perbaikan."
    ]},
    { heading: "SMI BPSDMP: tiga standar, satu sistem", points: [
      "Audit Internal SMI BPSDMP mencakup ISO 9001:2015 (mutu), ISO 37001:2025 (anti penyuapan), dan ISO 21001:2025 (organisasi pendidikan).",
      "Audit perlu melihat integrasi ketiganya sekaligus tetap menjaga persyaratan spesifik masing-masing standar."
    ]}
  ],
  contohBpsdmp: "Audit atas keterlambatan penerbitan sertifikat tidak berhenti pada 'berapa yang terlambat', tetapi menelusuri persyaratan, alur verifikasi, sumber data, risiko, kontrol, indikator, dan tindak lanjut.",
  benarKeliru: [
    { statement: "Audit internal bertujuan menemukan pegawai yang harus disalahkan.", answer: false, explanation: "Keliru. Audit menilai sistem dan proses, berbasis bukti dan kriteria — bukan mencari kesalahan individu." },
    { statement: "Auditor melaporkan kondisi berdasarkan bukti; pemilik proses yang menentukan tindakan perbaikannya.", answer: true, explanation: "Benar. Ini adalah pembagian peran yang mendasar dalam audit internal." }
  ],
  caseId: null,
  refleksi: "Ceritakan satu pengalaman Anda tentang 'audit' atau 'pemeriksaan' — apakah kesan itu sejalan dengan prinsip audit yang baru saja Anda pelajari?",
  knowledgeCheck: [
    { q: "Tujuan utama audit internal adalah…", options: ["Mencari pegawai yang salah", "Menilai kesesuaian dan efektivitas sistem terhadap kriteria", "Menghukum unit kerja yang berkinerja rendah", "Menambah beban administrasi"], correct: 1, feedback: "Audit internal menilai kesesuaian dan efektivitas sistem berdasarkan bukti dan kriteria." },
    { q: "Siapa yang bertanggung jawab menentukan tindakan perbaikan atas temuan audit?", options: ["Auditor", "Ketua tim audit", "Pemilik proses/auditee", "Tim SMI saja"], correct: 2, feedback: "Auditor melaporkan kondisi; pemilik proses menentukan dan melaksanakan tindakan perbaikan." },
    { q: "Audit Internal SMI BPSDMP mencakup standar apa saja?", options: ["Hanya ISO 9001", "ISO 9001, ISO 37001, dan ISO 21001", "Hanya ISO 37001", "ISO 9001 dan ISO 14001"], correct: 1, feedback: "SMI BPSDMP mengintegrasikan ISO 9001:2015, ISO 37001:2025, dan ISO 21001:2025." }
  ],
  rangkuman: [
    "Audit internal menilai sistem dan proses, bukan menghukum individu.",
    "Auditor melaporkan berdasarkan bukti dan kriteria; tindak lanjut adalah tanggung jawab pemilik proses.",
    "SMI BPSDMP mengaudit ISO 9001, ISO 37001, dan ISO 21001 secara terintegrasi."
  ],
  takeaway: "Audit yang baik dimulai dari rasa ingin tahu terhadap bukti, bukan dari asumsi tentang siapa yang salah."
},
{
  id: 2,
  title: "ISO 19011 dan Prinsip Audit",
  icon: "⚖️",
  hook: "Delapan prinsip berikut adalah fondasi yang membuat kesimpulan audit dapat dipercaya oleh siapa pun yang membacanya.",
  objectives: [
    "Menjelaskan kedudukan ISO 19011:2026 sebagai pedoman audit sistem manajemen.",
    "Menerapkan delapan prinsip audit dalam perilaku sehari-hari sebagai auditor.",
    "Mengenali situasi yang berpotensi mengganggu independensi dan objektivitas."
  ],
  materi: [
    { heading: "ISO 19011:2026 — pedoman, bukan sertifikasi", points: [
      "Per Agustus 2026, acuan yang berlaku adalah ISO 19011:2026, Edition 4 (Mei 2026), menggantikan edisi 2018 yang telah ditarik.",
      "ISO 19011 adalah PEDOMAN (guidelines) audit sistem manajemen — bukan standar sertifikasi, dan organisasi tidak 'disertifikasi ISO 19011'.",
      "Edisi 2026 memperkuat panduan audit jarak jauh (remote) dan lokasi virtual."
    ]},
    { heading: "Delapan prinsip audit", points: [
      "Integritas — bekerja jujur, bertanggung jawab, etis, profesional.",
      "Penyajian yang wajar (fair presentation) — melaporkan secara benar, akurat, objektif, lengkap; kendala signifikan juga disampaikan.",
      "Kecermatan profesional (due professional care) — kehati-hatian dan penilaian profesional sesuai pentingnya tugas.",
      "Kerahasiaan — melindungi informasi yang diperoleh dan tidak menyalahgunakannya.",
      "Independensi — menjaga ketidakberpihakan dan bebas konflik kepentingan sejauh memungkinkan.",
      "Pendekatan berbasis bukti — kesimpulan didasarkan bukti yang dapat diverifikasi dan sampling yang tepat.",
      "Pendekatan berbasis risiko — risiko dan peluang memengaruhi perencanaan, pelaksanaan, dan pelaporan audit."
    ]},
    { heading: "Menjaga independensi", points: [
      "Auditor boleh kritis tetapi tidak intimidatif — pertanyaan terbuka dan netral menghasilkan bukti yang lebih baik daripada pertanyaan menuduh.",
      "Jika auditor pernah bertanggung jawab langsung atas proses yang diaudit, independensinya perlu dinilai dan diatur."
    ]}
  ],
  contohBpsdmp: "Auditor yang menyusun langsung SOP suatu proses sebaiknya tidak menjadi satu-satunya auditor yang menilai efektivitas SOP tersebut.",
  benarKeliru: [
    { statement: "Per Agustus 2026, edisi ISO 19011 yang berlaku adalah edisi 2018.", answer: false, explanation: "Keliru. Edisi 2018 telah ditarik dan digantikan ISO 19011:2026." },
    { statement: "Independensi berarti auditor harus menjaga ketidakberpihakan dan bebas dari konflik kepentingan sejauh memungkinkan.", answer: true, explanation: "Benar, sesuai prinsip independensi dalam ISO 19011." }
  ],
  caseId: null,
  refleksi: "Dari delapan prinsip audit, prinsip mana yang menurut Anda paling menantang untuk diterapkan secara konsisten, dan mengapa?",
  knowledgeCheck: [
    { q: "ISO 19011:2026 berkedudukan sebagai…", options: ["Standar sertifikasi organisasi", "Pedoman audit sistem manajemen", "Persyaratan mutu produk", "Sanksi hukum bagi auditee"], correct: 1, feedback: "ISO 19011 adalah pedoman (guidelines) untuk audit sistem manajemen, bukan standar sertifikasi." },
    { q: "Kerahasiaan dalam prinsip audit berarti auditor…", options: ["Tidak boleh membuat laporan", "Melindungi informasi yang diperoleh dan tidak menyalahgunakannya", "Menyembunyikan ketidaksesuaian", "Tidak boleh melakukan sampling"], correct: 1, feedback: "Kerahasiaan berarti melindungi informasi audit dan tidak menyalahgunakannya — bukan menyembunyikan temuan." },
    { q: "Jika auditor pernah menyusun langsung SOP suatu proses, maka…", answer:2, options: ["Ia tetap boleh menjadi satu-satunya penilai efektivitas SOP tersebut", "Independensinya perlu dinilai dan diatur", "Ia otomatis didiskualifikasi dari tim audit", "Hal ini tidak relevan dengan prinsip audit"], correct: 1, feedback: "Independensi perlu dinilai dan diatur, misalnya dengan menugaskan auditor lain untuk area tersebut." }
  ],
  rangkuman: [
    "ISO 19011:2026 adalah pedoman audit, bukan standar sertifikasi.",
    "Delapan prinsip audit menjadi fondasi keandalan hasil audit.",
    "Independensi perlu dijaga dan dinilai secara sadar, terutama saat auditor pernah terlibat langsung dalam proses yang diaudit."
  ],
  takeaway: "Kredibilitas seorang auditor dibangun dari konsistensi menjalankan prinsip, bukan dari jabatan atau senioritas."
},
{
  id: 3,
  title: "Pengelolaan Program Audit",
  icon: "🗂️",
  hook: "Program audit yang baik bukan sekadar jadwal — melainkan strategi memilih apa yang paling penting untuk diperiksa lebih dulu.",
  objectives: [
    "Membedakan program audit dan audit individual.",
    "Menjelaskan unsur-unsur pengelolaan program audit.",
    "Menjelaskan dasar penetapan prioritas audit berbasis risiko."
  ],
  materi: [
    { heading: "Program audit ≠ jadwal audit", points: [
      "Program audit adalah pengaturan untuk satu atau lebih audit dalam periode tertentu — bukan sekadar daftar jadwal.",
      "Unsur program audit: tujuan, risiko/peluang program, cakupan, frekuensi, metode, sumber daya, tanggung jawab, kompetensi tim, pemantauan, dan peningkatan."
    ]},
    { heading: "Menentukan prioritas audit", points: [
      "Prioritas dapat mempertimbangkan: tingkat risiko proses, perubahan, hasil audit sebelumnya, ketidaksesuaian, keluhan, capaian sasaran, pentingnya proses, risiko penyuapan, hasil pendidikan, serta kebutuhan manajemen.",
      "Proses berisiko tinggi atau berkinerja buruk dapat diaudit lebih intensif/frekuen daripada proses stabil berisiko rendah."
    ]}
  ],
  contohBpsdmp: "Proses sertifikasi, asesmen, pengadaan, pembayaran, kelulusan, dan pengelolaan data dapat memperoleh prioritas audit lebih tinggi berdasarkan tingkat risikonya.",
  benarKeliru: [
    { statement: "Program audit sama dengan jadwal audit semata.", answer: false, explanation: "Keliru. Program audit mencakup tujuan, risiko, cakupan, sumber daya, dan pemantauan — bukan hanya jadwal." },
    { statement: "Proses berisiko tinggi dapat diaudit lebih sering daripada proses stabil berisiko rendah.", answer: true, explanation: "Benar, ini adalah penerapan pendekatan berbasis risiko pada program audit." }
  ],
  caseId: null,
  refleksi: "Menurut Anda, proses apa di unit kerja Anda yang paling layak menjadi prioritas audit tahun ini? Apa alasannya?",
  knowledgeCheck: [
    { q: "Program audit sebaiknya mempertimbangkan prioritas berdasarkan…", options: ["Urutan abjad nama unit", "Tingkat risiko, perubahan, dan hasil audit sebelumnya", "Jumlah pegawai di unit tersebut", "Preferensi pribadi auditor"], correct: 1, feedback: "Prioritas program audit berbasis risiko mempertimbangkan berbagai faktor termasuk risiko, perubahan, dan riwayat audit." },
    { q: "Program audit dan audit individual berbeda karena…", options: ["Program audit hanya untuk satu proses", "Program audit mengatur satu atau lebih audit dalam periode tertentu, sedangkan audit individual adalah pelaksanaan satu audit spesifik", "Keduanya adalah istilah yang sama persis", "Program audit tidak memerlukan sumber daya"], correct: 1, feedback: "Program audit adalah payung pengaturan untuk rangkaian audit, sementara audit individual adalah pelaksanaan satu audit tertentu." },
    { q: "Unsur yang TIDAK termasuk dalam pengelolaan program audit adalah…", options: ["Kompetensi tim audit", "Pemantauan dan peningkatan program", "Menentukan besaran gaji auditee", "Sumber daya audit"], correct: 2, feedback: "Menentukan gaji auditee bukan bagian dari pengelolaan program audit." }
  ],
  rangkuman: [
    "Program audit mengatur rangkaian audit dalam periode tertentu, bukan sekadar jadwal.",
    "Prioritas audit ditetapkan berdasarkan pendekatan berbasis risiko.",
    "Program audit memerlukan pemantauan dan peningkatan berkelanjutan."
  ],
  takeaway: "Audit yang bernilai dimulai dari keputusan yang tepat tentang apa yang paling penting untuk diperiksa lebih dulu."
},
{
  id: 4,
  title: "Perencanaan Audit Internal",
  icon: "🎯",
  hook: "Sebelum bertanya kepada auditee, seorang auditor perlu menjawab dulu satu pertanyaan mendasar: apa sebenarnya yang sedang kita nilai?",
  objectives: [
    "Menjelaskan perbedaan tujuan, ruang lingkup, dan kriteria audit.",
    "Menyusun rencana audit yang realistis dan berbasis risiko.",
    "Mengenali kriteria audit yang sah versus preferensi pribadi auditor."
  ],
  materi: [
    { heading: "Tujuan, ruang lingkup, dan kriteria", points: [
      "Tujuan audit menjawab apa yang ingin dicapai — misalnya menilai kesesuaian, efektivitas, kesiapan, tindak lanjut, atau area risiko tertentu.",
      "Ruang lingkup menjelaskan batas organisasi, lokasi, unit, proses, aktivitas, dan periode yang diaudit.",
      "Kriteria audit adalah seperangkat persyaratan yang digunakan sebagai referensi pembanding bukti — dapat berupa ISO, kebijakan, SOP, regulasi, kontrak, sasaran, atau persyaratan internal yang sah."
    ]},
    { heading: "Kriteria yang sah, bukan selera pribadi", points: [
      "Auditor tidak boleh membuat ketidaksesuaian berdasarkan selera pribadi atau praktik yang 'menurut auditor lebih baik' bila tidak ada kriteria yang dilanggar.",
      "Contoh kriteria: Klausul ISO, Kebijakan SMI, SOP yang berlaku, standar pelayanan, ketentuan kurikulum/asesmen, atau aturan gratifikasi/konflik kepentingan."
    ]}
  ],
  contohBpsdmp: "Sebelum audit proses pelatihan dimulai, auditor perlu memastikan kriteria apa saja yang berlaku: standar pelayanan pelatihan, ketentuan kurikulum, dan kebijakan pengendalian risiko penyuapan pada pemilihan narasumber.",
  benarKeliru: [
    { statement: "Auditor boleh membuat ketidaksesuaian karena praktik auditee berbeda dari preferensi pribadi auditor.", answer: false, explanation: "Keliru. Tanpa kriteria yang dilanggar, perbedaan praktik bukan dasar ketidaksesuaian." },
    { statement: "Kriteria audit dapat berupa SOP, kebijakan, atau regulasi yang sah, tidak harus selalu klausul ISO.", answer: true, explanation: "Benar, kriteria audit bisa berasal dari berbagai sumber persyaratan yang sah." }
  ],
  caseId: null,
  refleksi: "Coba tuliskan tujuan, ruang lingkup, dan kriteria untuk audit sederhana pada satu proses yang Anda kenal di unit kerja Anda.",
  knowledgeCheck: [
    { q: "Kriteria audit adalah…", options: ["Pendapat pribadi auditor", "Referensi persyaratan yang sah untuk membandingkan bukti", "Hasil wawancara semata", "Kesimpulan akhir audit"], correct: 1, feedback: "Kriteria audit adalah seperangkat persyaratan sah yang menjadi acuan pembanding terhadap bukti." },
    { q: "Ruang lingkup audit menjelaskan…", options: ["Hanya nama auditor", "Batas organisasi, lokasi, unit, proses, aktivitas, dan periode yang diaudit", "Anggaran audit", "Jumlah temuan yang harus dihasilkan"], correct: 1, feedback: "Ruang lingkup menetapkan batasan cakupan audit yang akan dilaksanakan." },
    { q: "Jika tidak ada kriteria yang dilanggar, tetapi auditor merasa praktik auditee 'kurang ideal', maka auditor sebaiknya…", options: ["Tetap membuat ketidaksesuaian", "Tidak membuat ketidaksesuaian karena tidak ada kriteria yang dilanggar", "Meminta auditee mengikuti pendapat pribadi auditor", "Membatalkan seluruh audit"], correct: 1, feedback: "Tanpa pelanggaran terhadap kriteria yang sah, tidak ada dasar untuk ketidaksesuaian." }
  ],
  rangkuman: [
    "Tujuan menjawab 'apa yang ingin dicapai', ruang lingkup menjawab 'batasannya', kriteria menjawab 'pembandingnya'.",
    "Kriteria audit harus sah dan telah ditetapkan — bukan opini pribadi auditor.",
    "Perencanaan yang jelas menjadi fondasi pelaksanaan audit yang objektif."
  ],
  takeaway: "Audit yang objektif dimulai dari kriteria yang jelas, bukan dari kesan pribadi auditor."
},
{
  id: 5,
  title: "Persiapan dan Pelaksanaan Audit",
  icon: "📋",
  hook: "Auditor yang datang tanpa persiapan hanya akan mendengar apa yang ingin didengarnya. Auditor yang siap akan tahu ke mana harus bertanya.",
  objectives: [
    "Menjelaskan informasi yang perlu dipelajari sebelum audit dilaksanakan.",
    "Menyusun audit plan yang realistis.",
    "Menjelaskan fungsi checklist sebagai alat bantu, bukan daftar kaku."
  ],
  materi: [
    { heading: "Informasi yang perlu dipelajari sebelum audit", points: [
      "Proses, risiko, indikator, hasil audit lalu, keluhan, perubahan, SOP/dokumen, sasaran, persyaratan, dan struktur tanggung jawab.",
    ]},
    { heading: "Menyusun audit plan", points: [
      "Audit plan yang realistis memuat: tujuan, ruang lingkup, kriteria, tim, waktu, unit/proses, metode, kebutuhan akses, dan rapat.",
      "Checklist adalah alat bantu, bukan daftar pertanyaan kaku — auditor harus tetap mampu mengikuti jejak bukti (audit trail) meski di luar checklist."
    ]},
    { heading: "Pendekatan proses dan cross-reference untuk SMI", points: [
      "Untuk audit SMI, gunakan pendekatan proses dan cross-reference agar satu bukti dapat diuji terhadap beberapa standar tanpa mengulang pertanyaan yang sama."
    ]}
  ],
  contohBpsdmp: "Sebelum audit proses pelatihan, auditor membaca sasaran, risiko, evaluasi pengajar, evaluasi peserta, perubahan kurikulum, dan tindak lanjut audit sebelumnya.",
  benarKeliru: [
    { statement: "Checklist audit harus diikuti secara kaku tanpa boleh menyimpang.", answer: false, explanation: "Keliru. Checklist adalah alat bantu; auditor tetap perlu mengikuti jejak bukti yang relevan meski di luar daftar." },
    { statement: "Pendekatan cross-reference memungkinkan satu bukti diuji terhadap beberapa standar sekaligus.", answer: true, explanation: "Benar, ini mengurangi duplikasi pertanyaan dalam audit terintegrasi SMI." }
  ],
  caseId: "c7",
  refleksi: "Jika Anda akan mengaudit satu proses di unit kerja Anda minggu depan, informasi apa saja yang perlu Anda pelajari terlebih dahulu?",
  knowledgeCheck: [
    { q: "Checklist audit sebaiknya digunakan sebagai…", options: ["Daftar pertanyaan yang harus diikuti kaku", "Alat bantu yang memungkinkan auditor mengikuti jejak bukti", "Pengganti kriteria audit", "Dokumen yang tidak perlu dipersiapkan"], correct: 1, feedback: "Checklist adalah alat bantu, bukan pengganti kriteria maupun penghalang untuk mengikuti bukti baru yang muncul." },
    { q: "Sebelum audit, auditor sebaiknya mempelajari…", options: ["Hanya nama-nama pegawai di unit tersebut", "Proses, risiko, indikator, hasil audit lalu, keluhan, dan dokumen terkait", "Hanya jadwal libur unit tersebut", "Tidak perlu persiapan khusus"], correct: 1, feedback: "Persiapan yang baik mencakup pemahaman menyeluruh atas proses, risiko, dan riwayat sebelumnya." },
    { q: "Pendekatan cross-reference dalam audit SMI bertujuan untuk…", options: ["Memperbanyak jumlah wawancara", "Menguji satu bukti terhadap beberapa standar tanpa mengulang pertanyaan", "Mengabaikan persyaratan unik tiap standar", "Mempercepat audit tanpa mengumpulkan bukti"], correct: 1, feedback: "Cross-reference membuat audit terintegrasi lebih efisien tanpa mengurangi kedalaman pemeriksaan." }
  ],
  rangkuman: [
    "Persiapan yang matang membuat auditor tahu ke mana harus menelusuri bukti.",
    "Audit plan mencakup tujuan, ruang lingkup, kriteria, tim, waktu, dan metode.",
    "Checklist adalah alat bantu fleksibel, bukan daftar kaku."
  ],
  takeaway: "Persiapan yang baik adalah separuh dari keberhasilan audit."
},
{
  id: 6,
  title: "Teknik Wawancara dan Pengumpulan Bukti",
  icon: "🗣️",
  hook: "Pertanyaan yang tepat membuka pintu bukti. Pertanyaan yang menuduh justru menutupnya.",
  objectives: [
    "Menerapkan teknik wawancara efektif berbasis pertanyaan terbuka.",
    "Menjelaskan prinsip triangulasi dalam pengumpulan bukti.",
    "Mengombinasikan wawancara, observasi, dan telaah dokumen secara tepat."
  ],
  materi: [
    { heading: "Kombinasi teknik pengumpulan bukti", points: [
      "Gunakan kombinasi wawancara, observasi, telaah dokumen/rekaman, data, sampling, dan penelusuran transaksi/proses.",
      "Contoh pertanyaan efektif: Apa prosesnya? Siapa bertanggung jawab? Bagaimana kriteria ditetapkan? Tunjukkan buktinya. Apa yang terjadi jika ada penyimpangan? Bagaimana efektivitas dipantau?"
    ]},
    { heading: "Triangulasi bukti", points: [
      "Jangan mengandalkan satu pernyataan saja — cocokkan wawancara dengan rekaman, observasi, dan data.",
      "Triangulasi berarti mengonfirmasi informasi melalui lebih dari satu sumber atau metode."
    ]}
  ],
  contohBpsdmp: "Untuk memverifikasi kompetensi personel, auditor tidak cukup mendengar 'sudah lama bekerja jadi pasti kompeten' — perlu ditelusuri bukti pelatihan, asesmen, atau evaluasi kinerja yang relevan.",
  benarKeliru: [
    { statement: "Auditor cukup mengandalkan satu pernyataan auditee tanpa perlu mengonfirmasi ke sumber lain.", answer: false, explanation: "Keliru. Triangulasi diperlukan agar bukti dapat diverifikasi secara memadai." },
    { statement: "Pertanyaan terbuka dan netral menghasilkan bukti yang lebih baik daripada pertanyaan menuduh.", answer: true, explanation: "Benar, sesuai prinsip wawancara audit yang objektif." }
  ],
  caseId: "c2",
  refleksi: "Coba susun tiga pertanyaan terbuka yang dapat Anda gunakan untuk menelusuri kompetensi personel pada proses yang Anda kenal.",
  knowledgeCheck: [
    { q: "Triangulasi bukti berarti…", options: ["Melibatkan tiga auditor dalam satu audit", "Mengonfirmasi informasi melalui lebih dari satu sumber/metode", "Menghasilkan tiga ketidaksesuaian", "Audit yang berlangsung tiga hari"], correct: 1, feedback: "Triangulasi adalah konfirmasi bukti melalui berbagai sumber dan metode, bukan soal jumlah auditor atau hari." },
    { q: "Pertanyaan wawancara yang paling efektif bersifat…", options: ["Menuduh dan tertutup", "Terbuka dan netral", "Mengarahkan pada jawaban tertentu", "Hanya ya/tidak"], correct: 1, feedback: "Pertanyaan terbuka dan netral memberi ruang bagi auditee menjelaskan kondisi sebenarnya." },
    { q: "Jika auditee menyatakan 'semua sudah ditindaklanjuti' tanpa bukti, auditor sebaiknya…", options: ["Menerima pernyataan tersebut sepenuhnya", "Meminta bukti/rekaman yang dapat diverifikasi", "Mengabaikan pernyataan tersebut", "Langsung membuat ketidaksesuaian tanpa bukti"], correct: 1, feedback: "Pernyataan verbal tetap perlu didukung bukti objektif yang dapat diverifikasi." }
  ],
  rangkuman: [
    "Wawancara yang baik menggunakan pertanyaan terbuka dan netral.",
    "Triangulasi memastikan bukti diverifikasi lebih dari satu sumber.",
    "Kombinasi wawancara, observasi, dan dokumen menghasilkan bukti yang lebih kuat."
  ],
  takeaway: "Bukti yang kuat lahir dari kombinasi sumber, bukan dari satu pernyataan saja."
},
{
  id: 7,
  title: "Sampling, Audit Trail, dan Verifikasi Bukti",
  icon: "🔍",
  hook: "Auditor jarang bisa memeriksa semuanya. Yang membedakan audit yang baik adalah bagaimana ia memilih sampel dan menelusuri jejaknya.",
  objectives: [
    "Menjelaskan pertimbangan dalam menentukan sampling audit.",
    "Menjelaskan konsep audit trail dan arah penelusurannya.",
    "Menilai kecukupan bukti dari hasil sampling."
  ],
  materi: [
    { heading: "Sampling audit", points: [
      "Sampling harus mempertimbangkan risiko, volume, variasi, periode, lokasi, hasil sebelumnya, dan keterbatasan waktu.",
      "Auditor harus memahami bahwa sampling memiliki ketidakpastian — tidak menjamin representasi 100% kondisi keseluruhan."
    ]},
    { heading: "Audit trail", points: [
      "Audit trail dapat bergerak maju dari input ke output, atau mundur dari hasil/rekaman ke sumber proses.",
      "Contoh trail: pilih satu sertifikat → cek hasil belajar/kelulusan → verifikasi data peserta → bukti otorisasi → waktu penerbitan → pengendalian perubahan/koreksi."
    ]}
  ],
  contohBpsdmp: "Ketika satu dari dua puluh sertifikat ditemukan terlambat, auditor perlu menilai apakah ini cukup untuk menyimpulkan masalah sistemik, atau perlu memperluas sampling terlebih dahulu.",
  benarKeliru: [
    { statement: "Sampling audit menjamin 100% kondisi keseluruhan populasi.", answer: false, explanation: "Keliru. Sampling memiliki ketidakpastian dan perlu dipilih secara tepat berdasarkan risiko dan pertimbangan lain." },
    { statement: "Audit trail dapat bergerak dari input ke output atau sebaliknya.", answer: true, explanation: "Benar, penelusuran bisa dilakukan maju maupun mundur tergantung kebutuhan pembuktian." }
  ],
  caseId: "c1",
  refleksi: "Jika Anda menemukan 1 dari 20 sampel bermasalah, pertimbangan apa yang akan Anda gunakan untuk memutuskan apakah perlu memperluas sampling?",
  knowledgeCheck: [
    { q: "Sampling audit sebaiknya mempertimbangkan…", options: ["Hanya jumlah sampel yang banyak", "Risiko, volume, variasi, periode, dan hasil sebelumnya", "Kesukaan pribadi auditor", "Urutan abjad nama file"], correct: 1, feedback: "Sampling yang baik mempertimbangkan berbagai faktor risiko dan konteks, bukan sekadar jumlah." },
    { q: "Audit trail dapat ditelusuri…", options: ["Hanya dari input ke output", "Hanya dari output ke input", "Dari input ke output atau sebaliknya, sesuai kebutuhan", "Tidak relevan dengan audit"], correct: 2, feedback: "Audit trail fleksibel, bisa maju atau mundur sesuai kebutuhan pembuktian." },
    { q: "Jika satu dari dua puluh sampel bermasalah, auditor sebaiknya…", options: ["Langsung menyimpulkan masalah sistemik", "Mengabaikan karena hanya satu sampel", "Menilai pola dan mempertimbangkan perluasan sampling sebelum menyimpulkan", "Menghentikan audit"], correct: 2, feedback: "Perlu penilaian profesional dan kemungkinan perluasan sampling sebelum menarik kesimpulan luas." }
  ],
  rangkuman: [
    "Sampling memiliki ketidakpastian dan perlu dipilih secara cermat.",
    "Audit trail dapat ditelusuri maju atau mundur sesuai kebutuhan bukti.",
    "Satu sampel yang bermasalah belum tentu mewakili kondisi sistemik — perlu penilaian profesional."
  ],
  takeaway: "Sampel yang cermat dan trail yang runtut adalah kunci bukti yang meyakinkan."
},
{
  id: 8,
  title: "Evaluasi Bukti dan Perumusan Temuan",
  icon: "✅",
  hook: "Antara bukti dan kesimpulan ada satu langkah penting yang sering dilewati tergesa-gesa: mengevaluasi bukti secara jujur terhadap kriteria.",
  objectives: [
    "Menjelaskan hubungan antara bukti, kriteria, dan temuan audit.",
    "Membedakan kesesuaian, ketidaksesuaian, dan observasi/peluang peningkatan.",
    "Merumuskan temuan yang faktual dan tertaut pada kriteria yang sah."
  ],
  materi: [
    { heading: "Alur logika temuan", points: [
      "KRITERIA → BUKTI OBJEKTIF → GAP → TEMUAN.",
      "Bukti audit adalah informasi yang relevan terhadap kriteria dan dapat diverifikasi.",
      "Temuan audit adalah hasil evaluasi bukti terhadap kriteria — dapat menunjukkan kesesuaian atau ketidaksesuaian, dan dapat mengidentifikasi peluang peningkatan sesuai pengaturan program audit."
    ]},
    { heading: "Definisi kunci", points: [
      "Ketidaksesuaian = tidak terpenuhinya persyaratan/kriteria.",
      "Temuan ketidaksesuaian yang kuat memiliki tiga unsur: kriteria yang jelas, bukti objektif, dan pernyataan gap.",
      "Klasifikasi mayor/minor bukan sistem universal ISO 19011 — jika BPSDMP menggunakan klasifikasi, kriterianya harus ditetapkan dalam prosedur/program audit internal."
    ]},
    { heading: "Yang harus dihindari", points: [
      "Jangan menulis temuan berdasarkan asumsi, rumor, opini, atau satu sampel yang tidak cukup untuk mendukung kesimpulan yang lebih luas.",
      "Jangan pernah membuat ketidaksesuaian hanya berdasarkan opini auditor."
    ]}
  ],
  contohBpsdmp: "Kriteria menetapkan evaluasi pengajar harus ditindaklanjuti; tiga sampel evaluasi dengan kategori di bawah batas tidak memiliki bukti tindak lanjut. Pernyataan gap harus merujuk langsung ke kriteria tersebut.",
  benarKeliru: [
    { statement: "Temuan ketidaksesuaian yang kuat memuat kriteria, bukti, dan gap.", answer: true, explanation: "Benar, ketiga unsur ini membuat temuan dapat ditelusuri dan dipertanggungjawabkan." },
    { statement: "ISO 19011 menetapkan klasifikasi mayor/minor yang berlaku universal untuk semua audit internal.", answer: false, explanation: "Keliru. Klasifikasi semacam itu, jika digunakan, harus ditetapkan dalam prosedur audit internal organisasi masing-masing." }
  ],
  caseId: "c6",
  refleksi: "Ambil satu kondisi yang pernah Anda amati di tempat kerja. Coba rumuskan menjadi kerangka Kriteria–Bukti–Gap.",
  knowledgeCheck: [
    { q: "Temuan audit adalah…", options: ["Saran pribadi auditor", "Hasil evaluasi bukti terhadap kriteria", "Keluhan dari peserta", "Isi SOP"], correct: 1, feedback: "Temuan adalah hasil evaluasi bukti yang dibandingkan dengan kriteria yang berlaku." },
    { q: "Unsur temuan ketidaksesuaian yang kuat mencakup…", options: ["Kriteria, bukti, dan gap", "Hanya opini auditor", "Hanya jumlah sampel", "Nama personel yang bertanggung jawab"], correct: 0, feedback: "Ketiga unsur ini — kriteria, bukti, dan gap — membuat temuan dapat dipertanggungjawabkan." },
    { q: "Klasifikasi mayor/minor pada temuan…", options: ["Ditetapkan secara universal oleh ISO 19011", "Hanya berlaku jika ditetapkan dalam prosedur/program audit internal organisasi", "Tidak pernah boleh digunakan", "Ditentukan oleh auditee"], correct: 1, feedback: "Klasifikasi semacam itu bukan sistem universal ISO 19011; harus ditetapkan secara internal jika digunakan." }
  ],
  rangkuman: [
    "Alur logika temuan: Kriteria → Bukti → Gap → Temuan.",
    "Temuan yang kuat selalu tertaut pada kriteria yang sah, bukan opini.",
    "Klasifikasi temuan (jika ada) harus ditetapkan dalam prosedur internal, bukan asumsi universal."
  ],
  takeaway: "Temuan yang baik selalu bisa dijawab dengan pertanyaan: 'kriteria mana yang menjadi acuannya?'"
},
{
  id: 9,
  title: "Rapat Penutupan dan Laporan Audit",
  icon: "📢",
  hook: "Bagaimana temuan disampaikan sama pentingnya dengan seberapa kuat bukti di baliknya.",
  objectives: [
    "Menyusun temuan yang faktual, dapat ditelusuri, dan tidak menyerang individu.",
    "Melaksanakan rapat penutupan secara profesional.",
    "Menangani perbedaan pendapat auditee secara konstruktif."
  ],
  materi: [
    { heading: "Menulis temuan yang baik", points: [
      "Temuan harus singkat, faktual, dapat ditelusuri, tidak menyerang individu, dan tidak memasukkan solusi auditor sebagai persyaratan.",
      "Struktur: Kriteria → Bukti → Gap. Hindari kalimat 'seharusnya menurut auditor'.",
      "Contoh buruk: 'Petugas kurang teliti.' Contoh lebih baik: menuliskan kondisi dan bukti proses yang tidak memenuhi kriteria tanpa menyalahkan individu."
    ]},
    { heading: "Rapat penutupan (closing meeting)", points: [
      "Menyampaikan kesimpulan dan temuan secara jelas, memastikan pemahaman, menjelaskan proses tindak lanjut, dan mencatat perbedaan pendapat yang belum terselesaikan bila ada.",
      "Auditor tidak perlu berdebat untuk 'menang' — fokus tetap pada bukti dan kriteria."
    ]}
  ],
  contohBpsdmp: "Rapat pembukaan yang baik menyampaikan: 'Audit ini bertujuan menilai kesesuaian dan efektivitas proses. Kami akan menggunakan sampling; mohon dukungan akses terhadap personel dan bukti yang relevan.' Prinsip yang sama berlaku pula pada penyampaian di rapat penutupan.",
  benarKeliru: [
    { statement: "Temuan sebaiknya menyebut nama petugas yang dianggap salah.", answer: false, explanation: "Keliru. Temuan fokus pada proses dan kriteria, bukan menyalahkan individu secara personal." },
    { statement: "Rapat penutupan bertujuan menyampaikan kesimpulan, temuan, dan proses tindak lanjut secara jelas.", answer: true, explanation: "Benar, ini adalah fungsi utama rapat penutupan." }
  ],
  caseId: "c9",
  refleksi: "Bagaimana Anda akan menjelaskan sebuah temuan ketidaksesuaian kepada auditee yang tampak kecewa, tanpa membuatnya merasa disalahkan secara personal?",
  knowledgeCheck: [
    { q: "Struktur penulisan temuan yang dianjurkan adalah…", options: ["Opini → Saran → Sanksi", "Kriteria → Bukti → Gap", "Nama petugas → Kesalahan → Hukuman", "Kesimpulan tanpa bukti"], correct: 1, feedback: "Struktur Kriteria–Bukti–Gap membuat temuan faktual dan dapat ditelusuri." },
    { q: "Rapat penutupan digunakan untuk…", options: ["Menyampaikan kesimpulan dan temuan secara jelas", "Menentukan sanksi bagi auditee", "Mengganti kriteria audit", "Menutup seluruh proses SMI"], correct: 0, feedback: "Rapat penutupan menyampaikan kesimpulan, temuan, dan proses tindak lanjut, bukan menjatuhkan sanksi." },
    { q: "Jika auditee tidak setuju dengan temuan, sikap auditor yang tepat adalah…", options: ["Berdebat untuk mempertahankan pendapat", "Tetap tenang, menjelaskan kriteria dan bukti, serta memberi ruang klarifikasi", "Langsung membatalkan temuan", "Mengabaikan tanggapan auditee"], correct: 1, feedback: "Auditor tetap profesional, menjelaskan dasar temuan, dan terbuka terhadap klarifikasi berbasis bukti." }
  ],
  rangkuman: [
    "Temuan yang baik faktual, dapat ditelusuri, dan tidak menyerang individu.",
    "Rapat penutupan menyampaikan kesimpulan secara profesional.",
    "Perbedaan pendapat ditangani dengan tenang, berbasis kriteria dan bukti."
  ],
  takeaway: "Cara menyampaikan temuan menentukan apakah audit dianggap membangun atau mengintimidasi."
},
{
  id: 10,
  title: "Tindak Lanjut dan Verifikasi Efektivitas",
  icon: "🔄",
  hook: "Menutup temuan bukan soal mencentang kotak 'sudah selesai' — melainkan memastikan masalahnya benar-benar tidak berulang.",
  objectives: [
    "Menjelaskan isi laporan audit yang memadai.",
    "Membedakan koreksi dan tindakan korektif.",
    "Menilai kecukupan verifikasi efektivitas tindak lanjut."
  ],
  materi: [
    { heading: "Laporan audit", points: [
      "Laporan memuat informasi yang diperlukan sesuai program: tujuan, ruang lingkup, kriteria, tim, tanggal/lokasi, metode, ringkasan proses, temuan, kesimpulan, dan batasan signifikan."
    ]},
    { heading: "Koreksi vs tindakan korektif", points: [
      "Koreksi = tindakan memperbaiki kondisi yang ditemukan.",
      "Tindakan korektif = tindakan menghilangkan penyebab ketidaksesuaian agar tidak berulang.",
      "Contoh: sertifikat salah nama → koreksi adalah memperbaiki sertifikat tersebut; tindakan korektif adalah memperbaiki sumber data/proses verifikasi agar tidak berulang."
    ]},
    { heading: "Verifikasi efektivitas", points: [
      "Verifikasi tindak lanjut bukan sekadar mengecek dokumen dibuat — perlu dilihat apakah tindakan diterapkan dan efektif mencegah keberulangan.",
      "Status tindak lanjut menjadi masukan bagi program audit dan Tinjauan Manajemen."
    ]}
  ],
  contohBpsdmp: "Tindakan 'sosialisasi ulang' belum otomatis efektif — perlu dicek apakah penyebab telah ditangani dan kejadian serupa berkurang/tidak berulang pada periode berikutnya.",
  benarKeliru: [
    { statement: "Verifikasi efektivitas tindakan korektif cukup dengan memastikan dokumen tindak lanjut telah dibuat.", answer: false, explanation: "Keliru. Verifikasi perlu menilai penerapan dan efektivitas, bukan sekadar keberadaan dokumen." },
    { statement: "Tindakan korektif bertujuan menghilangkan penyebab ketidaksesuaian agar tidak berulang.", answer: true, explanation: "Benar, ini yang membedakannya dari koreksi semata." }
  ],
  caseId: "c8",
  refleksi: "Ingat satu masalah berulang yang pernah Anda temui di tempat kerja. Menurut Anda, apakah penanganannya saat itu koreksi atau tindakan korektif?",
  knowledgeCheck: [
    { q: "Koreksi berbeda dari tindakan korektif karena…", options: ["Koreksi memperbaiki kondisi yang ditemukan, tindakan korektif menghilangkan penyebabnya agar tidak berulang", "Keduanya adalah istilah yang sama", "Koreksi hanya dilakukan oleh auditor", "Tindakan korektif tidak memerlukan analisis"], correct: 0, feedback: "Koreksi menangani gejala/kondisi; tindakan korektif menangani akar penyebab." },
    { q: "Verifikasi efektivitas tindakan korektif sebaiknya menilai…", options: ["Dokumen dibuat saja", "Tanda tangan persetujuan saja", "Implementasi dan efektivitas tindakan", "Jumlah rapat yang dilakukan"], correct: 2, feedback: "Verifikasi yang memadai menilai apakah tindakan benar-benar diterapkan dan efektif." },
    { q: "Auditor harus menentukan solusi teknis bagi auditee.", options: ["Benar", "Salah"], correct: 1, feedback: "Salah. Auditor melaporkan kondisi berbasis bukti; solusi teknis adalah tanggung jawab pemilik proses." }
  ],
  rangkuman: [
    "Laporan audit memuat informasi lengkap sesuai program audit.",
    "Koreksi menangani kondisi; tindakan korektif menangani penyebab agar tidak berulang.",
    "Verifikasi efektivitas menilai penerapan nyata, bukan sekadar dokumen."
  ],
  takeaway: "Temuan yang benar-benar selesai adalah temuan yang terbukti tidak berulang, bukan yang sekadar tercatat 'closed'."
},
{
  id: 11,
  title: "Audit Internal Terintegrasi ISO 9001, ISO 37001, dan ISO 21001",
  icon: "🧩",
  hook: "Satu proses, tiga sudut pandang kriteria — inilah keunggulan audit berbasis proses dalam SMI BPSDMP.",
  objectives: [
    "Menjelaskan prinsip audit berbasis proses pada SMI BPSDMP.",
    "Mengidentifikasi aspek ISO 9001, ISO 37001, dan ISO 21001 dalam satu proses yang sama.",
    "Menjaga persyaratan unik tiap standar dalam audit terintegrasi."
  ],
  materi: [
    { heading: "Audit berbasis proses", points: [
      "Audit proses menilai tujuan, input, aktivitas, output, tanggung jawab, sumber daya, risiko, pengendalian, indikator, dokumen, interaksi, dan peningkatan."
    ]},
    { heading: "Apa yang dilihat pada masing-masing standar", points: [
      "ISO 9001: konsistensi mutu, persyaratan layanan, kepuasan, risiko, proses, dan peningkatan.",
      "ISO 37001: risiko penyuapan, due diligence, konflik kepentingan, kontrol keuangan/nonkeuangan, pelaporan, investigasi, FKAP, dan budaya anti penyuapan.",
      "ISO 21001: kebutuhan pembelajar, desain pembelajaran, aksesibilitas, kompetensi pengajar, asesmen, hasil belajar, umpan balik, dan peningkatan."
    ]},
    { heading: "Prinsip penting", points: [
      "Integrated audit mengurangi duplikasi wawancara/pemeriksaan, tetapi auditor tidak boleh kehilangan persyaratan unik tiap standar."
    ]}
  ],
  contohBpsdmp: "Pemilihan narasumber pelatihan dapat diuji dari sisi mutu/kompetensi (ISO 9001/21001), konflik kepentingan/due diligence (ISO 37001), dan evaluasi hasil pembelajaran (ISO 21001) — dari satu rangkaian bukti yang sama.",
  benarKeliru: [
    { statement: "Audit terintegrasi berarti persyaratan unik tiap standar boleh diabaikan demi efisiensi.", answer: false, explanation: "Keliru. Efisiensi dicapai lewat pengurangan duplikasi, bukan dengan mengabaikan persyaratan unik masing-masing standar." },
    { statement: "Satu proses dapat diuji terhadap kriteria ISO 9001, ISO 37001, dan ISO 21001 sekaligus melalui pendekatan berbasis proses.", answer: true, explanation: "Benar, inilah prinsip utama audit terintegrasi SMI BPSDMP." }
  ],
  caseId: null,
  refleksi: "Pilih satu proses di BPSDMP yang Anda kenal. Coba identifikasi aspek ISO 9001, ISO 37001, dan ISO 21001 yang relevan pada proses tersebut.",
  knowledgeCheck: [
    { q: "Pada audit terintegrasi, aspek ISO 37001 yang ditelusuri antara lain…", options: ["Hasil belajar peserta", "Risiko penyuapan, due diligence, dan konflik kepentingan", "Desain kurikulum", "Kepuasan pelanggan semata"], correct: 1, feedback: "ISO 37001 berfokus pada risiko penyuapan, due diligence, konflik kepentingan, dan pengendalian terkait." },
    { q: "Audit terintegrasi bertujuan…", options: ["Mengabaikan persyaratan unik tiap standar demi kecepatan", "Menilai satu proses terhadap beberapa kriteria standar sekaligus tanpa kehilangan persyaratan unik", "Mengaudit hanya satu standar saja", "Menghilangkan kebutuhan sampling"], correct: 1, feedback: "Audit terintegrasi mengurangi duplikasi namun tetap menjaga kedalaman pada persyaratan unik tiap standar." },
    { q: "Aspek ISO 21001 yang relevan diaudit pada proses pelatihan antara lain…", options: ["Kontrol keuangan", "Kebutuhan pembelajar, aksesibilitas, dan hasil belajar", "Due diligence mitra", "Sertifikasi produk"], correct: 1, feedback: "ISO 21001 berfokus pada kebutuhan pembelajar, aksesibilitas, desain pembelajaran, dan hasil belajar." }
  ],
  rangkuman: [
    "Audit berbasis proses menilai satu proses secara menyeluruh: input, aktivitas, output, risiko, dan pengendalian.",
    "Ketiga standar memiliki fokus berbeda namun dapat diuji dalam satu audit yang sama.",
    "Efisiensi audit terintegrasi tidak boleh mengorbankan kedalaman pemeriksaan pada persyaratan unik tiap standar."
  ],
  takeaway: "Audit terintegrasi yang baik melihat satu proses secara utuh, dari tiga sudut pandang yang saling melengkapi."
},
{
  id: 12,
  title: "Simulasi Audit Internal SMI BPSDMP",
  icon: "🎮",
  hook: "Saatnya mempraktikkan semua yang telah dipelajari. Anda akan berperan sebagai auditor dalam audit terintegrasi atas proses Penyelenggaraan Pelatihan BPSDMP.",
  objectives: [
    "Menerapkan seluruh tahapan audit — dari kriteria hingga tindak lanjut — dalam satu simulasi kasus terintegrasi.",
    "Mempraktikkan pengambilan keputusan auditor pada situasi kerja nyata BPSDMP.",
    "Merumuskan temuan lintas standar (ISO 9001, ISO 37001, ISO 21001) pada satu proses yang sama."
  ],
  materi: [
    { heading: "Simulasi audit terintegrasi", points: [
      "Simulasi ini menggabungkan seluruh konsep dari Modul 1–11: prinsip audit, perencanaan, teknik pengumpulan bukti, evaluasi, hingga perumusan temuan — diterapkan pada satu proses BPSDMP yang kompleks dan realistis.",
      "Peserta akan berperan sebagai auditor yang menelusuri proses Penyelenggaraan Pelatihan BPSDMP dari tiga sudut pandang standar sekaligus."
    ]}
  ],
  contohBpsdmp: "Simulasi ini menggunakan proses nyata BPSDMP: Penyelenggaraan Pelatihan, mulai dari perencanaan program hingga evaluasi hasil belajar peserta.",
  benarKeliru: [
    { statement: "Simulasi ini bertujuan menguji hafalan klausul ISO semata.", answer: false, explanation: "Keliru. Simulasi ini menguji penerapan penalaran audit: analisis bukti, keputusan auditor, dan perumusan temuan." },
    { statement: "Simulasi ini menggabungkan aspek ISO 9001, ISO 37001, dan ISO 21001 dalam satu proses yang sama.", answer: true, explanation: "Benar, sesuai prinsip audit terintegrasi berbasis proses." }
  ],
  caseId: "c10",
  refleksi: "Setelah menyelesaikan simulasi ini, perilaku auditor apa yang paling ingin Anda terapkan dalam audit internal SMI BPSDMP yang sesungguhnya?",
  knowledgeCheck: [
    { q: "Simulasi Modul 12 menggabungkan proses audit terhadap standar apa saja?", options: ["Hanya ISO 9001", "ISO 9001, ISO 37001, dan ISO 21001", "Hanya ISO 37001 dan ISO 21001", "Tidak terkait standar manapun"], correct: 1, feedback: "Simulasi ini adalah audit terintegrasi terhadap ketiga standar dalam SMI BPSDMP." },
    { q: "Fokus utama simulasi audit ini adalah…", options: ["Menghafal nomor klausul", "Penalaran audit: analisis bukti, keputusan, dan perumusan temuan", "Menentukan sanksi bagi auditee", "Menilai kinerja individu pegawai"], correct: 1, feedback: "Simulasi menekankan kemampuan analisis dan pengambilan keputusan auditor berbasis bukti." },
    { q: "Proses yang digunakan sebagai objek simulasi adalah…", options: ["Pengadaan barang", "Penyelenggaraan Pelatihan BPSDMP", "Pengelolaan gaji pegawai", "Pemeliharaan gedung"], correct: 1, feedback: "Simulasi menggunakan proses Penyelenggaraan Pelatihan BPSDMP sebagai objek audit terintegrasi." }
  ],
  rangkuman: [
    "Simulasi ini merangkum seluruh keterampilan audit yang dipelajari pada Modul 1–11.",
    "Audit terintegrasi diterapkan pada satu proses nyata BPSDMP: Penyelenggaraan Pelatihan.",
    "Kompetensi auditor diukur dari kemampuan analisis bukti dan perumusan temuan, bukan hafalan."
  ],
  takeaway: "Auditor yang baik lahir dari latihan bernalar dengan bukti — bukan dari menghafal klausul."
}
];

/* ---------------------------------------------------------------------
   BANK SOAL UJIAN AKHIR — minimal 60 soal (disediakan 80 untuk
   randomisasi yang lebih baik). Komposisi: ±30% konsep, ±70%
   penerapan/analisis kasus. Setiap soal: satu jawaban terbaik.
   tipe: 'konsep' | 'aplikasi'
   --------------------------------------------------------------------- */
const QUESTION_BANK = [
  // ---- Konsep dasar & ISO 19011 (berbasis bank sumber, dipertahankan) ----
  { modul: 2, tipe: "konsep", q: "ISO 19011 memberikan…", options: ["Persyaratan sertifikasi", "Pedoman audit sistem manajemen", "Persyaratan mutu produk", "Sanksi audit"], correct: 1, explanation: "ISO 19011 adalah pedoman (guidelines) untuk audit sistem manajemen." },
  { modul: 2, tipe: "konsep", q: "Per Agustus 2026, edisi ISO 19011 yang berlaku adalah…", options: ["2011", "2018", "2026", "2025"], correct: 2, explanation: "Edisi 2018 telah ditarik dan digantikan ISO 19011:2026." },
  { modul: 1, tipe: "konsep", q: "Audit internal bertujuan mencari orang yang salah.", options: ["Benar", "Salah"], correct: 1, explanation: "Audit menilai sistem dan proses berbasis bukti, bukan mencari kesalahan individu." },
  { modul: 8, tipe: "konsep", q: "Kesimpulan audit harus didasarkan pada…", options: ["Pendapat auditor", "Rumor", "Bukti yang relevan dan dapat diverifikasi", "Kebiasaan"], correct: 2, explanation: "Pendekatan berbasis bukti adalah salah satu dari delapan prinsip audit." },
  { modul: 2, tipe: "konsep", q: "Independensi auditor berarti…", options: ["Auditor tidak boleh berkomunikasi", "Menjaga ketidakberpihakan dan bebas konflik sejauh memungkinkan", "Auditor harus berasal dari luar organisasi", "Auditor tidak perlu kompeten"], correct: 1, explanation: "Independensi adalah menjaga ketidakberpihakan dan bebas dari konflik kepentingan sejauh memungkinkan." },
  { modul: 3, tipe: "konsep", q: "Program audit sama dengan jadwal audit.", options: ["Benar", "Salah"], correct: 1, explanation: "Program audit mencakup tujuan, risiko, cakupan, sumber daya, dan pemantauan — bukan sekadar jadwal." },
  { modul: 3, tipe: "aplikasi", q: "Prioritas program audit dapat mempertimbangkan…", options: ["Risiko", "Perubahan", "Hasil audit sebelumnya", "Semua benar"], correct: 3, explanation: "Prioritas program audit mempertimbangkan berbagai faktor risiko dan konteks secara bersamaan." },
  { modul: 4, tipe: "konsep", q: "Kriteria audit adalah…", options: ["Referensi persyaratan untuk membandingkan bukti", "Pendapat auditor", "Hasil wawancara", "Temuan"], correct: 0, explanation: "Kriteria audit adalah seperangkat persyaratan yang sah untuk membandingkan bukti." },
  { modul: 4, tipe: "aplikasi", q: "Auditor boleh membuat ketidaksesuaian karena praktik auditee berbeda dari preferensi pribadi auditor.", options: ["Benar", "Salah"], correct: 1, explanation: "Tanpa kriteria yang dilanggar, perbedaan praktik bukan dasar ketidaksesuaian." },
  { modul: 5, tipe: "konsep", q: "Checklist audit sebaiknya…", options: ["Diikuti kaku", "Digunakan sebagai alat bantu dan dapat mengikuti jejak bukti", "Menggantikan kriteria", "Tidak perlu disiapkan"], correct: 1, explanation: "Checklist adalah alat bantu, bukan pengganti kriteria atau daftar kaku." },
  { modul: 5, tipe: "konsep", q: "Rapat pembukaan digunakan untuk…", options: ["Konfirmasi tujuan", "Konfirmasi ruang lingkup/metode", "Komunikasi pengaturan audit", "Semua benar"], correct: 3, explanation: "Rapat pembukaan mencakup penyamaan pemahaman atas tujuan, ruang lingkup, metode, dan pengaturan lain." },
  { modul: 6, tipe: "konsep", q: "Triangulasi bukti berarti…", options: ["Tiga auditor dalam satu tim", "Tiga ketidaksesuaian", "Mengonfirmasi informasi melalui lebih dari satu sumber/metode", "Audit yang berlangsung tiga hari"], correct: 2, explanation: "Triangulasi adalah konfirmasi bukti melalui berbagai sumber dan metode." },
  { modul: 7, tipe: "konsep", q: "Sampling audit…", options: ["Menjamin 100% kondisi keseluruhan", "Memiliki ketidakpastian dan harus dipilih secara tepat", "Tidak perlu mempertimbangkan risiko", "Harus selalu acak sepenuhnya"], correct: 1, explanation: "Sampling memiliki ketidakpastian dan perlu mempertimbangkan berbagai faktor secara tepat." },
  { modul: 7, tipe: "konsep", q: "Audit trail dapat bergerak dari input ke output atau sebaliknya.", options: ["Benar", "Salah"], correct: 0, explanation: "Audit trail bersifat fleksibel — bisa ditelusuri maju atau mundur." },
  { modul: 11, tipe: "konsep", q: "Integrated audit berarti persyaratan unik tiap standar boleh diabaikan.", options: ["Benar", "Salah"], correct: 1, explanation: "Efisiensi audit terintegrasi tidak boleh mengorbankan persyaratan unik tiap standar." },
  { modul: 8, tipe: "konsep", q: "Bukti audit harus…", options: ["Banyak jumlahnya", "Rahasia semata", "Relevan dan dapat diverifikasi", "Selalu berbentuk tertulis"], correct: 2, explanation: "Bukti audit adalah informasi yang relevan terhadap kriteria dan dapat diverifikasi." },
  { modul: 8, tipe: "konsep", q: "Temuan audit adalah…", options: ["Saran auditor", "Hasil evaluasi bukti terhadap kriteria", "Keluhan", "SOP"], correct: 1, explanation: "Temuan audit adalah hasil evaluasi bukti terhadap kriteria yang berlaku." },
  { modul: 8, tipe: "konsep", q: "Ketidaksesuaian (NC) yang kuat memuat…", options: ["Kriteria", "Bukti", "Gap", "Semua benar"], correct: 3, explanation: "Temuan NC yang kuat memuat ketiga unsur tersebut secara bersamaan." },
  { modul: 8, tipe: "konsep", q: "ISO 19011 menetapkan klasifikasi mayor/minor universal untuk semua audit internal.", options: ["Benar", "Salah"], correct: 1, explanation: "Klasifikasi semacam itu harus ditetapkan dalam prosedur audit internal organisasi jika digunakan." },
  { modul: 9, tipe: "aplikasi", q: "Temuan sebaiknya menyebut nama petugas yang dianggap salah.", options: ["Benar", "Salah"], correct: 1, explanation: "Temuan fokus pada proses dan kriteria, bukan menyalahkan individu." },
  { modul: 9, tipe: "konsep", q: "Rapat penutupan bertujuan…", options: ["Menyampaikan temuan", "Menyampaikan kesimpulan", "Menjelaskan tindak lanjut", "Semua benar"], correct: 3, explanation: "Rapat penutupan mencakup ketiga hal tersebut secara bersamaan." },
  { modul: 9, tipe: "aplikasi", q: "Auditor harus menentukan solusi teknis untuk auditee.", options: ["Benar", "Salah"], correct: 1, explanation: "Auditor melaporkan kondisi berbasis bukti; solusi teknis adalah tanggung jawab pemilik proses." },
  { modul: 10, tipe: "konsep", q: "Verifikasi tindakan korektif sebaiknya menilai…", options: ["Dokumen dibuat saja", "Tanda tangan saja", "Implementasi dan efektivitas", "Jumlah rapat"], correct: 2, explanation: "Verifikasi yang memadai menilai penerapan nyata dan efektivitas, bukan sekadar dokumen." },
  { modul: 12, tipe: "konsep", q: "Audit remote…", options: ["Selalu lebih baik dari audit tatap muka", "Dipilih berdasarkan tujuan, risiko, teknologi, akses, dan reliabilitas bukti", "Tidak boleh dilakukan", "Tidak memerlukan kompetensi khusus"], correct: 1, explanation: "Pemilihan metode remote/hybrid harus mempertimbangkan berbagai faktor relevan." },
  { modul: 2, tipe: "konsep", q: "ISO 19011:2026 memperluas panduan mengenai…", options: ["Remote auditing dan virtual locations", "Sertifikasi produk", "Perpajakan", "Akreditasi sekolah"], correct: 0, explanation: "Edisi 2026 memperkuat panduan audit jarak jauh dan lokasi virtual." },
  { modul: 12, tipe: "konsep", q: "Kompetensi auditor hanya ditentukan oleh sertifikat pelatihan.", options: ["Benar", "Salah"], correct: 1, explanation: "Kompetensi dievaluasi melalui kombinasi pendidikan, pelatihan, pengalaman, observasi, dan pengembangan berkelanjutan." },
  { modul: 12, tipe: "konsep", q: "Ketua tim audit memerlukan…", options: ["Kompetensi audit", "Kepemimpinan tim", "Kemampuan mengelola komunikasi/konflik", "Semua benar"], correct: 3, explanation: "Ketua tim memerlukan kompetensi tambahan di luar kompetensi audit dasar." },
  { modul: 2, tipe: "konsep", q: "Kerahasiaan berarti auditor…", options: ["Tidak boleh membuat laporan", "Menyembunyikan ketidaksesuaian", "Melindungi informasi dan tidak menyalahgunakannya", "Tidak boleh melakukan sampling"], correct: 2, explanation: "Kerahasiaan adalah melindungi informasi audit, bukan menyembunyikan temuan." },
  { modul: 3, tipe: "konsep", q: "Pendekatan berbasis risiko diterapkan…", options: ["Pada program audit", "Pada perencanaan audit", "Pada pelaksanaan/sampling", "Semua benar"], correct: 3, explanation: "Pendekatan berbasis risiko berlaku pada seluruh tahap: program, perencanaan, dan pelaksanaan." },
  { modul: 1, tipe: "konsep", q: "Audit internal yang efektif seharusnya…", options: ["Memberi informasi untuk perbaikan", "Objektif", "Berbasis bukti", "Semua benar"], correct: 3, explanation: "Audit yang efektif memenuhi semua karakteristik tersebut secara bersamaan." },

  // ---- Aplikasi/analisis kasus tambahan (memperluas bank hingga ≥60 soal) ----
  { modul: 1, tipe: "aplikasi", q: "Saat mengaudit keterlambatan sertifikat, langkah yang paling tepat adalah…", options: ["Berhenti setelah mengetahui jumlah yang terlambat", "Menelusuri persyaratan, alur verifikasi, sumber data, risiko, kontrol, dan tindak lanjut", "Langsung menyalahkan petugas penerbit", "Mengabaikan karena bukan area prioritas"], correct: 1, explanation: "Audit yang baik menelusuri akar proses, bukan berhenti pada angka keterlambatan semata." },
  { modul: 1, tipe: "aplikasi", q: "Auditor menemukan proses yang berjalan baik tanpa ketidaksesuaian. Sikap yang tepat adalah…", options: ["Tetap mencari-cari kesalahan agar ada temuan", "Melaporkan kesesuaian sebagaimana bukti menunjukkan", "Membuat temuan minor secara mengada-ada", "Mengulangi audit di hari lain agar ditemukan masalah"], correct: 1, explanation: "Audit melaporkan kondisi apa adanya berdasarkan bukti — kesesuaian juga merupakan hasil audit yang sah." },
  { modul: 2, tipe: "aplikasi", q: "Auditor yang enam bulan lalu mengelola langsung proses yang akan diaudit sebaiknya…", options: ["Tetap ditugaskan tanpa pertimbangan khusus", "Independensinya dinilai dan diatur, misalnya digantikan auditor lain untuk area tersebut", "Otomatis dikeluarkan dari tim audit selamanya", "Diabaikan karena tidak relevan"], correct: 1, explanation: "Situasi ini berpotensi mengganggu independensi dan perlu dinilai serta diatur secara sadar." },
  { modul: 2, tipe: "aplikasi", q: "Pertanyaan wawancara audit yang paling sesuai prinsip objektivitas adalah…", options: ["\"Kenapa Anda selalu ceroboh dalam proses ini?\"", "\"Bisa jelaskan bagaimana proses ini dilaksanakan dari awal sampai akhir?\"", "\"Anda pasti sengaja melewatkan langkah ini, ya?\"", "\"Kenapa unit Anda selalu bermasalah?\""], correct: 1, explanation: "Pertanyaan terbuka dan netral menghasilkan bukti yang lebih baik dibanding pertanyaan menuduh." },
  { modul: 3, tipe: "aplikasi", q: "Proses pengadaan, sertifikasi, dan pengelolaan data di BPSDMP cenderung menjadi prioritas audit lebih tinggi karena…", options: ["Prosesnya melibatkan banyak dokumen", "Tingkat risikonya relatif lebih tinggi terhadap mutu, integritas, dan hasil pembelajaran", "Prosesnya paling sering dikeluhkan pegawai", "Prosesnya paling mudah diaudit"], correct: 1, explanation: "Prioritas audit berbasis risiko mempertimbangkan dampak dan tingkat risiko proses tersebut." },
  { modul: 3, tipe: "aplikasi", q: "Sebuah proses berkinerja stabil dan berisiko rendah selama tiga tahun terakhir. Pendekatan berbasis risiko menyarankan…", options: ["Mengaudit proses tersebut lebih sering daripada proses berisiko tinggi", "Frekuensi audit dapat disesuaikan menjadi lebih jarang dibanding proses berisiko tinggi", "Proses tersebut tidak perlu diaudit sama sekali selamanya", "Semua proses harus diaudit dengan frekuensi yang sama tanpa mempertimbangkan risiko"], correct: 1, explanation: "Pendekatan berbasis risiko memungkinkan penyesuaian frekuensi audit sesuai tingkat risiko dan kinerja historis." },
  { modul: 4, tipe: "aplikasi", q: "Seorang auditor menganggap suatu praktik auditee 'kurang ideal' meskipun tidak melanggar kriteria apa pun. Tindakan yang tepat adalah…", options: ["Tetap mencatatnya sebagai ketidaksesuaian", "Tidak mencatatnya sebagai ketidaksesuaian karena tidak ada kriteria yang dilanggar", "Meminta auditee mengikuti pendapat pribadi auditor", "Melaporkannya sebagai temuan mayor"], correct: 1, explanation: "Tanpa pelanggaran terhadap kriteria yang sah, tidak ada dasar objektif untuk ketidaksesuaian." },
  { modul: 4, tipe: "aplikasi", q: "Kriteria yang sah untuk audit proses pemilihan narasumber pelatihan BPSDMP dapat mencakup…", options: ["Selera pribadi auditor terhadap narasumber tertentu", "Kebijakan due diligence/konflik kepentingan dan standar kompetensi narasumber yang berlaku", "Popularitas narasumber di media sosial", "Jumlah pengikut media sosial narasumber"], correct: 1, explanation: "Kriteria audit harus berasal dari persyaratan sah seperti kebijakan dan standar yang ditetapkan organisasi." },
  { modul: 5, tipe: "aplikasi", q: "Sebelum mengaudit proses pelatihan, auditor sebaiknya mempelajari…", options: ["Hanya nama-nama peserta pelatihan", "Sasaran, risiko, evaluasi pengajar, evaluasi peserta, perubahan kurikulum, dan tindak lanjut audit sebelumnya", "Hanya jadwal libur nasional", "Tidak perlu persiapan apa pun"], correct: 1, explanation: "Persiapan yang memadai mencakup pemahaman menyeluruh atas konteks proses yang akan diaudit." },
  { modul: 5, tipe: "aplikasi", q: "Ketika di lapangan auditor menemukan bukti baru yang relevan namun berada di luar checklist yang disiapkan, sikap yang tepat adalah…", options: ["Mengabaikannya karena tidak tercantum dalam checklist", "Menelusuri bukti tersebut karena checklist adalah alat bantu, bukan pembatas kaku", "Menghentikan audit sampai checklist direvisi terlebih dahulu", "Mencatatnya tanpa menelusuri lebih lanjut"], correct: 1, explanation: "Checklist adalah alat bantu; auditor tetap perlu mengikuti jejak bukti yang relevan." },
  { modul: 6, tipe: "aplikasi", q: "Auditee menyatakan 'semua evaluasi sudah ditindaklanjuti' tanpa menunjukkan bukti. Langkah tepat auditor adalah…", options: ["Menerima pernyataan tersebut sepenuhnya", "Meminta bukti/rekaman yang dapat diverifikasi untuk mendukung pernyataan tersebut", "Langsung menuliskan ketidaksesuaian tanpa memeriksa bukti", "Mengabaikan area tersebut"], correct: 1, explanation: "Pernyataan verbal tetap memerlukan dukungan bukti objektif yang dapat diverifikasi (triangulasi)." },
  { modul: 6, tipe: "aplikasi", q: "Kombinasi teknik pengumpulan bukti yang paling tepat untuk memverifikasi kompetensi personel adalah…", options: ["Hanya mendengarkan pernyataan atasan personel tersebut", "Menggabungkan wawancara, telaah rekaman pelatihan/asesmen, dan observasi bila relevan", "Hanya melihat lama masa kerja personel", "Cukup memercayai kesan pribadi auditor terhadap personel tersebut"], correct: 1, explanation: "Kombinasi berbagai teknik menghasilkan bukti yang lebih kuat dan dapat diverifikasi." },
  { modul: 7, tipe: "aplikasi", q: "Ditemukan 1 dari 20 sampel sertifikat terlambat diterbitkan. Langkah yang tepat sebelum menyimpulkan adalah…", options: ["Langsung menyimpulkan ada masalah sistemik", "Menilai pola kejadian dan mempertimbangkan perluasan sampling bila diperlukan", "Mengabaikan karena proporsinya kecil", "Menghentikan seluruh audit"], correct: 1, explanation: "Satu sampel belum tentu mewakili kondisi sistemik; diperlukan penilaian profesional lebih lanjut." },
  { modul: 7, tipe: "aplikasi", q: "Audit trail untuk memverifikasi penerbitan sertifikat yang tepat adalah…", options: ["Hanya melihat sertifikat akhir tanpa menelusuri sumber datanya", "Menelusuri dari hasil belajar/kelulusan, verifikasi data peserta, otorisasi, hingga waktu penerbitan", "Hanya bertanya kepada satu petugas tanpa memeriksa rekaman", "Menelusuri anggaran pelatihan semata"], correct: 1, explanation: "Audit trail yang baik menelusuri keterkaitan bukti sepanjang proses, dari sumber hingga hasil akhir." },
  { modul: 7, tipe: "aplikasi", q: "Auditor memutuskan memperluas sampling ketika…", options: ["Ditemukan pola yang berpotensi sistemik pada sampel awal", "Auditee meminta audit segera selesai", "Waktu audit masih banyak tersisa tanpa alasan lain", "Auditor merasa bosan dengan sampel yang ada"], correct: 0, explanation: "Perluasan sampling dilakukan berdasarkan pertimbangan risiko dan pola yang ditemukan, bukan alasan lain." },
  { modul: 8, tipe: "aplikasi", q: "Kriteria menetapkan evaluasi pengajar harus ditindaklanjuti. Tiga sampel evaluasi kategori rendah tidak memiliki bukti tindak lanjut. Pernyataan gap yang tepat adalah…", options: ["\"Pengajar tersebut tidak kompeten.\"", "\"Bukti tindak lanjut atas evaluasi pengajar berkategori rendah belum ditemukan sesuai kriteria yang mewajibkan tindak lanjut.\"", "\"Petugas evaluasi ceroboh.\"", "\"Tidak ada masalah karena hanya tiga sampel.\""], correct: 1, explanation: "Pernyataan gap yang baik merujuk langsung ke kriteria dan bukti, tanpa menyalahkan individu." },
  { modul: 8, tipe: "aplikasi", q: "Seorang auditor menuliskan temuan berdasarkan rumor yang didengar dari satu pegawai tanpa verifikasi lebih lanjut. Tindakan ini…", options: ["Diperbolehkan karena sumbernya pegawai internal", "Tidak tepat karena temuan harus berbasis bukti yang dapat diverifikasi, bukan rumor", "Diperbolehkan jika auditor yakin rumor tersebut benar", "Diperbolehkan asal dicantumkan sebagai catatan tambahan"], correct: 1, explanation: "Temuan tidak boleh didasarkan pada rumor atau asumsi yang tidak dapat diverifikasi." },
  { modul: 9, tipe: "aplikasi", q: "Contoh kalimat temuan yang tepat menurut prinsip audit adalah…", options: ["\"Petugas kurang teliti dalam bekerja.\"", "\"Dari sampel yang diperiksa, proses verifikasi data belum sepenuhnya memenuhi kriteria SOP yang berlaku.\"", "\"Unit ini selalu bermasalah setiap tahun.\"", "\"Pegawai X harus dikenai sanksi.\""], correct: 1, explanation: "Temuan yang baik fokus pada proses dan kriteria, bukan menyalahkan individu." },
  { modul: 9, tipe: "aplikasi", q: "Pada rapat penutupan, auditee menunjukkan bukti tambahan yang relevan dan valid untuk membantah temuan. Sikap auditor yang tepat adalah…", options: ["Mengabaikan bukti tersebut karena rapat sudah berjalan", "Mengevaluasi ulang bukti tambahan tersebut secara objektif", "Tetap mempertahankan temuan tanpa meninjau bukti baru", "Membatalkan seluruh laporan audit"], correct: 1, explanation: "Auditor tetap harus objektif dan mengevaluasi bukti baru yang relevan dan valid." },
  { modul: 10, tipe: "aplikasi", q: "Audit sebelumnya menemukan keterlambatan dokumen; tindak lanjutnya hanya 'mengingatkan pegawai'. Pada audit berikutnya masalah yang sama terulang. Penilaian yang tepat adalah…", options: ["Menutup temuan karena auditee sudah melakukan sesuatu", "Menilai bahwa tindakan tersebut belum terbukti efektif karena masalah berulang dan akar penyebab belum dianalisis", "Menyalahkan pegawai yang diingatkan", "Mengabaikan karena hanya terjadi dua kali"], correct: 1, explanation: "Terulangnya masalah adalah indikasi kuat bahwa tindakan sebelumnya belum menyentuh akar penyebab." },
  { modul: 10, tipe: "aplikasi", q: "Contoh koreksi (bukan tindakan korektif) yang tepat pada kasus sertifikat salah nama adalah…", options: ["Memperbaiki sumber data agar kesalahan tidak berulang", "Memperbaiki sertifikat yang salah nama tersebut", "Melatih ulang seluruh staf verifikasi data", "Mengganti sistem informasi kepesertaan"], correct: 1, explanation: "Koreksi menangani kondisi langsung (memperbaiki sertifikat); perbaikan sumber data adalah tindakan korektif." },
  { modul: 11, tipe: "aplikasi", q: "Pada audit proses pemilihan narasumber pelatihan, aspek ISO 37001 yang relevan ditelusuri adalah…", options: ["Desain kurikulum pelatihan", "Konflik kepentingan dan due diligence terhadap narasumber/mitra", "Hasil belajar peserta", "Kepuasan pelanggan terhadap fasilitas"], correct: 1, explanation: "ISO 37001 berfokus pada pengendalian risiko penyuapan termasuk konflik kepentingan dan due diligence." },
  { modul: 11, tipe: "aplikasi", q: "Pada audit terintegrasi proses pelatihan, aspek ISO 21001 yang relevan ditelusuri adalah…", options: ["Kontrol keuangan mitra eksternal", "Kebutuhan pembelajar, aksesibilitas, dan capaian hasil belajar", "Prosedur pengadaan barang", "Klasifikasi risiko penyuapan"], correct: 1, explanation: "ISO 21001 berfokus pada kebutuhan pembelajar, aksesibilitas, desain pembelajaran, dan hasil belajar." },
  { modul: 11, tipe: "aplikasi", q: "Manfaat utama audit berbasis proses dalam SMI BPSDMP adalah…", options: ["Mengurangi kedalaman pemeriksaan pada setiap standar", "Mengurangi duplikasi pemeriksaan sambil tetap menjaga kedalaman pada persyaratan unik tiap standar", "Menghilangkan kebutuhan kriteria audit", "Mempercepat audit tanpa mengumpulkan bukti"], correct: 1, explanation: "Audit terintegrasi berbasis proses efisien tanpa mengorbankan kedalaman pemeriksaan." },
  { modul: 12, tipe: "aplikasi", q: "Dalam simulasi audit proses Penyelenggaraan Pelatihan BPSDMP, auditor sebaiknya…", options: ["Hanya menelusuri satu aspek yang dianggap paling mudah", "Menelusuri aspek mutu, risiko penyuapan, dan kebutuhan pembelajar secara terintegrasi pada proses yang sama", "Mengabaikan aspek ISO 37001 karena dianggap sensitif", "Melakukan tiga audit terpisah pada hari berbeda"], correct: 1, explanation: "Audit terintegrasi menelusuri satu proses dari tiga sudut pandang kriteria sekaligus." },

  // ---- Kasus ISO 37001 (gratifikasi, due diligence, konflik kepentingan) ----
  { modul: 11, tipe: "aplikasi", q: "Auditor menemukan indikasi pemberian dari pihak eksternal kepada pegawai setelah suatu kegiatan. Langkah paling tepat adalah…", options: ["Langsung menyimpulkan telah terjadi penyuapan", "Mengumpulkan fakta, memeriksa kebijakan yang berlaku, dan mengevaluasi bukti sebelum menyimpulkan", "Mengabaikan informasi tersebut", "Melakukan investigasi langsung terhadap pegawai yang bersangkutan"], correct: 1, explanation: "Auditor internal tidak melakukan investigasi sendiri; ia mengumpulkan fakta dan mengarahkan ke mekanisme resmi jika diperlukan." },
  { modul: 11, tipe: "konsep", q: "Ditemukannya konflik kepentingan pada suatu proses berarti…", options: ["Sudah pasti terjadi penyuapan", "Perlu dinilai apakah risiko tersebut telah diidentifikasi dan dikendalikan sesuai kriteria", "Proses tersebut harus dihentikan permanen", "Tidak perlu ditindaklanjuti"], correct: 1, explanation: "Konflik kepentingan tidak otomatis berarti penyuapan; yang dinilai adalah kecukupan pengendaliannya." },
  { modul: 11, tipe: "aplikasi", q: "Auditee menyatakan mitra eksternal 'sudah lama dipercaya' sehingga due diligence dianggap tidak perlu. Auditor sebaiknya…", options: ["Menerima alasan tersebut sepenuhnya", "Tetap menelusuri bukti pemenuhan due diligence sesuai kriteria yang berlaku, karena kepercayaan bukan pengganti bukti", "Langsung menetapkan pelanggaran penyuapan", "Mengabaikan area tersebut"], correct: 1, explanation: "Kepercayaan personal tidak menggantikan kebutuhan bukti objektif pemenuhan pengendalian yang dipersyaratkan." },
  { modul: 11, tipe: "konsep", q: "Auditor internal yang menemukan indikasi pelanggaran anti penyuapan sebaiknya…", options: ["Melakukan investigasi sendiri secara menyeluruh", "Mengarahkan pada mekanisme resmi dan pihak yang berwenang untuk menindaklanjuti", "Mengabaikan indikasi tersebut", "Mengumumkan temuan tersebut secara terbuka kepada seluruh pegawai"], correct: 1, explanation: "Auditor internal bukan penyidik; ia mengarahkan indikasi pelanggaran ke mekanisme resmi dan pihak berwenang." },
  { modul: 11, tipe: "aplikasi", q: "Tidak semua hadiah atau jamuan dari pihak eksternal otomatis merupakan…", options: ["Bukti kepatuhan", "Pelanggaran/penyuapan — perlu dinilai terhadap kebijakan dan kewajiban pelaporan yang berlaku", "Bukti keberhasilan program", "Kriteria audit"], correct: 1, explanation: "Penilaian harus merujuk pada kebijakan gratifikasi/hadiah dan kewajiban pelaporan, bukan asumsi otomatis." },

  // ---- Kasus ISO 21001 (organisasi pendidikan) ----
  { modul: 11, tipe: "konsep", q: "Kepuasan peserta pelatihan yang tinggi secara rata-rata…", options: ["Selalu sama dengan efektivitas pembelajaran yang tinggi", "Tidak otomatis sama dengan efektivitas pembelajaran — perlu ditelusuri capaian hasil belajar dan keluhan berulang", "Tidak relevan untuk diaudit", "Menggantikan kebutuhan evaluasi hasil belajar"], correct: 1, explanation: "Kepuasan peserta dan efektivitas pembelajaran adalah dua hal yang berbeda dan perlu dievaluasi masing-masing." },
  { modul: 11, tipe: "aplikasi", q: "Ditemukan keluhan berulang pada aspek yang sama meski rata-rata kepuasan tinggi. Auditor sebaiknya…", options: ["Mengabaikan karena rata-rata sudah tinggi", "Menelusuri apakah keluhan berulang tersebut telah dianalisis dan ditindaklanjuti secara efektif", "Menaikkan skor kepuasan secara manual", "Menghentikan program pelatihan tersebut"], correct: 1, explanation: "Pola keluhan berulang perlu dianalisis dan ditindaklanjuti, terlepas dari rata-rata kepuasan yang tinggi." },
  { modul: 11, tipe: "konsep", q: "Aksesibilitas dalam konteks ISO 21001 mencakup…", options: ["Hanya fasilitas fisik semata", "Kebutuhan pembelajar secara lebih luas, tidak terbatas pada fasilitas fisik saja", "Hanya akses internet", "Tidak relevan dengan audit"], correct: 1, explanation: "Aksesibilitas tidak boleh disempitkan hanya pada aspek fasilitas fisik semata." },

  // ---- Pengendalian dokumen, kompetensi, remote audit tambahan ----
  { modul: 5, tipe: "aplikasi", q: "Ditemukan dua versi SOP berbeda digunakan pada proses yang sama. Auditor sebaiknya menelusuri…", options: ["Hanya menerima penjelasan 'isinya hampir sama'", "Versi yang sah berlaku, mekanisme distribusi, dan risiko penggunaan dokumen kedaluwarsa", "Langsung menegur personel yang menggunakan versi lama", "Mengabaikan karena dianggap tidak signifikan"], correct: 1, explanation: "Pengendalian dokumen perlu ditelusuri secara sistematis terhadap kriteria yang berlaku." },
  { modul: 6, tipe: "aplikasi", q: "Auditee menyatakan seorang personel 'pasti kompeten karena sudah lama bekerja'. Bukti yang paling tepat ditelusuri auditor adalah…", options: ["Tidak perlu bukti tambahan karena pernyataan tersebut sudah cukup", "Bukti pencapaian kompetensi sesuai kriteria yang berlaku, seperti pelatihan, asesmen, atau evaluasi kinerja", "Hanya keterangan dari rekan kerja personel tersebut", "Ijazah pendidikan formal semata"], correct: 1, explanation: "Masa kerja bukan bukti kompetensi; diperlukan bukti objektif yang dapat diverifikasi terhadap kriteria." },
  { modul: 12, tipe: "aplikasi", q: "Pada audit remote, auditee hanya mengirim tangkapan layar (screenshot) tanpa demonstrasi langsung sistem. Auditor sebaiknya…", options: ["Menerima screenshot sebagai bukti yang cukup tanpa syarat", "Mempertimbangkan reliabilitas bukti tersebut dan meminta demonstrasi/akses langsung bila diperlukan", "Membatalkan audit remote sepenuhnya", "Mengabaikan area tersebut"], correct: 1, explanation: "Auditor perlu menilai keaslian, konteks, dan keterlacakan bukti remote, tidak sekadar menerima tangkapan layar statis." },
  { modul: 12, tipe: "konsep", q: "Contoh bukti remote yang relevan dalam audit jarak jauh antara lain…", options: ["Screen sharing sistem dan tur virtual", "Opini pribadi auditor", "Rumor dari pegawai lain", "Asumsi tanpa verifikasi"], correct: 0, explanation: "Bukti remote yang relevan mencakup screen sharing, rekaman digital, wawancara video, tur virtual, dan data elektronik." },
  { modul: 10, tipe: "konsep", q: "Status tindak lanjut temuan audit menjadi masukan bagi…", options: ["Program audit dan Tinjauan Manajemen", "Anggaran pribadi auditor", "Penilaian kinerja individu semata", "Tidak relevan dengan proses manapun"], correct: 0, explanation: "Status tindak lanjut menjadi masukan penting bagi perencanaan program audit dan Tinjauan Manajemen." },
  { modul: 4, tipe: "konsep", q: "Tujuan audit menjawab pertanyaan…", options: ["Siapa yang akan disalahkan", "Apa yang ingin dicapai dari audit tersebut", "Berapa anggaran audit", "Kapan audit berikutnya dilakukan"], correct: 1, explanation: "Tujuan audit menjelaskan apa yang ingin dicapai, misalnya menilai kesesuaian atau efektivitas." },
  { modul: 3, tipe: "konsep", q: "Unsur pengelolaan program audit meliputi…", options: ["Tujuan, risiko/peluang, cakupan, metode, sumber daya, dan pemantauan", "Hanya jadwal kunjungan", "Hanya nama-nama auditor", "Hanya anggaran"], correct: 0, explanation: "Program audit mencakup keseluruhan unsur pengaturan tersebut secara terintegrasi." },
  { modul: 9, tipe: "konsep", q: "Perbedaan pendapat yang belum terselesaikan pada rapat penutupan sebaiknya…", options: ["Diabaikan dan tidak dicatat", "Dicatat dalam laporan audit", "Menjadi alasan membatalkan seluruh audit", "Diselesaikan dengan cara memaksakan pendapat auditor"], correct: 1, explanation: "Perbedaan pendapat yang belum terselesaikan perlu dicatat secara objektif dalam laporan." },
  { modul: 1, tipe: "konsep", q: "Dalam SMI BPSDMP, audit perlu melihat integrasi ISO 9001, ISO 37001, dan ISO 21001 sekaligus…", options: ["Mengabaikan persyaratan spesifik masing-masing standar", "Menjaga persyaratan spesifik masing-masing standar", "Hanya berfokus pada satu standar yang dianggap utama", "Menghapus perbedaan antar standar"], correct: 1, explanation: "Integrasi audit tetap menjaga persyaratan spesifik masing-masing standar, tidak menghilangkannya." }
];

/* ---------------------------------------------------------------------
   GLOSARIUM & REFERENSI (opsional, untuk halaman referensi peserta)
   --------------------------------------------------------------------- */
const GLOSSARY = [
  { term: "Audit", def: "Proses sistematis, independen, dan terdokumentasi untuk memperoleh bukti dan mengevaluasinya secara objektif terhadap kriteria." },
  { term: "Program audit", def: "Pengaturan untuk satu atau lebih audit yang direncanakan dalam periode tertentu dan diarahkan pada tujuan tertentu." },
  { term: "Audit plan", def: "Rincian kegiatan dan pengaturan untuk satu audit." },
  { term: "Kriteria audit", def: "Persyaratan yang digunakan sebagai referensi pembanding terhadap bukti." },
  { term: "Bukti audit", def: "Informasi yang relevan terhadap kriteria dan dapat diverifikasi." },
  { term: "Temuan audit", def: "Hasil evaluasi bukti terhadap kriteria." },
  { term: "Kesimpulan audit", def: "Hasil akhir audit setelah mempertimbangkan tujuan dan seluruh temuan." },
  { term: "Auditee", def: "Organisasi/unit/proses yang diaudit." },
  { term: "Auditor", def: "Orang yang melakukan audit." },
  { term: "Tim audit", def: "Satu atau lebih auditor yang melakukan audit, dapat didukung ahli teknis." },
  { term: "Sampling", def: "Pemilihan sebagian informasi/populasi untuk memperoleh bukti audit." },
  { term: "Audit trail", def: "Penelusuran keterkaitan bukti sepanjang proses/transaksi." },
  { term: "Koreksi", def: "Tindakan menghilangkan ketidaksesuaian yang ditemukan." },
  { term: "Tindakan korektif", def: "Tindakan menghilangkan penyebab ketidaksesuaian agar tidak berulang." },
  { term: "Remote audit", def: "Audit dengan penggunaan teknologi untuk memperoleh bukti tanpa seluruh aktivitas dilakukan secara fisik di lokasi." }
];

const INTERVIEW_QUESTION_BANK = [
  "Jelaskan proses ini dari awal sampai akhir.",
  "Apa tujuan dan output proses ini?",
  "Siapa yang bertanggung jawab dan bagaimana kewenangannya ditetapkan?",
  "Persyaratan apa yang harus dipenuhi?",
  "Risiko utama apa yang telah diidentifikasi? Bagaimana pengendaliannya?",
  "Bagaimana Anda memastikan personel kompeten?",
  "Bagaimana perubahan dikendalikan?",
  "Tunjukkan satu contoh bukti penerapan terbaru.",
  "Bagaimana kinerja proses dipantau dan dianalisis?",
  "Apa yang dilakukan jika target tidak tercapai atau terjadi ketidaksesuaian?",
  "Bagaimana keluhan/umpan balik digunakan?",
  "Bagaimana pihak eksternal dikendalikan?",
  "Untuk area anti penyuapan: bagaimana konflik kepentingan, due diligence, red flags, dan pelaporan dikendalikan?",
  "Untuk area pendidikan: bagaimana kebutuhan peserta, aksesibilitas, desain, asesmen, dan hasil belajar dikendalikan?"
];

const EXAM_CONFIG = {
  totalQuestions: 30,
  passingScore: 80,       // skala 0-100
  passingCorrectMin: 24,  // 24/30 = 80.00 → LULUS ; 23/30 = 76.67 → BELUM LULUS
  maxTotal: 30
};

const CERT_NUMBER_PREFIX = "AI-SMI-BPSDMP";
