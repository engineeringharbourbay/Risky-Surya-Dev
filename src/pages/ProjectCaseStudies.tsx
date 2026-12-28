import { useState } from 'react';
import {
  ArrowLeft,
  AlertTriangle,
  Compass,
  Mail,
  Package,
  ClipboardCheck,
  FileText,
  Warehouse,
  Receipt,
  BarChart3,
  LayoutGrid,
  Image as ImageIcon,
  ShieldCheck,
  Sliders,
  BadgeCheck,
  Wallet,
  Globe,
  Timer,
  Contrast,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  EIS_IMAGE_PATH,
  NAV_LABELS,
  PROJECTS,
  ProjectModule,
} from '../data/portfolioData';

const COPY = {
  en: {
    kicker: 'CASE_STUDY // SYSTEM_BLUEPRINT',
    challenge: 'Operational Challenge',
    solution: 'Engineered Solution',
    modulesKicker: '// SYSTEM_MODULES',
    modulesTitle: 'Core Architecture & Modules',
    impactKicker: '// MEASURABLE_OUTCOME',
    impactTitle: 'Operational Impact',
    nextKicker: '// COLLABORATE',
    nextTitle: 'Need a Custom System?',
    nextDesc:
      'Available for custom web platforms, CMS architecture, and operational dashboards.',
    nextCta: 'Discuss a Project',
  },
  id: {
    kicker: 'STUDI_KASUS // CETAK_BIRU_SISTEM',
    challenge: 'Tantangan Operasional',
    solution: 'Solusi Terstruktur',
    modulesKicker: '// MODUL_SISTEM',
    modulesTitle: 'Arsitektur & Modul Utama',
    impactKicker: '// DAMPAK_NYATA',
    impactTitle: 'Dampak Operasional',
    nextKicker: '// KOLABORASI',
    nextTitle: 'Butuh Sistem Kustom?',
    nextDesc:
      'Terbuka untuk pengembangan platform web kustom, arsitektur CMS, dan dasbor operasional.',
    nextCta: 'Diskusikan Proyek',
  },
};

function ModuleIcon({ icon }: { icon: ProjectModule['icon'] }) {
  const cls = 'w-5 h-5 text-cyan-accent';
  switch (icon) {
    case 'inventory':
      return <Package className={cls} />;
    case 'fact_check':
      return <ClipboardCheck className={cls} />;
    case 'summarize':
      return <FileText className={cls} />;
    case 'warehouse':
      return <Warehouse className={cls} />;
    case 'receipt':
      return <Receipt className={cls} />;
    case 'analytics':
      return <BarChart3 className={cls} />;
    case 'layout':
      return <LayoutGrid className={cls} />;
    case 'media':
      return <ImageIcon className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'tune':
      return <Sliders className={cls} />;
    case 'verified':
      return <BadgeCheck className={cls} />;
    case 'wallet':
      return <Wallet className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'timer':
      return <Timer className={cls} />;
    case 'contrast':
      return <Contrast className={cls} />;
  }
}

export function ProjectCaseStudies() {
  const { lang, selectedProjectId, setSelectedProjectId, navigate } = useApp();
  const [imgError, setImgError] = useState(false);
  const t = COPY[lang];
  const labels = NAV_LABELS[lang];

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];
  const data = lang === 'en' ? activeProject.en : activeProject.idLang;

  const handleSelect = (id: typeof activeProject.id) => {
    setSelectedProjectId(id);
    window.history.replaceState(null, '', `#/projects?id=${id}`);
  };

  return (
    <main className="relative z-10">
      {/* CASE STUDY HEADER & 5-PROJECT SELECTOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('home', { hash: 'projects' })}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-cyan-accent transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{labels.backHome}</span>
            </button>
            <span className="font-mono text-[12px] text-cyan-accent">{t.kicker}</span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 pt-1"
            role="tablist"
            aria-label="Select Project Case Study"
          >
            {PROJECTS.map((proj) => {
              const active = proj.id === activeProject.id;
              const pCopy = lang === 'en' ? proj.en : proj.idLang;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelect(proj.id)}
                  className={`px-4 py-1.5 rounded-full font-label text-[12px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-electric-blue text-on-electric-blue'
                      : 'bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent'
                  }`}
                >
                  {pCopy.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container">
                  {activeProject.code}
                </span>
                <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {data.role}
                </span>
              </div>

              <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold tracking-[-1px] text-light-on-surface dark:text-dark-on-surface text-balance">
                {data.title}
              </h1>

              <p className="font-body text-[16px] sm:text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                {data.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/60 border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
                <div className="relative rounded-lg overflow-hidden border border-cyan-accent/25 aspect-video bg-dark-surface-container-lowest">
                  {!imgError ? (
                    <img
                      src={EIS_IMAGE_PATH}
                      alt={`${data.title} architectural overview`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-dark-background font-mono text-[12px] text-cyan-accent">
                      {activeProject.code}
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-dark-background/95 via-dark-background/60 to-transparent flex items-center justify-between">
                    <span className="font-mono text-[11px] text-cyan-accent">
                      {activeProject.code}
                    </span>
                    <span className="font-mono text-[11px] text-dark-on-surface-variant tabular-nums">
                      {activeProject.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGE & SOLUTION GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <article className="h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-warning shrink-0" />
              <h2 className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.challenge}
              </h2>
            </div>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {data.challenge}
            </p>
          </article>

          <article className="h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-cyan-accent/40">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-cyan-accent shrink-0" />
              <h2 className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.solution}
              </h2>
            </div>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {data.solution}
            </p>
          </article>
        </div>
      </section>

      {/* CORE SYSTEM MODULES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="flex flex-col gap-2 mb-6">
          <span className="font-mono text-[12px] text-cyan-accent">{t.modulesKicker}</span>
          <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.modulesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {data.modules.map((m) => (
            <article
              key={m.title}
              className="h-full flex flex-col gap-2.5 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <ModuleIcon icon={m.icon} />
              <h3 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {m.title}
              </h3>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {m.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* TECH STACK & OUTCOME */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-light-outline-variant dark:border-dark-outline-variant pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[12px] text-cyan-accent">{t.impactKicker}</span>
              <h3 className="font-headline text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.impactTitle}
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {data.impact}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary">
                {t.nextKicker}
              </span>
              <h3 className="font-headline text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.nextTitle}
              </h3>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.nextDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('contact', { hash: 'inquiry-form' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{t.nextCta}</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
