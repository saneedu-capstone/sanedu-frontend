import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Masuk Akun — Sanedu',
  description:
    'Masuk ke akun siswa Sanedu untuk melanjutkan tes minat & bakat RIASEC serta melihat rekomendasi jurusan kuliah berbasis AI.',
};

export default function LoginPage() {
  return <LoginForm />;
}
