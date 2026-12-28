import { useState, FormEvent, useEffect } from 'react';
import {
  MapPin,
  Box,
  GraduationCap,
  Building2,
  Code2,
  Wrench,
  BarChart3,
  Layers,
  ReceiptText,
  Clock,
  Globe,
  Database,
  Cog,
  Sparkles,
  Mail,
  ArrowRight,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HERO_IMAGE_PATH,
  PROJECTS,
  SKILL_DOMAINS,
  ProjectItem,
} from '../data/portfolioData';

const COPY = {
  en: {
    heroCtaPrimary: 'Explore Projects',
    heroCtaSecondary: 'Get in Touch',
    metricSystems: 'Production Systems',
    metricOps: 'Facility & Web Ops',
    metricBilingual: 'Bilingual Delivery',
    aboutKicker: '// ABOUT_ME',
    aboutTitle: 'Where Software Architecture Meets Building Engineering',
    aboutP2:
      'Whether building a real-time prayer schedule interface, automating school tuition (SPP) administration, or architecting a custom CMS and engineering information system, I prioritize clarity, speed, and maintainability.',
    aboutCards: [
      { title: 'Informatics Eng.', desc: 'Systems design, databases & web architecture' },
      { title: 'Building Tech', desc: 'MEP operations & facility telemetry at Harbour Bay' },
      { title: 'Full-Stack Web', desc: 'Responsive UI, REST APIs & business automation' },
    ],
    expKicker: '// EXPERIENCE',
    expTitle: 'Professional Experience',
    exp1Period: 'Present',
    exp1Desc:
      'Supporting daily building engineering operations, preventive maintenance workflows, electrical/mechanical troubleshooting, and introducing digital engineering logbooks to modernize facility reporting.',
    exp2Org: 'Freelance & System Projects',
    exp2Desc:
      'Designing and deploying custom web applications, CMS platforms, educational payment systems, and business management dashboards tailored to real institutional and commercial workflows.',
    journeyKicker: '// PROJECT_JOURNEY',
    journeyTitle: 'Evolution of Craft',
    journeyPhases: [
      {
        label: 'PHASE 1 • 2022',
        title: 'Real-Time Interfaces',
        desc: 'Started with live API-driven utilities like the Real-Time Prayer Schedule Website, mastering responsive layouts and client-side state.',
      },
      {
        label: 'PHASE 2 • 2023',
        title: 'Institutional Systems',
        desc: 'Built the Dynamic SPP System to digitize school tuition workflows, role permissions, and financial reporting.',
      },
      {
        label: 'PHASE 3 • 2024',
        title: 'Modular Platforms',
        desc: 'Engineered Busur Trisula CMS and Sorai Business Management System with scalable component and database architectures.',
      },
      {
        label: 'PHASE 4 • 2025+',
        title: 'Engineering Convergence',
        desc: 'Unified software engineering with building operations through the Engineering Information System at Harbour Bay Downtown.',
      },
    ],
    projKicker: '// FEATURED_PROJECTS',
    projTitle: 'Selected Digital Systems',
    filterAll: 'All',
    filterEnterprise: 'Engineering & Business',
    filterWeb: 'CMS & Web Apps',
    inspectCase: 'Inspect Architecture',
    fullCaseStudy: 'Open Full Case Study',
    skillsKicker: '// TECHNICAL_STACK',
    skillsTitle: 'Skills & Capabilities',
    viewFullMatrix: 'View Full Skills Matrix',
    contactKicker: '// CONTACT',
    contactTitle: "Let's Build Something Reliable",
    contactDesc:
      'Open to web development collaborations, custom information systems, and engineering technology initiatives in Batam or remotely.',
    formName: 'Name',
    formEmail: 'Email',
    formMsg: 'Project Brief or Message',
    formSubmit: 'Send Inquiry',
    formSent: 'Message saved — Risky will respond shortly.',
    modalArch: 'SYSTEM HIGHLIGHTS',
    modalClose: 'Close',
  },
  id: {
    heroCtaPrimary: 'Jelajahi Proyek',
    heroCtaSecondary: 'Hubungi Saya',
    metricSystems: 'Sistem Produksi',
    metricOps: 'Operasional Gedung & Web',
    metricBilingual: 'Dukungan Dwibahasa',
    aboutKicker: '// TENTANG_SAYA',
    aboutTitle: 'Menyatukan Arsitektur Perangkat Lunak & Teknik Gedung',
    aboutP2:
      'Mulai dari jadwal sholat real-time, otomatisasi pembayaran SPP sekolah, hingga pengembangan CMS dan sistem informasi engineering, saya mengutamakan kejelasan, kecepatan, dan keandalan sistem.',
    aboutCards: [
      { title: 'Teknik Informatika', desc: 'Desain sistem, basis data & arsitektur web' },
      { title: 'Teknologi Gedung', desc: 'Operasional MEP & telemetri fasilitas di Harbour Bay' },
      { title: 'Full-Stack Web', desc: 'UI responsif, REST API & otomatisasi bisnis' },
    ],
    expKicker: '// PENGALAMAN',
    expTitle: 'Pengalaman Profesional',
    exp1Period: 'Saat Ini',
    exp1Desc:
      'Mendukung operasional teknik gedung harian, pemeliharaan preventif, penanganan sistem elektrikal/mekanikal, serta digitalisasi logbook engineering untuk pelaporan fasilitas.',
    exp2Org: 'Proyek Freelance & Sistem',
    exp2Desc:
      'Merancang dan meluncurkan aplikasi web kustom, platform CMS, sistem pembayaran pendidikan, serta dasbor manajemen bisnis sesuai kebutuhan institusi.',
    journeyKicker: '// PERJALANAN_PROYEK',
    journeyTitle: 'Evolusi Karya',
    journeyPhases: [
      {
        label: 'FASE 1 • 2022',
        title: 'Antarmuka Real-Time',
        desc: 'Dimulai dengan utilitas berbasis API seperti Website Jadwal Sholat Real-Time, menguasai tata letak responsif dan manajemen state.',
      },
      {
        label: 'FASE 2 • 2023',
        title: 'Sistem Institusional',
        desc: 'Membangun Sistem SPP Dinamis untuk mendigitalkan alur pembayaran sekolah, hak akses, dan laporan keuangan.',
      },
      {
        label: 'FASE 3 • 2024',
        title: 'Platform Modular',
        desc: 'Mengembangkan Busur Trisula CMS dan Sorai Business Management System dengan arsitektur komponen dan basis data terstruktur.',
      },
      {
        label: 'FASE 4 • 2025+',
        title: 'Konvergensi Engineering',
        desc: 'Menyatukan rekayasa perangkat lunak dengan operasional gedung melalui Engineering Information System di Harbour Bay Downtown.',
      },
    ],
    projKicker: '// PROYEK_UNGGULAN',
    projTitle: 'Sistem Digital Pilihan',
    filterAll: 'Semua',
    filterEnterprise: 'Engineering & Bisnis',
    filterWeb: 'CMS & Aplikasi Web',
    inspectCase: 'Lihat Arsitektur',
    fullCaseStudy: 'Buka Studi Kasus Lengkap',
    skillsKicker: '// KEAHLIAN_TEKNIS',
    skillsTitle: 'Keahlian & Kapabilitas',
    viewFullMatrix: 'Lihat Matriks Keahlian Lengkap',
    contactKicker: '// KONTAK',
    contactTitle: 'Mari Bangun Sistem yang Andal',
    contactDesc:
      'Terbuka untuk kolaborasi pengembangan web, sistem informasi kustom, dan inisiatif teknologi engineering di Batam maupun jarak jauh.',
    formName: 'Nama',
    formEmail: 'Email',
    formMsg: 'Ringkasan Proyek atau Pesan',
    formSubmit: 'Kirim Pesan',
    formSent: 'Pesan tersimpan — Risky akan segera merespons.',
    modalArch: 'SOROTAN SISTEM',
    modalClose: 'Tutup',
  },
};

