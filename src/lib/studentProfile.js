export const DEFAULT_STUDENT_PROFILE = {
  id: 'std-001',
  fullName: 'Budi Santoso',
  email: 'budi.santoso@siswa.sch.id',
  schoolName: 'SMAN 1 Serang',
  grade: 'Kelas 12',
  major: 'IPA / Saintek',
  role: 'Siswa',
  isActive: true,
  statusLabel: 'Pendaftaran Aktif',
};

export const STUDENT_GRADE_OPTIONS = [
  'Kelas 10',
  'Kelas 11',
  'Kelas 12',
  'Alumni / Gap Year',
];

export const STUDENT_MAJOR_OPTIONS = [
  'IPA / Saintek',
  'IPS / Soshum',
  'SMK Teknik / TI',
  'SMK Bisnis / Akuntansi',
  'Kurikulum Merdeka (Umum)',
];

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

/**
 * Normalizes student profile state so both backend-ready fields
 * (fullName, email, schoolName, grade, major) and UI fields (name, initial, school)
 * stay synchronized across all dashboard components.
 */
export function normalizeStudentProfile(rawProfile = {}) {
  const fullName = String(
    rawProfile.fullName || rawProfile.name || DEFAULT_STUDENT_PROFILE.fullName
  ).trim();
  const schoolName = String(
    rawProfile.schoolName ||
      rawProfile.school ||
      DEFAULT_STUDENT_PROFILE.schoolName
  ).trim();
  const email = String(
    rawProfile.email || DEFAULT_STUDENT_PROFILE.email
  ).trim();
  const grade = rawProfile.grade || DEFAULT_STUDENT_PROFILE.grade;
  const major = rawProfile.major || DEFAULT_STUDENT_PROFILE.major;

  return {
    ...DEFAULT_STUDENT_PROFILE,
    ...rawProfile,
    fullName,
    email,
    schoolName,
    grade,
    major,
    name: getFirstName(fullName),
    initial: getAvatarInitial(fullName),
    school: schoolName,
  };
}

/**
 * Backend-ready profile update handler.
 * Payload contract aligns with `PATCH /users/profile`.
 */
export async function updateStudentProfile(payload) {
  const requestBody = {
    fullName: String(payload.fullName || '').trim(),
    schoolName: String(payload.schoolName || '').trim(),
    grade: payload.grade,
    major: payload.major,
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
