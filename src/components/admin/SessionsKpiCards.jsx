'use client';

import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSearch,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SessionsKpiCards({
  summary,
  activeFilters,
  onSelectPreset,
}) {
  const cards = [
    {
      id: 'all',
      label: 'Total Sesi Tes',
      value: summary?.total ?? 0,
      note: 'Seluruh sesi asesmen terdaftar',
      icon: ClipboardCheck,
      iconTone: 'bg-[#EBF3FF] text-[#0055CC]',
      isActive:
        activeFilters.status === 'all' &&
        activeFilters.released === 'all' &&
        activeFilters.review_status === 'all',
      preset: { status: 'all', released: 'all', review_status: 'all' },
    },
    {
      id: 'waiting_review',
      label: 'Menunggu Tinjauan',
      value: summary?.waiting_review ?? 0,
      note: 'Selesai dinilai, belum dirilis',
      icon: FileSearch,
      iconTone: 'bg-[#EBF3FF] text-[#0070F3]',
      isActive:
        activeFilters.status === 'scored' &&
        activeFilters.released === 'false' &&
        activeFilters.review_status === 'all',
      preset: { status: 'scored', released: 'false', review_status: 'all' },
    },
    {
      id: 'released',
      label: 'Sudah Dirilis ke Siswa',
      value: summary?.released ?? 0,
      note: 'Tersedia di dashboard siswa',
      icon: CheckCircle2,
      iconTone: 'bg-emerald-50 text-emerald-700',
      isActive:
        activeFilters.status === 'all' &&
        activeFilters.released === 'true' &&
        activeFilters.review_status === 'all',
      preset: { status: 'all', released: 'true', review_status: 'all' },
    },
    {
      id: 'in_progress',
      label: 'Sesi Berjalan',
      value: summary?.in_progress ?? 0,
      note: 'Siswa sedang mengerjakan tes',
      icon: Clock,
      iconTone: 'bg-amber-50 text-amber-700',
      isActive:
        activeFilters.status === 'in_progress' &&
        activeFilters.released === 'all' &&
        activeFilters.review_status === 'all',
      preset: { status: 'in_progress', released: 'all', review_status: 'all' },
    },
  ];

  return (
    <section aria-labelledby="sessions-kpi-heading">
      <h2 id="sessions-kpi-heading" className="sr-only">
        Ringkasan KPI Sesi Tes
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ id, label, value, note, icon: Icon, iconTone, isActive, preset }) => (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectPreset(preset)}
            className={cn(
              'group flex min-w-0 cursor-pointer flex-col items-start rounded-2xl border bg-white p-5 text-left shadow-xs transition-all',
              isActive
                ? 'border-[#0055CC]/55 bg-[#F8FBFF] ring-2 ring-[#0055CC]/10'
                : 'border-slate-200/80 hover:border-[#0070F3]/40 hover:shadow-sm'
            )}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span
                className={cn(
                  'grid size-10 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-[1.03]',
                  iconTone
                )}
              >
                <Icon aria-hidden="true" className="size-5" />
              </span>
              {isActive && (
                <span className="rounded-full bg-[#EBF3FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#0055CC]">
                  Filter Aktif
                </span>
              )}
            </div>
            <p className="mt-4 text-xs font-semibold text-[#64748B]">{label}</p>
            <p className="mt-1 text-3xl leading-none font-extrabold tracking-tight text-[#0A1931] tabular-nums">
              {value}
            </p>
            <p className="mt-2 text-xs text-[#64748B]">{note}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
