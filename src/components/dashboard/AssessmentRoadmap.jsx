'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Flag,
  Layers,
  ListChecks,
  Lock,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const LIKERT_SCALE = [1, 2, 3, 4, 5];

function StepperNode({ step, isLast }) {
  const isActive = step.status === 'active';
  const isCompleted = step.status === 'completed';
  const isAvailable = step.status === 'available';

  return (
    <div
      aria-hidden="true"
      className="relative hidden w-9 shrink-0 flex-col items-center sm:flex"
    >
      <div
        className={cn(
          'relative z-10 mt-6 flex size-9 items-center justify-center rounded-full text-xs font-bold transition-all',
          isActive &&
            'bg-[#0055CC] text-white shadow-md ring-4 shadow-[#0055CC]/25 ring-[#EBF3FF]',
          isCompleted && 'bg-emerald-500 text-white ring-4 ring-emerald-50',
          isAvailable &&
            'border border-[#0055CC]/30 bg-[#EBF3FF] text-[#0055CC] shadow-2xs',
          !isActive &&
            !isCompleted &&
            !isAvailable &&
            'border border-slate-200/90 bg-white text-[#64748B] shadow-2xs'
        )}
      >
        {isCompleted ? (
          <Check className="size-4 stroke-[2.5]" />
        ) : isActive || isAvailable ? (
          <span>{step.stepNumber}</span>
        ) : step.stepNumber === 3 ? (
          <Flag className="size-3.5" />
        ) : (
          <Lock className="size-3.5" />
        )}
      </div>

      {!isLast && (
        <div
          className={cn(
            'mt-2 w-px flex-1',
            isActive || isCompleted || isAvailable
              ? 'bg-gradient-to-b from-[#0055CC]/40 to-slate-200'
              : 'border-l border-dashed border-slate-200'
          )}
        />
      )}
    </div>
  );
}

function LikertScaleMiniPreview() {
  const [selectedScore, setSelectedScore] = useState(5);

  return (
    <div className="mt-5 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm sm:p-4">
      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-blue-100/85">
        <span>Contoh Skala 1–5</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white">
          Pilihan: {selectedScore}
        </span>
      </div>

      <div
        role="group"
        aria-label="Ilustrasi skala penilaian 1 sampai 5"
        className="mt-3 grid grid-cols-5 gap-2"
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
                'flex h-10 cursor-pointer items-center justify-center rounded-xl text-sm font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
                isHighlighted
                  ? 'bg-white text-[#0055CC] shadow-sm'
                  : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
              )}
            >
              {score}
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 flex items-center justify-between text-[11px] text-blue-100/80">
        <span>Sangat Tidak Setuju</span>
        <span className="font-semibold text-white">Sangat Setuju</span>
      </div>
    </div>
  );
}

