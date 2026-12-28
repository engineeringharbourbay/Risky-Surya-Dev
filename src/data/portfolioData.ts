export type Language = 'en' | 'id';
export type ProjectId = 'eis' | 'sorai' | 'busur' | 'spp' | 'prayer';
export type SkillDomainId = 'frontend' | 'backend' | 'engineering' | 'tooling' | 'ai';

export interface ProjectModule {
  icon: 'inventory' | 'fact_check' | 'summarize' | 'warehouse' | 'receipt' | 'analytics' | 'layout' | 'media' | 'shield' | 'tune' | 'verified' | 'wallet' | 'globe' | 'timer' | 'contrast';
  title: string;
  desc: string;
}

export interface ProjectItem {
  id: ProjectId;
  category: 'enterprise' | 'web';
  code: string;
  year: string;
  icon: 'engineering' | 'monitoring' | 'layers' | 'receipt_long' | 'schedule';
  featuredWide?: boolean;
  stack: string[];
  shortStack: string[];
  en: {
    tabLabel: string;
    role: string;
    title: string;
    shortTitle: string;
    shortDesc: string;
    summary: string;
    challenge: string;
    solution: string;
    impact: string;
    archHighlights: string;
    modules: ProjectModule[];
  };
  idLang: {
    tabLabel: string;
    role: string;
    title: string;
    shortTitle: string;
    shortDesc: string;
    summary: string;
    challenge: string;
    solution: string;
    impact: string;
    archHighlights: string;
    modules: ProjectModule[];
  };
}

export interface TimelineMilestone {
  id: string;
  track: 'career' | 'project';
  date: { en: string; id: string };
  tag: { en: string; id: string };
  isEducation?: boolean;
  isCurrent?: boolean;
  projectId?: ProjectId;
  title: { en: string; id: string };
  desc: { en: string; id: string };
  tags?: string[];
}

export interface SkillBar {
  label: string;
  pct: number;
  accent?: 'blue' | 'cyan';
}

export interface SkillDomain {
  id: SkillDomainId;
  code: string;
  icon: 'web' | 'database' | 'engineering' | 'terminal' | 'auto_awesome';
  highlighted?: boolean;
  wide?: boolean;
  en: {
    title: string;
    shortTitle: string;
    desc: string;
    shortDesc: string;
    appliedIn: string;
  };
  idLang: {
    title: string;
    shortTitle: string;
    desc: string;
    shortDesc: string;
    appliedIn: string;
  };
  bars: SkillBar[];
  chips: string[];
}

export interface SiteConfig {
  heroHeadline: string;
  heroLocationBadge: string;
  aboutSummary: string;
  primaryRoleTitle: string;
  secondaryRoleTitle: string;
  contactEmail: string;
  availabilityStatus: string;
  githubHandle: string;
  linkedinHandle: string;
  visibleProjects: Record<ProjectId, boolean>;
  visibleSkillDomains: Record<SkillDomainId, boolean>;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  source: 'home' | 'contact-cv';
  createdAt: string;
}

export const HERO_IMAGE_PATH = '/assets/aistudio/Membangun_Ide_Menjadi_Solusi_Digital_e0983ea6.png';
export const EIS_IMAGE_PATH = '/src/assets/images/eis_system_visual_1798470799087.jpg';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  heroHeadline: 'Building Ideas Into Digital Solutions.',
  heroLocationBadge: 'Harbour Bay Downtown • Batam',
  aboutSummary:
    'I am Risky Surya Saputra—an Informatics Engineering student, Web Developer, and Engineering Staff at Harbour Bay Downtown, Batam. I design and build resilient web systems that connect software architecture with real-world building operations.',
  primaryRoleTitle: 'Engineering Staff — Harbour Bay Downtown',
  secondaryRoleTitle: 'Independent Web Developer (2022 — 2026)',
  contactEmail: 'risky.surya@harbourbay.dev',
  availabilityStatus: 'Open for Web & System Projects',
  githubHandle: 'github.com/riskysuryasaputra',
  linkedinHandle: 'linkedin.com/in/riskysuryasaputra',
  visibleProjects: {
    eis: true,
    sorai: true,
    busur: true,
    spp: true,
    prayer: true,
  },
  visibleSkillDomains: {
    frontend: true,
    backend: true,
    engineering: true,
    tooling: true,
    ai: true,
  },
};

