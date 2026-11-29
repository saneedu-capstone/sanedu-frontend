import { Cloud, Save, Smile, Sparkles, Target } from 'lucide-react';

const QUICK_TIPS = [
  {
    icon: Target,
    title: 'Jawab Spontan & Jujur',
    description:
      'Pilih yang paling menggambarkan dirimu saat ini, bukan ekspektasi orang lain.',
  },
  {
    icon: Save,
    title: 'Progres Aman Tersimpan',
    description:
      'Jawabanmu otomatis tersimpan di cloud setiap memilih opsi. Bebas jeda kapan saja.',
  },
  {
    icon: Smile,
    title: 'Bukan Ujian Sekolah',
    description:
      'Tidak ada sistem nilai lulus atau gagal. Semua jawaban semata-mata untuk memetakan jurusan terbaikmu.',
  },
];

export default function DashboardSidebar({ studentProfile }) {
  return (
    <aside
      aria-label="Status asesmen dan panduan singkat"
      className="lg:col-span-4"
    >
      <div className="space-y-5 lg:sticky lg:top-24">
        {/* 1. Kartu Status & Fasilitas Tes */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={
                  studentProfile.isActive
                    ? 'size-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50'
                    : 'size-2.5 rounded-full bg-slate-300 ring-4 ring-slate-100'
                }
              />
              <span className="text-sm font-bold text-[#0A1931]">
                {studentProfile.statusLabel ||
                  (studentProfile.isActive
                    ? 'Pendaftaran Aktif'
                    : 'Pendaftaran Nonaktif')}
              </span>
            </div>

            <span className="inline-flex items-center rounded-full bg-[#EBF3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0055CC]">
              {studentProfile.school}
            </span>
          </div>

          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF3FF] text-[#0055CC]">
                <Cloud className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0A1931]">
                  Auto-Save Cloud
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Progres tersimpan otomatis.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF3FF] text-[#0055CC]">
                <Sparkles className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0A1931]">
                  Hasil AI Instan
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Analisis langsung keluar setelah Tahap 3.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Kartu Panduan Singkat Sebelum Mulai */}
        <section
          id="panduan-singkat"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#0A1931]">
              Panduan Singkat
            </h2>
            <span className="inline-flex items-center rounded-full bg-[#EBF3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0055CC]">
              Penting Dibaca
            </span>
          </div>

          <ul className="mt-4 space-y-4">
            {QUICK_TIPS.map((tip) => {
              const Icon = tip.icon;
              return (
                <li key={tip.title} className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#0055CC]">
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-[#0A1931] sm:text-[13px]">
                      {tip.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {tip.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </aside>
  );
}
