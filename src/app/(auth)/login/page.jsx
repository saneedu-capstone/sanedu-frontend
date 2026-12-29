import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Masuk Akun — Sanedu',
  description:
    'Masuk ke akun Sanedu untuk melanjutkan tes minat & bakat RIASEC, melihat laporan hasil analisis jurusan kuliah, atau mengakses dashboard konsultan.',
};

export default function LoginPage() {
  return <LoginForm />;
}
