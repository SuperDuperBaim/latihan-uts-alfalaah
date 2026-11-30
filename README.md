# Latihan Kuis UTS Bahasa Indonesia Kelas V SD

Aplikasi web kuis interaktif berlogika ala Quizizz untuk latihan UTS Bahasa Indonesia Kelas V SD (Kurikulum Merdeka Bab 1 sampai Bab 3), dibangun dengan HTML, CSS, dan JavaScript murni.

## Fitur Utama

- **Isi Identitas Siswa**: Form nama lengkap siswa (wajib) dan kelas (opsional) sebelum memulai sesi kuis.
- **Timer 1 Menit (60 Detik) per Soal**: Penghitung waktu mundur per butir soal dengan indikator peringatan saat waktu tersisa 10 detik atau kurang, serta penanganan otomatis saat waktu habis.
- **Logika Umpan Balik Langsung**: Setiap jawaban langsung menampilkan status benar/salah, jawaban yang benar, poin kecepatan, hitungan benar beruntun, serta jeda otomatis sebelum berlanjut ke soal berikutnya (dapat ditahan atau dilewati langsung).
- **40 Soal Lengkap dengan Media Asli**: Mencakup diagram Venn perbandingan tokoh, tabel teks deskripsi dan nonfiksi, puisi akrostik, kutipan bacaan, serta dua ilustrasi asli untuk soal nomor 3 dan nomor 4.
- **Skor Akhir Langsung dan Pembahasan**: Nilai skala 0 sampai 100, jumlah jawaban benar/salah/habis waktu, poin kecepatan, filter pembahasan, mode ulangi soal yang salah, serta riwayat nilai yang tersimpan lokal di peramban.
- **Responsif di Berbagai Layar**: Menyesuaikan tata letak dari ponsel kecil (320px), ponsel lanskap, tablet, hingga layar desktop lebar, lengkap dengan pintasan papan ketik (`A` sampai `D` atau `1` sampai `4`).

## Struktur Berkas

- `index.html`: Struktur dokumen dan tiga tampilan utama kuis.
- `styles.css`: Token warna dominan putih, tipografi, dan aturan tata letak responsif.
- `questions.js`: Data 40 butir soal dan kunci jawaban.
- `app.js`: Pengatur status kuis, timer 60 detik per soal, efek suara Web Audio API, dan penyimpanan riwayat lokal.
- `assets/soal-3.png` dan `assets/soal-4.png`: Ilustrasi asli untuk soal nomor 3 dan nomor 4.

## Cara Menjalankan

Buka file `index.html` langsung di peramban modern atau jalankan melalui server lokal seperti Laragon atau GitHub Pages.
