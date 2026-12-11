export const DEFAULT_STUDENT_PROFILE = {
  id: 'std-001',
  name: 'Budi Santoso',
  email: 'budi.santoso@siswa.sch.id',
  role: 'Siswa',
};

/**
 * Extracts a short display first name from a student's full name.
 */
export function getFirstName(fullName) {
  const trimmed = String(fullName || '').trim();
  if (!trimmed) return 'Siswa';
  return trimmed.split(/\s+/)[0];
}

/**
 * Extracts a single uppercase initial character for the avatar badge.
 */
export function getAvatarInitial(fullName) {
  const trimmed = String(fullName || '').trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : 'S';
}

export function normalizeStudentProfile(rawProfile = {}) {
  return {
    id: rawProfile.id ?? DEFAULT_STUDENT_PROFILE.id,
    name: String(
      rawProfile.fullName || rawProfile.name || DEFAULT_STUDENT_PROFILE.name
    ).trim(),
    email: String(rawProfile.email || DEFAULT_STUDENT_PROFILE.email).trim(),
    role: rawProfile.role ?? DEFAULT_STUDENT_PROFILE.role,
  };
}

/**
 * Backend-ready profile update handler.
 * Payload contract aligns with `PATCH /users/profile`.
 */
export async function updateStudentProfile(payload) {
  const requestBody = {
    fullName: String(payload.fullName || '').trim(),
  };

  // TODO: Integrasikan dengan instance axios saat endpoint backend siap:
  // const { data } = await apiClient.patch('/users/profile', requestBody);
  // return data;
  await new Promise((resolve) => setTimeout(resolve, 250));
  return requestBody;
}

/**
 * Backend-ready password update handler.
 * Payload contract aligns with `PATCH /users/password`.
 */
export async function updateStudentPassword(payload) {
  const requestBody = {
    currentPassword: payload.currentPassword,
    newPassword: payload.newPassword,
  };

  // TODO: Integrasikan dengan instance axios saat endpoint backend siap:
  // const { data } = await apiClient.patch('/users/password', requestBody);
  // return data;
  await new Promise((resolve) => setTimeout(resolve, 250));
  return { success: true, updatedAt: new Date().toISOString() };
}
