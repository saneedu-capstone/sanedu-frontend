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
      overview:
        'Jurusan ini berfokus pada perancangan sistem, pemecahan masalah berbasis logika komputasi, pengolahan data, serta pengembangan aplikasi dan produk digital yang menjawab kebutuhan pengguna secara efektif.',
      matchReasons: [
        'Skor Investigative (92%) dan Logika & Terstruktur (90%) sangat selaras dengan pemecahan masalah algoritmik serta analisis sistem yang terukur.',
        'Dimensi Artistic (85%) dan Visual & Spasial (84%) memberimu keunggulan dalam merancang antarmuka dan pengalaman produk digital yang ramah pengguna.',
        'Gaya belajarmu yang menyukai studi kasus dan eksperimen mandiri cocok dengan pendekatan proyek kolaboratif di bidang teknologi informasi.',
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
      overview:
        'Jurusan ini mempelajari cara menyampaikan pesan dan merancang pengalaman visual maupun interaktif melalui pendekatan riset pengguna, sistem desain, komunikasi visual, dan prototyping digital.',
      matchReasons: [
        'Kombinasi Artistic (85%) dan Visual & Spasial (84%) sangat mendukung eksplorasi komposisi visual, identitas, dan solusi desain yang orisinal.',
        'Kekuatan Investigative (92%) membuat keputusan desainmu tidak sekadar estetis, melainkan berbasis riset dan pengujian kebutuhan pengguna.',
        'Gaya belajar berbasis mind-map visual dan proyek kreatif terbuka selaras dengan metode pembelajaran studio di bidang desain.',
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
      overview:
        'Jurusan ini berfokus pada pemahaman proses kognitif, emosi, dinamika sosial, dan perilaku manusia menggunakan pendekatan ilmiah, observasi sistematis, serta pengolahan data penelitian.',
      matchReasons: [
        'Dimensi Investigative (92%) mendorong rasa ingin tahu tinggi untuk menganalisis pola pikir dan perilaku manusia secara objektif.',
        'Skor Social (74%) dan Kerja Sama Tim (78%) mendukung kepekaan empati serta komunikasi yang konstruktif saat melakukan wawancara atau observasi.',
        'Kreativitas dimensi Artistic (85%) membantumu menyusun pendekatan riset, asesmen, maupun edukasi perilaku yang lebih menarik dan mudah dipahami.',
      ],
    },
  ],
};
