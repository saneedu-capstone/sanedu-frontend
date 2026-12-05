'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  School,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  STUDENT_GRADE_OPTIONS,
  STUDENT_MAJOR_OPTIONS,
  getAvatarInitial,
  updateStudentPassword,
  updateStudentProfile,
} from '@/lib/studentProfile';
import { cn } from '@/lib/utils';

const INPUT_BASE_CLASS =
  'h-11 w-full rounded-xl border bg-white text-sm text-[#0A1931] placeholder:text-[13px] placeholder:text-slate-400 outline-none transition-all focus:ring-4';

const INPUT_STATE_CLASS = {
  normal:
    'border-slate-200 hover:border-slate-300 focus:border-[#0055CC] focus:ring-[#0055CC]/10',
  error: 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10',
};

function PasswordInputField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
  hint,
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[13px] font-semibold text-[#0A1931]"
      >
        {label}
      </label>

      <div className="relative">
        <Lock
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#64748B]"
        />

        <input
          id={id}
          name={name}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            INPUT_BASE_CLASS,
            'pr-10 pl-9 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
            error ? INPUT_STATE_CLASS.error : INPUT_STATE_CLASS.normal
          )}
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          disabled={disabled}
          aria-label={
            showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
          }
          aria-pressed={showPassword}
          className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0055CC] disabled:pointer-events-none"
        >
          {showPassword ? (
            <EyeOff className="size-4" aria-hidden="true" />
          ) : (
            <Eye className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-rose-600"
        >
          {error}
        </p>
      ) : (
        hint || null
      )}
    </div>
  );
}

