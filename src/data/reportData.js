// TODO: Ganti konstanta mockReportData berikut dengan respons API AI backend
// (misal GET /api/assessments/latest-report) saat integrasi penuh siap.

export const mockReportData = {
  reportMeta: {
    id: 'SNE-2026-0842',
    completedAt: '24 Okt 2026',
    version: 'AI Engine v2.4',
  },
  studentProfile: {
    id: 'std-001',
    name: 'Budi Santoso',
    shortName: 'Budi',
    initial: 'B',
    school: 'SMAN 1 Serang',
    grade: 'Kelas XII',
  },
  hollandSummary: {
    code: 'IA',
    title: 'Investigative – Artistic',
    summary:
      'Pemikir analitis yang kreatif. Kamu unggul dalam memecahkan masalah secara terstruktur sekaligus menuangkan ide secara visual maupun digital.',
    keyStrengths: [
      {
        id: 'structured-thinking',
        label: 'Berpikir Terstruktur',
        tag: 'Logika',
        iconKey: 'layers',
      },
      {
        id: 'creative-visual',
        label: 'Kreatif & Visual',
        tag: 'Estetika',
        iconKey: 'penTool',
      },
      {
        id: 'research-analysis',
        label: 'Analisis Riset',
        tag: 'Eksplorasi',
        iconKey: 'microscope',
      },
    ],
  },
  // Urutan kanonis RIASEC mengikuti arah jarum jam pada grafik radar heksagon (dimulai dari atas)
  riasecDimensions: [
    {
      code: 'R',
      name: 'Realistic',
      subtitle: 'Praktis & Mekanis',
      score: 45,
      rank: 6,
      angleDeg: -90,
      statusLabel: 'Dimensi Pendukung',
      characterSummary:
        'Kamu tetap dapat bekerja dengan alat, perangkat keras, atau aktivitas lapangan ketika dibutuhkan, meski energimu jauh lebih optimal saat merancang konsep dan melakukan analisis.',
      learningPoints: [
        'Lebih nyaman memahami konsep teknis jika disertai visualisasi atau simulasi digital terlebih dahulu.',
        'Praktik langsung terasa efektif saat dikaitkan dengan eksperimen desain atau prototipe teknologi.',
      ],
    },
    {
      code: 'I',
      name: 'Investigative',
      subtitle: 'Analitik & Riset',
      score: 92,
      rank: 1,
      angleDeg: -30,
      statusLabel: 'Pilar Dominan #1',
      characterSummary:
        'Kamu memiliki rasa ingin tahu intelektual yang tinggi dan senang membedah persoalan kompleks hingga menemukan pola serta akar penyebabnya berbasis data.',
      learningPoints: [
        'Paling efektif belajar lewat studi kasus, eksperimen mandiri, dan panduan langkah demi langkah.',
        'Mudah menyerap materi abstrak ketika diberi ruang untuk bertanya "mengapa" dan menguji hipotesis.',
        'Cocok dengan tugas riset mendalam, pemecahan teka-teki logika, serta perancangan sistem.',
      ],
    },
    {
      code: 'A',
      name: 'Artistic',
      subtitle: 'Kreatif & Ekspresif',
      score: 85,
      rank: 2,
      angleDeg: 30,
      statusLabel: 'Pilar Dominan #2',
      characterSummary:
        'Kamu mengolah gagasan dengan sudut pandang orisinal dan punya kepekaan tinggi terhadap komposisi visual, alur cerita, serta pengalaman pengguna.',
      learningPoints: [
        'Belajar lebih cepat menggunakan mind-map visual, sketsa alur, dan proyek kreatif terbuka.',
        'Unggul saat menerjemahkan konsep teknis yang rumit menjadi tampilan atau narasi yang mudah dipahami.',
        'Membutuhkan kebebasan bereksplorasi tanpa terpaku pada satu pola hafalan kaku.',
      ],
    },
    {
      code: 'S',
      name: 'Social',
      subtitle: 'Empati & Kolaboratif',
      score: 74,
      rank: 3,
      angleDeg: 90,
      statusLabel: 'Pilar Pendukung #3',
      characterSummary:
        'Kamu cukup peka terhadap kebutuhan orang di sekitarmu dan mampu berdiskusi secara konstruktif, terutama saat membahas gagasan atau memecahkan masalah bersama tim.',
      learningPoints: [
        'Diskusi kelompok kecil membantu memvalidasi ide sekaligus memperluas perspektif solusi.',
        'Nyaman menjelaskan hasil riset atau karya desainmu kepada teman maupun guru.',
      ],
    },
    {
      code: 'E',
      name: 'Enterprising',
      subtitle: 'Inisiatif & Persuasif',
      score: 58,
      rank: 5,
      angleDeg: 150,
      statusLabel: 'Dimensi Pendukung',
      characterSummary:
        'Kamu berani mengambil inisiatif ketika memimpin proyek berbasis ide atau produk, meski lebih memilih fokus pada kualitas solusi daripada negosiasi kompetitif.',
      learningPoints: [
        'Tertarik mempresentasikan proyek jika didasarkan pada data nyata dan argumen yang teruji.',
        'Lebih termotivasi oleh dampak nyata karya daripada target penjualan jangka pendek.',
      ],
    },
    {
      code: 'C',
      name: 'Conventional',
      subtitle: 'Teratur & Sistematis',
      score: 62,
      rank: 4,
      angleDeg: 210,
      statusLabel: 'Pilar Pendukung #4',
      characterSummary:
        'Kamu menghargai struktur kerja yang rapi dan dokumentasi yang jelas agar proses riset serta eksperimen kreatifmu tetap terkendali hingga selesai.',
      learningPoints: [
        'Daftar periksa (checklist) dan target mingguan membantumu menjaga fokus saat mengerjakan proyek besar.',
        'Teliti dalam merapikan data hasil pengamatan sebelum menarik kesimpulan akhir.',
      ],
    },
  ],
  talentProfile: [
    {
      id: 'logic',
      label: 'Logika & Terstruktur',
      score: 90,
    },
    {
      id: 'visual',
      label: 'Visual & Spasial',
      score: 84,
    },
    {
      id: 'teamwork',
      label: 'Kerja Sama Tim',
      score: 78,
    },
    {
      id: 'communication',
      label: 'Komunikasi & Bahasa',
      score: 72,
    },
  ],
  majorRecommendations: [
    {
      id: 'jurusan-si-if',
      rank: 1,
      matchScore: 95,
      title: 'Sistem Informasi / Informatika',
      shortDescription:
        'Memadukan pemikiran logis dalam merancang arsitektur perangkat lunak dengan kreativitas membangun produk digital yang intuitif dan berdampak.',
      tags: ['Teknologi', 'Analitik', 'Produk Digital'],
      matchReason:
        'Skor Investigative (92%) dan Logika Terstruktur (90%) membuatmu sangat kuat dalam algoritma serta pemecahan masalah sistem, sementara dimensi Artistic (85%) memberi keunggulan dalam merancang solusi digital yang ramah pengguna.',
      coreCourses: [
        'Algoritma & Pemrograman',
        'Interaksi Manusia & Komputer',
        'Basis Data & Pemodelan Sistem',
        'Analisis Data & Kecerdasan Buatan',
        'Rekayasa Perangkat Lunak',
      ],
      recommendedCampuses: [
        { name: 'Institut Teknologi Bandung (ITB)', type: 'PTN' },
        { name: 'Universitas Indonesia (UI)', type: 'PTN' },
        { name: 'Institut Teknologi Sepuluh Nopember (ITS)', type: 'PTN' },
        { name: 'Telkom University', type: 'PTS' },
      ],
      graduateCareers: [
        'Software / Frontend Engineer',
        'Product Analyst',
        'AI & Data Specialist',
        'System Architect',
      ],
    },
    {
      id: 'jurusan-dkv-uiux',
      rank: 2,
      matchScore: 91,
      title: 'DKV / UI & UX Design',
      shortDescription:
        'Menggabungkan riset perilaku pengguna, arsitektur informasi, dan kepekaan visual untuk menciptakan antarmuka aplikasi maupun media komunikasi modern.',
      tags: ['Desain Digital', 'Riset Pengguna', 'Visual'],
      matchReason:
        'Kombinasi Artistic (85%) dan Visual & Spasial (84%) selaras dengan eksplorasi desain, sementara Investigative (92%) memastikan keputusan desainmu selalu ditopang riset dan usability testing.',
      coreCourses: [
        'Desain Antarmuka & Pengalaman Pengguna',
        'Metodologi Riset Desain',
        'Tipografi & Sistem Desain Visual',
        'Prototyping & Desain Interaksi',
        'Psikologi Persepsi Visual',
      ],
      recommendedCampuses: [
        { name: 'Institut Teknologi Bandung (ITB — FSRD)', type: 'PTN' },
        { name: 'Institut Teknologi Sepuluh Nopember (ITS)', type: 'PTN' },
        { name: 'Universitas Bina Nusantara (BINUS)', type: 'PTS' },
        { name: 'Universitas Multimedia Nusantara (UMN)', type: 'PTS' },
      ],
      graduateCareers: [
        'UI/UX Designer',
        'UX Researcher',
        'Design System Specialist',
        'Creative Technologist',
      ],
    },
    {
      id: 'jurusan-psikologi',
      rank: 3,
      matchScore: 86,
      title: 'Psikologi & Riset Perilaku',
      shortDescription:
        'Mendalami cara manusia berpikir, mengambil keputusan, dan berinteraksi melalui metode riset ilmiah serta analisis pola perilaku.',
      tags: ['Riset Manusia', 'Kognitif', 'Analisis Data'],
      matchReason:
        'Dimensi Investigative (92%) dan Social (74%) mendukung kemampuan riset perilaku dan empati, sedangkan kreativitasmu membantu merancang instrumen asesmen maupun intervensi edukatif yang menarik.',
      coreCourses: [
        'Psikologi Kognitif & Pengambilan Keputusan',
        'Metodologi Penelitian Kuantitatif & Kualitatif',
        'Psikometri & Konstruksi Alat Ukur',
        'Psikologi Sosial & Interaksi Digital',
        'Statistika Terapan',
      ],
      recommendedCampuses: [
        { name: 'Universitas Gadjah Mada (UGM)', type: 'PTN' },
        { name: 'Universitas Indonesia (UI)', type: 'PTN' },
        { name: 'Universitas Padjadjaran (UNPAD)', type: 'PTN' },
        { name: 'Universitas Katolik Indonesia Atma Jaya', type: 'PTS' },
      ],
      graduateCareers: [
        'UX & Consumer Researcher',
        'People & Talent Analyst',
        'Assessment Specialist',
        'Psikolog Pendidikan / Konselor',
      ],
    },
  ],
  careerRecommendations: [
    {
      id: 'karier-product-designer',
      rank: 1,
      matchScore: 94,
      title: 'Product Designer (UI/UX)',
      shortDescription:
        'Merancang alur produk digital dari riset kebutuhan pengguna, arsitektur informasi, hingga prototipe antarmuka yang fungsional dan estetis.',
      tags: ['UI/UX', 'User Research', 'Prototyping'],
      matchReason:
        'Peran ini berada tepat di irisan terkuat profil IA-mu: membutuhkan ketajaman riset (Investigative 92%) untuk memahami masalah pengguna sekaligus kepekaan visual (Artistic 85%) untuk merancang solusi.',
      coreCourses: [
        'Riset Pengguna & Usability Testing',
        'Wireframing & Interactive Prototyping',
        'Design Systems & Aksesibilitas',
        'Product Thinking & Analitik Produk',
      ],
      recommendedCampuses: [
        { name: 'Jalur Sarjana Desain Produk / DKV', type: 'Jalur Studi' },
        { name: 'Jalur Sarjana Sistem Informasi', type: 'Jalur Studi' },
        { name: 'Bootcamp & Portofolio Studi Kasus', type: 'Pengembangan' },
      ],
      graduateCareers: [
        'Junior UI/UX Designer',
        'Product Designer',
        'Lead UX Researcher',
        'Head of Product Design',
      ],
    },
    {
      id: 'karier-data-analyst',
      rank: 2,
      matchScore: 90,
      title: 'Data & Product Analyst',
      shortDescription:
        'Mengolah kumpulan data mentah menjadi wawasan visual dan rekomendasi strategis untuk membantu tim mengambil keputusan berbasis bukti.',
      tags: ['Data Storytelling', 'Statistika', 'Visualisasi'],
      matchReason:
        'Kekuatan Logika & Terstruktur (90%) serta Investigative (92%) mempermudahmu membaca pola data, sementara kemampuan visual (84%) membuat laporan datamu mudah dicerna pengambil keputusan.',
      coreCourses: [
        'SQL & Pengolahan Data Relasional',
        'Statistika Eksploratif & A/B Testing',
        'Data Visualization & Dashboard Design',
        'Python / R untuk Analisis Data',
      ],
      recommendedCampuses: [
        { name: 'Jalur Sarjana Statistika / Sains Data', type: 'Jalur Studi' },
        { name: 'Jalur Sarjana Sistem Informasi', type: 'Jalur Studi' },
        { name: 'Sertifikasi Analitik & Studi Kasus', type: 'Pengembangan' },
      ],
      graduateCareers: [
        'Junior Data Analyst',
        'Product Intelligence Analyst',
        'Analytics Engineer',
        'Data Product Manager',
      ],
    },
    {
      id: 'karier-frontend-engineer',
      rank: 3,
      matchScore: 87,
      title: 'Frontend & Interactive Engineer',
      shortDescription:
        'Membangun antarmuka web dan aplikasi interaktif dengan kode yang rapi, responsif, dan memperhatikan detail pengalaman pengguna.',
      tags: ['Web Engineering', 'Interaksi Visual', 'Logika'],
      matchReason:
        'Profil Investigative–Artistic sangat cocok dengan Frontend Engineering karena menggabungkan logika pemrograman terstruktur dengan eksekusi visual serta interaksi di layar.',
      coreCourses: [
        'JavaScript, TypeScript & Arsitektur Web',
        'React / Next.js & State Management',
        'CSS Modern & Sistem Desain Komponen',
        'Aksesibilitas & Optimasi Performa',
      ],
      recommendedCampuses: [
        { name: 'Jalur Sarjana Teknik Informatika', type: 'Jalur Studi' },
        { name: 'Jalur Sarjana Sistem Informasi', type: 'Jalur Studi' },
        { name: 'Proyek Open Source & Aplikasi Web', type: 'Pengembangan' },
      ],
      graduateCareers: [
        'Frontend Developer',
        'Design Engineer',
        'Full-Stack Product Engineer',
        'Frontend Architect',
      ],
    },
  ],
};
