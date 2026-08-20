# DOKUMENTASI IMPLEMENTASI
## E-Learning Pelatihan Audit Internal Sistem Manajemen Integrasi (SMI) BPSDMP
### Berbasis ISO 19011:2026 — mencakup ISO 9001:2015, ISO 37001:2025, ISO 21001:2025

Status: **DRAFT pengembangan e-learning.** Materi dan aplikasi ini perlu direview dan
disetujui oleh Tim SMI/FKAP dan pemilik proses BPSDMP sebelum digunakan secara resmi,
sesuai arahan pada bahan induk sumber.

---

## 1. Ringkasan

Aplikasi ini adalah e-learning interaktif yang **benar-benar berfungsi** (bukan mockup),
dibangun sebagai file statis (HTML/CSS/JS) sehingga dapat langsung dipublikasikan ke
**GitHub Pages** tanpa proses build/compile apa pun.

Alur aplikasi:

```
INPUT NAMA → DASHBOARD → 12 MODUL → KNOWLEDGE CHECK → SIMULASI AUDIT
→ UJIAN AKHIR → HASIL → LULUS → SERTIFIKAT 2 HALAMAN → DOWNLOAD PDF
```

Istilah resmi yang digunakan secara konsisten: **"Sistem Manajemen Integrasi (SMI)"**
(bukan "Sistem Manajemen Terintegrasi"), sesuai instruksi eksplisit pada bahan sumber.
Program ini terpisah dari, dan tidak dicampur dengan, e-learning "Awareness SMI" —
template sertifikat, nomor sertifikat, dan struktur modul yang digunakan adalah
**khusus program Audit Internal** (`Sertifikat_AISMI_2026.pdf`, nomor berformat
`AI-SMI-BPSDMP-2026-XXXXX`).

---

## 2. Struktur Berkas

```
index.html                 Kerangka SPA (semua layar/view)
app.js                      Logika aplikasi: state, routing, modul, ujian, sertifikat
data.js                     Seluruh konten: 12 modul, 10 simulasi kasus, 80 bank soal
styles.css                  Desain visual (navy/emas/krem, responsif)
assets/
  sertifikat-depan.jpg      Halaman depan template sertifikat (dari Sertifikat_AISMI_2026.pdf)
  sertifikat-belakang.jpg   Halaman belakang template sertifikat (Materi Pelatihan)
DOKUMENTASI_IMPLEMENTASI.md Dokumen ini
```

Tidak ada dependensi build (tidak perlu `npm install`, webpack, dsb). Semua path bersifat
relatif — aman untuk GitHub Pages di subpath repository apa pun (mis. `namauser.github.io/nama-repo/`).

**Catatan penting:** Generator PDF sertifikat ditulis **native** dalam JavaScript murni
(fungsi `buildTwoPageJpegPdf` di `app.js`) — **tanpa** bergantung pada library eksternal
(mis. jsPDF) atau CDN apa pun. Ini disengaja agar aplikasi tetap berfungsi penuh meskipun
diakses dari jaringan internal pemerintah yang membatasi akses ke domain CDN eksternal.
Satu-satunya sumber daya eksternal opsional adalah Google Fonts (untuk tipografi
Playfair Display + Inter) — jika domain ini diblokir, aplikasi tetap berfungsi normal dan
hanya jatuh ke font fallback (Georgia/Arial) tanpa error fungsional.

---

## 2a. Pembelajaran Berurutan (Sequential Lock) — Tidak Dapat Dilewati

Modul dan layar di dalamnya dikunci secara berurutan, ditegakkan pada **dua lapis**:

1. **Lapis routing/fungsi** — fungsi `openModule(id)` di `app.js` menolak membuka modul
   yang belum unlocked (`isModuleUnlocked(id)`) terlepas dari cara pemanggilannya (klik
   kartu modul, `continueLearningBtn`, atau pemanggilan fungsi langsung dari console).
   Modul 1 selalu terbuka; Modul N>1 terbuka hanya jika Modul N-1 berstatus SELESAI, atau
   Modul N sendiri sudah pernah dibuka sebelumnya (agar peserta tetap bisa kembali).
