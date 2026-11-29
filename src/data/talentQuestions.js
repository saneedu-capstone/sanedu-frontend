// TODO: Ganti mock data berikut dengan response API backend (misal GET /api/assessments/talent/questions) setelah endpoint siap.

export const QUESTIONS_PER_PAGE = 3;
export const QUESTIONS_PER_GROUP = 9;
export const PAGES_PER_GROUP = QUESTIONS_PER_GROUP / QUESTIONS_PER_PAGE;
export const TOTAL_TALENT_GROUPS = 3;

export const TALENT_SCALE_OPTIONS = [
  {
    value: 1,
    label: 'Sangat Tidak Setuju',
    shortLabel: 'STS',
  },
  {
    value: 2,
    label: 'Tidak Setuju',
    shortLabel: 'TS',
  },
  {
    value: 3,
    label: 'Kurang Setuju',
    shortLabel: 'KS',
  },
  {
    value: 4,
    label: 'Setuju',
    shortLabel: 'S',
  },
  {
    value: 5,
    label: 'Sangat Setuju',
    shortLabel: 'SS',
  },
];

export const TALENT_GROUPS = [
  {
    groupNumber: 1,
    title: 'Kelompok Pernyataan 1',
    questionRangeLabel: 'Soal 1–9',
  },
  {
    groupNumber: 2,
    title: 'Kelompok Pernyataan 2',
    questionRangeLabel: 'Soal 10–18',
  },
  {
    groupNumber: 3,
    title: 'Kelompok Pernyataan 3',
    questionRangeLabel: 'Soal 19–27',
  },
];

export const mockTalentQuestions = [
  // Kelompok 1 (Soal 1–9)
  {
    id: 'talent-q-1',
    number: 1,
    group: 1,
    text: 'Saya menjalani hidup yang aktif',
  },
  {
    id: 'talent-q-2',
    number: 2,
    group: 1,
    text: 'Meditasi (merenung/menenangkan diri) sangat berguna bagi saya',
  },
  {
    id: 'talent-q-3',
    number: 3,
    group: 1,
    text: 'Saya suka bekerja sama dalam tim (team player)',
  },
  {
    id: 'talent-q-4',
    number: 4,
    group: 1,
    text: 'Berlaku adil itu sangat penting untuk saya',
  },
  {
    id: 'talent-q-5',
    number: 5,
    group: 1,
    text: 'Berpikir secara terstruktur membantu saya untuk berhasil',
  },
  {
    id: 'talent-q-6',
    number: 6,
    group: 1,
    text: 'Saya menikmati semua jenis musik',
  },
  {
    id: 'talent-q-7',
    number: 7,
    group: 1,
    text: 'Saya suka mendaur ulang sampah',
  },
  {
    id: 'talent-q-8',
    number: 8,
    group: 1,
    text: 'Saya selalu menulis catatan harian/jurnal',
  },
  {
    id: 'talent-q-9',
    number: 9,
    group: 1,
    text: 'Saya menikmati permainan menyusun puzzle 3 dimensi (rubic cube, lego, puzzle kayu, dsb)',
  },

  // Kelompok 2 (Soal 10–18)
  {
    id: 'talent-q-10',
    number: 10,
    group: 2,
    text: 'Saya menyukai kegiatan di luar ruang',
  },
  {
    id: 'talent-q-11',
    number: 11,
    group: 2,
    text: 'Saya senang berdiskusi tentang makna kehidupan',
  },
  {
    id: 'talent-q-12',
    number: 12,
    group: 2,
    text: 'Saya belajar banyak melalui berinteraksi dengan orang lain',
  },
  {
    id: 'talent-q-13',
    number: 13,
    group: 2,
    text: 'Saya peduli kepada orang lain yang sedang mengalami kesulitan (social justice)',
  },
  {
    id: 'talent-q-14',
    number: 14,
    group: 2,
    text: 'Saya cepat kesal dan frustasi dengan orang-orang yang tidak mampu mengatur dirinya dengan baik',
  },
  {
    id: 'talent-q-15',
    number: 15,
    group: 2,
    text: 'Saya selalu tertarik untuk belajar memainkan alat musik',
  },
  {
    id: 'talent-q-16',
    number: 16,
    group: 2,
    text: 'Saya suka memelihara binatang, mereka penting bagi saya',
  },
  {
    id: 'talent-q-17',
    number: 17,
    group: 2,
    text: 'Saya sangat senang menulis',
  },
  {
    id: 'talent-q-18',
    number: 18,
    group: 2,
    text: 'Saya dapat mudah mengingat semua hal dalam bentuk gambar di kepala/ pemikiran saya',
  },

  // Kelompok 3 (Soal 19–27)
  {
    id: 'talent-q-19',
    number: 19,
    group: 3,
    text: 'Saya suka bekerja dengan menggunakan peralatan',
  },
  {
    id: 'talent-q-20',
    number: 20,
    group: 3,
    text: 'Saya senang berdiskusi tentang kehidupan',
  },
  {
    id: 'talent-q-21',
    number: 21,
    group: 3,
    text: 'Kegiatan ekstrakurikuler dan aktivitas di sanggar itu sangat menyenangkan',
  },
  {
    id: 'talent-q-22',
    number: 22,
    group: 3,
    text: 'Saya lebih mudah mempelajari sesuatu yang mempunyai kedekatan emosi dan menarik bagi saya',
  },
  {
    id: 'talent-q-23',
    number: 23,
    group: 3,
    text: 'Panduan dalam bentuk ‘step-by-step’ (langkah yang terstruktur) sangat membantu saya',
  },
  {
    id: 'talent-q-24',
    number: 24,
    group: 3,
    text: 'Saya sangat mudah menghafalkan lirik-lirik lagu',
  },
  {
    id: 'talent-q-25',
    number: 25,
    group: 3,
    text: 'Naik gunung adalah aktivitas yang sangat menyenangkan',
  },
  {
    id: 'talent-q-26',
    number: 26,
    group: 3,
    text: 'Saya sangat tertarik belajar bahasa asing',
  },
  {
    id: 'talent-q-27',
    number: 27,
    group: 3,
    text: 'Saya selalu membayangkan banyak ide-ide dalam benak saya',
  },
];

export const TOTAL_TALENT_QUESTIONS = mockTalentQuestions.length;
export const TOTAL_TALENT_PAGES = Math.ceil(
  TOTAL_TALENT_QUESTIONS / QUESTIONS_PER_PAGE
);

export function getPageIndexForQuestionNumber(questionNumber) {
  return Math.floor((questionNumber - 1) / QUESTIONS_PER_PAGE);
}

export function getGroupNumberForPage(pageIndex) {
  return Math.floor(pageIndex / PAGES_PER_GROUP) + 1;
}

export function getPageNumberWithinGroup(pageIndex) {
  return (pageIndex % PAGES_PER_GROUP) + 1;
}

export function getScaleOptionLabel(value) {
  return (
    TALENT_SCALE_OPTIONS.find((option) => option.value === value)?.label || ''
  );
}
