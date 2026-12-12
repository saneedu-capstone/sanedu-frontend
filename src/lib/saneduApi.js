import { toast } from 'sonner';
import {
  MOCK_AUTH_ME_RESPONSE,
  MOCK_HEALTH_RESPONSE,
  MOCK_SESSION_DETAILS,
  MOCK_USERS,
  toSessionListItem,
} from '@/data/mockConsultantApi';

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || '/api/v1'
).replace(/\/$/, '');

const USE_MOCK_API = process.env.NEXT_PUBLIC_API_MODE !== 'live';

const TOKEN_STORAGE_KEY = 'sanedu_access_token';

/**
 * Pemetaan kode error standar Kontrak API Sanedu v0.2 ke pesan user-friendly.
 */
export const SANEDU_ERROR_MESSAGES = {
  UNAUTHORIZED: 'Sesi login telah berakhir. Mengarahkan ke halaman masuk...',
  FORBIDDEN: 'Akun Anda tidak memiliki akses untuk tindakan ini.',
  NOT_FOUND: 'Data yang diminta tidak ditemukan.',
  EMAIL_ALREADY_REGISTERED: 'Email tersebut sudah terdaftar pada akun lain.',
  RESULT_ALREADY_RELEASED:
    'Hasil sesi sudah dirilis ke siswa sehingga tidak dapat diubah lagi.',
  AI_ALREADY_PENDING:
    'Proses generate AI untuk sesi ini masih berlangsung. Mohon tunggu sebentar.',
  INVALID_INPUT: 'Periksa kembali data yang dimasukkan agar sesuai ketentuan.',
  AI_PROVIDER_TIMEOUT:
    'Layanan AI mengalami batas waktu. Silakan coba generate ulang.',
  NETWORK_ERROR: 'Tidak dapat terhubung ke server Sanedu. Periksa koneksi Anda.',
};

export class SaneduApiError extends Error {
  constructor({ status = 500, code = 'UNKNOWN_ERROR', message = '' }) {
    super(message || SANEDU_ERROR_MESSAGES[code] || 'Terjadi kesalahan sistem.');
    this.name = 'SaneduApiError';
    this.status = status;
    this.code = code;
  }
}

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  try {
    return (
      window.localStorage.getItem(TOKEN_STORAGE_KEY) ||
      window.sessionStorage.getItem(TOKEN_STORAGE_KEY)
    );
  } catch {
    return null;
  }
}

export function clearAuthToken() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Abaikan error akses storage
  }
}

export const SANEDU_UNAUTHORIZED_EVENT = 'sanedu:unauthorized';

let unauthorizedHandler = null;

export function registerUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
  return () => {
    if (unauthorizedHandler === handler) {
      unauthorizedHandler = null;
    }
  };
}

export function handleUnauthorizedRedirect() {
  clearAuthToken();
  toast.error(SANEDU_ERROR_MESSAGES.UNAUTHORIZED, { id: 'sanedu-auth-401' });
  if (typeof unauthorizedHandler === 'function') {
    unauthorizedHandler('/login');
    return;
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SANEDU_UNAUTHORIZED_EVENT));
  }
}

export function notifyApiError(error, fallbackMessage = 'Permintaan gagal diproses.') {
  if (error instanceof SaneduApiError) {
    const friendlyMessage =
      SANEDU_ERROR_MESSAGES[error.code] || error.message || fallbackMessage;
    toast.error(friendlyMessage, {
      description: error.code && error.code !== 'UNKNOWN_ERROR' ? `Kode: ${error.code}` : undefined,
    });
    return;
  }

  toast.error(error?.message || fallbackMessage);
}

/**
 * Wrapper fetch terpusat untuk Kontrak API Sanedu v0.2 (/api/v1).
 * Otomatis menyertakan Authorization: Bearer <token>, membaca error.code & error.message,
 * dan mengarahkan ke /login saat HTTP 401 UNAUTHORIZED.
 */
