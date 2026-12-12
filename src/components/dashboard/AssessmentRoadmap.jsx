'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  ListChecks,
  Lock,
  SlidersHorizontal,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const LIKERT_SCALE = [1, 2, 3, 4, 5];

function TwoStageProgressStepper({ steps }) {
  return (
    <div
      aria-label="Stepper 2 tahapan asesmen"
      className="mb-6 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-2xs sm:px-5"
    >
      <ol className="flex items-center justify-between gap-2 sm:gap-4">
        {steps.map((step, index) => {
          const isCompleted = step.status === 'completed';
          const isActive = step.status === 'active';
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className={cn(
                'flex items-center gap-2.5',
                !isLast && 'min-w-0 flex-1'
              )}
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all',
                  isCompleted &&
                    'bg-emerald-500 text-white ring-4 ring-emerald-50',
                  isActive &&
                    'bg-[#0055CC] text-white shadow-sm ring-4 shadow-[#0055CC]/20 ring-[#EBF3FF]',
                  !isCompleted &&
                    !isActive &&
                    'border border-[#0055CC]/25 bg-[#EBF3FF] text-[#0055CC]'
                )}
              >
                {isCompleted ? (
                  <Check className="size-4 stroke-[2.5]" aria-hidden="true" />
                ) : (
                  step.stepNumber
                )}
              </span>

              <div className="min-w-0">
                <p
                  className={cn(
                    'truncate text-xs font-bold sm:text-sm',
                    isCompleted || isActive
                      ? 'text-[#0A1931]'
                      : 'text-[#64748B]'
                  )}
                >
                  {step.stepNumber}.{' '}
                  {step.stepNumber === 1 ? 'Tes Bakat' : 'Tes Minat'}
                </p>
                <p className="hidden truncate text-[11px] text-[#64748B] sm:block">
                  {isCompleted
                    ? 'Selesai'
                    : isActive
                      ? 'Tahap Aktif'
                      : 'Siap Dikerjakan'}
                </p>
              </div>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className={cn(
                    'mx-1 h-0.5 flex-1 rounded-full sm:mx-3',
                    isCompleted ? 'bg-emerald-400' : 'bg-slate-200'
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function AllStagesCompletedBanner({ submitted, released }) {
  const actionLabel = released ? 'Lihat Hasil Analisis' : submitted ? 'Cek Status Hasil' : 'Kirim Asesmen';
  return (
    <section
      aria-labelledby="all-stages-completed-title"
      className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0055CC] via-[#0044AA] to-[#0A1931] p-6 text-white shadow-xl shadow-blue-950/15 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-[#0070F3]/35 blur-3xl"
      />
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-sm">
            <Award className="size-5" aria-hidden="true" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/30 bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-100">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              {released ? 'Hasil Analisis Dirilis' : submitted ? 'Menunggu Tinjauan' : 'Jawaban Lengkap'}
            </span>
            <h2
              id="all-stages-completed-title"
              className="mt-2 text-lg leading-snug font-bold tracking-tight text-white sm:text-xl"
            >
              Semua Tahap Selesai
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-blue-100/90 sm:text-sm">
              {released
                ? 'Laporan hasil asesmen sudah tersedia.'
                : submitted
                  ? 'Jawaban sudah diterima. Konsultan sedang meninjau hasilnya.'
                  : 'Jawaban kedua tahap sudah tersimpan. Kirim asesmen untuk diproses.'}
            </p>
          </div>
        </div>

        <Link
          href={submitted ? '/hasil' : '/siswa/tes/minat'}
          className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold whitespace-nowrap text-[#0A1931] shadow-sm transition-all duration-150 hover:bg-[#EBF3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>{actionLabel}</span>
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}

function LikertScaleMiniPreview({ inverted = true }) {
  const [selectedScore, setSelectedScore] = useState(5);

  return (
    <div
      className={cn(
        'mt-5 rounded-xl border p-3 sm:p-3.5',
        inverted
          ? 'border-white/15 bg-white/10 backdrop-blur-sm'
          : 'border-slate-200/70 bg-[#FAFAFC]'
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between gap-2 text-[11px] font-medium',
          inverted ? 'text-blue-100/85' : 'text-[#64748B]'
        )}
      >
        <span>Contoh Skala 1–5</span>
        <span
          className={cn(
            'rounded-full px-2 py-0.5 text-[10px] font-semibold',
            inverted ? 'bg-white/15 text-white' : 'bg-[#EBF3FF] text-[#0055CC]'
          )}
        >
          Pilihan: {selectedScore}
        </span>
      </div>

      <div
        role="group"
        aria-label="Ilustrasi skala penilaian 1 sampai 5"
        className="mt-2.5 grid grid-cols-5 gap-1.5"
      >
        {LIKERT_SCALE.map((score) => {
          const isHighlighted = selectedScore === score;
          return (
            <button
              key={score}
              type="button"
              aria-pressed={isHighlighted}
              onClick={() => setSelectedScore(score)}
              className={cn(
                'flex h-9 cursor-pointer items-center justify-center rounded-lg text-xs font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2',
                inverted
                  ? isHighlighted
                    ? 'bg-white text-[#0055CC] shadow-sm focus-visible:outline-white'
                    : 'border border-white/20 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white'
                  : isHighlighted
                    ? 'bg-[#0055CC] text-white shadow-xs focus-visible:outline-[#0055CC]'
                    : 'border border-slate-200 bg-white text-[#64748B] hover:border-[#0055CC]/35 hover:text-[#0A1931] focus-visible:outline-[#0055CC]'
              )}
            >
              {score}
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          'mt-2 flex items-center justify-between text-[10px]',
          inverted ? 'text-blue-100/80' : 'text-[#64748B]'
        )}
      >
        <span>Sangat Tidak Setuju</span>
        <span
          className={cn(
            'font-semibold',
            inverted ? 'text-white' : 'text-[#0055CC]'
          )}
        >
          Sangat Setuju
        </span>
      </div>
    </div>
  );
}

function InterestToggleMiniPreview({ inverted = false }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'mt-5 rounded-xl border p-3 sm:p-3.5',
        inverted
          ? 'border-white/15 bg-white/10 backdrop-blur-sm'
          : 'border-slate-200/70 bg-[#FAFAFC]'
      )}
    >
      <p
        className={cn(
          'text-[11px] font-medium',
          inverted ? 'text-blue-100/85' : 'text-[#64748B]'
        )}
      >
        Pratinjau Pilihan Cepat
      </p>
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <div
          className={cn(
            'inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold',
            inverted
              ? 'border-white bg-white text-[#0055CC]'
              : 'border-[#0055CC]/25 bg-[#EBF3FF]/70 text-[#0055CC]'
          )}
        >
          <ThumbsUp className="size-3.5" />
          Suka
        </div>
        <div
          className={cn(
            'inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold',
            inverted
              ? 'border-white/20 bg-white/10 text-white'
              : 'border-slate-200 bg-white text-[#64748B]'
          )}
        >
          <ThumbsDown className="size-3.5" />
          Tidak Suka
        </div>
      </div>
    </div>
  );
}

function ActiveAssessmentCard({ step, onStartStep }) {
  const metaIcons = [ListChecks, SlidersHorizontal, Clock];

  return (
    <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0055CC] via-[#0044AA] to-[#0A1931] p-6 text-white shadow-xl shadow-blue-950/15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-52 rounded-full bg-[#0070F3]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 size-48 rounded-full bg-[#0070F3]/20 blur-3xl"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wide text-[#0055CC]">
            {step.badgeLabel}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-emerald-400"
            />
            {step.statusLabel}
          </span>
        </div>

        <h2 className="mt-4 text-xl font-bold tracking-tight text-white">
          {step.title}
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {step.metaItems.map((meta, idx) => {
            const Icon = metaIcons[idx] || ListChecks;
            return (
              <span
                key={meta}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-blue-50"
              >
                <Icon className="size-3.5 text-blue-200" />
                {meta}
              </span>
            );
          })}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-blue-50/90">
          {step.description}
        </p>

        <div className="mt-auto">
          {step.previewType === 'likert' && <LikertScaleMiniPreview inverted />}
          {step.previewType === 'interest-toggle' && (
            <InterestToggleMiniPreview inverted />
          )}

          <button
            type="button"
            onClick={() => onStartStep(step)}
            className="group mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#0A1931] shadow-sm transition-all duration-150 hover:bg-[#EBF3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{step.ctaLabel}</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}

function SecondaryAssessmentCard({ step, onStartStep }) {
  const isLocked = step.status === 'locked';
  const isCompleted = step.status === 'completed';

  return (
    <article
      className={cn(
        'flex h-full flex-col justify-between rounded-2xl border bg-white p-6 shadow-2xs transition-all',
        isCompleted
          ? 'border-emerald-200/90'
          : isLocked
            ? 'border-slate-200/80 opacity-85'
            : 'border-slate-200/80 hover:border-[#0055CC]/30 hover:shadow-md hover:shadow-slate-900/5'
      )}
    >
      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
              isCompleted
                ? 'bg-emerald-50 text-emerald-700'
                : isLocked
                  ? 'bg-slate-100 text-[#64748B]'
                  : 'bg-[#EBF3FF] text-[#0055CC]'
            )}
          >
            {step.badgeLabel}
          </span>

          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              Selesai
            </span>
          ) : isLocked ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-[#FAFAFC] px-3 py-1 text-xs font-medium text-[#64748B]">
              <Lock className="size-3.5 text-[#64748B]" />
              {step.statusLabel}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-emerald-500"
              />
              {step.statusLabel}
            </span>
          )}
        </div>

        <h2 className="mt-4 text-xl font-bold tracking-tight text-[#0A1931]">
          {step.title}
        </h2>

        <p className="mt-1.5 text-xs font-medium text-[#64748B]">
          {step.metaSummary}
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
          {step.description}
        </p>

        <div className="mt-auto">
          {step.previewType === 'likert' && (
            <LikertScaleMiniPreview inverted={false} />
          )}
          {step.previewType === 'interest-toggle' && (
            <InterestToggleMiniPreview inverted={false} />
          )}

          {isLocked ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-5 inline-flex h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-slate-100 px-4 text-sm font-semibold text-slate-400"
            >
              <Lock className="size-3.5 shrink-0" />
              <span>{step.ctaLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onStartStep(step)}
              className={cn(
                'group mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]',
                isCompleted
                  ? 'border border-slate-200 bg-white text-[#0A1931] hover:border-[#0055CC]/35 hover:bg-[#EBF3FF]/50 hover:text-[#0055CC]'
                  : 'bg-[#0055CC] text-white shadow-xs hover:bg-[#003F99]'
              )}
            >
              <span>{isCompleted ? 'Tinjau Ulang Tahap' : step.ctaLabel}</span>
              <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function AssessmentRoadmap({ assessmentSteps, onStartStep, submitted, released }) {
  const twoSteps = assessmentSteps.slice(0, 2);
  const allCompleted =
    twoSteps.length === 2 &&
    twoSteps.every((step) => step.status === 'completed');

  return (
    <section aria-label="Peta perjalanan tes" className="lg:col-span-8">
      <TwoStageProgressStepper steps={twoSteps} />

      {allCompleted && <AllStagesCompletedBanner submitted={submitted} released={released} />}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {twoSteps.map((step) =>
          step.status === 'active' ? (
            <ActiveAssessmentCard
              key={step.id}
              step={step}
              onStartStep={onStartStep}
            />
          ) : (
            <SecondaryAssessmentCard
              key={step.id}
              step={step}
              onStartStep={onStartStep}
            />
          )
        )}
      </div>
    </section>
  );
}
