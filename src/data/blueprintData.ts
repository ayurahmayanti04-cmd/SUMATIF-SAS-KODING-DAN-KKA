import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran Koding dan KKA
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Koding dan KKA
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    tujuanPembelajaran:
      'Peserta didik dapat memahami cara memecah tugas sehari-hari menjadi langkah-langkah kecil yang terstruktur (dekomposisi).',
    indikatorSoal:
      'Disajikan gambar urutan persiapan perlengkapan sekolah, peserta didik dapat mengidentifikasi konsep dekomposisi dalam pemecahan masalah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    tujuanPembelajaran:
      'Peserta didik dapat menelusuri penyebab permasalahan teknis sederhana di lingkungan rumah secara sistematis.',
    indikatorSoal:
      'Disajikan kasus lampu belajar yang tiba-tiba padam, peserta didik dapat menentukan langkah pemeriksaan awal yang paling sistematis.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    tujuanPembelajaran:
      'Peserta didik dapat merancang solusi rute atau langkah kerja yang efisien dalam aktivitas sehari-hari.',
    indikatorSoal:
      'Disajikan situasi perjalanan menuju dua lokasi searah (rumah Pak RT dan warung), peserta didik dapat menentukan urutan rute yang paling efisien.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Konsep Dasar Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali dan melanjutkan pola berulang (pattern recognition) dalam berpikir komputasional.',
    indikatorSoal:
      'Disajikan gambar susunan kartu pola bangun datar berulang, peserta didik dapat menentukan gambar yang tepat untuk melengkapi kartu bertanda tanya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Konsep Dasar Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan konsep abstraksi untuk menyaring informasi penting dari suatu permasalahan.',
    indikatorSoal:
      'Disajikan contoh pembuatan denah perjalanan ke sekolah dengan hanya menampilkan jalan utama dan penanda penting, peserta didik dapat mengidentifikasi konsep abstraksi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Konsep Dasar Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat menyebutkan empat pilar utama dalam berpikir komputasional.',
    indikatorSoal:
      'Disajikan deskripsi fungsi berpikir komputasional, peserta didik dapat menentukan empat pilar utama berpikir komputasional secara lengkap.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Urutan Instruksi Logis',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun urutan instruksi logis (algoritma) untuk menyelesaikan aktivitas prosedural.',
    indikatorSoal:
      'Disajikan empat langkah acak pembuatan teh manis hangat, peserta didik dapat mengurutkan langkah algoritma secara logis dan runtut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Urutan Instruksi Logis',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan hasil eksekusi dari instruksi percabangan logika sederhana (JIKA-MAKA).',
    indikatorSoal:
      'Disajikan aturan logika robot penyiram tanaman berdasarkan kondisi sensor tanah, peserta didik dapat menentukan tindakan robot saat kondisi tanah basah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Urutan Instruksi Logis',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis jejak lintasan dari serangkaian instruksi navigasi gerak dan sudut belok.',
    indikatorSoal:
      'Disajikan urutan instruksi gerak maju dan belok kanan 90 derajat pada permainan robot koding, peserta didik dapat menyimpulkan bentuk lintasan yang terbentuk.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Konsep Dasar Teknologi Digital',
    tujuanPembelajaran:
      'Peserta didik dapat memahami manfaat keterhubungan perangkat digital melalui jaringan internet dan komputasi awan.',
    indikatorSoal:
      'Disajikan gambar ilustrasi konektivitas laptop, tablet, ponsel pintar, dan komputer ke awan Wi-Fi, peserta didik dapat menentukan manfaat utama keterhubungan perangkat digital.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Konsep Dasar Teknologi Digital',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal sistem bilangan biner sebagai dasar pemrosesan data pada teknologi digital.',
    indikatorSoal:
      'Disajikan penjelasan mengenai sinyal listrik hidup dan mati pada komputer, peserta didik dapat mengidentifikasi digit penyusun bilangan biner.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Konsep Dasar Teknologi Digital',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan perilaku pemanfaatan teknologi digital yang positif dan bertanggung jawab di sekolah.',
    indikatorSoal:
      'Disajikan beberapa contoh aktivitas penggunaan perangkat digital oleh siswa SD, peserta didik dapat memilih contoh pemanfaatan teknologi digital secara bijak.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Perangkat Keras dan Perangkat Lunak Komputer',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi nama dan fungsi perangkat keras keluaran pada sistem komputer.',
    indikatorSoal:
      'Disajikan gambar susunan perangkat keras komputer di atas meja, peserta didik dapat mengidentifikasi perangkat printer beserta fungsinya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Perangkat Keras dan Perangkat Lunak Komputer',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan contoh perangkat lunak aplikasi dan sistem operasi dari perangkat keras komputer.',
    indikatorSoal:
      'Disajikan beberapa pasangan perangkat teknologi, peserta didik dapat memilih pasangan perangkat lunak pengolah kata dan sistem operasi yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Perangkat Keras dan Perangkat Lunak Komputer',
    tujuanPembelajaran:
      'Peserta didik dapat mengklasifikasikan fungsi perangkat keras dalam alur input-proses-output komputer.',
    indikatorSoal:
      'Disajikan ilustrasi proses mengetik laporan menggunakan keyboard hingga tampil di monitor, peserta didik dapat menentukan peran keyboard sebagai perangkat masukan (input).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Keamanan Informasi Pribadi',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi jenis informasi pribadi sensitif yang wajib dirahasiakan di internet.',
    indikatorSoal:
      'Disajikan gambar ilustrasi perisai, gembok, dan kata sandi pada laptop, peserta didik dapat menentukan informasi pribadi yang tidak boleh dibagikan sembarangan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Keamanan Informasi Pribadi',
    tujuanPembelajaran:
      'Peserta didik dapat memilih kombinasi kata sandi (password) yang kuat untuk menjaga keamanan akun digital.',
    indikatorSoal:
      'Disajikan empat pilihan kata sandi, peserta didik dapat menentukan contoh kata sandi yang paling kuat dan aman.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Keamanan Informasi Pribadi',
    tujuanPembelajaran:
      'Peserta didik dapat mengambil sikap aman ketika menghadapi pesan penipuan atau tautan mencurigakan (phishing).',
    indikatorSoal:
      'Disajikan kasus pesan berhadiah dari orang asing yang meminta klik tautan dan kata sandi, peserta didik dapat menentukan tindakan pengamanan diri yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi strategi pembagian kerja dan urutan langkah efektif dalam kegiatan bersama.',
    indikatorSoal:
      'Disajikan tiga pilihan tindakan ketua kelas saat piket kebersihan, peserta didik dapat memilih lebih dari satu langkah pemecahan masalah yang efektif.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Konsep Dasar Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis penerapan pilar berpikir komputasional dalam perencanaan kegiatan kelas.',
    indikatorSoal:
      'Disajikan tiga pilihan tindakan dalam merencanakan Pameran Karya Kelas, peserta didik dapat memilih seluruh pernyataan yang mencerminkan berpikir komputasional.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Perangkat Keras dan Perangkat Lunak Komputer',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan karakteristik serta hubungan saling melengkapi antara hardware dan software.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai perangkat keras dan perangkat lunak komputer, peserta didik dapat memilih semua pernyataan yang bernilai benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Pemecahan Masalah dalam Kehidupan Sehari-hari',
    tujuanPembelajaran:
      'Peserta didik dapat menilai efektivitas identifikasi masalah dan pengerjaan paralel pada kegiatan sehari-hari.',
    indikatorSoal:
      'Disajikan kasus kekurangan bahan saat membuat jus jeruk, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) pada tiga pernyataan penyelesaian masalah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Konsep Dasar Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pola berulang dan memahami konsep berpikir komputasional unplugged maupun terstruktur.',
    indikatorSoal:
      'Disajikan pola jadwal piket kelas dari Senin hingga Jumat, peserta didik dapat menilai kebenaran (Benar/Salah) dari tiga pernyataan berpikir komputasional.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Urutan Instruksi Logis',
    tujuanPembelajaran:
      'Peserta didik dapat memahami fungsi urutan transisi dan konsep perulangan (loop) pada sistem otomatis.',
    indikatorSoal:
      'Disajikan algoritma siklus nyala lampu lalu lintas otomatis, peserta didik dapat menentukan kebenaran (Benar/Salah) dari tiga pernyataan terkait urutan dan perulangan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Urutan Instruksi Logis',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pengaruh ketepatan urutan instruksi (input-proses-output) dalam blok program.',
    indikatorSoal:
      'Disajikan susunan blok perintah menghitung keliling persegi, peserta didik dapat mengevaluasi kebenaran (Benar/Salah) tiga pernyataan tentang urutan instruksi.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Konsep Dasar Teknologi Digital',
    tujuanPembelajaran:
      'Peserta didik dapat memahami bentuk data digital dan cara kerja dasar kecerdasan artifisial (AI) dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan informasi mengenai pemanfaatan teknologi digital dan AI, peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan terkait data digital dan AI.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Konsep Dasar Teknologi Digital',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi karakteristik akses dan penyimpanan materi pembelajaran berbasis komputasi awan.',
    indikatorSoal:
      'Disajikan konteks pembagian materi Koding dan KKA melalui ruang kelas daring, peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan terkait cloud.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Perangkat Keras dan Perangkat Lunak Komputer',
    tujuanPembelajaran:
      'Peserta didik dapat mengklasifikasikan perangkat keras masukan, keluaran, dan perangkat lunak dalam kegiatan praktik laboratorium.',
    indikatorSoal:
      'Disajikan kegiatan membuat poster digital di laboratorium komputer, peserta didik dapat menilai kebenaran (Benar/Salah) tiga pernyataan klasifikasi hardware dan software.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Keamanan Informasi Pribadi',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan langkah pengamanan akun saat menggunakan perangkat bersama di sekolah.',
    indikatorSoal:
      'Disajikan skenario pembuatan akun belajar koding di laboratorium komputer, peserta didik dapat menilai kebenaran (Benar/Salah) tiga pernyataan keamanan akun.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Keamanan Informasi Pribadi',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi risiko pembagian data sensitif dan pentingnya pendampingan orang dewasa saat berinternet.',
    indikatorSoal:
      'Disajikan situasi interaksi di media sosial dan gim daring, peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan perlindungan informasi pribadi.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu menerapkan konsep materi ${q.topic} dalam mata pelajaran Koding dan KKA.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('pemecahan masalah')) {
    return 'Pemecahan Masalah dalam Kehidupan Sehari-hari';
  }
  if (t.includes('berpikir komputasional') || t.includes('pola') || t.includes('abstraksi')) {
    return 'Konsep Dasar Berpikir Komputasional';
  }
  if (t.includes('instruksi') || t.includes('algoritma') || t.includes('logis')) {
    return 'Urutan Instruksi Logis';
  }
  if (t.includes('teknologi digital') || t.includes('biner') || t.includes('cloud')) {
    return 'Konsep Dasar Teknologi Digital';
  }
  if (t.includes('perangkat keras') || t.includes('perangkat lunak') || t.includes('hardware') || t.includes('software')) {
    return 'Perangkat Keras dan Perangkat Lunak Komputer';
  }
  if (t.includes('keamanan') || t.includes('pribadi') || t.includes('sandi')) {
    return 'Keamanan Informasi Pribadi';
  }
  return topic || 'Koding dan KKA';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
