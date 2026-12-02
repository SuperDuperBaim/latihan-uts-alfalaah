# Latihan Kuis Kelas V SD (Bahasa Indonesia, PJOK, PLBJ, Bahasa Inggris, Seni Rupa, & IPAS)

Aplikasi web kuis interaktif berlogika ala Quizizz untuk latihan ujian Kelas V SD (Bahasa Indonesia, PJOK, PLBJ, Bahasa Inggris, Seni Rupa, dan IPAS), dibangun dengan HTML, CSS, dan JavaScript murni.

## Fitur Utama

- **Pilih Mata Pelajaran**: Siswa dapat memilih satu dari enam mata pelajaran langsung saat mengisi nama dan kelas: **Bahasa Indonesia** (40 soal), **PJOK** (40 soal), **PLBJ** (40 soal), **Bahasa Inggris** (40 soal), **Seni Rupa** (40 soal), atau **IPAS** (40 soal).
- **Isi Identitas Siswa**: Form nama lengkap siswa (wajib) dan kelas (opsional) sebelum memulai sesi kuis.
- **Timer 1 Menit (60 Detik) per Soal**: Penghitung waktu mundur per butir soal dengan indikator peringatan saat waktu tersisa 10 detik atau kurang, serta penanganan otomatis saat waktu habis.
- **Logika Umpan Balik Langsung**: Setiap jawaban langsung menampilkan status benar/salah, jawaban yang benar, poin kecepatan, hitungan benar beruntun, serta jeda otomatis sebelum berlanjut ke soal berikutnya (dapat ditahan atau dilewati langsung).
- **Bagikan Nilai (PNG & Link)**: Di layar hasil dan riwayat tersimpan, siswa dapat mengunduh kartu nilai resmi berformat PNG serta menyalin atau membagikan link khusus yang langsung menampilkan nama, kelas, mata pelajaran, dan skor siswa saat dibuka.
- **Media Stimulus Lengkap**: Mencakup diagram Venn perbandingan tokoh, tabel data, puisi akrostik, studi kasus, teks bacaan prosedur dan naratif, rambu arah, peta lokasi, serta ilustrasi soal.
- **Skor Akhir Langsung dan Pembahasan**: Nilai skala 0 sampai 100, jumlah jawaban benar/salah/habis waktu, poin kecepatan, filter pembahasan, mode ulangi soal yang salah, serta riwayat nilai per mata pelajaran di peramban.
- **Responsif di Berbagai Layar**: Menyesuaikan tata letak dari ponsel kecil (320px), ponsel lanskap, tablet, hingga layar desktop lebar, lengkap dengan pintasan papan ketik (`A` sampai `D` atau `1` sampai `4`).

## Struktur Berkas

- `index.html`: Struktur dokumen dan tiga tampilan utama kuis.
- `styles.css`: Token warna dominan putih, tipografi, dan aturan tata letak responsif.
- `questions.js`: Data 240 butir soal dan kunci jawaban (40 Bahasa Indonesia, 40 PJOK, 40 PLBJ, 40 Bahasa Inggris, 40 Seni Rupa, dan 40 IPAS).
- `app.js`: Pengatur pilihan mata pelajaran, status kuis, timer 60 detik per soal, efek suara Web Audio API, generator kartu nilai PNG, tautan berbagi nilai, dan penyimpanan riwayat lokal.
- `assets/`: Ilustrasi soal untuk Bahasa Indonesia (`soal-3.png`, `soal-4.png`) dan PJOK (`pjok-soal-3.png`, `pjok-soal-10.png`).

## Cara Menjalankan

Buka file `index.html` langsung di peramban modern atau jalankan melalui server lokal seperti Laragon atau GitHub Pages.
