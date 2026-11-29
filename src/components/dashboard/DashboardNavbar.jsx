import Image from 'next/image';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const DASHBOARD_TABS = [
  { id: 'beranda', label: 'Beranda Tes' },
  { id: 'riwayat', label: 'Riwayat Hasil' },
];

export default function DashboardNavbar({
  studentProfile,
  activeTab,
  onTabChange,
  onLogoutClick,
  dashboardHref = '/siswa/dashboard',
}) {
  const initial =
    studentProfile?.initial ||
    studentProfile?.name?.charAt(0)?.toUpperCase() ||
    'S';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Kiri: Logo + Brand + Badge AI + Subteks */}
        <Link
          href={dashboardHref}
          className="group inline-flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0055CC]"
        >
          <Image
            src="/images/saneedu.png"
            alt="Logo Sanedu"
            width={36}
            height={36}
            loading="eager"
            className="size-8 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:size-9"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-lg leading-none font-bold tracking-tight text-[#0A1931]">
                Sanedu
              </span>
              <span className="inline-flex items-center rounded-full border border-[#0055CC]/15 bg-[#EBF3FF] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#0055CC]">
                AI
              </span>
            </div>
            <p className="mt-0.5 hidden text-[11px] leading-none font-medium text-[#64748B] sm:block">
              Portal Tes Minat Bakat Siswa
            </p>
          </div>
        </Link>

        {/* Tengah: Segmented Pill Navigation (Desktop) */}
        <nav
          aria-label="Navigasi dashboard siswa"
          className="hidden items-center rounded-full bg-slate-100/80 p-1 md:flex"
        >
          {DASHBOARD_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]',
                  isActive
                    ? 'bg-[#0055CC] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#0A1931]'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Kanan: Pill Profil Siswa + Tombol Logout */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white py-1 pr-2.5 pl-1.5 shadow-2xs">
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0055CC] text-xs font-bold text-white"
            >
              {initial}
            </span>

            <div className="hidden text-left sm:block">
              <p className="text-xs leading-tight font-semibold text-[#0A1931]">
                Halo, {studentProfile.name}
              </p>
              <p className="text-[10px] leading-tight font-medium text-[#64748B]">
                {studentProfile.role}
              </p>
            </div>

            <span className="inline-flex items-center rounded-full bg-[#EBF3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0055CC]">
              {studentProfile.school}
            </span>
          </div>

          <button
            type="button"
            onClick={onLogoutClick}
            title="Keluar"
            aria-label="Keluar"
            className="group relative inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white text-[#64748B] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
          >
            <LogOut className="size-4" />
            <span
              role="tooltip"
              className="pointer-events-none absolute top-full right-0 mt-2 hidden rounded-lg bg-[#0A1931] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white shadow-md group-hover:block group-focus-visible:block"
            >
              Keluar
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Segmented Pill Bar */}
      <div className="border-t border-slate-200/60 px-4 py-2 md:hidden">
        <nav
          aria-label="Navigasi dashboard seluler"
          className="grid grid-cols-2 rounded-full bg-slate-100/80 p-1"
        >
          {DASHBOARD_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-150',
                  isActive
                    ? 'bg-[#0055CC] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#0A1931]'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
