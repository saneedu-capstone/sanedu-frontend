'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RotateCcw, ShieldCheck, X } from 'lucide-react';
import DashboardFooter from '@/components/dashboard/DashboardFooter';
import RecommendationsSection from './RecommendationsSection';
import ReportHeader from './ReportHeader';
import ResultNavbar from './ResultNavbar';
import RiasecExplorer from './RiasecExplorer';

const ASSESSMENT_DRAFT_KEYS = [
  'sanedu_talent_assessment_v1',
  'sanedu_interest_assessment_v1',
  'sanedu_evaluation_assessment_v1',
];

const FOOTER_INFO_DIALOGS = {
  panduan: {
    title: 'Panduan Memahami Laporan Asesmen',
    badge: 'Panduan Asesmen',
    body: 'Laporan ini menggabungkan skor Tes Bakat, 6 dimensi minat Holland Code (RIASEC), serta evaluasi logika dan bahasa. Klik tiap dimensi pada grafik radar untuk membaca gaya belajar dan rekomendasi jurusan yang paling relevan.',
  },
  privasi: {
    title: 'Kebijakan Privasi Siswa',
    badge: 'Keamanan Data',
    body: 'Seluruh jawaban asesmen dan laporan hasil analisis dienkripsi serta hanya dapat diakses oleh akun siswamu. Data tidak dibagikan ke pihak eksternal tanpa izin.',
  },
  bantuan: {
    title: 'Pusat Bantuan Siswa',
    badge: 'Dukungan Sanedu',
    body: 'Punya pertanyaan seputar interpretasi kode RIASEC atau kendala teknis? Hubungi tim dukungan kami di halo@sanedu.id atau konsultasikan laporan ini bersama guru BK sekolahmu.',
  },
};

function copyTextWithFallback(text) {
  if (typeof window === 'undefined') return Promise.resolve(false);

  if (
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackExecCopy(text));
  }

  return Promise.resolve(fallbackExecCopy(text));
}

function fallbackExecCopy(text) {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

function ReportModalShell({ labelledBy, onClose, children }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1931]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export default function AnalysisReportView({
  report,
  dashboardHref = '/siswa/dashboard',
}) {
  const router = useRouter();
  const [isCopied, setIsCopied] = useState(false);
  const [showRetakeModal, setShowRetakeModal] = useState(false);
  const [infoDialogKey, setInfoDialogKey] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!showRetakeModal && !infoDialogKey) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowRetakeModal(false);
        setInfoDialogKey(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showRetakeModal, infoDialogKey]);

  const handleShareClick = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const copied = await copyTextWithFallback(shareUrl);
    if (!copied) return;

    setIsCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setIsCopied(false);
    }, 2200);
  };

  const handleConfirmRetake = () => {
    try {
      ASSESSMENT_DRAFT_KEYS.forEach((key) => {
        window.localStorage.removeItem(key);
      });
    } catch {
      // Abaikan jika storage browser dibatasi
    }
    setShowRetakeModal(false);
    router.push('/siswa/tes/bakat');
  };

  const handleFooterInfoClick = (event, linkId) => {
    if (FOOTER_INFO_DIALOGS[linkId]) {
      event.preventDefault();
      setInfoDialogKey(linkId);
    }
  };

  const activeInfoDialog = infoDialogKey
    ? FOOTER_INFO_DIALOGS[infoDialogKey]
    : null;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#FAFAFC]">
      {/* Subtle dot-grid background pattern (selaras Home, Dashboard & Tes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(#cbd5e1_1.15px,transparent_1.15px)] [background-size:24px_24px] opacity-55"
      />

      {/* Sticky Dashboard Navbar */}
      <ResultNavbar
        dashboardHref={dashboardHref}
        isCopied={isCopied}
        onShareClick={handleShareClick}
        onRetakeClick={() => setShowRetakeModal(true)}
      />

      {/* Konten Utama Laporan Analisis */}
      <main className="relative z-10 flex-1">
        <ReportHeader
          reportMeta={report.reportMeta}
          studentProfile={report.studentProfile}
          hollandSummary={report.hollandSummary}
          dashboardHref={dashboardHref}
        />

        <RiasecExplorer
          riasecDimensions={report.riasecDimensions}
          talentProfile={report.talentProfile}
        />

        <RecommendationsSection
          hollandCode={report.hollandSummary.code}
          majorRecommendations={report.majorRecommendations}
          careerRecommendations={report.careerRecommendations}
        />
      </main>

      {/* Footer Ringkas Dashboard */}
      <DashboardFooter
        dashboardHref={dashboardHref}
        onInfoLinkClick={handleFooterInfoClick}
        className="mt-14"
      />

      {/* Modal Konfirmasi Ulangi Tes */}
      {showRetakeModal && (
        <ReportModalShell
          labelledBy="retake-modal-title"
          onClose={() => setShowRetakeModal(false)}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#0055CC]">
              <RotateCcw className="size-5" aria-hidden="true" />
            </div>
            <button
              type="button"
              aria-label="Tutup dialog"
              onClick={() => setShowRetakeModal(false)}
              className="cursor-pointer rounded-lg p-1 text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <h2
            id="retake-modal-title"
            className="mt-4 text-lg font-bold text-[#0A1931]"
          >
            Ulangi Asesmen dari Awal?
          </h2>

          <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
            Kamu akan diarahkan kembali ke Tahap 1: Tes Bakat dan draf jawaban
            lokal sebelumnya akan dibersihkan agar sesi barumu dimulai dari
            awal.
          </p>

          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setShowRetakeModal(false)}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#64748B] transition-colors hover:bg-slate-50 hover:text-[#0A1931]"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirmRetake}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#0055CC] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#003F99]"
            >
              Ya, Ulangi Tes
            </button>
          </div>
        </ReportModalShell>
      )}

      {/* Modal Informasi Footer */}
      {activeInfoDialog && (
        <ReportModalShell
          labelledBy="report-info-modal-title"
          onClose={() => setInfoDialogKey(null)}
        >
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC]">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {activeInfoDialog.badge}
            </span>
            <button
              type="button"
              aria-label="Tutup dialog informasi"
              onClick={() => setInfoDialogKey(null)}
              className="cursor-pointer rounded-lg p-1 text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <h2
            id="report-info-modal-title"
            className="mt-4 text-lg font-bold text-[#0A1931]"
          >
            {activeInfoDialog.title}
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
            {activeInfoDialog.body}
          </p>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setInfoDialogKey(null)}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#0055CC] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#003F99]"
            >
              Mengerti
            </button>
          </div>
        </ReportModalShell>
      )}
    </div>
  );
}
