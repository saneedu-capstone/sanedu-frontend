'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, LogOut, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { FullPageLoader } from '@/components/loading';
import {
  SaneduApiError,
  USE_MOCK_API,
  clearAuthToken,
  createUser,
  deleteUser,
  getAdminSessionDetail,
  getAdminSessions,
  getAdminSessionsKpiSummary,
  getAuthMe,
  getAuthToken,
  getUsers,
  notifyApiError,
  regenerateSessionAi,
  registerUnauthorizedHandler,
  releaseSessionResult,
  resetUnauthorizedRedirectState,
  reviewRecommendation,
  updateUser,
} from '@/lib/saneduApi';
import AdminSidebar from './AdminSidebar';
import AdminTopHeader from './AdminTopHeader';
import SessionDetailDrawer from './SessionDetailDrawer';
import SessionsModule from './SessionsModule';
import UsersModule from './UsersModule';

const DEFAULT_SESSION_FILTERS = {
  q: '',
  status: 'all',
  released: 'all',
  review_status: 'all',
  top_category: 'all',
  major: '',
  page: 1,
  page_size: 20,
};

const DEFAULT_USER_FILTERS = {
  q: '',
  role: 'all',
  page: 1,
  page_size: 8,
};

const UNAVAILABLE_SESSIONS_SUMMARY = {
  total: null,
  waiting_review: null,
  released: null,
  in_progress: null,
};

const AUTH_LOADING_MESSAGES = [
  'Memverifikasi sesi dan hak akses konsultan...',
  'Menghubungkan ke layanan autentikasi Sanedu...',
  'Menyiapkan ruang kerja konsultan...',
];

