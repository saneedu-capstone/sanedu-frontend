import { RotateCcw, X } from 'lucide-react';
import {
  EVALUATION_STEPS,
  LANGUAGE_CLICKABLE_TOKENS,
  LANGUAGE_PARAGRAPH_SEGMENTS,
} from '@/data/evaluationQuestions';
import { cn } from '@/lib/utils';

const FIELD_INPUT_CLASS =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0A1931] placeholder:text-slate-400 transition-colors focus:border-[#0055CC] focus:outline-none focus:ring-3 focus:ring-[#0055CC]/15 sm:text-base';

const FIELD_TEXTAREA_CLASS =
  'w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-[#0A1931] placeholder:text-slate-400 transition-colors focus:border-[#0055CC] focus:outline-none focus:ring-3 focus:ring-[#0055CC]/15 sm:text-base';

function CardHeaderRow({ stepMeta }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="inline-flex items-center rounded-full bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC]">
        {stepMeta.badgeLabel}
      </span>
      {stepMeta.helperNote && (
        <span className="text-xs font-medium text-[#64748B]">
          {stepMeta.helperNote}
        </span>
      )}
    </div>
  );
}

function QuestionOneCard({ value, onChange }) {
  const stepMeta = EVALUATION_STEPS[0];

  return (
    <section
      aria-labelledby="eval-q1-heading"
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8"
    >
      <CardHeaderRow stepMeta={stepMeta} />

      <div className="mt-5">
        {/* Kotak Persamaan Pecahan Vertikal */}
        <div className="my-4 rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-5 text-center">
          <div
            aria-label="Persamaan: dua a per empat ditambah tiga sama dengan enam"
            className="inline-flex items-center justify-center gap-3 text-2xl font-bold text-[#0A1931] sm:gap-4 sm:text-3xl"
          >
            <span className="inline-flex flex-col items-center leading-none">
              <span className="px-2 pb-1.5">2a</span>
              <span className="h-[2.5px] w-full rounded-full bg-[#0A1931]" />
              <span className="px-2 pt-1.5">4</span>
            </span>
            <span>+</span>
            <span>3</span>
            <span>=</span>
            <span>6</span>
          </div>
        </div>

        <h1
          id="eval-q1-heading"
          className="text-lg font-bold tracking-tight text-[#0A1931] sm:text-xl"
        >
          Maka, berapakah nilai 4a?
        </h1>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="q1-final-answer"
            className="mb-1.5 block text-sm font-semibold text-[#0A1931]"
          >
            Hasil Akhir
          </label>
          <input
            id="q1-final-answer"
            type="text"
            value={value.finalAnswer}
            onChange={(event) =>
              onChange({ ...value, finalAnswer: event.target.value })
            }
            placeholder="Contoh: 4a = ..."
            className={FIELD_INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="q1-steps"
            className="mb-1.5 block text-sm font-semibold text-[#0A1931]"
          >
            Langkah / Cara Pengerjaan
          </label>
          <textarea
            id="q1-steps"
            rows={4}
            value={value.steps}
            onChange={(event) =>
              onChange({ ...value, steps: event.target.value })
            }
            placeholder="Tuliskan cara atau langkah hitungmu di sini..."
            className={FIELD_TEXTAREA_CLASS}
          />
        </div>
      </div>
    </section>
  );
}

function QuestionTwoCard({ value, onChange }) {
  const stepMeta = EVALUATION_STEPS[1];

  return (
    <section
      aria-labelledby="eval-q2-heading"
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8"
    >
      <CardHeaderRow stepMeta={stepMeta} />

      <h1
        id="eval-q2-heading"
        className="mt-5 text-base leading-relaxed font-semibold text-[#0A1931] sm:text-lg"
      >
        Sebuah sepeda melaju dari Kota A ke Kota B yang jaraknya 2 km dengan
        kecepatan 1 km/jam. Jika sepeda tersebut berangkat pada pukul 10 pagi,
        maka akan sampai pada pukul berapa?
      </h1>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="q2-arrival-time"
            className="mb-1.5 block text-sm font-semibold text-[#0A1931]"
          >
            Waktu Sampai
          </label>
          <input
            id="q2-arrival-time"
            type="text"
            value={value.arrivalTime}
            onChange={(event) =>
              onChange({ ...value, arrivalTime: event.target.value })
            }
            placeholder="Contoh: Pukul ..."
            className={FIELD_INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="q2-steps"
            className="mb-1.5 block text-sm font-semibold text-[#0A1931]"
          >
            Langkah / Cara Pengerjaan
          </label>
          <textarea
            id="q2-steps"
            rows={4}
            value={value.steps}
            onChange={(event) =>
              onChange({ ...value, steps: event.target.value })
            }
            placeholder="Tuliskan alasan atau cara hitungmu di sini..."
            className={FIELD_TEXTAREA_CLASS}
          />
        </div>
      </div>
    </section>
  );
}

function QuestionThreeCard({ value, onToggleToken, onResetTokens }) {
  const stepMeta = EVALUATION_STEPS[2];
  const selectedIds = value.selectedTokenIds || [];
  const selectedTokens = LANGUAGE_CLICKABLE_TOKENS.filter((token) =>
    selectedIds.includes(token.id)
  );

  return (
    <section
      aria-labelledby="eval-q3-heading"
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8"
    >
      <CardHeaderRow stepMeta={stepMeta} />

      <p
        id="eval-q3-heading"
        className="mt-5 text-sm leading-relaxed text-[#64748B] sm:text-base"
      >
        Dari kata yang bercetak tebal pada teks di bawah ini,{' '}
        <strong className="font-semibold text-[#0A1931]">klik</strong> kata yang
        menurutmu salah penulisan/penggunaannya. Kosongkan jika kamu tidak tahu.
      </p>

      {/* Paragraf Interaktif */}
      <div className="my-5 rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-5">
        <p className="text-base leading-loose text-[#0A1931] md:text-lg">
          {LANGUAGE_PARAGRAPH_SEGMENTS.map((segment, index) => {
            if (segment.type === 'text') {
              return <span key={`text-${index}`}>{segment.text}</span>;
            }

            const isSelected = selectedIds.includes(segment.id);
            return (
              <button
                key={segment.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Pilih kata ${segment.word} (${segment.contextHint})`}
                onClick={() => onToggleToken(segment.id)}
                className={cn(
                  'mx-0.5 inline-flex cursor-pointer items-center rounded-full border px-2 py-0.5 align-baseline leading-snug font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]',
                  isSelected
                    ? 'border-[#0055CC] bg-[#0055CC] text-white shadow-xs hover:bg-[#003F99]'
                    : 'border-[#0055CC]/25 bg-white text-[#0A1931] hover:border-[#0055CC] hover:bg-[#EBF3FF]'
                )}
              >
                {segment.word}
              </button>
            );
          })}
        </p>
      </div>

      {/* Ringkasan Pilihan Kata */}
      <div className="rounded-xl border border-slate-100 bg-[#FAFAFC] p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0A1931]">
            Kata yang dipilih ({selectedTokens.length})
          </span>

          {selectedTokens.length > 0 && (
            <button
              type="button"
              onClick={onResetTokens}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#64748B] transition-colors hover:bg-white hover:text-[#0055CC]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Reset Pilihan</span>
            </button>
          )}
        </div>

        {selectedTokens.length === 0 ? (
          <p className="mt-2 text-xs text-[#64748B]">
            Belum ada kata yang dipilih
          </p>
        ) : (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {selectedTokens.map((token) => (
              <button
                key={token.id}
                type="button"
                title={`Klik untuk menghapus "${token.word}" (${token.contextHint})`}
                onClick={() => onToggleToken(token.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC] transition-colors hover:bg-[#DCEAFE]"
              >
                <span>{token.word}</span>
                <X className="size-3" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function QuestionFourCard({ value, onChange }) {
  const stepMeta = EVALUATION_STEPS[3];
  const wordCount = value.essay.trim()
    ? value.essay.trim().split(/\s+/).length
    : 0;

  return (
    <section
      aria-labelledby="eval-q4-heading"
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8"
    >
      <CardHeaderRow stepMeta={stepMeta} />

      <div className="my-4 rounded-2xl border border-[#0055CC]/20 bg-[#EBF3FF]/60 px-6 py-4 text-center">
        <p className="text-2xl font-bold tracking-tight text-[#0055CC] md:text-3xl">
          Meja
        </p>
      </div>

      <h1
        id="eval-q4-heading"
        className="text-base font-bold text-[#0A1931] sm:text-lg"
      >
        Tuliskan sebuah paragraf bebas tentang kata di atas.
      </h1>

      <div className="mt-4">
        <label htmlFor="q4-essay" className="sr-only">
          Paragraf bebas tentang kata Meja
        </label>
        <textarea
          id="q4-essay"
          rows={6}
          value={value.essay}
          onChange={(event) =>
            onChange({ ...value, essay: event.target.value })
          }
          placeholder="Ceritakan apa saja yang terlintas di pikiranmu tentang meja..."
          className={FIELD_TEXTAREA_CLASS}
        />
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>Tulis santai saja, tidak ada batasan panjang kata.</span>
          <span className="font-medium tabular-nums">{wordCount} kata</span>
        </div>
      </div>
    </section>
  );
}

export default function EvaluationQuestionCards({
  currentStep,
  answers,
  onUpdateQ1,
  onUpdateQ2,
  onToggleQ3Token,
  onResetQ3Tokens,
  onUpdateQ4,
}) {
  switch (currentStep) {
    case 1:
      return <QuestionOneCard value={answers.q1} onChange={onUpdateQ1} />;
    case 2:
      return <QuestionTwoCard value={answers.q2} onChange={onUpdateQ2} />;
    case 3:
      return (
        <QuestionThreeCard
          value={answers.q3}
          onToggleToken={onToggleQ3Token}
          onResetTokens={onResetQ3Tokens}
        />
      );
    case 4:
      return <QuestionFourCard value={answers.q4} onChange={onUpdateQ4} />;
    default:
      return <QuestionOneCard value={answers.q1} onChange={onUpdateQ1} />;
  }
}
