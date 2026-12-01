/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION — ANGGUN CAHYANINGRUM
 * ============================================================================
 * Panduan Edit Mudah:
 * 1. Untuk mengganti foto profil: isi `profile.photoUrl` dengan path/URL gambar
 *    (misalnya "/images/anggun.jpg" setelah menaruh file di folder `public/images/`).
 * 2. Untuk menambah tautan GitHub/Demo proyek: isi `githubUrl` atau `demoUrl`
 *    pada masing-masing objek di array `projects`.
 * 3. Semua teks, kontak, skill, pengalaman, dan sertifikasi dapat diubah di sini.
 * ============================================================================
 */

export const navLinks = [
  { id: 'hero', label: 'Hallo' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'skills', label: 'Skills' },
  { id: 'folio', label: 'Folio' },
  { id: 'journey', label: 'Experiences' },
  { id: 'certificates', label: 'Certificates' },
];

export const profile = {
  greeting: 'Hallo!',
  name: 'Anggun Cahyaningrum',
  tagline: 'Informatics Student • AI & Data Enthusiast • Web & UI/UX Builder',
  // Ganti `photoUrl` dengan path foto Anda (contoh: '/images/profile.jpeg')
  photoUrl: '/images/profile.jpeg',
  photoLabel: 'Foto Anggun',
  bioParagraphs: [
    'Saya Anggun Cahyaningrum, mahasiswa semester 7 Program Studi Informatika, UIN Sultan Maulana Hasanuddin Banten, dengan ketertarikan pada dunia teknologi, analisis data, dan kecerdasan buatan (AI), khususnya Natural Language Processing (NLP).',
    'Saat ini, saya tertarik mendalami bagaimana teknologi dapat dikembangkan dan dimanfaatkan untuk mengolah data, memahami informasi, serta menghasilkan solusi yang relevan terhadap berbagai permasalahan. Saya juga memiliki ketertarikan pada eksplorasi teknologi baru, pengembangan inovasi, dan penelitian di bidang Informatika.',
  ],
  education: {
    university: 'Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
    program: 'Program Studi Informatika, Fakultas Sains',
    period: 'Agu 2023 – Sekarang',
  },
  contacts: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '0823-7401-1956',
      copyText: '082374011956',
      href: 'https://wa.me/6282374011956',
      actionLabel: 'Chat WhatsApp',
    },
    {
      id: 'email',
      label: 'Email',
      value: 'angguncahyaningrum08@gmail.com',
      copyText: 'angguncahyaningrum08@gmail.com',
      href: 'mailto:angguncahyaningrum08@gmail.com',
      actionLabel: 'Kirim Email',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: '@_angguncy',
      copyText: '@_angguncy',
      href: 'https://www.instagram.com/_angguncy?gwpx=Y2cwbzk2d2d2djg2',
      actionLabel: 'Buka Instagram',
    },
    {
      id: 'location',
      label: 'Lokasi',
      value: 'Serang, Banten',
      copyText: 'Serang, Banten, Indonesia',
      href: 'https://maps.google.com/?q=Serang,Banten',
      actionLabel: 'Lihat Peta',
    },
  ],
};

export const bentoHighlights = [
  {
    id: 1,
    number: '1',
    kicker: 'Research & Intelligence',
    title: 'AI & NLP Focus',
    description:
      'Multimodal Speech Emotion Recognition, IndoBERT, Ensemble Learning, & ANN.',
    accentGradient: 'from-[#DCE8D5]/75 via-white/60 to-[#F4B8D0]/35',
    badgeColor: '#2F4F38',
    visualType: 'ai',
  },
  {
    id: 2,
    number: '2',
    kicker: 'Craft & Engineering',
    title: 'Web, UI/UX & IoT',
    description:
      'Laravel, Fullstack Web Systems, Figma Prototyping, & IoT.',
    accentGradient: 'from-[#FDEBF3]/80 via-white/60 to-[#F4B8D0]/55',
    badgeColor: '#D86FA3',
    visualType: 'web',
  },
  {
    id: 3,
    number: '3',
    kicker: 'Leadership & Scholarship',
    title: 'GenBI Awardee',
    description:
      'Penerima Beasiswa Bank Indonesia (Generasi Baru Indonesia) sejak Juli 2025.',
    accentGradient: 'from-[#E6EFE0]/80 via-white/60 to-[#9BB58E]/40',
    badgeColor: '#2F4F38',
    visualType: 'genbi',
  },
  {
    id: 4,
    number: '4',
    kicker: 'International Recognition',
    title: 'CENTIVE 2025',
    description:
      'Challenge Winner (Tim) Audio Signal Processing & International Conference Presenter.',
    accentGradient: 'from-[#F4B8D0]/45 via-white/60 to-[#DCE8D5]/55',
    badgeColor: '#D86FA3',
    visualType: 'centive',
  },
];

