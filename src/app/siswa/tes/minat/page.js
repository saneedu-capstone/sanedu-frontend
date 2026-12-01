import InterestAssessmentView from '@/components/assessment/interest/InterestAssessmentView';
import { mockInterestQuestions } from '@/data/interestQuestions';

export const metadata = {
  title: 'Tahap 2: Tes Minat (RIASEC) — Sanedu',
  description:
    'Halaman pengerjaan Tahap 2: Tes Minat berbasis teori RIASEC untuk memetakan minat aktivitas, kemampuan, dan profesi siswa di Sanedu.',
};

export default function InterestAssessmentPage() {
  // TODO: Ambil daftar pernyataan Tes Minat (210 soal RIASEC) dari API backend setelah integrasi siap.
  return <InterestAssessmentView questions={mockInterestQuestions} />;
}