export const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq-seed-1',
    name: 'Budi Santoso',
    email: 'budi.santoso@batamfacility.co.id',
    topic: 'Engineering Information System',
    message: 'Interested in digitizing our monthly chiller and genset inspection checklists using a web logbook similar to EIS.',
    source: 'contact-cv',
    createdAt: '2026-12-26 09:40',
  },
  {
    id: 'inq-seed-2',
    name: 'Siti Rahma',
    email: 'siti@yayasanharapan.sch.id',
    topic: 'Business / Tuition System',
    message: 'Requesting a walkthrough of the Dynamic SPP System for 450 students with scholarship discount tiers.',
    source: 'home',
    createdAt: '2026-12-24 14:15',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'eis',
    category: 'enterprise',
    code: 'BUILDING_TECH // 2025',
    year: '2025',
    icon: 'engineering',
    featuredWide: true,
    stack: ['Laravel', 'MySQL', 'Tailwind CSS', 'REST API'],
    shortStack: ['Laravel', 'MySQL', 'Tailwind CSS'],
    en: {
      tabLabel: 'Engineering Info System',
      role: 'Lead Developer & Engineering Staff',
      title: 'Engineering Information System',
      shortTitle: 'Engineering Information System',
      shortDesc:
        'Integrated facility management and engineering logbook system for tracking MEP equipment health, preventive maintenance schedules, and daily operational checklists.',
      summary:
        'A centralized facility management and engineering logbook platform built to digitize daily MEP equipment inspections, preventive maintenance schedules, and shift reporting.',
      challenge:
        'Paper-based engineering logbooks and fragmented spreadsheets made it difficult to track recurring MEP faults, verify preventive maintenance completion across shifts, and audit asset histories quickly.',
      solution:
        'Designed a relational web application with role-based technician portals, structured equipment registries, automated maintenance checklists, and instant shift-handover summaries.',
      impact:
        'Eliminated manual paper logbook delays, unified asset maintenance records in a searchable database, and streamlined daily engineering reporting.',
      archHighlights:
        'Role-based technician logs, scheduled preventive maintenance alerts, equipment history ledger, and exportable shift summaries.',
      modules: [
        {
          icon: 'inventory',
          title: 'MEP Asset Registry',
          desc: 'Centralized catalog of HVAC, electrical panels, pumps, and generators with QR-ready asset IDs.',
        },
        {
          icon: 'fact_check',
          title: 'Preventive Checklists',
          desc: 'Scheduled daily and weekly inspection forms with status flags and technician timestamps.',
        },
        {
          icon: 'summarize',
          title: 'Shift Handover Logs',
          desc: 'Structured incident and maintenance summaries ready for supervisor review across shifts.',
        },
      ],
    },
    idLang: {
      tabLabel: 'Engineering Info System',
      role: 'Lead Developer & Staf Engineering',
      title: 'Engineering Information System',
      shortTitle: 'Engineering Information System',
      shortDesc:
        'Sistem manajemen fasilitas dan logbook engineering terintegrasi untuk memantau kondisi peralatan MEP, jadwal pemeliharaan preventif, dan checklist harian.',
      summary:
        'Platform manajemen fasilitas dan logbook engineering terpusat untuk mendigitalkan inspeksi peralatan MEP harian, jadwal pemeliharaan preventif, dan laporan shift.',
      challenge:
        'Logbook kertas dan spreadsheet yang terpisah menyulitkan pelacakan gangguan MEP berulang, verifikasi pemeliharaan antar shift, serta audit riwayat aset.',
      solution:
        'Merancang aplikasi web relasional dengan portal teknisi berbasis peran, registri peralatan terstruktur, daftar periksa otomatis, dan ringkasan serah terima shift.',
      impact:
        'Menghilangkan keterlambatan pencatatan manual, menyatukan riwayat pemeliharaan aset dalam basis data terpusat, dan mempercepat pelaporan harian.',
      archHighlights:
        'Log teknisi berbasis peran, pengingat pemeliharaan preventif terjadwal, buku besar riwayat aset, dan ringkasan shift siap ekspor.',
      modules: [
        {
          icon: 'inventory',
          title: 'Registri Aset MEP',
          desc: 'Katalog terpusat untuk HVAC, panel listrik, pompa, dan genset dengan ID aset terstruktur.',
        },
        {
          icon: 'fact_check',
          title: 'Daftar Periksa Preventif',
          desc: 'Formulir inspeksi terjadwal harian/mingguan dengan status kondisi dan stempel waktu teknisi.',
        },
        {
          icon: 'summarize',
          title: 'Log Serah Terima Shift',
          desc: 'Ringkasan insiden dan pemeliharaan terstruktur yang siap ditinjau oleh supervisor.',
        },
      ],
    },
  },
  {
    id: 'sorai',
    category: 'enterprise',
    code: 'BUSINESS_OPS // 2024',
    year: '2024',
    icon: 'monitoring',
    featuredWide: true,
    stack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    shortStack: ['React', 'Node.js', 'PostgreSQL'],
    en: {
      tabLabel: 'Sorai Business System',
      role: 'Full-Stack Web Developer',
      title: 'Sorai Business Management System',
      shortTitle: 'Sorai Business Management System',
      shortDesc:
        'End-to-end commercial operations platform unifying inventory control, order invoicing, revenue analytics, and multi-role staff workflows in one dashboard.',
      summary:
        'End-to-end commercial operations platform unifying inventory control, order invoicing, expense tracking, and multi-role staff workflows in one dashboard.',
      challenge:
        'Growing business operations relied on disconnected tools for stock counts, customer invoices, and daily revenue reconciliation, causing frequent stock discrepancies.',
      solution:
        'Built a unified React + Node.js web suite backed by PostgreSQL with real-time stock deduction on invoice creation, role-gated staff access, and live KPI charts.',
      impact:
        'Reduced manual invoicing overhead, gave management real-time visibility into margins and inventory turnover, and prevented stockouts.',
      archHighlights:
        'Modular React dashboard, real-time stock ledger, automated invoice PDF pipeline, and multi-tier access control.',
      modules: [
        {
          icon: 'warehouse',
          title: 'Live Inventory Ledger',
          desc: 'Real-time stock tracking with low-threshold alerts and supplier restock logs.',
        },
        {
          icon: 'receipt',
          title: 'Automated Invoicing',
          desc: 'Instant order billing, tax calculation, and printable digital invoice generation.',
        },
        {
          icon: 'analytics',
          title: 'Revenue & Expense KPIs',
          desc: 'Clean executive summary of daily cashflow, net margin, and top-performing SKUs.',
        },
      ],
    },
    idLang: {
      tabLabel: 'Sorai Business System',
      role: 'Full-Stack Web Developer',
      title: 'Sorai Business Management System',
      shortTitle: 'Sorai Business Management System',
      shortDesc:
        'Platform operasional bisnis menyeluruh yang menyatukan kontrol inventaris, faktur pesanan, analitik pendapatan, dan alur kerja staf dalam satu dasbor.',
      summary:
        'Platform operasional bisnis menyeluruh yang menyatukan kontrol inventaris, faktur pesanan, pelacakan pengeluaran, dan alur kerja staf dalam satu dasbor.',
      challenge:
        'Operasional bisnis bergantung pada alat terpisah untuk stok barang, faktur pelanggan, dan rekonsiliasi pendapatan harian sehingga rawan selisih data.',
      solution:
        'Membangun suite web React + Node.js dengan PostgreSQL yang memotong stok otomatis saat faktur dibuat, lengkap dengan hak akses staf dan grafik KPI.',
      impact:
        'Mengurangi pekerjaan administrasi faktur manual, memberi visibilitas margin secara langsung, dan mencegah kehabisan stok.',
      archHighlights:
        'Dasbor React modular, buku besar stok real-time, alur PDF faktur otomatis, dan kontrol akses bertingkat.',
      modules: [
        {
          icon: 'warehouse',
          title: 'Buku Besar Inventaris',
          desc: 'Pelacakan stok real-time dengan peringatan batas minimum dan catatan restock.',
        },
        {
          icon: 'receipt',
          title: 'Faktur Otomatis',
          desc: 'Penagihan pesanan instan, perhitungan pajak, dan pembuatan faktur digital siap cetak.',
        },
        {
          icon: 'analytics',
          title: 'KPI Pendapatan & Biaya',
          desc: 'Ringkasan arus kas harian, margin bersih, dan performa produk terlaris.',
        },
      ],
    },
  },
  {
    id: 'busur',
    category: 'web',
    code: 'CMS_CORE // 2024',
    year: '2024',
    icon: 'layers',
    stack: ['PHP / Laravel', 'MySQL', 'REST API', 'Alpine.js'],
    shortStack: ['PHP / Laravel', 'REST API'],
    en: {
      tabLabel: 'Busur Trisula CMS',
      role: 'CMS Architect & Developer',
      title: 'Busur Trisula CMS',
      shortTitle: 'Busur Trisula CMS',
      shortDesc:
        'Custom modular content management system with role-based publishing, structured media pipelines, and dynamic page assembly.',
      summary:
        'Custom modular content management system engineered with block-based page assembly, media optimization, and role-gated editorial publishing workflows.',
      challenge:
        'Generic off-the-shelf CMS templates introduced heavy plugin bloat, slow page loads, and rigid layouts that did not fit custom brand publishing needs.',
      solution:
        'Developed a lightweight Laravel-powered CMS with structured content blocks, clean media pipelines, draft/review states, and SEO-friendly routing.',
      impact:
        'Delivered fast editorial publishing without technical bottlenecks while maintaining strict visual consistency across every published page.',
      archHighlights:
        'Block-based page builder, media optimization pipeline, draft/publish workflow, and clean SEO-ready routing.',
      modules: [
        {
          icon: 'layout',
          title: 'Modular Page Builder',
          desc: 'Reusable hero, card, and editorial blocks assembled cleanly without breaking layout rules.',
        },
        {
          icon: 'media',
          title: 'Media Pipeline',
          desc: 'Structured image upload, automatic sizing, and alt-text enforcement for accessibility.',
        },
        {
          icon: 'shield',
          title: 'Editorial Roles',
          desc: 'Separate permissions for writers, editors, and administrators with draft previews.',
        },
      ],
    },
    idLang: {
      tabLabel: 'Busur Trisula CMS',
      role: 'Arsitek & Developer CMS',
      title: 'Busur Trisula CMS',
      shortTitle: 'Busur Trisula CMS',
      shortDesc:
        'Sistem manajemen konten modular kustom dengan publikasi berbasis peran, pipeline media terstruktur, dan penyusunan halaman dinamis.',
      summary:
        'Sistem manajemen konten modular kustom dengan penyusunan halaman berbasis blok, optimasi media, dan alur publikasi editorial berbasis peran.',
      challenge:
        'Template CMS umum sering membawa beban plugin berlebih, waktu muat lambat, dan tata letak kaku yang tidak sesuai kebutuhan publikasi merek.',
      solution:
        'Mengembangkan CMS ringan berbasis Laravel dengan blok konten terstruktur, pipeline media bersih, status draf/tinjauan, dan routing ramah SEO.',
      impact:
        'Mempercepat publikasi editorial tanpa hambatan teknis sekaligus menjaga konsistensi visual di setiap halaman.',
      archHighlights:
        'Penyusun halaman berbasis blok, optimasi media, alur draf/publikasi, dan routing siap SEO.',
      modules: [
        {
          icon: 'layout',
          title: 'Penyusun Blok Modular',
          desc: 'Blok hero, kartu, dan artikel yang dapat digunakan ulang tanpa merusak tata letak.',
        },
        {
          icon: 'media',
          title: 'Pipeline Media',
          desc: 'Unggah gambar terstruktur dengan pengaturan ukuran otomatis dan teks alternatif.',
        },
        {
          icon: 'shield',
          title: 'Peran Editorial',
          desc: 'Hak akses terpisah untuk penulis, editor, dan admin dengan pratinjau draf.',
        },
      ],
    },
  },
  {
    id: 'spp',
    category: 'enterprise',
    code: 'FINTECH_EDU // 2023',
    year: '2023',
    icon: 'receipt_long',
    stack: ['TypeScript', 'MySQL', 'Express', 'Tailwind CSS'],
    shortStack: ['TypeScript', 'MySQL'],
    en: {
      tabLabel: 'Dynamic SPP System',
      role: 'Full-Stack Developer',
      title: 'Dynamic SPP System',
      shortTitle: 'Dynamic SPP System',
      shortDesc:
        'Automated school tuition (SPP) billing platform featuring flexible fee tiers, instant digital receipts, and real-time arrears tracking.',
      summary:
        'Automated school tuition (SPP) billing platform featuring flexible fee tiers, instant digital receipts, and real-time arrears reconciliation.',
      challenge:
        'Manual school tuition recording in ledgers caused slow payment verification, difficulty applying scholarship/sibling discounts, and delayed monthly financial reports.',
      solution:
        'Built a dynamic fee-tier engine supporting custom student billing rules, instant receipt generation, and a real-time arrears dashboard for school finance staff.',
      impact:
        'Accelerated monthly tuition reconciliation, eliminated calculation errors on discounted tiers, and improved transparency for parents and administrators.',
      archHighlights:
        'Dynamic fee-tier engine, instant digital receipt generation, arrears dashboard, and parent/admin portals.',
      modules: [
        {
          icon: 'tune',
          title: 'Dynamic Fee Tiers',
          desc: 'Configurable tuition rules per grade, scholarship status, and academic year.',
        },
        {
          icon: 'verified',
          title: 'Digital Receipts',
          desc: 'Instant verifiable payment receipts with unique transaction reference codes.',
        },
        {
          icon: 'wallet',
          title: 'Arrears Ledger',
          desc: 'Real-time overview of paid, pending, and overdue student accounts.',
        },
      ],
    },
    idLang: {
      tabLabel: 'Dynamic SPP System',
      role: 'Full-Stack Developer',
      title: 'Dynamic SPP System',
      shortTitle: 'Dynamic SPP System',
      shortDesc:
        'Platform penagihan SPP sekolah otomatis dengan tarif fleksibel, kuitansi digital instan, dan pelacakan tunggakan real-time.',
      summary:
        'Platform penagihan SPP sekolah otomatis dengan aturan tarif dinamis, pembuatan kuitansi digital instan, dan rekonsiliasi tunggakan real-time.',
      challenge:
        'Pencatatan SPP manual di buku kas memperlambat verifikasi pembayaran, menyulitkan penerapan potongan beasiswa, dan menunda laporan keuangan bulanan.',
      solution:
        'Membangun mesin tarif dinamis yang mendukung aturan tagihan per siswa, kuitansi digital instan, dan dasbor tunggakan real-time bagi staf keuangan.',
      impact:
        'Mempercepat rekonsiliasi SPP bulanan, menghilangkan kesalahan hitung tarif khusus, dan meningkatkan transparansi administrasi.',
      archHighlights:
        'Mesin tarif dinamis, kuitansi digital instan, dasbor tunggakan, dan portal wali murid/admin.',
      modules: [
        {
          icon: 'tune',
          title: 'Tarif Dinamis',
          desc: 'Aturan biaya fleksibel per tingkat kelas, status beasiswa, dan tahun ajaran.',
        },
        {
          icon: 'verified',
          title: 'Kuitansi Digital',
          desc: 'Bukti pembayaran instan dengan kode referensi transaksi yang dapat diverifikasi.',
        },
        {
          icon: 'wallet',
          title: 'Buku Tunggakan',
          desc: 'Pantauan langsung status lunas, tertunda, dan jatuh tempo per siswa.',
        },
      ],
    },
  },
  {
    id: 'prayer',
    category: 'web',
    code: 'REALTIME_WEB // 2022',
    year: '2022',
    icon: 'schedule',
    stack: ['JavaScript', 'HTML5 / CSS3', 'Prayer Times API'],
    shortStack: ['JavaScript', 'Prayer API'],
    en: {
      tabLabel: 'Real-Time Prayer Web',
      role: 'Frontend Developer',
      title: 'Real-Time Prayer Schedule Website',
      shortTitle: 'Real-Time Prayer Schedule',
      shortDesc:
        'Live prayer schedule web app with city-accurate API synchronization, next-prayer countdowns, and high-contrast dark mode legibility.',
      summary:
        'Live prayer schedule web app with city-accurate API synchronization, second-by-second next-prayer countdowns, and high-contrast dark mode legibility.',
      challenge:
        'Many prayer schedule sites were cluttered with ads, slow to load on mobile connections, and lacked clear visual focus on the upcoming prayer countdown.',
      solution:
        'Created a clean, dark-mode-first web utility with instant city selection, local caching for offline resilience, and a live countdown timer.',
      impact:
        'Delivered a fast, distraction-free daily utility accessible on both desktop displays and mobile phones.',
      archHighlights:
        'Client-side geolocation/city selector, live countdown tick engine, local caching, and responsive mobile-first layout.',
      modules: [
        {
          icon: 'globe',
          title: 'City Synchronization',
          desc: 'Instant lookup of accurate daily prayer times across Indonesian and global cities.',
        },
        {
          icon: 'timer',
          title: 'Live Countdown Engine',
          desc: 'Second-by-second countdown highlighting the next upcoming prayer window.',
        },
        {
          icon: 'contrast',
          title: 'Dark-Mode Legibility',
          desc: 'High-contrast typography designed for effortless glanceability day or night.',
        },
      ],
    },
    idLang: {
      tabLabel: 'Website Jadwal Sholat',
      role: 'Frontend Developer',
      title: 'Website Jadwal Sholat Real-Time',
      shortTitle: 'Real-Time Prayer Schedule',
      shortDesc:
        'Aplikasi web jadwal sholat langsung dengan sinkronisasi API per kota, hitung mundur waktu berikutnya, dan keterbacaan mode gelap kontras tinggi.',
      summary:
        'Aplikasi web jadwal sholat langsung dengan sinkronisasi API per kota, hitung mundur waktu sholat berikutnya, dan keterbacaan mode gelap yang tajam.',
      challenge:
        'Banyak situs jadwal sholat penuh iklan, lambat di koneksi seluler, dan kurang menonjolkan hitung mundur waktu sholat berikutnya.',
      solution:
        'Merancang utilitas web mode gelap yang bersih dengan pemilihan kota instan, cache lokal, dan pengatur waktu hitung mundur langsung.',
      impact:
        'Menghadirkan utilitas harian yang cepat dan bebas gangguan baik di layar desktop maupun ponsel.',
      archHighlights:
        'Pemilih kota sisi klien, mesin hitung mundur langsung, cache lokal, dan tata letak mobile-first responsif.',
      modules: [
        {
          icon: 'globe',
          title: 'Sinkronisasi Kota',
          desc: 'Pencarian cepat jadwal sholat harian yang akurat untuk kota di Indonesia dan global.',
        },
        {
          icon: 'timer',
          title: 'Hitung Mundur Langsung',
          desc: 'Penghitung detik demi detik yang menyoroti waktu sholat berikutnya.',
        },
        {
          icon: 'contrast',
          title: 'Keterbacaan Mode Gelap',
          desc: 'Tipografi kontras tinggi agar mudah dibaca sekilas kapan saja.',
        },
      ],
    },
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'm1',
    track: 'career',
    isCurrent: true,
    date: { en: '2024 — PRESENT', id: '2024 — SEKARANG' },
    tag: { en: 'EXPERIENCE', id: 'PENGALAMAN' },
    title: {
      en: 'Engineering Staff — Harbour Bay Downtown, Batam',
      id: 'Staf Engineering — Harbour Bay Downtown, Batam',
    },
    desc: {
      en: 'Managing day-to-day building engineering operations across commercial waterfront facilities in Batam. Responsible for mechanical, electrical, and plumbing (MEP) preventive maintenance, fault diagnostics, and digitizing shift logbooks for faster team coordination.',
      id: 'Mengelola operasional teknik gedung harian di kawasan komersial Harbour Bay Batam. Bertanggung jawab atas pemeliharaan preventif MEP, diagnosa gangguan teknis, serta digitalisasi logbook shift untuk koordinasi tim.',
    },
    tags: ['MEP Operations', 'Preventive Maintenance', 'Facility Telemetry'],
  },
  {
    id: 'm2',
    track: 'project',
    projectId: 'eis',
    date: { en: '2025', id: '2025' },
    tag: { en: 'PROJECT RELEASE', id: 'RILIS PROYEK' },
    title: { en: 'Engineering Information System', id: 'Engineering Information System' },
    desc: {
      en: 'Born directly from field engineering needs: a centralized web platform replacing paper checklists with structured equipment asset registries, maintenance ticket routing, and automated shift reports.',
      id: 'Lahir langsung dari kebutuhan lapangan: platform web terpusat yang menggantikan daftar periksa kertas dengan registri aset peralatan, pelacakan tiket pemeliharaan, dan laporan shift otomatis.',
    },
    tags: ['Laravel', 'MySQL', 'Tailwind CSS'],
  },
  {
    id: 'm3',
    track: 'project',
    projectId: 'sorai',
    date: { en: '2024', id: '2024' },
    tag: { en: 'PROJECT RELEASE', id: 'RILIS PROYEK' },
    title: { en: 'Sorai Business Management System', id: 'Sorai Business Management System' },
    desc: {
      en: 'Full-stack commercial suite unifying inventory control, order invoicing, expense tracking, and multi-role staff permissions in a single real-time operations dashboard.',
      id: 'Sistem manajemen bisnis full-stack yang menyatukan kontrol inventaris, faktur pesanan, pelacakan pengeluaran, dan hak akses staf dalam satu dasbor operasional.',
    },
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'm4',
    track: 'project',
    projectId: 'busur',
    date: { en: '2024', id: '2024' },
    tag: { en: 'PROJECT RELEASE', id: 'RILIS PROYEK' },
    title: { en: 'Busur Trisula CMS', id: 'Busur Trisula CMS' },
    desc: {
      en: 'Custom modular content management system engineered with block-based page assembly, media optimization, and role-gated editorial publishing workflows.',
      id: 'Sistem manajemen konten modular kustom dengan penyusunan halaman berbasis blok, optimasi media, dan alur publikasi editorial berbasis peran.',
    },
    tags: ['PHP / Laravel', 'REST API'],
  },
  {
    id: 'm5',
    track: 'project',
    projectId: 'spp',
    date: { en: '2023', id: '2023' },
    tag: { en: 'PROJECT RELEASE', id: 'RILIS PROYEK' },
    title: { en: 'Dynamic SPP System', id: 'Dynamic SPP System' },
    desc: {
      en: 'Automated school tuition (SPP) billing platform with dynamic fee-tier rules, instant digital receipt generation, and real-time arrears reconciliation for administrators.',
      id: 'Platform penagihan SPP sekolah otomatis dengan aturan tarif dinamis, pembuatan kuitansi digital instan, dan rekonsiliasi tunggakan real-time.',
    },
    tags: ['TypeScript', 'MySQL'],
  },
  {
    id: 'm6',
    track: 'career',
    date: { en: '2022 — 2026', id: '2022 — 2026' },
    tag: { en: 'EXPERIENCE', id: 'PENGALAMAN' },
    title: { en: 'Independent Web Developer', id: 'Web Developer Independen' },
    desc: {
      en: 'Partnered with schools, local businesses, and organizations to design, build, and deploy bespoke web applications—transforming manual spreadsheets into structured, responsive software.',
      id: 'Bermitra dengan sekolah, bisnis lokal, dan organisasi untuk merancang dan meluncurkan aplikasi web kustom—mengubah pencatatan manual menjadi perangkat lunak responsif.',
    },
  },
  {
    id: 'm7',
    track: 'project',
    projectId: 'prayer',
    date: { en: '2022', id: '2022' },
    tag: { en: 'PROJECT RELEASE', id: 'RILIS PROYEK' },
    title: { en: 'Real-Time Prayer Schedule Website', id: 'Real-Time Prayer Schedule Website' },
    desc: {
      en: 'First public web utility featuring live city-synchronized prayer times, second-by-second next-prayer countdowns, and a distraction-free dark interface.',
      id: 'Utilitas web publik pertama dengan sinkronisasi jadwal sholat per kota secara langsung, hitung mundur waktu sholat berikutnya, dan antarmuka gelap yang nyaman dibaca.',
    },
    tags: ['JavaScript', 'Prayer API'],
  },
  {
    id: 'm8',
    track: 'career',
    isEducation: true,
    date: { en: 'ONGOING', id: 'BERJALAN' },
    tag: { en: 'EDUCATION', id: 'PENDIDIKAN' },
    title: { en: 'Informatics Engineering Student', id: 'Mahasiswa Teknik Informatika' },
    desc: {
      en: 'Building a rigorous foundation in data structures, software architecture, relational database design, and computer networks while applying every concept directly to production web systems.',
      id: 'Membangun fondasi kuat dalam struktur data, arsitektur perangkat lunak, perancangan basis data relasional, dan jaringan komputer sambil menerapkannya pada sistem produksi nyata.',
    },
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'frontend',
    code: 'UI // 01',
    icon: 'web',
    en: {
      title: 'Frontend & Interface Systems',
      shortTitle: 'Frontend & Interface',
      desc: 'Designing responsive, accessible interfaces with structured design tokens, glassmorphic dark themes, and zero-framework-bloat client interactivity.',
      shortDesc: 'Crafting responsive, accessible interfaces with structured design systems.',
      appliedIn: 'Prayer Web • Sorai • Busur Trisula',
    },
    idLang: {
      title: 'Frontend & Sistem Antarmuka',
      shortTitle: 'Frontend & Antarmuka',
      desc: 'Merancang antarmuka responsif dan aksesibel dengan token desain terstruktur, tema gelap glassmorphic, dan interaktivitas klien yang ringan.',
      shortDesc: 'Membangun antarmuka responsif dan aksesibel dengan sistem desain terstruktur.',
      appliedIn: 'Prayer Web • Sorai • Busur Trisula',
    },
    bars: [
      { label: 'HTML5, CSS3 & Tailwind CSS', pct: 95, accent: 'blue' },
      { label: 'JavaScript (ES6+) & TypeScript', pct: 90, accent: 'blue' },
      { label: 'React / Next.js Component Architecture', pct: 85, accent: 'cyan' },
    ],
    chips: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript / TS', 'React / Next.js'],
  },
  {
    id: 'backend',
    code: 'API // 02',
    icon: 'database',
    en: {
      title: 'Backend & Data Architecture',
      shortTitle: 'Backend & Architecture',
      desc: 'Engineering relational schemas, role-based access control, billing engines, and RESTful APIs built for institutional reliability.',
      shortDesc: 'Building secure APIs, relational schemas, and role-based business logic.',
      appliedIn: 'Dynamic SPP • EIS • Sorai',
    },
    idLang: {
      title: 'Backend & Arsitektur Data',
      shortTitle: 'Backend & Arsitektur',
      desc: 'Membangun skema relasional, kontrol akses berbasis peran, mesin penagihan, dan RESTful API untuk keandalan institusional.',
      shortDesc: 'Merancang API yang aman, skema relasional, dan logika bisnis berbasis peran.',
      appliedIn: 'Dynamic SPP • EIS • Sorai',
    },
    bars: [
      { label: 'PHP / Laravel & MVC Systems', pct: 92, accent: 'blue' },
      { label: 'MySQL & PostgreSQL Modeling', pct: 88, accent: 'blue' },
      { label: 'Node.js / Express & REST APIs', pct: 84, accent: 'cyan' },
    ],
    chips: ['PHP / Laravel', 'Node.js', 'MySQL / PostgreSQL', 'RESTful APIs'],
  },
  {
    id: 'engineering',
    code: 'FIELD // 03',
    icon: 'engineering',
    highlighted: true,
    en: {
      title: 'Building Engineering & MEP Tech',
      shortTitle: 'Engineering & Operations',
      desc: 'Hands-on commercial building operations at Harbour Bay Downtown, Batam—translating physical MEP workflows into digital telemetry.',
      shortDesc: 'Bridging facility maintenance, CAD/blueprints, and software deployment.',
      appliedIn: 'Harbour Bay Downtown • EIS',
    },
    idLang: {
      title: 'Teknik Gedung & Teknologi MEP',
      shortTitle: 'Engineering & Operasional',
      desc: 'Operasional gedung komersial langsung di Harbour Bay Downtown, Batam—menerjemahkan alur kerja MEP fisik menjadi telemetri digital.',
      shortDesc: 'Menghubungkan pemeliharaan fasilitas, cetak biru teknis, dan deployment sistem.',
      appliedIn: 'Harbour Bay Downtown • EIS',
    },
    bars: [
      { label: 'MEP Preventive Maintenance', pct: 90, accent: 'cyan' },
      { label: 'Digital Engineering Logbooks & SOPs', pct: 94, accent: 'blue' },
      { label: 'Technical Blueprint & Schematic Literacy', pct: 86, accent: 'cyan' },
    ],
    chips: ['MEP Systems', 'Git / GitHub', 'System Analysis', 'Figma'],
  },
  {
    id: 'tooling',
    code: 'OPS // 04',
    icon: 'terminal',
    en: {
      title: 'DevOps, Analysis & Tooling',
      shortTitle: 'DevOps & Tooling',
      desc: 'Streamlining delivery from requirements analysis and Figma wireframes to version-controlled deployment.',
      shortDesc: 'Version control, ERD modeling, and structured UI prototyping.',
      appliedIn: 'All 5 Production Systems',
    },
    idLang: {
      title: 'DevOps, Analisis & Perangkat',
      shortTitle: 'DevOps & Perangkat',
      desc: 'Menyelaraskan pengiriman dari analisis kebutuhan dan wireframe Figma hingga deployment terkontrol versi.',
      shortDesc: 'Kontrol versi, pemodelan ERD, dan prototyping UI terstruktur.',
      appliedIn: 'All 5 Production Systems',
    },
    bars: [
      { label: 'Git, GitHub & Release Workflows', pct: 90, accent: 'blue' },
      { label: 'System Analysis & ERD Modeling', pct: 89, accent: 'blue' },
      { label: 'Figma UI Systems & Prototyping', pct: 85, accent: 'cyan' },
    ],
    chips: ['Git / GitHub', 'ERD Modeling', 'Figma', 'Release Pipelines'],
  },
  {
    id: 'ai',
    code: 'AI // 05',
    icon: 'auto_awesome',
    wide: true,
    en: {
      title: 'AI & Prompt Engineering',
      shortTitle: 'AI & Prompt Engineering',
      desc: 'Leveraging large language models, structured prompt engineering, and AI coding agents to accelerate full-stack development, automated debugging, documentation, and operational workflow automation.',
      shortDesc: 'Accelerating software delivery, debugging, and operational workflows with AI.',
      appliedIn: 'Rapid Prototyping, EIS & Daily Dev',
    },
    idLang: {
      title: 'AI & Prompt Engineering',
      shortTitle: 'AI & Prompt Engineering',
      desc: 'Memanfaatkan model bahasa besar (LLM), prompt engineering terstruktur, dan AI coding agent untuk mempercepat pengembangan full-stack, debugging otomatis, dokumentasi, dan otomatisasi alur kerja.',
      shortDesc: 'Mempercepat pengembangan perangkat lunak, debugging, dan otomatisasi alur kerja dengan AI.',
      appliedIn: 'Rapid Prototyping, EIS & Daily Dev',
    },
    bars: [
      { label: 'Prompt Engineering & Context Design', pct: 92, accent: 'blue' },
      { label: 'AI-Assisted Coding & Refactoring', pct: 90, accent: 'blue' },
      { label: 'LLM APIs & Workflow Automation', pct: 86, accent: 'cyan' },
    ],
    chips: ['Prompt Engineering', 'AI-Assisted Coding', 'LLM Integration', 'Workflow Automation'],
  },
];

export const NAV_LABELS = {
  en: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    cta: 'Hire / Collaborate',
    backHome: 'Back to Portfolio Overview',
    footerHome: 'PORTFOLIO HOME',
  },
  id: {
    about: 'Tentang',
    experience: 'Pengalaman',
    projects: 'Proyek',
    skills: 'Keahlian',
    contact: 'Kontak',
    cta: 'Kolaborasi',
    backHome: 'Kembali ke Beranda Portofolio',
    footerHome: 'BERANDA PORTOFOLIO',
  },
};
