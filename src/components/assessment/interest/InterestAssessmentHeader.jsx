import Image from 'next/image';
import { CheckCircle2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function InterestAssessmentHeader({
  answeredCount,
  totalQuestions,
  saveStatus = 'saved',
  onExitClick,
}) {
  const progressPercentage =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-2 px-4 sm:gap-4">
        {/* Kiri: Logo + Sanedu + Badge Tahap 2 */}
        <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onExitClick}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0055CC] sm:gap-2"
          >
            <Image
              src="/images/saneedu.png"
              alt="Logo Sanedu"
              width={32}
              height={32}
              loading="eager"
              className="size-7 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:size-8"
            />
            <span className="text-[15px] font-bold tracking-tight text-[#0A1931] sm:text-lg">
              Sanedu
            </span>
          </button>

          <span className="inline-flex items-center rounded-full border border-[#0055CC]/15 bg-[#EBF3FF] px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap text-[#0055CC] sm:px-2.5 sm:text-[11px]">
            <span className="sm:hidden">Tahap 2</span>
            <span className="hidden sm:inline">Tahap 2: Tes Minat</span>
          </span>
        </div>

        {/* Tengah: Progress Bar Keseluruhan */}
        <div className="min-w-0 flex-1 sm:max-w-[230px]">
          <div className="mb-1 flex items-center justify-between gap-1.5 text-[10px] sm:text-[11px]">
            <span className="font-semibold text-[#0055CC] tabular-nums">
              {answeredCount} / {totalQuestions} Terjawab
            </span>
            <span className="hidden font-bold text-[#64748B] tabular-nums sm:inline">
              {progressPercentage}%
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Progres pengerjaan Tes Minat"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercentage}
            className="h-2 w-full overflow-hidden rounded-full bg-[#EBF3FF]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0055CC] to-[#0070F3] transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Kanan: Indikator Auto-Save + Tombol Keluar */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="status"
            aria-live="polite"
            title={
              saveStatus === 'saving'
                ? 'Menyimpan progres...'
                : 'Tersimpan otomatis'
            }
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2 text-xs font-medium text-emerald-700 transition-opacity md:px-2.5',
              saveStatus === 'saving' && 'opacity-75'
            )}
          >
            <CheckCircle2
              aria-hidden="true"
              className="size-4 shrink-0 text-emerald-600"
            />
            <span className="hidden whitespace-nowrap md:inline">
              {saveStatus === 'saving' ? 'Menyimpan...' : 'Tersimpan otomatis'}
            </span>
            <span className="sr-only md:hidden">Tersimpan otomatis</span>
          </div>

          <button
            type="button"
            onClick={onExitClick}
            aria-label="Keluar dari tes ke dashboard"
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-slate-200/90 bg-white px-2 text-xs font-semibold text-[#64748B] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:px-3"
          >
            <X className="size-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
