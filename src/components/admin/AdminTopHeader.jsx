'use client';

import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

const MODULE_META = {
  sessions: {
    title: 'Sesi & Hasil Tes',
    subtitle: 'Tinjau skor minat bakat, draf AI, dan rilis hasil ke siswa.',
  },
  users: {
    title: 'Kelola Pengguna',
    subtitle: 'Atur akun siswa dan konsultan platform Sanedu.',
  },
};

export default function AdminTopHeader({
  activeModule,
  healthStatus,
  navigationOpen,
  onOpenNavigation,
}) {
  const meta = MODULE_META[activeModule] || MODULE_META.sessions;
  const isHealthy = healthStatus === 'ok';
  const isChecking = healthStatus === 'loading';

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 py-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Buka navigasi konsultan"
          aria-haspopup="dialog"
          aria-expanded={navigationOpen}
          aria-controls="admin-mobile-navigation"
          onClick={onOpenNavigation}
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-slate-200 bg-white text-[#0A1931] transition-colors hover:bg-slate-50 lg:hidden"
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-lg leading-tight font-bold tracking-tight text-[#0A1931] md:text-xl">
            {meta.title}
          </h1>
          <p className="mt-0.5 hidden truncate text-xs text-[#64748B] sm:block">
            {meta.subtitle}
          </p>
        </div>
      </div>

      {/* Indikator Status Layanan dari GET /health */}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap',
          isHealthy
            ? 'border-emerald-200/80 bg-emerald-50/70 text-emerald-700'
            : isChecking
              ? 'border-slate-200 bg-slate-50 text-[#64748B]'
              : 'border-rose-200 bg-rose-50 text-rose-700'
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'size-2 rounded-full',
            isHealthy
              ? 'bg-emerald-500 ring-2 ring-emerald-200'
              : isChecking
                ? 'animate-pulse bg-slate-400'
                : 'bg-rose-500 ring-2 ring-rose-200'
          )}
        />
        <span>
          {isHealthy
            ? 'Sistem Aktif'
            : isChecking
              ? 'Memeriksa Sistem'
              : 'Layanan Terganggu'}
        </span>
      </div>
    </header>
  );
}
