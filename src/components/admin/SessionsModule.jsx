'use client';

import { useRef } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FilterX,
  Loader2,
  Search,
  SearchX,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import {
  AI_STATUS_META,
  REVIEW_STATUS_META,
  SESSION_STATUS_META,
  formatShortDate,
  getInitials,
} from '@/lib/consultantFormatters';
import { cn } from '@/lib/utils';
import SessionsKpiCards from './SessionsKpiCards';

const STATUS_OPTIONS = [
  { value: 'all', label: 'Semua Status' },
  { value: 'in_progress', label: 'Berjalan (in_progress)' },
  { value: 'scored', label: 'Selesai Dinilai (scored)' },
  { value: 'reviewed', label: 'Sudah Ditinjau (reviewed)' },
];

const RELEASED_OPTIONS = [
  { value: 'all', label: 'Semua Rilis' },
  { value: 'false', label: 'Belum Dirilis' },
  { value: 'true', label: 'Sudah Dirilis' },
];

const REVIEW_STATUS_OPTIONS = [
  { value: 'all', label: 'Semua Review' },
  { value: 'none', label: 'Belum Direview' },
  { value: 'approved', label: 'Disetujui (approved)' },
  { value: 'edited', label: 'Disunting (edited)' },
  { value: 'rejected', label: 'Ditolak (rejected)' },
];

function AiStatusIndicator({ status }) {
  const meta = AI_STATUS_META[status] || AI_STATUS_META.none;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap',
        meta.className
      )}
    >
      {status === 'ready' && (
        <CheckCircle2 aria-hidden="true" className="size-3 shrink-0" />
      )}
      {status === 'pending' && (
        <Loader2 aria-hidden="true" className="size-3 shrink-0 animate-spin" />
      )}
      {status === 'failed' && (
        <XCircle aria-hidden="true" className="size-3 shrink-0" />
      )}
      {status === 'none' && (
        <Clock aria-hidden="true" className="size-3 shrink-0" />
      )}
      <span>{meta.label}</span>
    </span>
  );
}

