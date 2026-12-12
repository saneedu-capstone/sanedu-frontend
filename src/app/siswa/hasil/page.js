import StudentResult from '@/components/results/StudentResult';

export const metadata = {
  title: 'Hasil Analisis Tes (Laporan Minat & Bakat) — Sanedu',
  description:
    'Laporan interaktif hasil analisis minat RIASEC (Holland Code), profil bakat, serta rekomendasi jurusan kuliah berbasis AI di Sanedu.',
};

export default function StudentAnalysisResultPage() {
  return <StudentResult />;
}