2. **Lapis layar-per-layar** — di dalam satu modul, tombol "Lanjut"/"Tandai Modul
   Selesai" dikunci (`disabled` **dan** divalidasi ulang di dalam fungsi click handler,
   bukan hanya lewat atribut HTML) sampai komponen wajib pada layar tersebut dipenuhi:
   seluruh kartu Benar/Keliru dibuka, pilihan simulasi/studi kasus dipilih, refleksi
   diisi, dan setiap Knowledge Check dijawab. Jawaban Knowledge Check maupun simulasi
   langsung dikoreksi (status Benar/Belum Tepat, feedback, dan jawaban yang benar dari
   sistem ditampilkan seketika).

Jika peserta mencoba membuka modul yang masih terkunci, aplikasi menampilkan notifikasi:
*"Selesaikan Modul sebelumnya terlebih dahulu untuk membuka modul ini."* Modul yang sudah
SELESAI tetap bisa dibuka kembali kapan saja untuk mengulang materi.

Pengujian otomatis (Playwright) telah memverifikasi: kartu modul terkunci menampilkan
badge "TERKUNCI", klik pada modul terkunci diblokir dan memunculkan notifikasi,
pemanggilan `openModule()` langsung tetap diblokir, tombol Lanjut tetap disabled bila
hanya sebagian Benar/Keliru dijawab, refleksi kosong memblokir lanjut, Knowledge Check
yang belum dijawab memblokir lanjut, status tetap tersimpan setelah refresh, dan Ujian
Akhir tetap hanya terbuka setelah seluruh 12 modul berstatus SELESAI.

## 3. Cara Publikasi ke GitHub Pages

1. Buat repository baru di GitHub (publik atau privat dengan GitHub Pages aktif).
2. Unggah seluruh isi folder ini (`index.html`, `app.js`, `data.js`, `styles.css`,
   folder `assets/`, dan dokumen ini) ke root repository (atau ke folder `/docs` jika
   Anda mengatur GitHub Pages untuk membaca dari folder tersebut).
3. Masuk ke **Settings → Pages**, pilih branch dan folder root yang sesuai, simpan.
4. Tunggu beberapa menit hingga GitHub menerbitkan URL Pages Anda
   (`https://<username>.github.io/<nama-repo>/`).
5. Buka URL tersebut — aplikasi akan langsung berjalan dari layar "SELAMAT DATANG".

Tidak diperlukan konfigurasi server, database, atau environment variable apa pun.

---

## 4. Model Data & Penyimpanan (Prototipe)

Aplikasi ini adalah **prototipe front-end murni** yang menyimpan seluruh data peserta di
**localStorage** browser (kunci: `auditSmiBpsdmpState_v1`). Ini adalah pendekatan yang
sesuai untuk demonstrasi/pilot dan dinyatakan secara eksplisit dalam instruksi
pengembangan awal.

Data yang disimpan per perangkat/browser:

| Field | Keterangan |
|---|---|
| `name` | Nama peserta (huruf kapital) |
| `modules` | Status & posisi terakhir tiap 12 modul |
| `examAttempts[]` | Riwayat seluruh attempt ujian (tanggal, skor, benar/total, lulus/tidak, topik yang perlu direview) |
| `passed` | Status kelulusan (sekali `true`, tidak pernah di-reset otomatis) |
| `tanggalKelulusan` | Tanggal pertama kali dinyatakan LULUS — **immutable**, tidak berubah oleh refresh atau attempt berikutnya |
| `nomorSertifikat` | Nomor sertifikat unik — **immutable**, dibuat sekali saat pertama kali LULUS |
| `usedCertNumbers[]` | Registry nomor yang sudah dipakai, untuk mengurangi risiko duplikasi pada perangkat yang sama |

