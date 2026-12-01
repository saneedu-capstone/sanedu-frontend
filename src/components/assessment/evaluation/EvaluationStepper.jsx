import { Check } from 'lucide-react';
import {
  EVALUATION_STEPS,
  isEvaluationQuestionFilled,
} from '@/data/evaluationQuestions';
import { cn } from '@/lib/utils';

export default function EvaluationStepper({
  currentStep,
  answers,
  onSelectStep,
}) {
  return (
    <nav
      aria-label="Navigasi nomor soal evaluasi"
      className="grid grid-cols-4 gap-2"
    >
      {EVALUATION_STEPS.map((step) => {
        const isActive = currentStep === step.number;
        const isFilled = isEvaluationQuestionFilled(step.number, answers);

        return (
          <button
            key={step.number}
            type="button"
            aria-current={isActive ? 'step' : undefined}
            aria-label={`Soal ${step.number}: ${step.shortTitle}${isFilled ? ', sudah diisi' : ''}`}
            onClick={() => onSelectStep(step.number)}
            className={cn(
              'flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] md:px-3',
              isActive
                ? 'border-[#0055CC] bg-[#0055CC] text-white shadow-sm shadow-blue-600/20'
                : isFilled
                  ? 'border-[#0055CC]/25 bg-[#EBF3FF] text-[#0055CC] hover:border-[#0055CC]/50'
                  : 'border-slate-200 bg-white text-[#64748B] hover:border-[#0055CC]/40 hover:text-[#0A1931]'
            )}
          >
            {isFilled && (
              <Check
                aria-hidden="true"
                className={cn(
                  'size-3.5 shrink-0 stroke-[2.75]',
                  isActive ? 'text-white' : 'text-[#0055CC]'
                )}
              />
            )}

            {/* Mobile: angka ringkas; Desktop: nomor + judul pendek */}
            <span className="tabular-nums md:hidden">{step.number}</span>
            <span className="hidden truncate md:inline">
              {step.number}. {step.shortTitle}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