export async function apiRequest(path, options = {}) {
  const { method = 'GET', params, body, auth = true, signal } = options;

  const url = new URL(`${API_BASE_URL}${path}`, 'http://placeholder.local');
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '' && value !== 'all') {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const requestUrl = API_BASE_URL.startsWith('http')
    ? url.toString()
    : `${url.pathname}${url.search}`;

  const headers = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(requestUrl, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch {
    throw new SaneduApiError({
      status: 0,
      code: 'NETWORK_ERROR',
      message: SANEDU_ERROR_MESSAGES.NETWORK_ERROR,
    });
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const errorCode =
      payload?.error?.code ||
      (response.status === 401 ? 'UNAUTHORIZED' : 'UNKNOWN_ERROR');
    const errorMessage =
      payload?.error?.message ||
      SANEDU_ERROR_MESSAGES[errorCode] ||
      `Permintaan gagal (${response.status}).`;

    if (response.status === 401 || errorCode === 'UNAUTHORIZED') {
      handleUnauthorizedRedirect();
    }

    throw new SaneduApiError({
      status: response.status,
      code: errorCode,
      message: errorMessage,
    });
  }

  return payload;
}

/* ============================================================================
 * In-Memory Mock Store (aktif saat USE_MOCK_API === true)
 * Menjaga seluruh aksi konsultan (review, regenerate, release, user CRUD)
 * tetap konsisten dan sinkron antar-komponen.
 * ========================================================================== */

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

let mockSessionsStore = cloneData(MOCK_SESSION_DETAILS);
let mockUsersStore = cloneData(MOCK_USERS);
let mockSequenceCounter = 100;

function delay(ms = 220) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateMockParticipantCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  mockSequenceCounter += 1;
  let code = '';
  let seed = mockSequenceCounter * 4999 + Date.now();
  for (let i = 0; i < 6; i += 1) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    code += alphabet[seed % alphabet.length];
  }
  return `SE-${code}`;
}

function computeSessionKpis(sessions) {
  return {
    total: sessions.length,
    waiting_review: sessions.filter(
      (s) => s.status === 'scored' && s.result_released_at === null
    ).length,
    released: sessions.filter((s) => s.result_released_at !== null).length,
    in_progress: sessions.filter((s) => s.status === 'in_progress').length,
  };
}

/* ============================================================================
 * Service Methods (Kontrak API Sanedu v0.2)
 * ========================================================================== */

export async function getHealth() {
  if (!USE_MOCK_API) {
    return apiRequest('/health', { auth: false });
  }
  await delay(120);
  return cloneData(MOCK_HEALTH_RESPONSE);
}

export async function getAuthMe() {
  if (!USE_MOCK_API) {
    return apiRequest('/auth/me');
  }
  await delay(120);
  return cloneData(MOCK_AUTH_ME_RESPONSE);
}

