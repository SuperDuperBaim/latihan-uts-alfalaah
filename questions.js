/* Bank Soal Kelas V SD: Bahasa Indonesia & PJOK (masing-masing 40 Soal Pilihan Ganda + Kunci Jawaban) */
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
  }
};

window.QUIZ_DATA = window.QUIZ_BANK.bahasa_indonesia;
