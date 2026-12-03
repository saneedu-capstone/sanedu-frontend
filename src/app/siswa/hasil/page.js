import AnalysisReportView from '@/components/results/AnalysisReportView';
import { mockReportData } from '@/data/reportData';

export const metadata = {
  title: 'Hasil Analisis Tes (Laporan Minat & Bakat) — Sanedu',
  description:
    'Laporan interaktif hasil analisis minat RIASEC (Holland Code), profil bakat, serta rekomendasi jurusan kuliah dan prospek karier berbasis AI di Sanedu.',
};

export default function StudentAnalysisResultPage() {
  // TODO: Ambil data hasil analisis siswa dari API backend setelah sesi asesmen tersimpan.
  return (
    <AnalysisReportView
      report={mockReportData}
      dashboardHref="/siswa/dashboard"
    />
  );
}