function ActiveAssessmentCard({ step, onStartStep }) {
  const metaIcons = [ListChecks, Layers, Clock];

  return (
    <article className="relative flex-1 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0055CC] via-[#0044AA] to-[#0A1931] p-6 text-white shadow-xl shadow-blue-950/15 sm:p-7">
      {/* Subtle glow di sudut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-60 rounded-full bg-[#0070F3]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 size-52 rounded-full bg-[#0070F3]/20 blur-3xl"
      />

      <div className="relative z-10">
        {/* Header kartu */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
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

        {/* Judul & Metadata Pills */}
        <h2 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
          {step.title}
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {step.metaItems.map((meta, idx) => {
            const Icon = metaIcons[idx] || ListChecks;
            return (
              <span
                key={meta}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-50"
              >
                <Icon className="size-3.5 text-blue-200" />
                {meta}
              </span>
            );
          })}
        </div>

        {/* Deskripsi */}
        <p className="mt-3.5 text-sm leading-relaxed text-blue-50/90 sm:text-[15px]">
          {step.description}
        </p>

        {/* Mini Preview Skala 1-5 */}
        <LikertScaleMiniPreview />

        {/* Tombol CTA Utama */}
        <button
          type="button"
          onClick={() => onStartStep(step)}
          className="group mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#0A1931] shadow-sm transition-all duration-150 hover:bg-[#EBF3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:text-[15px]"
        >
          <span>{step.ctaLabel}</span>
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  );
}

function SecondaryAssessmentCard({ step, onStartStep }) {
  const isFinalStage = step.stepNumber === 3;
  const isLocked = step.status === 'locked';

  return (
    <article
      className={cn(
        'flex-1 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all sm:p-6',
        isLocked
          ? 'opacity-85'
          : 'hover:border-[#0055CC]/30 hover:shadow-md hover:shadow-slate-900/5'
      )}
    >
      {/* Header kartu */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
            isLocked
              ? 'bg-slate-100 text-[#64748B]'
              : 'bg-[#EBF3FF] text-[#0055CC]'
          )}
        >
          {step.badgeLabel}
        </span>

        {isLocked ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-[#FAFAFC] px-3 py-1 text-xs font-medium text-[#64748B]">
            {isFinalStage ? (
              <Flag className="size-3.5 text-[#0055CC]" />
            ) : (
              <Lock className="size-3.5 text-[#64748B]" />
            )}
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

      {/* Judul & Metadata */}
      <h2 className="mt-3.5 text-lg font-bold tracking-tight text-[#0A1931]">
        {step.title}
      </h2>

      <p className="mt-1 text-xs font-medium text-[#64748B]">
        {step.metaSummary}
      </p>

      {/* Deskripsi */}
      <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
        {step.description}
      </p>

      {/* Preview khusus Tahap 2: Suka & Tidak Suka */}
      {step.previewType === 'interest-toggle' && (
        <div
          aria-hidden="true"
          className="mt-4 rounded-xl border border-slate-200/70 bg-[#FAFAFC] p-3"
        >
          <p className="text-[11px] font-medium text-[#64748B]">
            Pratinjau Pilihan Cepat
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <div className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#0055CC]/25 bg-[#EBF3FF]/70 px-3 text-xs font-semibold text-[#0055CC]">
              <ThumbsUp className="size-3.5" />
              Suka
            </div>
            <div className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#64748B]">
              <ThumbsDown className="size-3.5" />
              Tidak Suka
            </div>
          </div>
        </div>
      )}

      {/* Kotak info kecil khusus Tahap 3: Sanedu AI Engine & Hasil Instan */}
      {step.previewType === 'ai-engine' && (
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-200/70 bg-[#FAFAFC] p-3">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF3FF] text-[#0055CC]">
            <Sparkles className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#0A1931]">
              {step.aiNoticeTitle}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
              {step.aiNoticeDescription}
            </p>
          </div>
        </div>
      )}

      {/* Tombol CTA (Aktif jika tersedia, Disabled jika terkunci) */}
      {isLocked ? (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="mt-4 inline-flex h-10 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-slate-100 px-4 text-xs font-semibold text-slate-400 sm:text-sm"
        >
          <Lock className="size-3.5 shrink-0" />
          <span>{step.ctaLabel}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onStartStep(step)}
          className="group mt-4 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0055CC] px-4 text-xs font-semibold text-white shadow-xs transition-all duration-150 hover:bg-[#003F99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:text-sm"
        >
          <span>{step.ctaLabel}</span>
          <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      )}
    </article>
  );
}

export default function AssessmentRoadmap({ assessmentSteps, onStartStep }) {
  return (
    <section aria-label="Peta perjalanan tes" className="lg:col-span-8">
      <div className="flex flex-col gap-5">
        {assessmentSteps.map((step, index) => {
          const isLast = index === assessmentSteps.length - 1;
          const isActive = step.status === 'active';

          return (
            <div key={step.id} className="flex gap-4">
              <StepperNode step={step} isLast={isLast} />

              {isActive ? (
                <ActiveAssessmentCard step={step} onStartStep={onStartStep} />
              ) : (
                <SecondaryAssessmentCard
                  step={step}
                  onStartStep={onStartStep}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
