'use client';

import Link from 'next/link';
import StudentData from '@/components/dashboard/StudentData';
import { getStudentResult } from '@/lib/studentApi';
import AnalysisReportView from './AnalysisReportView';

const RIASEC = ['R', 'I', 'A', 'S', 'E', 'C'];
const releaseDateFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long',
  timeZone: 'Asia/Jakarta',
});

function asPercentage(score) {
  return Math.round((score.score / score.max_score) * 100);
}

function buildReport(result) {
  const interests = result.scores.filter((score) => score.domain === 'interest');
  const topInterests = interests.filter((score) => score.is_top);
  const talent = result.scores.filter((score) => score.domain === 'talent');

  return {
    reportMeta: {
      id: result.participant.participant_code,
      releasedAt: releaseDateFormat.format(new Date(result.released_at)),
    },
    studentProfile: { name: result.participant.full_name },
    hollandSummary: {
      code: RIASEC.filter((code) => topInterests.some((score) => score.category === code)).join(''),
      title: 'Laporan Minat & Bakat',
      summary: 'Skor asesmen berdasarkan jawaban Tes Bakat dan Tes Minat.',
      keyStrengths: talent.filter((score) => score.is_top).map((score) => ({
        id: score.category,
        label: score.name,
        tag: `${asPercentage(score)}%`,
      })),
    },
    riasecDimensions: RIASEC.flatMap((code, index) => {
      const score = interests.find((item) => item.category === code);
      if (!score) return [];
      return [{
        code,
        name: score.name,
        score: asPercentage(score),
        angleDeg: -90 + index * 60,
        statusLabel: score.is_top ? 'Dimensi Dominan' : 'Dimensi Minat',
        subtitle: `Skor ${score.score} dari ${score.max_score}`,
      }];
    }),
    talentProfile: talent.map((score) => ({
      id: score.category,
      label: score.name,
      score: asPercentage(score),
    })),
    recommendationText: result.recommendation?.text,
  };
}

const RESULT_LOADING_MESSAGES = [
  'Menyiapkan tampilan laporan analisis...',
  'Menyelaraskan data profil dan progres tesmu...',
  'Memuat instrumen pemetaan bakat dan minat RIASEC...',
];

export default function StudentResult() {
  return (
    <StudentData
      load={getStudentResult}
      loadingTitle="Menyiapkan Laporan Hasil Analisis"
      loadingMessages={RESULT_LOADING_MESSAGES}
    >
      {(result) => result?.released ? (
        <AnalysisReportView report={buildReport(result)} />
      ) : (
        <main className="grid min-h-screen place-items-center bg-[#FAFAFC] px-4">
          <section className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <h1 className="text-lg font-bold text-[#0A1931]">Hasil belum dirilis</h1>
            <p className="mt-2 text-sm text-[#64748B]">
              {result ? 'Laporan tersedia setelah asesmen dikirim dan konsultan merilis hasil.' : 'Kamu belum memiliki sesi asesmen.'}
            </p>
            <Link href="/siswa/dashboard" className="mt-4 inline-block text-sm font-semibold text-[#0055CC]">
              Kembali ke Dashboard
            </Link>
          </section>
        </main>
      )}
    </StudentData>
  );
}
