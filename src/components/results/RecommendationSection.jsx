import { BookOpenCheck } from 'lucide-react';

const SECTION_HEADING = /^Rekomendasi Jurusan\s*:\s*$/i;
const NUMBERED_LINE = /^\d+[.)](?!\d)/;
const MAJOR_LINE =
  /^(\d+)\.\s+([^:]+?)\s*\(\s*(saintek|soshum)\s*\)\s*(?::.*)?$/i;
const EMOJI =
  /[#*\d]\uFE0F?\u20E3|[\p{Emoji_Presentation}\p{Extended_Pictographic}][\uFE0E\uFE0F\u200D\u{E0020}-\u{E007F}]*/gu;

function formatRecommendationText(text) {
  return text
    .replace(EMOJI, '')
    .replace(/\bAI\b/g, 'kecerdasan buatan')
    .replace(/([!?])\.(?=\s|$)/g, '$1')
    .trim();
}

function parseRecommendations(text) {
  const lines = text.split(/\r?\n/).map((line) => line.trim());
  const headingIndex = lines.findIndex((line) => SECTION_HEADING.test(line));
  const listIndex =
    headingIndex === -1
      ? lines.findIndex((line) => NUMBERED_LINE.test(line))
      : lines.findIndex((line, index) => index > headingIndex && line);

  if (listIndex === -1 || !NUMBERED_LINE.test(lines[listIndex])) return null;

  const majors = [];

  for (const line of lines.slice(listIndex)) {
    if (!NUMBERED_LINE.test(line)) continue;

    const match = line.match(MAJOR_LINE);
    if (!match) return null;

    const [, rank, name, rawField] = match;
    const major = formatRecommendationText(name)
      .toLowerCase()
      .replace(/(^|[\s(/-])\p{L}/gu, (letter) => letter.toUpperCase());
    if (!major) return null;

    majors.push({
      rank,
      major,
      field: rawField.toLowerCase() === 'saintek' ? 'Saintek' : 'Soshum',
    });
  }

  return {
    introduction: formatRecommendationText(
      lines.slice(0, headingIndex === -1 ? listIndex : headingIndex).join('\n')
    ),
    majors,
  };
}

export default function RecommendationSection({ text }) {
  const recommendationText = typeof text === 'string' ? text.trim() : '';
  const parsed = parseRecommendations(recommendationText);
  const narrative = parsed
    ? parsed.introduction
    : formatRecommendationText(recommendationText);

  return (
    <section
      aria-labelledby="recommendation-title"
      className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-8"
    >
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#EBF3FF] text-[#0055CC]">
          <BookOpenCheck className="size-5" aria-hidden="true" />
        </span>
        <h2
          id="recommendation-title"
          className="text-lg font-bold tracking-tight text-[#0A1931] sm:text-xl"
        >
          Rekomendasi Jurusan &amp; Arahan Konsultan
        </h2>
      </div>

      {narrative && (
        <p className="mt-5 text-sm leading-relaxed wrap-anywhere whitespace-pre-line text-[#0A1931] sm:text-[15px]">
          {narrative}
        </p>
      )}

      {parsed && (
        <ol className="mt-4 flex list-none flex-col gap-3" role="list">
          {parsed.majors.map(({ rank, major, field }, index) => (
            <li
              key={`${rank}-${major}-${index}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-3.5 transition-colors hover:border-blue-200 sm:px-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0055CC] text-sm font-bold text-white">
                  {rank}
                </span>
                <span className="text-sm leading-snug font-bold wrap-anywhere text-[#0A1931] sm:text-base">
                  {major}
                </span>
              </div>
              <span className="shrink-0 rounded-full border border-blue-200/60 bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC]">
                {field}
              </span>
            </li>
          ))}
        </ol>
      )}

      {!parsed && !narrative && (
        <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
          Belum ada narasi rekomendasi tambahan dari konsultan pada laporan ini.
        </p>
      )}
    </section>
  );
}
