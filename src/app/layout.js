import { Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: 'Sanedu — Kenali Potensi Aslimu, Pilih Jurusan Tanpa Ragu',
  description:
    'Tes minat dan bakat interaktif untuk siswa SMA/SMK berbasis AI dan teori Holland Code (RIASEC). Dapatkan grafik potensi hingga rekomendasi jurusan kuliah dalam hitungan detik.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        {children}
        <Toaster theme="light" position="top-right" richColors />
      </body>
    </html>
  );
}