### ⚠️ Batasan penting yang perlu diketahui sebelum penggunaan produksi/institusional

- **Data bersifat per-perangkat/per-browser**, bukan per-akun terpusat. Jika peserta
  berpindah perangkat/browser atau membersihkan data situs, progres akan hilang dan
  tidak dapat dipulihkan dari sisi aplikasi ini.
- **Keunikan nomor sertifikat** hanya dijamin dalam lingkup satu perangkat/browser (via
  `usedCertNumbers`). Karena tidak ada database pusat, secara teoritis dua peserta di
  dua perangkat berbeda **dapat** memperoleh nomor lima digit acak yang sama, meskipun
  probabilitasnya kecil (1 dari 90.000 kombinasi per tahun terbit). Pengujian internal
  (lihat Bagian 6) mengonfirmasi dua peserta berbeda pada dua sesi browser terpisah
  menghasilkan nomor yang berbeda, namun ini **bukan jaminan formal keunikan lintas
  seluruh peserta program**.
- Tidak ada rekapitulasi terpusat bagi admin/Tim SMI untuk memantau seluruh peserta.

**Rekomendasi untuk tahap produksi:** hubungkan aplikasi ini ke backend sederhana
(mis. Google Apps Script + Google Sheets, Firebase, atau REST API internal BPSDMP) untuk:
(a) menyimpan progres per akun/NIP secara terpusat, (b) menjamin keunikan nomor
sertifikat secara global, dan (c) menyediakan rekap/laporan bagi Tim SMI/FKAP. Titik
integrasi yang perlu diubah hanya fungsi `loadState()`, `saveState()`, dan
`generateCertNumber()` di `app.js` — struktur data dan seluruh UI tidak perlu diubah.

---

## 5. Konten & Sumber

- **12 modul** dan **10 simulasi kasus** dikembangkan berdasarkan paraphrase edukatif
  dari `Bahan_Claude_Elearning_ISO_19011_2026_Audit_Internal_SMI_BPSDMP.docx` dan
  kasus-kasus yang telah disusun pada Prompt Master Final (dokumen lampiran percakapan).
- **80 soal bank ujian** (melebihi syarat minimal 60) tersimpan di `data.js` konstanta
  `QUESTION_BANK`, terdiri atas 30 soal dasar dari bahan induk sumber dan 50 soal
  tambahan berbasis aplikasi/analisis kasus, dengan komposisi mendekati ±30% konsep dan
  ±70% penerapan sesuai arahan.
- Setiap sesi ujian mengambil **30 soal acak** dari bank tersebut (`buildExamQuestions()`
  di `app.js`), termasuk **pengacakan urutan pilihan jawaban** per soal.
- Materi **tidak mengarang persyaratan ISO** dan secara eksplisit membedakan persyaratan,
  pengaturan internal, dan contoh penerapan, mengikuti "Catatan Kendali Substansi" pada
  bahan induk sumber (mis. tidak menyatakan ISO 37001 menjamin penyuapan tidak akan
  terjadi, tidak menyimpulkan konflik kepentingan = penyuapan, auditor tidak melakukan
  investigasi sendiri, dsb).

---

## 6. Ringkasan Pengujian yang Telah Dilakukan

Pengujian end-to-end otomatis (Playwright, headless Chromium) telah dijalankan terhadap
seluruh skenario berikut, sesuai daftar QA pada instruksi pengembangan:

