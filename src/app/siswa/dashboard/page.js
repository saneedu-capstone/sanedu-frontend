import StudentDashboard from '@/components/dashboard/StudentDashboard';

// TODO: Ganti mock data berikut dengan data dinamis dari API backend setelah integrasi auth & session siap.
const studentProfile = {
  id: 'std-001',
  fullName: 'Budi Santoso',
  email: 'budi.santoso@siswa.sch.id',
  schoolName: 'SMAN 1 Serang',
  grade: 'Kelas 12',
  major: 'IPA / Saintek',
  name: 'Budi',
  initial: 'B',
  role: 'Siswa',
  school: 'SMAN 1 Serang',
  isActive: true,
  statusLabel: 'Pendaftaran Aktif',
};

const assessmentSteps = [
  {
    id: 'tes-bakat',
    stepNumber: 1,
    badgeLabel: 'Tahap 01',
    title: 'Tahap 1: Tes Bakat',
    confirmationTitle: 'Mulai Tahap 1: Tes Bakat?',
    confirmationSummary: '27 pernyataan • Progres tersimpan otomatis.',
    status: 'active',
    statusLabel: 'Siap Dikerjakan',
    metaItems: ['27 Pernyataan', '3 Kelompok', '±20 Menit'],
    metaSummary: '27 Pernyataan • 3 Kelompok • ±20 Menit',
    description:
      'Beri skala 1–5 (Sangat Tidak Setuju hingga Sangat Setuju) pada kebiasaan dan gaya belajarmu.',
    ctaLabel: 'Mulai Tes Bakat',
    href: '/siswa/tes/bakat',
    previewType: 'likert',
  },
  {
    id: 'tes-minat',
    stepNumber: 2,
    badgeLabel: 'Tahap 02',
    title: 'Tahap 2: Tes Minat',
    confirmationTitle: 'Mulai Tahap 2: Tes Minat?',
    confirmationSummary: '210 pernyataan singkat • Progres tersimpan otomatis.',
    // TODO: Ubah status ke 'locked' jika penguncian bertahap sudah diaktifkan dari API backend.
    status: 'available',
    statusLabel: 'Siap Dikerjakan',
    metaItems: ['210 Pernyataan', 'Bagian I, II & III'],
    metaSummary: '210 Pernyataan • Bagian I, II & III',
    description:
      'Pilih cepat Suka atau Tidak Suka untuk berbagai aktivitas, kemampuan, dan profesi impian.',
    ctaLabel: 'Mulai Tes Minat',
    href: '/siswa/tes/minat',
    previewType: 'interest-toggle',
  },
  {
    id: 'evaluasi-hasil-ai',
    stepNumber: 3,
    badgeLabel: 'Tahap 03',
    title: 'Tahap 3: Evaluasi Singkat & Hasil AI',
    confirmationTitle: 'Mulai Tahap 3: Evaluasi Singkat?',
    confirmationSummary:
      '4 pertanyaan santai (bukan ujian) • Progres tersimpan otomatis.',
    // TODO: Ubah status ke 'locked' jika penguncian bertahap sudah diaktifkan dari API backend.
    status: 'available',
    statusLabel: 'Siap Dikerjakan',
    metaItems: ['4 Pertanyaan Singkat'],
    metaSummary: '4 Pertanyaan Singkat',
    description:
      'Pertanyaan logika, bahasa, dan menulis santai (bukan ujian). Begitu dijawab, engine AI Sanedu langsung mengolah hasil dan menerbitkan rekomendasi jurusanmu.',
    ctaLabel: 'Mulai Evaluasi & Hasil AI',
    href: '/siswa/tes/evaluasi',
    previewType: 'ai-engine',
    aiNoticeTitle: 'Sanedu AI Engine & Hasil Instan',
    aiNoticeDescription:
      'Laporan digital interaktif rekomendasi jurusan SMA/SMK langsung tampil otomatis di dashboard.',
  },
];

export const metadata = {
  title: 'Beranda Tes — Dashboard Siswa Sanedu',
  description:
    'Portal tes minat dan bakat berbasis AI untuk siswa SMA/SMK di platform Sanedu.',
};

export default function StudentDashboardPage() {
  return (
    <StudentDashboard
      studentProfile={studentProfile}
      assessmentSteps={assessmentSteps}
      dashboardHref="/siswa/dashboard"
    />
  );
}
