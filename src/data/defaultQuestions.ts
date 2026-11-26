import { Question } from '../types';
import dekomposisiMasalahImg from '../assets/images/dekomposisi_masalah_1795708448396.jpg';
import polaKomputasionalImg from '../assets/images/pola_komputasional_1795708451270.jpg';
import teknologiDigitalImg from '../assets/images/teknologi_digital_jaringan_1795708450814.jpg';
import perangkatKerasImg from '../assets/images/perangkat_keras_komputer_1795708448943.jpg';
import keamananDataImg from '../assets/images/keamanan_data_pribadi_1795708450448.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // --- PILIHAN GANDA (18 SOAL) ---
  // 1-3: Pemecahan Masalah dalam Kehidupan Sehari-hari
  {
    id: 1,
    type: 'pg',
    topic: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    difficulty: 'Mudah',
    image: dekomposisiMasalahImg,
    imageAlt: 'Ilustrasi langkah persiapan perlengkapan sekolah: buku, kotak pensil, botol minum, dan tas sekolah',
    text: 'Perhatikan gambar langkah persiapan perlengkapan sekolah di atas! Agar tidak ada barang yang tertinggal saat berangkat ke sekolah, Budi memecah pekerjaan menyiapkan tas menjadi empat langkah kecil yang berurutan: menyiapkan buku, menyiapkan kotak pensil, menyiapkan botol minum, lalu memasukkannya ke dalam tas sekolah. Cara memecah masalah besar menjadi langkah-langkah kecil seperti pada gambar disebut...',
    options: [
      { id: 'A', text: 'Abstraksi' },
      { id: 'B', text: 'Dekomposisi' },
      { id: 'C', text: 'Enkripsi' },
      { id: 'D', text: 'Simulasi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dekomposisi adalah proses memecah masalah atau tugas yang besar dan kompleks menjadi bagian-bagian kecil yang lebih mudah dikerjakan secara berurutan.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    difficulty: 'Sedang',
    text: 'Lampu belajar di kamar Sari tiba-tiba tidak menyala saat tombol saklarnya ditekan. Agar dapat menemukan penyebab masalah secara tepat, langkah pemecahan masalah yang paling sistematis untuk dilakukan Sari adalah...',
    options: [
      { id: 'A', text: 'Langsung membuang lampu belajar ke tempat sampah' },
      { id: 'B', text: 'Memeriksa satu per satu kemungkinan penyebab seperti colokan kabel, stopkontak, dan kondisi bohlam' },
      { id: 'C', text: 'Membeli meja belajar baru yang lebih besar' },
      { id: 'D', text: 'Menyalakan semua alat elektronik di rumah secara bersamaan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dalam pemecahan masalah, kita perlu menelusuri akar penyebab secara bertahap dan sistematis mulai dari sambungan listrik, stopkontak, hingga kondisi bohlam sebelum mengambil kesimpulan.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    difficulty: 'Sedang',
    text: 'Ibu meminta Edo mengantar surat ke rumah Pak RT dan membeli garam di warung. Lokasi rumah Pak RT berada tepat di tengah perjalanan antara rumah Edo dan warung. Urutan rute paling efisien agar Edo tidak berjalan bolak-balik adalah...',
    options: [
      { id: 'A', text: 'Rumah -> Warung -> Rumah -> Rumah Pak RT -> Rumah' },
      { id: 'B', text: 'Rumah -> Rumah Pak RT -> Rumah -> Warung -> Rumah' },
      { id: 'C', text: 'Rumah -> Rumah Pak RT (mengantar surat) -> Warung (membeli garam) -> Pulang ke Rumah' },
      { id: 'D', text: 'Rumah -> Warung -> Bermain ke lapangan -> Warung lagi -> Rumah' },
    ],
    correctAnswer: 'C',
    explanation:
      'Rute paling efisien menyelesaikan pekerjaan yang searah tanpa memutar balik: berangkat ke rumah Pak RT yang berada di tengah jalan, melanjutkan ke warung, lalu langsung pulang.',
  },

  // 4-6: Konsep Dasar Berpikir Komputasional
  {
    id: 4,
    type: 'pg',
    topic: 'Konsep Dasar Berpikir Komputasional',
    difficulty: 'Mudah',
    image: polaKomputasionalImg,
    imageAlt: 'Deretan kartu pola bangun datar: lingkaran biru, dua segitiga kuning, persegi hijau berulang',
    text: 'Perhatikan gambar susunan kartu pola bangun datar di atas! Kartu-kartu tersebut disusun mengikuti pola berulang dari kiri ke kanan. Berdasarkan konsep pengenalan pola (pattern recognition) dalam berpikir komputasional, gambar yang tepat untuk mengisi kartu bertanda tanya (?) adalah...',
    options: [
      { id: 'A', text: '1 lingkaran biru' },
      { id: 'B', text: '2 segitiga kuning' },
      { id: 'C', text: '1 persegi hijau' },
      { id: 'D', text: '2 lingkaran biru' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pola berulang pada kartu adalah: (1) 1 lingkaran biru, (2) 2 segitiga kuning, (3) 1 persegi hijau. Setelah kartu persegi hijau keenam, siklus pola dimulai kembali dengan 1 lingkaran biru.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Konsep Dasar Berpikir Komputasional',
    difficulty: 'Sedang',
    text: 'Saat membuat peta rute menuju SD Negeri 3 Dangintukadaya, Andi hanya menggambar jalan utama, persimpangan, dan penanda sekolah tanpa menggambar warna cat pagar rumah warga atau jenis tanaman di pinggir jalan. Kemampuan menyaring informasi penting dan mengabaikan detail yang tidak relevan disebut...',
    options: [
      { id: 'A', text: 'Dekomposisi' },
      { id: 'B', text: 'Abstraksi' },
      { id: 'C', text: 'Algoritma' },
      { id: 'D', text: 'Pengulangan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Abstraksi adalah teknik berpikir komputasional untuk memfokuskan perhatian pada informasi penting dan menyaring atau mengabaikan detail yang tidak diperlukan.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Konsep Dasar Berpikir Komputasional',
    difficulty: 'Mudah',
    text: 'Berpikir komputasional membantu kita merancang solusi masalah secara terarah dan logis. Empat pilar utama dalam berpikir komputasional secara lengkap adalah...',
    options: [
      { id: 'A', text: 'Mengetik, mencetak, menyimpan, dan menghapus' },
      { id: 'B', text: 'Dekomposisi, pengenalan pola, abstraksi, dan algoritma' },
      { id: 'C', text: 'Monitor, keyboard, mouse, dan printer' },
      { id: 'D', text: 'Membaca, menulis, berhitung, dan menggambar' },
    ],
    correctAnswer: 'B',
    explanation:
      'Empat pilar utama berpikir komputasional (computational thinking) adalah Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma.',
  },

  // 7-9: Urutan Instruksi Logis
  {
    id: 7,
    type: 'pg',
    topic: 'Urutan Instruksi Logis',
    difficulty: 'Mudah',
    text: 'Perhatikan langkah-langkah membuat teh manis hangat secara acak berikut:\n(1) Aduk teh dan gula dengan sendok hingga larut\n(2) Tuangkan air panas ke dalam gelas yang berisi teh celup dan gula\n(3) Siapkan gelas, sendok, teh celup, dan gula secukupnya\n(4) Celupkan kantong teh hingga air berubah warna kecokelatan\nUrutan instruksi logis (algoritma) yang paling tepat adalah...',
    options: [
      { id: 'A', text: '(3) - (2) - (4) - (1)' },
      { id: 'B', text: '(1) - (2) - (3) - (4)' },
      { id: 'C', text: '(3) - (1) - (2) - (4)' },
      { id: 'D', text: '(2) - (3) - (1) - (4)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Urutan logis pembuatan teh dimulai dari menyiapkan alat dan bahan (3), menuangkan air panas (2), mencelupkan teh hingga larut warna (4), lalu mengaduk gula hingga manis merata (1).',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Urutan Instruksi Logis',
    difficulty: 'Sedang',
    text: 'Sebuah robot penyiram tanaman diprogram dengan aturan kondisi: "JIKA sensor mendeteksi tanah kering, MAKA nyalakan pompa air selama 5 detik. JIKA TIDAK (tanah basah), MAKA matikan pompa air." Apabila tanah di taman dalam keadaan basah karena baru turun hujan, tindakan yang dilakukan robot adalah...',
    options: [
      { id: 'A', text: 'Menyalakan pompa air selama 5 detik' },
      { id: 'B', text: 'Menyalakan pompa air secara terus-menerus' },
      { id: 'C', text: 'Mematikan pompa air dan tidak menyiram tanaman' },
      { id: 'D', text: 'Menunggu 5 detik lalu menyiram tanaman' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada percabangan logika JIKA-MAKA (IF-ELSE), karena kondisi "tanah kering" bernilai salah (tanah sedang basah), maka robot menjalankan perintah JIKA TIDAK, yaitu mematikan pompa air.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Urutan Instruksi Logis',
    difficulty: 'Sukar',
    text: 'Pada permainan koding di kelas, sebuah karakter robot diberi urutan instruksi sebagai berikut:\n"Maju 2 langkah -> Belok Kanan 90° -> Maju 2 langkah -> Belok Kanan 90° -> Maju 2 langkah -> Belok Kanan 90° -> Maju 2 langkah".\nJika robot berjalan di atas lantai datar tanpa halangan, bentuk lintasan yang dilalui robot adalah...',
    options: [
      { id: 'A', text: 'Segitiga sama sisi' },
      { id: 'B', text: 'Persegi' },
      { id: 'C', text: 'Lingkaran' },
      { id: 'D', text: 'Garis lurus memanjang' },
    ],
    correctAnswer: 'B',
    explanation:
      'Robot berjalan 4 sisi yang sama panjang (masing-masing 2 langkah) dengan 3 kali belokan sudut siku-siku (90°) ke kanan hingga kembali ke posisi awal, sehingga membentuk bangun persegi.',
  },

  // 10-12: Konsep Dasar Teknologi Digital
  {
    id: 10,
    type: 'pg',
    topic: 'Konsep Dasar Teknologi Digital',
    difficulty: 'Mudah',
    image: teknologiDigitalImg,
    imageAlt: 'Ilustrasi jaringan digital menghubungkan laptop, tablet, smartphone, dan komputer ke awan Wi-Fi',
    text: 'Perhatikan gambar ilustrasi teknologi digital di atas! Terlihat laptop, tablet, ponsel pintar, dan komputer meja saling terhubung melalui jaringan nirkabel (Wi-Fi) dan penyimpanan awan (cloud). Manfaat utama dari keterhubungan perangkat digital tersebut adalah...',
    options: [
      { id: 'A', text: 'Memudahkan pertukaran data, berbagi file, dan komunikasi antarperangkat secara cepat' },
      { id: 'B', text: 'Membuat komputer dan tablet tidak memerlukan listrik atau baterai selamanya' },
      { id: 'C', text: 'Mengubah ukuran layar ponsel pintar menjadi sebesar monitor komputer' },
      { id: 'D', text: 'Menghilangkan kebutuhan pengguna untuk memakai aplikasi pada laptop' },
    ],
    correctAnswer: 'A',
    explanation:
      'Jaringan internet dan komputasi awan memungkinkan berbagai perangkat digital bertukar informasi, mengakses dokumen yang sama, dan berkomunikasi jarak jauh dengan cepat.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Konsep Dasar Teknologi Digital',
    difficulty: 'Sedang',
    text: 'Di dalam sistem teknologi digital, komputer memproses teks, gambar, maupun suara dalam bentuk sinyal listrik "hidup" dan "mati". Sistem bilangan yang digunakan komputer untuk mewakili data tersebut dikenal sebagai bilangan biner yang hanya terdiri dari angka...',
    options: [
      { id: 'A', text: '1 dan 2' },
      { id: 'B', text: '0 dan 1' },
      { id: 'C', text: '0 sampai 9' },
      { id: 'D', text: '1 dan 10' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sistem bilangan biner (basis 2) hanya menggunakan dua digit angka, yaitu 0 (mati/off) dan 1 (hidup/on), sebagai bahasa dasar seluruh pemrosesan data digital di komputer.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Konsep Dasar Teknologi Digital',
    difficulty: 'Mudah',
    text: 'Siswa kelas 5 kini dapat membaca buku elektronik (e-book), mengerjakan kuis interaktif, dan berdiskusi tugas secara daring. Manakah di bawah ini yang merupakan contoh pemanfaatan teknologi digital secara bijak dan positif di lingkungan sekolah?',
    options: [
      { id: 'A', text: 'Menggunakan ponsel untuk menyontek jawaban teman saat ulangan berlangsung' },
      { id: 'B', text: 'Mencari referensi materi pelajaran dan berkolaborasi mengerjakan tugas kelompok lewat platform belajar' },
      { id: 'C', text: 'Bermain gim daring secara diam-diam saat guru sedang menjelaskan materi di kelas' },
      { id: 'D', text: 'Menyebarkan berita yang belum dipastikan kebenarannya ke grup percakapan kelas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pemanfaatan teknologi digital secara positif berarti menggunakannya untuk belajar, mencari sumber informasi terpercaya, dan bekerja sama secara produktif dan jujur.',
  },

  // 13-15: Perangkat Keras dan Perangkat Lunak Komputer
  {
    id: 13,
    type: 'pg',
    topic: 'Perangkat Keras dan Perangkat Lunak Komputer',
    difficulty: 'Mudah',
    image: perangkatKerasImg,
    imageAlt: 'Ilustrasi perangkat keras komputer di atas meja: CPU, monitor, keyboard, mouse, dan printer',
    text: 'Perhatikan gambar perangkat keras (hardware) komputer di atas! Perangkat yang berada di sebelah kanan meja dan berfungsi untuk mencetak tulisan atau gambar dari komputer ke atas kertas adalah...',
    options: [
      { id: 'A', text: 'Monitor' },
      { id: 'B', text: 'CPU (Central Processing Unit)' },
      { id: 'C', text: 'Printer' },
      { id: 'D', text: 'Keyboard' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada gambar, perangkat di sisi kanan meja dengan kertas keluar adalah printer. Printer merupakan perangkat keluaran (output device) untuk mencetak dokumen digital menjadi cetakan fisik.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Perangkat Keras dan Perangkat Lunak Komputer',
    difficulty: 'Sedang',
    text: 'Komputer memerlukan perangkat lunak (software) agar seluruh komponen perangkat kerasnya dapat beroperasi dan digunakan oleh pengguna. Pasangan perangkat lunak pengolah kata dan sistem operasi komputer yang tepat adalah...',
    options: [
      { id: 'A', text: 'Mouse dan Keyboard' },
      { id: 'B', text: 'Microsoft Word dan Windows' },
      { id: 'C', text: 'Printer dan Proyektor' },
      { id: 'D', text: 'Monitor dan Flashdisk' },
    ],
    correctAnswer: 'B',
    explanation:
      'Microsoft Word adalah perangkat lunak aplikasi pengolah kata, sedangkan Windows adalah perangkat lunak sistem operasi. Mouse, keyboard, printer, proyektor, monitor, dan flashdisk adalah perangkat keras.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Perangkat Keras dan Perangkat Lunak Komputer',
    difficulty: 'Sedang',
    text: 'Saat Dika mengetik laporan kegiatan menggunakan keyboard, huruf-huruf tersebut diproses di dalam CPU lalu ditampilkan pada layar monitor. Dalam sistem komputer, keyboard berperan sebagai perangkat...',
    options: [
      { id: 'A', text: 'Keluaran (Output)' },
      { id: 'B', text: 'Masukan (Input)' },
      { id: 'C', text: 'Penyimpanan cadangan' },
      { id: 'D', text: 'Pendingin prosesor' },
    ],
    correctAnswer: 'B',
    explanation:
      'Keyboard digunakan pengguna untuk memasukkan data huruf, angka, dan perintah ke dalam komputer, sehingga termasuk perangkat masukan (input device).',
  },

  // 16-18: Keamanan Informasi Pribadi
  {
    id: 16,
    type: 'pg',
    topic: 'Keamanan Informasi Pribadi',
    difficulty: 'Mudah',
    image: keamananDataImg,
    imageAlt: 'Ilustrasi keamanan informasi pribadi: laptop dilindungi perisai, gembok, kunci, ikon rumah, dan kata sandi',
    text: 'Perhatikan gambar ilustrasi keamanan informasi pribadi di atas! Simbol perisai, gembok, ikon rumah, dan kata sandi bertanda bintang mengingatkan kita untuk menjaga privasi di dunia digital. Manakah informasi di bawah ini yang WAJIB dijaga kerahasiaannya dan TIDAK boleh dibagikan ke sembarang orang di internet?',
    options: [
      { id: 'A', text: 'Kata sandi (password) akun, alamat rumah lengkap, dan nomor telepon pribadi' },
      { id: 'B', text: 'Nama tokoh kartun kesukaan secara umum' },
      { id: 'C', text: 'Judul buku cerita rakyat di perpustakaan sekolah' },
      { id: 'D', text: 'Daftar hari libur nasional pada kalender' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kata sandi, alamat rumah lengkap, dan nomor telepon pribadi merupakan informasi sensitif yang wajib dirahasiakan agar tidak disalahgunakan oleh pihak yang tidak bertanggung jawab.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Keamanan Informasi Pribadi',
    difficulty: 'Sedang',
    text: 'Untuk melindungi akun belajar daring agar tidak mudah dibobol orang lain, siswa perlu membuat kata sandi (password) yang kuat. Manakah contoh kata sandi yang paling kuat dan aman?',
    options: [
      { id: 'A', text: '123456' },
      { id: 'B', text: 'password' },
      { id: 'C', text: 'Koding5#Jembrana!' },
      { id: 'D', text: 'aaaaaa' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kata sandi yang kuat memiliki panjang memadai serta menggabungkan huruf besar, huruf kecil, angka, dan simbol khusus (contoh: Koding5#Jembrana!), sehingga sulit ditebak.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Keamanan Informasi Pribadi',
    difficulty: 'Sedang',
    text: 'Saat menggunakan tablet di rumah, tiba-tiba muncul pesan dari akun tidak dikenal yang menawarkan hadiah gim gratis dengan syarat mengklik tautan (link) dan mengisi kata sandi akun orang tua. Sikap yang paling aman untuk dilakukan adalah...',
    options: [
      { id: 'A', text: 'Segera mengklik tautan dan mengisi kata sandi agar cepat mendapat hadiah' },
      { id: 'B', text: 'Mengabaikan atau menutup pesan mencurigakan tersebut lalu melapor kepada orang tua atau guru' },
      { id: 'C', text: 'Meneruskan tautan tersebut ke semua teman kelas agar mereka mencobanya' },
      { id: 'D', text: 'Mengirimkan foto kartu keluarga sebagai bukti identitas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pesan berhadiah yang meminta data sensitif melalui tautan mencurigakan adalah modus penipuan (phishing). Jangan pernah mengeklik tautannya; tutup pesan dan laporkan kepada orang dewasa tepercaya.',
  },

  // --- PILIHAN GANDA KOMPLEKS (3 SOAL, MASING-MASING 3 PILIHAN JAWABAN, >1 BENAR) ---
  {
    id: 19,
    type: 'pgk',
    topic: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    difficulty: 'Sedang',
    text: 'Siswa kelas 5 akan melaksanakan piket kebersihan agar ruang kelas rapi dan bersih dalam waktu singkat. Manakah cara pemecahan masalah yang efektif dan teratur untuk diterapkan oleh ketua kelas? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Membagi tugas menjadi bagian kecil sesuai kelompok (menyapu, mengepel, mengelap kaca, dan merapikan meja)' },
      { id: 'B', text: 'Menyuruh seluruh siswa berebut menyapu di satu sudut yang sama tanpa pembagian tugas' },
      { id: 'C', text: 'Menyusun urutan kerja yang logis, seperti merapikan meja terlebih dahulu sebelum lantai disapu dan dipel' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Membagi tugas besar menjadi bagian kecil (A - Dekomposisi) dan menyusun urutan pengerjaan yang benar (C - Algoritma) membuat pekerjaan selesai lebih cepat dan rapi. Pilihan B justru menimbulkan kekacauan.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Konsep Dasar Berpikir Komputasional',
    difficulty: 'Sukar',
    text: 'Guru menugaskan siswa kelas 5 merencanakan kegiatan "Pameran Karya Kelas". Manakah tindakan di bawah ini yang merupakan penerapan berpikir komputasional yang tepat? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Memecah persiapan pameran menjadi tim penataan meja, tim penerima tamu, dan tim dokumentasi (Dekomposisi)' },
      { id: 'B', text: 'Mengamati susunan acara pameran semester sebelumnya untuk meniru alur kegiatan yang berjalan lancar (Pengenalan Pola)' },
      { id: 'C', text: 'Mewajibkan pencatatan warna sepatu seluruh pengunjung sebagai syarat utama pelaksanaan pameran' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Pernyataan A adalah penerapan dekomposisi dan pernyataan B adalah penerapan pengenalan pola. Pernyataan C mencatat detail yang tidak relevan (bertentangan dengan abstraksi).',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Perangkat Keras dan Perangkat Lunak Komputer',
    difficulty: 'Sedang',
    text: 'Dalam sebuah sistem komputer terdapat komponen perangkat keras (hardware) dan perangkat lunak (software) yang saling melengkapi. Manakah pernyataan yang BENAR mengenai keduanya? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Perangkat keras adalah komponen fisik komputer yang dapat dilihat dan disentuh secara langsung, seperti monitor, mouse, dan keyboard' },
      { id: 'B', text: 'Perangkat lunak adalah program atau aplikasi yang berisi instruksi digital untuk menjalankan tugas tertentu di komputer' },
      { id: 'C', text: 'Komputer dapat langsung digunakan untuk mengetik dan menjalankan aplikasi meskipun tidak memiliki sistem operasi maupun program apa pun' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Perangkat keras bersifat fisik (A Benar) dan perangkat lunak berupa program/instruksi digital (B Benar). Tanpa sistem operasi dan perangkat lunak, perangkat keras komputer tidak dapat dioperasikan untuk bekerja (C Salah).',
  },

  // --- PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL, MASING-MASING 3 DESKRIPSI BENAR / SALAH) ---
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    difficulty: 'Sedang',
    text: 'Rina ingin membuat jus jeruk untuk keluarganya, namun saat memeriksa dapur ternyata gula pasir habis. Rina lalu mengecek bahan yang ada, meminta adik membeli gula di warung terdekat, sementara ia mulai memeras jeruk dan menyiapkan gelas. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Tindakan Rina memeriksa bahan yang tersedia sebelum mulai membuat jus membantu mengenali masalah lebih awal.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Memeras jeruk sambil menunggu adik membeli gula merupakan cara kerja paralel untuk menghemat waktu.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Rina sebaiknya membuang seluruh buah jeruk karena gula pasir tidak langsung ada di meja.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Mengenali kekurangan bahan di awal adalah bagian dari analisis masalah (BENAR).\n2. Menjalankan dua pekerjaan sekaligus (memeras jeruk sambil adik membeli gula) menghemat waktu penyelesaian (BENAR).\n3. Membuang buah jeruk bukan solusi pemecahan masalah yang baik (SALAH).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Konsep Dasar Berpikir Komputasional',
    difficulty: 'Sedang',
    text: 'Siti mengamati pola jadwal piket kelas sebagai berikut: Senin = Kelompok 1, Selasa = Kelompok 2, Rabu = Kelompok 3, Kamis = Kelompok 1, Jumat = Kelompok 2. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Berdasarkan pengenalan pola jadwal tersebut, kelompok yang bertugas piket pada hari Sabtu adalah Kelompok 3.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Berpikir komputasional hanya dapat dilakukan apabila siswa sedang memegang laptop atau komputer.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Menyusun langkah-langkah terstruktur untuk menyelesaikan soal cerita sehari-hari termasuk penerapan algoritma.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Pola berulang setiap 3 hari (1-2-3, 1-2-3), sehingga hari Sabtu adalah Kelompok 3 (BENAR).\n2. Berpikir komputasional adalah pola pikir pemecahan masalah yang bisa diterapkan tanpa komputer (unplugged) maupun dengan komputer (SALAH).\n3. Langkah terurut penyelesaian masalah merupakan algoritma (BENAR).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Urutan Instruksi Logis',
    difficulty: 'Mudah',
    text: 'Perhatikan algoritma lampu lalu lintas otomatis di persimpangan jalan:\n(1) Lampu Hijau menyala selama 30 detik\n(2) Lampu Kuning menyala selama 5 detik\n(3) Lampu Merah menyala selama 30 detik\nSetelah langkah (3) selesai, sistem otomatis kembali ke langkah (1) secara berulang. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Urutan nyala lampu Hijau -> Kuning -> Merah memberi tanda peringatan kepada pengendara untuk melambat sebelum berhenti.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Proses kembali ke langkah (1) secara terus-menerus dalam pemrograman disebut perulangan (loop).',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika langkah (2) dan (3) dihapus, persimpangan jalan tetap aman karena lampu selalu berwarna hijau.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Lampu kuning berfungsi sebagai transisi peringatan sebelum merah (BENAR).\n2. Instruksi yang berulang terus mengikuti siklus disebut loop/perulangan (BENAR).\n3. Tanpa lampu kuning dan merah, lalu lintas dari arah berbeda dapat bertabrakan (SALAH).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Urutan Instruksi Logis',
    difficulty: 'Sukar',
    text: 'Bayu menyusun blok perintah program sederhana untuk menghitung keliling persegi dengan urutan: (1) Minta panjang sisi -> (2) Hitung Keliling = 4 × sisi -> (3) Tampilkan hasil di layar. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Langkah "Minta panjang sisi" merupakan bagian masukan (input) data ke dalam program.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika langkah (3) "Tampilkan hasil di layar" diletakkan sebelum langkah (2) "Hitung Keliling", program tetap menampilkan hasil perhitungan yang benar.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Dalam algoritma pemrograman, urutan instruksi sangat memengaruhi ketepatan hasil yang dikeluarkan program.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Menerima panjang sisi dari pengguna adalah tahap input (BENAR).\n2. Menampilkan hasil sebelum dihitung akan memunculkan nilai kosong atau salah karena proses hitung belum dijalankan (SALAH).\n3. Urutan langkah (sekuensial) menentukan kebenaran output algoritma (BENAR).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Konsep Dasar Teknologi Digital',
    difficulty: 'Mudah',
    text: 'Teknologi digital dan kecerdasan artifisial (AI) kini banyak hadir membantu kegiatan belajar, komunikasi, dan pekerjaan sehari-hari. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Foto hasil kamera ponsel pintar dan dokumen PDF merupakan contoh file dalam bentuk data digital.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kecerdasan Artifisial (AI) bekerja dengan mempelajari pola dari banyak data, misalnya untuk menerjemahkan bahasa atau mengenali perintah suara.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Teknologi digital hanya dapat digunakan oleh pembuat program (programmer) dan tidak dapat dimanfaatkan siswa sekolah dasar.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Foto digital dan dokumen PDF tersimpan dalam format biner digital (BENAR).\n2. AI dilatih menggunakan data untuk mengenali pola seperti suara, teks, dan gambar (BENAR).\n3. Siswa SD juga dapat memanfaatkan teknologi digital secara bijak untuk belajar (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Konsep Dasar Teknologi Digital',
    difficulty: 'Sedang',
    text: 'Guru membagikan materi pelajaran Koding dan KKA melalui ruang kelas daring berbasis komputasi awan agar siswa kelas 5 dapat membukanya dari rumah. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Mengakses tugas dan materi kelas dari server internet memanfaatkan teknologi komputasi awan (cloud computing).',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Materi digital yang sama dapat dibuka melalui laptop maupun tablet selama perangkat terhubung ke jaringan internet.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'File digital yang disimpan di internet tidak pernah bisa dibuka kembali di hari berikutnya.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Layanan kelas daring menyimpan data di server internet atau cloud (BENAR).\n2. File digital bersifat lintas perangkat selama ada koneksi dan aplikasi pembuka (BENAR).\n3. Data yang disimpan di cloud tetap dapat diakses kembali kapan saja selama tidak dihapus (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Perangkat Keras dan Perangkat Lunak Komputer',
    difficulty: 'Sedang',
    text: 'Siswa kelas 5 SD Negeri 3 Dangintukadaya sedang mempraktikkan pembuatan poster digital di laboratorium komputer sekolah. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Mouse dan keyboard digunakan oleh siswa sebagai perangkat masukan untuk mengarahkan kursor dan mengetik teks.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Aplikasi pembuat poster dan sistem operasi komputer termasuk ke dalam kategori perangkat lunak (software).',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Layar monitor dikelompokkan sebagai perangkat lunak karena dapat menampilkan gambar berwarna.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Mouse dan keyboard adalah perangkat input (BENAR).\n2. Aplikasi desain dan sistem operasi adalah program digital/software (BENAR).\n3. Monitor memiliki wujud fisik yang dapat disentuh sebagai perangkat keluaran (hardware), bukan software (SALAH).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Keamanan Informasi Pribadi',
    difficulty: 'Mudah',
    text: 'Lani membuat akun baru di sebuah situs belajar koding untuk anak-anak di laboratorium komputer sekolah. Tentukan kebenaran dari masing-masing pernyataan mengenai keamanan informasi pribadi berikut:',
    statements: [
      {
        id: 's1',
        text: 'Lani harus menjaga kerahasiaan kata sandi (password) akunnya dan tidak memberitahukannya kepada orang asing maupun sembarang teman.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menggunakan kata sandi "12345678" adalah pilihan paling aman karena sangat mudah diingat oleh siapa saja.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Setelah selesai belajar menggunakan komputer bersama di sekolah, Lani wajib keluar (log out) dari akunnya.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Kata sandi adalah kunci pribadi akun yang wajib dijaga kerahasiaannya (BENAR).\n2. Sandi "12345678" sangat lemah dan paling mudah ditebak peretas (SALAH).\n3. Log out di komputer umum mencegah orang lain mengakses akun kita (BENAR).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Keamanan Informasi Pribadi',
    difficulty: 'Sukar',
    text: 'Saat beraktivitas di dunia maya, siswa kelas 5 harus mampu membedakan informasi publik yang aman dan informasi pribadi yang harus dilindungi. Tentukan kebenaran dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Foto kartu identitas keluarga, nomor telepon pribadi, dan alamat rumah lengkap tidak boleh diunggah secara terbuka ke media sosial publik.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika ada orang tidak dikenal di ruang obrolan gim daring menanyakan nama sekolah dan jam pulang kita, kita boleh langsung memberitahukannya.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Meminta izin dan pendampingan orang tua atau guru sebelum mengunduh aplikasi baru merupakan kebiasaan berinternet yang aman.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Data identitas dan alamat rumah merupakan informasi sensitif yang harus dilindungi (BENAR).\n2. Memberitahukan lokasi sekolah dan jadwal pulang kepada orang asing di internet sangat berbahaya bagi keselamatan (SALAH).\n3. Pendampingan orang tua/guru membantu memastikan aplikasi aman dari virus atau pencurian data (BENAR).',
  },
];
