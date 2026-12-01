'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Smile } from 'lucide-react';
import {
  EVALUATION_STEPS,
  INITIAL_EVALUATION_ANSWERS,
  LANGUAGE_CLICKABLE_TOKENS,
  isEvaluationQuestionFilled,
} from '@/data/evaluationQuestions';
import AiAnalysisLoadingScreen from './AiAnalysisLoadingScreen';
import EvaluationAssessmentHeader from './EvaluationAssessmentHeader';
import EvaluationQuestionCards from './EvaluationQuestionCards';
import EvaluationStepper from './EvaluationStepper';
import ExitEvaluationModal from './ExitEvaluationModal';

const STORAGE_KEY = 'sanedu_evaluation_assessment_v1';
const VALID_TOKEN_IDS = new Set(LANGUAGE_CLICKABLE_TOKENS.map((t) => t.id));
const TOTAL_STEPS = EVALUATION_STEPS.length;

const INITIAL_PROGRESS_STATE = {
  currentStep: 1,
  answers: INITIAL_EVALUATION_ANSWERS,
};

let cachedRawStorage = null;
let cachedSnapshot = INITIAL_PROGRESS_STATE;
let isStorageBlocked = false;
const storeListeners = new Set();

function sanitizeProgressState(parsed) {
  if (!parsed || typeof parsed !== 'object') {
    return INITIAL_PROGRESS_STATE;
  }

  const rawStep = Number(parsed.currentStep);
  const cleanStep =
    Number.isInteger(rawStep) && rawStep >= 1 && rawStep <= TOTAL_STEPS
      ? rawStep
      : 1;

  const rawAnswers =
    parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {};

  const q1 =
    rawAnswers.q1 && typeof rawAnswers.q1 === 'object' ? rawAnswers.q1 : {};
  const q2 =
    rawAnswers.q2 && typeof rawAnswers.q2 === 'object' ? rawAnswers.q2 : {};
  const q3 =
    rawAnswers.q3 && typeof rawAnswers.q3 === 'object' ? rawAnswers.q3 : {};
  const q4 =
    rawAnswers.q4 && typeof rawAnswers.q4 === 'object' ? rawAnswers.q4 : {};

  const rawSelectedIds = Array.isArray(q3.selectedTokenIds)
    ? q3.selectedTokenIds
    : [];
  const cleanSelectedIds = Array.from(
    new Set(rawSelectedIds.filter((id) => VALID_TOKEN_IDS.has(id)))
  );

  return {
    currentStep: cleanStep,
    answers: {
      q1: {
        finalAnswer: typeof q1.finalAnswer === 'string' ? q1.finalAnswer : '',
        steps: typeof q1.steps === 'string' ? q1.steps : '',
      },
      q2: {
        arrivalTime: typeof q2.arrivalTime === 'string' ? q2.arrivalTime : '',
        steps: typeof q2.steps === 'string' ? q2.steps : '',
      },
      q3: {
        selectedTokenIds: cleanSelectedIds,
      },
      q4: {
        essay: typeof q4.essay === 'string' ? q4.essay : '',
      },
    },
  };
}

function getProgressSnapshot() {
  if (typeof window === 'undefined' || isStorageBlocked) {
    return cachedSnapshot;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      if (cachedRawStorage !== null) {
        cachedRawStorage = null;
        cachedSnapshot = INITIAL_PROGRESS_STATE;
      }
      return cachedSnapshot;
    }
    if (raw !== cachedRawStorage) {
      cachedRawStorage = raw;
      cachedSnapshot = sanitizeProgressState(JSON.parse(raw));
    }
    return cachedSnapshot;
  } catch {
    isStorageBlocked = true;
    return cachedSnapshot;
  }
}

function getServerProgressSnapshot() {
  return INITIAL_PROGRESS_STATE;
}

