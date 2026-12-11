import StudentDashboard from '@/components/dashboard/StudentDashboard';
import { DEFAULT_STUDENT_PROFILE } from '@/lib/studentProfile';

const assessmentSteps = [
  {
    id: 'tes-bakat',
    stepNumber: 1,
    badgeLabel: 'Tahap 01',
    title: 'Tahap 1: Tes Bakat',
    confirmationTitle: 'Mulai Tahap 1: Tes Bakat?',
    confirmationSummary:
      '27 pernyataan • Skala 1–5 • Progres tersimpan otomatis.',
    status: 'active',
    statusLabel: 'Siap Dikerjakan',
    metaItems: ['27 Pernyataan', 'Skala 1–5', '±20 Menit'],
    metaSummary: '27 Pernyataan • Skala 1–5',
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
    confirmationSummary:
      '210 pernyataan singkat • Suka / Tidak Suka • Progres tersimpan otomatis.',
    // TODO: Ubah status ke 'locked' jika penguncian bertahap sudah diaktifkan dari API backend.
    status: 'available',
    statusLabel: 'Siap Dikerjakan',
    metaItems: ['210 Pernyataan', 'Suka / Tidak Suka'],
    metaSummary: '210 Pernyataan • Suka / Tidak Suka',
    description:
      'Pilih cepat Suka atau Tidak Suka untuk berbagai aktivitas, kemampuan, dan profesi impian.',
    ctaLabel: 'Mulai Tes Minat',
    href: '/siswa/tes/minat',
    previewType: 'interest-toggle',
  },
];

export const metadata = {
  title: 'Beranda Tes — Dashboard Siswa Sanedu',
  description:
    'Portal tes minat dan bakat untuk siswa SMA/SMK di platform Sanedu.',
};

export default function StudentDashboardPage() {
  return (
    <StudentDashboard
      studentProfile={DEFAULT_STUDENT_PROFILE}
      assessmentSteps={assessmentSteps}
      dashboardHref="/siswa/dashboard"
    />
  );
}