export async function getAdminSessions({
  q = '',
  status = 'all',
  released = 'all',
  review_status = 'all',
  page = 1,
  page_size = 10,
} = {}) {
  if (!USE_MOCK_API) {
    return apiRequest('/admin/sessions', {
      params: { q, status, released, review_status, page, page_size },
    });
  }

  await delay(180);
  const query = q.trim().toLowerCase();

  const filtered = mockSessionsStore.filter((session) => {
    const isReleased = session.result_released_at !== null;
    if (status !== 'all' && session.status !== status) return false;
    if (released === 'true' && !isReleased) return false;
    if (released === 'false' && isReleased) return false;
    if (review_status !== 'all' && session.ai.review_status !== review_status) {
      return false;
    }
    if (query) {
      const matchesName = session.participant.full_name
        .toLowerCase()
        .includes(query);
      const matchesCode = session.participant.participant_code
        .toLowerCase()
        .includes(query);
      if (!matchesName && !matchesCode) return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / page_size));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * page_size;
  const items = filtered
    .slice(startIndex, startIndex + page_size)
    .map(toSessionListItem);

  return {
    items: cloneData(items),
    total,
    page: safePage,
    page_size,
    total_pages: totalPages,
    summary: computeSessionKpis(mockSessionsStore),
  };
}

export async function getAdminSessionDetail(sessionId) {
  if (!USE_MOCK_API) {
    return apiRequest(`/admin/sessions/${sessionId}`);
  }

  await delay(160);
  const found = mockSessionsStore.find((item) => item.id === sessionId);
  if (!found) {
    throw new SaneduApiError({
      status: 404,
      code: 'NOT_FOUND',
      message: 'Sesi tes tidak ditemukan.',
    });
  }
  return cloneData(found);
}

export async function regenerateSessionAi(sessionId) {
  if (!USE_MOCK_API) {
    return apiRequest(`/admin/sessions/${sessionId}/regenerate`, {
      method: 'POST',
    });
  }

  await delay(650);
  const session = mockSessionsStore.find((item) => item.id === sessionId);
  if (!session) {
    throw new SaneduApiError({
      status: 404,
      code: 'NOT_FOUND',
      message: 'Sesi tes tidak ditemukan.',
    });
  }
  if (session.result_released_at !== null) {
    throw new SaneduApiError({
      status: 409,
      code: 'RESULT_ALREADY_RELEASED',
      message: SANEDU_ERROR_MESSAGES.RESULT_ALREADY_RELEASED,
    });
  }
  if (session.ai.latest_status === 'pending') {
    throw new SaneduApiError({
      status: 409,
      code: 'AI_ALREADY_PENDING',
      message: SANEDU_ERROR_MESSAGES.AI_ALREADY_PENDING,
    });
  }
  if (session.status === 'in_progress') {
    throw new SaneduApiError({
      status: 400,
      code: 'INVALID_INPUT',
      message: 'Sesi tes masih berjalan sehingga belum dapat diproses AI.',
    });
  }

  mockSequenceCounter += 1;
  const nowIso = new Date().toISOString();
  const hadReview = session.ai.review_status !== 'none';
  const topTalent = session.scores.find(
    (item) => item.domain === 'talent' && item.is_top
  );
  const topInterest = session.scores.find(
    (item) => item.domain === 'interest' && item.is_top
  );

  const fallbackRecommendations =
    session.ai.draft?.recommendations || [
      {
        rank: 1,
        major: 'Teknik Informatika',
        field: 'Saintek',
        reason:
          'Selaras dengan ketajaman penalaran logis dan pemecahan masalah berbasis sistem terstruktur.',
        related_dimensions: [
          topTalent?.category || 'LOG',
          topInterest?.category || 'I',
          'C',
        ],
      },
      {
        rank: 2,
        major: 'Sistem Informasi',
        field: 'Saintek',
        reason:
          'Menghubungkan analisis kebutuhan pengguna dengan perancangan solusi teknologi yang efektif.',
        related_dimensions: [topTalent?.category || 'LOG', 'INTER', 'I'],
      },
      {
        rank: 3,
        major: 'Teknik Industri',
        field: 'Saintek',
        reason:
          'Memadukan optimasi proses, analisis data kuantitatif, dan efisiensi operasional.',
        related_dimensions: ['LOG', 'R', 'C'],
      },
    ];

  const refreshedInterpretation = `Pembaruan analisis (${mockSequenceCounter}): Peserta memperlihatkan keunggulan utama pada ${topTalent ? `${topTalent.name} (${topTalent.category})` : 'penalaran analitis'} dan minat dominan ${topInterest ? `${topInterest.name} (${topInterest.category})` : 'investigatif'}. Kombinasi skor ini mengindikasikan kesiapan kuat untuk studi terapan yang menuntut konsistensi analitis, kemandirian belajar, serta pengembangan proyek nyata.`;

  session.ai = {
    ...session.ai,
    latest_status: 'ready',
    error_code: null,
    review_outdated: hadReview,
    draft: {
      recommendation_id: `rec_${session.id}_v${mockSequenceCounter}`,
      model_name: 'gemini-2.5-pro',
      prompt_version: 'v0.2.5',
      created_at: nowIso,
      interpretation: refreshedInterpretation,
      recommendations: fallbackRecommendations,
    },
  };

  session.recommended_majors = fallbackRecommendations.map((rec) => ({
    rank: rec.rank,
    major: rec.major,
    field: rec.field,
  }));

  return cloneData(session);
}

export async function reviewRecommendation(
  recommendationId,
  { status, final_text }
) {
  if (!USE_MOCK_API) {
    const payload =
      status === 'rejected' ? { status } : { status, final_text };
    return apiRequest(`/admin/recommendations/${recommendationId}/review`, {
      method: 'POST',
      body: payload,
    });
  }

  await delay(260);
  const session = mockSessionsStore.find(
    (item) => item.ai?.draft?.recommendation_id === recommendationId
  );

  if (!session) {
    throw new SaneduApiError({
      status: 404,
      code: 'NOT_FOUND',
      message: 'Draf rekomendasi tidak ditemukan.',
    });
  }

  if (session.result_released_at !== null) {
    throw new SaneduApiError({
      status: 409,
      code: 'RESULT_ALREADY_RELEASED',
      message: SANEDU_ERROR_MESSAGES.RESULT_ALREADY_RELEASED,
    });
  }

  if (!['approved', 'edited', 'rejected'].includes(status)) {
    throw new SaneduApiError({
      status: 400,
      code: 'INVALID_INPUT',
      message: 'Status review tidak valid.',
    });
  }

  const trimmedText = typeof final_text === 'string' ? final_text.trim() : '';
  if (status !== 'rejected' && (trimmedText.length < 1 || trimmedText.length > 4000)) {
    throw new SaneduApiError({
      status: 400,
      code: 'INVALID_INPUT',
      message: 'Teks akhir wajib diisi antara 1 hingga 4000 karakter.',
    });
  }

  const nowIso = new Date().toISOString();
  session.ai.review_status = status;
  session.ai.review_outdated = false;
  session.ai.review = {
    recommendation_id: recommendationId,
    status,
    final_text: status === 'rejected' ? null : trimmedText,
    reviewed_by: MOCK_AUTH_ME_RESPONSE.email,
    reviewed_at: nowIso,
  };

  return cloneData(session);
}

export async function releaseSessionResult(sessionId) {
  if (!USE_MOCK_API) {
    return apiRequest(`/admin/sessions/${sessionId}/release`, {
      method: 'POST',
    });
  }

  await delay(300);
  const session = mockSessionsStore.find((item) => item.id === sessionId);
  if (!session) {
    throw new SaneduApiError({
      status: 404,
      code: 'NOT_FOUND',
      message: 'Sesi tes tidak ditemukan.',
    });
  }
  if (session.result_released_at !== null) {
    throw new SaneduApiError({
      status: 409,
      code: 'RESULT_ALREADY_RELEASED',
      message: SANEDU_ERROR_MESSAGES.RESULT_ALREADY_RELEASED,
    });
  }
  if (session.status === 'in_progress') {
    throw new SaneduApiError({
      status: 400,
      code: 'INVALID_INPUT',
      message: 'Sesi masih berjalan dan belum selesai dinilai.',
    });
  }

  session.result_released_at = new Date().toISOString();
  session.status = 'reviewed';

  return cloneData(session);
}

export async function getUsers({
  q = '',
  role = 'all',
  page = 1,
  page_size = 8,
} = {}) {
  if (!USE_MOCK_API) {
    return apiRequest('/users', {
      params: { q, role, page, page_size },
    });
  }

  await delay(180);
  const query = q.trim().toLowerCase();

  const filtered = mockUsersStore.filter((user) => {
    if (role !== 'all' && user.role !== role) return false;
    if (query) {
      const matchName = user.full_name.toLowerCase().includes(query);
      const matchEmail = user.email.toLowerCase().includes(query);
      const matchCode = (user.participant_code || '')
        .toLowerCase()
        .includes(query);
      if (!matchName && !matchEmail && !matchCode) return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / page_size));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * page_size;
  const data = filtered.slice(startIndex, startIndex + page_size);

  return {
    data: cloneData(data),
    meta: {
      page: safePage,
      page_size,
      total,
      total_pages: totalPages,
    },
  };
}

export async function createUser({ full_name, email, role, password }) {
  if (!USE_MOCK_API) {
    return apiRequest('/users', {
      method: 'POST',
      body: { full_name, email, role, password },
    });
  }

  await delay(240);
  const normalizedEmail = email.trim().toLowerCase();
  if (!full_name?.trim() || !normalizedEmail || !password || password.length < 8) {
    throw new SaneduApiError({
      status: 400,
      code: 'INVALID_INPUT',
      message: 'Nama, email, dan kata sandi (minimal 8 karakter) wajib valid.',
    });
  }

  const duplicate = mockUsersStore.some(
    (user) => user.email.toLowerCase() === normalizedEmail
  );
  if (duplicate) {
    throw new SaneduApiError({
      status: 409,
      code: 'EMAIL_ALREADY_REGISTERED',
      message: SANEDU_ERROR_MESSAGES.EMAIL_ALREADY_REGISTERED,
    });
  }

  mockSequenceCounter += 1;
  const newUser = {
    id: `usr_${role === 'consultant' ? 'con' : 'stu'}_${mockSequenceCounter}`,
    full_name: full_name.trim(),
    email: normalizedEmail,
    role,
    participant_code: role === 'student' ? generateMockParticipantCode() : null,
    created_at: new Date().toISOString(),
  };

  mockUsersStore = [newUser, ...mockUsersStore];
  return cloneData(newUser);
}

export async function updateUser(userId, { full_name, email, role, password }) {
  if (!USE_MOCK_API) {
    const body = { full_name, email, role };
    if (password) body.password = password;
    return apiRequest(`/users/${userId}`, {
      method: 'PATCH',
      body,
    });
  }

  await delay(220);
  const index = mockUsersStore.findIndex((item) => item.id === userId);
  if (index === -1) {
    throw new SaneduApiError({
      status: 404,
      code: 'NOT_FOUND',
      message: 'Pengguna tidak ditemukan.',
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!full_name?.trim() || !normalizedEmail) {
    throw new SaneduApiError({
      status: 400,
      code: 'INVALID_INPUT',
      message: 'Nama lengkap dan email wajib diisi.',
    });
  }
  if (password && password.length < 8) {
    throw new SaneduApiError({
      status: 400,
      code: 'INVALID_INPUT',
      message: 'Kata sandi baru minimal 8 karakter.',
    });
  }

  const duplicate = mockUsersStore.some(
    (user) => user.id !== userId && user.email.toLowerCase() === normalizedEmail
  );
  if (duplicate) {
    throw new SaneduApiError({
      status: 409,
      code: 'EMAIL_ALREADY_REGISTERED',
      message: SANEDU_ERROR_MESSAGES.EMAIL_ALREADY_REGISTERED,
    });
  }

  const current = mockUsersStore[index];
  const updated = {
    ...current,
    full_name: full_name.trim(),
    email: normalizedEmail,
    role,
    participant_code:
      role === 'student'
        ? current.participant_code || generateMockParticipantCode()
        : null,
  };

  mockUsersStore[index] = updated;
  return cloneData(updated);
}

export async function deleteUser(userId) {
  if (!USE_MOCK_API) {
    return apiRequest(`/users/${userId}`, {
      method: 'DELETE',
    });
  }

  await delay(200);
  const exists = mockUsersStore.some((item) => item.id === userId);
  if (!exists) {
    throw new SaneduApiError({
      status: 404,
      code: 'NOT_FOUND',
      message: 'Pengguna tidak ditemukan.',
    });
  }

  mockUsersStore = mockUsersStore.filter((item) => item.id !== userId);
  return { deleted: true, id: userId };
}