function subscribeProgressStore(listener) {
  storeListeners.add(listener);

  const handleStorage = (event) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }

  return () => {
    storeListeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

function updateProgressStore(updater) {
  const prevState = getProgressSnapshot();
  const nextState = sanitizeProgressState(updater(prevState));

  cachedSnapshot = nextState;
  try {
    const serialized = JSON.stringify(nextState);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRawStorage = serialized;
  } catch {
    // Abaikan jika storage browser diblokir; jawaban tetap tersimpan di memori sesi ini.
    isStorageBlocked = true;
  }

  storeListeners.forEach((listener) => listener());
}

export default function EvaluationAssessmentView() {
  const router = useRouter();
  const progress = useSyncExternalStore(
    subscribeProgressStore,
    getProgressSnapshot,
    getServerProgressSnapshot
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved');
  const saveTimerRef = useRef(null);

  const { currentStep, answers } = progress;

  const filledCount = EVALUATION_STEPS.filter((step) =>
    isEvaluationQuestionFilled(step.number, answers)
  ).length;

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsExitModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const triggerSaveFeedback = () => {
    setSaveStatus('saving');
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = setTimeout(() => {
      setSaveStatus('saved');
    }, 350);
  };

  const scrollToTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStep = (stepNumber) => {
    updateProgressStore((prev) => ({
      ...prev,
      currentStep: stepNumber,
    }));
    scrollToTopSmooth();
  };

  const handlePreviousStep = () => {
    if (currentStep <= 1) return;
    handleSelectStep(currentStep - 1);
  };

  const handleNextOrAnalyze = () => {
    if (currentStep < TOTAL_STEPS) {
      handleSelectStep(currentStep + 1);
      return;
    }

    // TODO: Kirim payload seluruh hasil Tahap 1, 2, dan 3 ke API backend (misal POST /api/assessments/submit-all)
    triggerSaveFeedback();
    setIsAnalyzing(true);
    scrollToTopSmooth();
  };

  const handleUpdateQ1 = (nextQ1) => {
    updateProgressStore((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        q1: nextQ1,
      },
    }));
    triggerSaveFeedback();
  };

  const handleUpdateQ2 = (nextQ2) => {
    updateProgressStore((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        q2: nextQ2,
      },
    }));
    triggerSaveFeedback();
  };

  const handleToggleQ3Token = (tokenId) => {
    updateProgressStore((prev) => {
      const currentIds = prev.answers.q3.selectedTokenIds || [];
      const nextIds = currentIds.includes(tokenId)
        ? currentIds.filter((id) => id !== tokenId)
        : [...currentIds, tokenId];

      return {
        ...prev,
        answers: {
          ...prev.answers,
          q3: { selectedTokenIds: nextIds },
        },
      };
    });
    triggerSaveFeedback();
  };

  const handleResetQ3Tokens = () => {
    updateProgressStore((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        q3: { selectedTokenIds: [] },
      },
    }));
    triggerSaveFeedback();
  };

  const handleUpdateQ4 = (nextQ4) => {
    updateProgressStore((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        q4: nextQ4,
      },
    }));
    triggerSaveFeedback();
  };

  if (isAnalyzing) {
    return (
      <AiAnalysisLoadingScreen
        onBackToReview={() => {
          setIsAnalyzing(false);
          scrollToTopSmooth();
        }}
      />
    );
  }

  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === TOTAL_STEPS;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#FAFAFC]">
      {/* Subtle dot-grid background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(#cbd5e1_1.15px,transparent_1.15px)] [background-size:24px_24px] opacity-55"
      />
      {/* Airy radial tint selaras Hero Section, Dashboard, Tahap 1 & Tahap 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(235,243,255,0.55)_0%,rgba(250,250,252,0)_75%)]"
      />

      {/* Sticky Top Header */}
      <EvaluationAssessmentHeader
        currentStep={currentStep}
        totalSteps={TOTAL_STEPS}
        saveStatus={saveStatus}
        onExitClick={() => setIsExitModalOpen(true)}
      />

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 flex-col py-6 md:py-8">
        <div className="mx-auto w-full max-w-3xl space-y-4 px-4 md:space-y-5">
          {/* Banner Santai: Bukan Ujian */}
          <div
            role="note"
            className="flex items-center gap-2.5 rounded-2xl border border-[#0055CC]/15 bg-[#EBF3FF]/75 px-4 py-3 text-xs font-medium text-[#0A1931] sm:text-sm"
          >
            <Smile
              className="size-4 shrink-0 text-[#0055CC]"
              aria-hidden="true"
            />
            <span>
              <strong>Bukan ujian sekolah</strong> — jika tidak tahu, boleh
              dikosongkan atau langsung lanjut.
            </span>
          </div>

          {/* Stepper Navigasi 4 Nomor */}
          <EvaluationStepper
            currentStep={currentStep}
            answers={answers}
            onSelectStep={handleSelectStep}
          />

          {/* Kartu Soal Aktif (1 Soal per Layar) */}
          <EvaluationQuestionCards
            currentStep={currentStep}
            answers={answers}
            onUpdateQ1={handleUpdateQ1}
            onUpdateQ2={handleUpdateQ2}
            onToggleQ3Token={handleToggleQ3Token}
            onResetQ3Tokens={handleResetQ3Tokens}
            onUpdateQ4={handleUpdateQ4}
          />
        </div>
      </main>

      {/* Sticky Bottom Navigation */}
      <nav
        aria-label="Navigasi langkah evaluasi"
        className="sticky bottom-0 z-20 border-t border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 sm:gap-4">
          {/* Kiri: Sebelumnya */}
          <button
            type="button"
            onClick={handlePreviousStep}
            disabled={isFirstStep}
            aria-label="Soal sebelumnya"
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0A1931] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-45 sm:px-4 sm:text-sm"
          >
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          {/* Tengah: Teks Ringan */}
          <p className="hidden text-xs text-slate-400 sm:block">
            Bukan ujian • Boleh dilewati
          </p>

          {/* Kanan: Selanjutnya / Kumpulkan & Analisis AI */}
          {isLastStep ? (
            <button
              type="button"
              onClick={handleNextOrAnalyze}
              className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0055CC] to-[#0070F3] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-white shadow-md shadow-blue-600/25 transition-all hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:px-6 sm:text-sm"
            >
              <span>Kumpulkan &amp; Analisis AI ✨</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextOrAnalyze}
              className="group inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0055CC] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition-all hover:bg-[#003F99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:px-5 sm:text-sm"
            >
              <span>Selanjutnya</span>
              <ArrowRight
                className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </nav>

      {/* Modal Konfirmasi Keluar */}
      <ExitEvaluationModal
        isOpen={isExitModalOpen}
        filledCount={filledCount}
        totalSteps={TOTAL_STEPS}
        onCancel={() => setIsExitModalOpen(false)}
        onConfirmExit={() => {
          setIsExitModalOpen(false);
          router.push('/siswa/dashboard');
        }}
      />
    </div>
  );
}
