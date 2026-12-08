// TODO: Data & konfigurasi soal Tahap 3 dapat diambil dari API backend saat integrasi penuh siap.

export const EVALUATION_STEPS = [
  {
    number: 1,
    key: 'q1',
    shortTitle: 'Logika Angka',
    badgeLabel: 'Soal 1 • Logika & Hitungan',
    helperNote: 'Jawaban disertai jalan (boleh dikosongkan jika tidak bisa)',
  },
  {
    number: 2,
    key: 'q2',
    shortTitle: 'Logika Cerita',
    badgeLabel: 'Soal 2 • Logika Cerita',
    helperNote: 'Jawaban disertai jalan',
  },
  {
    number: 3,
    key: 'q3',
    shortTitle: 'Bahasa & Ejaan',
    badgeLabel: 'Soal 3 • Ketelitian Bahasa',
    helperNote: null,
  },
  {
    number: 4,
    key: 'q4',
    shortTitle: 'Menulis Bebas',
    badgeLabel: 'Soal 4 • Menulis Bebas',
    helperNote: null,
  },
];

// Segmen paragraf Soal 3 dengan token kata bercetak tebal yang dapat di-toggle
export const LANGUAGE_PARAGRAPH_SEGMENTS = [
  { type: 'text', text: 'Pantauan ' },
  {
    type: 'token',
    id: 'detikSumut',
    word: 'detikSumut',
    contextHint: 'Pantauan detikSumut',
  },
  { type: 'text', text: ', ' },
  {
    type: 'token',
    id: 'Rabu',
    word: 'Rabu',
    contextHint: 'Rabu (7/6/2023)',
  },
  { type: 'text', text: ' (7/6/2023), gedung STIE Nusa Bangsa yang berada ' },
  {
    type: 'token',
    id: 'di-1',
    word: 'di',
    contextHint: 'berada di Jalan',
  },
  { type: 'text', text: ' ' },
  {
    type: 'token',
    id: 'Jalan',
    word: 'Jalan',
    contextHint: 'Jalan Sei Serayu',
  },
  {
    type: 'text',
    text: ' Sei Serayu, Medan Sunggal, kini tidak lagi memiliki tanda kampus. Kini, gedung yang dulunya berwarna ',
  },
  {
    type: 'token',
    id: 'oranye',
    word: 'oranye',
    contextHint: 'berwarna oranye',
  },
  {
    type: 'text',
    text: ' tersebut telah berganti menjadi warna putih dan biru. Gedung itu sudah menjadi lokasi belajar Batari School. Batari School yang dulunya ada ',
  },
  {
    type: 'token',
    id: 'di-2',
    word: 'di',
    contextHint: 'ada di Medan Polonia',
  },
  { type: 'text', text: ' Medan Polonia ' },
  {
    type: 'token',
    id: 'pindah',
    word: 'pindah',
    contextHint: 'pindah ke lokasi ini',
  },
  { type: 'text', text: ' ke lokasi ini beberapa tahun lalu.' },
];

export const LANGUAGE_CLICKABLE_TOKENS = LANGUAGE_PARAGRAPH_SEGMENTS.filter(
  (segment) => segment.type === 'token'
);

export const AI_PROCESSING_STAGES = [
  'Mengompilasi hasil Tes Bakat (27 pernyataan)...',
  'Memetakan grafik minat Holland Code (RIASEC)...',
  'Menganalisis pola logika & gaya bahasa...',
  'Menyusun rekomendasi jurusan kuliah terbaik untukmu...',
];

export const INITIAL_EVALUATION_ANSWERS = {
  q1: {
    finalAnswer: '',
    steps: '',
  },
  q2: {
    arrivalTime: '',
    steps: '',
  },
  q3: {
    selectedTokenIds: [],
  },
  q4: {
    essay: '',
  },
};

export function isEvaluationQuestionFilled(stepNumber, answers) {
  if (!answers) return false;
  switch (stepNumber) {
    case 1:
      return (
        Boolean(answers.q1?.finalAnswer?.trim()) ||
        Boolean(answers.q1?.steps?.trim())
      );
    case 2:
      return (
        Boolean(answers.q2?.arrivalTime?.trim()) ||
        Boolean(answers.q2?.steps?.trim())
      );
    case 3:
      return (answers.q3?.selectedTokenIds?.length || 0) > 0;
    case 4:
      return Boolean(answers.q4?.essay?.trim());
    default:
      return false;
  }
}