export default function AdminDashboard({
  initialAuthMe = null,
  initialSessionsResponse = null,
  initialUsersResponse = null,
} = {}) {
  const router = useRouter();

  // Auth & role guard states
  const [authStatus, setAuthStatus] = useState('checking');
  const [authError, setAuthError] = useState(null);
  const [authAttempt, setAuthAttempt] = useState(0);

  // Workspace navigation & shell states
  const [activeModule, setActiveModule] = useState('sessions');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(initialAuthMe);

  // Module 1: Sesi & Hasil Tes
  const [sessionFilters, setSessionFilters] = useState(DEFAULT_SESSION_FILTERS);
  const [sessions, setSessions] = useState(initialSessionsResponse?.items || []);
  const [sessionsMeta, setSessionsMeta] = useState({
    page: initialSessionsResponse?.page || 1,
    page_size: initialSessionsResponse?.page_size || 20,
    total: initialSessionsResponse?.total || 0,
    total_pages: initialSessionsResponse?.total_pages || 1,
  });
  const [sessionsSummary, setSessionsSummary] = useState(
    initialSessionsResponse?.summary || UNAVAILABLE_SESSIONS_SUMMARY
  );
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [sessionsError, setSessionsError] = useState(null);

  // Slide-Over Detail Drawer states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isSavingReview, setIsSavingReview] = useState(false);
  const [isReleasing, setIsReleasing] = useState(false);

  // Refs untuk mencegah race condition (response lama menimpa request terbaru)
  const sessionsAbortRef = useRef(null);
  const sessionsRequestIdRef = useRef(0);
  const summaryAbortRef = useRef(null);
  const detailAbortRef = useRef(null);
  const detailRequestIdRef = useRef(0);
  const lastOpenedSessionRef = useRef(null);

  // Module 2: Kelola Pengguna
  const [userFilters, setUserFilters] = useState(DEFAULT_USER_FILTERS);
  const [users, setUsers] = useState(initialUsersResponse?.data || []);
  const [usersMeta, setUsersMeta] = useState(
    initialUsersResponse?.meta || {
      page: 1,
      page_size: 8,
      total: 0,
      total_pages: 1,
    }
  );
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState(null);

  // Daftarkan handler redirect 401 UNAUTHORIZED ke /login melalui Next.js router
  useEffect(() => {
    return registerUnauthorizedHandler((targetPath) => {
      setCurrentUser(null);
      setAuthStatus('redirecting');
      router.replace(targetPath || '/login');
    });
  }, [router]);

  // Auth & Role Guard: verifikasi token & GET /api/v1/auth/me sebelum memuat konten/data sensitif
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function verifyConsultantSession() {
      setAuthStatus('checking');
      setAuthError(null);

      if (!USE_MOCK_API) {
        const token = getAuthToken();
        if (!token) {
          setCurrentUser(null);
          setAuthStatus('redirecting');
          router.replace('/login');
          return;
        }
      }

      try {
        const meRes = await getAuthMe({ signal });
        if (signal.aborted) return;

        const userId = meRes?.user_id ?? (USE_MOCK_API ? meRes?.id : null);
        if (!meRes || !userId || !meRes.role) {
          throw new SaneduApiError({
            status: 500,
            code: 'INVALID_RESPONSE',
            message: 'Respons identitas akun dari server tidak valid.',
          });
        }

        if (meRes.role === 'student') {
          setCurrentUser(null);
          setAuthStatus('redirecting');
          router.replace('/siswa/dashboard');
          return;
        }

        if (meRes.role !== 'consultant') {
          clearAuthToken();
          setCurrentUser(null);
          setAuthStatus('redirecting');
          router.replace('/login');
          return;
        }

        const participant =
          meRes.participant && typeof meRes.participant === 'object'
            ? meRes.participant
            : null;

        setCurrentUser({
          user_id: userId,
          role: meRes.role,
          email: meRes.email || '',
          participant,
          ...(USE_MOCK_API && meRes.full_name
            ? { full_name: meRes.full_name }
            : {}),
        });
        setAuthStatus('authenticated');
      } catch (error) {
        if (signal.aborted || error?.name === 'AbortError') return;

        if (error instanceof SaneduApiError && error.status === 401) {
          setCurrentUser(null);
          setAuthStatus('redirecting');
          return;
        }

        setAuthError({
          message:
            error?.message ||
            'Gagal memverifikasi sesi konsultan dengan server Sanedu.',
          code: error instanceof SaneduApiError ? error.code : null,
          requestId: error instanceof SaneduApiError ? error.request_id : null,
        });
        setAuthStatus('error');
      }
    }

    verifyConsultantSession();
    return () => {
      controller.abort();
    };
  }, [authAttempt, router]);

  const fetchSessionsSummary = useCallback(async () => {
    summaryAbortRef.current?.abort();
    const controller = new AbortController();
    summaryAbortRef.current = controller;

    setLoadingSummary(true);
    try {
      const { summary } = await getAdminSessionsKpiSummary({
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      setSessionsSummary(summary);
    } catch (error) {
      if (controller.signal.aborted || error?.name === 'AbortError') return;
      setSessionsSummary(UNAVAILABLE_SESSIONS_SUMMARY);
    } finally {
      if (!controller.signal.aborted) {
        setLoadingSummary(false);
      }
    }
  }, []);

  const fetchSessions = useCallback(async (nextFilters) => {
    sessionsAbortRef.current?.abort();
    const controller = new AbortController();
    sessionsAbortRef.current = controller;
    const requestId = ++sessionsRequestIdRef.current;

    setLoadingSessions(true);
    setSessionsError(null);
    try {
      const res = await getAdminSessions(nextFilters, {
        signal: controller.signal,
      });
      if (controller.signal.aborted || requestId !== sessionsRequestIdRef.current) {
        return;
      }

      const pageSize = res.page_size || nextFilters.page_size || 20;
      const total = res.total ?? 0;
      setSessions(res.items || []);
      setSessionsMeta({
        page: res.page || 1,
        page_size: pageSize,
        total,
        total_pages:
          res.total_pages || Math.max(1, Math.ceil(total / pageSize)),
      });
      if (res.summary) {
        setSessionsSummary(res.summary);
        setLoadingSummary(false);
      }
    } catch (error) {
      if (controller.signal.aborted || error?.name === 'AbortError') return;
      if (requestId !== sessionsRequestIdRef.current) return;
      setSessions([]);
      setSessionsError(error?.message || 'Gagal memuat daftar sesi asesmen.');
      notifyApiError(error, 'Gagal memuat daftar sesi asesmen.');
    } finally {
      if (!controller.signal.aborted && requestId === sessionsRequestIdRef.current) {
        setLoadingSessions(false);
      }
    }
  }, []);

  const fetchUsers = useCallback(async (nextFilters) => {
    setLoadingUsers(true);
    setUsersError(null);
    try {
      const res = await getUsers(nextFilters);
      setUsers(res.data || []);
      if (res.meta) {
        setUsersMeta(res.meta);
      }
    } catch (error) {
      if (error?.name === 'AbortError') return;
      setUsers([]);
      setUsersError(error?.message || 'Gagal memuat daftar pengguna.');
      notifyApiError(error, 'Gagal memuat daftar pengguna.');
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  // Muat ringkasan KPI live setelah autentikasi konsultan terverifikasi
  useEffect(() => {
    if (authStatus !== 'authenticated') return undefined;
    const timer = setTimeout(() => {
      fetchSessionsSummary();
    }, 0);
    return () => {
      clearTimeout(timer);
      summaryAbortRef.current?.abort();
    };
  }, [authStatus, fetchSessionsSummary]);

  // Re-fetch sessions dengan debounce & abort stale request
  useEffect(() => {
    if (authStatus !== 'authenticated') return undefined;
    const debounceMs = sessionFilters.q ? 280 : 120;
    const timer = setTimeout(() => {
      fetchSessions(sessionFilters);
    }, debounceMs);
    return () => {
      clearTimeout(timer);
      sessionsAbortRef.current?.abort();
    };
  }, [authStatus, sessionFilters, fetchSessions]);

  // Bersihkan request detail saat unmount
  useEffect(() => {
    return () => {
      detailAbortRef.current?.abort();
    };
  }, []);

  // Re-fetch users hanya setelah autentikasi terverifikasi & saat berpindah ke tab users
  useEffect(() => {
    if (authStatus !== 'authenticated' || activeModule !== 'users') {
      return undefined;
    }
    const timer = setTimeout(() => {
      fetchUsers(userFilters);
    }, 150);
    return () => clearTimeout(timer);
  }, [authStatus, activeModule, userFilters, fetchUsers]);

  // Tutup mobile drawer dengan Escape
  useEffect(() => {
    if (!mobileNavOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen]);

  const handleOpenSessionDetail = useCallback(async (sessionId, listItem = null) => {
    if (typeof sessionId !== 'string' || !sessionId.trim()) {
      toast.error('ID sesi tidak valid untuk dibuka.');
      return;
    }

    detailAbortRef.current?.abort();
    const controller = new AbortController();
    detailAbortRef.current = controller;
    const requestId = ++detailRequestIdRef.current;
    lastOpenedSessionRef.current = { sessionId, listItem };

    setDrawerOpen(true);
    setLoadingDetail(true);
    setDetailError(null);
    setSelectedSession(null);

    try {
      const detail = await getAdminSessionDetail(sessionId, {
        signal: controller.signal,
        listContext: listItem,
      });
      if (controller.signal.aborted || requestId !== detailRequestIdRef.current) {
        return;
      }
      setSelectedSession(detail);
    } catch (error) {
      if (controller.signal.aborted || error?.name === 'AbortError') return;
      if (requestId !== detailRequestIdRef.current) return;
      setDetailError(error?.message || 'Gagal memuat detail sesi asesmen.');
      notifyApiError(error, 'Gagal memuat detail sesi.');
    } finally {
      if (!controller.signal.aborted && requestId === detailRequestIdRef.current) {
        setLoadingDetail(false);
      }
    }
  }, []);

  const handleCloseDetailDrawer = useCallback(() => {
    detailAbortRef.current?.abort();
    setDrawerOpen(false);
    setDetailError(null);
  }, []);

  const handleRetrySessionDetail = useCallback(() => {
    const target = lastOpenedSessionRef.current;
    if (target?.sessionId) {
      handleOpenSessionDetail(target.sessionId, target.listItem);
    }
  }, [handleOpenSessionDetail]);

  const handleRegenerateAi = async (sessionId) => {
    setIsRegenerating(true);
    try {
      const updated = await regenerateSessionAi(sessionId);
      setSelectedSession(updated);
      toast.success('Draf analisis AI berhasil diperbarui.');
      await fetchSessions(sessionFilters);
    } catch (error) {
      notifyApiError(error, 'Gagal melakukan generate ulang AI.');
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleSaveReview = async (recommendationId, payload) => {
    setIsSavingReview(true);
    try {
      const updated = await reviewRecommendation(recommendationId, payload);
      setSelectedSession(updated);
      const labelMap = {
        approved: 'Draf disetujui',
        edited: 'Teks akhir hasil suntingan disimpan',
        rejected: 'Draf ditandai ditolak',
      };
      toast.success(labelMap[payload.status] || 'Tinjauan berhasil disimpan.');
      await fetchSessions(sessionFilters);
    } catch (error) {
      notifyApiError(error, 'Gagal menyimpan tinjauan konsultan.');
    } finally {
      setIsSavingReview(false);
    }
  };

  const handleReleaseSession = async (sessionId) => {
    setIsReleasing(true);
    try {
      const updated = await releaseSessionResult(sessionId);
      setSelectedSession(updated);
      toast.success('Hasil asesmen berhasil dirilis ke akun siswa.');
      await fetchSessions(sessionFilters);
    } catch (error) {
      notifyApiError(error, 'Gagal merilis hasil ke siswa.');
    } finally {
      setIsReleasing(false);
    }
  };

  const handleCreateUser = async (payload) => {
    try {
      const created = await createUser(payload);
      toast.success(`Akun ${created.full_name} berhasil ditambahkan.`);
      await fetchUsers({ ...userFilters, page: 1 });
    } catch (error) {
      notifyApiError(error, 'Gagal menambahkan pengguna baru.');
      throw error;
    }
  };

  const handleUpdateUser = async (userId, payload) => {
    try {
      const updated = await updateUser(userId, payload);
      toast.success(`Data ${updated.full_name} berhasil diperbarui.`);
      await fetchUsers(userFilters);
    } catch (error) {
      notifyApiError(error, 'Gagal memperbarui data pengguna.');
      throw error;
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await deleteUser(userId);
      toast.success('Akun pengguna berhasil dihapus.');
      await fetchUsers(userFilters);
    } catch (error) {
      notifyApiError(error, 'Gagal menghapus akun pengguna.');
    }
  };

  const handleLogout = () => {
    clearAuthToken();
    resetUnauthorizedRedirectState();
    setCurrentUser(null);
    setAuthStatus('redirecting');
    toast.success('Berhasil keluar dari sesi konsultan.');
    router.replace('/login');
  };

  if (authStatus === 'checking' || authStatus === 'redirecting') {
    return (
      <FullPageLoader
        title="Menyiapkan Ruang Kerja Konsultan"
        messages={AUTH_LOADING_MESSAGES}
      />
    );
  }

  if (authStatus === 'error') {
    return (
      <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#FAFAFC] p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(#cbd5e1_1.15px,transparent_1.15px)] [background-size:24px_24px] opacity-55"
        />
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-7 text-center shadow-lg shadow-blue-900/5">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <AlertCircle aria-hidden="true" className="size-6" />
          </div>
          <h1 className="mt-4 text-base font-bold text-[#0A1931]">
            Gagal Memuat Ruang Kerja Konsultan
          </h1>
          <p role="alert" className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
            {authError?.message ||
              'Tidak dapat memverifikasi sesi konsultan saat ini.'}
          </p>
          {(authError?.code || authError?.requestId) && (
            <p className="mt-2 font-mono text-[11px] text-[#64748B]">
              {[
                authError?.code ? `Kode: ${authError.code}` : null,
                authError?.requestId ? `ID: ${authError.requestId}` : null,
              ]
                .filter(Boolean)
                .join(' • ')}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setAuthAttempt((value) => value + 1)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0055CC] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-[#003F99]"
            >
              <RefreshCw aria-hidden="true" className="size-4" />
              <span>Coba Lagi</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A1931] transition-colors hover:bg-slate-50"
            >
              <LogOut aria-hidden="true" className="size-4" />
              <span>Kembali ke Login</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="flex min-h-dvh bg-[#FAFAFC] text-[#0A1931]">
      {/* Sidebar Kiri Desktop */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col justify-between overflow-y-auto border-r border-slate-200/80 bg-white lg:flex">
        <AdminSidebar
          activeModule={activeModule}
          onModuleChange={setActiveModule}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      </aside>

      {/* Main Content Area with Subtle Dot-Grid Background */}
      <div className="flex min-w-0 flex-1 flex-col bg-[#FAFAFC] bg-[radial-gradient(#cbd5e180_1px,transparent_1px)] bg-size-[24px_24px]">
        <AdminTopHeader
          activeModule={activeModule}
          navigationOpen={mobileNavOpen}
          onOpenNavigation={() => setMobileNavOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {activeModule === 'sessions' ? (
            <SessionsModule
              sessions={sessions}
              meta={sessionsMeta}
              summary={sessionsSummary}
              summaryLoading={loadingSummary}
              loading={loadingSessions}
              error={sessionsError}
              filters={sessionFilters}
              onFiltersChange={setSessionFilters}
              onResetFilters={() => setSessionFilters(DEFAULT_SESSION_FILTERS)}
              onRetry={() => {
                fetchSessions(sessionFilters);
                fetchSessionsSummary();
              }}
              onPageChange={(nextPage) =>
                setSessionFilters((prev) => ({ ...prev, page: nextPage }))
              }
              onOpenDetail={handleOpenSessionDetail}
            />
          ) : (
            <>
              {usersError && !loadingUsers && (
                <div
                  role="alert"
                  className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 sm:text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <AlertCircle
                      aria-hidden="true"
                      className="size-4 shrink-0 text-rose-600"
                    />
                    <span>{usersError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => fetchUsers(userFilters)}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100/60"
                  >
                    <RefreshCw aria-hidden="true" className="size-3.5" />
                    <span>Muat Ulang</span>
                  </button>
                </div>
              )}
              <UsersModule
                users={users}
                meta={usersMeta}
                loading={loadingUsers}
                filters={userFilters}
                onFiltersChange={setUserFilters}
                onPageChange={(nextPage) =>
                  setUserFilters((prev) => ({ ...prev, page: nextPage }))
                }
                onCreateUser={handleCreateUser}
                onUpdateUser={handleUpdateUser}
                onDeleteUser={handleDeleteUser}
              />
            </>
          )}
        </main>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div
          id="admin-mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi konsultan"
          className="fixed inset-0 z-40 flex bg-[#0A1931]/45 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="h-full w-72 max-w-[85vw] overflow-y-auto border-r border-slate-200 bg-white shadow-2xl"
          >
            <AdminSidebar
              activeModule={activeModule}
              onModuleChange={setActiveModule}
              currentUser={currentUser}
              onLogout={handleLogout}
              onClose={() => setMobileNavOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Slide-Over Detail Sesi & Ruang Kerja Konsultan */}
      <SessionDetailDrawer
        open={drawerOpen}
        loading={loadingDetail}
        error={detailError}
        session={selectedSession}
        isRegenerating={isRegenerating}
        isSavingReview={isSavingReview}
        isReleasing={isReleasing}
        onClose={handleCloseDetailDrawer}
        onRetry={handleRetrySessionDetail}
        onRegenerate={handleRegenerateAi}
        onSaveReview={handleSaveReview}
        onRelease={handleReleaseSession}
      />
    </div>
  );
}
