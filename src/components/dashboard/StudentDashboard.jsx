'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, LogOut, ShieldCheck, X } from 'lucide-react';
import { normalizeStudentProfile } from '@/lib/studentProfile';
import AssessmentHistoryView from './AssessmentHistoryView';
import AssessmentRoadmap from './AssessmentRoadmap';
import DashboardFooter from './DashboardFooter';
import DashboardHeader from './DashboardHeader';
import DashboardNavbar from './DashboardNavbar';
import DashboardSidebar from './DashboardSidebar';
import ProfileAccountModal from './ProfileAccountModal';

const TALENT_STORAGE_KEY = 'sanedu_talent_assessment_v1';
const INTEREST_STORAGE_KEY = 'sanedu_interest_assessment_v1';

const SERVER_COMPLETION_SNAPSHOT = '0:0';

function readStageCompletionSnapshot() {
  if (typeof window === 'undefined') return SERVER_COMPLETION_SNAPSHOT;
  try {
    const stage1Raw = window.localStorage.getItem(TALENT_STORAGE_KEY);
    const stage2Raw = window.localStorage.getItem(INTEREST_STORAGE_KEY);
    const stage1Done = stage1Raw
      ? Boolean(JSON.parse(stage1Raw)?.isCompleted)
      : false;
    const stage2Done = stage2Raw
      ? Boolean(JSON.parse(stage2Raw)?.isCompleted)
      : false;
    return `${stage1Done ? 1 : 0}:${stage2Done ? 1 : 0}`;
  } catch {
    return SERVER_COMPLETION_SNAPSHOT;
  }
}

