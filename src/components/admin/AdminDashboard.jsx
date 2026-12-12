'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  clearAuthToken,
  createUser,
  deleteUser,
  getAdminSessionDetail,
  getAdminSessions,
  getAuthMe,
  getHealth,
  getUsers,
  notifyApiError,
  regenerateSessionAi,
  registerUnauthorizedHandler,
  releaseSessionResult,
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
  page: 1,
  page_size: 10,
};

const DEFAULT_USER_FILTERS = {
  q: '',
  role: 'all',
  page: 1,
  page_size: 8,
};

export default function AdminDashboard({
  initialAuthMe,
  initialHealth,
  initialSessionsResponse,
  initialUsersResponse,
}) {
  const router = useRouter();

  // Workspace navigation & shell states
  const [activeModule, setActiveModule] = useState('sessions');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(initialAuthMe);
  const [healthStatus, setHealthStatus] = useState(
    initialHealth?.status === 'ok' ? 'ok' : 'loading'
  );

  // Module 1: Sesi & Hasil Tes
  const [sessionFilters, setSessionFilters] = useState(DEFAULT_SESSION_FILTERS);
  const [sessions, setSessions] = useState(initialSessionsResponse?.items || []);
  const [sessionsMeta, setSessionsMeta] = useState({
    page: initialSessionsResponse?.page || 1,
    page_size: initialSessionsResponse?.page_size || 10,
    total: initialSessionsResponse?.total || 0,
    total_pages: initialSessionsResponse?.total_pages || 1,
  });
  const [sessionsSummary, setSessionsSummary] = useState(
    initialSessionsResponse?.summary || {
      total: 42,
      waiting_review: 14,
      released: 23,
      in_progress: 5,
    }
  );
  const [loadingSessions, setLoadingSessions] = useState(false);

  // Slide-Over Detail Drawer states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isSavingReview, setIsSavingReview] = useState(false);
  const [isReleasing, setIsReleasing] = useState(false);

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

  // Daftarkan handler redirect 401 UNAUTHORIZED ke /login melalui Next.js router
  useEffect(() => {
    return registerUnauthorizedHandler((targetPath) => {
      router.replace(targetPath || '/login');
    });
  }, [router]);

  // Sinkronkan /auth/me dan /health saat mount
  useEffect(() => {
    let active = true;

    async function bootstrapShell() {
      try {
        const [meRes, healthRes] = await Promise.all([
          getAuthMe(),
          getHealth(),
        ]);
        if (!active) return;
        if (meRes) setCurrentUser(meRes);
        setHealthStatus(healthRes?.status === 'ok' ? 'ok' : 'degraded');
      } catch (error) {
        if (!active) return;
        setHealthStatus('degraded');
        notifyApiError(error, 'Gagal memuat informasi sesi konsultan.');
      }
    }

    bootstrapShell();
    return () => {
      active = false;
    };
  }, []);

  const fetchSessions = useCallback(async (nextFilters) => {
    setLoadingSessions(true);
    try {
      const res = await getAdminSessions(nextFilters);
      setSessions(res.items || []);
      setSessionsMeta({
        page: res.page || 1,
        page_size: res.page_size || nextFilters.page_size,
        total: res.total ?? 0,
        total_pages: res.total_pages || 1,
      });
      if (res.summary) {
        setSessionsSummary(res.summary);
      }
    } catch (error) {
      notifyApiError(error, 'Gagal memuat daftar sesi asesmen.');
    } finally {
      setLoadingSessions(false);
    }
  }, []);

  const fetchUsers = useCallback(async (nextFilters) => {
    setLoadingUsers(true);
    try {
      const res = await getUsers(nextFilters);
      setUsers(res.data || []);
      if (res.meta) {
        setUsersMeta(res.meta);
      }
    } catch (error) {
      notifyApiError(error, 'Gagal memuat daftar pengguna.');
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  // Re-fetch sessions saat filter/halaman berubah
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSessions(sessionFilters);
    }, 150);
    return () => clearTimeout(timer);
  }, [sessionFilters, fetchSessions]);

  // Re-fetch users saat filter/halaman berubah (atau saat berpindah ke tab users)
  useEffect(() => {
    if (activeModule !== 'users') return undefined;
    const timer = setTimeout(() => {
      fetchUsers(userFilters);
    }, 150);
    return () => clearTimeout(timer);
  }, [activeModule, userFilters, fetchUsers]);

  // Tutup mobile drawer dengan Escape
  useEffect(() => {
    if (!mobileNavOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen]);

  const handleOpenSessionDetail = async (sessionId) => {
    setDrawerOpen(true);
    setLoadingDetail(true);
    try {
      const detail = await getAdminSessionDetail(sessionId);
      setSelectedSession(detail);
    } catch (error) {
      notifyApiError(error, 'Gagal memuat detail sesi.');
      setDrawerOpen(false);
    } finally {
      setLoadingDetail(false);
    }
  };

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
    toast.success('Berhasil keluar dari sesi konsultan.');
    router.replace('/login');
  };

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
          healthStatus={healthStatus}
          navigationOpen={mobileNavOpen}
          onOpenNavigation={() => setMobileNavOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {activeModule === 'sessions' ? (
            <SessionsModule
              sessions={sessions}
              meta={sessionsMeta}
              summary={sessionsSummary}
              loading={loadingSessions}
              filters={sessionFilters}
              onFiltersChange={setSessionFilters}
              onResetFilters={() => setSessionFilters(DEFAULT_SESSION_FILTERS)}
              onPageChange={(nextPage) =>
                setSessionFilters((prev) => ({ ...prev, page: nextPage }))
              }
              onOpenDetail={handleOpenSessionDetail}
            />
          ) : (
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
        session={selectedSession}
        isRegenerating={isRegenerating}
        isSavingReview={isSavingReview}
        isReleasing={isReleasing}
        onClose={() => setDrawerOpen(false)}
        onRegenerate={handleRegenerateAi}
        onSaveReview={handleSaveReview}
        onRelease={handleReleaseSession}
      />
    </div>
  );
}
