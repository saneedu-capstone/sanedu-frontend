import Image from 'next/image';
import Link from 'next/link';
import { LogOut, Users, X } from 'lucide-react';

const navigationItems = [
  { href: '/admin/dashboard', label: 'Data & Hasil Siswa', icon: Users },
];

export default function AdminSidebar({ activeHref, onNavigate, onClose }) {
  return (
    <div className="flex min-h-full flex-col justify-between">
      <div>
        <div className="flex h-18 items-center justify-between gap-2 border-b border-slate-100 px-5">
          <div className="flex items-center gap-2.5">
            <Image src="/images/saneedu.png" alt="" width={36} height={36} />
            <span className="text-lg font-extrabold tracking-tight text-[#0A1931]">
              Sanedu
            </span>
            <span className="rounded-md bg-[#EBF3FF] px-1.5 py-0.5 text-[10px] font-bold text-[#0055CC]">
              Admin
            </span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup navigasi admin"
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931]"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          )}
        </div>

        <nav aria-label="Navigasi admin" className="px-4 pt-5">
          {navigationItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={activeHref === href ? 'page' : undefined}
              onClick={onNavigate}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-[#64748B] transition-colors hover:bg-slate-50 hover:text-[#0A1931] aria-[current=page]:bg-[#EBF3FF] aria-[current=page]:font-semibold aria-[current=page]:text-[#0055CC]"
            >
              <Icon aria-hidden="true" className="size-[18px] shrink-0" />
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-8 border-t border-slate-100 p-4">
        <div className="mb-3 flex items-center gap-3 px-2 py-1">
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0A1931] text-xs font-bold text-white"
          >
            AS
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#0A1931]">
              Admin Sanedu
            </p>
            <p className="mt-0.5 truncate text-xs text-[#64748B]">
              admin@sanedu.id
            </p>
          </div>
        </div>
        <Link
          href="/"
          replace
          onClick={onNavigate}
          className="flex min-h-10 items-center gap-3 rounded-lg px-2 text-sm font-semibold text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931]"
        >
          <LogOut aria-hidden="true" className="size-4 shrink-0" />
          Keluar
        </Link>
      </div>
    </div>
  );
}
