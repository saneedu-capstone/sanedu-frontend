import Link from 'next/link';
import { ChevronRight, Layers, Microscope, PenTool } from 'lucide-react';

const STRENGTH_ICONS = {
  layers: Layers,
  penTool: PenTool,
  microscope: Microscope,
};

export default function ReportHeader({
  reportMeta,
  studentProfile,
  hollandSummary,
  dashboardHref = '/siswa/dashboard',
}) {
  return (
    <section
      aria-labelledby="report-main-title"
      className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8">
        {/* Baris Metadata Atas */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
          <nav
            aria-label="Breadcrumb laporan"
            className="flex flex-wrap items-center gap-1.5"
          >
            <Link
              href={dashboardHref}
              className="transition-colors hover:text-[#0055CC]"
            >
              Beranda Tes
            </Link>
            <ChevronRight
              className="size-3.5 text-slate-300"
              aria-hidden="true"
            />
            <span>Riwayat Hasil</span>
            <ChevronRight
              className="size-3.5 text-slate-300"
              aria-hidden="true"
            />
            <span className="font-semibold text-[#0A1931]">
              Laporan Analisis
            </span>
          </nav>

          <p className="flex flex-wrap items-center gap-2">
            <span>Dirilis {reportMeta.releasedAt}</span>
            <span className="text-slate-300" aria-hidden="true">
              •
            </span>
            <span className="font-mono font-medium text-[#0A1931]">
              Kode peserta: {reportMeta.id}
            </span>
          </p>
        </div>

        {/* Konten Utama Header */}
        <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Kiri: Identitas Siswa, Tipografi Besar & Ringkasan */}
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wider text-[#0055CC] uppercase">
              HASIL ASESMEN • {studentProfile.name}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <h1
                id="report-main-title"
                className="text-3xl font-extrabold tracking-tight text-[#0A1931] sm:text-4xl"
              >
                {hollandSummary.title}
              </h1>
              {hollandSummary.code && (
              <span
                aria-label={`Kode dominan ${hollandSummary.code}`}
                className="inline-flex items-center rounded-xl bg-[#EBF3FF] px-3 py-1 font-mono text-xl font-bold text-[#0055CC] md:text-2xl"
              >
                {hollandSummary.code}
              </span>
              )}
            </div>

            <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#64748B] md:text-lg">
              {hollandSummary.summary}
            </p>
          </div>

          {/* Kanan: 3 Atribut Kekuatan Utama */}
          <div className="lg:col-span-4">
            <ul aria-label="Kekuatan utama siswa" className="space-y-2.5">
              {hollandSummary.keyStrengths.map((strength) => {
                const Icon = STRENGTH_ICONS[strength.iconKey] || Layers;
                return (
                  <li
                    key={strength.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#FAFAFC] px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF3FF] text-[#0055CC]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="truncate text-sm font-semibold text-[#0A1931]">
                        {strength.label}
                      </span>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium text-[#64748B]">
                      {strength.tag}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
