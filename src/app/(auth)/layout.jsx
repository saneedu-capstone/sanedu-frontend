'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Radar, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const BRAND_COPY = {
  login: {
    headline: 'Selamat Datang Kembali!',
    description:
      'Lanjutkan perjalananmu mengenali potensi diri dan jurusan kuliah impian bersama AI Sanedu.',
  },
  register: {
    headline: 'Mulai Langkah Masa Depanmu',
    description:
      'Buat akun gratis dalam 1 menit dan dapatkan pemetaan minat bakat RIASEC secara instan.',
  },
};

const RIASEC_PREVIEW_BARS = [
  { label: 'Investigative', score: 92 },
  { label: 'Artistic', score: 85 },
];

export default function AuthLayout({ children }) {
  const pathname = usePathname();
  const isRegister = pathname === '/register';
  const brandCopy = isRegister ? BRAND_COPY.register : BRAND_COPY.login;

  return (
    <div className="relative grid min-h-screen overflow-hidden bg-[#FAFAFC] lg:grid-cols-2">
      {/* Subtle dot-grid canvas behind the form panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1.15px,transparent_1.15px)] [background-size:24px_24px] opacity-65"
      />

      {/* Brand Visual Showcase Panel (Desktop split-screen with smooth slide swap) */}
      <aside
        aria-label="Informasi platform Sanedu"
        className={cn(
          'relative z-20 hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0055CC] via-[#0044AA] to-[#0A1931] p-8 text-white shadow-2xl shadow-blue-950/20 transition-all duration-500 ease-in-out will-change-transform motion-reduce:transition-none lg:flex xl:p-12',
          isRegister ? 'lg:translate-x-full' : 'lg:translate-x-0'
        )}
      >
        {/* Subtle white dot-grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff_1.15px,transparent_1.15px)] [background-size:22px_22px] opacity-10"
        />

        {/* Soft radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-[#0070F3]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-[#0070F3]/30 blur-3xl"
        />

        {/* Top Bar: Back to Home */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-50 backdrop-blur-sm transition-all hover:border-white/35 hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Center Brand Identity & Dynamic Route Copy */}
        <div className="relative z-10 my-auto py-8">
          <div className="inline-flex items-center gap-2.5 rounded-2xl bg-white p-3 pr-4 shadow-lg shadow-blue-950/25">
            <Image
              src="/images/saneedu.png"
              alt="Logo Sanedu"
              width={36}
              height={36}
              loading="eager"
              className="size-9 shrink-0 object-contain"
            />
            <span className="text-xl font-bold tracking-tight text-[#0A1931]">
              Sanedu
            </span>
            <span className="inline-flex items-center rounded-full border border-[#0055CC]/15 bg-[#EBF3FF] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#0055CC]">
              AI-Edu
            </span>
          </div>

          <div
            key={isRegister ? 'brand-register' : 'brand-login'}
            className="mt-7 max-w-md animate-in fade-in slide-in-from-bottom-2 duration-300 ease-out fill-mode-both motion-reduce:animate-none"
          >
            <h2 className="text-3xl leading-[1.18] font-extrabold tracking-tight text-white xl:text-[2.2rem]">
              {brandCopy.headline}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-blue-100/90 xl:text-[15px]">
              {brandCopy.description}
            </p>
          </div>
        </div>

        {/* Bottom Floating Glassmorphism Preview Cards */}
        <div className="relative z-10 grid grid-cols-1 gap-3 xl:grid-cols-12">
          {/* Primary Recommendation Preview Card */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-lg shadow-blue-950/15 backdrop-blur-md xl:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0055CC]">
                <CheckCircle2 className="size-3 text-emerald-600" />
                95% Cocok
              </span>
              <span className="text-[11px] font-medium text-blue-100/85">
                Rekomendasi Utama
              </span>
            </div>

            <p className="mt-3 text-sm leading-snug font-bold text-white">
              Teknik Informatika &amp; Sains Data
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-blue-50">
                <Sparkles className="size-3 text-amber-300" />
                Analisis AI Instan
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-blue-50">
                <Radar className="size-3 text-sky-200" />
                Grafik RIASEC
              </span>
            </div>
          </div>

          {/* Secondary Compact RIASEC Snapshot Card */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-lg shadow-blue-950/15 backdrop-blur-md xl:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-white">Peta RIASEC</p>
              <span className="rounded-full border border-white/20 bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-blue-50">
                Holland Code
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {RIASEC_PREVIEW_BARS.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-blue-100/90">
                      {item.label}
                    </span>
                    <span className="font-bold text-white">{item.score}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-200 to-white"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Form Panel */}
      <main
        className={cn(
          'relative z-10 flex min-h-screen flex-col justify-between px-4 py-6 transition-all duration-500 ease-in-out will-change-transform motion-reduce:transition-none sm:px-6 sm:py-8 lg:justify-center lg:px-8 xl:px-14',
          isRegister ? 'lg:-translate-x-full' : 'lg:translate-x-0'
        )}
      >
        {/* Soft white radial glow behind form */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(255,255,255,0.92)_0%,rgba(250,250,252,0)_80%)]"
        />

        {/* Compact Mobile Header (< lg) */}
        <header className="relative z-10 mx-auto mb-6 flex w-full max-w-md items-center justify-between lg:hidden">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0055CC]"
          >
            <span className="flex size-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-xs">
              <Image
                src="/images/saneedu.png"
                alt="Logo Sanedu"
                width={28}
                height={28}
                loading="eager"
                className="size-full object-contain"
              />
            </span>
            <span className="text-lg font-bold tracking-tight text-[#0A1931]">
              Sanedu
            </span>
            <span className="inline-flex items-center rounded-full border border-[#0055CC]/15 bg-[#EBF3FF] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#0055CC]">
              AI-Edu
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-medium text-[#64748B] shadow-2xs transition-colors hover:border-[#0055CC]/30 hover:text-[#0055CC]"
          >
            <ArrowLeft className="size-3.5" />
            <span>Beranda</span>
          </Link>
        </header>

        {/* Animated Route Form Slot */}
        <div className="relative z-10 my-auto mx-auto w-full max-w-md">
          <div
            key={pathname}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out fill-mode-both motion-reduce:animate-none"
          >
            {children}
          </div>
        </div>

        {/* Subtle Mobile Footer Note (< lg) */}
        <p className="relative z-10 mt-6 text-center text-xs text-[#64748B] lg:hidden">
          Platform Asesmen Minat Bakat AI • Gratis untuk Siswa SMA/SMK
        </p>
      </main>
    </div>
  );
}
