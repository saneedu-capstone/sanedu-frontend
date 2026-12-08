'use client';

import { useState } from 'react';
import { CalendarDays, Menu } from 'lucide-react';
import AdminDrawer from './AdminDrawer';
import AdminOverview from './AdminOverview';
import AdminSidebar from './AdminSidebar';
import AdminStudentDrawer from './AdminStudentDrawer';
import AdminStudentsTable from './AdminStudentsTable';

const adminDashboardHref = '/admin/dashboard';

export default function AdminDashboard({ students, overview, today }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const query = search.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    const matchesStatus =
      statusFilter === 'all' || student.status === statusFilter;
    const matchesSearch = [student.fullName, student.schoolName].some((value) =>
      value.toLowerCase().includes(query)
    );
    return matchesStatus && matchesSearch;
  });

  function showDetail(student) {
    setSelectedStudent(student);
    setDetailOpen(true);
  }

  function closeNavigation() {
    setNavigationOpen(false);
  }

  return (
    <div className="flex min-h-dvh bg-[#FAFAFC] text-[#0A1931]">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto border-r border-slate-200/80 bg-white lg:flex lg:flex-col">
        <AdminSidebar activeHref={adminDashboardHref} />
      </aside>

      <div className="min-w-0 flex-1 bg-[radial-gradient(#cbd5e180_1px,transparent_1px)] bg-size-[24px_24px]">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex min-h-18 max-w-[1600px] items-center gap-3 px-4 py-3.5 sm:px-6 lg:py-4">
            <button
              type="button"
              aria-label="Buka navigasi admin"
              aria-haspopup="dialog"
              aria-expanded={navigationOpen}
              aria-controls="admin-mobile-navigation"
              onClick={() => setNavigationOpen(true)}
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-slate-200 bg-white text-[#0A1931] hover:bg-slate-50 lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-5 gap-y-1.5">
              <h1 className="text-lg leading-tight font-bold tracking-tight text-[#0A1931] md:text-xl">
                Monitoring &amp; Hasil Tes Siswa
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-semibold text-[#64748B] sm:text-xs">
                <time
                  dateTime={today.dateTime}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <CalendarDays aria-hidden="true" className="size-3.5" />
                  {today.label}
                </time>
                <span className="inline-flex items-center gap-1.5 border-l border-slate-200 pl-3 whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-100"
                  />
                  AI Engine Aktif
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8">
          <AdminOverview
            overview={overview}
            statusFilter={statusFilter}
            onFilterChange={setStatusFilter}
          />
          <AdminStudentsTable
            students={filteredStudents}
            totalStudents={students.length}
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onFilterChange={setStatusFilter}
            onSelect={showDetail}
          />
        </main>
      </div>

      <AdminDrawer
        id="admin-mobile-navigation"
        open={navigationOpen}
        onClose={closeNavigation}
        aria-label="Navigasi admin"
        side="left"
        className="max-w-72"
      >
        <AdminSidebar
          activeHref={adminDashboardHref}
          onNavigate={closeNavigation}
          onClose={closeNavigation}
        />
      </AdminDrawer>
      <AdminStudentDrawer
        student={selectedStudent}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </div>
  );
}
