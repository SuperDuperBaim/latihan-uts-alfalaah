# Latihan Kuis Kelas V SD (Bahasa Indonesia, PJOK, PLBJ, & Bahasa Inggris)

Aplikasi web kuis interaktif berlogika ala Quizizz untuk latihan ujian Kelas V SD (Bahasa Indonesia, PJOK, PLBJ, dan Bahasa Inggris), dibangun dengan HTML, CSS, dan JavaScript murni.

## Fitur Utama

- **Pilih Mata Pelajaran**: Siswa dapat memilih satu dari empat mata pelajaran langsung saat mengisi nama dan kelas: **Bahasa Indonesia** (40 soal), **PJOK** (40 soal), **PLBJ** (40 soal), atau **Bahasa Inggris** (40 soal).
- **Isi Identitas Siswa**: Form nama lengkap siswa (wajib) dan kelas (opsional) sebelum memulai sesi kuis.
- **Timer 1 Menit (60 Detik) per Soal**: Penghitung waktu mundur per butir soal dengan indikator peringatan saat waktu tersisa 10 detik atau kurang, serta penanganan otomatis saat waktu habis.
- **Logika Umpan Balik Langsung**: Setiap jawaban langsung menampilkan status benar/salah, jawaban yang benar, poin kecepatan, hitungan benar beruntun, serta jeda otomatis sebelum berlanjut ke soal berikutnya (dapat ditahan atau dilewati langsung).
- **Media Stimulus Lengkap**: Mencakup diagram Venn perbandingan tokoh, tabel data, puisi akrostik, studi kasus, teks bacaan prosedur dan naratif, rambu arah, peta lokasi, serta ilustrasi soal.
- **Skor Akhir Langsung dan Pembahasan**: Nilai skala 0 sampai 100, jumlah jawaban benar/salah/habis waktu, poin kecepatan, filter pembahasan, mode ulangi soal yang salah, serta riwayat nilai per mata pelajaran di peramban.
- **Responsif di Berbagai Layar**: Menyesuaikan tata letak dari ponsel kecil (320px), ponsel lanskap, tablet, hingga layar desktop lebar, lengkap dengan pintasan papan ketik (`A` sampai `D` atau `1` sampai `4`).

## Struktur Berkas

- `index.html`: Struktur dokumen dan tiga tampilan utama kuis.
- `styles.css`: Token warna dominan putih, tipografi, dan aturan tata letak responsif.
- `questions.js`: Data 160 butir soal dan kunci jawaban (40 Bahasa Indonesia, 40 PJOK, 40 PLBJ, dan 40 Bahasa Inggris).
- `app.js`: Pengatur pilihan mata pelajaran, status kuis, timer 60 detik per soal, efek suara Web Audio API, dan penyimpanan riwayat lokal.
- `assets/`: Ilustrasi soal untuk Bahasa Indonesia (`soal-3.png`, `soal-4.png`) dan PJOK (`pjok-soal-3.png`, `pjok-soal-10.png`).

## Cara Menjalankan

Buka file `index.html` langsung di peramban modern atau jalankan melalui server lokal seperti Laragon atau GitHub Pages.