function ProjectIcon({ icon }: { icon: ProjectItem['icon'] }) {
  const cls = 'w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant';
  switch (icon) {
    case 'engineering':
      return <Wrench className={cls} />;
    case 'monitoring':
      return <BarChart3 className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'receipt_long':
      return <ReceiptText className={cls} />;
    case 'schedule':
      return <Clock className={cls} />;
  }
}

function SkillIcon({ icon }: { icon: string }) {
  const cls = 'w-5 h-5 text-cyan-accent';
  switch (icon) {
    case 'web':
      return <Globe className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'engineering':
      return <Cog className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export function PortfolioHome() {
  const { lang, siteConfig, navigate, addInquiry } = useApp();
  const t = COPY[lang];

  const [filter, setFilter] = useState<'all' | 'enterprise' | 'web'>('all');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [contactSaved, setContactSaved] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const visibleProjects = PROJECTS.filter((p) => siteConfig.visibleProjects[p.id]);
  const filteredProjects =
    filter === 'all' ? visibleProjects : visibleProjects.filter((p) => p.category === filter);

  const homeSkillDomains = SKILL_DOMAINS.filter(
    (d) => d.id !== 'tooling' && siteConfig.visibleSkillDomains[d.id]
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    addInquiry({
      name: name.trim(),
      email: email.trim(),
      topic: 'Portfolio Home Inquiry',
      message: message.trim(),
      source: 'home',
    });
    setName('');
    setEmail('');
    setMessage('');
    setContactSaved(true);
  };

  return (
    <main className="relative z-10">
      {/* HERO SECTION */}
      <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container border border-cyan-accent/30 text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-[12px] font-medium">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{siteConfig.heroLocationBadge}</span>
              </span>
              <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                INFORMATICS_ENG // WEB_DEV
              </span>
            </div>

            <h1 className="font-display text-[34px] leading-[40px] sm:text-[52px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] font-bold tracking-[-0.75px] sm:tracking-[-1.5px] text-light-on-surface dark:text-dark-on-surface text-balance">
              {siteConfig.heroHeadline}
            </h1>

            <p className="font-body text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              {siteConfig.aboutSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent cursor-pointer"
              >
                <Box className="w-4 h-4 shrink-0" />
                <span>{t.heroCtaPrimary}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-md bg-light-surface-container dark:bg-dark-surface-container/80 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold transition-colors duration-200 hover:border-cyan-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent cursor-pointer"
              >
                <span>{t.heroCtaSecondary}</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {visibleProjects.length}+
                </span>
                <span className="font-body text-[12px] sm:text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.metricSystems}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-[22px] sm:text-[24px] font-semibold text-cyan-accent tabular-nums">
                  24/7
                </span>
                <span className="font-body text-[12px] sm:text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.metricOps}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  EN / ID
                </span>
                <span className="font-body text-[12px] sm:text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.metricBilingual}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Abstract 3D Visual */}
          <div className="lg:col-span-6">
            <div className="relative flex flex-col gap-3 p-3 sm:p-4 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/60 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant shadow-[0_0_50px_rgba(37,99,235,0.16)] animate-float-slow">
              <div className="relative overflow-hidden rounded-lg border border-cyan-accent/25 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest aspect-video">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Abstract 3D architectural and software engineering visual combining code blocks, blueprints, and building technology"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-dark-surface-container via-dark-background to-dark-secondary-container/40 gap-2 p-6 text-center">
                    <Box className="w-10 h-10 text-cyan-accent" />
                    <span className="font-mono text-[12px] text-cyan-accent">
                      BLUEPRINT // CODE_SYNTHESIS
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="font-mono text-[11px] sm:text-[12px] text-cyan-accent">
                  BLUEPRINT // CODE_SYNTHESIS
                </span>
                <span className="font-mono text-[11px] sm:text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  1.152° N, 103.998° E
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-t border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="font-mono text-[12px] text-cyan-accent">{t.aboutKicker}</span>
            <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold tracking-[-0.5px] text-light-on-surface dark:text-dark-on-surface text-balance">
              {t.aboutTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="font-body text-[16px] sm:text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {siteConfig.aboutSummary}
            </p>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t.aboutP2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <article className="flex flex-col gap-2 p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
                <GraduationCap className="w-5 h-5 text-cyan-accent" />
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {t.aboutCards[0].title}
                </h3>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.aboutCards[0].desc}
                </p>
              </article>

              <article className="flex flex-col gap-2 p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
                <Building2 className="w-5 h-5 text-cyan-accent" />
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {t.aboutCards[1].title}
                </h3>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.aboutCards[1].desc}
                </p>
              </article>

              <article className="flex flex-col gap-2 p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
                <Code2 className="w-5 h-5 text-cyan-accent" />
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {t.aboutCards[2].title}
                </h3>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.aboutCards[2].desc}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE SECTION */}
      <section
        id="experience"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-t border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] text-cyan-accent">{t.expKicker}</span>
            <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.expTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('experience')}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-cyan-accent hover:underline cursor-pointer self-start sm:self-auto"
          >
            <span>{lang === 'en' ? 'VIEW FULL TIMELINE' : 'LIHAT LINIMASA LENGKAP'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <article className="h-full flex flex-col justify-between gap-5 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant hover:border-cyan-accent/60 transition-colors duration-200">
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {siteConfig.primaryRoleTitle.split('—')[0]?.trim() || 'Engineering Staff'}
                  </h3>
                  <p className="font-body text-[16px] font-medium text-light-primary dark:text-dark-primary">
                    {siteConfig.primaryRoleTitle.split('—')[1]?.trim() || 'Harbour Bay Downtown, Batam'}
                  </p>
                </div>
                <span className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container tabular-nums shrink-0">
                  {t.exp1Period}
                </span>
              </div>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.exp1Desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              {['Building Systems', 'MEP Telemetry', 'Digital Logbooks'].map((chip) => (
                <span
                  key={chip}
                  className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {chip}
                </span>
              ))}
            </div>
          </article>

          <article className="h-full flex flex-col justify-between gap-5 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant hover:border-cyan-accent/60 transition-colors duration-200">
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {siteConfig.secondaryRoleTitle.split('(')[0]?.trim() || 'Independent Web Developer'}
                  </h3>
                  <p className="font-body text-[16px] font-medium text-light-primary dark:text-dark-primary">
                    {t.exp2Org}
                  </p>
                </div>
                <span className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface tabular-nums shrink-0">
                  2022 — 2026
                </span>
              </div>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.exp2Desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              {['Full-Stack Web', 'UI/UX Systems', 'Database Design'].map((chip) => (
                <span
                  key={chip}
                  className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {chip}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* PROJECT JOURNEY SECTION */}
      <section
        id="journey"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-t border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="flex flex-col gap-2 mb-8">
          <span className="font-mono text-[12px] text-cyan-accent">{t.journeyKicker}</span>
          <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.journeyTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {t.journeyPhases.map((phase, idx) => (
            <div
              key={phase.label}
              className={`h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border ${
                idx === 3
                  ? 'border-cyan-accent/40'
                  : 'border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <span className="font-mono text-[12px] text-cyan-accent tabular-nums">
                {phase.label}
              </span>
              <h3 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {phase.title}
              </h3>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {phase.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-t border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] text-cyan-accent">{t.projKicker}</span>
            <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.projTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Project Filters">
            {(
              [
                { id: 'all', label: `${t.filterAll} (${visibleProjects.length})` },
                { id: 'enterprise', label: t.filterEnterprise },
                { id: 'web', label: t.filterWeb },
              ] as const
            ).map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full font-label text-[12px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-electric-blue text-on-electric-blue'
                      : 'bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6-Column Bento Grid: Top 2 wide cards (3 cols), Bottom 3 cards (2 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch">
          {filteredProjects.map((project) => {
            const copy = lang === 'en' ? project.en : project.idLang;
            const spanClass =
              filter === 'all' && project.featuredWide ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setModalProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModalProject(project);
                  }
                }}
                className={`${spanClass} h-full flex flex-col justify-between gap-5 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant transition-all duration-200 hover:-translate-y-1 hover:border-cyan-accent hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] text-cyan-accent">{project.code}</span>
                    <ProjectIcon icon={project.icon} />
                  </div>
                  <h3
                    className={`font-headline font-semibold text-light-on-surface dark:text-dark-on-surface ${
                      project.featuredWide ? 'text-[22px] sm:text-[24px]' : 'text-[20px]'
                    }`}
                  >
                    {copy.shortTitle}
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {copy.shortDesc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.shortStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <span className="font-label text-[12px] font-medium text-light-primary dark:text-dark-primary">
                    {t.inspectCase}
                  </span>
                  <ArrowRight className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-t border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] text-cyan-accent">{t.skillsKicker}</span>
            <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.skillsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('skills')}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-cyan-accent hover:underline cursor-pointer self-start sm:self-auto"
          >
            <span>{t.viewFullMatrix.toUpperCase()}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {homeSkillDomains.map((domain) => {
            const copy = lang === 'en' ? domain.en : domain.idLang;
            return (
              <div
                key={domain.id}
                className="h-full flex flex-col gap-4 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant"
              >
                <div className="flex items-center gap-2.5">
                  <SkillIcon icon={domain.icon} />
                  <h3 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {copy.shortTitle}
                  </h3>
                </div>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {copy.shortDesc}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {domain.chips.map((chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-t border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-mono text-[12px] text-cyan-accent">{t.contactKicker}</span>
            <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
              {t.contactTitle}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t.contactDesc}
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-accent shrink-0" />
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="font-mono text-[12px] sm:text-[13px] text-light-on-surface dark:text-dark-on-surface hover:text-cyan-accent transition-colors"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-accent shrink-0" />
                <span className="font-mono text-[12px] sm:text-[13px] text-light-on-surface dark:text-dark-on-surface">
                  Harbour Bay Downtown, Batam, Indonesia
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {t.formName}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {t.formEmail}
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {t.formMsg}
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the system or website you want to build..."
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                {contactSaved && (
                  <span className="font-mono text-[12px] text-cyan-accent">{t.formSent}</span>
                )}
                <button
                  type="submit"
                  className="ml-auto inline-flex items-center justify-center px-6 py-3 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent cursor-pointer"
                >
                  {t.formSubmit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* PROJECT INSPECTION MODAL */}
      {modalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-background/80 backdrop-blur-md"
          onClick={() => setModalProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="w-full max-w-2xl p-6 sm:p-8 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-cyan-accent/40 shadow-[0_0_50px_rgba(37,99,235,0.2)] flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] text-cyan-accent">{modalProject.code}</span>
                <h3
                  id="modal-project-title"
                  className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  {(lang === 'en' ? modalProject.en : modalProject.idLang).title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent hover:text-cyan-accent cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {(lang === 'en' ? modalProject.en : modalProject.idLang).summary}
            </p>

            <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-mono text-[12px] text-cyan-accent block mb-1">
                {t.modalArch}
              </span>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface dark:text-dark-on-surface">
                {(lang === 'en' ? modalProject.en : modalProject.idLang).archHighlights}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {modalProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => setModalProject(null)}
                className="px-4 py-2 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-[13px] font-medium hover:border-cyan-accent cursor-pointer"
              >
                {t.modalClose}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = modalProject.id;
                  setModalProject(null);
                  navigate('projects', { projectId: id });
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-electric-blue text-on-electric-blue font-label text-[13px] font-semibold cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <span>{t.fullCaseStudy}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
