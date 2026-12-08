'use client';

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Briefcase,
  GraduationCap,
  Sparkles,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const RECOMMENDATION_TABS = [
  { id: 'jurusan', label: 'Jurusan Kuliah' },
  { id: 'karier', label: 'Prospek Karier' },
];

function RecommendationDetailModal({
  item,
  activeTab,
  hollandCode,
  isBookmarked,
  onToggleBookmark,
  onClose,
}) {
  if (!item) return null;

  const isCareerTab = activeTab === 'karier';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recommendation-detail-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0A1931]/40 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-slate-200/80 bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC] tabular-nums">
              {item.matchScore}% Cocok
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#64748B]">
              {isCareerTab ? 'Prospek Karier' : 'Jurusan Kuliah'} • Peringkat #
              {item.rank}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail rekomendasi"
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Judul & Ringkasan */}
        <h3
          id="recommendation-detail-title"
          className="mt-4 text-xl font-extrabold tracking-tight text-[#0A1931] sm:text-2xl"
        >
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          {item.shortDescription}
        </p>

        {/* Alasan Kecocokan dengan Profil IA */}
        <div className="mt-5 rounded-2xl border border-[#0055CC]/15 bg-[#EBF3FF]/60 p-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#0055CC] uppercase">
            <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Mengapa Cocok dengan Profil {hollandCode}</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#0A1931]">
            {item.matchReason}
          </p>
        </div>

        {/* Mata Kuliah Inti / Kompetensi Kunci */}
        <div className="mt-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0A1931]">
            <BookOpen className="size-4 text-[#0055CC]" aria-hidden="true" />
            <h4>
              {isCareerTab ? 'Kompetensi & Materi Kunci' : 'Mata Kuliah Inti'}
            </h4>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {item.coreCourses.map((course) => (
              <span
                key={course}
                className="rounded-xl border border-slate-200/80 bg-[#FAFAFC] px-3 py-1.5 text-xs font-medium text-[#0A1931]"
              >
                {course}
              </span>
            ))}
          </div>
        </div>

        {/* Rekomendasi Kampus & Contoh Karier */}
        <div className="mt-5 grid grid-cols-1 gap-5 border-t border-slate-200/80 pt-5 sm:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A1931]">
              <GraduationCap
                className="size-4 text-[#0055CC]"
                aria-hidden="true"
              />
              <h4>
                {isCareerTab
                  ? 'Jalur Studi Pendukung'
                  : 'Contoh Kampus Rekomendasi'}
              </h4>
            </div>
            <ul className="mt-2.5 space-y-2">
              {item.recommendedCampuses.map((campus) => (
                <li
                  key={campus.name}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#FAFAFC] px-3 py-2 text-xs"
                >
                  <span className="font-medium text-[#0A1931]">
                    {campus.name}
                  </span>
                  <span className="shrink-0 rounded-md bg-[#EBF3FF] px-2 py-0.5 text-[10px] font-semibold text-[#0055CC]">
                    {campus.type}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A1931]">
              <Briefcase className="size-4 text-[#0055CC]" aria-hidden="true" />
              <h4>
                {isCareerTab
                  ? 'Jenjang Karier Terkait'
                  : 'Contoh Karier Lulusan'}
              </h4>
            </div>
            <ul className="mt-2.5 space-y-2">
              {item.graduateCareers.map((career) => (
                <li
                  key={career}
                  className="rounded-xl border border-slate-200/80 bg-[#FAFAFC] px-3 py-2 text-xs font-medium text-[#0A1931]"
                >
                  {career}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Modal */}
        <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-slate-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            aria-pressed={isBookmarked}
            onClick={() => onToggleBookmark(item.id)}
            className={cn(
              'inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]',
              isBookmarked
                ? 'border-[#0055CC]/25 bg-[#EBF3FF] text-[#0055CC]'
                : 'border-slate-200/80 bg-white text-[#0A1931] hover:border-[#0055CC]/40 hover:bg-[#EBF3FF]/50'
            )}
          >
            <Bookmark
              className={cn('size-4', isBookmarked && 'fill-current')}
              aria-hidden="true"
            />
            <span>
              {isBookmarked ? 'Tersimpan di Favorit' : 'Simpan Pilihan'}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#0055CC] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#003F99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
          >
            Tutup Detail
          </button>
        </div>
      </div>
    </div>
  );
}

export default function RecommendationsSection({
  hollandCode,
  majorRecommendations,
  careerRecommendations,
}) {
  const [activeTab, setActiveTab] = useState('jurusan');
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedItem]);

  const items =
    activeTab === 'jurusan' ? majorRecommendations : careerRecommendations;

  const toggleBookmark = (itemId) => {
    setBookmarkedIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleCardKeyDown = (event, item) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedItem(item);
    }
  };

  return (
    <section
      aria-labelledby="recommendations-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      {/* Header Section */}
      <div className="mt-10 mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#0055CC] uppercase">
            ARAH MASA DEPAN
          </p>
          <h2
            id="recommendations-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#0A1931]"
          >
            Rekomendasi Jurusan &amp; Karier
          </h2>
        </div>

        {/* Segmented Switch Interaktif */}
        <div
          role="tablist"
          aria-label="Pilih kategori rekomendasi"
          className="inline-flex w-full rounded-full border border-slate-200/80 bg-slate-100/80 p-1 sm:w-auto"
        >
          {RECOMMENDATION_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex-1 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:flex-initial sm:text-sm',
                  isActive
                    ? 'bg-[#0055CC] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#0A1931]'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid 3 Kartu Bersih Tanpa Foto Stok */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {items.map((item) => {
          const isBookmarked = bookmarkedIds.includes(item.id);
          return (
            <article
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={`Lihat detail ${item.title}, kecocokan ${item.matchScore}%`}
              onClick={() => setSelectedItem(item)}
              onKeyDown={(event) => handleCardKeyDown(event, item)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 transition-all hover:border-[#0055CC]/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
            >
              <div>
                {/* Baris Atas: Ranking, Skor Kecocokan & Tombol Bookmark */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#64748B]">
                      #{item.rank}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#EBF3FF] px-2.5 py-0.5 text-xs font-semibold text-[#0055CC] tabular-nums">
                      {item.matchScore}% Cocok
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isBookmarked}
                    aria-label={
                      isBookmarked
                        ? `Hapus ${item.title} dari tersimpan`
                        : `Simpan ${item.title}`
                    }
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleBookmark(item.id);
                    }}
                    className={cn(
                      'inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]',
                      isBookmarked
                        ? 'border-[#0055CC]/25 bg-[#EBF3FF] text-[#0055CC]'
                        : 'border-slate-200/80 bg-white text-[#64748B] hover:border-[#0055CC]/30 hover:text-[#0055CC]'
                    )}
                  >
                    <Bookmark
                      className={cn('size-4', isBookmarked && 'fill-current')}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Mini Progress Bar Tipis */}
                <div
                  aria-hidden="true"
                  className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className="h-full rounded-full bg-[#0055CC]"
                    style={{ width: `${item.matchScore}%` }}
                  />
                </div>

                {/* Judul & Deskripsi */}
                <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0A1931] transition-colors group-hover:text-[#0055CC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.shortDescription}
                </p>
              </div>

              {/* Footer Kartu: 3 Tag Bidang & Link Aksi */}
              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0055CC]">
                  <span>
                    {activeTab === 'jurusan'
                      ? 'Lihat Mata Kuliah & Kampus'
                      : 'Lihat Detail & Jalur Studi'}
                  </span>
                  <ArrowRight
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Modal / Drawer Detail Jurusan & Karier */}
      <RecommendationDetailModal
        item={selectedItem}
        activeTab={activeTab}
        hollandCode={hollandCode}
        isBookmarked={
          selectedItem ? bookmarkedIds.includes(selectedItem.id) : false
        }
        onToggleBookmark={toggleBookmark}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
