/* Bank Soal UTS Bahasa Indonesia Kelas V (40 Soal Pilihan Ganda + Kunci Jawaban) */
window.QUIZ_DATA = {
  title: "Latihan Soal UTS Bahasa Indonesia",
  subtitle: "Kelas V SD, Kurikulum Merdeka Bab 1 sampai Bab 3",
  timePerQuestionSec: 20,
  questions: [
    {
      id: 1,
      topic: "Perbandingan Tokoh",
      stimulus: {
        type: "venn",
        columns: [
          {
            title: "Ciri Khas Rana",
            items: [
              "Berambut lurus panjang",
              "Gemar melukis pemandangan",
              "Cenderung pendiam"
            ]
          },
          {
            title: "Persamaan",
            highlight: true,
            items: [
              "Berkulit sawo matang",
              "Bermata bulat",
              "Ramah dan suka menolong"
            ]
          },
          {
            title: "Ciri Khas Rani",
            items: [
              "Berambut ikal pendek",
              "Gemar menari tradisional",
              "Sangat lincah berbicara"
            ]
          }
        ]
      },
      prompt: "Perhatikan diagram Venn perbandingan dua tokoh di atas! Berdasarkan diagram Venn tersebut, persamaan ciri fisik dan karakteristik yang dimiliki Rana dan Rani adalah ....",
      options: {
        A: "berambut lurus panjang dan gemar melukis pemandangan",
        B: "berkulit sawo matang, bermata bulat, serta ramah dan suka menolong",
        C: "berambut ikal pendek dan sangat lincah saat berbicara",
        D: "cenderung pendiam dan gemar menari tarian tradisional"
      },
      answer: "B"
    },
    {
      id: 2,
      topic: "Antonim Kata Sifat",
      stimulus: {
        type: "quote",
        html: "Dina dikenal sebagai siswa yang <strong>ramah</strong> sehingga ia mudah memiliki banyak teman di sekolah barunya."
      },
      prompt: "Bacalah kalimat di atas dengan saksama! Antonim dari kata sifat yang bercetak tebal pada kalimat tersebut adalah ....",
      options: {
        A: "santun",
        B: "ceria",
        C: "ketus",
        D: "dermawan"
      },
      answer: "C"
    },
    {
      id: 3,
      topic: "Teks Deskripsi",
      stimulus: {
        type: "image_table",
        image: {
          src: "assets/soal-3.png",
          width: 1200,
          height: 896,
          alt: "Ilustrasi seorang siswa SD berseragam putih merah sedang berdiri gembira di atas panggung pentas seni sambil memegang mikrofon dan bernyanyi"
        },
        headers: ["Paragraf", "Isi Teks Deskripsi"],
        rows: [
          [
            "1",
            "Setiap sore, Bayu berlatih menggiring bola di lapangan desa bersama teman-temannya. Ia mengenakan seragam olahraga biru dan sepatu bola kesayangannya."
          ],
          [
            "2",
            "Di atas panggung pentas seni sekolah, Galih berdiri tegak sambil memegang mikrofon. Wajahnya tampak gembira dan penuh percaya diri saat menyanyikan lagu wajib nasional."
          ],
          [
            "3",
            "Sinta duduk tekun di sudut perpustakaan sekolah. Di hadapannya terbuka sebuah buku ensiklopedia tebal tentang keanekaragaman satwa di Indonesia."
          ],
          [
            "4",
            "Dengan kuas kecil di tangan kanannya, Ardi memadukan warna hijau dan biru di atas kanvas untuk melukis suasana pegunungan yang sejuk."
          ]
        ]
      },
      prompt: "Perhatikan gambar dan tabel berisi empat paragraf deskripsi di atas! Nomor paragraf deskripsi yang paling sesuai dengan gambar tersebut adalah ....",
      options: {
        A: "Paragraf 1",
        B: "Paragraf 2",
        C: "Paragraf 3",
        D: "Paragraf 4"
      },
      answer: "B"
    },
    {
      id: 4,
      topic: "Puisi Akrostik",
      stimulus: {
        type: "image_acrostic",
        image: {
          src: "assets/soal-4.png",
          width: 1200,
          height: 896,
          alt: "Ilustrasi dua siswa SD duduk berdampingan di meja kelas sambil membaca buku bersama dengan gembira"
        },
        lines: [
          { letter: "R", rest: "amah menyapa setiap sahabat di pagi hari" },
          { letter: "A", rest: "ktif membaca buku untuk memperluas wawasan" },
          { letter: "F", rest: "asih bertutur kata dengan bahasa yang santun" },
          { letter: "I", rest: "khlas membantu teman yang mengalami kesulitan" }
        ]
      },
      prompt: "Berdasarkan gambar dan puisi akrostik di atas, pasangan sifat dan karakter tokoh Rafi adalah ....",
      options: {
        A: "pemalu dan suka menyendiri",
        B: "ramah dan suka menolong sesama",
        C: "ceroboh dan malas membaca buku",
        D: "mudah marah dan enggan berbagi"
      },
      answer: "B"
    },
    {
      id: 5,
      topic: "Amanat Cerita Fabel",
      stimulus: {
        type: "passage",
        title: "Kawanan Gajah dan Semut",
        text: "Di sebuah hutan yang lebat, hiduplah kawanan gajah bertubuh besar yang sering membanggakan kekuatannya. Mereka kerap meremehkan kawanan semut kecil yang tinggal di bawah pohon beringin. Suatu hari, pemburu memasang jaring tali yang kuat hingga menjerat kaki pemimpin gajah. Kawanan gajah tidak mampu melepaskan jaring itu. Melihat kejadian tersebut, ratusan semut segera datang berbaris dan menggigit tali jaring hingga putus. Pemimpin gajah pun terbebas dan berterima kasih dengan tulus kepada kawanan semut."
      },
      prompt: "Bacalah kutipan fabel di atas dengan saksama! Amanat atau pesan moral yang terkandung dalam cerita fabel tersebut adalah ....",
      options: {
        A: "hewan yang bertubuh besar selalu menjadi penguasa hutan",
        B: "kita tidak boleh meremehkan makhluk lain yang tampak kecil dan lemah",
        C: "kawanan semut sebaiknya tinggal jauh dari tempat kawanan gajah",
        D: "kekuatan fisik adalah satu-satunya cara untuk menyelesaikan masalah"
      },
      answer: "B"
    },
    {
      id: 6,
      topic: "Profesi Perbukuan",
      stimulus: null,
      prompt: "Dalam proses pembuatan sebuah buku, terdapat profesi yang bertugas melakukan riset, merancang alur atau kerangka materi, serta menyusun dan menuangkan ide menjadi naskah tulisan yang utuh. Nama profesi perbukuan yang sesuai dengan deskripsi tugas tersebut adalah ....",
      options: {
        A: "ilustrator",
        B: "penulis",
        C: "desainer grafis",
        D: "operator cetak"
      },
      answer: "B"
    },
    {
      id: 7,
      topic: "Ide Pokok Paragraf",
      stimulus: {
        type: "quote",
        html: "Sampah plastik menimbulkan ancaman serius bagi kelestarian lingkungan hidup. Plastik membutuhkan waktu ratusan tahun untuk dapat terurai secara alami di dalam tanah. Selain mencemari tanah dan menyumbat saluran air, sampah plastik yang terbawa ke laut sering tertelan oleh penyu dan ikan sehingga membahayakan ekosistem perairan."
      },
      prompt: "Bacalah paragraf di atas dengan cermat! Ide pokok dari paragraf tersebut adalah ....",
      options: {
        A: "penyu dan ikan sering menelan benda asing di lautan",
        B: "sampah plastik sulit terurai sehingga membahayakan kelestarian lingkungan",
        C: "saluran air di perkotaan tersumbat saat musim hujan tiba",
        D: "tanah pertanian menjadi subur akibat timbunan sampah plastik"
      },
      answer: "B"
    },
    {
      id: 8,
      topic: "Makna Ungkapan",
      stimulus: {
        type: "quote",
        html: "Walaupun berhasil meraih juara pertama lomba mendongeng tingkat kota, Nisa tetap bersikap <strong>rendah hati</strong> kepada seluruh teman di kelasnya."
      },
      prompt: "Perhatikan kalimat di atas! Makna ungkapan rendah hati pada kalimat tersebut adalah ....",
      options: {
        A: "tidak sombong",
        B: "mudah menyerah",
        C: "kurang percaya diri",
        D: "suka menyendiri"
      },
      answer: "A"
    },
    {
      id: 9,
      topic: "Jenis Majas",
      stimulus: {
        type: "quote",
        html: "Atlet angkat besi kebanggaan Indonesia itu berlatih keras setiap hari hingga memiliki <strong>tangan sekuat besi</strong> yang mampu mengangkat beban sangat berat."
      },
      prompt: "Gaya bahasa pembandingan secara berlebih-lebihan pada bagian kalimat bercetak tebal di atas termasuk jenis majas ....",
      options: {
        A: "personifikasi",
        B: "metafora",
        C: "hiperbola",
        D: "litotes"
      },
      answer: "C"
    },
    {
      id: 10,
      topic: "Teks Fiksi dan Nonfiksi",
      stimulus: {
        type: "table",
        headers: ["Nomor", "Kutipan Paragraf"],
        rows: [
          [
            "(1)",
            "Kancil yang cerdik segera melompat ke punggung buaya pertama sambil berhitung keras agar dapat menyeberangi sungai yang deras."
          ],
          [
            "(2)",
            "Metamorfosis kupu-kupu terdiri atas empat tahap utama, yaitu telur, larva atau ulat, pupa atau kepompong, dan imago atau kupu-kupu dewasa."
          ],
          [
            "(3)",
            "Putri Bulan mengayunkan tongkat kristalnya hingga seluruh istana awan berubah menjadi taman bunga bercahaya keemasan."
          ],
          [
            "(4)",
            "Perpustakaan sekolah memiliki peran penting dalam meningkatkan minat baca siswa melalui penyediaan koleksi buku pengetahuan dan cerita anak."
          ]
        ]
      },
      prompt: "Perhatikan tabel berisi empat kutipan paragraf di atas! Berdasarkan tabel tersebut, paragraf yang termasuk jenis teks nonfiksi ditunjukkan oleh nomor ....",
      options: {
        A: "(1) dan (2)",
        B: "(1) dan (3)",
        C: "(2) dan (4)",
        D: "(3) dan (4)"
      },
      answer: "C"
    },
    {
      id: 11,
      topic: "Makna Kata",
      stimulus: {
        type: "quote",
        html: "Agar pola gambar batik pada kain putih terlihat rapi, Lani <strong>menjiplak</strong> sketsa motif kawung tersebut menggunakan kertas kalkir."
      },
      prompt: "Bacalah kalimat di atas dengan cermat! Arti kata menjiplak sesuai konteks kalimat tersebut adalah ....",
      options: {
        A: "mewarnai gambar menggunakan kuas dan cat air",
        B: "menggambar atau menulis garis-garis gambaran yang telah tersedia",
        C: "menggunting kertas mengikuti bentuk persegi panjang",
        D: "menghapus coretan pensil di atas kertas gambar"
      },
      answer: "B"
    },
    {
      id: 12,
      topic: "Pemahaman Bacaan",
      stimulus: {
        type: "quote",
        html: "Setiap sore setelah menyelesaikan pekerjaan rumah, Bima meluangkan waktu selama tiga puluh menit untuk membaca buku ensiklopedia dan cerita anak. Kebiasaan itu membuat Bima mengetahui banyak kosakata baru dan lebih mudah memahami pelajaran di sekolah."
      },
      prompt: "Bacalah narasi singkat di atas! Manfaat kegemaran membaca bagi peserta didik berdasarkan narasi tersebut adalah ....",
      options: {
        A: "menambah kosakata baru dan mempermudah pemahaman pelajaran",
        B: "mengurangi waktu istirahat dan bermain bersama keluarga",
        C: "membuat koleksi buku di kamar menjadi semakin penuh",
        D: "menggantikan seluruh kegiatan olahraga di luar ruangan"
      },
      answer: "A"
    },
    {
      id: 13,
      topic: "Etika Presentasi",
      stimulus: null,
      prompt: "Kelompok Melati mendapat giliran menyampaikan hasil diskusi mengenai hobi bermanfaat di depan kelas. Saat presentasi berlangsung, hal utama yang perlu diperhatikan agar etika berbicara terpenuhi dengan baik adalah ....",
      options: {
        A: "membaca catatan dengan cepat sambil menundukkan kepala",
        B: "berbicara dengan bahasa yang santun, suara jelas, dan menatap pendengar",
        C: "memotong pertanyaan teman sebelum selesai diucapkan",
        D: "berbicara berbisik-bisik hanya kepada anggota kelompok sendiri"
      },
      answer: "B"
    },
    {
      id: 14,
      topic: "Jurnal Membaca",
      stimulus: null,
      prompt: "Setelah selesai membaca sebuah buku, siswa kelas V diminta mengisi jurnal membaca sebagai bentuk dokumentasi literasi. Rincian komponen informasi yang wajib dituliskan dalam jurnal membaca adalah ....",
      options: {
        A: "harga buku, nama toko buku, dan alamat rumah pembaca",
        B: "judul buku, nama pengarang, penerbit, jumlah halaman, dan tanggapan isi buku",
        C: "daftar nilai ulangan harian dan jadwal piket kebersihan kelas",
        D: "nama teman sebangku, hobi orang tua, dan jenis alat tulis"
      },
      answer: "B"
    },
    {
      id: 15,
      topic: "Makna Imbuhan me-",
      stimulus: null,
      prompt: "Perhatikan empat pilihan kalimat berimbuhan me- berikut ini! Kalimat yang mengandung kata berimbuhan me- dengan makna \"membentuk atau menjadikan sesuatu\" adalah ....",
      options: {
        A: "Adik menangis tersedu-sedu karena balon merahnya meletus.",
        B: "Ayah membaca surat kabar di teras rumah pada pagi hari.",
        C: "Ibu membubur beras merah untuk sarapan adik yang sedang sakit.",
        D: "Burung merpati itu terbang tinggi melintasi pepohonan."
      },
      answer: "C"
    },
    {
      id: 16,
      topic: "Sinonim Kata",
      stimulus: {
        type: "list",
        items: [
          "(1) cermat - teliti",
          "(2) hemat - boros",
          "(3) jenaka - lucu",
          "(4) lincah - lamban"
        ]
      },
      prompt: "Perhatikan beberapa pasangan kata di atas! Pasangan kata yang memiliki hubungan makna sinonim (persamaan kata) dengan benar ditunjukkan oleh nomor ....",
      options: {
        A: "(1) dan (2)",
        B: "(1) dan (3)",
        C: "(2) dan (4)",
        D: "(3) dan (4)"
      },
      answer: "B"
    },
    {
      id: 17,
      topic: "Unsur Intrinsik Cerita",
      stimulus: {
        type: "quote",
        html: "Saat jam istirahat di halaman sekolah, Sari menemukan sebuah dompet cokelat terjatuh di dekat bangku taman. Meskipun tempat pensilnya sudah rusak dan ia ingin membeli yang baru, Sari segera menyerahkan dompet tersebut kepada guru piket agar dikembalikan kepada pemiliknya."
      },
      prompt: "Bacalah kutipan cerita pendek di atas! Unsur intrinsik yang tampak dominan dalam kutipan cerita pendek tersebut adalah ....",
      options: {
        A: "watak tokoh Sari yang jujur dan latar tempat di halaman sekolah",
        B: "watak tokoh Sari yang serakah dan latar tempat di ruang perpustakaan",
        C: "latar waktu pada malam hari dan amanat untuk menyembunyikan barang temuan",
        D: "alur mundur tentang perjalanan Sari berlibur ke luar kota"
      },
      answer: "A"
    },
    {
      id: 18,
      topic: "Memilih Sumber Referensi",
      stimulus: null,
      prompt: "Nadia mendapat tugas mencari referensi buku di perpustakaan untuk menyusun laporan bertema pelestarian lingkungan sekolah. Topik isi buku yang paling relevan dengan kebutuhan Nadia adalah ....",
      options: {
        A: "kumpulan resep kue tradisional Nusantara dari berbagai daerah",
        B: "teknik dasar permainan bola basket dan peraturan pertandingan resmi",
        C: "cara pemilahan sampah organik dan penghijauan taman sekolah",
        D: "kisah petualangan bajak laut mencari harta karun di pulau terpencil"
      },
      answer: "C"
    },
    {
      id: 19,
      topic: "Menanggapi Pendapat",
      stimulus: null,
      prompt: "Dalam diskusi kelas mengenai pilihan hobi, Edo mengusulkan kegiatan klub membaca buku, sedangkan Tono lebih menyukai kegiatan klub olahraga bulu tangkis. Kalimat tanggapan yang paling santun untuk menghargai perbedaan pendapat tersebut adalah ....",
      options: {
        A: "\"Usulmu itu tidak menarik sama sekali, Tono! Olahraga hanya membuat badan cepat lelah.\"",
        B: "\"Usul Tono tentang klub bulu tangkis sangat bagus untuk kebugaran tubuh, namun kita juga dapat menjadwalkan klub membaca agar wawasan ikut bertambah.\"",
        C: "\"Pendapat Edo terlalu membosankan karena membaca buku hanya cocok dilakukan sendirian di rumah.\"",
        D: "\"Sebaiknya Tono tidak perlu ikut berdiskusi lagi jika usulannya berbeda dengan pilihan teman-teman lain.\""
      },
      answer: "B"
    },
    {
      id: 20,
      topic: "Kata Dasar dan Imbuhan",
      stimulus: {
        type: "quote",
        html: "Setiap Minggu pagi, Rani membantu ayah berkebun di pekarangan rumah. Rani bertugas <strong>menyiram</strong> tanaman hias, sedangkan ayah <strong>menanam</strong> bibit cabai di dalam pot plastik."
      },
      prompt: "Bacalah teks narasi singkat di atas! Pernyataan yang tepat mengenai pembentukan kata dasar dan makna kata bercetak tebal pada teks tersebut adalah ....",
      options: {
        A: "kata menyiram berasal dari kata dasar siram yang bermakna melakukan pekerjaan mencurahkan air",
        B: "kata menyiram berasal dari kata dasar nyiram yang bermakna mencabut rumput liar di kebun",
        C: "kata menanam berasal dari kata dasar anam yang bermakna memetik buah yang sudah matang",
        D: "kata menanam berasal dari kata dasar tanam yang bermakna menebang pohon hingga ke akarnya"
      },
      answer: "A"
    },
    {
      id: 21,
      topic: "Alur Cerita Narasi",
      stimulus: {
        type: "quote",
        html: "Sepulang sekolah, Raka mendengar suara mengeong lirih dari balik semak di pinggir jalan. Ternyata seekor anak kucing berbulu putih mengalami luka ringan pada kaki kirinya. Raka segera membawanya pulang, membersihkan lukanya dengan kapas bersih, lalu memberinya semangkuk susu hangat. Beberapa hari kemudian, anak kucing itu kembali lincah bermain di teras rumah Raka."
      },
      prompt: "Bacalah teks narasi di atas dengan saksama! Pernyataan yang sesuai dengan alur cerita pada teks narasi tersebut adalah ....",
      options: {
        A: "Raka mengabaikan suara kucing dari balik semak karena terburu-buru pulang ke rumah",
        B: "Raka langsung melepaskan anak kucing tersebut ke pinggir jalan pada hari yang sama",
        C: "Raka merawat luka anak kucing yang ditemukannya di balik semak hingga kucing itu kembali lincah",
        D: "anak kucing berbulu hitam tersebut ditemukan Raka di halaman sekolah pada pagi hari"
      },
      answer: "C"
    },
    {
      id: 22,
      topic: "Musyawarah dan Diskusi",
      stimulus: {
        type: "quote",
        html: "Siswa kelas V mengadakan musyawarah untuk menata pojok baca di sudut ruang kelas. Ketua kelas mempersilakan setiap siswa menyampaikan usul secara bergantian. Seluruh siswa mendengarkan pendapat teman dengan tenang hingga akhirnya disepakati bahwa setiap siswa membawa satu buku bacaan dari rumah."
      },
      prompt: "Bacalah teks cerita kegiatan diskusi kelas V di atas! Sikap terpuji dan hasil kesepakatan yang sesuai dengan isi teks diskusi tersebut adalah ....",
      options: {
        A: "peserta diskusi saling menyela pembicaraan dan sepakat membeli lemari baru dari uang kas",
        B: "peserta diskusi mendengarkan usulan teman secara bergantian dan sepakat membawa satu buku bacaan dari rumah",
        C: "ketua kelas memaksakan pendapatnya sendiri agar seluruh siswa menyumbangkan meja belajar",
        D: "siswa kelas V menolak pembuatan pojok baca karena dianggap mengganggu waktu istirahat"
      },
      answer: "B"
    },
    {
      id: 23,
      topic: "Pesan Moral Teks Persuasi",
      stimulus: {
        type: "quote",
        html: "Mari kita biasakan membuang sampah pada tempatnya dan membawa botol minum sendiri dari rumah! Kebiasaan sederhana ini mampu mengurangi tumpukan sampah plastik di lingkungan sekolah sekaligus mencegah saluran air tersumbat saat hujan deras turun."
      },
      prompt: "Bacalah teks persuasi singkat di atas! Pesan moral yang terkandung dalam teks persuasi singkat tersebut adalah ....",
      options: {
        A: "kita sebaiknya membeli minuman kemasan plastik setiap hari agar praktis dibawa ke sekolah",
        B: "membuang sampah ke saluran air tidak berpengaruh terhadap pencegahan banjir saat hujan deras",
        C: "membiasakan membawa botol minum sendiri dan membuang sampah pada tempatnya dapat menjaga kelestarian lingkungan",
        D: "menjaga kebersihan lingkungan sekolah hanya menjadi tanggung jawab petugas kebersihan semata"
      },
      answer: "C"
    },
    {
      id: 24,
      topic: "Informasi Tersurat",
      stimulus: {
        type: "quote",
        html: "Mira memiliki hobi membuat kerajinan tangan dari barang bekas. Pada akhir pekan, ia mengumpulkan kardus bekas kemasan susu dan kain perca berwarna-warni. Dengan gunting, lem, dan ketelitian, Mira menyulap kardus tersebut menjadi tempat pensil yang rapi untuk hadiah ulang tahun adiknya."
      },
      prompt: "Bacalah teks narasi di atas! Rincian informasi yang tepat berdasarkan teks narasi tentang hobi Mira tersebut adalah ....",
      options: {
        A: "Mira membeli kardus baru di toko alat tulis untuk dijual kembali di pasar malam",
        B: "Mira memanfaatkan kardus bekas kemasan susu dan kain perca untuk membuat tempat pensil hadiah adiknya",
        C: "Mira membuat kerajinan tangan setiap hari Senin bersama teman-teman sekelasnya",
        D: "tempat pensil buatan Mira terbuat dari botol kaca dan kaleng bekas minuman"
      },
      answer: "B"
    },
    {
      id: 25,
      topic: "Fakta Tersurat",
      stimulus: {
        type: "quote",
        html: "Menekuni hobi yang positif memberikan banyak manfaat bagi perkembangan anak. Kegiatan seperti melukis, bermusik, atau merakit mainan edukatif dapat melatih konsentrasi, menyalurkan kreativitas, serta mengurangi rasa jenuh setelah belajar seharian di sekolah."
      },
      prompt: "Bacalah teks informasi tentang manfaat hobi di atas! Fakta tersurat yang sesuai dengan isi teks bacaan tersebut adalah ....",
      options: {
        A: "menekuni hobi positif dapat melatih konsentrasi, menyalurkan kreativitas, dan mengurangi rasa jenuh",
        B: "kegiatan melukis dan bermusik hanya dapat dilakukan oleh orang dewasa di waktu luang",
        C: "menekuni hobi setelah pulang sekolah akan membuat siswa semakin jenuh dan malas belajar",
        D: "merakit mainan edukatif tidak memberikan manfaat apa pun bagi perkembangan kreativitas anak"
      },
      answer: "A"
    },
    {
      id: 26,
      topic: "Sinonim dalam Kalimat",
      stimulus: {
        type: "quote",
        html: "Rendi selalu belajar dengan <strong>tekun</strong> setiap malam menjelang ujian."
      },
      prompt: "Perhatikan kalimat di atas! Padanan kata (sinonim) yang paling tepat untuk menggantikan kata bercetak tebal tanpa mengubah arti kalimat tersebut adalah ....",
      options: {
        A: "malas",
        B: "gigih",
        C: "ceroboh",
        D: "ragu"
      },
      answer: "B"
    },
    {
      id: 27,
      topic: "Majas dalam Puisi",
      stimulus: null,
      prompt: "Dalam sebuah puisi terdapat larik bermajas \"Mentari tersenyum menyapa pagi\". Gambaran suasana yang disampaikan oleh ungkapan bermajas tersebut adalah suasana pagi yang ....",
      options: {
        A: "mendung dan menakutkan",
        B: "cerah, hangat, dan penuh semangat",
        C: "sunyi, gelap, dan mencekam",
        D: "dingin disertai hujan badai"
      },
      answer: "B"
    },
    {
      id: 28,
      topic: "Profesi Perbukuan",
      stimulus: null,
      prompt: "Profesi perbukuan yang bertugas memeriksa, menyelaraskan kalimat, serta memperbaiki kesalahan ejaan dan tanda baca pada naskah sebelum buku dicetak adalah ....",
      options: {
        A: "ilustrator",
        B: "penyunting (editor)",
        C: "pencetak buku",
        D: "penerbit"
      },
      answer: "B"
    },
    {
      id: 29,
      topic: "Artikulasi Presentasi",
      stimulus: null,
      prompt: "Saat mempresentasikan hasil diskusi kelompok di depan kelas, pembicara perlu melafalkan kata-kata dengan artikulasi yang jelas. Tujuan utama hal tersebut adalah agar ....",
      options: {
        A: "waktu presentasi segera selesai tanpa ada sesi tanya jawab",
        B: "suara pembicara terdengar paling keras hingga mengganggu kelas sebelah",
        C: "pesan dan isi materi diskusi dapat dipahami dengan tepat oleh seluruh pendengar",
        D: "pembicara tidak perlu menyiapkan catatan atau ringkasan materi diskusi"
      },
      answer: "C"
    },
    {
      id: 30,
      topic: "Majas Metafora",
      stimulus: {
        type: "quote",
        html: "\"Semangat para siswa adalah api yang terus menyala!\""
      },
      prompt: "Perhatikan kalimat bermajas metafora di atas! Makna tersirat dari ungkapan metafora pada kalimat tersebut adalah ....",
      options: {
        A: "ruangan kelas menjadi panas karena adanya kobaran api",
        B: "kemauan dan tekad belajar para siswa sangat besar serta tidak mudah padam",
        C: "para siswa sedang menyalakan api unggun di halaman sekolah",
        D: "semangat belajar siswa cepat menghilang saat menghadapi kesulitan"
      },
      answer: "B"
    },
    {
      id: 31,
      topic: "Nilai Positif Hobi",
      stimulus: null,
      prompt: "Gilang memiliki hobi membaca buku di perpustakaan, sedangkan Bagas gemar berolahraga bulu tangkis secara rutin. Persamaan nilai positif yang diperoleh keduanya dari kegiatan hobi tersebut adalah ....",
      options: {
        A: "keduanya sama-sama melatih kedisiplinan, ketekunan, dan mengisi waktu luang dengan hal bermanfaat",
        B: "keduanya sama-sama membutuhkan lapangan luas dan peralatan olahraga yang mahal",
        C: "keduanya sama-sama dilakukan dengan cara duduk tenang di dalam ruang perpustakaan",
        D: "keduanya sama-sama bertujuan untuk mengurangi jam istirahat tidur di malam hari"
      },
      answer: "A"
    },
    {
      id: 32,
      topic: "Apresiasi Karya Teman",
      stimulus: null,
      prompt: "Ketika melihat karya lukisan teman yang perpaduan warnanya masih kurang rapi, bentuk tanggapan atau apresiasi yang santun untuk menghargai karyanya adalah ....",
      options: {
        A: "\"Lukisanmu masih berantakan sekali, sebaiknya kamu tidak usah ikut lomba menggambar.\"",
        B: "\"Gambar pemandanganmu sudah bagus dan kreatif, akan lebih indah lagi jika pewarnaannya dirapikan perlahan.\"",
        C: "\"Warna yang kamu pilih sangat aneh sehingga lukisan ini tidak menarik untuk dilihat.\"",
        D: "\"Mengapa kamu mewarnai gambar seperti anak kecil yang baru belajar memegang pensil warna?\""
      },
      answer: "B"
    },
    {
      id: 33,
      topic: "Menyampaikan Kesimpulan",
      stimulus: null,
      prompt: "Sebelum menyampaikan kesimpulan hasil diskusi di depan kelas, hal penting yang wajib dilakukan oleh penyaji agar informasi berjalan jelas dan efektif adalah ....",
      options: {
        A: "menghapus seluruh catatan usulan anggota kelompok yang berbeda pendapat",
        B: "merangkum pokok-pokok pikiran utama yang telah disepakati bersama secara runtut",
        C: "menghafalkan seluruh isi buku pelajaran dari halaman pertama hingga terakhir",
        D: "meminta kelompok lain untuk tidak mengajukan pertanyaan setelah presentasi selesai"
      },
      answer: "B"
    },
    {
      id: 34,
      topic: "Dokumentasi Literasi",
      stimulus: null,
      prompt: "Kegiatan mencatat identitas buku (seperti judul, nama penulis, penerbit, dan jumlah halaman) beserta ringkasan isi dan tanggapan pribadi atas buku yang telah dibaca disebut ....",
      options: {
        A: "jadwal pelajaran",
        B: "jurnal membaca",
        C: "daftar pustaka",
        D: "kamus saku"
      },
      answer: "B"
    },
    {
      id: 35,
      topic: "Makna Kata dalam Kalimat",
      stimulus: {
        type: "quote",
        html: "Ayah <strong>mengolah</strong> botol plastik bekas menjadi pot tanaman gantung yang indah."
      },
      prompt: "Perhatikan kalimat di atas! Makna kata mengolah sesuai konteks kalimat tersebut adalah ....",
      options: {
        A: "membuang barang-barang yang sudah tidak terpakai ke tempat sampah",
        B: "mengerjakan atau mengubah suatu bahan menjadi barang lain yang lebih berguna",
        C: "mengumpulkan botol plastik untuk ditimbun di gudang belakang rumah",
        D: "membeli pot tanaman baru dari toko perlengkapan berkebun"
      },
      answer: "B"
    },
    {
      id: 36,
      topic: "Pengembangan Bakat dan Hobi",
      stimulus: null,
      prompt: "Banyak siswa kelas V memiliki beragam bakat dan hobi, seperti menggambar, menulis cerita, membuat kerajinan, dan bermain musik, namun belum memiliki wadah kegiatan rutin di sekolah. Gagasan kegiatan pengembangan hobi beserta manfaat logisnya yang paling tepat diterapkan di sekolah adalah ....",
      options: {
        A: "mengadakan ekstrakurikuler klub minat dan bakat setiap pekan untuk melatih kreativitas serta rasa percaya diri siswa",
        B: "melarang siswa membawa perlengkapan menggambar atau alat musik agar fokus menghafal rumus saja",
        C: "mengganti seluruh jam pelajaran olahraga dan seni budaya dengan ujian tertulis setiap hari",
        D: "mewajibkan semua siswa memiliki satu hobi yang sama persis tanpa memperhatikan minat masing-masing"
      },
      answer: "A"
    },
    {
      id: 37,
      topic: "Argumentasi Persuasif",
      stimulus: null,
      prompt: "Teman sebangkumu beranggapan bahwa membaca buku cerita maupun buku pengetahuan itu membosankan dan hanya membuang waktu bermain. Kalimat argumentasi persuasif yang paling santun dan tepat untuk meyakinkan temanmu adalah ....",
      options: {
        A: "\"Kamu pasti akan mendapat nilai jelek terus kalau malas membaca buku seperti itu!\"",
        B: "\"Jangan berteman denganku lagi kalau kamu masih menganggap kegiatan membaca itu membosankan!\"",
        C: "\"Yuk, kita coba baca buku cerita bergambar bersama saat istirahat! Membaca itu seru karena menambah wawasan dan imajinasi kita.\"",
        D: "\"Semua anak yang tidak suka membaca buku pasti tidak memiliki pengetahuan apa pun tentang dunia.\""
      },
      answer: "C"
    },
    {
      id: 38,
      topic: "Menceritakan Karakter Tokoh",
      stimulus: null,
      prompt: "Andaikan kamu baru saja selesai membaca buku cerita tentang seorang tokoh yang pantang menyerah dan gemar menolong sesama. Urutan tahapan yang runtut untuk menceritakan kembali karakter tokoh tersebut kepada teman-temanmu adalah ....",
      options: {
        A: "langsung menutup cerita dengan pesan moral tanpa menyebutkan judul buku dan nama tokohnya",
        B: "menyebutkan judul buku dan nama tokoh, menjelaskan sifat tokoh, lalu memberikan contoh peristiwa dalam cerita yang membuktikan sifat tersebut",
        C: "menceritakan akhir cerita secara acak terlebih dahulu, kemudian baru menebak-nebak nama pengarang bukunya",
        D: "membacakan seluruh halaman buku kata demi kata dari awal hingga akhir tanpa menjelaskan watak tokohnya"
      },
      answer: "B"
    },
    {
      id: 39,
      topic: "Refleksi Kebiasaan Belajar",
      stimulus: null,
      prompt: "Dalam jurnal harianmu, kamu menuliskan pengalaman kegagalan menyelesaikan tugas sekolah tepat waktu karena terlalu lama bermain. Langkah refleksi diri yang paling tepat untuk perbaikan kebiasaan belajarmu di masa mendatang adalah ....",
      options: {
        A: "menyalahkan guru karena memberikan tugas sekolah yang dianggap terlalu sulit dikerjakan",
        B: "tetap bermain sepuasnya sepulang sekolah dan baru mengerjakan tugas saat jam pelajaran dimulai",
        C: "membuat jadwal belajar harian, membatasi waktu bermain, dan memprioritaskan penyelesaian tugas lebih awal",
        D: "meminta orang tua atau teman sebangku untuk mengerjakan seluruh tugas sekolah agar cepat selesai"
      },
      answer: "C"
    },
    {
      id: 40,
      topic: "Peluluhan Imbuhan me-",
      stimulus: {
        type: "quote",
        html: "Kakak <strong>mengirim</strong> paket buku bacaan untuk adik sepupunya yang tinggal di luar kota."
      },
      prompt: "Perhatikan kalimat di atas! Uraian yang tepat mengenai kata dasar dan makna imbuhan me- pada kata mengirim adalah ....",
      options: {
        A: "berasal dari kata dasar kirim (huruf awal /k/ luluh menjadi /ng/) dan bermakna melakukan suatu tindakan menyampaikan sesuatu",
        B: "berasal dari kata dasar ngirim dan bermakna menjadi seperti benda yang disebutkan pada kata dasar",
        C: "berasal dari kata dasar irim dan bermakna berada dalam keadaan sedih atau terharu",
        D: "berasal dari kata dasar kirim (tanpa peluluhan huruf) dan bermakna menghasilkan suara tertentu"
      },
      answer: "A"
    }
  ]
};
