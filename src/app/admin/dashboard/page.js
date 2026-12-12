import AdminDashboard from '@/components/admin/AdminDashboard';
import {
  MOCK_AUTH_ME_RESPONSE,
  MOCK_SESSION_DETAILS,
  MOCK_USERS,
  toSessionListItem,
} from '@/data/mockConsultantApi';

export const metadata = {
  title: 'Dashboard Konsultan — Sanedu',
  description:
    'Ruang kerja konsultan Sanedu untuk meninjau hasil asesmen minat bakat, draf analisis AI, rilis laporan siswa, dan manajemen akun pengguna.',
};

const INITIAL_SESSIONS_PAGE_SIZE = 20;

export default function AdminDashboardPage() {
  const initialSessionsResponse = {
    items: MOCK_SESSION_DETAILS.slice(0, INITIAL_SESSIONS_PAGE_SIZE).map(
      toSessionListItem
    ),
    total: MOCK_SESSION_DETAILS.length,
    page: 1,
    page_size: INITIAL_SESSIONS_PAGE_SIZE,
    total_pages: Math.ceil(
      MOCK_SESSION_DETAILS.length / INITIAL_SESSIONS_PAGE_SIZE
    ),
    summary: {
      total: MOCK_SESSION_DETAILS.length,
      waiting_review: MOCK_SESSION_DETAILS.filter(
        (s) => s.status === 'scored' && s.result_released_at === null
      ).length,
      released: MOCK_SESSION_DETAILS.filter(
        (s) => s.result_released_at !== null
      ).length,
      in_progress: MOCK_SESSION_DETAILS.filter(
        (s) => s.status === 'in_progress'
      ).length,
    },
  };

  const initialUsersResponse = {
    data: MOCK_USERS.slice(0, 8),
    meta: {
      page: 1,
      page_size: 8,
      total: MOCK_USERS.length,
      total_pages: Math.ceil(MOCK_USERS.length / 8),
    },
  };

  return (
    <AdminDashboard
      initialAuthMe={MOCK_AUTH_ME_RESPONSE}
      initialSessionsResponse={initialSessionsResponse}
      initialUsersResponse={initialUsersResponse}
    />
  );
}
