/* Bank Soal Kelas V SD: Bahasa Indonesia, PJOK, PLBJ, Bahasa Inggris, Seni Rupa, IPAS, dan Matematika (Pilihan Ganda + Kunci Jawaban) */
window.QUIZ_BANK = {
  bahasa_indonesia: {
    id: "bahasa_indonesia",
    label: "Bahasa Indonesia",
    shortDesc: "UTS Kurikulum Merdeka (Bab 1 sampai Bab 3)",
    fullTitle: "Latihan Soal UTS Bahasa Indonesia",
    subtitle: "Kelas V SD, Kurikulum Merdeka Bab 1 sampai Bab 3",
    timePerQuestionSec: 60,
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
  },

  pjok: {
    id: "pjok",
    label: "PJOK",
    shortDesc: "ASAS Ganjil (Bola Voli, Sepak Bola, Bulu Tangkis, Kebugaran)",
    fullTitle: "Latihan Soal ASAS Ganjil PJOK",
    subtitle: "Pendidikan Jasmani, Olahraga, dan Kesehatan Kelas V SD",
    timePerQuestionSec: 60,
    questions: [
      {
        id: 1,
        topic: "Kombinasi Gerak Bola Voli",
        stimulus: {
          type: "table",
          headers: ["Nomor", "Pasangan Gerak Dasar dalam Bola Voli"],
          rows: [
            ["(1)", "Menekuk kedua lutut di tempat dan mengayunkan kedua lengan ke atas"],
            ["(2)", "Berlari mengejar arah bola lalu melakukan passing bawah"],
            ["(3)", "Berdiri tegak sambil memutar pergelangan tangan sebelum bertanding"],
            ["(4)", "Membungkukkan badan di tempat lalu meluruskan kedua siku"]
          ]
        },
        prompt: "Perhatikan tabel pasangan variasi dan kombinasi gerak dasar dalam permainan bola voli di atas! Berdasarkan tabel tersebut, kombinasi gerak dasar lokomotor dan manipulatif dalam permainan bola voli ditunjukkan oleh nomor ....",
        options: {
          A: "(1)",
          B: "(2)",
          C: "(3)",
          D: "(4)"
        },
        answer: "B"
      },
      {
        id: 2,
        topic: "Kombinasi Gerak Bola Voli",
        stimulus: null,
        prompt: "Saat menerima bola servis lawan, seorang pemain bola voli melangkahkan kaki ke samping kanan lalu memantulkan bola menggunakan kedua lengan (passing bawah). Jenis kombinasi gerak dasar yang dilakukan pemain tersebut adalah ....",
        options: {
          A: "lokomotor dan manipulatif",
          B: "non-lokomotor dan lokomotor",
          C: "non-lokomotor dan keseimbangan",
          D: "manipulatif dan kelenturan"
        },
        answer: "A"
      },
      {
        id: 3,
        topic: "Servis Bawah Bola Voli",
        stimulus: {
          type: "image",
          image: {
            src: "assets/pjok-soal-3.png",
            width: 1376,
            height: 768,
            alt: "Ilustrasi tiga tahapan gerakan servis bawah bola voli: memegang bola di depan badan, mengayunkan lengan dari belakang ke depan untuk memukul bola, dan gerak lanjutan setelah bola melambung"
          },
          caption: "Gambar rangkaian gerakan servis bawah bola voli"
        },
        prompt: "Perhatikan gambar rangkaian gerakan servis bawah permainan bola voli di atas! Kombinasi gerak dasar non-lokomotor dan manipulatif yang tampak pada rangkaian gerakan tersebut adalah ....",
        options: {
          A: "berlari kencang dan melompat tinggi melewati net",
          B: "mengayunkan lengan dari belakang ke depan dan memukul bola",
          C: "melompat di tempat dan menangkap bola dengan dua tangan",
          D: "berjalan mundur dan menggiring bola dengan ujung kaki"
        },
        answer: "B"
      },
      {
        id: 4,
        topic: "Urutan Passing Bawah Voli",
        stimulus: {
          type: "list",
          items: [
            "1. Ayunkan kedua lengan secara bersamaan dari bawah ke atas hingga setinggi bahu saat bola datang.",
            "2. Berdiri dengan kedua kaki dibuka selebar bahu dan lutut sedikit ditekuk.",
            "3. Rapatkan dan luruskan kedua lengan di depan badan hingga kedua ibu jari sejajar.",
            "4. Arahkan pandangan ke bola dan perkenaan bola tepat pada bagian lengan bawah di atas pergelangan tangan."
          ]
        },
        prompt: "Perhatikan langkah-langkah teknik dasar passing bawah bola voli secara acak di atas! Urutan tahapan pelaksanaan passing bawah yang benar adalah ....",
        options: {
          A: "(1) - (2) - (3) - (4)",
          B: "(2) - (3) - (4) - (1)",
          C: "(2) - (4) - (1) - (3)",
          D: "(3) - (2) - (1) - (4)"
        },
        answer: "B"
      },
      {
        id: 5,
        topic: "Teknik Dasar Sepak Bola",
        stimulus: null,
        prompt: "Dalam permainan sepak bola, bagian kaki yang paling tepat digunakan untuk memberikan umpan jarak pendek yang akurat kepada rekan setim adalah ....",
        options: {
          A: "tumit kaki",
          B: "ujung jari kaki",
          C: "kaki bagian dalam",
          D: "punggung kaki bagian atas"
        },
        answer: "C"
      },
      {
        id: 6,
        topic: "Teknik Pukulan Bulu Tangkis",
        stimulus: null,
        prompt: "Dalam permainan bulu tangkis, pukulan pelan dan halus yang diarahkan agar kok jatuh tipis tepat di area depan dekat net lawan disebut ....",
        options: {
          A: "smash",
          B: "lob",
          C: "netting",
          D: "drive"
        },
        answer: "C"
      },
      {
        id: 7,
        topic: "Servis Pendek Bulu Tangkis",
        stimulus: null,
        prompt: "Menurut peraturan permainan bulu tangkis, posisi perkenaan shuttlecock dan kepala raket yang benar saat melakukan servis pendek (short service) adalah ....",
        options: {
          A: "di atas kepala dengan ayunan tenaga penuh",
          B: "sejajar dengan bahu dan lengan diayunkan dari belakang",
          C: "di bawah pinggang dengan kepala raket lebih rendah dari gagang pegangan",
          D: "di belakang punggung sambil melompat ke atas"
        },
        answer: "C"
      },
      {
        id: 8,
        topic: "Ciri Pukulan Bulu Tangkis",
        stimulus: {
          type: "list",
          items: [
            "(1) Bola/kok dipukul dari atas kepala.",
            "(2) Dilakukan dengan ayunan cepat dan tenaga besar.",
            "(3) Arah laju kok menukik tajam ke bidang lapangan lawan untuk mematikan permainan."
          ]
        },
        prompt: "Perhatikan ciri-ciri teknik pukulan dalam permainan bulu tangkis di atas! Jenis pukulan bulu tangkis yang memiliki ciri-ciri tersebut adalah ....",
        options: {
          A: "pukulan smash",
          B: "pukulan lob",
          C: "pukulan servis pendek",
          D: "pukulan netting"
        },
        answer: "A"
      },
      {
        id: 9,
        topic: "Pukulan Lob Bulu Tangkis",
        stimulus: null,
        prompt: "Tujuan utama melakukan pukulan lob yang melambung tinggi ke arah garis belakang lapangan lawan dalam permainan bulu tangkis adalah ....",
        options: {
          A: "menjatuhkan kok tepat di depan garis servis lawan",
          B: "mendorong lawan mundur ke belakang sehingga area depan lawan terbuka dan memberi waktu untuk kembali ke posisi siap",
          C: "memukul kok mendatar cepat agar lawan tidak sempat mengayunkan raket",
          D: "menghentikan permainan sementara waktu saat bola menyentuh net"
        },
        answer: "B"
      },
      {
        id: 10,
        topic: "Teknik Servis Bola Voli",
        stimulus: {
          type: "image",
          image: {
            src: "assets/pjok-soal-10.png",
            width: 1376,
            height: 768,
            alt: "Ilustrasi tiga tahapan gerakan servis permainan bola voli: memegang bola di depan bahu, melambungkan bola ke atas sambil menarik tangan kanan ke belakang kepala, lalu memukul bola di atas kepala"
          },
          caption: "Gambar rangkaian gerakan servis permainan bola voli"
        },
        prompt: "Perhatikan gambar rangkaian tahapan gerakan servis permainan bola voli di atas! Nama teknik dasar permainan bola voli yang ditunjukkan pada gambar rangkaian tersebut adalah ....",
        options: {
          A: "passing bawah",
          B: "servis bawah",
          C: "servis atas",
          D: "membendung (blocking)"
        },
        answer: "C"
      },
      {
        id: 11,
        topic: "Peralatan Bola Voli",
        stimulus: {
          type: "table",
          headers: ["Nomor", "Nama Peralatan Olahraga"],
          rows: [
            ["(1)", "Bola voli dan net (jaring) beserta tiangnya"],
            ["(2)", "Raket dan shuttlecock (kok)"],
            ["(3)", "Tongkat pemukul kayu dan bola kasti"],
            ["(4)", "Bet pingpong dan bola seluloid kecil"]
          ]
        },
        prompt: "Perhatikan tabel daftar peralatan olahraga di atas! Peralatan yang digunakan dalam permainan bola voli ditunjukkan oleh nomor ....",
        options: {
          A: "(1)",
          B: "(2)",
          C: "(3)",
          D: "(4)"
        },
        answer: "A"
      },
      {
        id: 12,
        topic: "Menghentikan Bola Sepak Bola",
        stimulus: null,
        prompt: "Saat menerima operan teman yang datang bergulir menyusur tanah dalam permainan sepak bola, bagian kaki yang paling tepat untuk menahan (menghentikan) bola adalah ....",
        options: {
          A: "ujung jari kaki atau tumit",
          B: "telapak kaki atau kaki bagian dalam",
          C: "lutut bagian samping",
          D: "tulang kering"
        },
        answer: "B"
      },
      {
        id: 13,
        topic: "Menggiring Bola (Dribbling)",
        stimulus: null,
        prompt: "Tujuan utama seorang pemain melakukan teknik dasar menggiring bola (dribbling) dalam pertandingan sepak bola adalah ....",
        options: {
          A: "melempar bola dari luar garis samping ke dalam lapangan",
          B: "membawa bola mendekati daerah pertahanan lawan, melewati lawan, dan mencari peluang umpan atau tembakan",
          C: "menahan bola di dalam kotak penalti menggunakan kedua tangan",
          D: "menghentikan pertandingan ketika bola keluar melewati garis gawang"
        },
        answer: "B"
      },
      {
        id: 14,
        topic: "Gerak Manipulatif Sepak Bola",
        stimulus: null,
        prompt: "Gerak dasar manipulatif yang paling dominan dilakukan oleh para pemain dalam permainan sepak bola dan futsal adalah ....",
        options: {
          A: "menendang, menggiring, dan menghentikan bola",
          B: "memukul bola dengan raket dan melakukan servis",
          C: "memantulkan bola dengan tangan sambil berlari",
          D: "melempar bola kecil dan menangkap dengan sarung tangan"
        },
        answer: "A"
      },
      {
        id: 15,
        topic: "Teknik Menendang ke Gawang",
        stimulus: null,
        prompt: "Istilah teknik menendang bola dengan keras dan terarah ke gawang lawan untuk mencetak gol dalam permainan sepak bola dan futsal adalah ....",
        options: {
          A: "passing",
          B: "dribbling",
          C: "controlling",
          D: "shooting"
        },
        answer: "D"
      },
      {
        id: 16,
        topic: "Studi Kasus Sepak Bola",
        stimulus: {
          type: "quote",
          html: "Pada menit akhir pertandingan, tim Raka melakukan serangan balik cepat (<em>counter attack</em>). Raka yang menguasai bola kini berhadapan langsung 1 lawan 1 dengan seorang bek lawan di depan kotak penalti, sedangkan penjaga gawang lawan masih berdiri di garis gawang dan belum ada rekan setim yang menyusul di dekatnya."
        },
        prompt: "Bacalah studi kasus pertandingan sepak bola di atas! Keputusan taktis terbaik yang seharusnya diambil oleh Raka adalah ....",
        options: {
          A: "menendang bola keluar garis samping lapangan agar permainan berhenti",
          B: "melakukan gerak tipu dan menggiring bola melewati bek lawan, lalu segera menembak ke arah gawang",
          C: "berhenti berlari di tengah lapangan dan menunggu seluruh pemain lawan kembali bertahan",
          D: "mengumpan bola kembali jauh ke arah penjaga gawang tim sendiri"
        },
        answer: "B"
      },
      {
        id: 17,
        topic: "Strategi Bertahan Bulu Tangkis",
        stimulus: null,
        prompt: "Dalam pertandingan bulu tangkis, Dimas sedang berada di area belakang lapangan. Tiba-tiba lawan melakukan pukulan drop shot sehingga kok meluncur pelan jatuh ke area depan dekat net Dimas. Keputusan gerak terbaik yang harus dilakukan Dimas adalah ....",
        options: {
          A: "tetap berdiri diam di garis belakang sambil menunggu kok memantul",
          B: "melangkah cepat ke depan (lunge) menjangkau kok sebelum jatuh ke lantai, lalu mengembalikannya dengan netting atau mengangkat kok (lob)",
          C: "mundur ke belakang garis lapangan untuk mengambil awalan smash",
          D: "melompat setinggi-tingginya di tempat sambil mengayunkan raket ke bawah"
        },
        answer: "B"
      },
      {
        id: 18,
        topic: "Strategi Menyerang Bulu Tangkis",
        stimulus: null,
        prompt: "Saat reli berlangsung dalam permainan bulu tangkis, kamu melihat posisi lawan berada jauh di sudut belakang lapangan sehingga area depan dekat net lawan kosong. Jenis pukulan yang paling efektif untuk memperoleh poin pada situasi tersebut adalah ....",
        options: {
          A: "pukulan lob tinggi kembali ke arah belakang tempat lawan berdiri",
          B: "pukulan servis panjang menuju garis belakang lawan",
          C: "pukulan drop shot atau netting yang jatuh pelan di area depan dekat net lawan",
          D: "pukulan lambung tepat ke tengah badan lawan"
        },
        answer: "C"
      },
      {
        id: 19,
        topic: "Pukulan Drive Bulu Tangkis",
        stimulus: null,
        prompt: "Jenis pukulan dalam permainan bulu tangkis yang dilakukan secara cepat, mendatar, dan meluncur menyusur tipis di atas net disebut pukulan ....",
        options: {
          A: "drive",
          B: "lob",
          C: "drop shot",
          D: "servis tinggi"
        },
        answer: "A"
      },
      {
        id: 20,
        topic: "Komponen Kebugaran Jasmani",
        stimulus: null,
        prompt: "Seorang pemain sayap sepak bola mampu menggiring bola dengan cepat sambil berbelok-belok mengubah arah secara tiba-tiba untuk melewati dua pemain bertahan tanpa kehilangan keseimbangan. Komponen kebugaran jasmani yang paling dominan digunakan pemain tersebut adalah ....",
        options: {
          A: "kelenturan (flexibility)",
          B: "kelincahan (agility)",
          C: "kekuatan otot lengan",
          D: "daya tahan jantung jangka panjang"
        },
        answer: "B"
      },
      {
        id: 21,
        topic: "Latihan Daya Tahan Tubuh",
        stimulus: null,
        prompt: "Contoh bentuk latihan kebugaran jasmani yang paling tepat untuk meningkatkan daya tahan tubuh (daya tahan jantung dan paru-paru) adalah ....",
        options: {
          A: "berdiri dengan satu kaki sambil merentangkan tangan",
          B: "lari santai (jogging) secara teratur selama 15-20 menit",
          C: "mencium lutut dalam posisi duduk selonjor",
          D: "berjalan di atas balok titian sempit"
        },
        answer: "B"
      },
      {
        id: 22,
        topic: "Latihan Keseimbangan Tubuh",
        stimulus: null,
        prompt: "Aktivitas latihan yang secara khusus bertujuan untuk melatih komponen keseimbangan tubuh adalah ....",
        options: {
          A: "sikap kapal terbang (berdiri satu kaki, badan condong ke depan, tangan direntangkan)",
          B: "lari cepat jarak 40 meter",
          C: "mengangkat beban berat berulang kali",
          D: "melakukan gerakan sit up selama 1 menit"
        },
        answer: "A"
      },
      {
        id: 23,
        topic: "Tujuan Latihan Shuttle Run",
        stimulus: null,
        prompt: "Latihan lari bolak-balik memindahkan benda dalam jarak pendek (shuttle run) memiliki tujuan utama untuk melatih ....",
        options: {
          A: "kelenturan persendian bahu",
          B: "kekuatan otot punggung bawah",
          C: "kelincahan dan kemampuan mengubah arah gerak secara cepat",
          D: "keseimbangan statis di atas satu kaki"
        },
        answer: "C"
      },
      {
        id: 24,
        topic: "Pengaturan Kecepatan Lari",
        stimulus: null,
        prompt: "Saat mengikuti latihan lari jarak jauh untuk melatih daya tahan, Andi langsung berlari dengan kecepatan penuh (sprint) sejak garis start. Akibat yang paling mungkin terjadi pada Andi adalah ....",
        options: {
          A: "tenaga cepat habis, napas terengah-engah, dan tidak mampu mempertahankan kecepatan hingga garis finis",
          B: "detak jantung menjadi semakin lambat dan tubuh terasa segar hingga akhir",
          C: "otot kaki menjadi jauh lebih lentur sebelum mencapai jarak setengah lintasan",
          D: "waktu tempuh otomatis menjadi lebih cepat tanpa mengalami kelelahan"
        },
        answer: "A"
      },
      {
        id: 25,
        topic: "Studi Kasus Kekuatan & Daya Tahan Otot",
        stimulus: {
          type: "quote",
          html: "Budi membantu guru memindahkan 5 dus buku yang cukup berat dari ruang perpustakaan ke ruang kelas V secara berulang kali tanpa berhenti."
        },
        prompt: "Bacalah studi kasus aktivitas fisik di atas! Perbedaan komponen kebugaran jasmani yang bekerja saat Budi mengangkat satu dus buku berat dan saat memindahkannya berulang kali tanpa berhenti adalah ....",
        options: {
          A: "keseimbangan otot dan kelenturan otot",
          B: "kekuatan otot saat mengangkat beban berat, serta daya tahan otot saat memindahkannya berulang kali",
          C: "kecepatan lari saat mengangkat dus, serta kelincahan saat meletakkan dus",
          D: "daya tahan jantung saat mengangkat satu dus, serta kelenturan saat berjalan"
        },
        answer: "B"
      },
      {
        id: 26,
        topic: "Umpan Pendek Sepak Bola",
        stimulus: null,
        prompt: "Untuk memberikan umpan jarak pendek yang akurat kepada teman satu tim dalam permainan sepak bola, bagian kaki yang paling tepat digunakan adalah ....",
        options: {
          A: "kaki bagian dalam",
          B: "tumit bagian belakang",
          C: "ujung jari kaki",
          D: "lutut bagian depan"
        },
        answer: "A"
      },
      {
        id: 27,
        topic: "Pukulan Lob (Clear)",
        stimulus: null,
        prompt: "Pukulan dari belakang lapangan dalam permainan bulu tangkis yang mendorong kok melambung jauh ke area belakang lapangan lawan disebut pukulan ....",
        options: {
          A: "netting",
          B: "lob (clear)",
          C: "drop shot",
          D: "drive"
        },
        answer: "B"
      },
      {
        id: 28,
        topic: "Istilah Menendang ke Gawang",
        stimulus: null,
        prompt: "Nama teknik menendang bola dengan keras dan terarah ke gawang lawan untuk mencetak gol dalam permainan sepak bola dan futsal adalah ....",
        options: {
          A: "heading",
          B: "dribbling",
          C: "shooting",
          D: "throw in"
        },
        answer: "C"
      },
      {
        id: 29,
        topic: "Latihan Kekuatan Otot Perut",
        stimulus: null,
        prompt: "Contoh gerakan latihan kebugaran jasmani yang bertujuan untuk melatih kekuatan otot perut adalah ....",
        options: {
          A: "sit up dan plank",
          B: "lari bolak-balik dan lompat tali",
          C: "berdiri satu kaki dan sikap lilin",
          D: "berjalan di atas balok titian"
        },
        answer: "A"
      },
      {
        id: 30,
        topic: "Induk Organisasi Sepak Bola",
        stimulus: null,
        prompt: "Nama induk organisasi resmi cabang olahraga sepak bola di Indonesia adalah ....",
        options: {
          A: "PBVSI",
          B: "PBSI",
          C: "PSSI",
          D: "PERBASI"
        },
        answer: "C"
      },
      {
        id: 31,
        topic: "Teknik Serangan Bola Voli",
        stimulus: null,
        prompt: "Istilah gerakan melompat dan memukul bola voli dengan keras serta menukik dari atas net ke daerah lapangan lawan disebut ....",
        options: {
          A: "passing atas",
          B: "servis bawah",
          C: "blocking",
          D: "smash"
        },
        answer: "D"
      },
      {
        id: 32,
        topic: "Latihan Kelincahan",
        stimulus: null,
        prompt: "Contoh bentuk latihan kebugaran jasmani yang digunakan untuk meningkatkan kelincahan (agility) adalah ....",
        options: {
          A: "lari zig-zag dan lari bolak-balik (shuttle run)",
          B: "tidur telentang dan mencium lutut",
          C: "mengangkat barbel sambil duduk diam",
          D: "berdiri dengan satu kaki memejamkan mata"
        },
        answer: "A"
      },
      {
        id: 33,
        topic: "Perkenaan Passing Bawah Voli",
        stimulus: null,
        prompt: "Saat melakukan teknik dasar passing bawah bola voli, titik perkenaan bola yang paling ideal adalah pada bagian ....",
        options: {
          A: "ujung jari-jari tangan yang terbuka",
          B: "lengan bawah tepat di atas pergelangan tangan",
          C: "siku bagian atas dekat bahu",
          D: "punggung telapak tangan yang dikepalkan"
        },
        answer: "B"
      },
      {
        id: 34,
        topic: "Peningkatan Daya Tahan Jantung",
        stimulus: null,
        prompt: "Siti sering merasa cepat lelah dan napasnya mudah terengah-engah meskipun baru melakukan aktivitas ringan seperti naik tangga sekolah. Komponen kebugaran jasmani yang perlu ditingkatkan Siti beserta cara latihannya yang tepat adalah ....",
        options: {
          A: "kelenturan tubuh, dilatih dengan mencium lutut setiap malam",
          B: "keseimbangan tubuh, dilatih dengan sikap kapal terbang selama 10 detik",
          C: "daya tahan jantung dan paru-paru, dilatih dengan lari santai (jogging) atau bersepeda secara teratur",
          D: "kekuatan otot jari, dilatih dengan meremas bola karet sambil duduk"
        },
        answer: "C"
      },
      {
        id: 35,
        topic: "Pukulan Pembuka Bulu Tangkis",
        stimulus: null,
        prompt: "Istilah teknik dasar pukulan pembuka untuk memulai permainan bulu tangkis disebut ....",
        options: {
          A: "servis",
          B: "smash",
          C: "netting",
          D: "drive"
        },
        answer: "A"
      },
      {
        id: 36,
        topic: "Strategi Bulu Tangkis Tunggal",
        stimulus: null,
        prompt: "Dalam pertandingan bulu tangkis tunggal, kamu mengamati bahwa lawan selalu berdiri agak jauh di belakang dan selalu terlambat berlari maju setiap kali mengantisipasi kok yang jatuh di area depan dekat net. Strategi pukulan yang paling tepat diterapkan beserta alasannya adalah ....",
        options: {
          A: "terus melakukan pukulan lob tinggi ke belakang agar lawan tetap nyaman di posisinya",
          B: "mengarahkan pukulan drop shot atau netting ke area depan dekat net agar lawan kesulitan menjangkau kok sehingga peluang mencetak poin lebih besar",
          C: "melakukan servis panjang secara berulang ke garis belakang lapangan lawan",
          D: "memukul kok keluar garis samping lapangan agar permainan segera selesai"
        },
        answer: "B"
      },
      {
        id: 37,
        topic: "Variasi & Kombinasi Bola Voli",
        stimulus: null,
        prompt: "Berikut ini yang merupakan tiga contoh variasi dan kombinasi pola gerak dasar dalam permainan bola voli yang benar adalah ....",
        options: {
          A: "berlari dan passing bawah; melompat dan melakukan smash; mengayunkan lengan dan melakukan servis bawah",
          B: "menggiring bola dengan kaki; menendang bola ke gawang; menyundul bola dengan kepala",
          C: "memukul kok dengan raket; melakukan servis pendek; melakukan gerakan netting",
          D: "melempar bola kasti; memukul bola dengan tongkat kayu; berlari menuju tiang hinggap"
        },
        answer: "A"
      },
      {
        id: 38,
        topic: "Aturan Sepak Bola & Futsal",
        stimulus: null,
        prompt: "Tiga perbedaan utama aturan permainan sepak bola lapangan besar dengan permainan futsal yang tepat adalah ....",
        options: {
          A: "sepak bola dimainkan 11 pemain per tim, lapangan rumput luas, waktu 2 x 45 menit; sedangkan futsal 5 pemain per tim, lapangan lebih kecil, waktu 2 x 20 menit",
          B: "sepak bola dimainkan menggunakan tangan, sedangkan futsal dimainkan menggunakan raket",
          C: "sepak bola tidak memiliki penjaga gawang, sedangkan futsal memiliki dua penjaga gawang per tim",
          D: "sepak bola dimainkan 5 pemain di dalam ruangan, sedangkan futsal dimainkan 11 pemain di lapangan terbuka"
        },
        answer: "A"
      },
      {
        id: 39,
        topic: "Keputusan Taktis Sepak Bola",
        stimulus: null,
        prompt: "Pada pertandingan sepak bola, seorang penyerang yang menguasai bola dihadang ketat oleh dua bek lawan, sementara satu rekan setimnya berdiri bebas tanpa penjagaan di sisi kanan berjarak sekitar 6 meter di depan kotak penalti lawan. Keputusan terbaik serta jenis operan yang tepat digunakan penyerang tersebut adalah ....",
        options: {
          A: "memaksakan diri menggiring bola menembus dua bek lawan meskipun berisiko besar direbut",
          B: "segera mengumpan bola (passing) jarak pendek menggunakan kaki bagian dalam kepada rekan yang berdiri bebas agar bola aman dan tercipta peluang gol",
          C: "menendang bola melambung tinggi ke luar lapangan agar terjadi lemparan ke dalam",
          D: "berhenti berlari di tempat dan membiarkan bek lawan merebut bola"
        },
        answer: "B"
      },
      {
        id: 40,
        topic: "Latihan Kekuatan Otot Lengan",
        stimulus: null,
        prompt: "Tiga contoh bentuk latihan kebugaran jasmani yang bertujuan untuk meningkatkan kekuatan otot lengan adalah ....",
        options: {
          A: "push up, pull up, dan berjalan dengan tangan (gerobak dorong)",
          B: "lari jarak jauh, lompat tali, dan bersepeda santai",
          C: "sit up, back up, dan mencium lutut",
          D: "sikap kapal terbang, berjalan di atas garis lurus, dan jongkok berdiri"
        },
        answer: "A"
      }
    ]
  },

  plbj: {
    id: "plbj",
    label: "PLBJ",
    shortDesc: "UTS Budaya Betawi dan Ikon Jakarta",
    fullTitle: "Latihan Soal UTS PLBJ",
    subtitle: "Pendidikan Lingkungan dan Budaya Jakarta Kelas V SD",
    timePerQuestionSec: 60,
    questions: [
      {
        id: 1,
        topic: "Lagu dan Tari Sirih Kuning",
        stimulus: null,
        prompt: "Lagu dan tarian tradisional Sirih Kuning merupakan kesenian rakyat yang berasal dari daerah ....",
        options: {
          A: "Jawa Barat",
          B: "DKI Jakarta (Betawi)",
          C: "Banten",
          D: "Jawa Tengah"
        },
        answer: "B"
      },
      {
        id: 2,
        topic: "Lagu dan Tari Sirih Kuning",
        stimulus: null,
        prompt: "Salah satu ciri khas utama dari lagu Sirih Kuning ketika dinyanyikan dalam pertunjukan kesenian Betawi adalah ....",
        options: {
          A: "bertempo lambat dan bernuansa kesedihan mendalam",
          B: "syairnya menggunakan bahasa Jawa kuno tanpa iringan musik",
          C: "berirama riang gembira serta memuat pantun jenaka dan nasihat",
          D: "hanya boleh dinyanyikan seorang diri oleh penari laki-laki"
        },
        answer: "C"
      },
      {
        id: 3,
        topic: "Lagu dan Tari Sirih Kuning",
        stimulus: {
          type: "passage",
          title: "Ilustrasi Gerak Tari Sirih Kuning",
          text: "Seorang penari perempuan melangkah maju dengan posisi badan tegak, tangan kanan diangkat setinggi bahu sambil memegang selendang, sedangkan tangan kiri ditekuk lembut di depan pinggang dengan pandangan mata ceria ke arah depan."
        },
        prompt: "Perhatikan ilustrasi rangkaian gerak tari tradisional di atas! Gerakan yang ditunjukkan pada deskripsi tersebut merupakan gerakan tari Sirih Kuning pada bagian ....",
        options: {
          A: "gerak hormat / sembah pembuka kepada tamu",
          B: "gerak langkah gembira dan lenggang selendang",
          C: "gerak duduk bersimpuh menutup pertunjukan",
          D: "gerak melompat tinggi sambil berputar cepat"
        },
        answer: "B"
      },
      {
        id: 4,
        topic: "Cendera Mata Replika Monas",
        stimulus: null,
        prompt: "Nama bangunan ikonik Kota Jakarta yang sering dijadikan inspirasi pembuatan cendera mata khas bagi wisatawan adalah ....",
        options: {
          A: "Gedung Sate",
          B: "Monumen Nasional (Monas)",
          C: "Candi Borobudur",
          D: "Jam Gadang"
        },
        answer: "B"
      },
      {
        id: 5,
        topic: "Cendera Mata Replika Monas",
        stimulus: null,
        prompt: "Bahan ringan dan mudah dibentuk yang sering digunakan siswa untuk membuat kerajinan cendera mata replika Monas di sekolah adalah ....",
        options: {
          A: "besi baja cor dan batu granit",
          B: "kertas karton tebal, stik es krim, atau plastisin/tanah liat",
          C: "kaca patri tebal dan aluminium lembaran",
          D: "daun pisang kering dan kapas basah"
        },
        answer: "B"
      },
      {
        id: 6,
        topic: "Cendera Mata Replika Monas",
        stimulus: {
          type: "passage",
          title: "Struktur Bagian Utama Replika Monas (Dari Atas ke Bawah)",
          text: "[1] Lidah Api Kemerdekaan (berwarna emas) -> [2] Pelataran Puncak -> [3] Tugu / Badan Menara Menjulang -> [4] Pelataran Cawan (bagian bawah yang melebar)."
        },
        prompt: "Perhatikan urutan bagian-bagian bangunan Monas di atas! Bagian utama bangunan Monas yang melambangkan semangat perjuangan rakyat Indonesia yang tidak pernah padam ditunjukkan pada nomor ....",
        options: {
          A: "[1] Lidah Api Kemerdekaan",
          B: "[2] Pelataran Puncak",
          C: "[3] Badan Menara",
          D: "[4] Pelataran Cawan"
        },
        answer: "A"
      },
      {
        id: 7,
        topic: "Kesenian Gambang Kromong",
        stimulus: null,
        prompt: "Nama alat musik tradisional berpencu (berbentuk seperti bonang kecil) yang menjadi salah satu ciri khas utama dalam orkes Gambang Kromong adalah ....",
        options: {
          A: "Angklung",
          B: "Kromong",
          C: "Sasando",
          D: "Tifa"
        },
        answer: "B"
      },
      {
        id: 8,
        topic: "Kesenian Gambang Kromong",
        stimulus: null,
        prompt: "Pengertian kesenian Gambang Kromong sebagai musik tradisional Betawi yang tepat adalah ....",
        options: {
          A: "kesenian musik tradisional Betawi yang memadukan unsur alat musik gamelan Nusantara dengan alat musik gesek Tionghoa",
          B: "seni bela diri tangan kosong khas masyarakat pesisir Jakarta",
          C: "pertunjukan wayang kulit semalam suntuk berbahasa Jawa",
          D: "paduan suara musik modern yang menggunakan gitar listrik dan drum"
        },
        answer: "A"
      },
      {
        id: 9,
        topic: "Kuliner Khas Betawi (Bir Pletok)",
        stimulus: null,
        prompt: "Minuman tradisional menyegarkan dan menghangatkan tubuh yang bernama Bir Pletok berasal dari daerah ....",
        options: {
          A: "Yogyakarta",
          B: "Betawi (DKI Jakarta)",
          C: "Makassar",
          D: "Palembang"
        },
        answer: "B"
      },
      {
        id: 10,
        topic: "Kuliner Khas Betawi (Bir Pletok)",
        stimulus: null,
        prompt: "Bahan utama yang memberikan rasa pedas hangat sekaligus aroma khas pada pembuatan Bir Pletok adalah ....",
        options: {
          A: "jahe, serai, dan daun pandan",
          B: "cokelat bubuk dan susu kental manis",
          C: "buah alpukat dan sirup melon",
          D: "daun teh hijau dan perasan jeruk nipis"
        },
        answer: "A"
      },
      {
        id: 11,
        topic: "Asal-Usul Nama Tugu di Jakarta",
        stimulus: null,
        prompt: "Monumen bersejarah dan terkenal yang berdiri tegak di pusat Lapangan Merdeka, Jakarta Pusat, serta menjadi kebanggaan warga Indonesia adalah ....",
        options: {
          A: "Tugu Pahlawan",
          B: "Monumen Nasional (Monas)",
          C: "Tugu Muda",
          D: "Tugu Khatulistiwa"
        },
        answer: "B"
      },
      {
        id: 12,
        topic: "Asal-Usul Nama Tugu di Jakarta",
        stimulus: null,
        prompt: "Kata Monas yang menjadi nama tugu paling terkenal di Jakarta merupakan singkatan dari ....",
        options: {
          A: "Monumen Nusantara",
          B: "Monumen Nasional",
          C: "Monumen Anak Sehat",
          D: "Monumen Negara Sejahtera"
        },
        answer: "B"
      },
      {
        id: 13,
        topic: "Asal-Usul Nama Tugu di Jakarta",
        stimulus: null,
        prompt: "Bagian paling atas atau puncak tugu Monumen Nasional (Monas) berbentuk ....",
        options: {
          A: "bintang bersudut lima berwarna perak",
          B: "lidah api yang menyala berlapis lembaran emas",
          C: "bola dunia berputar berwarna biru",
          D: "burung garuda membentangkan sayap"
        },
        answer: "B"
      },
      {
        id: 14,
        topic: "Permainan Asli Betawi (Bentengan)",
        stimulus: null,
        prompt: "Permainan tradisional Betawi Bentengan merupakan permainan kelompok yang dimainkan dengan cara ....",
        options: {
          A: "dua regu saling menjaga tiang/pohon sebagai markas (benteng) dan berusaha menyentuh benteng lawan maupun menawan anggota lawan",
          B: "melompati karet gelang yang direntangkan dari mata kaki hingga kepala",
          C: "melempar batu pipih ke dalam kotak-kotak gambar di atas tanah",
          D: "mencungkil potongan kayu kecil menggunakan tongkat kayu pemukul"
        },
        answer: "A"
      },
      {
        id: 15,
        topic: "Permainan Asli Betawi (Bentengan)",
        stimulus: null,
        prompt: "Sikap baik yang harus diterapkan setiap pemain saat bermain Bentengan bersama teman-teman adalah ....",
        options: {
          A: "mendorong lawan dengan keras agar tidak bisa berlari mengejar",
          B: "bermain jujur, sportif, adil, dan bekerja sama dengan anggota satu regu",
          C: "marah dan membantah keputusan teman ketika tersentuh oleh lawan",
          D: "menyembunyikan tiang benteng agar regu lawan tidak menemukannya"
        },
        answer: "B"
      },
      {
        id: 16,
        topic: "Cendera Mata Replika Monas",
        stimulus: null,
        prompt: "Pasangan bahan dan alat yang paling sesuai untuk membuat cendera mata replika Monas berbahan karton adalah ....",
        options: {
          A: "karton duplex, lem kertas/lem tembak, gunting, dan cat warna emas serta putih",
          B: "gergaji mesin, palu besi, paku beton, dan semen putih",
          C: "kain flanel, jarum jahit, benang wol, dan mesin obras",
          D: "tanah liat basah, tungku pembakaran keramik, dan cangkul"
        },
        answer: "A"
      },
      {
        id: 17,
        topic: "Kesenian Gambang Kromong",
        stimulus: null,
        prompt: "Kelompok alat musik berikut ini yang seluruhnya termasuk dalam ansambel Gambang Kromong adalah ....",
        options: {
          A: "gambang, kromong, tehian, kongahyan, dan sukong",
          B: "kolintang, talempong, saluang, dan gamelan bali",
          C: "biola, saksofon, pianika, dan harmonika",
          D: "kecapi, suling bambu, calung, dan dogdog lojor"
        },
        answer: "A"
      },
      {
        id: 18,
        topic: "Kuliner Khas Betawi (Bir Pletok)",
        stimulus: null,
        prompt: "Kombinasi rempah-rempah berikut ini yang digunakan dalam pembuatan Bir Pletok untuk menghasilkan warna merah alami dan aroma harum adalah ....",
        options: {
          A: "kayu secang, kayu manis, cengkeh, dan kapulaga",
          B: "kunyit, lengkuas, kencur, dan asam jawa",
          C: "bawang putih, merica bubuk, ketumbar, dan kemiri",
          D: "daun salam, daun jeruk, terasi, dan cabai merah"
        },
        answer: "A"
      },
      {
        id: 19,
        topic: "Asal-Usul Nama Tugu di Jakarta",
        stimulus: null,
        prompt: "Berikut ini yang merupakan pasangan nama-nama tugu bersejarah yang terletak di wilayah DKI Jakarta adalah ....",
        options: {
          A: "Tugu Proklamasi, Tugu Tani, dan Tugu Selamat Datang",
          B: "Tugu Jogja, Tugu Pahlawan, dan Tugu Kujang",
          C: "Tugu Bambu Runcing, Tugu Digulis, dan Tugu Zapin",
          D: "Tugu Perdamaian, Tugu Adipura, dan Tugu Siger"
        },
        answer: "A"
      },
      {
        id: 20,
        topic: "Permainan Asli Betawi (Bentengan)",
        stimulus: null,
        prompt: "Persiapan penting yang harus dilakukan sebelum memulai permainan tradisional Bentengan adalah ....",
        options: {
          A: "menyiapkan lapangan yang aman, menentukan dua tiang/pohon sebagai benteng, membagi dua regu seimbang, dan melakukan hompimpa",
          B: "menggali lubang memanjang di tanah dan menyiapkan dua batang kayu bambu",
          C: "menyiapkan papan catur, pion kayu, dan jam pengatur waktu",
          D: "menggambar garis kotak berjumlah delapan petak menggunakan kapur tulis"
        },
        answer: "A"
      },
      {
        id: 21,
        topic: "Lagu dan Tari Sirih Kuning",
        stimulus: null,
        prompt: "Pernyataan yang benar mengenai karakteristik lagu dan tari Sirih Kuning adalah ....",
        options: {
          A: "Tari Sirih Kuning dikembangkan dari tari Cokek dengan iringan musik Gambang Kromong",
          B: "Tari Sirih Kuning hanya boleh dipentaskan pada upacara pemakaman adat",
          C: "Penari Sirih Kuning tidak menggunakan properti selendang maupun hiasan kepala",
          D: "Lagu Sirih Kuning tidak memiliki lirik berbalas pantun di dalamnya"
        },
        answer: "A"
      },
      {
        id: 22,
        topic: "Cendera Mata Replika Monas",
        stimulus: null,
        prompt: "Pernyataan berikut yang benar mengenai proses pembuatan cendera mata replika Monas adalah ....",
        options: {
          A: "Bagian puncak lidah api dibuat terlebih dahulu sebelum membuat bagian dasar tugu",
          B: "Pembuatan pola dan pengukuran tiap sisi bagian tugu diperlukan agar bentuk replika simetris dan kokoh berdiri",
          C: "Replika Monas tidak perlu diberi warna karena bentuk aslinya transparan",
          D: "Lem dioleskan ke seluruh permukaan luar tugu setelah cat mengering"
        },
        answer: "B"
      },
      {
        id: 23,
        topic: "Kesenian Gambang Kromong",
        stimulus: null,
        prompt: "Pernyataan berikut yang benar mengenai ciri-ciri pertunjukan Gambang Kromong adalah ....",
        options: {
          A: "Alat musik gambang dimainkan dengan cara ditiup menggunakan mulut",
          B: "Pertunjukan Gambang Kromong sering mengiringi pertunjukan Lenong Betawi maupun tari Cokek dengan suasana meriah",
          C: "Seluruh pemain Gambang Kromong wajib mengenakan pakaian adat luar negeri",
          D: "Alat musik tehian, kongahyan, dan sukong dimainkan dengan cara dipukul"
        },
        answer: "B"
      },
      {
        id: 24,
        topic: "Kuliner Khas Betawi (Bir Pletok)",
        stimulus: null,
        prompt: "Pernyataan berikut yang benar mengenai Bir Pletok sebagai minuman tradisional khas Betawi adalah ....",
        options: {
          A: "Bir Pletok mengandung alkohol tinggi sehingga tidak boleh diminum anak-anak",
          B: "Meskipun bernama \"bir\", Bir Pletok terbuat dari rebusan rempah alami yang halal, menyehatkan, dan sama sekali tidak mengandung alkohol",
          C: "Bir Pletok hanya boleh disajikan dalam keadaan dingin dengan es batu",
          D: "Warna merah pada Bir Pletok berasal dari pewarna buatan pabrik"
        },
        answer: "B"
      },
      {
        id: 25,
        topic: "Permainan Asli Betawi (Bentengan)",
        stimulus: null,
        prompt: "Pernyataan berikut yang benar mengenai permainan Bentengan sebagai salah satu permainan tradisional Betawi adalah ....",
        options: {
          A: "Permainan Bentengan melatih kecepatan berlari, kelincahan, strategi, serta kekompakan tim",
          B: "Permainan Bentengan hanya dapat dimainkan oleh satu orang di dalam ruangan sempit",
          C: "Pemain yang sudah tertangkap lawan boleh langsung pulang tanpa diselamatkan teman",
          D: "Permainan Bentengan menggunakan bola sepak sebagai alat utama untuk mencetak gol"
        },
        answer: "A"
      },
      {
        id: 26,
        topic: "Lagu dan Tari Sirih Kuning",
        stimulus: null,
        prompt: "Salah satu unsur utama yang wajib ada dalam pertunjukan tari Sirih Kuning agar gerakan tampak indah dan serasi adalah ....",
        options: {
          A: "wiraga (gerak tubuh yang luwes dan lincah) serta iringan musik",
          B: "panggung bertingkat tiga dengan lampu sorot laser modern",
          C: "senjata tradisional berupa golok dan perisai kayu",
          D: "dialog drama panjang tanpa ada gerakan menari sama sekali"
        },
        answer: "A"
      },
      {
        id: 27,
        topic: "Lagu dan Tari Sirih Kuning",
        stimulus: null,
        prompt: "Pertunjukan lagu dan tari Sirih Kuning sering ditampilkan saat menyambut tamu kehormatan atau acara pernikahan adat Betawi. Makna positif yang terkandung dalam pertunjukan tersebut adalah ....",
        options: {
          A: "menunjukkan kemewahan harta tuan rumah kepada para tamu",
          B: "ungkapan rasa syukur, keramahan, dan penghormatan dalam menyambut tamu",
          C: "ajakan untuk bersaing menjadi penari terbaik di lingkungan kampung",
          D: "peringatan agar tamu tidak berlama-lama berada di acara pesta"
        },
        answer: "B"
      },
      {
        id: 28,
        topic: "Cendera Mata Replika Monas",
        stimulus: null,
        prompt: "Setelah membuat pola bagian cawan, badan tugu, dan lidah api pada kertas karton, tahapan selanjutnya dalam membuat replika Monas adalah ....",
        options: {
          A: "langsung membungkus kertas pola ke dalam kotak hadiah",
          B: "menggunting pola dengan rapi lalu merangkai serta merekatkan setiap bagian",
          C: "merendam kertas pola di dalam air agar mudah dilipat",
          D: "membuang bagian pelataran cawan karena dianggap tidak penting"
        },
        answer: "B"
      },
      {
        id: 29,
        topic: "Cendera Mata Replika Monas",
        stimulus: null,
        prompt: "Saat membuat replika Monas dari kardus bekas, Raka mendapati bagian tugu menara mudah miring dan roboh karena bagian alas cawan terlalu ringan. Solusi kreatif yang tepat untuk mengatasi masalah tersebut adalah ....",
        options: {
          A: "memotong tugu menara menjadi sangat pendek hingga rata dengan alas",
          B: "melapisi bagian dalam alas cawan dengan karton tambahan yang lebih tebal sebagai pemberat dan penyangga",
          C: "melepas bagian lidah api di puncak agar menara tidak terlihat",
          D: "mengecat seluruh permukaan kardus dengan cat air berulang kali hingga basah"
        },
        answer: "B"
      },
      {
        id: 30,
        topic: "Kesenian Gambang Kromong",
        stimulus: null,
        prompt: "Salah satu fungsi utama pertunjukan kesenian Gambang Kromong bagi masyarakat Betawi adalah ....",
        options: {
          A: "sebagai sarana hiburan rakyat dalam hajatan pernikahan, khitanan, serta pelestarian budaya daerah",
          B: "sebagai tanda peringatan bahaya bencana alam di laut",
          C: "sebagai alat komunikasi rahasia antarkampung pada malam hari",
          D: "sebagai pengganti kegiatan belajar mengajar di sekolah"
        },
        answer: "A"
      },
      {
        id: 31,
        topic: "Kesenian Gambang Kromong",
        stimulus: null,
        prompt: "Generasi muda perlu ikut melestarikan kesenian tradisional Gambang Kromong agar ....",
        options: {
          A: "kesenian modern dari luar negeri tidak boleh masuk ke Indonesia",
          B: "warisan budaya asli Jakarta tidak punah dan tetap dikenal oleh generasi mendatang",
          C: "semua jenis alat musik modern digantikan oleh alat musik tradisional",
          D: "masyarakat hanya mendengarkan satu jenis lagu daerah saja"
        },
        answer: "B"
      },
      {
        id: 32,
        topic: "Kuliner Khas Betawi (Bir Pletok)",
        stimulus: null,
        prompt: "Serutan kayu yang direbus bersama jahe dan rempah lainnya untuk menghasilkan warna merah kemerahan yang khas pada Bir Pletok adalah ....",
        options: {
          A: "kayu jati",
          B: "kayu secang",
          C: "kayu mahoni",
          D: "kayu cendana"
        },
        answer: "B"
      },
      {
        id: 33,
        topic: "Kuliner Khas Betawi (Bir Pletok)",
        stimulus: null,
        prompt: "Untuk memberikan rasa manis alami pada minuman tradisional Bir Pletok, bahan pemanis yang biasa ditambahkan saat merebus rempah adalah ....",
        options: {
          A: "garam dapur dan kecap manis",
          B: "gula pasir atau gula merah (gula aren)",
          C: "madu hutan dan saus tomat",
          D: "cuka makan dan air kelapa"
        },
        answer: "B"
      },
      {
        id: 34,
        topic: "Asal-Usul Nama Tugu di Jakarta (24b)",
        stimulus: null,
        prompt: "Pernyataan berikut yang benar mengenai Monumen Nasional (Monas) sebagai ikon terkenal Kota Jakarta adalah ....",
        options: {
          A: "Monas dibangun untuk mengenang dan melestarikan semangat perjuangan bangsa Indonesia dalam merebut kemerdekaan",
          B: "Monas terletak di wilayah Kabupaten Bogor, Jawa Barat",
          C: "Pengunjung dilarang keras masuk ke area museum di bagian dasar Monas",
          D: "Tinggi tugu Monas hanya mencapai lima meter dari permukaan tanah"
        },
        answer: "A"
      },
      {
        id: 35,
        topic: "Permainan Asli Betawi (Bentengan)",
        stimulus: null,
        prompt: "Dalam permainan Bentengan, seorang anggota regu dapat menyelamatkan teman satu regunya yang sedang menjadi tawanan di area lawan dengan cara ....",
        options: {
          A: "berteriak memanggil nama teman dari kejauhan",
          B: "berlari menyentuh tangan atau bagian tubuh teman yang ditawan tanpa tersentuh penjaga lawan",
          C: "melemparkan sepatu ke arah benteng regu lawan",
          D: "menunggu hingga waktu istirahat sekolah berakhir"
        },
        answer: "B"
      },
      {
        id: 36,
        topic: "Lagu dan Tari Sirih Kuning",
        stimulus: null,
        prompt: "Saat tampil menyanyikan dan menarikan Sirih Kuning di depan kelas, sikap percaya diri dan keberanian sangat diperlukan karena ....",
        options: {
          A: "membantu penari terburu-buru menyelesaikan tarian agar cepat duduk kembali",
          B: "membantu penari menampilkan ekspresi ceria, gerakan mantap, dan suara lantang sehingga pesan lagu tersampaikan dengan baik",
          C: "mengurangi kerja sama antarteman dalam satu kelompok tari",
          D: "membuat penonton merasa takut untuk memberikan tepuk tangan"
        },
        answer: "B"
      },
      {
        id: 37,
        topic: "Cendera Mata Replika Monas",
        stimulus: null,
        prompt: "Hubungan antara sikap kreativitas, ketekunan, dan kemandirian dalam menghasilkan karya cendera mata replika Monas yang baik adalah ....",
        options: {
          A: "kemandirian membuat siswa meminta orang tua mengerjakan seluruh tugas di rumah",
          B: "kreativitas melahirkan ide hiasan menarik, ketekunan menjaga kerapian saat merangkai bagian sulit, dan kemandirian melatih tanggung jawab menyelesaikan karya sendiri",
          C: "ketekunan hanya diperlukan saat membeli bahan di toko alat tulis",
          D: "kreativitas membuat siswa meniru persis karya teman tanpa usaha sendiri"
        },
        answer: "B"
      },
      {
        id: 38,
        topic: "Kesenian Gambang Kromong",
        stimulus: null,
        prompt: "Ketika diminta menceritakan kembali pengalaman menyaksikan pertunjukan Gambang Kromong di depan kelas, sikap jujur dan bertanggung jawab ditunjukkan dengan cara ....",
        options: {
          A: "mengarang cerita yang dilebih-lebihkan agar mendapat nilai tertinggi",
          B: "menyampaikan isi pengamatan sesuai kenyataan yang dilihat serta menyelesaikan tugas bercerita hingga selesai dengan sungguh-sungguh",
          C: "menyalin seluruh catatan milik teman sebangku tanpa membacanya",
          D: "menolak maju ke depan kelas dengan alasan lupa membawa buku"
        },
        answer: "B"
      },
      {
        id: 39,
        topic: "Asal-Usul Nama Tugu di Jakarta",
        stimulus: null,
        prompt: "Pengertian Monumen Nasional (Monas) secara lengkap sebagai bangunan bersejarah di Jakarta adalah ....",
        options: {
          A: "pusat perbelanjaan modern yang dibangun pada masa penjajahan Belanda",
          B: "monumen peringatan setinggi 132 meter di Jakarta Pusat yang didirikan untuk mengenang perlawanan dan perjuangan rakyat Indonesia merebut kemerdekaan",
          C: "gedung pertunjukan kesenian tradisional yang terbuat seluruhnya dari kayu jati",
          D: "stasiun kereta api terbesar yang menghubungkan seluruh pulau di Indonesia"
        },
        answer: "B"
      },
      {
        id: 40,
        topic: "Permainan Asli Betawi (Bentengan)",
        stimulus: null,
        prompt: "Berdasarkan aturan permainannya, Bentengan dapat dijelaskan sebagai permainan tradisional masyarakat Betawi yang ....",
        options: {
          A: "mengutamakan ketangkasan berlari, kerja sama kelompok, dan kejujuran dalam mempertahankan markas masing-masing regu",
          B: "dimainkan dengan cara memukul bola kasti sejauh mungkin ke luar lapangan",
          C: "dilakukan sambil duduk melingkar menyanyikan lagu daerah tanpa berpindah tempat",
          D: "mengandalkan kekuatan tarik-menarik menggunakan seutas tambang besar"
        },
        answer: "A"
      }
    ]
  },

  bahasa_inggris: {
    id: "bahasa_inggris",
    label: "Bahasa Inggris",
    shortDesc: "UTS Semester Ganjil Kelas V",
    fullTitle: "Latihan Soal UTS Bahasa Inggris",
    subtitle: "Bahasa Inggris Kelas V SD, Semester Ganjil",
    timePerQuestionSec: 60,
    questions: [
      {
        id: 1,
        topic: "Fruits and Clues",
        stimulus: {
          type: "quote",
          html: "<em>It has green or yellowish skin, sweet yellow-orange flesh, and one big flat seed inside.</em>"
        },
        prompt: "Look at the clues above! What fruit is it?",
        options: {
          A: "Watermelon",
          B: "Mango",
          C: "Grape",
          D: "Strawberry"
        },
        answer: "B"
      },
      {
        id: 2,
        topic: "Vegetables Vocabulary",
        stimulus: null,
        prompt: "Which group of words below belongs to vegetables?",
        options: {
          A: "Apple, banana, and papaya",
          B: "Carrot, cabbage, and broccoli",
          C: "Milk, cheese, and butter",
          D: "Spoon, fork, and plate"
        },
        answer: "B"
      },
      {
        id: 3,
        topic: "Supermarket Sections",
        stimulus: null,
        prompt: "Mother wants to buy fresh white bread and croissants at the supermarket. She should go to the ....",
        options: {
          A: "bakery section",
          B: "seafood section",
          C: "stationery section",
          D: "electronics section"
        },
        answer: "A"
      },
      {
        id: 4,
        topic: "Vegetables Vocabulary",
        stimulus: null,
        prompt: "Popeye likes eating bayam to make his body strong. The English word for bayam is ....",
        options: {
          A: "cucumber",
          B: "spinach",
          C: "eggplant",
          D: "potato"
        },
        answer: "B"
      },
      {
        id: 5,
        topic: "Antonyms",
        stimulus: {
          type: "quote",
          html: "The bag costs Rp 500.000,00. It is very <strong>expensive</strong>."
        },
        prompt: "Read the sentence above! The antonym (opposite) of the word expensive is ....",
        options: {
          A: "heavy",
          B: "cheap",
          C: "large",
          D: "sweet"
        },
        answer: "B"
      },
      {
        id: 6,
        topic: "Fruits and Colors",
        stimulus: null,
        prompt: "Which of the following fruits usually has a bright red color?",
        options: {
          A: "Banana",
          B: "Avocado",
          C: "Strawberry",
          D: "Pineapple"
        },
        answer: "C"
      },
      {
        id: 7,
        topic: "Prices in English",
        stimulus: {
          type: "quote",
          html: "A kilogram of oranges costs <strong>Rp 25.000,00</strong>."
        },
        prompt: "Look at the price above! In English, we say ....",
        options: {
          A: "twenty-five hundred rupiahs",
          B: "twenty-five thousand rupiahs",
          C: "two thousand five hundred rupiahs",
          D: "fifty-two thousand rupiahs"
        },
        answer: "B"
      },
      {
        id: 8,
        topic: "Supermarket Sections",
        stimulus: null,
        prompt: "Where can we buy fresh milk, yogurt, and cheese in a supermarket?",
        options: {
          A: "Dairy section",
          B: "Meat and poultry section",
          C: "Toy section",
          D: "Bookstore section"
        },
        answer: "A"
      },
      {
        id: 9,
        topic: "Asking Prices",
        stimulus: null,
        prompt: "Rina wants to know the price of a watermelon at the fruit stall. What should she say to the seller?",
        options: {
          A: "\"Where do you live, Sir?\"",
          B: "\"How much is this watermelon?\"",
          C: "\"What time is it now?\"",
          D: "\"How many brothers do you have?\""
        },
        answer: "B"
      },
      {
        id: 10,
        topic: "Kitchen Utensils",
        stimulus: null,
        prompt: "Mother needs a sharp kitchen tool to cut carrots and onions into small pieces. She uses a ....",
        options: {
          A: "spoon",
          B: "knife",
          C: "glass",
          D: "ladle"
        },
        answer: "B"
      },
      {
        id: 11,
        topic: "Kitchen Utensils",
        stimulus: null,
        prompt: "Which kitchen utensil is used to fry an egg on the stove?",
        options: {
          A: "Frying pan",
          B: "Teapot",
          C: "Rice bowl",
          D: "Grater"
        },
        answer: "A"
      },
      {
        id: 12,
        topic: "Prepositions of Place",
        stimulus: {
          type: "quote",
          html: "\"The cat is sleeping <strong><u>under</u></strong> the wooden table.\""
        },
        prompt: "Read the sentence above! Where is the cat?",
        options: {
          A: "Di atas meja kayu",
          B: "Di bawah meja kayu",
          C: "Di samping meja kayu",
          D: "Di belakang meja kayu"
        },
        answer: "B"
      },
      {
        id: 13,
        topic: "Procedure Text (Fruit Salad)",
        stimulus: {
          type: "passage",
          title: "How to Make Fresh Fruit Salad",
          paragraphs: [
            { html: "<strong>Ingredients:</strong> 2 bananas, 1 apple, 2 oranges, 10 grapes, 3 tablespoons of mayonnaise, 2 tablespoons of sweetened condensed milk, and grated cheese." },
            { html: "<strong>Steps:</strong><br>First, wash the apple and grapes cleanly.<br>Second, peel the bananas and oranges.<br>Third, cut all the fruits into small bite-sized pieces and put them into a bowl.<br>Next, pour the mayonnaise and sweetened condensed milk over the fruits, then mix them well.<br>Finally, sprinkle the grated cheese on top and serve the fruit salad cold." }
          ]
        },
        prompt: "Based on the recipe above, how many bananas do we need to make the fruit salad?",
        options: {
          A: "One banana",
          B: "Two bananas",
          C: "Three bananas",
          D: "Ten bananas"
        },
        answer: "B"
      },
      {
        id: 14,
        topic: "Procedure Text (Fruit Salad)",
        stimulus: {
          type: "passage",
          title: "How to Make Fresh Fruit Salad",
          paragraphs: [
            { html: "<strong>Ingredients:</strong> 2 bananas, 1 apple, 2 oranges, 10 grapes, 3 tablespoons of mayonnaise, 2 tablespoons of sweetened condensed milk, and grated cheese." },
            { html: "<strong>Steps:</strong><br>First, wash the apple and grapes cleanly.<br>Second, peel the bananas and oranges.<br>Third, cut all the fruits into small bite-sized pieces and put them into a bowl.<br>Next, pour the mayonnaise and sweetened condensed milk over the fruits, then mix them well.<br>Finally, sprinkle the grated cheese on top and serve the fruit salad cold." }
          ]
        },
        prompt: "Which of the following is one of the ingredients used in the fruit salad recipe?",
        options: {
          A: "Soy sauce",
          B: "Chili powder",
          C: "Grated cheese",
          D: "Cooking oil"
        },
        answer: "C"
      },
      {
        id: 15,
        topic: "Procedure Text (Fruit Salad)",
        stimulus: {
          type: "passage",
          title: "How to Make Fresh Fruit Salad",
          paragraphs: [
            { html: "<strong>Ingredients:</strong> 2 bananas, 1 apple, 2 oranges, 10 grapes, 3 tablespoons of mayonnaise, 2 tablespoons of sweetened condensed milk, and grated cheese." },
            { html: "<strong>Steps:</strong><br>First, wash the apple and grapes cleanly.<br>Second, peel the bananas and oranges.<br>Third, cut all the fruits into small bite-sized pieces and put them into a bowl.<br>Next, pour the mayonnaise and sweetened condensed milk over the fruits, then mix them well.<br>Finally, sprinkle the grated cheese on top and serve the fruit salad cold." }
          ]
        },
        prompt: "What is the first step in making fresh fruit salad according to the text?",
        options: {
          A: "Sprinkle the grated cheese on top",
          B: "Wash the apple and grapes cleanly",
          C: "Mix the mayonnaise and condensed milk",
          D: "Put the fruits into the refrigerator"
        },
        answer: "B"
      },
      {
        id: 16,
        topic: "Procedure Text (Fruit Salad)",
        stimulus: {
          type: "passage",
          title: "How to Make Fresh Fruit Salad",
          paragraphs: [
            { html: "<strong>Ingredients:</strong> 2 bananas, 1 apple, 2 oranges, 10 grapes, 3 tablespoons of mayonnaise, 2 tablespoons of sweetened condensed milk, and grated cheese." },
            { html: "<strong>Steps:</strong><br>First, wash the apple and grapes cleanly.<br>Second, peel the bananas and oranges.<br>Third, cut all the fruits into small bite-sized pieces and put them into a bowl.<br>Next, pour the mayonnaise and sweetened condensed milk over the fruits, then mix them well.<br>Finally, sprinkle the grated cheese on top and serve the fruit salad cold." }
          ]
        },
        prompt: "What should we do right after peeling the bananas and oranges?",
        options: {
          A: "Cut all the fruits into small bite-sized pieces",
          B: "Wash the grapes with hot water",
          C: "Throw away the apple into the bin",
          D: "Fry the bananas in a frying pan"
        },
        answer: "A"
      },
      {
        id: 17,
        topic: "Procedure Text (Fruit Salad)",
        stimulus: {
          type: "passage",
          title: "How to Make Fresh Fruit Salad",
          paragraphs: [
            { html: "<strong>Ingredients:</strong> 2 bananas, 1 apple, 2 oranges, 10 grapes, 3 tablespoons of mayonnaise, 2 tablespoons of sweetened condensed milk, and grated cheese." },
            { html: "<strong>Steps:</strong><br>First, wash the apple and grapes cleanly.<br>Second, peel the bananas and oranges.<br>Third, cut all the fruits into small bite-sized pieces and put them into a bowl.<br>Next, pour the mayonnaise and sweetened condensed milk over the fruits, then mix them well.<br>Finally, sprinkle the grated cheese on top and serve the fruit salad cold." }
          ]
        },
        prompt: "What is the last step in making the fruit salad?",
        options: {
          A: "Peel the oranges carefully",
          B: "Sprinkle the grated cheese on top and serve it cold",
          C: "Buy the fruits at the market",
          D: "Wash the bowl and spoon"
        },
        answer: "B"
      },
      {
        id: 18,
        topic: "Food Ingredients vs Utensils",
        stimulus: {
          type: "list",
          items: [
            "(1) Sugar",
            "(2) Knife",
            "(3) Salt",
            "(4) Bowl"
          ]
        },
        prompt: "Look at the list above! Which numbers belong to food ingredients?",
        options: {
          A: "(1) and (3)",
          B: "(2) and (4)",
          C: "(1) and (2)",
          D: "(3) and (4)"
        },
        answer: "A"
      },
      {
        id: 19,
        topic: "Reading & Giving Directions",
        stimulus: {
          type: "passage",
          title: "Visiting Bara & Going to Bara's House",
          paragraphs: [
            "Today is Sunday. Three friends (Pipit, Mita, and Edo) are visiting Bara at his house because Bara has a mild fever. Before going there, Pipit brings a basket of fresh apples. Mita stops at a bakery near the junction to buy a box of chocolate cookies. Meanwhile, Edo brings a comic book for Bara.",
            { html: "They follow the directions to Bara's house: From the traditional market, go straight along <strong>Mawar Street</strong> until you reach <strong>Merpati Street</strong>. Turn right at the end of Merpati Street. Bara's house is on the left side, right across from the beautiful beach." }
          ]
        },
        prompt: "How many friends visit Bara at his house?",
        options: {
          A: "Two friends",
          B: "Three friends",
          C: "Four friends",
          D: "Five friends"
        },
        answer: "B"
      },
      {
        id: 20,
        topic: "Reading & Giving Directions",
        stimulus: {
          type: "passage",
          title: "Visiting Bara & Going to Bara's House",
          paragraphs: [
            "Today is Sunday. Three friends (Pipit, Mita, and Edo) are visiting Bara at his house because Bara has a mild fever. Before going there, Pipit brings a basket of fresh apples. Mita stops at a bakery near the junction to buy a box of chocolate cookies. Meanwhile, Edo brings a comic book for Bara.",
            { html: "They follow the directions to Bara's house: From the traditional market, go straight along <strong>Mawar Street</strong> until you reach <strong>Merpati Street</strong>. Turn right at the end of Merpati Street. Bara's house is on the left side, right across from the beautiful beach." }
          ]
        },
        prompt: "What food does Pipit bring for Bara?",
        options: {
          A: "A box of chocolate cookies",
          B: "A basket of fresh apples",
          C: "A bowl of chicken soup",
          D: "A bottle of orange juice"
        },
        answer: "B"
      },
      {
        id: 21,
        topic: "Reading & Giving Directions",
        stimulus: {
          type: "passage",
          title: "Visiting Bara & Going to Bara's House",
          paragraphs: [
            "Today is Sunday. Three friends (Pipit, Mita, and Edo) are visiting Bara at his house because Bara has a mild fever. Before going there, Pipit brings a basket of fresh apples. Mita stops at a bakery near the junction to buy a box of chocolate cookies. Meanwhile, Edo brings a comic book for Bara.",
            { html: "They follow the directions to Bara's house: From the traditional market, go straight along <strong>Mawar Street</strong> until you reach <strong>Merpati Street</strong>. Turn right at the end of Merpati Street. Bara's house is on the left side, right across from the beautiful beach." }
          ]
        },
        prompt: "Where does Mita buy the cookies?",
        options: {
          A: "At the fruit stall",
          B: "At a bakery",
          C: "At the bookstore",
          D: "At the post office"
        },
        answer: "B"
      },
      {
        id: 22,
        topic: "Reading & Giving Directions",
        stimulus: {
          type: "passage",
          title: "Visiting Bara & Going to Bara's House",
          paragraphs: [
            "Today is Sunday. Three friends (Pipit, Mita, and Edo) are visiting Bara at his house because Bara has a mild fever. Before going there, Pipit brings a basket of fresh apples. Mita stops at a bakery near the junction to buy a box of chocolate cookies. Meanwhile, Edo brings a comic book for Bara.",
            { html: "They follow the directions to Bara's house: From the traditional market, go straight along <strong>Mawar Street</strong> until you reach <strong>Merpati Street</strong>. Turn right at the end of Merpati Street. Bara's house is on the left side, right across from the beautiful beach." }
          ]
        },
        prompt: "According to the directions, what is the name of the street they go straight along from the market?",
        options: {
          A: "Melati Street",
          B: "Mawar Street",
          C: "Anggrek Street",
          D: "Kenanga Street"
        },
        answer: "B"
      },
      {
        id: 23,
        topic: "Reading & Giving Directions",
        stimulus: {
          type: "passage",
          title: "Visiting Bara & Going to Bara's House",
          paragraphs: [
            "Today is Sunday. Three friends (Pipit, Mita, and Edo) are visiting Bara at his house because Bara has a mild fever. Before going there, Pipit brings a basket of fresh apples. Mita stops at a bakery near the junction to buy a box of chocolate cookies. Meanwhile, Edo brings a comic book for Bara.",
            { html: "They follow the directions to Bara's house: From the traditional market, go straight along <strong>Mawar Street</strong> until you reach <strong>Merpati Street</strong>. Turn right at the end of Merpati Street. Bara's house is on the left side, right across from the beautiful beach." }
          ]
        },
        prompt: "Where is Bara's house located in relation to the beach?",
        options: {
          A: "Behind the beach",
          B: "Across from the beach",
          C: "Far away from the beach",
          D: "Inside the beach area"
        },
        answer: "B"
      },
      {
        id: 24,
        topic: "Reading & Giving Directions",
        stimulus: {
          type: "passage",
          title: "Visiting Bara & Going to Bara's House",
          paragraphs: [
            "Today is Sunday. Three friends (Pipit, Mita, and Edo) are visiting Bara at his house because Bara has a mild fever. Before going there, Pipit brings a basket of fresh apples. Mita stops at a bakery near the junction to buy a box of chocolate cookies. Meanwhile, Edo brings a comic book for Bara.",
            { html: "They follow the directions to Bara's house: From the traditional market, go straight along <strong>Mawar Street</strong> until you reach <strong>Merpati Street</strong>. Turn right at the end of Merpati Street. Bara's house is on the left side, right across from the beautiful beach." }
          ]
        },
        prompt: "Which direction should they take at the end of Merpati Street?",
        options: {
          A: "Turn left",
          B: "Turn right",
          C: "Turn around",
          D: "Stop and go back"
        },
        answer: "B"
      },
      {
        id: 25,
        topic: "Prepositions of Place",
        stimulus: {
          type: "quote",
          html: "The bank is <strong><u>in front of</u></strong> the post office."
        },
        prompt: "Look at the sentence above! The underlined phrase means ....",
        options: {
          A: "di belakang",
          B: "di depan",
          C: "di antara",
          D: "di sebelah kanan"
        },
        answer: "B"
      },
      {
        id: 26,
        topic: "Fruit Spelling",
        stimulus: null,
        prompt: "The correct English spelling for the fruit \"mangga\" is ....",
        options: {
          A: "manggo",
          B: "mango",
          C: "mengo",
          D: "mangga"
        },
        answer: "B"
      },
      {
        id: 27,
        topic: "Supermarket Sections",
        stimulus: null,
        prompt: "Father wants to buy a dozen eggs at the supermarket. He goes to the dairy and ... section.",
        options: {
          A: "eggs",
          B: "clothes",
          C: "furniture",
          D: "shoes"
        },
        answer: "A"
      },
      {
        id: 28,
        topic: "Polite Expressions",
        stimulus: null,
        prompt: "When the cashier gives you the change after paying for your groceries, the polite expression you should say is ....",
        options: {
          A: "\"I am sorry.\"",
          B: "\"Thank you very much.\"",
          C: "\"See you yesterday.\"",
          D: "\"Good night.\""
        },
        answer: "B"
      },
      {
        id: 29,
        topic: "Kitchen Utensils",
        stimulus: null,
        prompt: "Andi is thirsty after playing football. He pours water into a ... to drink.",
        options: {
          A: "plate",
          B: "glass",
          C: "fork",
          D: "pan"
        },
        answer: "B"
      },
      {
        id: 30,
        topic: "Eating Utensils",
        stimulus: null,
        prompt: "We usually use a ... and a fork to eat rice and side dishes neatly.",
        options: {
          A: "knife",
          B: "spoon",
          C: "ladle",
          D: "spatula"
        },
        answer: "B"
      },
      {
        id: 31,
        topic: "Cooking Verbs",
        stimulus: null,
        prompt: "The English verb for \"mencampur\" ingredients in a bowl is ....",
        options: {
          A: "peel",
          B: "mix",
          C: "slice",
          D: "boil"
        },
        answer: "B"
      },
      {
        id: 32,
        topic: "Giving Directions",
        stimulus: null,
        prompt: "How do you say \"belok kanan\" in English?",
        options: {
          A: "Turn left",
          B: "Turn right",
          C: "Go straight",
          D: "Cross the street"
        },
        answer: "B"
      },
      {
        id: 33,
        topic: "Giving Directions",
        stimulus: null,
        prompt: "To tell someone to walk continuously without turning along a road, we say: \"Go ... along Jalan Sudirman.\"",
        options: {
          A: "straight",
          B: "back",
          C: "down",
          D: "round"
        },
        answer: "A"
      },
      {
        id: 34,
        topic: "Traffic Direction Sign",
        stimulus: {
          type: "direction_sign",
          title: "Traffic Direction Sign",
          description: "Arrow pointing upwards and turning to the right side."
        },
        prompt: "Look at the direction sign above! The correct expression for the sign is ....",
        options: {
          A: "Turn left",
          B: "Turn right",
          C: "Do not enter",
          D: "Go straight"
        },
        answer: "B"
      },
      {
        id: 35,
        topic: "Town Layout Map",
        stimulus: {
          type: "map_strip",
          title: "Town Layout Map",
          places: ["Elementary School", "Football Field", "Mosque"]
        },
        prompt: "Look at the map layout above! Based on the layout, the football field is located ... the elementary school and the mosque.",
        options: {
          A: "behind",
          B: "between",
          C: "under",
          D: "inside"
        },
        answer: "B"
      },
      {
        id: 36,
        topic: "Writing Sentences",
        stimulus: null,
        prompt: "Which sentence expresses a favorite fruit and gives a simple, logical reason correctly?",
        options: {
          A: "My favorite fruit is watermelon because it is sweet, juicy, and refreshing.",
          B: "My favorite fruit is carrot because it is a green vegetable.",
          C: "My favorite fruit is frying pan because it is very hot.",
          D: "My favorite fruit is ruler because it is long and straight."
        },
        answer: "A"
      },
      {
        id: 37,
        topic: "Fruits and Vegetables List",
        stimulus: null,
        prompt: "Which list contains five names of fruits or vegetables in English correctly?",
        options: {
          A: "Apple, mango, carrot, spinach, and tomato",
          B: "Banana, plate, spoon, fork, and cabbage",
          C: "Orange, grape, pencil, eraser, and onion",
          D: "Papaya, melon, market, bakery, and potato"
        },
        answer: "A"
      },
      {
        id: 38,
        topic: "Procedure Sequence Markers",
        stimulus: null,
        prompt: "Choose the correct order of steps to make a fried egg using sequence markers!",
        options: {
          A: "First, heat the oil in a pan. Then, crack the egg into the pan. Next, add a pinch of salt. After that, flip the egg until cooked. Finally, serve it on a plate.",
          B: "First, serve the egg on a plate. Then, wash the pan. Next, crack the egg. After that, turn on the stove. Finally, buy the egg at the shop.",
          C: "First, add salt to the plate. Then, eat the raw egg. Next, heat the oil. After that, peel the egg. Finally, crack the egg.",
          D: "First, crack the egg on the table. Then, pour water into the oil. Next, turn off the stove. After that, add sugar. Finally, throw the pan."
        },
        answer: "A"
      },
      {
        id: 39,
        topic: "Cooking Ingredients",
        stimulus: null,
        prompt: "Which group shows five main ingredients to make fried rice (nasi goreng) in English?",
        options: {
          A: "White rice, egg, garlic, sweet soy sauce, and cooking oil",
          B: "Watermelon, mayonnaise, cheese, grape, and ice cubes",
          C: "Bread, strawberry jam, butter, milk, and chocolate",
          D: "Flour, yeast, banana, vanilla, and whipped cream"
        },
        answer: "A"
      },
      {
        id: 40,
        topic: "Direction Expressions",
        stimulus: null,
        prompt: "Which pair of English direction expressions and Indonesian meanings is completely correct?",
        options: {
          A: "Go straight (lurus terus), Turn left (belok kiri), Turn right (belok kanan)",
          B: "Go straight (belok kanan), Turn left (lurus terus), Turn right (belok kiri)",
          C: "Turn left (di seberang), Turn right (di belakang), Go straight (berhenti)",
          D: "Cross the road (belok kiri), Go past (di bawah), Turn right (di atas)"
        },
        answer: "A"
      }
    ]
  },

  seni_rupa: {
    id: "seni_rupa",
    label: "Seni Rupa",
    shortDesc: "SAS Ganjil (Unsur Rupa, Ritme, Proporsi, Komposisi)",
    fullTitle: "Latihan Soal SAS Ganjil Seni Rupa",
    subtitle: "Kelas V SD, Semester Ganjil (40 Soal)",
    timePerQuestionSec: 60,
    questions: [
      {
        id: 1,
        topic: "Unsur Tekstur",
        stimulus: null,
        prompt: "Ketika kita meraba permukaan kulit batang pohon mangga di halaman sekolah, kita merasakan permukaan yang kasar dan tidak rata. Sifat atau nilai raba dari suatu permukaan benda dalam seni rupa disebut unsur ....",
        options: {
          A: "garis",
          B: "tekstur",
          C: "warna",
          D: "ruang"
        },
        answer: "B"
      },
      {
        id: 2,
        topic: "Unsur Seni Rupa pada Gambar",
        stimulus: null,
        prompt: "Perhatikan sebuah gambar vas bunga di atas meja yang memiliki goresan lengkung di bagian tepinya, permukaan keramik yang mengilap licin, serta perpaduan cat biru dan putih. Tiga unsur seni rupa yang paling tampak pada gambar tersebut adalah ....",
        options: {
          A: "garis, tekstur, dan warna",
          B: "ritme, proporsi, dan irama",
          C: "keseimbangan, kesatuan, dan gelap terang",
          D: "titik, nada, dan tempo"
        },
        answer: "A"
      },
      {
        id: 3,
        topic: "Apresiasi Sketsa Objek",
        stimulus: null,
        prompt: "Raka mengamati gambar sketsa kendi milik temannya yang memiliki goresan garis lengkung luwes serta arsiran tipis tebal sehingga tampak memiliki volume. Aspek keindahan yang patut diapresiasi sebagai kelebihan sketsa tersebut adalah ....",
        options: {
          A: "ukuran kertas gambar yang sangat mahal dan tebal",
          B: "ketepatan goresan garis dan permainan gelap terang yang membuat objek tampak hidup",
          C: "banyaknya coretan penghapus di seluruh sudut kertas",
          D: "penggunaan warna-warna mencolok yang menutupi seluruh garis sketsa"
        },
        answer: "B"
      },
      {
        id: 4,
        topic: "Prinsip Ritme (Irama)",
        stimulus: null,
        prompt: "Sebuah hiasan dinding kelas disusun dengan urutan bentuk: segitiga -> lingkaran -> persegi -> segitiga -> lingkaran -> persegi secara berulang-ulang dengan jarak yang sama. Penerapan prinsip seni rupa yang ditunjukkan pada hiasan tersebut adalah ....",
        options: {
          A: "proporsi",
          B: "ritme (irama)",
          C: "gradasi",
          D: "perspektif"
        },
        answer: "B"
      },
      {
        id: 5,
        topic: "Evaluasi Karya Motif Ritme",
        stimulus: null,
        prompt: "Setelah selesai membuat gambar motif hias dengan prinsip ritme, hal utama yang perlu diperhatikan saat mengevaluasi hasil karya sendiri adalah ....",
        options: {
          A: "meniru seluruh pola gambar milik teman sebangku agar sama persis",
          B: "memeriksa keteraturan pengulangan bentuk, jarak antarpola, dan kerapian pewarnaan",
          C: "menghitung berapa banyak pensil warna yang dihabiskan",
          D: "membandingkan harga buku gambar dengan milik teman lain"
        },
        answer: "B"
      },
      {
        id: 6,
        topic: "Pengertian Prinsip Ritme",
        stimulus: null,
        prompt: "Dalam prinsip seni rupa, pengertian dari ritme (irama) yang paling tepat adalah ....",
        options: {
          A: "perbandingan ukuran antara bagian yang satu dengan bagian lain pada sebuah benda",
          B: "pengulangan satu atau beberapa unsur seni rupa secara teratur dan terus-menerus sehingga menimbulkan kesan gerak",
          C: "percampuran dua warna primer yang menghasilkan warna baru",
          D: "batas luar dari suatu bidang gambar yang berbentuk persegi"
        },
        answer: "B"
      },
      {
        id: 7,
        topic: "Ritme Warna",
        stimulus: null,
        prompt: "Pagar taman sekolah dicat secara berselang-seling menggunakan urutan warna hijau, kuning, hijau, kuning, hijau, kuning dari ujung kiri ke ujung kanan. Objek tersebut menunjukkan penerapan ....",
        options: {
          A: "ritme warna",
          B: "tekstur semu",
          C: "proporsi tubuh",
          D: "bidang tidak beraturan"
        },
        answer: "A"
      },
      {
        id: 8,
        topic: "Melanjutkan Pola Motif",
        stimulus: null,
        prompt: "Perhatikan susunan motif batik sederhana berikut: Bunga Merah -> Daun Hijau -> Bunga Merah -> Daun Hijau -> Bunga Merah -> ... . Motif selanjutnya yang tepat untuk melanjutkan pola pengulangan tersebut adalah ....",
        options: {
          A: "Bunga Merah",
          B: "Daun Hijau",
          C: "Batang Cokelat",
          D: "Awan Biru"
        },
        answer: "B"
      },
      {
        id: 9,
        topic: "Ritme Bentuk dan Garis",
        stimulus: null,
        prompt: "Susunan anak tangga di gedung sekolah yang berjejer rapi dari lantai bawah menuju lantai atas dengan ukuran dan jarak yang seragam merupakan contoh nyata dari ....",
        options: {
          A: "ritme bentuk dan garis yang berulang secara teratur",
          B: "warna primer yang dicampur menjadi warna sekunder",
          C: "gambar ilustrasi cerita rakyat",
          D: "tekstur lembut pada kain sutra"
        },
        answer: "A"
      },
      {
        id: 10,
        topic: "Ritme Bentuk Geometris",
        stimulus: null,
        prompt: "Kelompok Siti mengamati susunan ubin lantai keramik di koridor sekolah yang membentuk pola belah ketupat berulang-ulang. Hasil temuan eksplorasi tersebut menunjukkan bahwa lantai koridor sekolah memiliki ....",
        options: {
          A: "ritme bentuk geometris yang teratur",
          B: "komposisi asimetris yang acak",
          C: "tekstur kasar seperti batu alam",
          D: "proporsi yang tidak seimbang"
        },
        answer: "A"
      },
      {
        id: 11,
        topic: "Prinsip Proporsi",
        stimulus: null,
        prompt: "Saat menggambar sebuah teko, ukuran pegangan dan corong teko dibuat sesuai dengan besar badan teko sehingga tampak wajar dan serasi. Prinsip seni rupa yang diterapkan pada gambar teko tersebut adalah ....",
        options: {
          A: "proporsi",
          B: "tekstur",
          C: "irama",
          D: "gradasi"
        },
        answer: "A"
      },
      {
        id: 12,
        topic: "Keseimbangan Simetris",
        stimulus: null,
        prompt: "Penataan letak dua pot bunga dengan ukuran dan bentuk yang sama persis di sisi kiri dan sisi kanan pintu masuk ruang kelas merupakan penerapan prinsip komposisi keseimbangan ....",
        options: {
          A: "asimetris",
          B: "simetris",
          C: "bebas",
          D: "kontras"
        },
        answer: "B"
      },
      {
        id: 13,
        topic: "Proporsi Ukuran Objek",
        stimulus: null,
        prompt: "Dalam menggambar alam benda berupa buah apel yang diletakkan di samping buah semangka, perbandingan proporsi yang tepat adalah ....",
        options: {
          A: "buah apel digambar jauh lebih besar daripada buah semangka",
          B: "buah apel digambar lebih kecil daripada buah semangka sesuai ukuran aslinya",
          C: "buah apel dan buah semangka digambar sama persis ukurannya",
          D: "buah semangka digambar sekecil biji apel"
        },
        answer: "B"
      },
      {
        id: 14,
        topic: "Pengertian Komposisi",
        stimulus: null,
        prompt: "Penataan unsur-unsur rupa seperti garis, bentuk, warna, dan bidang dalam sebuah bidang gambar sehingga tampak teratur, harmonis, dan enak dipandang disebut ....",
        options: {
          A: "komposisi",
          B: "tekstur",
          C: "arsiran",
          D: "sketsa"
        },
        answer: "A"
      },
      {
        id: 15,
        topic: "Apresiasi Komposisi & Proporsi",
        stimulus: null,
        prompt: "Budi menggambar kendi, gelas, dan piring buah di atas meja dengan susunan yang tidak berat sebelah serta ukuran antarobjek yang serasi. Kalimat apresiasi yang paling sesuai untuk karya Budi adalah ....",
        options: {
          A: '"Gambar ini kurang menarik karena semua benda diletakkan menumpuk di satu sudut."',
          B: '"Karya gambarmu sangat baik karena komposisi bendanya seimbang dan proporsi ukuran kendi, gelas, serta piring terlihat wajar."',
          C: '"Ukuran gelas terlihat jauh lebih besar dari kendi sehingga tampak aneh."',
          D: '"Sebaiknya semua objek dihapus dan diganti dengan garis lurus saja."'
        },
        answer: "B"
      },
      {
        id: 16,
        topic: "Identifikasi Ciri Benda",
        stimulus: null,
        prompt: "Perhatikan pernyataan mengenai ciri-ciri benda berikut: (1) Permukaan kaca jendela terasa halus dan licin, (2) Batu bata memiliki tekstur lembut seperti kapas, (3) Buah jeruk memiliki bentuk menyerupai bola dan berwarna jingga, (4) Daun kering memiliki permukaan yang kasar dan kaku. Pernyataan yang benar ditunjukkan oleh nomor ....",
        options: {
          A: "(1), (2), dan (3)",
          B: "(1), (3), dan (4)",
          C: "(2), (3), dan (4)",
          D: "(1), (2), dan (4)"
        },
        answer: "B"
      },
      {
        id: 17,
        topic: "Memperbaiki Pola Ritme",
        stimulus: null,
        prompt: "Pada papan mading kelas terdapat hiasan tepi berupa gambar bintang-bintang yang ukurannya tidak sama, jaraknya berantakan, dan warnanya acak. Cara yang paling tepat untuk memperbaiki susunan pola tersebut agar menunjukkan prinsip ritme adalah ....",
        options: {
          A: "menghapus semua bintang dan membiarkan tepi mading kosong",
          B: "mengatur ulang gambar bintang dengan ukuran yang seragam, jarak yang teratur, dan urutan warna yang berulang",
          C: "menumpuk semua gambar bintang di bagian tengah mading",
          D: "mengganti ukuran bintang menjadi semakin acak dari kiri ke kanan"
        },
        answer: "B"
      },
      {
        id: 18,
        topic: "Refleksi Pembelajaran Seni",
        stimulus: null,
        prompt: "Setelah menyelesaikan tugas menggambar pola ritme, Dina menuliskan catatan di lembar refleksi mengenai bagian gambarnya yang masih kurang rapi serta rencana untuk berlatih membuat garis lebih teliti pada tugas berikutnya. Kegiatan yang dilakukan Dina termasuk ....",
        options: {
          A: "refleksi pembelajaran untuk mengevaluasi proses dan hasil berkarya sendiri",
          B: "pameran karya seni rupa tingkat nasional",
          C: "mengkritik karya teman secara berlebihan",
          D: "menjiplak karya seni rupa dari buku pelajaran"
        },
        answer: "A"
      },
      {
        id: 19,
        topic: "Contoh Ritme di Sekolah",
        stimulus: null,
        prompt: "Perhatikan beberapa objek di lingkungan sekolah berikut: (1) Deretan tiang penyangga teras kelas yang berjarak sama, (2) Tumpukan sampah daun yang berserakan di halaman, (3) Susunan jendela kelas yang berjajar rapi dengan bentuk seragam, (4) Batu kerikil yang tersebar tidak beraturan di taman. Objek yang menunjukkan prinsip ritme ditunjukkan oleh nomor ....",
        options: {
          A: "(1) dan (2)",
          B: "(1) dan (3)",
          C: "(2) dan (4)",
          D: "(3) dan (4)"
        },
        answer: "B"
      },
      {
        id: 20,
        topic: "Perbedaan Jenis Ritme",
        stimulus: null,
        prompt: "Perhatikan dua pola hias berikut: Pola A tersusun dari lingkaran merah -> lingkaran kuning -> lingkaran merah -> lingkaran kuning. Pola B tersusun dari segitiga besar -> segitiga sedang -> segitiga kecil -> segitiga besar -> segitiga sedang -> segitiga kecil. Perbedaan prinsip ritme pada kedua pola tersebut adalah ....",
        options: {
          A: "Pola A menggunakan pengulangan warna yang berbeda, sedangkan Pola B menggunakan pengulangan ukuran bentuk secara bertahap",
          B: "Pola A tidak memiliki ritme, sedangkan Pola B memiliki ritme acak",
          C: "Pola A menggunakan tekstur kasar, sedangkan Pola B menggunakan tekstur licin",
          D: "Pola A dan Pola B sama-sama tidak memiliki pengulangan unsur rupa"
        },
        answer: "A"
      },
      {
        id: 21,
        topic: "Fungsi Pengulangan Unsur Rupa",
        stimulus: null,
        prompt: "Pengulangan unsur-unsur seni rupa seperti garis, bentuk, maupun warna secara teratur pada suatu bidang gambar memiliki hubungan erat dengan terbentuknya prinsip ....",
        options: {
          A: "ritme atau irama yang menciptakan kesan harmonis dan dinamis",
          B: "warna gelap terang yang menutupi seluruh bidang",
          C: "tekstur nyata yang hanya bisa diraba dengan tangan",
          D: "perspektif titik hilang pada bangunan tinggi"
        },
        answer: "A"
      },
      {
        id: 22,
        topic: "Teknik Membuat Sketsa Awal",
        stimulus: null,
        prompt: "Dalam proses berkarya seni rupa, seorang siswa menyadari bahwa hasil gambarnya sering tampak kotor karena ia terlalu sering menekan pensil terlalu keras saat membuat sketsa awal. Hal yang perlu diperbaiki siswa tersebut dalam proses berkarya berikutnya adalah ....",
        options: {
          A: "menggunakan spidol hitam permanen sejak awal membuat sketsa",
          B: "membuat garis sketsa awal secara tipis dan ringan agar mudah dihapus jika terjadi kesalahan",
          C: "tidak pernah menghapus garis yang salah agar kertas tetap utuh",
          D: "menekan pensil lebih keras lagi agar garis terlihat sangat tebal"
        },
        answer: "B"
      },
      {
        id: 23,
        topic: "Keseimbangan Asimetris",
        stimulus: null,
        prompt: "Perhatikan penataan benda di ruang kelas berikut: Di tengah meja guru diletakkan vas bunga, lalu di sebelah kiri diletakkan dua buku tebal, dan di sebelah kanan diletakkan tempat pensil serta kotak tisu sehingga kedua sisi tampak seimbang meskipun bentuk bendanya berbeda. Penataan tersebut menerapkan komposisi keseimbangan ....",
        options: {
          A: "simetris",
          B: "asimetris",
          C: "sentral",
          D: "diagonal"
        },
        answer: "B"
      },
      {
        id: 24,
        topic: "Proporsi Tubuh Manusia",
        stimulus: null,
        prompt: "Saat menggambar sosok manusia secara utuh, perbandingan proporsi yang tepat antara bagian-bagian tubuh adalah ....",
        options: {
          A: "ukuran kepala digambar lebih besar daripada ukuran badan dan kaki",
          B: "ukuran kepala, badan, tangan, dan kaki digambar sebanding dan serasi sesuai bentuk tubuh manusia",
          C: "panjang telapak tangan digambar melebihi panjang kaki",
          D: "lebar leher dibuat lebih lebar daripada bahu dan pinggang"
        },
        answer: "B"
      },
      {
        id: 25,
        topic: "Tujuan Prinsip Proporsi & Komposisi",
        stimulus: null,
        prompt: "Tujuan utama mempelajari prinsip proporsi dan komposisi sebelum menggambar alam benda adalah agar ....",
        options: {
          A: "gambar dapat selesai dalam waktu satu menit tanpa perlu diamati",
          B: "susunan objek di dalam bidang gambar terlihat harmonis, seimbang, dan memiliki perbandingan ukuran yang wajar",
          C: "semua objek digambar memenuhi satu sudut kertas saja",
          D: "warna yang digunakan hanya terbatas pada warna hitam dan putih"
        },
        answer: "B"
      },
      {
        id: 26,
        topic: "Identifikasi Tekstur Halus",
        stimulus: null,
        prompt: "Benda di lingkungan sekolah berikut ini yang memiliki tekstur permukaan halus dan licin apabila diraba adalah ....",
        options: {
          A: "papan tulis whiteboard dan kaca jendela",
          B: "batu bata dan kulit batang pohon",
          C: "amplas dan dinding semen kasar",
          D: "keset sabut kelapa dan kulit buah salak"
        },
        answer: "A"
      },
      {
        id: 27,
        topic: "Ritme Bidang Persegi Panjang",
        stimulus: null,
        prompt: "Susunan batu bata pada dinding sekolah yang dipasang berjajar rapi dan berulang-ulang dari bawah ke atas merupakan contoh keteraturan pengulangan unsur ....",
        options: {
          A: "bidang atau bentuk persegi panjang",
          B: "warna pelangi yang berubah-ubah",
          C: "garis lengkung yang tidak beraturan",
          D: "titik-titik acak yang tersebar"
        },
        answer: "A"
      },
      {
        id: 28,
        topic: "Pengertian Refleksi Diri",
        stimulus: null,
        prompt: "Kegiatan menilai kembali kelebihan dan kekurangan hasil karya seni rupa milik diri sendiri setelah selesai berkarya disebut ....",
        options: {
          A: "refleksi diri",
          B: "eksperimen warna",
          C: "sketsa awal",
          D: "arsiran silang"
        },
        answer: "A"
      },
      {
        id: 29,
        topic: "Unsur Bidang",
        stimulus: null,
        prompt: "Unsur seni rupa yang terbentuk dari hubungan beberapa garis yang saling terhubung sehingga memiliki ukuran panjang dan lebar (seperti segitiga, lingkaran, dan persegi) disebut ....",
        options: {
          A: "titik",
          B: "bidang",
          C: "tekstur",
          D: "irama"
        },
        answer: "B"
      },
      {
        id: 30,
        topic: "Penerapan Ritme pada Batik",
        stimulus: null,
        prompt: "Motif kain batik tradisional yang memiliki susunan pola ceplok atau kawung yang berulang secara teratur di seluruh permukaan kain merupakan contoh penerapan prinsip ....",
        options: {
          A: "ritme (irama)",
          B: "perspektif",
          C: "tekstur kasar",
          D: "gelap terang"
        },
        answer: "A"
      },
      {
        id: 31,
        topic: "Unsur Gambar Dekoratif",
        stimulus: null,
        prompt: "Untuk menciptakan sebuah karya gambar dekoratif yang indah dengan prinsip ritme, kita dapat menggabungkan beberapa unsur seni rupa seperti ....",
        options: {
          A: "garis, bidang, dan warna yang diulang secara teratur",
          B: "suara, tempo, dan melodi lagu daerah",
          C: "gerak tari, kostum, dan tata panggung",
          D: "dialog, tokoh, dan alur cerita drama"
        },
        answer: "A"
      },
      {
        id: 32,
        topic: "Tekstur Semu",
        stimulus: null,
        prompt: "Tekstur yang apabila dilihat tampak kasar seperti kulit kayu, tetapi ketika diraba dengan tangan permukaannya ternyata rata dan halus (misalnya pada kertas foto kayu) disebut tekstur ....",
        options: {
          A: "nyata",
          B: "semu",
          C: "asli",
          D: "kasar"
        },
        answer: "B"
      },
      {
        id: 33,
        topic: "Istilah Proporsi",
        stimulus: null,
        prompt: "Dalam kosakata seni rupa, istilah yang digunakan untuk menyebut keserasian perbandingan ukuran antara bagian satu dengan bagian lainnya maupun antara satu objek dengan objek lainnya disebut ....",
        options: {
          A: "proporsi",
          B: "ritme",
          C: "tekstur",
          D: "gradasi"
        },
        answer: "A"
      },
      {
        id: 34,
        topic: "Hubungan Prinsip Menggambar",
        stimulus: null,
        prompt: "Kesimpulan yang tepat mengenai hubungan antara proporsi, komposisi, dan keseimbangan dalam menggambar objek adalah ....",
        options: {
          A: "ketiganya saling mendukung agar gambar memiliki ukuran objek yang wajar, tata letak harmonis, dan tidak berat sebelah",
          B: "ketiganya hanya digunakan saat menggambar garis lurus menggunakan penggaris",
          C: "proporsi dan komposisi tidak diperlukan jika gambar sudah diberi warna cerah",
          D: "keseimbangan berarti semua objek harus diletakkan di bagian paling bawah kertas"
        },
        answer: "A"
      },
      {
        id: 35,
        topic: "Sikap Apresiasi Lukisan",
        stimulus: null,
        prompt: "Ketika mengamati lukisan pemandangan gunung dan sawah yang ditata dengan pembagian bidang langit, gunung, dan sawah yang serasi serta ukuran rumah petani yang proporsional, sikap apresiasi yang baik adalah ....",
        options: {
          A: "memuji keindahan tata letak komposisi serta keserasian ukuran objek pada lukisan tersebut",
          B: "mencoret lukisan karena warnanya tidak sesuai keinginan kita",
          C: "mengejek ukuran rumah yang terlihat lebih kecil daripada gunung di belakangnya",
          D: "mengabaikan karya tersebut dan menganggapnya mudah dibuat siapa saja"
        },
        answer: "A"
      },
      {
        id: 36,
        topic: "Contoh Ritme Benda Sekolah",
        stimulus: null,
        prompt: "Contoh penerapan prinsip ritme melalui pengulangan bentuk pada benda-benda di lingkungan sekitar sekolah adalah ....",
        options: {
          A: "susunan genteng atap sekolah yang berjejer rapi dan deretan jeruji pagar besi",
          B: "sebuah bola basket yang menggelinding sendirian di tengah lapangan",
          C: "tumpukan tas siswa yang diletakkan sembarangan di sudut kelas",
          D: "satu buah penghapus papan tulis yang tergeletak di meja guru"
        },
        answer: "A"
      },
      {
        id: 37,
        topic: "Kesan Ritme Garis Lengkung",
        stimulus: null,
        prompt: "Pengulangan unsur garis lengkung dan warna biru-putih secara teratur pada gambar gelombang air laut akan menimbulkan kesan ....",
        options: {
          A: "gerak mengalir yang hidup dan harmonis (ritme)",
          B: "kaku, diam, dan terputus-putus",
          C: "berantakan dan tidak memiliki pola",
          D: "berat sebelah pada salah satu sisi kertas"
        },
        answer: "A"
      },
      {
        id: 38,
        topic: "Sikap Jujur dalam Refleksi",
        stimulus: null,
        prompt: "Saat mengisi lembar refleksi diri setelah praktik menggambar ritme, sikap jujur dalam mengevaluasi proses belajar ditunjukkan dengan cara ....",
        options: {
          A: "mengakui bagian pola yang masih kurang rapi dan menuliskan cara memperbaikinya pada karya berikutnya",
          B: "menulis bahwa seluruh gambar sudah sempurna padahal masih banyak coretan kotor",
          C: "menyalin jawaban lembar refleksi milik teman agar cepat selesai",
          D: "menyalahkan pensil warna sebagai penyebab gambar kurang rapi"
        },
        answer: "A"
      },
      {
        id: 39,
        topic: "Pengayaan Karya Seni Rupa",
        stimulus: null,
        prompt: "Seorang siswa telah menguasai materi menggambar proporsi dan komposisi dasar dengan sangat baik. Langkah pengayaan yang tepat untuk mengembangkan kemampuan seni rupanya ke tingkat lebih tinggi adalah ....",
        options: {
          A: "mencoba menggambar komposisi alam benda yang lebih beragam (seperti gabungan buah, vas, dan kain) dengan teknik arsiran gelap terang",
          B: "berhenti berlatih menggambar karena merasa sudah paling pandai di kelas",
          C: "mengulang kembali latihan menarik garis lurus dasar sepanjang pelajaran",
          D: "menjiplak gambar dari buku cerita tanpa mempelajari bentuk aslinya"
        },
        answer: "A"
      },
      {
        id: 40,
        topic: "Manfaat Penilaian Diri",
        stimulus: null,
        prompt: "Manfaat utama bagi siswa apabila rutin menilai perkembangan belajar diri sendiri setelah menyelesaikan setiap proyek karya seni rupa adalah ....",
        options: {
          A: "mengetahui kemajuan keterampilan yang sudah dicapai serta menentukan langkah latihan berikutnya agar karya semakin baik",
          B: "mendapatkan nilai tertinggi tanpa perlu mengerjakan tugas praktik",
          C: "menemukan kelemahan karya teman lain untuk dibandingkan",
          D: "menghindari kritik dan masukan dari guru seni rupa"
        },
        answer: "A"
      }
    ]
  },

  ipas: {
    id: "ipas",
    label: "IPAS",
    shortDesc: "SAS 1 (Geografis, Ekonomi, Ekosistem, Siklus Air)",
    fullTitle: "Latihan Soal SAS 1 IPAS",
    subtitle: "Kelas V SD, Ilmu Pengetahuan Alam dan Sosial (40 Soal)",
    timePerQuestionSec: 60,
    questions: [
      {
        id: 1,
        topic: "Letak Geografis Indonesia",
        stimulus: null,
        prompt: "Berdasarkan letak geografisnya, wilayah Indonesia diapit oleh dua benua dan dua samudra, yaitu ....",
        options: {
          A: "Benua Asia dan Benua Afrika serta Samudra Hindia dan Samudra Atlantik",
          B: "Benua Asia dan Benua Australia serta Samudra Hindia dan Samudra Pasifik",
          C: "Benua Amerika dan Benua Australia serta Samudra Pasifik dan Samudra Arktik",
          D: "Benua Eropa dan Benua Asia serta Samudra Atlantik dan Samudra Pasifik"
        },
        answer: "B"
      },
      {
        id: 2,
        topic: "Ekonomi Daerah Pesisir",
        stimulus: null,
        prompt: "Kegiatan ekonomi masyarakat yang memanfaatkan sumber daya alam di daerah pesisir pantai pada umumnya adalah ....",
        options: {
          A: "perkebunan teh dan sayur-mayur",
          B: "penambangan batu bara dan emas",
          C: "perikanan tangkap, budi daya rumput laut, dan tambak garam",
          D: "peternakan sapi perah dan kerajinan kayu jati"
        },
        answer: "C"
      },
      {
        id: 3,
        topic: "Penyajian Data Pengamatan",
        stimulus: null,
        prompt: "Agar hasil pengamatan mengenai kenampakan alam dan potensi sumber daya di suatu daerah mudah dipahami oleh orang lain, cara penyajian yang paling tepat adalah ....",
        options: {
          A: "menuliskan semua data dalam satu paragraf panjang tanpa judul",
          B: "menyajikannya dalam bentuk peta tematik, tabel, atau infografis yang rapi dan jelas",
          C: "mengingatnya di dalam kepala tanpa perlu dicatat",
          D: "menggambar secara acak tanpa memberi keterangan atau simbol"
        },
        answer: "B"
      },
      {
        id: 4,
        topic: "Kondisi Alam & Mata Pencaharian",
        stimulus: null,
        prompt: "Hubungan yang tepat antara kondisi alam dengan mata pencaharian masyarakat adalah ....",
        options: {
          A: "penduduk di dataran tinggi yang berhawa sejuk banyak bekerja sebagai petani kebun teh dan sayuran",
          B: "penduduk di daerah pantai yang panas banyak bekerja sebagai pemetik daun teh",
          C: "penduduk di tengah hutan lebat sebagian besar bekerja sebagai nelayan laut dalam",
          D: "penduduk di lereng gunung berapi sebagian besar bekerja sebagai pembuat garam laut"
        },
        answer: "A"
      },
      {
        id: 5,
        topic: "Keragaman Budaya Daerah",
        stimulus: null,
        prompt: "Rumah adat Tongkonan dan upacara adat Rambu Solo merupakan bagian dari identitas budaya Indonesia yang berasal dari daerah ....",
        options: {
          A: "Sumatera Barat",
          B: "Kalimantan Timur",
          C: "Toraja, Sulawesi Selatan",
          D: "Papua Pegunungan"
        },
        answer: "C"
      },
      {
        id: 6,
        topic: "Kelompok Kebutuhan Primer",
        stimulus: null,
        prompt: "Makanan bergizi, pakaian yang layak, dan rumah sebagai tempat tinggal termasuk ke dalam kelompok kebutuhan ....",
        options: {
          A: "tersier",
          B: "sekunder",
          C: "primer",
          D: "mewah"
        },
        answer: "C"
      },
      {
        id: 7,
        topic: "Pengertian Kegiatan Ekonomi",
        stimulus: null,
        prompt: "Pengertian kegiatan ekonomi yang paling tepat adalah ....",
        options: {
          A: "segala aktivitas manusia untuk memenuhi kebutuhan hidupnya sehari-hari",
          B: "kegiatan berolahraga bersama warga di lingkungan sekitar rumah",
          C: "aktivitas wisata ke berbagai daerah untuk mengisi waktu liburan",
          D: "kegiatan menjaga keamanan lingkungan pada malam hari"
        },
        answer: "A"
      },
      {
        id: 8,
        topic: "Dampak Penebangan Hutan Liar",
        stimulus: null,
        prompt: "Dampak langsung yang terjadi akibat penebangan pohon di hutan secara liar tanpa melakukan penanaman kembali (reboisasi) adalah ....",
        options: {
          A: "udara di sekitar menjadi semakin sejuk dan segar",
          B: "hutan menjadi gundul sehingga mudah terjadi banjir bandang dan tanah longsor",
          C: "populasi hewan liar di hutan bertambah banyak dengan cepat",
          D: "cadangan air tanah meningkat drastis saat musim kemarau"
        },
        answer: "B"
      },
      {
        id: 9,
        topic: "Kegiatan Konsumsi",
        stimulus: null,
        prompt: "Ibu membeli beras, sayur, dan ikan di pasar untuk dimasak dan dimakan bersama keluarga di rumah. Kegiatan yang dilakukan Ibu dan keluarganya termasuk kegiatan ekonomi ....",
        options: {
          A: "produksi",
          B: "distribusi",
          C: "konsumsi",
          D: "ekspor"
        },
        answer: "C"
      },
      {
        id: 10,
        topic: "Komponen Biotik Ekosistem",
        stimulus: null,
        prompt: "Perhatikan daftar komponen ekosistem berikut: (1) Padi, (2) Air, (3) Belalang, (4) Cahaya matahari, (5) Katak, (6) Tanah. Kelompok komponen biotik ditunjukkan oleh nomor ....",
        options: {
          A: "(1), (2), dan (3)",
          B: "(1), (3), dan (5)",
          C: "(2), (4), dan (6)",
          D: "(3), (4), dan (5)"
        },
        answer: "B"
      },
      {
        id: 11,
        topic: "Simbiosis Mutualisme",
        stimulus: null,
        prompt: "Hubungan antara lebah yang mengisap nektar bunga dan bunga yang terbantu proses penyerbukannya disebut simbiosis ....",
        options: {
          A: "mutualisme",
          B: "komensalisme",
          C: "parasitisme",
          D: "amensalisme"
        },
        answer: "A"
      },
      {
        id: 12,
        topic: "Peran dalam Rantai Makanan",
        stimulus: null,
        prompt: "Dalam sebuah rantai makanan di ekosistem sawah: Padi -> Tikus -> Ular -> Elang -> Pengurai. Peran ular dalam rantai makanan tersebut adalah sebagai ....",
        options: {
          A: "produsen",
          B: "konsumen tingkat I",
          C: "konsumen tingkat II",
          D: "pengurai (dekomposer)"
        },
        answer: "C"
      },
      {
        id: 13,
        topic: "Keseimbangan Rantai Makanan",
        stimulus: null,
        prompt: "Pada rantai makanan Padi -> Tikus -> Ular -> Elang, jika populasi ular menurun drastis akibat perburuan liar, kemungkinan yang akan terjadi adalah ....",
        options: {
          A: "populasi tikus meningkat pesat dan hasil panen padi menurun",
          B: "populasi tikus ikut punah dan populasi elang meningkat",
          C: "hasil panen padi melimpah karena tikus tidak memiliki makanan",
          D: "tidak ada perubahan sama sekali pada ekosistem sawah"
        },
        answer: "A"
      },
      {
        id: 14,
        topic: "Dampak Betonisasi Perkotaan",
        stimulus: null,
        prompt: "Penutupan seluruh permukaan tanah dengan beton dan aspal di daerah perkotaan dapat menimbulkan dampak buruk bagi siklus air, yaitu ....",
        options: {
          A: "mempercepat proses penguapan air laut",
          B: "menghambat proses peresapan air hujan (infiltrasi) ke dalam tanah sehingga memicu banjir",
          C: "meningkatkan jumlah awan hujan di pegunungan",
          D: "membuat air sungai menjadi lebih jernih dan bebas sampah"
        },
        answer: "B"
      },
      {
        id: 15,
        topic: "Ciri Fisik Air Bersih",
        stimulus: null,
        prompt: "Ciri-ciri fisik air bersih yang layak digunakan untuk kebutuhan sehari-hari adalah ....",
        options: {
          A: "berwarna keruh kecokelatan, berbau lumpur, dan terasa asin",
          B: "jernih, tidak berwarna, tidak berbau, dan tidak berasa",
          C: "berwarna kekuningan, berbusa, dan bersuhu panas",
          D: "jernih tetapi berbau menyengat dan terdapat banyak jentik nyamuk"
        },
        answer: "B"
      },
      {
        id: 16,
        topic: "Dampak Krisis Air Bersih",
        stimulus: null,
        prompt: "Dampak yang dialami masyarakat apabila suatu wilayah mengalami kekurangan air bersih dalam waktu yang lama adalah ....",
        options: {
          A: "hasil pertanian meningkat dan lingkungan menjadi subur",
          B: "munculnya berbagai penyakit kulit dan pencernaan seperti diare serta gagal panen",
          C: "kualitas udara menjadi semakin lembap dan dingin",
          D: "cadangan air sumur warga bertambah penuh"
        },
        answer: "B"
      },
      {
        id: 17,
        topic: "Hilangnya Produsen Ekosistem",
        stimulus: null,
        prompt: "Jika seluruh tumbuhan hijau sebagai produsen di sebuah ekosistem hutan mati akibat kebakaran hebat, dampak yang akan terjadi pada rantai makanan adalah ....",
        options: {
          A: "hewan herbivora akan semakin gemuk dan berkembang biak",
          B: "seluruh konsumen akan kehilangan sumber energi utama sehingga ekosistem terganggu atau rusak",
          C: "hewan karnivora langsung berubah menjadi produsen",
          D: "rantai makanan tetap berjalan normal tanpa hambatan"
        },
        answer: "B"
      },
      {
        id: 18,
        topic: "Energi Fosil & Pemanasan Global",
        stimulus: null,
        prompt: "Penggunaan sumber daya alam yang tidak dapat diperbarui seperti minyak bumi dan batu bara secara boros dan terus-menerus akan menimbulkan akibat jangka panjang berupa ....",
        options: {
          A: "cadangan energi fosil cepat habis dan memperparah pemanasan global",
          B: "minyak bumi akan terbentuk kembali dalam waktu satu minggu",
          C: "kualitas udara di bumi menjadi semakin bersih",
          D: "harga bahan bakar menjadi gratis selamanya"
        },
        answer: "A"
      },
      {
        id: 19,
        topic: "Adaptasi Masyarakat terhadap Alam",
        stimulus: null,
        prompt: "Alasan utama kondisi alam di suatu daerah sangat memengaruhi jenis pekerjaan dan budaya masyarakat setempat adalah ....",
        options: {
          A: "masyarakat beradaptasi dengan memanfaatkan sumber daya alam yang tersedia di lingkungannya",
          B: "pemerintah melarang masyarakat memilih pekerjaan di luar daerahnya",
          C: "semua daerah di Indonesia memiliki kondisi tanah dan iklim yang sama persis",
          D: "masyarakat tidak membutuhkan sumber daya alam untuk bertahan hidup"
        },
        answer: "A"
      },
      {
        id: 20,
        topic: "Karakteristik Dataran Rendah",
        stimulus: null,
        prompt: "Karakteristik kondisi alam daerah dataran rendah yang membedakannya dari dataran tinggi adalah ....",
        options: {
          A: "memiliki ketinggian di atas 1.000 meter di atas permukaan laut dan bersuhu sangat dingin",
          B: "permukaan tanah relatif datar, ketinggian di bawah 200 meter di atas permukaan laut, dan cocok untuk permukiman serta pertanian padi",
          C: "selalu tertutup salju abadi sepanjang tahun",
          D: "memiliki tebing curam yang tidak dapat dilalui kendaraan"
        },
        answer: "B"
      },
      {
        id: 21,
        topic: "Kerusakan Ekosistem Laut",
        stimulus: null,
        prompt: "Menangkap ikan di laut menggunakan bom ikan dan pukat harimau merupakan tindakan yang dilarang karena berdampak buruk, yaitu ....",
        options: {
          A: "membuat terumbu karang tumbuh lebih cepat",
          B: "merusak terumbu karang dan membunuh ikan-ikan kecil sehingga merusak ekosistem laut",
          C: "menjaga kelestarian biota laut untuk generasi mendatang",
          D: "meningkatkan jumlah populasi ikan di perairan dangkal"
        },
        answer: "B"
      },
      {
        id: 22,
        topic: "Kegiatan Distribusi",
        stimulus: null,
        prompt: 'Perhatikan pernyataan berikut: "Seorang kurir mengantarkan paket pakaian dari pabrik konveksi menuju toko-toko di berbagai kota." Kegiatan yang dilakukan kurir tersebut merupakan contoh kegiatan ....',
        options: {
          A: "produksi",
          B: "konsumsi",
          C: "distribusi",
          D: "investasi"
        },
        answer: "C"
      },
      {
        id: 23,
        topic: "Prediksi Rantai Makanan Kebun",
        stimulus: null,
        prompt: "Di sebuah ekosistem kebun terdapat rantai makanan: Daun -> Ulat -> Burung Pipit -> Kucing. Jika banyak burung pipit ditangkap untuk diperjualbelikan, prediksi yang tepat adalah ....",
        options: {
          A: "jumlah ulat berkurang dan daun tumbuh semakin lebat",
          B: "jumlah ulat meningkat tajam sehingga banyak tanaman rusak dimakan ulat",
          C: "jumlah kucing meningkat pesat karena makanan melimpah",
          D: "tidak ada perubahan pada jumlah ulat maupun tanaman"
        },
        answer: "B"
      },
      {
        id: 24,
        topic: "Tahap Kondensasi Siklus Air",
        stimulus: null,
        prompt: "Tahapan dalam siklus air ketika uap air di atmosfer mengalami pendinginan lalu berubah menjadi titik-titik air yang membentuk awan disebut ....",
        options: {
          A: "evaporasi",
          B: "kondensasi",
          C: "presipitasi",
          D: "infiltrasi"
        },
        answer: "B"
      },
      {
        id: 25,
        topic: "Kebiasaan Menghemat Air",
        stimulus: null,
        prompt: "Kebiasaan menghemat air yang tepat saat menyiram tanaman atau membersihkan halaman rumah adalah ....",
        options: {
          A: "membiarkan keran selang mengalir terus-menerus meskipun sudah selesai digunakan",
          B: "menggunakan air bekas cucian beras atau sayuran untuk menyiram tanaman di pagi atau sore hari",
          C: "menyiram halaman yang berdebu menggunakan air minum kemasan setiap jam",
          D: "mencuci kendaraan setiap hari dengan semprotan air bertekanan tinggi selama berjam-jam"
        },
        answer: "B"
      },
      {
        id: 26,
        topic: "Indonesia Negara Maritim",
        stimulus: null,
        prompt: "Karena sebagian besar wilayahnya berupa perairan laut yang luas dan memiliki ribuan pulau, Indonesia dijuluki sebagai negara ....",
        options: {
          A: "industri",
          B: "maritim",
          C: "daratan",
          D: "kutub"
        },
        answer: "B"
      },
      {
        id: 27,
        topic: "Posisi Strategis Indonesia",
        stimulus: null,
        prompt: "Letak geografis Indonesia yang berada di persimpangan dua benua dan dua samudra menjadikan Indonesia sangat strategis di bidang ....",
        options: {
          A: "perdagangan dan pelayaran internasional",
          B: "olahraga musim dingin",
          C: "pertanian daerah gurun",
          D: "penelitian kutub selatan"
        },
        answer: "A"
      },
      {
        id: 28,
        topic: "Indonesia Negara Agraris",
        stimulus: null,
        prompt: "Indonesia juga dikenal dengan julukan negara agraris karena ....",
        options: {
          A: "seluruh penduduknya bekerja sebagai pelaut",
          B: "sebagian besar penduduknya bermata pencaharian di bidang pertanian dan memiliki tanah yang subur",
          C: "memiliki empat musim yaitu semi, panas, gugur, dan dingin",
          D: "tidak memiliki wilayah pegunungan sama sekali"
        },
        answer: "B"
      },
      {
        id: 29,
        topic: "Kegiatan Ekonomi Perindustrian",
        stimulus: null,
        prompt: "Kegiatan mengolah bahan mentah seperti kayu gelondongan menjadi barang jadi seperti meja dan kursi termasuk jenis kegiatan ekonomi di bidang ....",
        options: {
          A: "perindustrian / kerajinan",
          B: "perikanan",
          C: "pertambangan",
          D: "pariwisata"
        },
        answer: "A"
      },
      {
        id: 30,
        topic: "Kegiatan Ekonomi Bidang Jasa",
        stimulus: null,
        prompt: "Seorang dokter yang memeriksa pasien dan seorang guru yang mengajar siswa di sekolah merupakan contoh kegiatan ekonomi di bidang ....",
        options: {
          A: "pertanian",
          B: "peternakan",
          C: "jasa",
          D: "perkebunan"
        },
        answer: "C"
      },
      {
        id: 31,
        topic: "Pulau Besar Indonesia",
        stimulus: null,
        prompt: "Lima pulau besar yang ada di wilayah Negara Kesatuan Republik Indonesia adalah ....",
        options: {
          A: "Sumatera, Jawa, Kalimantan, Sulawesi, dan Papua",
          B: "Sumatera, Bali, Lombok, Madura, dan Bangka",
          C: "Jawa, Madura, Nias, Sumbawa, dan Flores",
          D: "Kalimantan, Maluku, Timor, Halmahera, dan Belitung"
        },
        answer: "A"
      },
      {
        id: 32,
        topic: "Kebutuhan Sekunder",
        stimulus: null,
        prompt: "Sepeda, televisi, dan lemari es merupakan barang-barang yang dibeli untuk melengkapi kebutuhan pokok agar hidup lebih nyaman. Barang-barang tersebut termasuk kebutuhan ....",
        options: {
          A: "primer",
          B: "sekunder",
          C: "tersier",
          D: "darurat"
        },
        answer: "B"
      },
      {
        id: 33,
        topic: "Pelaku Ekonomi Produsen",
        stimulus: null,
        prompt: "Seorang pembuat roti mengolah tepung terigu, telur, gula, dan mentega menjadi roti yang siap dijual. Pelaku kegiatan ekonomi tersebut disebut ....",
        options: {
          A: "produsen",
          B: "distributor",
          C: "konsumen",
          D: "pembeli"
        },
        answer: "A"
      },
      {
        id: 34,
        topic: "Komponen Abiotik Ekosistem",
        stimulus: null,
        prompt: "Air, udara, tanah, suhu, dan cahaya matahari di dalam sebuah ekosistem termasuk ke dalam komponen ....",
        options: {
          A: "biotik",
          B: "abiotik",
          C: "produsen",
          D: "konsumen"
        },
        answer: "B"
      },
      {
        id: 35,
        topic: "Kegiatan Perdagangan",
        stimulus: null,
        prompt: "Kegiatan membeli barang dari petani atau produsen lalu menjualnya kembali kepada masyarakat di pasar disebut kegiatan ....",
        options: {
          A: "perdagangan",
          B: "perhutanan",
          C: "pertambangan",
          D: "perkebunan"
        },
        answer: "A"
      },
      {
        id: 36,
        topic: "Tahap Infiltrasi Siklus Air",
        stimulus: null,
        prompt: "Tahapan siklus air ketika air hujan yang jatuh ke permukaan bumi meresap ke dalam pori-pori tanah menjadi cadangan air tanah disebut ....",
        options: {
          A: "evaporasi",
          B: "transpirasi",
          C: "kondensasi",
          D: "infiltrasi"
        },
        answer: "D"
      },
      {
        id: 37,
        topic: "Pencemaran Ekosistem Danau",
        stimulus: null,
        prompt: "Dalam sebuah ekosistem danau terdapat rantai makanan: Fitoplankton -> Ikan Kecil -> Ikan Besar -> Burung Bangau. Jika limbah pabrik dibuang ke danau sehingga semua fitoplankton mati, kemungkinan yang terjadi adalah ....",
        options: {
          A: "ikan kecil berkembang biak lebih cepat",
          B: "ikan kecil kekurangan makanan dan mati, yang kemudian menurunkan populasi ikan besar dan burung bangau",
          C: "burung bangau memakan limbah pabrik sebagai pengganti ikan",
          D: "ekosistem danau menjadi semakin sehat dan seimbang"
        },
        answer: "B"
      },
      {
        id: 38,
        topic: "Pelestarian Sumber Daya Alam",
        stimulus: null,
        prompt: "Dua contoh kegiatan manusia yang mencerminkan pelestarian sumber daya alam adalah ....",
        options: {
          A: "melakukan reboisasi dan menerapkan sistem tebang pilih tanam",
          B: "membuka lahan dengan cara membakar hutan dan membuang sampah ke sungai",
          C: "menangkap ikan dengan racun dan menambang pasir secara liar",
          D: "menggunakan kantong plastik sekali pakai dan membiarkan keran air bocor"
        },
        answer: "A"
      },
      {
        id: 39,
        topic: "Tahapan Siklus Air",
        stimulus: null,
        prompt: "Pasangan dua tahapan siklus air beserta penjelasan yang benar adalah ....",
        options: {
          A: "evaporasi adalah turunnya hujan, sedangkan presipitasi adalah penguapan air laut",
          B: "evaporasi adalah penguapan air dari permukaan bumi akibat panas matahari, sedangkan presipitasi adalah jatuhnya titik-titik air dari awan ke bumi (hujan)",
          C: "kondensasi adalah penyerapan air ke tanah, sedangkan infiltrasi adalah pembentukan awan",
          D: "transpirasi adalah turunnya salju, sedangkan evaporasi adalah pembekuan air sungai"
        },
        answer: "B"
      },
      {
        id: 40,
        topic: "Contoh Produksi & Distribusi",
        stimulus: null,
        prompt: "Pasangan dua jenis kegiatan ekonomi beserta contohnya yang tepat adalah ....",
        options: {
          A: "produksi (makan siang di kantin) dan konsumsi (menjahit baju di pabrik)",
          B: "produksi (petani menanam dan memanen padi) dan distribusi (pedagang menyalurkan beras ke warung-warung)",
          C: "distribusi (memakai sepatu baru) dan konsumsi (mengirim barang dengan truk ekspedisi)",
          D: "konsumsi (membuat kerajinan gerabah) dan produksi (membeli buku tulis di toko)"
        },
        answer: "B"
      }
    ]
  },

  matematika: {
    id: "matematika",
    label: "Matematika",
    shortDesc: "SAS Ganjil (Bilangan Cacah, FPB/KPK, Pecahan, Bangun Datar)",
    fullTitle: "Latihan Soal SAS Ganjil Matematika",
    subtitle: "Kelas V SD, Semester Ganjil (35 Soal)",
    timePerQuestionSec: 60,
    questions: [
      {
        id: 1,
        topic: "Membaca Bilangan Cacah",
        stimulus: null,
        prompt: "Ayah membelikan Raka sepasang sepatu olahraga baru di toko. Pada label harga sepatu tersebut tertulis Rp84.500. Bilangan 84.500 dibaca ....",
        options: {
          A: "delapan puluh empat ribu lima puluh",
          B: "delapan puluh empat ribu lima ratus",
          C: "delapan puluh lima ribu empat ratus",
          D: "delapan ratus empat puluh lima ribu"
        },
        answer: "B"
      },
      {
        id: 2,
        topic: "Mengurutkan Bilangan Cacah",
        stimulus: {
          type: "table",
          headers: ["Mainan", "Robot", "Mobil-mobilan", "Boneka", "Puzzle"],
          rows: [
            ["Harga", "Rp45.750", "Rp42.900", "Rp45.250", "Rp43.500"]
          ]
        },
        prompt: "Perhatikan daftar harga empat mainan pada tabel di atas. Urutan bilangan harga mainan dari yang terkecil ke terbesar adalah ....",
        options: {
          A: "42.900; 43.500; 45.750; 45.250",
          B: "43.500; 42.900; 45.250; 45.750",
          C: "42.900; 43.500; 45.250; 45.750",
          D: "45.750; 45.250; 43.500; 42.900"
        },
        answer: "C"
      },
      {
        id: 3,
        topic: "Membandingkan Bilangan Cacah",
        stimulus: null,
        prompt: "Perhatikan dua kartu bilangan berikut: [ 67.450 ] dan [ 67.540 ]. Tanda perbandingan yang tepat untuk melengkapi kalimat 67.450 ... 67.540 adalah ....",
        options: {
          A: "<",
          B: ">",
          C: "=",
          D: "≥"
        },
        answer: "A"
      },
      {
        id: 4,
        topic: "Kelipatan Persekutuan",
        stimulus: null,
        prompt: "Kelipatan persekutuan dari bilangan 4 dan 6 yang nilainya kurang dari 40 adalah ....",
        options: {
          A: "12 dan 24",
          B: "6, 12, dan 24",
          C: "12, 18, dan 36",
          D: "12, 24, dan 36"
        },
        answer: "D"
      },
      {
        id: 5,
        topic: "Faktor Persekutuan Terbesar (FPB)",
        stimulus: null,
        prompt: "Ibu membuat 24 kue donat dan 36 kue bolu untuk dibagikan kepada tetangga dalam beberapa kotak dengan isi yang sama banyak. Faktor Persekutuan Terbesar (FPB) dari 24 dan 36 adalah ....",
        options: {
          A: "6",
          B: "12",
          C: "18",
          D: "24"
        },
        answer: "B"
      },
      {
        id: 6,
        topic: "Penjumlahan Pecahan Berpenyebut Sama",
        stimulus: null,
        prompt: "Sebuah loyang pizza dipotong menjadi 8 bagian sama besar. Adik memakan 2 bagian (2/8) dan kakak memakan 3 bagian (3/8). Jumlah seluruh bagian pizza yang telah dimakan adalah ....",
        options: {
          A: "3/8",
          B: "4/8",
          C: "5/8",
          D: "6/8"
        },
        answer: "C"
      },
      {
        id: 7,
        topic: "Penjumlahan Pecahan Berpenyebut Beda",
        stimulus: null,
        prompt: "Hasil penjumlahan dari pecahan 2/3 + 1/4 adalah ....",
        options: {
          A: "11/12",
          B: "3/7",
          C: "9/12",
          D: "10/12"
        },
        answer: "A"
      },
      {
        id: 8,
        topic: "Pengurangan Pecahan",
        stimulus: null,
        prompt: "Ibu memiliki persediaan 3/4 kg gula pasir di dapur. Sebanyak 1/2 kg gula pasir digunakan untuk membuat teh manis. Sisa gula pasir Ibu sekarang adalah ....",
        options: {
          A: "1/8 kg",
          B: "1/4 kg",
          C: "1/2 kg",
          D: "2/4 kg"
        },
        answer: "B"
      },
      {
        id: 9,
        topic: "Keliling Persegi Panjang",
        stimulus: null,
        prompt: "Sebuah papan tulis berbentuk persegi panjang memiliki panjang 18 cm dan lebar 12 cm pada gambar denah. Keliling persegi panjang tersebut adalah ....",
        options: {
          A: "30 cm",
          B: "48 cm",
          C: "54 cm",
          D: "60 cm"
        },
        answer: "D"
      },
      {
        id: 10,
        topic: "Luas Belah Ketupat",
        stimulus: null,
        prompt: "Dina membuat hiasan dinding berbentuk belah ketupat dari kertas karton. Panjang kedua diagonalnya berturut-turut adalah 16 cm dan 14 cm. Luas hiasan dinding tersebut adalah ....",
        options: {
          A: "60 cm²",
          B: "98 cm²",
          C: "112 cm²",
          D: "224 cm²"
        },
        answer: "C"
      },
      {
        id: 11,
        topic: "Nilai Tempat Bilangan Cacah",
        stimulus: null,
        prompt: "Perhatikan bilangan 73.825 dan pernyataan-pernyataan berikut: (1) Angka 7 menempati nilai tempat puluh ribuan. (2) Nilai angka 8 pada bilangan tersebut adalah 800. (3) Bilangan tersebut dibaca tujuh puluh tiga ribu delapan ratus lima puluh dua. (4) Angka 2 menempati nilai tempat ratusan. Pernyataan yang benar ditunjukkan oleh nomor ....",
        options: {
          A: "(1) dan (2)",
          B: "(1) dan (3)",
          C: "(2) dan (4)",
          D: "(3) dan (4)"
        },
        answer: "A"
      },
      {
        id: 12,
        topic: "Menentukan Pasangan FPB",
        stimulus: null,
        prompt: "Pasangan bilangan berikut yang memiliki Faktor Persekutuan Terbesar (FPB) sama dengan 6 adalah ....",
        options: {
          A: "12 dan 18",
          B: "12 dan 20",
          C: "15 dan 25",
          D: "18 dan 27"
        },
        answer: "A"
      },
      {
        id: 13,
        topic: "Kesamaan Nilai Pengurangan Pecahan",
        stimulus: null,
        prompt: "Perhatikan operasi pengurangan pecahan berikut: (1) 3/4 − 1/4 = 1/2, (2) 5/6 − 1/3 = 1/2, (3) 4/5 − 1/5 = 1/2, (4) 7/8 − 1/4 = 1/2. Dua pernyataan yang benar terkait kesamaan nilai operasi pengurangan pecahan adalah ....",
        options: {
          A: "(1) dan (2)",
          B: "(1) dan (3)",
          C: "(2) dan (4)",
          D: "(3) dan (4)"
        },
        answer: "A"
      },
      {
        id: 14,
        topic: "Analisis Perbandingan Pecahan",
        stimulus: null,
        prompt: "Sebuah diagram batang A menunjukkan 5 bagian diarsir dari 6 bagian sama besar (5/6), sedangkan diagram B menunjukkan 1 bagian diarsir dari 2 bagian sama besar (1/2). Perhatikan pernyataan berikut: (1) Selisih pecahan A dan B adalah 1/3. (2) Pecahan B senilai dengan 3/6. (3) Hasil pengurangan pecahan A oleh B adalah 4/6. (4) Pecahan A lebih kecil daripada pecahan B. Dua pernyataan analisis yang benar adalah ....",
        options: {
          A: "(1) dan (3)",
          B: "(1) dan (2)",
          C: "(2) dan (4)",
          D: "(3) dan (4)"
        },
        answer: "B"
      },
      {
        id: 15,
        topic: "Keliling dan Luas Persegi",
        stimulus: null,
        prompt: "Sebuah keramik berbentuk persegi memiliki panjang sisi 15 cm. Keliling dan luas keramik tersebut berturut-turut adalah ....",
        options: {
          A: "Keliling 30 cm dan Luas 225 cm²",
          B: "Keliling 60 cm dan Luas 125 cm²",
          C: "Keliling 60 cm dan Luas 225 cm²",
          D: "Keliling 45 cm dan Luas 225 cm²"
        },
        answer: "C"
      },
      {
        id: 16,
        topic: "Angka Nilai Tempat Ribuan",
        stimulus: null,
        prompt: "Perhatikan kartu bilangan [ 92.641 ]. Angka yang menempati nilai tempat ribuan pada bilangan tersebut adalah ....",
        options: {
          A: "9",
          B: "2",
          C: "6",
          D: "4"
        },
        answer: "B"
      },
      {
        id: 17,
        topic: "Identifikasi Bilangan Genap",
        stimulus: null,
        prompt: "Di sebuah klinik kesehatan terdapat empat nomor antrean yang tercatat di layar: 12.345, 12.348, 12.351, dan 12.357. Nomor antrean yang merupakan bilangan genap adalah ....",
        options: {
          A: "12.345",
          B: "12.348",
          C: "12.351",
          D: "12.357"
        },
        answer: "B"
      },
      {
        id: 18,
        topic: "Kelipatan Persekutuan 6 dan 8",
        stimulus: null,
        prompt: "Bilangan di bawah ini yang merupakan kelipatan persekutuan dari 6 dan 8 adalah ....",
        options: {
          A: "18",
          B: "32",
          C: "48",
          D: "54"
        },
        answer: "C"
      },
      {
        id: 19,
        topic: "Soal Cerita Penjumlahan Pecahan",
        stimulus: null,
        prompt: "Untuk membuat adonan kue, Ibu mencampurkan 1/2 kg tepung terigu dengan 2/5 kg tepung beras. Total berat campuran tepung tersebut adalah ....",
        options: {
          A: "3/7 kg",
          B: "7/10 kg",
          C: "8/10 kg",
          D: "9/10 kg"
        },
        answer: "D"
      },
      {
        id: 20,
        topic: "Luas Jajargenjang",
        stimulus: null,
        prompt: "Sebuah bangun datar jajargenjang diketahui memiliki panjang alas 14 cm, tinggi 9 cm, dan sisi miring 11 cm. Informasi yang benar mengenai jajargenjang tersebut adalah ....",
        options: {
          A: "Luas jajargenjang tersebut adalah 154 cm²",
          B: "Luas jajargenjang tersebut adalah 126 cm²",
          C: "Luas jajargenjang tersebut adalah 99 cm²",
          D: "Luas jajargenjang tersebut adalah 63 cm²"
        },
        answer: "B"
      },
      {
        id: 21,
        topic: "Nilai Tempat Puluh Ribuan",
        stimulus: null,
        prompt: "Pada bilangan cacah 58.394, angka 5 menempati nilai tempat ....",
        options: {
          A: "puluh ribuan",
          B: "ribuan",
          C: "ratusan",
          D: "puluhan"
        },
        answer: "A"
      },
      {
        id: 22,
        topic: "Nilai Angka Bilangan",
        stimulus: null,
        prompt: "Nilai angka 6 pada bilangan 46.712 adalah ....",
        options: {
          A: "60",
          B: "600",
          C: "6.000",
          D: "60.000"
        },
        answer: "C"
      },
      {
        id: 23,
        topic: "Operasi Hitung Uang Belanja",
        stimulus: null,
        prompt: "Budi membeli 3 buku tulis dengan harga Rp4.500 per buku dan 1 kotak pensil seharga Rp15.000. Jika Budi membayar dengan selembar uang Rp50.000, uang kembalian yang diterimanya adalah ....",
        options: {
          A: "Rp19.500",
          B: "Rp21.500",
          C: "Rp22.500",
          D: "Rp28.500"
        },
        answer: "B"
      },
      {
        id: 24,
        topic: "Soal Cerita KPK Waktu",
        stimulus: null,
        prompt: "Lampu merah menyala setiap 6 detik sekali, sedangkan lampu kuning menyala setiap 8 detik sekali. Jika kedua lampu menyala bersamaan pada pukul 08.00.00, kedua lampu akan menyala bersamaan lagi pada pukul ....",
        options: {
          A: "08.00.12",
          B: "08.00.14",
          C: "08.00.18",
          D: "08.00.24"
        },
        answer: "D"
      },
      {
        id: 25,
        topic: "Soal Cerita FPB Pembagian",
        stimulus: null,
        prompt: "Pak Guru memiliki 30 pensil dan 45 penghapus yang akan dibagikan sama banyak kepada siswa berprestasi. Jumlah siswa terbanyak yang dapat menerima alat tulis tersebut adalah ....",
        options: {
          A: "5 siswa",
          B: "10 siswa",
          C: "15 siswa",
          D: "30 siswa"
        },
        answer: "C"
      },
      {
        id: 26,
        topic: "Penjumlahan Pecahan Campuran",
        stimulus: null,
        prompt: "Di atas sebuah timbangan diletakkan sekantong apel seberat 1/2 kg dan sekantong jeruk seberat 3/4 kg. Jumlah berat seluruh buah pada timbangan tersebut adalah ....",
        options: {
          A: "1 kg",
          B: "1 1/4 kg",
          C: "1 1/2 kg",
          D: "1 3/4 kg"
        },
        answer: "B"
      },
      {
        id: 27,
        topic: "Operasi Campuran Pecahan",
        stimulus: null,
        prompt: "Ibu memiliki 3/4 kg tepung terigu, lalu membeli lagi 1/2 kg. Jika 5/8 kg tepung digunakan untuk memasak gorengan, sisa tepung Ibu sekarang adalah ....",
        options: {
          A: "5/8 kg",
          B: "3/8 kg",
          C: "7/8 kg",
          D: "1/2 kg"
        },
        answer: "A"
      },
      {
        id: 28,
        topic: "Pengurangan Pecahan Berpenyebut Beda",
        stimulus: null,
        prompt: "Jarak rumah Rina ke sekolah adalah 2 km. Hari ini Rina menempuh jarak 3/4 km dengan berjalan kaki, lalu melanjutkan perjalanan 4/5 km dengan naik sepeda. Sisa jarak yang masih harus ditempuh Rina adalah ....",
        options: {
          A: "7/20 km",
          B: "8/20 km",
          C: "9/20 km",
          D: "11/20 km"
        },
        answer: "C"
      },
      {
        id: 29,
        topic: "Luas Trapesium",
        stimulus: null,
        prompt: "Sebuah bangun datar trapesium memiliki panjang dua sisi sejajar masing-masing 10 cm dan 16 cm, serta tinggi 8 cm. Luas trapesium tersebut adalah ....",
        options: {
          A: "64 cm²",
          B: "80 cm²",
          C: "96 cm²",
          D: "104 cm²"
        },
        answer: "D"
      },
      {
        id: 30,
        topic: "Luas Segitiga",
        stimulus: null,
        prompt: "Sebuah bendera regu pramuka berbentuk segitiga memiliki panjang alas 24 cm dan tinggi 15 cm. Luas kain bendera tersebut adalah ....",
        options: {
          A: "120 cm²",
          B: "180 cm²",
          C: "240 cm²",
          D: "360 cm²"
        },
        answer: "B"
      },
      {
        id: 31,
        topic: "Mengurutkan Data Pengunjung",
        stimulus: null,
        prompt: "Data jumlah pengunjung perpustakaan daerah selama empat bulan adalah sebagai berikut: Januari 14.850 orang, Februari 15.200 orang, Maret 14.580 orang, dan April 15.050 orang. Urutan bulan dari pengunjung terbanyak hingga paling sedikit adalah ....",
        options: {
          A: "Februari, April, Januari, Maret",
          B: "Februari, Januari, April, Maret",
          C: "April, Februari, Januari, Maret",
          D: "Maret, Januari, April, Februari"
        },
        answer: "A"
      },
      {
        id: 32,
        topic: "Selisih Bilangan Cacah",
        stimulus: null,
        prompt: "Hasil panen padi petani Desa Makmur bulan ini mencapai 75.400 kg, sedangkan bulan lalu mencapai 68.750 kg. Selisih hasil panen kedua bulan tersebut adalah ....",
        options: {
          A: "6.350 kg",
          B: "6.550 kg",
          C: "6.650 kg",
          D: "7.650 kg"
        },
        answer: "C"
      },
      {
        id: 33,
        topic: "Pembagian Merata dengan FPB",
        stimulus: null,
        prompt: "Panitia bakti sosial menyiapkan 48 bungkus mi instan dan 60 kaleng susu untuk dibagikan kepada sebanyak-banyaknya keluarga dengan jumlah yang sama banyak. Banyak mi instan dan susu yang diterima setiap keluarga adalah ....",
        options: {
          A: "3 bungkus mi instan dan 5 kaleng susu",
          B: "4 bungkus mi instan dan 5 kaleng susu",
          C: "4 bungkus mi instan dan 6 kaleng susu",
          D: "5 bungkus mi instan dan 4 kaleng susu"
        },
        answer: "B"
      },
      {
        id: 34,
        topic: "Hitung Campuran Pecahan Campuran",
        stimulus: null,
        prompt: "Persediaan minyak goreng di dapur adalah 1 1/2 liter. Ibu membeli lagi 3/4 liter, lalu menggunakannya sebanyak 1 1/4 liter untuk menggoreng. Sisa persediaan minyak goreng Ibu sekarang adalah ....",
        options: {
          A: "1/2 liter",
          B: "3/4 liter",
          C: "1 1/4 liter",
          D: "1 liter"
        },
        answer: "D"
      },
      {
        id: 35,
        topic: "Luas Gabungan Bangun Datar",
        stimulus: null,
        prompt: "Sebuah taman bermain terdiri atas gabungan bangun persegi panjang (panjang 12 m, lebar 8 m) dan sebuah segitiga di salah satu sisinya (alas 8 m, tinggi 5 m). Luas gabungan taman tersebut adalah ....",
        options: {
          A: "96 m²",
          B: "106 m²",
          C: "116 m²",
          D: "136 m²"
        },
        answer: "C"
      }
    ]
  }
};

window.QUIZ_DATA = window.QUIZ_BANK.bahasa_indonesia;