function subscribeToCompletionStorage(callback) {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (event) => {
    if (
      !event.key ||
      event.key === TALENT_STORAGE_KEY ||
      event.key === INTEREST_STORAGE_KEY
    ) {
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => window.removeEventListener('storage', handleStorage);
}

const INFO_DIALOG_CONTENT = {
  privasi: {
    title: 'Kebijakan Privasi Siswa',
    badge: 'Keamanan Data',
    body: 'Seluruh jawaban asesmen dan data akunmu dienkripsi dan hanya digunakan oleh engine AI Sanedu untuk memetakan minat, bakat, serta rekomendasi jurusan SMA/SMK. Data siswa tidak dibagikan ke pihak ketiga tanpa persetujuan.',
  },
  bantuan: {
    title: 'Pusat Bantuan Siswa',
    badge: 'Dukungan Sanedu',
    body: 'Jika mengalami kendala teknis saat mengerjakan tes atau ingin berkonsultasi mengenai hasil pemetaan, hubungi tim dukungan kami melalui halo@sanedu.id atau wali/guru BK sekolahmu.',
  },
};

function ModalShell({
  labelledBy,
  describedBy,
  onClose,
  maxWidthClass = 'max-w-md',
  panelClass = 'rounded-2xl border border-slate-200 shadow-2xl',
  children,
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1931]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} bg-white p-6 ${panelClass}`}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export default function StudentDashboard({
  studentProfile,
  assessmentSteps,
  dashboardHref = '/siswa/dashboard',
}) {
  const router = useRouter();
  const [profile, setProfile] = useState(() =>
    normalizeStudentProfile(studentProfile)
  );
  const [activeTab, setActiveTab] = useState('beranda');
  const [selectedStep, setSelectedStep] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [infoDialogKey, setInfoDialogKey] = useState(null);
  const [launchNotice, setLaunchNotice] = useState(null);

  const completionSnapshot = useSyncExternalStore(
    subscribeToCompletionStorage,
    readStageCompletionSnapshot,
    () => SERVER_COMPLETION_SNAPSHOT
  );

  const resolvedSteps = useMemo(() => {
    const [stage1Flag, stage2Flag] = completionSnapshot.split(':');
    const stage1Done = stage1Flag === '1';
    const stage2Done = stage2Flag === '1';

    return assessmentSteps
      .filter((step) => step.stepNumber === 1 || step.stepNumber === 2)
      .map((step) => {
        if (step.stepNumber === 1) {
          return {
            ...step,
            status: stage1Done ? 'completed' : 'active',
            statusLabel: stage1Done ? 'Selesai' : 'Siap Dikerjakan',
          };
        }

        if (step.stepNumber === 2) {
          return {
            ...step,
            status: stage2Done
              ? 'completed'
              : stage1Done
                ? 'active'
                : 'available',
            statusLabel: stage2Done ? 'Selesai' : 'Siap Dikerjakan',
          };
        }

        return step;
      });
  }, [assessmentSteps, completionSnapshot]);

  const activeStep = resolvedSteps.find((step) => step.status === 'active');
  const allCompleted =
    resolvedSteps.length === 2 &&
    resolvedSteps.every((step) => step.status === 'completed');

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedStep(null);
        setShowLogoutDialog(false);
        setInfoDialogKey(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleStartStep = (step) => {
    if (step.stepNumber !== 1 && step.stepNumber !== 2) return;
    setLaunchNotice(null);
    setSelectedStep(step);
  };

  const handleConfirmStartStep = () => {
    if (!selectedStep) return;
    const { stepNumber, href } = selectedStep;
    setSelectedStep(null);

    if (stepNumber === 1) {
      router.push(href || '/siswa/tes/bakat');
      return;
    }

    if (stepNumber === 2) {
      router.push(href || '/siswa/tes/minat');
    }
  };

  const handleConfirmLogout = () => {
    setShowLogoutDialog(false);
    // TODO: Panggil endpoint logout backend & bersihkan token sesi sebelum redirect
    router.push('/');
  };

  const handleProfileSaved = (updatedFields) => {
    setProfile((prev) =>
      normalizeStudentProfile({ ...prev, ...updatedFields })
    );
  };

  const handleFooterInfoClick = (event, linkId) => {
    if (linkId === 'panduan') {
      event.preventDefault();
      setActiveTab('beranda');
      requestAnimationFrame(() => {
        const guideElement = document.getElementById('panduan-singkat');
        guideElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }

    if (INFO_DIALOG_CONTENT[linkId]) {
      event.preventDefault();
      setInfoDialogKey(linkId);
    }
  };

  const activeInfoContent = infoDialogKey
    ? INFO_DIALOG_CONTENT[infoDialogKey]
    : null;

  return (
    <div className="relative flex min-h-screen flex-col bg-[#FAFAFC]">
      {/* Subtle dot-grid background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(#cbd5e1_1.15px,transparent_1.15px)] [background-size:24px_24px] opacity-55"
      />
      {/* Airy radial tint matching landing hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(235,243,255,0.55)_0%,rgba(250,250,252,0)_75%)]"
      />

      <DashboardNavbar
        studentProfile={profile}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onManageProfileClick={() => setShowProfileModal(true)}
        onLogoutClick={() => setShowLogoutDialog(true)}
        dashboardHref={dashboardHref}
      />

      <main className="relative z-10 flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {launchNotice && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#0055CC]/20 bg-[#EBF3FF] px-4 py-3 text-xs font-medium text-[#0A1931] sm:text-sm"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-[#0055CC]" />
                <span>{launchNotice}</span>
              </div>
              <button
                type="button"
                aria-label="Tutup notifikasi"
                onClick={() => setLaunchNotice(null)}
                className="cursor-pointer rounded-md p-1 text-[#64748B] transition-colors hover:bg-white/70 hover:text-[#0A1931]"
              >
                <X className="size-4" />
              </button>
            </div>
          )}

          {activeTab === 'beranda' ? (
            <>
              <DashboardHeader
                studentProfile={profile}
                assessmentSteps={resolvedSteps}
              />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <AssessmentRoadmap
                  assessmentSteps={resolvedSteps}
                  onStartStep={handleStartStep}
                />
                <DashboardSidebar />
              </div>
            </>
          ) : (
            <AssessmentHistoryView
              studentProfile={profile}
              activeStep={activeStep}
              allCompleted={allCompleted}
              onGoToBeranda={() => setActiveTab('beranda')}
              onStartStep={handleStartStep}
            />
          )}
        </div>
      </main>

      <DashboardFooter
        dashboardHref={dashboardHref}
        onInfoLinkClick={handleFooterInfoClick}
      />

      {/* Modal Konfirmasi Mulai Tes */}
      {selectedStep && (
        <ModalShell
          labelledBy="start-test-modal-title"
          describedBy="start-test-modal-summary"
          panelClass="rounded-3xl shadow-xl"
          onClose={() => setSelectedStep(null)}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC]">
              {selectedStep.badgeLabel}
            </span>
            <button
              type="button"
              aria-label="Tutup dialog"
              onClick={() => setSelectedStep(null)}
              className="cursor-pointer rounded-lg p-1 text-slate-400 transition-colors hover:text-slate-600"
            >
              <X className="size-4" />
            </button>
          </div>

          <h2
            id="start-test-modal-title"
            className="mt-4 text-xl font-bold text-[#0A1931]"
          >
            {selectedStep.confirmationTitle}
          </h2>

          <p
            id="start-test-modal-summary"
            className="mt-1.5 text-sm text-[#64748B]"
          >
            {selectedStep.confirmationSummary}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedStep(null)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-600 transition-all hover:bg-slate-50"
            >
              Nanti Dulu
            </button>
            <button
              type="button"
              onClick={handleConfirmStartStep}
              className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#0055CC] px-1 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-[#003F99]"
            >
              <span>Lanjutkan Sekarang</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </button>
          </div>
        </ModalShell>
      )}

      {/* Modal Kelola Profil & Akun Siswa */}
      {showProfileModal && (
        <ProfileAccountModal
          studentProfile={profile}
          onClose={() => setShowProfileModal(false)}
          onProfileSaved={handleProfileSaved}
        />
      )}

      {/* Modal Konfirmasi Keluar */}
      {showLogoutDialog && (
        <ModalShell
          labelledBy="logout-modal-title"
          maxWidthClass="max-w-sm"
          onClose={() => setShowLogoutDialog(false)}
        >
          <div className="flex size-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
            <LogOut className="size-5" />
          </div>

          <h2
            id="logout-modal-title"
            className="mt-4 text-lg font-bold text-[#0A1931]"
          >
            Keluar dari Akun Siswa?
          </h2>

          <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
            Progres asesmenmu tetap tersimpan aman di cloud untuk sesi
            berikutnya.
          </p>

          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setShowLogoutDialog(false)}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#0A1931] transition-colors hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirmLogout}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
            >
              Ya, Keluar
            </button>
          </div>
        </ModalShell>
      )}

      {/* Modal Informasi Kebijakan / Bantuan */}
      {activeInfoContent && (
        <ModalShell
          labelledBy="info-modal-title"
          onClose={() => setInfoDialogKey(null)}
        >
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC]">
              <ShieldCheck className="size-3.5" />
              {activeInfoContent.badge}
            </span>
            <button
              type="button"
              aria-label="Tutup dialog informasi"
              onClick={() => setInfoDialogKey(null)}
              className="cursor-pointer rounded-lg p-1 text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931]"
            >
              <X className="size-4" />
            </button>
          </div>

          <h2
            id="info-modal-title"
            className="mt-4 text-lg font-bold text-[#0A1931]"
          >
            {activeInfoContent.title}
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
            {activeInfoContent.body}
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
        </ModalShell>
      )}
    </div>
  );
}
