import { connection } from 'next/server';
import AdminDashboard from '@/components/admin/AdminDashboard';
import { mockAdminOverview, mockAdminStudents } from '@/data/mockAdminStudents';
import { formatAdminDate } from '@/lib/adminStudentResults';

export const metadata = {
  title: 'Data & Hasil Tes Siswa — Admin Sanedu',
  description: 'Pantau progres asesmen dan hasil tes minat bakat siswa Sanedu.',
};

export default async function AdminDashboardPage() {
  await connection();
  const today = new Date();

  return (
    <AdminDashboard
      students={mockAdminStudents}
      overview={mockAdminOverview}
      today={{ label: formatAdminDate(today), dateTime: today.toISOString() }}
    />
  );
}