export const skillsData = {
  hard: [
    {
      id: 'nlp',
      name: 'Natural Language Processing',
      short: 'NLP & IndoBERT',
      bg: '#2F4F38',
      text: '#FAF8F2',
      tilt: -4,
      iconName: 'BrainCircuit',
    },
    {
      id: 'figma',
      name: 'UI/UX (Figma)',
      short: 'UI/UX Figma',
      bg: '#FDEBF3',
      text: '#D86FA3',
      tilt: 3,
      iconName: 'PenTool',
    },
    {
      id: 'laravel',
      name: 'Web Dev (Laravel)',
      short: 'Laravel Web',
      bg: '#D86FA3',
      text: '#FFFFFF',
      tilt: -3,
      iconName: 'Code2',
    },
    {
      id: 'canva',
      name: 'Canva',
      short: 'Canva Design',
      bg: '#38BDF8',
      text: '#FFFFFF',
      tilt: 5,
      iconName: 'Palette',
    },
    {
      id: 'word',
      name: 'Ms. Word',
      short: 'Ms. Word',
      bg: '#2563EB',
      text: '#FFFFFF',
      tilt: -5,
      iconName: 'FileText',
    },
    {
      id: 'excel',
      name: 'Ms. Excel',
      short: 'Ms. Excel',
      bg: '#16A34A',
      text: '#FFFFFF',
      tilt: 2,
      iconName: 'Table',
    },
    {
      id: 'ppt',
      name: 'Ms. PowerPoint',
      short: 'Ms. PowerPoint',
      bg: '#EA580C',
      text: '#FFFFFF',
      tilt: -2,
      iconName: 'Presentation',
    },
    {
      id: 'iot',
      name: 'IoT',
      short: 'IoT',
      bg: '#0D9488',
      text: '#FFFFFF',
      tilt: 4,
      iconName: 'Cpu',
    },
  ],
  soft: [
    {
      id: 'teamwork',
      name: 'Teamwork',
      short: 'Teamwork',
      bg: '#F4B8D0',
      text: '#2F4F38',
      tilt: -3,
      iconName: 'Users',
    },
    {
      id: 'time',
      name: 'Manajemen Waktu',
      short: 'Manajemen Waktu',
      bg: '#9BB58E',
      text: '#FFFFFF',
      tilt: 4,
      iconName: 'Clock',
    },
    {
      id: 'problem',
      name: 'Problem Solving',
      short: 'Problem Solving',
      bg: '#F59E0B',
      text: '#FFFFFF',
      tilt: -4,
      iconName: 'Lightbulb',
    },
    {
      id: 'org',
      name: 'Kemampuan Berorganisasi',
      short: 'Berorganisasi',
      bg: '#EC4899',
      text: '#FFFFFF',
      tilt: 3,
      iconName: 'Network',
    },
    {
      id: 'relasi',
      name: 'Kemampuan Menjalin Relasi',
      short: 'Relasi & Komunikasi',
      bg: '#65A30D',
      text: '#FFFFFF',
      tilt: -2,
      iconName: 'HeartHandshake',
    },
  ],
};

export const projectCategories = [
  { id: 'all', label: 'Semua', count: 11 },
  { id: 'AI & Data Science', label: 'AI & Data Science', count: 4 },
  { id: 'Web Development', label: 'Web Development', count: 5 },
  { id: 'UI/UX & IoT', label: 'UI/UX & IoT', count: 2 },
];