export default function SessionsModule({
  sessions,
  meta,
  summary,
  loading,
  filters,
  onFiltersChange,
  onResetFilters,
  onPageChange,
  onOpenDetail,
}) {
  const searchInputRef = useRef(null);

  const hasActiveFilter =
    Boolean(filters.q.trim()) ||
    filters.status !== 'all' ||
    filters.released !== 'all' ||
    filters.review_status !== 'all';

  return (
    <div className="space-y-6">
      {/* A. 4 KPI Cards Ringkas */}
      <SessionsKpiCards
        summary={summary}
        activeFilters={filters}
        onSelectPreset={(preset) =>
          onFiltersChange({ ...filters, ...preset, page: 1 })
        }
      />

      {/* B & C. Toolbar Filter + Tabel Daftar Sesi */}
      <section
        aria-labelledby="sessions-table-heading"
        className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
      >
        <div className="border-b border-slate-100 px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="sessions-table-heading"
                className="text-base font-bold tracking-tight text-[#0A1931]"
              >
                Daftar Sesi Asesmen Siswa
              </h2>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Klik <span className="font-semibold text-[#0A1931]">Tinjau Detail</span> untuk memeriksa skor bakat, minat RIASEC, draf AI, serta merilis hasil.
              </p>
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#64748B] transition-colors hover:border-[#0055CC]/30 hover:bg-[#EBF3FF]/50 hover:text-[#0055CC] lg:self-auto"
              >
                <FilterX aria-hidden="true" className="size-3.5" />
                Reset Filter
              </button>
            )}
          </div>

          {/* Search & Dropdown Filters */}
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-12">
            {/* Search q */}
            <div className="relative xl:col-span-4">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#64748B]"
              />
              <input
                ref={searchInputRef}
                type="search"
                aria-label="Cari nama siswa atau kode peserta"
                placeholder="Cari nama siswa atau kode peserta (SE-...)..."
                value={filters.q}
                onChange={(event) =>
                  onFiltersChange({ ...filters, q: event.target.value, page: 1 })
                }
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] pr-9 pl-9 text-sm text-[#0A1931] transition-colors placeholder:text-[#64748B] focus:bg-white focus-visible:border-[#0055CC] focus-visible:outline-2 focus-visible:outline-[#0055CC]/20 [&::-webkit-search-cancel-button]:hidden"
              />
              {filters.q && (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => {
                    onFiltersChange({ ...filters, q: '', page: 1 });
                    searchInputRef.current?.focus();
                  }}
                  className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-[#64748B] hover:bg-slate-200/70 hover:text-[#0A1931]"
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </div>

            {/* Filter Status Sesi */}
            <div className="xl:col-span-3">
              <label htmlFor="filter-session-status" className="sr-only">
                Filter Status Sesi
              </label>
              <select
                id="filter-session-status"
                value={filters.status}
                onChange={(event) =>
                  onFiltersChange({
                    ...filters,
                    status: event.target.value,
                    page: 1,
                  })
                }
                className="h-10 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0A1931] transition-colors hover:border-slate-300 focus-visible:border-[#0055CC] focus-visible:outline-2 focus-visible:outline-[#0055CC]/20 sm:text-sm"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Status Rilis */}
            <div className="xl:col-span-2">
              <label htmlFor="filter-session-released" className="sr-only">
                Filter Status Rilis
              </label>
              <select
                id="filter-session-released"
                value={filters.released}
                onChange={(event) =>
                  onFiltersChange({
                    ...filters,
                    released: event.target.value,
                    page: 1,
                  })
                }
                className="h-10 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0A1931] transition-colors hover:border-slate-300 focus-visible:border-[#0055CC] focus-visible:outline-2 focus-visible:outline-[#0055CC]/20 sm:text-sm"
              >
                {RELEASED_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Status Review */}
            <div className="xl:col-span-3">
              <label htmlFor="filter-session-review" className="sr-only">
                Filter Status Review
              </label>
              <select
                id="filter-session-review"
                value={filters.review_status}
                onChange={(event) =>
                  onFiltersChange({
                    ...filters,
                    review_status: event.target.value,
                    page: 1,
                  })
                }
                className="h-10 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0A1931] transition-colors hover:border-slate-300 focus-visible:border-[#0055CC] focus-visible:outline-2 focus-visible:outline-[#0055CC]/20 sm:text-sm"
              >
                {REVIEW_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="relative overflow-x-auto">
          {loading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70 backdrop-blur-[1px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0A1931] shadow-sm">
                <Loader2
                  aria-hidden="true"
                  className="size-4 animate-spin text-[#0055CC]"
                />
                Memuat daftar sesi...
              </div>
            </div>
          )}

          {sessions.length > 0 ? (
            <table className="w-full min-w-[960px] text-left text-xs text-[#64748B]">
              <thead className="border-b border-slate-100 bg-slate-50/90 text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">
                <tr>
                  <th scope="col" className="py-3.5 pr-3 pl-4 sm:pl-6">
                    Peserta
                  </th>
                  <th scope="col" className="px-3 py-3.5">
                    Status Sesi &amp; AI
                  </th>
                  <th scope="col" className="px-3 py-3.5">
                    Kategori Teratas &amp; Draf Jurusan AI
                  </th>
                  <th scope="col" className="px-3 py-3.5">
                    Status Tinjauan &amp; Rilis
                  </th>
                  <th scope="col" className="px-3 py-3.5 whitespace-nowrap">
                    Tanggal Dibuat
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 pr-4 pl-3 text-right sm:pr-6"
                  >
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sessions.map((item) => {
                  const statusMeta =
                    SESSION_STATUS_META[item.status] ||
                    SESSION_STATUS_META.in_progress;
                  const reviewMeta =
                    REVIEW_STATUS_META[item.review_status] ||
                    REVIEW_STATUS_META.none;
                  const primaryMajor = item.recommended_majors?.[0] || null;

                  return (
                    <tr
                      key={item.id}
                      onClick={() => onOpenDetail(item.id)}
                      className="cursor-pointer transition-colors hover:bg-[#F7FAFF]"
                    >
                      {/* 1. Peserta */}
                      <td className="py-3.5 pr-3 pl-4 sm:pl-6">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="grid size-9 shrink-0 place-items-center rounded-full bg-[#EBF3FF] text-xs font-bold text-[#0055CC]"
                          >
                            {getInitials(item.full_name)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#0A1931]">
                              {item.full_name}
                            </p>
                            <span className="mt-1 inline-flex rounded-md border border-slate-200/80 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#64748B]">
                              {item.participant_code}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* 2. Status Sesi & AI */}
                      <td className="px-3 py-3.5">
                        <div className="flex flex-col items-start gap-1.5">
                          <span
                            className={cn(
                              'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap',
                              statusMeta.className
                            )}
                          >
                            {statusMeta.label}
                          </span>
                          <AiStatusIndicator status={item.ai_status} />
                        </div>
                      </td>

                      {/* 3. Kategori Teratas & Draf Jurusan AI */}
                      <td className="px-3 py-3.5">
                        {item.top_categories?.length > 0 || primaryMajor ? (
                          <div className="space-y-1.5">
                            {item.top_categories?.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {item.top_categories.map((cat) => (
                                  <span
                                    key={cat}
                                    className="rounded-md bg-[#EBF3FF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0055CC]"
                                  >
                                    {cat}
                                  </span>
                                ))}
                              </div>
                            )}
                            {primaryMajor ? (
                              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0A1931]">
                                <Sparkles
                                  aria-hidden="true"
                                  className="size-3.5 shrink-0 text-[#0070F3]"
                                />
                                <span>
                                  {primaryMajor.major}{' '}
                                  <span className="font-medium text-[#64748B]">
                                    • {primaryMajor.field}
                                  </span>
                                </span>
                              </p>
                            ) : (
                              <p className="text-[11px] text-[#64748B]">
                                {item.ai_status === 'pending'
                                  ? 'Menunggu draf AI...'
                                  : item.ai_status === 'failed'
                                    ? 'Draf gagal dibuat'
                                    : 'Belum ada draf'}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Belum tersedia
                          </span>
                        )}
                      </td>

                      {/* 4. Status Tinjauan & Rilis */}
                      <td className="px-3 py-3.5">
                        <div className="flex flex-col items-start gap-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={cn(
                                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap',
                                reviewMeta.className
                              )}
                            >
                              {reviewMeta.label}
                            </span>
                            <span
                              className={cn(
                                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap',
                                item.released
                                  ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700'
                                  : 'border-slate-200/80 bg-slate-100 text-[#64748B]'
                              )}
                            >
                              {item.released ? 'Sudah Dirilis' : 'Belum Dirilis'}
                            </span>
                          </div>
                          {item.review_outdated && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                              <AlertTriangle
                                aria-hidden="true"
                                className="size-3 shrink-0"
                              />
                              Draf diperbarui, tinjau ulang
                            </span>
                          )}
                        </div>
                      </td>

                      {/* 5. Tanggal Dibuat */}
                      <td className="px-3 py-3.5 whitespace-nowrap text-[#0A1931] tabular-nums">
                        <time dateTime={item.created_at}>
                          {formatShortDate(item.created_at)}
                        </time>
                      </td>

                      {/* 6. Aksi */}
                      <td className="py-3.5 pr-4 pl-3 text-right sm:pr-6">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onOpenDetail(item.id);
                          }}
                          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#0A1931] transition-colors hover:border-[#0055CC] hover:bg-[#EBF3FF]/40 hover:text-[#0055CC]"
                        >
                          <span>Tinjau Detail</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0"
                          />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center px-6 py-14 text-center">
              <span className="grid size-11 place-items-center rounded-2xl bg-[#EBF3FF] text-[#0055CC]">
                <SearchX aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-3 text-sm font-bold text-[#0A1931]">
                Tidak ada sesi yang sesuai filter
              </p>
              <p className="mt-1 max-w-sm text-xs text-[#64748B]">
                Coba ubah kata kunci pencarian atau reset filter status untuk melihat seluruh sesi asesmen.
              </p>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="mt-4 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#0055CC] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#003F99]"
                >
                  Reset Filter
                </button>
              )}
            </div>
          )}
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3.5 text-xs text-[#64748B] sm:flex-row sm:px-6">
          <p>
            Menampilkan{' '}
            <span className="font-bold text-[#0A1931]">{sessions.length}</span>{' '}
            dari <span className="font-bold text-[#0A1931]">{meta.total}</span>{' '}
            sesi (Halaman{' '}
            <span className="font-bold text-[#0A1931]">{meta.page}</span> dari{' '}
            <span className="font-bold text-[#0A1931]">{meta.total_pages}</span>)
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={meta.page <= 1 || loading}
              onClick={() => onPageChange(meta.page - 1)}
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#0A1931] transition-colors hover:border-[#0055CC] hover:text-[#0055CC] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft aria-hidden="true" className="size-3.5" />
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={meta.page >= meta.total_pages || loading}
              onClick={() => onPageChange(meta.page + 1)}
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#0A1931] transition-colors hover:border-[#0055CC] hover:text-[#0055CC] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Berikutnya
              <ChevronRight aria-hidden="true" className="size-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
