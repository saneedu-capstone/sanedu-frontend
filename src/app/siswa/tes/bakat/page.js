import TalentAssessmentView from '@/components/assessment/TalentAssessmentView';
import { mockTalentQuestions } from '@/data/talentQuestions';

export const metadata = {
  title: 'Tahap 1: Tes Bakat — Sanedu',
  description:
    'Halaman pengerjaan Tahap 1: Tes Bakat (27 pernyataan skala 1–5) di platform asesmen minat dan bakat Sanedu.',
};

export default function TalentAssessmentPage() {
  // TODO: Ambil daftar pernyataan dari API backend (misal fetch questions server-side) saat integrasi selesai.
  return <TalentAssessmentView questions={mockTalentQuestions} />;
}
