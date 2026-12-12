/**
 * Formatter dan helper domain untuk Dashboard Konsultan Sanedu (API v0.2)
 */

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
});

const LONG_DATE_TIME_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Jakarta',
});

export function formatShortDate(isoString) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '-';
  return SHORT_DATE_FORMATTER.format(date);
}

export function formatDateTime(isoString) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '-';
  return `${LONG_DATE_TIME_FORMATTER.format(date)} WIB`;
}

export function getInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function computeScorePercentage(score, maxScore) {
  if (!maxScore || maxScore <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((score / maxScore) * 100)));
}

/**
 * Menyusun draf teks akhir (final_text) dari ai.draft agar konsultan
 * bisa langsung menyunting kalimat interpretasi & rekomendasi jurusan.
 */
export function buildFinalTextFromDraft(draft) {
  if (!draft) return '';
  const sections = [];

  if (draft.interpretation) {
    sections.push(draft.interpretation.trim());
  }

  if (Array.isArray(draft.recommendations) && draft.recommendations.length > 0) {
    const recLines = draft.recommendations
      .slice()
      .sort((a, b) => a.rank - b.rank)
      .map(
        (item) =>
          `${item.rank}. ${item.major} (${item.field}): ${item.reason}`
      );
    sections.push(`Rekomendasi Jurusan:\n${recLines.join('\n')}`);
  }

  return sections.join('\n\n').slice(0, 4000);
}

export const SESSION_STATUS_META = {
  in_progress: {
    label: 'Berjalan',
    className: 'bg-amber-50 text-amber-700 border-amber-200/80',
  },
  scored: {
    label: 'Selesai Dinilai',
    className: 'bg-[#EBF3FF] text-[#0055CC] border-[#0055CC]/20',
  },
  reviewed: {
    label: 'Sudah Ditinjau',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
};

export const AI_STATUS_META = {
  ready: {
    label: 'AI Siap',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  },
  pending: {
    label: 'AI Memproses',
    className: 'bg-amber-50 text-amber-700 border-amber-200/70',
  },
  failed: {
    label: 'AI Gagal',
    className: 'bg-rose-50 text-rose-700 border-rose-200/70',
  },
  none: {
    label: 'Belum AI',
    className: 'bg-slate-100 text-[#64748B] border-slate-200/70',
  },
};

export const REVIEW_STATUS_META = {
  none: {
    label: 'Belum Direview',
    className: 'bg-slate-100 text-[#64748B] border-slate-200/80',
  },
  approved: {
    label: 'Disetujui',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
  edited: {
    label: 'Disunting',
    className: 'bg-[#EBF3FF] text-[#0055CC] border-[#0055CC]/20',
  },
  rejected: {
    label: 'Ditolak',
    className: 'bg-rose-50 text-rose-700 border-rose-200/80',
  },
};
