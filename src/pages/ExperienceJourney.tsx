import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Code2, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NAV_LABELS, TIMELINE_MILESTONES } from '../data/portfolioData';

const COPY = {
  en: {
    pageTitle: 'Professional Experience & Project Journey',
    pageSubtitle:
      'A chronological record of field engineering at Harbour Bay Downtown, Batam, Informatics Engineering studies, and five production web systems built from concept to deployment.',
    filterAll: 'All Milestones (8)',
    filterCareer: 'Experience & Education (3)',
    filterProjects: 'Project Releases (5)',
    sum1Tag: 'CURRENT_ROLE',
    sum1Title: 'Engineering Staff',
    sum1Desc:
      'Harbour Bay Downtown, Batam — Building MEP systems, preventive maintenance & digital operations.',
    sum2Tag: 'SOFTWARE_CRAFT',
    sum2Title: 'Full-Stack Web Developer',
    sum2Desc:
      'Architecting CMS platforms, tuition billing, business suites & engineering information systems.',
    sum3Tag: 'ACADEMIC_TRACK',
    sum3Title: 'Informatics Engineering',
    sum3Desc:
      'Undergraduate focus on software engineering, database architecture & web technologies.',
    openCase: 'View Case Study',
  },
  id: {
    pageTitle: 'Pengalaman Profesional & Perjalanan Proyek',
    pageSubtitle:
      'Catatan kronologis pengalaman engineering lapangan di Harbour Bay Downtown, Batam, studi Teknik Informatika, dan lima sistem web produksi dari konsep hingga rilis.',
    filterAll: 'Semua Pencapaian (8)',
    filterCareer: 'Pengalaman & Pendidikan (3)',
    filterProjects: 'Rilis Proyek (5)',
    sum1Tag: 'PERAN_SAAT_INI',
    sum1Title: 'Staf Engineering',
    sum1Desc:
      'Harbour Bay Downtown, Batam — Sistem MEP gedung, pemeliharaan preventif & operasional digital.',
    sum2Tag: 'REKAYASA_WEB',
    sum2Title: 'Full-Stack Web Developer',
    sum2Desc:
      'Merancang platform CMS, sistem SPP, manajemen bisnis & sistem informasi engineering.',
    sum3Tag: 'JALUR_AKADEMIK',
    sum3Title: 'Teknik Informatika',
    sum3Desc:
      'Fokus studi pada rekayasa perangkat lunak, arsitektur basis data & teknologi web.',
    openCase: 'Lihat Studi Kasus',
  },
};

export function ExperienceJourney() {
  const { lang, navigate } = useApp();
  const t = COPY[lang];
  const labels = NAV_LABELS[lang];
  const [track, setTrack] = useState<'all' | 'career' | 'project'>('all');

  const items =
    track === 'all' ? TIMELINE_MILESTONES : TIMELINE_MILESTONES.filter((m) => m.track === track);

  return (
    <main className="relative z-10">
      {/* HEADER & CONTROLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-cyan-accent transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{labels.backHome}</span>
            </button>
            <span className="font-mono text-[12px] text-cyan-accent">TIMELINE // 2022 — 2026</span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold tracking-[-1px] text-light-on-surface dark:text-dark-on-surface text-balance">
            {t.pageTitle}
          </h1>

          <p className="font-body text-[16px] sm:text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {t.pageSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2" role="group" aria-label="Timeline Filter">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'career', label: t.filterCareer },
                { id: 'project', label: t.filterProjects },
              ] as const
            ).map((btn) => {
              const active = track === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setTrack(btn.id)}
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
      </section>

      {/* SUMMARY BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="h-full flex flex-col justify-between gap-3 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-cyan-accent/40">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-cyan-accent">{t.sum1Tag}</span>
              <Building2 className="w-5 h-5 text-cyan-accent" />
            </div>
            <h2 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.sum1Title}
            </h2>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.sum1Desc}
            </p>
          </div>

          <div className="h-full flex flex-col justify-between gap-3 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary">
                {t.sum2Tag}
              </span>
              <Code2 className="w-5 h-5 text-light-primary dark:text-dark-primary" />
            </div>
            <h2 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.sum2Title}
            </h2>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.sum2Desc}
            </p>
          </div>

          <div className="h-full flex flex-col justify-between gap-3 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.sum3Tag}
              </span>
              <GraduationCap className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
            </div>
            <h2 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.sum3Title}
            </h2>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.sum3Desc}
            </p>
          </div>
        </div>
      </section>

      {/* CHRONOLOGICAL VERTICAL TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 border-t border-light-outline-variant dark:border-dark-outline-variant pb-16">
        <div className="relative flex flex-col gap-6 pl-6 md:pl-8 border-l border-light-outline-variant dark:border-dark-outline-variant">
          {items.map((item) => {
            const isCareer = item.track === 'career';
            return (
              <article
                key={item.id}
                className={`relative p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border transition-colors duration-200 ${
                  item.isCurrent
                    ? 'border-cyan-accent/40 shadow-[0_0_30px_rgba(34,211,238,0.08)]'
                    : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-cyan-accent'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] md:-left-[41px] top-6 w-4 h-4 rounded-full border-4 border-light-background dark:border-dark-background ${
                    isCareer ? 'bg-cyan-accent' : 'bg-electric-blue'
                  }`}
                />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`font-mono text-[11px] sm:text-[12px] px-2.5 py-1 rounded-sm ${
                        isCareer
                          ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                          : 'bg-electric-blue/20 text-light-primary dark:text-dark-primary'
                      }`}
                    >
                      {item.tag[lang]}
                    </span>
                    <h3 className="font-headline text-[20px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {item.title[lang]}
                    </h3>
                  </div>
                  <span
                    className={`font-mono text-[12px] tabular-nums shrink-0 ${
                      item.isCurrent
                        ? 'text-cyan-accent'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {item.date[lang]}
                  </span>
                </div>

                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {item.desc[lang]}
                </p>

                {(item.tags || item.projectId) && (
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                    <div className="flex flex-wrap gap-2">
                      {item.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {item.projectId && (
                      <button
                        type="button"
                        onClick={() => navigate('projects', { projectId: item.projectId })}
                        className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-cyan-accent hover:underline cursor-pointer"
                      >
                        <span>{t.openCase}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