| # | Skenario | Hasil |
|---|---|---|
| 1 | Input nama "budi santoso" → tersimpan "BUDI SANTOSO" | ✅ Lulus |
| 2 | Ujian Akhir terkunci sebelum 12 modul selesai | ✅ Lulus |
| 3 | 23 dari 30 benar → nilai 76.67 → BELUM LULUS | ✅ Lulus |
| 4 | 24 dari 30 benar → nilai 80.00 → LULUS | ✅ Lulus |
| 5 | Peserta gagal → sertifikat **tidak** diterbitkan, tidak muncul di dashboard | ✅ Lulus |
| 6 | Peserta lulus → sertifikat diterbitkan; ULANGI UJIAN tetap berfungsi | ✅ Lulus |
| 7 | Tanggal sertifikat = tanggal kelulusan aktual, bukan tanggal statis template | ✅ Lulus |
| 8 | Refresh browser → tanggal & nomor sertifikat tidak berubah | ✅ Lulus |
| 9 | Dua peserta (dua sesi berbeda) → nomor sertifikat berbeda | ✅ Lulus |
| 10 | Nama sangat panjang (58 karakter) → ukuran font menyesuaikan otomatis tanpa merusak layout | ✅ Lulus |
| 11 | Sertifikat PDF 2 halaman landscape berhasil diunduh & divalidasi (`pdfinfo`, render visual) | ✅ Lulus |
| 12 | Tampilan mobile (viewport 375–390px) tetap dapat digunakan penuh | ✅ Lulus |
| — | Modul dapat dibuka & diselesaikan seluruhnya tanpa error JavaScript konsol | ✅ Lulus |
| — | Tidak ada permintaan aset lokal yang gagal (404) | ✅ Lulus |

Semua pengujian dijalankan terhadap file yang identik dengan yang ada dalam paket ini.

### Keterbatasan pengujian yang perlu diketahui

- Pengujian dilakukan di lingkungan sandbox tanpa akses internet keluar. Font Google
  Fonts tidak sempat dimuat dalam pengujian tersebut (fallback ke Georgia/Arial berhasil
  digunakan tanpa error) — pada deployment nyata dengan akses internet, Google Fonts akan
  termuat normal.
- Uji keunikan nomor sertifikat (#9) dilakukan lintas dua *browser context* terpisah
  (mensimulasikan dua perangkat berbeda dengan localStorage terpisah) — bukan uji lintas
  ribuan peserta nyata. Lihat catatan keterbatasan pada Bagian 4.

---

## 7. Kalibrasi Visual Sertifikat

Koordinat penempatan nama, tanggal, dan nomor sertifikat pada kanvas (`app.js`, fungsi
`drawCertPage1` dan `drawCertPage2`) dikalibrasi secara presisi terhadap piksel asli
template `Sertifikat_AISMI_2026.pdf` (1316×924 px per halaman, dirender pada kanvas 2×
untuk kualitas cetak yang baik). Area teks lama pada gambar template ditutup (whiteout)
dengan warna yang disampling langsung dari latar asli sebelum teks baru digambar, sehingga
transisinya mulus dan tidak terlihat seperti "tempelan".

Jika di kemudian hari template sertifikat resmi diperbarui, koordinat ini
(angka-angka seperti `300, 355, 660, 85` pada `ctx.fillRect(...)`) perlu dikalibrasi ulang
mengikuti tata letak template yang baru.

---

## 8. Yang Perlu Direview oleh Tim SMI/FKAP Sebelum Peluncuran Resmi

- [ ] Validasi substansi seluruh 12 modul, 10 simulasi kasus, dan 80 soal bank terhadap
      kebijakan dan prosedur audit internal BPSDMP yang berlaku saat ini.
- [ ] Konfirmasi pejabat penandatangan, nomenklatur jabatan, dan logo pada sertifikat
      masih berlaku (diambil apa adanya dari template `Sertifikat_AISMI_2026.pdf` yang
      dilampirkan, tidak diubah).
- [ ] Keputusan mengenai kebutuhan migrasi penyimpanan data ke backend terpusat sebelum
      digunakan lintas banyak peserta (lihat Bagian 4).
- [ ] Review durasi pembelajaran yang ditampilkan pada sertifikat ("10 Jam Pelajaran") —
      nilai ini tetap/statis sesuai desain final template, bukan dihitung dari waktu
      aktual peserta membuka browser, sesuai instruksi pengembangan.

---

*Dokumen ini adalah bagian dari paket pengembangan e-learning dan bersifat DRAFT.*
