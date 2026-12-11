import { CheckCircle2, Sparkles } from 'lucide-react';
import { getFirstName } from '@/lib/studentProfile';

export default function DashboardHeader({ studentProfile, assessmentSteps }) {
  const totalSteps = assessmentSteps.length || 2;
  const activeStep = assessmentSteps.find((step) => step.status === 'active');
  const completedCount = assessmentSteps.filter(
    (step) => step.status === 'completed'
  ).length;
  const allCompleted = completedCount >= totalSteps;

  const currentStepNumber = activeStep
    ? activeStep.stepNumber
    : Math.min(completedCount + 1, totalSteps);
  const progressPercentage = Math.round((completedCount / totalSteps) * 100);

  return (
    <section
      aria-labelledby="dashboard-greeting-heading"
      className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
    >
      {/* Kiri: Badge, Heading, Subteks */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0055CC]/15 bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC]">
          {allCompleted ? (
            <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
          )}
          {allCompleted
            ? 'Siap Melihat Hasil Analisis'
            : 'Asesmen Minat & Bakat Sanedu'}
        </span>

        <h1
          id="dashboard-greeting-heading"
          className="mt-3 text-2xl font-bold tracking-tight text-[#0A1931] md:text-3xl"
        >
          Halo, {getFirstName(studentProfile.name)}! Siap Kenali Potensimu?
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
          {allCompleted
            ? 'Semua tahapan asesmen telah selesai. Buka laporan hasil analisis dan rekomendasi jurusan terbaikmu sekarang.'
            : 'Selesaikan 2 tahapan asesmen secara berurutan untuk mendapatkan hasil analisis dan rekomendasi jurusan terbaikmu.'}
        </p>
      </div>

      {/* Kanan: Indikator Progres Ringkas */}
      <div className="w-full shrink-0 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-2xs md:w-72">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#0A1931]">
            {allCompleted
              ? 'Siap Melihat Hasil Analisis'
              : `Progres: Tahap ${currentStepNumber} dari ${totalSteps}`}
          </p>
          <span className="text-xs font-semibold text-[#0055CC] tabular-nums">
            {progressPercentage}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Progres tahapan asesmen"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercentage}
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EBF3FF]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0055CC] to-[#0070F3] transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}
