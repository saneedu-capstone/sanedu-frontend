import { CheckCircle2, LogOut, X } from 'lucide-react';

export default function ExitEvaluationModal({
  isOpen,
  filledCount,
  totalSteps = 4,
  onCancel,
  onConfirmExit,
}) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-evaluation-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1931]/45 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#0055CC]">
            <LogOut className="size-5" aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog konfirmasi keluar"
            className="cursor-pointer rounded-lg p-1 text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="exit-evaluation-title"
          className="mt-4 text-lg font-bold text-[#0A1931]"
        >
          Keluar ke Dashboard Siswa?
        </h2>

        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
          Progresmu ({filledCount} dari {totalSteps} soal terisi) sudah
          tersimpan otomatis. Kamu dapat melanjutkan Tahap 3 kapan saja.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-3 py-2 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>Jawaban aman tersimpan di sesi ini</span>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#0A1931] transition-colors hover:bg-slate-50"
          >
            Lanjutkan Evaluasi
          </button>
          <button
            type="button"
            onClick={onConfirmExit}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#0055CC] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#003F99]"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