export default function ProfileAccountModal({
  studentProfile,
  onClose,
  onProfileSaved,
}) {
  const [activeTab, setActiveTab] = useState('profile');

  // Tab 1: Data Siswa
  const [profileForm, setProfileForm] = useState({
    fullName: studentProfile.fullName || 'Budi Santoso',
    email: studentProfile.email || 'budi.santoso@siswa.sch.id',
    schoolName: studentProfile.schoolName || 'SMAN 1 Serang',
    grade: studentProfile.grade || 'Kelas 12',
    major: studentProfile.major || 'IPA / Saintek',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Tab 2: Keamanan Akun (Ganti Kata Sandi)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const isBusy = isSavingProfile || isSavingPassword;
  const previewInitial = getAvatarInitial(profileForm.fullName);
  const previewName = profileForm.fullName.trim() || 'Siswa Sanedu';

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isBusy) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBusy, onClose]);

  const handleBackdropClose = () => {
    if (isBusy) return;
    onClose();
  };

  const handleProfileChange = (field) => (event) => {
    const nextValue = event.target.value;
    setProfileForm((prev) => ({ ...prev, [field]: nextValue }));
    if (profileErrors[field]) {
      setProfileErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateProfileForm = () => {
    const nextErrors = {};
    const trimmedName = profileForm.fullName.trim();
    const trimmedSchool = profileForm.schoolName.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Nama lengkap wajib diisi';
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Nama lengkap minimal 2 karakter';
    }

    if (!trimmedSchool) {
      nextErrors.schoolName = 'Asal sekolah wajib diisi';
    } else if (trimmedSchool.length < 3) {
      nextErrors.schoolName = 'Nama sekolah minimal 3 karakter';
    }

    if (!profileForm.grade) {
      nextErrors.grade = 'Pilih kelas saat ini';
    }

    if (!profileForm.major) {
      nextErrors.major = 'Pilih peminatan atau jurusan';
    }

    setProfileErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    if (isBusy) return;
    if (!validateProfileForm()) return;

    setIsSavingProfile(true);
    try {
      const updatedFields = await updateStudentProfile(profileForm);
      onProfileSaved(updatedFields);
      toast.success('Profil berhasil diperbarui');
      onClose();
    } catch {
      toast.error('Gagal memperbarui profil. Silakan coba lagi.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordChange = (field) => (event) => {
    const nextValue = event.target.value;
    setPasswordForm((prev) => {
      const updated = { ...prev, [field]: nextValue };

      setPasswordErrors((prevErrors) => {
        const nextErrors = { ...prevErrors, [field]: '' };
        if (
          (field === 'newPassword' || field === 'confirmNewPassword') &&
          updated.confirmNewPassword &&
          updated.newPassword === updated.confirmNewPassword
        ) {
          nextErrors.confirmNewPassword = '';
        }
        return nextErrors;
      });

      return updated;
    });
  };

  const validatePasswordForm = () => {
    const nextErrors = {};

    if (!passwordForm.currentPassword) {
      nextErrors.currentPassword = 'Kata sandi saat ini wajib diisi';
    }

    if (!passwordForm.newPassword) {
      nextErrors.newPassword = 'Kata sandi baru wajib diisi';
    } else if (passwordForm.newPassword.length < 8) {
      nextErrors.newPassword = 'Kata sandi baru minimal 8 karakter';
    } else if (passwordForm.newPassword === passwordForm.currentPassword) {
      nextErrors.newPassword =
        'Kata sandi baru harus berbeda dari kata sandi saat ini';
    }

    if (!passwordForm.confirmNewPassword) {
      nextErrors.confirmNewPassword = 'Konfirmasi kata sandi baru wajib diisi';
    } else if (passwordForm.confirmNewPassword !== passwordForm.newPassword) {
      nextErrors.confirmNewPassword = 'Konfirmasi kata sandi tidak cocok';
    }

    setPasswordErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    if (isBusy) return;
    if (!validatePasswordForm()) return;

    setIsSavingPassword(true);
    try {
      await updateStudentPassword(passwordForm);
      toast.success('Kata sandi berhasil diperbarui');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: '',
      });
      onClose();
    } catch {
      toast.error('Gagal memperbarui kata sandi. Silakan coba lagi.');
    } finally {
      setIsSavingPassword(false);
    }
  };

  const hasMinLength = passwordForm.newPassword.length >= 8;
  const passwordsMatch =
    Boolean(passwordForm.newPassword) &&
    Boolean(passwordForm.confirmNewPassword) &&
    passwordForm.newPassword === passwordForm.confirmNewPassword;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1931]/40 p-4 backdrop-blur-xs"
      onClick={handleBackdropClose}
    >
      <div
        className="max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl md:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4">
          <h2
            id="profile-modal-title"
            className="text-xl font-bold text-[#0A1931]"
          >
            Pengaturan Profil Siswa
          </h2>

          <button
            type="button"
            onClick={handleBackdropClose}
            disabled={isBusy}
            aria-label="Tutup pengaturan profil"
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0A1931] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:pointer-events-none disabled:opacity-50"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Switcher Ringkas */}
        <div
          role="tablist"
          aria-label="Kategori pengaturan akun"
          className="my-5 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            id="tab-data-siswa"
            aria-selected={activeTab === 'profile'}
            aria-controls="panel-data-siswa"
            disabled={isBusy}
            onClick={() => setActiveTab('profile')}
            className={cn(
              'cursor-pointer rounded-lg px-3 py-2 text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0055CC]',
              activeTab === 'profile'
                ? 'bg-white font-semibold text-[#0A1931] shadow-sm'
                : 'font-medium text-[#64748B] hover:text-[#0A1931]'
            )}
          >
            Data Siswa
          </button>

          <button
            type="button"
            role="tab"
            id="tab-keamanan-akun"
            aria-selected={activeTab === 'security'}
            aria-controls="panel-keamanan-akun"
            disabled={isBusy}
            onClick={() => setActiveTab('security')}
            className={cn(
              'cursor-pointer rounded-lg px-3 py-2 text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0055CC]',
              activeTab === 'security'
                ? 'bg-white font-semibold text-[#0A1931] shadow-sm'
                : 'font-medium text-[#64748B] hover:text-[#0A1931]'
            )}
          >
            Keamanan Akun
          </button>
        </div>

        {/* Tab 1: Data Siswa */}
        {activeTab === 'profile' ? (
          <form
            id="panel-data-siswa"
            role="tabpanel"
            aria-labelledby="tab-data-siswa"
            onSubmit={handleProfileSubmit}
            noValidate
          >
            {/* Avatar Inisial + Info Badge */}
            <div className="mb-5 flex items-center gap-3.5 rounded-2xl border border-slate-200/70 bg-[#FAFAFC] p-3.5">
              <div
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#0055CC] text-lg font-bold text-white shadow-xs"
              >
                {previewInitial}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-[#0A1931]">
                  {previewName}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0055CC]/15 bg-[#EBF3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0055CC]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-emerald-500"
                    />
                    Akun Siswa Aktif
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {/* 1. Nama Lengkap */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-full-name"
                  className="block text-[13px] font-semibold text-[#0A1931]"
                >
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#64748B]"
                  />
                  <input
                    id="profile-full-name"
                    name="fullName"
                    type="text"
                    value={profileForm.fullName}
                    onChange={handleProfileChange('fullName')}
                    placeholder="Contoh: Budi Santoso"
                    autoComplete="name"
                    disabled={isSavingProfile}
                    aria-invalid={Boolean(profileErrors.fullName)}
                    aria-describedby={
                      profileErrors.fullName
                        ? 'profile-full-name-error'
                        : undefined
                    }
                    className={cn(
                      INPUT_BASE_CLASS,
                      'pr-3.5 pl-9 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
                      profileErrors.fullName
                        ? INPUT_STATE_CLASS.error
                        : INPUT_STATE_CLASS.normal
                    )}
                  />
                </div>
                {profileErrors.fullName && (
                  <p
                    id="profile-full-name-error"
                    role="alert"
                    className="text-xs font-medium text-rose-600"
                  >
                    {profileErrors.fullName}
                  </p>
                )}
              </div>

              {/* 2. Email Siswa (Read-only / Disabled) */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-email"
                  className="block text-[13px] font-semibold text-[#0A1931]"
                >
                  Email Siswa
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="profile-email"
                    name="email"
                    type="email"
                    value={profileForm.email}
                    readOnly
                    disabled
                    aria-describedby="profile-email-hint"
                    className="h-11 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 pr-9 pl-9 text-sm text-slate-400 outline-none"
                  />
                  <Lock
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-slate-400"
                  />
                </div>
                <p id="profile-email-hint" className="text-xs text-[#64748B]">
                  Email digunakan untuk masuk dan tidak dapat diubah
                </p>
              </div>

              {/* 3. Asal Sekolah (SMA/SMK) */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-school-name"
                  className="block text-[13px] font-semibold text-[#0A1931]"
                >
                  Asal Sekolah (SMA/SMK)
                </label>
                <div className="relative">
                  <School
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#64748B]"
                  />
                  <input
                    id="profile-school-name"
                    name="schoolName"
                    type="text"
                    value={profileForm.schoolName}
                    onChange={handleProfileChange('schoolName')}
                    placeholder="Contoh: SMAN 1 Serang / SMKN 1 Pandeglang"
                    autoComplete="organization"
                    disabled={isSavingProfile}
                    aria-invalid={Boolean(profileErrors.schoolName)}
                    aria-describedby={
                      profileErrors.schoolName
                        ? 'profile-school-name-error'
                        : undefined
                    }
                    className={cn(
                      INPUT_BASE_CLASS,
                      'pr-3.5 pl-9 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
                      profileErrors.schoolName
                        ? INPUT_STATE_CLASS.error
                        : INPUT_STATE_CLASS.normal
                    )}
                  />
                </div>
                {profileErrors.schoolName && (
                  <p
                    id="profile-school-name-error"
                    role="alert"
                    className="text-xs font-medium text-rose-600"
                  >
                    {profileErrors.schoolName}
                  </p>
                )}
              </div>

              {/* 4. Kelas & Jurusan */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col justify-between space-y-1.5">
                  <label
                    htmlFor="profile-grade"
                    className="block text-[13px] font-semibold text-[#0A1931]"
                  >
                    Kelas
                  </label>
                  <div className="relative">
                    <select
                      id="profile-grade"
                      name="grade"
                      value={profileForm.grade}
                      onChange={handleProfileChange('grade')}
                      disabled={isSavingProfile}
                      aria-invalid={Boolean(profileErrors.grade)}
                      className={cn(
                        INPUT_BASE_CLASS,
                        'cursor-pointer appearance-none pr-8 pl-3 text-[13px] disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 sm:text-sm',
                        profileErrors.grade
                          ? INPUT_STATE_CLASS.error
                          : INPUT_STATE_CLASS.normal
                      )}
                    >
                      {STUDENT_GRADE_OPTIONS.map((gradeOption) => (
                        <option key={gradeOption} value={gradeOption}>
                          {gradeOption}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-[#64748B]"
                    />
                  </div>
                  {profileErrors.grade && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-600"
                    >
                      {profileErrors.grade}
                    </p>
                  )}
                </div>

                <div className="flex flex-col justify-between space-y-1.5">
                  <label
                    htmlFor="profile-major"
                    className="block text-[13px] font-semibold text-[#0A1931]"
                  >
                    Peminatan / Jurusan Sekolah
                  </label>
                  <div className="relative">
                    <select
                      id="profile-major"
                      name="major"
                      value={profileForm.major}
                      onChange={handleProfileChange('major')}
                      disabled={isSavingProfile}
                      aria-invalid={Boolean(profileErrors.major)}
                      className={cn(
                        INPUT_BASE_CLASS,
                        'cursor-pointer appearance-none pr-8 pl-3 text-[13px] disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 sm:text-sm',
                        profileErrors.major
                          ? INPUT_STATE_CLASS.error
                          : INPUT_STATE_CLASS.normal
                      )}
                    >
                      {STUDENT_MAJOR_OPTIONS.map((majorOption) => (
                        <option key={majorOption} value={majorOption}>
                          {majorOption}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-[#64748B]"
                    />
                  </div>
                  {profileErrors.major && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-600"
                    >
                      {profileErrors.major}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Tombol Aksi Bawah */}
            <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={handleBackdropClose}
                disabled={isSavingProfile}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A1931] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Batal
              </button>

              <button
                type="submit"
                disabled={isSavingProfile}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0055CC] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#003F99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSavingProfile ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <span>Simpan Perubahan</span>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Tab 2: Keamanan Akun (Ganti Kata Sandi) */
          <form
            id="panel-keamanan-akun"
            role="tabpanel"
            aria-labelledby="tab-keamanan-akun"
            onSubmit={handlePasswordSubmit}
            noValidate
          >
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-[#0055CC]/15 bg-[#EBF3FF]/60 p-3.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0055CC] shadow-2xs">
                <ShieldCheck className="size-4.5" aria-hidden="true" />
              </div>
              <p className="text-xs leading-relaxed text-[#0A1931]">
                Gunakan kata sandi yang kuat minimal{' '}
                <span className="font-semibold">8 karakter</span> agar akun dan
                laporan asesmenmu tetap terlindungi.
              </p>
            </div>

            <div className="space-y-4">
              <PasswordInputField
                id="current-password"
                name="currentPassword"
                label="Kata Sandi Saat Ini"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange('currentPassword')}
                placeholder="Masukkan kata sandi saat ini"
                autoComplete="current-password"
                error={passwordErrors.currentPassword}
                disabled={isSavingPassword}
              />

              <PasswordInputField
                id="new-password"
                name="newPassword"
                label="Kata Sandi Baru"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange('newPassword')}
                placeholder="Minimal 8 karakter"
                autoComplete="new-password"
                error={passwordErrors.newPassword}
                disabled={isSavingPassword}
                hint={
                  <p
                    className={cn(
                      'inline-flex items-center gap-1 text-xs',
                      hasMinLength
                        ? 'font-medium text-emerald-600'
                        : 'text-[#64748B]'
                    )}
                  >
                    {hasMinLength && (
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                    )}
                    <span>Minimal 8 karakter</span>
                  </p>
                }
              />

              <PasswordInputField
                id="confirm-new-password"
                name="confirmNewPassword"
                label="Konfirmasi Kata Sandi Baru"
                value={passwordForm.confirmNewPassword}
                onChange={handlePasswordChange('confirmNewPassword')}
                placeholder="Ulangi kata sandi baru"
                autoComplete="new-password"
                error={passwordErrors.confirmNewPassword}
                disabled={isSavingPassword}
                hint={
                  passwordsMatch ? (
                    <p className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      <span>Kata sandi baru cocok</span>
                    </p>
                  ) : null
                }
              />
            </div>

            {/* Tombol Aksi Bawah */}
            <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={handleBackdropClose}
                disabled={isSavingPassword}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A1931] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Batal
              </button>

              <button
                type="submit"
                disabled={isSavingPassword}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0055CC] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#003F99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSavingPassword ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Memperbarui...</span>
                  </>
                ) : (
                  <span>Perbarui Kata Sandi</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
