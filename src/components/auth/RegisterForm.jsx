'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  School,
  User,
} from 'lucide-react';
import { AuthInputField, AuthSelectField } from './AuthFields';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GRADE_OPTIONS = [
  { value: 'Kelas 10 SMA/SMK', label: 'Kelas 10 SMA/SMK' },
  { value: 'Kelas 11 SMA/SMK', label: 'Kelas 11 SMA/SMK' },
  { value: 'Kelas 12 SMA/SMK', label: 'Kelas 12 SMA/SMK' },
  { value: 'Gap Year / Alumni', label: 'Gap Year / Alumni' },
];

export default function RegisterForm() {
  const router = useRouter();
  const timersRef = useRef([]);

  const [formData, setFormData] = useState({
    fullName: '',
    school: '',
    gradeLevel: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId));
    };
  }, []);

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setFormData((prev) => {
      const updated = { ...prev, [field]: nextValue };

      setErrors((prevErrors) => {
        const nextErrors = { ...prevErrors, [field]: '' };
        if (
          (field === 'password' || field === 'confirmPassword') &&
          updated.confirmPassword &&
          updated.password === updated.confirmPassword
        ) {
          nextErrors.confirmPassword = '';
        }
        return nextErrors;
      });

      return updated;
    });
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedSchool = formData.school.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Nama lengkap wajib diisi';
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Nama lengkap minimal 2 karakter';
    }

    if (!trimmedSchool) {
      nextErrors.school = 'Asal sekolah wajib diisi';
    }

    if (!formData.gradeLevel) {
      nextErrors.gradeLevel = 'Pilih kelas atau jenjang';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Email wajib diisi';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Format email belum valid';
    }

    if (!formData.password) {
      nextErrors.password = 'Kata sandi wajib diisi';
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Minimal 6 karakter';
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Konfirmasi sandi wajib diisi';
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Kata sandi tidak cocok';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting || submitSuccess) return;
    if (!validate()) return;

    setIsSubmitting(true);

    // TODO: Integrasikan endpoint API register backend & penyimpanan token sesi
    const submitTimer = setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);

      const redirectTimer = setTimeout(() => {
        router.push('/siswa/dashboard');
      }, 600);
      timersRef.current.push(redirectTimer);
    }, 900);

    timersRef.current.push(submitTimer);
  };

  const passwordsMatch =
    Boolean(formData.password) &&
    Boolean(formData.confirmPassword) &&
    formData.password === formData.confirmPassword;

  const confirmHint = passwordsMatch ? (
    <p className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
      <CheckCircle2 className="size-3.5" aria-hidden="true" />
      <span>Kata sandi cocok</span>
    </p>
  ) : null;

  return (
    <div className="rounded-3xl border border-slate-200/85 bg-white/95 p-6 shadow-[0_20px_50px_-15px_rgba(10,25,49,0.09)] backdrop-blur-sm sm:p-7">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#0A1931] sm:text-[1.65rem]">
          Buat Akun Siswa Baru
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
          Lengkapi data singkat di bawah ini untuk memulai tes minat &amp;
          bakat.
        </p>
      </div>

      {/* Success Banner */}
      {submitSuccess && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>Akun berhasil dibuat! Mengarahkan ke dashboard tes...</span>
        </div>
      )}

      {/* Compact Register Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
        <AuthInputField
          id="register-fullname"
          name="fullName"
          label="Nama Lengkap"
          value={formData.fullName}
          onChange={handleFieldChange('fullName')}
          placeholder="Contoh: Budi Santoso"
          icon={User}
          autoComplete="name"
          error={errors.fullName}
          disabled={isSubmitting || submitSuccess}
          compact
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AuthInputField
            id="register-school"
            name="school"
            label="Asal Sekolah"
            value={formData.school}
            onChange={handleFieldChange('school')}
            placeholder="Contoh: SMAN 1 Serang"
            icon={School}
            autoComplete="organization"
            error={errors.school}
            disabled={isSubmitting || submitSuccess}
            compact
          />

          <AuthSelectField
            id="register-grade"
            name="gradeLevel"
            label="Kelas / Jenjang"
            value={formData.gradeLevel}
            onChange={handleFieldChange('gradeLevel')}
            options={GRADE_OPTIONS}
            placeholder="Pilih kelas / jenjang"
            icon={GraduationCap}
            error={errors.gradeLevel}
            disabled={isSubmitting || submitSuccess}
            compact
          />
        </div>

        <AuthInputField
          id="register-email"
          name="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleFieldChange('email')}
          placeholder="nama@email.com"
          icon={Mail}
          autoComplete="email"
          error={errors.email}
          disabled={isSubmitting || submitSuccess}
          compact
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AuthInputField
            id="register-password"
            name="password"
            label="Kata Sandi"
            type="password"
            value={formData.password}
            onChange={handleFieldChange('password')}
            placeholder="Min. 6 karakter"
            icon={Lock}
            autoComplete="new-password"
            error={errors.password}
            disabled={isSubmitting || submitSuccess}
            compact
          />

          <AuthInputField
            id="register-confirm-password"
            name="confirmPassword"
            label="Konfirmasi Sandi"
            type="password"
            value={formData.confirmPassword}
            onChange={handleFieldChange('confirmPassword')}
            placeholder="Ulangi kata sandi"
            icon={Lock}
            autoComplete="new-password"
            error={errors.confirmPassword}
            hint={confirmHint}
            disabled={isSubmitting || submitSuccess}
            compact
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || submitSuccess}
          className="group mt-1.5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0055CC] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,85,204,0.45)] transition-all hover:bg-[#003F99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Mendaftarkan Akun...</span>
            </>
          ) : submitSuccess ? (
            <>
              <CheckCircle2 className="size-4" aria-hidden="true" />
              <span>Akun Terdaftar</span>
            </>
          ) : (
            <>
              <span>Daftar &amp; Mulai Tes</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      {/* Footer Link */}
      <p className="mt-5 text-center text-sm text-[#64748B]">
        Sudah punya akun?{' '}
        <Link
          href="/login"
          className="font-semibold text-[#0055CC] transition-colors hover:text-[#003F99]"
        >
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