export const projects = [
  {
    id: 1,
    title: 'Indonesian Speech Emotion Recognition',
    category: 'AI & Data Science',
    secondaryTag: 'Multimodal AI',
    description:
      'Sistem pengenalan emosi ucapan bahasa Indonesia menggunakan multimodal fusion antara Transformer-based speech encoder dan IndoBERT untuk meningkatkan akurasi klasifikasi emosi.',
    techStack: ['Python', 'IndoBERT', 'Speech Transformer', 'Multimodal Fusion', 'PyTorch'],
    cardBg: 'from-[#2F4F38] to-[#4A7255]',
    textColor: 'text-white',
    highlights: [
      'Menggabungkan fitur akustik ucapan dan representasi teks transkripsi.',
      'Memanfaatkan IndoBERT untuk pemahaman konteks bahasa Indonesia.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 2,
    title: 'Analisis Faktor Kemiskinan Indonesia',
    category: 'AI & Data Science',
    secondaryTag: 'Data Science',
    description:
      'Analisis faktor penentu kemiskinan di Indonesia menggunakan Principal Component Analysis (PCA) untuk reduksi dimensi dan Artificial Neural Network (ANN) untuk klasifikasi tingkat kemiskinan.',
    techStack: ['Python', 'PCA', 'ANN', 'Scikit-Learn', 'Data Analysis'],
    cardBg: 'from-[#DCE8D5] to-[#B7D0AA]',
    textColor: 'text-[#2F4F38]',
    highlights: [
      'Reduksi dimensi indikator sosio-ekonomi menggunakan PCA.',
      'Klasifikasi tingkat kemiskinan multi-fitur dengan arsitektur ANN.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 3,
    title: 'Sistem Deteksi Influenza Berbasis NLP',
    category: 'AI & Data Science',
    secondaryTag: 'NLP Ensemble',
    description:
      'Klasifikasi teks terkait influenza menggunakan pendekatan ensemble antara IndoBERT dan Random Forest.',
    techStack: ['IndoBERT', 'Random Forest', 'Ensemble Learning', 'NLP', 'Python'],
    cardBg: 'from-[#F4B8D0] to-[#E38CB2]',
    textColor: 'text-[#2F4F38]',
    highlights: [
      'Ekstraksi fitur kontekstual berbasis transformer IndoBERT.',
      'Penggabungan prediksi ensemble bersama Random Forest untuk stabilitas akurasi.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 4,
    title: 'Platform EnglAI Berbasis Web',
    category: 'AI & Data Science',
    secondaryTag: 'AI & Web Platform',
    description:
      'Platform pembelajaran bahasa Inggris dengan pengelolaan RPS dan fitur generasi soal otomatis berbasis AI.',
    techStack: ['AI Question Gen', 'Web App', 'RPS Management', 'Prompt Engineering'],
    cardBg: 'from-[#D86FA3] to-[#B44F82]',
    textColor: 'text-white',
    highlights: [
      'Pengelolaan Rencana Pembelajaran Semester (RPS) terstruktur.',
      'Generasi soal latihan bahasa Inggris otomatis berbasis kecerdasan buatan.',
    ],
    liveUrl: 'https://englai.my.id/',
    repoUrl: '',
    designUrl: '',
    paperUrl: '',
  },
  {
    id: 5,
    title: 'Sistem Informasi MBKM Berbasis Web',
    category: 'Web Development',
    secondaryTag: 'Multi-Role Web',
    description:
      'Pengelolaan mitra, mahasiswa, logbook, pengajuan surat, dan monitoring kegiatan dengan sistem multi-role pengguna.',
    techStack: ['Laravel', 'PHP', 'MySQL', 'Multi-Role Auth', 'Blade/Tailwind'],
    cardBg: 'from-[#FDEBF3] to-[#F6D3E3]',
    textColor: 'text-[#2F4F38]',
    highlights: [
      'Manajemen terpadu mitra industri, mahasiswa, logbook harian, dan persuratan.',
      'Hak akses multi-role untuk admin, dosen pembimbing, mitra, dan mahasiswa.',
    ],
    liveUrl: 'https://mbkm.fsainsuinbanten.my.id/public/login',
    repoUrl: '',
    designUrl: '',
    paperUrl: '',
  },
  {
    id: 6,
    title: 'Aplikasi Manajemen Tugas (Laravel)',
    category: 'Web Development',
    secondaryTag: 'Fullstack Laravel',
    description:
      'Aplikasi manajemen tugas berbasis Laravel dengan autentikasi pengguna dan fitur CRUD lengkap.',
    techStack: ['Laravel', 'MySQL', 'Authentication', 'CRUD', 'Bootstrap/CSS'],
    cardBg: 'from-[#3A5A42] to-[#2F4F38]',
    textColor: 'text-white',
    highlights: [
      'Sistem registrasi & login pengguna yang aman.',
      'Create, Read, Update, Delete tugas dengan status progres yang jelas.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 7,
    title: 'Aplikasi Booking Kelas Fakultas',
    category: 'Web Development',
    secondaryTag: 'Campus System',
    description:
      'Manajemen jadwal penggunaan kelas sekaligus kanal pengumpulan saran dan kritik fasilitas Fakultas.',
    techStack: ['Web Development', 'PHP/Laravel', 'MySQL', 'Scheduling'],
    cardBg: 'from-[#E9F0E4] to-[#CEDEC3]',
    textColor: 'text-[#2F4F38]',
    highlights: [
      'Pencegahan bentrok jadwal pemakaian ruang kelas fakultas.',
      'Formulir aspirasi saran dan kritik fasilitas kampus yang terdata rapi.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 8,
    title: 'Sistem Pengelolaan Data Nilai Mahasiswa',
    category: 'Web Development',
    secondaryTag: 'Academic Web',
    description:
      'Aplikasi web untuk manajemen data nilai dengan fitur CRUD, pencarian cepat, dan upload gambar.',
    techStack: ['PHP', 'MySQL', 'CRUD', 'Quick Search', 'File Upload'],
    cardBg: 'from-[#F9E3ED] to-[#F4B8D0]',
    textColor: 'text-[#2F4F38]',
    highlights: [
      'Pencarian data nilai mahasiswa secara instan dan responsif.',
      'Dukungan unggah dokumen/gambar pendukung profil atau berkas.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 9,
    title: 'Website Business Profile & E-Commerce',
    category: 'Web Development',
    secondaryTag: 'E-Commerce',
    description:
      'Profil bisnis dan e-commerce sederhana dengan pengelolaan produk terintegrasi database.',
    techStack: ['HTML/CSS', 'PHP', 'MySQL', 'Database Catalog', 'Responsive UI'],
    cardBg: 'from-[#C8D9BE] to-[#9BB58E]',
    textColor: 'text-[#2F4F38]',
    highlights: [
      'Halaman profil usaha yang informatif dan katalog produk dinamis.',
      'Pengelolaan stok serta data produk terhubung langsung ke database.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 10,
    title: 'UI/UX Aplikasi Pemesanan Menu Cafe',
    category: 'UI/UX & IoT',
    secondaryTag: 'Figma Design',
    description:
      'Perancangan wireframe dan user flow aplikasi pemesanan menu cafe menggunakan Figma berfokus pada kemudahan pengguna.',
    techStack: ['Figma', 'Wireframing', 'User Flow', 'Prototyping', 'UI/UX'],
    cardBg: 'from-[#F4B8D0] to-[#D86FA3]',
    textColor: 'text-white',
    highlights: [
      'Alur pemesanan menu yang ringkas dari pemilihan item hingga checkout.',
      'Desain visual hangat yang nyaman digunakan oleh pelanggan cafe.',
    ],
    designUrl:
      'https://www.figma.com/proto/NffRLn97ZRCMle9SVGLJyu/Untitled?page-id=0%3A1%3Fnode-id%3D190-181&p=f&viewport=-73%2C106%2C0.38&t=DOAp9LVGBZNnAU6V-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=5%3A14&show-proto-sidebar=1&node-id=5-23',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 11,
    title: 'Tempat Sampah Otomatis Berbasis IoT',
    category: 'UI/UX & IoT',
    secondaryTag: 'IoT Hardware',
    description:
      'Merancang dan mengimplementasikan tempat sampah otomatis berbasis IoT dengan sensor ultrasonik untuk deteksi objek dan pemantauan kapasitas secara real-time yang ditampilkan melalui LCD.',
    techStack: ['IoT', 'Ultrasonic Sensor', 'Servo Motor', 'LCD I2C', 'C++'],
    cardBg: 'from-[#2F4F38] to-[#567E60]',
    textColor: 'text-white',
    highlights: [
      'Deteksi tangan/objek otomatis menggunakan sensor jarak ultrasonik.',
      'Indikator kapasitas tempat sampah real-time yang ditampilkan di layar LCD.',
    ],
    githubUrl: '',
    demoUrl: '',
  },
];

export const experiences = [
  {
    id: 'genbi',
    organization: 'Generasi Baru Indonesia (GenBI)',
    role: 'Awardee Bank Indonesia',
    period: 'Juli 2025 – Sekarang',
    badge: 'Beasiswa BI',
    summary:
      'Anggota aktif komunitas penerima beasiswa Bank Indonesia; berpartisipasi dalam program pengembangan diri, sosial, edukasi (seminar & workshop), serta koordinasi kegiatan.',
    bullets: [
      'Berpartisipasi aktif dalam program pengembangan kapasitas diri, kepemimpinan, dan literasi keuangan.',
      'Terlibat dalam kegiatan sosial kemasyarakatan, seminar, serta workshop edukatif.',
      'Berkolaborasi dalam koordinasi acara lintas divisi bersama rekan penerima beasiswa BI.',
    ],
  },
  {
    id: 'hmps',
    organization: 'HMPS Informatika',
    role: 'Divisi Internal',
    period: 'Feb 2024 – Des 2024',
    badge: 'Organisasi',
    summary:
      'Mengelola administrasi & data keanggotaan, komunikasi internal, rapat, pelatihan anggota, evaluasi program kerja, dan penghubung anggota-pengurus.',
    bullets: [
      'Mengelola administrasi dan pemutakhiran basis data keanggotaan himpunan.',
      'Mengatur komunikasi internal, agenda rapat, pelatihan anggota, serta evaluasi program kerja.',
      'Menjadi jembatan komunikasi yang harmonis antara anggota dan jajaran pengurus.',
    ],
  },
  {
    id: 'bpm',
    organization: 'BPM Informatika',
    role: 'Divisi Publikasi',
    period: 'Des 2023 – Feb 2024',
    badge: 'Media & Desain',
    summary:
      'Publikasi & dokumentasi kegiatan, perancangan konsep desain materi informasi, dan pengelolaan media komunikasi digital internal.',
    bullets: [
      'Melaksanakan publikasi dan dokumentasi menyeluruh pada agenda organisasi.',
      'Merancang konsep visual dan desain materi informasi yang komunikatif.',
      'Mengelola saluran media komunikasi digital internal secara konsisten.',
    ],
  },
];

export const achievementsAndCerts = {
  achievements: [
    {
      title: 'Challenge Winner (Tim), Audio Signal Processing',
      issuer: 'CENTIVE 2025',
      year: '2025',
    },
    {
      title:
        'Presenter – International Conference on Electrical Engineering, Informatics, Industrial Technology, and Creative Media (CENTIVE)',
      issuer: 'CENTIVE International Conference',
      year: '2025',
    },
    {
      title: 'Business IT Case Participant — COMPFEST 18 & KST PTKI II',
      issuer: 'COMPFEST 18 / Forum Dekan FST PTKIN',
      year: '2026',
    },
  ],
  certifications: [
    {
      title: 'Public Speaking',
      issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
      year: '2026',
    },
    {
      title: 'Junior Office Operator',
      issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
      year: '2025',
    },
    {
      title: 'Pelatihan Penyelia Halal Batch XIX & Bootcamp IT',
      issuer: 'Sentra Halal UMP / HMPS Informatika',
      year: '2025–2026',
    },
  ],
  otherActivities: [
    {
      title: 'WordPress Campus Connect (WPCC) UIN SMH Banten',
      issuer: 'WordPress Serang & FST UIN SMHB',
      year: '2026',
    },
    {
      title: 'Sosialisasi Instrumen Penjaminan Mutu LPM & Forum Akademik FST',
      issuer: 'UIN Sultan Maulana Hasanuddin Banten',
      year: '2025–2026',
    },
  ],
};

export const certificateCategories = [
  { id: 'all', label: 'Semua', count: 17 },
  { id: 'Kompetisi & Konferensi', label: 'Kompetisi & Konferensi', count: 4 },
  { id: 'Sertifikasi & Pelatihan', label: 'Sertifikasi & Pelatihan', count: 6 },
  { id: 'Seminar & Bootcamp', label: 'Seminar & Bootcamp', count: 7 },
];

export const certificates = [
  {
    id: 1,
    title: 'CENTIVE 2025 — Challenge Winner (Audio Signal Processing)',
    category: 'Kompetisi & Konferensi',
    issuer: 'Telkom University Purwokerto (CENTIVE 2025)',
    date: 'Juli 2025',
    credentialNo: '3594/LIT09/PAN-000/VII/2025',
    imagePath: '/certificates/centive-2025-winner.jpg',
    description:
      'Challenge Winner kategori Audio Signal Processing untuk paper berjudul "IndoBERT and Transformer-Based Multimodal Fusion for Indonesian Contextual Speech Emotion Recognition" (bersama tim).',
  },
  {
    id: 2,
    title: 'CENTIVE 2025 — International Conference Presenter',
    category: 'Kompetisi & Konferensi',
    issuer: 'Telkom University Purwokerto (CENTIVE 2025)',
    date: 'Juli 2025',
    credentialNo: '3590/LIT09/PAN-000/VII/2025',
    imagePath: '/certificates/centive-2025-presenter.jpg',
    description:
      'Presenter pada International Conference on Electrical Engineering, Informatics, Industrial Technology, and Creative Media (CENTIVE) 2025 membawakan paper Multimodal Speech Emotion Recognition berbasis IndoBERT & Transformer.',
  },
  {
    id: 3,
    title: 'Sertifikat Kompetensi BNSP — Pembicara Publik (Public Speaking)',
    category: 'Sertifikasi & Pelatihan',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP) — LSP Publik Relation Nusantara',
    date: '5 Oktober 2026 (Berlaku 3 Tahun)',
    credentialNo: '74321.2432.0.0010207.2026',
    imagePath: '/certificates/bnsp-public-speaking.jpg',
    description:
      'Sertifikasi kompetensi resmi bidang Kehumasan (Public Relations) dengan kualifikasi Skema Okupasi Pembicara Publik (Public Speaking).',
    highlights: [
      'Riset Formatif',
      'Strategi Proaktif',
      'Strategi Pesan',
      'Rencana Program Komunikasi Kehumasan',
      'Special Event',
      'Komunikasi Personal Involvement',
      'Community Relations',
      'Corporate Social Responsibility (CSR)',
      'Industrial Relations',
      'Government Relations',
      'Marketing Public Relations',
    ],
  },
  {
    id: 4,
    title: 'Sertifikat Kompetensi BNSP — Junior Office Operator',
    category: 'Sertifikasi & Pelatihan',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP) — LSP Media Informatika',
    date: '24 November 2025 (Berlaku 3 Tahun)',
    credentialNo: '62021 3511 1 0028034 2025',
    imagePath: '/certificates/bnsp-junior-office.jpg',
    description:
      'Sertifikasi kompetensi resmi bidang Operation and System Tools dengan kualifikasi Operator Aplikasi Perkantoran Junior.',
    highlights: [
      'Peralatan Peripheral',
      'Pengolah Kata Tingkat Dasar',
      'Lembar Sebar (Spreadsheet) Tingkat Dasar',
      'Perangkat Lunak Presentasi Tingkat Dasar',
      'E-Mail Client',
      'Aplikasi Berbasis Internet',
    ],
  },
  {
    id: 5,
    title: 'COMPFEST 18 — Participant of Business IT Case',
    category: 'Kompetisi & Konferensi',
    issuer: 'COMPFEST 18',
    date: 'Agustus – September 2026',
    imagePath: '/certificates/compfest-18-bitc.jpg',
    description:
      'Peserta kompetisi Business IT Case pada ajang teknologi tahunan COMPFEST 18.',
  },
  {
    id: 6,
    title: 'Kompetisi Sains dan Teknologi PTKI (KST PTKI) II',
    category: 'Kompetisi & Konferensi',
    issuer: 'Forum Dekan FST PTKIN & FST UIN Sulthan Thaha Saifuddin Jambi',
    date: '24 April – 8 Juni 2026',
    credentialNo: '05/PP.KST.PTKI II/06/2026',
    imagePath: '/certificates/kst-ptki-2026.jpg',
    description:
      'Peserta lomba Kompetisi Sains dan Teknologi Perguruan Tinggi Keagamaan Islam (KST PTKI) II dalam rangka Pertemuan Tahunan Forum Dekan Saintek PTKI se-Indonesia.',
  },
  {
    id: 7,
    title: 'Pelatihan Penyelia Halal Batch XIX',
    category: 'Sertifikasi & Pelatihan',
    issuer: 'Sentra Halal UMP, LPK Prioritas Amanah Indonesia & BPJPH',
    date: '19 – 20 September 2026',
    credentialNo: 'C9.VIII/695-S.Ket/S.Halal/09/2026',
    imagePath: '/certificates/penyelia-halal-2026.jpg',
    description:
      'Peserta Pelatihan Penyelia Halal Batch XIX Tahun 2026 diselenggarakan oleh Lembaga Pelaksana Pelatihan Jaminan Produk Halal Sentra Halal Universitas Muhammadiyah Purwokerto.',
  },
  {
    id: 8,
    title: 'Seminar IT — Dari Ide ke Karya Ilmiah',
    category: 'Seminar & Bootcamp',
    issuer: 'HMPS Informatika UIN Sultan Maulana Hasanuddin Banten',
    date: '6 November 2026',
    credentialNo: '121/B/HMPSINF-FST/UIN-SMHB/XI/2026',
    imagePath: '/certificates/seminar-it-penelitian-2026.jpg',
    description:
      'Peserta Seminar IT bertema "Dari Ide ke Karya Ilmiah: Langkah Mudah Mahasiswa Informatika Memulai Penelitian".',
  },
  {
    id: 9,
    title: 'WordPress Campus Connect (WPCC) UIN SMH Banten 2026',
    category: 'Seminar & Bootcamp',
    issuer: 'WordPress Serang & FST UIN Sultan Maulana Hasanuddin Banten',
    date: '17 September 2026',
    imagePath: '/certificates/wpcc-uin-2026.jpg',
    description:
      'Partisipasi aktif dalam pengembangan ekosistem WordPress di lingkungan akademik pada WordPress Campus Connect (WPCC) 2026.',
  },
  {
    id: 10,
    title: 'LIKE IT! 2026 Series #5 — Money Wise, Future Rise',
    category: 'Seminar & Bootcamp',
    issuer: 'Bank Indonesia, Kementerian Keuangan, OJK & LPS',
    date: '3 September 2026',
    imagePath: '/certificates/like-it-bi-2026.jpg',
    description:
      'Sertifikat kehadiran kegiatan Literasi Keuangan Indonesia Terdepan (LIKE IT!) 2026 Series #5 bertema "Money Wise, Future Rise".',
  },
  {
    id: 11,
    title: 'Seminar IT & Bootcamp — First Step to the Cloud',
    category: 'Seminar & Bootcamp',
    issuer: 'HMPS Informatika UIN Sultan Maulana Hasanuddin Banten',
    date: '1 November 2025',
    credentialNo: '100/B/HMPSINF-FSAINS/UIN-SMHB/XI/2025',
    imagePath: '/certificates/seminar-cloud-2025.jpg',
    description:
      'Peserta Seminar IT & Bootcamp bertema "First Step to the Cloud: Membangun Pondasi Teknologi Masa Depan".',
  },
  {
    id: 12,
    title: 'Seminar Bootcamp — Teknologi Yang Lebih Baik, Masa Depan Yang Lebih Baik',
    category: 'Seminar & Bootcamp',
    issuer: 'HMPS Informatika UIN Sultan Maulana Hasanuddin Banten',
    date: '28 Juni 2025',
    credentialNo: '024/B/HMPSINF-FSAINS/UIN-SMHB/VI/2025',
    imagePath: '/certificates/bootcamp-hmps-2025.jpg',
    description:
      'Peserta Seminar Bootcamp HMPS Informatika 2025 dengan tema "Teknologi Yang Lebih Baik, Masa Depan Yang Lebih Baik".',
  },
  {
    id: 13,
    title: 'Seminar Edupreneurship',
    category: 'Seminar & Bootcamp',
    issuer: 'UPKK UIN Sultan Maulana Hasanuddin Banten',
    date: '2025',
    imagePath: '/certificates/edupreneurship-2025.jpg',
    description:
      'Peserta Seminar Edupreneurship yang diselenggarakan oleh Unit Pengembangan Keterampilan dan Karier UIN SMH Banten.',
  },
  {
    id: 14,
    title: 'GCFGlobal Certificate of Completion — PowerPoint 2016',
    category: 'Sertifikasi & Pelatihan',
    issuer: 'GCFGlobal (edu.gcfglobal.org)',
    date: '4 Oktober 2023',
    credentialNo: 'H0ZAZ58FyKFiGEW4',
    imagePath: '/certificates/gcfglobal-powerpoint-2023.jpg',
    description:
      'Sertifikat penyelesaian tutorial mandiri GCFGlobal untuk Microsoft PowerPoint 2016.',
  },
  {
    id: 15,
    title: 'GCFGlobal Certificate of Completion — Excel 2016',
    category: 'Sertifikasi & Pelatihan',
    issuer: 'GCFGlobal (edu.gcfglobal.org)',
    date: '4 Oktober 2023',
    credentialNo: 'JO4uyOKEUvk4IKuu',
    imagePath: '/certificates/gcfglobal-excel-2023.jpg',
    description:
      'Sertifikat penyelesaian tutorial mandiri GCFGlobal untuk Microsoft Excel 2016.',
  },
  {
    id: 16,
    title: 'GCFGlobal Certificate of Completion — Word 2016',
    category: 'Sertifikasi & Pelatihan',
    issuer: 'GCFGlobal (edu.gcfglobal.org)',
    date: '4 Oktober 2023',
    credentialNo: 'QqKr9LapjVAq9ECr',
    imagePath: '/certificates/gcfglobal-word-2023.jpg',
    description:
      'Sertifikat penyelesaian tutorial mandiri GCFGlobal untuk Microsoft Word 2016.',
  },
  {
    id: 17,
    title: 'PBAK UIN SMH Banten 2023 — Pengenalan Budaya Akademik dan Kemahasiswaan',
    category: 'Seminar & Bootcamp',
    issuer: 'UIN Sultan Maulana Hasanuddin Banten',
    date: '14 – 16 Agustus 2023',
    credentialNo: '2011/Un.17/BK.I/PP.00.9/08/2023',
    imagePath: '/certificates/pbak-uin-2023.jpg',
    description:
      'Peserta kegiatan Pengenalan Budaya Akademik dan Kemahasiswaan (PBAK) Tahun 2023 dengan tema "Moderat Berbudi, Cerdas Berprestasi" dan dinyatakan LULUS.',
  },
];

export const documentationBoards = {
  genbi: {
    key: 'genbi',
    boardTitle: 'GENBI BANK INDONESIA — DOCUMENTATION',
    categoryTag: 'GenBI',
    photos: [
      {
        id: 'genbi-1',
        src: '/images/docs/genbi/genbi-01.jpeg',
        caption: 'Kunjungan Kantor Perwakilan Bank Indonesia Provinsi Banten',
        tag: 'GenBI BI',
      },
      {
        id: 'genbi-2',
        src: '/images/docs/genbi/genbi-02.jpeg',
        caption: 'Capacity Building GenBI Banten 2025 — Pelatihan Microsoft Office',
        tag: 'Capacity Building',
      },
      {
        id: 'genbi-3',
        src: '/images/docs/genbi/genbi-03.jpeg',
        caption: 'Kebersamaan Tim GenBI di Sela Acara Capacity Building',
        tag: 'GenBI Team',
      },
      {
        id: 'genbi-4',
        src: '/images/docs/genbi/genbi-04.jpeg',
        caption: 'LIKE IT! 2026 Series #5 — Money Wise, Future Rise',
        tag: 'Literasi Keuangan',
      },
      {
        id: 'genbi-5',
        src: '/images/docs/genbi/genbi-05.jpeg',
        caption: 'Musyawarah Besar GenBI UIN SMH Banten & UNTIRTA 2026',
        tag: 'Mubes 2026',
      },
      {
        id: 'genbi-6',
        src: '/images/docs/genbi/genbi-06.jpeg',
        caption: 'Forum & Seminar Pengembangan Diri GenBI Banten',
        tag: 'Forum GenBI',
      },
      {
        id: 'genbi-7',
        src: '/images/docs/genbi/genbi-07.jpeg',
        caption: 'Sesi Pleno Auditorium Bersama Awardee GenBI Banten',
        tag: 'Pleno GenBI',
      },
      {
        id: 'genbi-8',
        src: '/images/docs/genbi/genbi-08.jpeg',
        caption: 'Outbound & Team Building GenBI Banten',
        tag: 'Outbound',
      },
    ],
  },
  hmps: {
    key: 'hmps',
    boardTitle: 'HMPS INFORMATIKA — DOCUMENTATION',
    categoryTag: 'HMPS Informatika',
    photos: [
      {
        id: 'hmps-1',
        src: '/images/docs/hmps/hmps-01.jpeg',
        caption: 'Kebersamaan Pengurus & Anggota HMPS Informatika',
        tag: 'Divisi Internal',
      },
    ],
  },
  bpm: {
    key: 'bpm',
    boardTitle: 'BPM INFORMATIKA — DOCUMENTATION',
    categoryTag: 'BPM Informatika',
    photos: [
      {
        id: 'bpm-2',
        src: '/images/docs/bpm/bpm-02.jpeg',
        caption: 'Dokumentasi Keluarga Besar Informatika pada MALIKA GEN-1',
        tag: 'Publikasi',
      },
    ],
  },
  kompetisi: {
    key: 'kompetisi',
    boardTitle: 'PRESTASI & KOMPETISI — DOCUMENTATION',
    categoryTag: 'Kompetisi',
    photos: [
      {
        id: 'kompetisi-1',
        src: '/images/docs/kompetisi/kompetisi-01.jpeg',
        caption: 'CENTIVE 2025 — Challenge Winner Audio Signal Processing',
        tag: 'CENTIVE 2025',
      },
      {
        id: 'kompetisi-2',
        src: '/images/docs/kompetisi/kompetisi-02.jpeg',
        caption: 'Pelepasan Kontingen KSI Jawara II 2026 UIN SMH Banten',
        tag: 'Kontingen',
      },
      {
        id: 'kompetisi-3',
        src: '/images/docs/kompetisi/kompetisi-03.jpeg',
        caption: 'Kebersamaan Kontingen UIN SMH Banten',
        tag: 'Kompetisi',
      },
    ],
  },
  kompetensi: {
    key: 'kompetensi',
    boardTitle: 'SERTIFIKASI & KOMPETENSI — DOCUMENTATION',
    categoryTag: 'Kompetensi',
    photos: [
      {
        id: 'kompetensi-1',
        src: '/images/docs/kompetensi/kompetensi-01.jpeg',
        caption: 'Uji Kompetensi BNSP Public Speaking GenBI Banten',
        tag: 'BNSP',
      },
      {
        id: 'kompetensi-2',
        src: '/images/docs/kompetensi/kompetensi-02.jpeg',
        caption: 'Workshop Pelatihan Penyelia Halal LP2M UIN SMH Banten',
        tag: 'Pelatihan',
      },
    ],
  },
  lainnya: {
    key: 'lainnya',
    boardTitle: 'KEGIATAN & KONTRIBUSI LAINNYA — DOCUMENTATION',
    categoryTag: 'Aktivitas Kampus',
    photos: [
      {
        id: 'lainnya-1',
        src: '/images/docs/lainnya/lainnya-01.jpeg',
        caption: 'WordPress Campus Connect (WPCC) UIN SMH Banten 2026',
        tag: 'WPCC 2026',
      },
      {
        id: 'lainnya-2',
        src: '/images/docs/lainnya/lainnya-02.jpeg',
        caption: 'Sosialisasi Instrumen Penjaminan Mutu LPM UIN SMH Banten',
        tag: 'Kampus',
      },
      {
        id: 'lainnya-3',
        src: '/images/docs/lainnya/lainnya-03.jpeg',
        caption: 'Forum Akademik & Kemahasiswaan FST UIN SMH Banten',
        tag: 'Fakultas Sains',
      },
    ],
  },
};
