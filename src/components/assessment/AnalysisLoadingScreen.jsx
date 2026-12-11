'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const ANALYSIS_PROCESSING_STAGES = [
  'Menghitung skor gaya belajar & potensi Tes Bakat...',
  'Menyusun Peta Bakat & Minat RIASEC-mu...',
  'Mencocokkan Profil dengan Rekomendasi Jurusan...',
  'Menyiapkan laporan hasil analisis lengkap...',
];

export default function AnalysisLoadingScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  const isDone = progress >= 100;

  useEffect(() => {
    const intervalId = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(intervalId);
          return 100;
        }
        return prev + 1;
      });
    }, 30); // 100 langkah × 30ms = ~3 detik

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!isDone) return undefined;

    const redirectTimer = setTimeout(() => {
      router.push('/hasil');
    }, 450);

    return () => clearTimeout(redirectTimer);
  }, [isDone, router]);

  const handleOpenResults = () => {
    router.push('/hasil');
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip bg-[#FAFAFC] px-4 py-8">
      {/* Subtle dot-grid background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(#cbd5e1_1.15px,transparent_1.15px)] [background-size:24px_24px] opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(235,243,255,0.65)_0%,rgba(250,250,252,0)_75%)]"
      />

      <section
        aria-live="polite"
        aria-labelledby="analysis-loading-heading"
        className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-xl sm:p-8"
      >
        {/* Visual Utama: Logo Sanedu + Pulse Ring */}
        <div className="relative mx-auto flex size-20 items-center justify-center">
          {!isDone && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-2xl bg-[#0055CC]/15"
            />
          )}
          <div
            className={cn(
              'relative flex size-16 items-center justify-center rounded-2xl border bg-white p-3 shadow-md transition-all duration-300',
              isDone
                ? 'border-emerald-200 ring-4 ring-emerald-50'
                : 'border-[#0055CC]/25 ring-4 ring-[#EBF3FF]'
            )}
          >
            <Image
              src="/images/saneedu.png"
              alt="Logo Sanedu"
              width={40}
              height={40}
              loading="eager"
              className="size-full object-contain"
            />
            <span
              aria-hidden="true"
              className={cn(
                'absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full border-2 border-white text-white shadow-sm transition-colors',
                isDone ? 'bg-emerald-500' : 'bg-[#0055CC]'
              )}
            >
              {isDone ? (
                <CheckCircle2 className="size-3.5" />
              ) : (
                <Sparkles className="size-3.5" />
              )}
            </span>
          </div>
        </div>

        {/* Judul */}
        <h1
          id="analysis-loading-heading"
          className="mt-5 text-xl font-bold tracking-tight text-[#0A1931] sm:text-2xl"
        >
          {isDone ? 'Hasil Analisis Siap!' : 'Memproses Hasil Analisis...'}
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          {isDone
            ? 'Seluruh data Tes Bakat dan Tes Minat (RIASEC) telah selesai dikompilasi. Mengarahkan ke halaman hasil...'
            : 'Mohon tunggu sebentar, sistem sedang menyusun peta potensi dan rekomendasi jurusan terbaik berdasarkan jawabanmu.'}
        </p>

        {/* Progress Bar Halus 0% - 100% */}
        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-[#64748B]">
              {isDone ? 'Pemrosesan selesai' : 'Memproses hasil analisis'}
            </span>
            <span className="font-bold text-[#0055CC] tabular-nums">
              {progress}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Progres pemrosesan hasil analisis"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-2.5 w-full overflow-hidden rounded-full bg-[#EBF3FF]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0055CC] to-[#0070F3] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Daftar 4 Tahapan Proses */}
        <ul className="mt-6 space-y-2.5 text-left">
          {ANALYSIS_PROCESSING_STAGES.map((stageLabel, index) => {
            const isStageCompleted = progress >= (index + 1) * 25;
            const isStageActive =
              !isDone && progress >= index * 25 && progress < (index + 1) * 25;

            return (
              <li
                key={stageLabel}
                className={cn(
                  'flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs transition-colors sm:text-[13px]',
                  isStageCompleted
                    ? 'border-emerald-200/70 bg-emerald-50/50 text-[#0A1931]'
                    : isStageActive
                      ? 'border-[#0055CC]/25 bg-[#EBF3FF]/60 font-semibold text-[#0055CC]'
                      : 'border-slate-100 bg-[#FAFAFC] text-[#64748B]'
                )}
              >
                {isStageCompleted ? (
                  <CheckCircle2
                    className="size-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                ) : isStageActive ? (
                  <Loader2
                    className="size-4 shrink-0 animate-spin text-[#0055CC]"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-4 shrink-0 items-center justify-center"
                  >
                    <span className="size-2 rounded-full bg-slate-300" />
                  </span>
                )}
                <span>{stageLabel}</span>
              </li>
            );
          })}
        </ul>

        {isDone && (
          <div className="mt-6">
            <button
              type="button"
              onClick={handleOpenResults}
              className="group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0055CC] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#003F99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
            >
              <span>Lihat Hasil Analisis</span>
              <ArrowRight
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
