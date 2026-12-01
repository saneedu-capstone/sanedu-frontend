// CATATAN: Data di bawah ini adalah sampel representatif (18 pernyataan dari 3 bagian × 6 dimensi RIASEC)
// yang siap diisi penuh dengan 210 soal dari API backend (misal GET /api/assessments/interest/questions).
// Setiap item memakai `id` asli dari instrumen RIASEC Sanedu.

export const INTEREST_QUESTIONS_PER_PAGE = 6;

export const INTEREST_PARTS = [
  {
    part: 1,
    roman: 'I',
    partTitle: 'Aktivitas',
    badgeLabel: 'Bagian I: Aktivitas',
    questionRangeLabel: 'Sampel No. 28–85',
  },
  {
    part: 2,
    roman: 'II',
    partTitle: 'Kemampuan',
    badgeLabel: 'Bagian II: Kemampuan',
    questionRangeLabel: 'Sampel No. 98–150',
  },
  {
    part: 3,
    roman: 'III',
    partTitle: 'Profesi',
    badgeLabel: 'Bagian III: Profesi',
    questionRangeLabel: 'Sampel No. 166–234',
  },
];

export const INTEREST_CHOICE_OPTIONS = {
  DISLIKE: 'TS',
  LIKE: 'S',
};

export const RIASEC_CATEGORIES = {
  R: 'Realistic',
  I: 'Investigative',
  A: 'Artistic',
  S: 'Social',
  E: 'Enterprising',
  C: 'Conventional',
};

export const mockInterestQuestions = [
  // Bagian I — Aktivitas (Sampel asli dari No. 28–91)
  {
    id: 28,
    part: 1,
    partTitle: 'Aktivitas',
    category: 'R',
    statement: 'Memperbaiki alat-alat listrik (seterika, dll)',
  },
  {
    id: 38,
    part: 1,
    partTitle: 'Aktivitas',
    category: 'I',
    statement: 'Membaca buku atau majalah ilmiah',
  },
  {
    id: 48,
    part: 1,
    partTitle: 'Aktivitas',
    category: 'A',
    statement: 'Membuat sketsa, menggambar atau melukis',
  },
  {
    id: 62,
    part: 1,
    partTitle: 'Aktivitas',
    category: 'S',
    statement: 'Membantu orang lain dengan masalah pribadinya',
  },
  {
    id: 72,
    part: 1,
    partTitle: 'Aktivitas',
    category: 'E',
    statement: 'Mempelajari strategi untuk keberhasilan bisnis',
  },
  {
    id: 85,
    part: 1,
    partTitle: 'Aktivitas',
    category: 'C',
    statement: 'Membuat catatan pengeluaran yang terperinci',
  },

  // Bagian II — Kemampuan (Sampel asli dari No. 92–155)
  {
    id: 98,
    part: 2,
    partTitle: 'Kemampuan',
    category: 'R',
    statement: 'Saya dapat melakukan perbaikan kecil pada alat listrik',
  },
  {
    id: 102,
    part: 2,
    partTitle: 'Kemampuan',
    category: 'I',
    statement:
      'Saya dapat menggunakan prinsip aljabar untuk memecahkan masalah matematika',
  },
  {
    id: 113,
    part: 2,
    partTitle: 'Kemampuan',
    category: 'A',
    statement: 'Saya dapat memainkan alat musik',
  },
  {
    id: 125,
    part: 2,
    partTitle: 'Kemampuan',
    category: 'S',
    statement: 'Saya dapat memimpin diskusi kelompok',
  },
  {
    id: 136,
    part: 2,
    partTitle: 'Kemampuan',
    category: 'E',
    statement: 'Saya seorang pembicara di depan umum yang baik',
  },
  {
    id: 150,
    part: 2,
    partTitle: 'Kemampuan',
    category: 'C',
    statement: 'Saya dapat melakukan pekerjaan administrasi kantor',
  },

  // Bagian III — Profesi (Sampel asli dari No. 156–237)
  {
    id: 166,
    part: 3,
    partTitle: 'Profesi',
    category: 'R',
    statement: 'Insinyur otomotif',
  },
  {
    id: 176,
    part: 3,
    partTitle: 'Profesi',
    category: 'I',
    statement: 'Ilmuwan peneliti',
  },
  {
    id: 186,
    part: 3,
    partTitle: 'Profesi',
    category: 'A',
    statement: 'Penulis novel',
  },
  {
    id: 204,
    part: 3,
    partTitle: 'Profesi',
    category: 'S',
    statement: 'Psikolog Klinis',
  },
  {
    id: 216,
    part: 3,
    partTitle: 'Profesi',
    category: 'E',
    statement: 'Eksekutif bisnis',
  },
  {
    id: 234,
    part: 3,
    partTitle: 'Profesi',
    category: 'C',
    statement: 'Analisis keuangan',
  },
];

export function getInterestPartMeta(partNumber) {
  return (
    INTEREST_PARTS.find((item) => item.part === partNumber) || INTEREST_PARTS[0]
  );
}

/**
 * Mengelompokkan daftar soal menjadi halaman berisi maksimal `perPage` soal
 * tanpa mencampur Bagian I, II, dan III dalam satu halaman.
 */
export function buildInterestPages(
  questions,
  perPage = INTEREST_QUESTIONS_PER_PAGE
) {
  const pages = [];

  for (const partMeta of INTEREST_PARTS) {
    const partQuestions = questions.filter((q) => q.part === partMeta.part);
    const totalPagesInPart = Math.max(
      1,
      Math.ceil(partQuestions.length / perPage)
    );

    for (let i = 0; i < totalPagesInPart; i += 1) {
      const slice = partQuestions.slice(i * perPage, (i + 1) * perPage);
      if (slice.length > 0) {
        pages.push({
          pageIndex: pages.length,
          part: partMeta.part,
          partMeta,
          pageInPart: i + 1,
          totalPagesInPart,
          questions: slice,
        });
      }
    }
  }

  return pages;
}
