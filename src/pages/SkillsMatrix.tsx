import { useState } from 'react';
import {
  ArrowLeft,
  Globe,
  Database,
  Cog,
  Terminal,
  Sparkles,
  Box,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NAV_LABELS, SKILL_DOMAINS, SkillDomainId } from '../data/portfolioData';

const COPY = {
  en: {
    pageTitle: 'Skills & Technical Expertise Matrix',
    pageSubtitle:
      'A structured breakdown of frontend, backend, database, and building engineering competencies applied across production web platforms and Harbour Bay Downtown facility operations.',
    filterAll: 'All Domains',
    filterFe: 'Frontend & UI',
    filterBe: 'Backend & Data',
    filterEng: 'Building Engineering',
    filterTools: 'DevOps & Tooling',
    filterAi: 'AI & Automation',
    appliedIn: 'Applied in:',
    edgeKicker: '// CROSS_DISCIPLINARY_EDGE',
    edgeTitle: 'Software Rigor Meets Real-World Facility Operations',
    edgeDesc:
      'Combining Informatics Engineering with active field work at Harbour Bay Downtown means every system I build is grounded in how technicians, administrators, and business owners actually work under real operational pressure.',
    edgeCta: 'View Featured Projects',
  },
  id: {
    pageTitle: 'Matriks Keahlian & Kompetensi Teknis',
    pageSubtitle:
      'Rincian terstruktur kompetensi frontend, backend, basis data, dan teknik gedung yang diterapkan pada platform web produksi dan operasional Harbour Bay Downtown.',
    filterAll: 'Semua Domain',
    filterFe: 'Frontend & UI',
    filterBe: 'Backend & Data',
    filterEng: 'Teknik Gedung',
    filterTools: 'DevOps & Perangkat',
    filterAi: 'AI & Otomatisasi',
    appliedIn: 'Diterapkan pada:',
    edgeKicker: '// KEUNGGULAN_LINTAS_DISIPLIN',
    edgeTitle: 'Ketepatan Perangkat Lunak Bertemu Operasional Lapangan',
    edgeDesc:
      'Menggabungkan Teknik Informatika dengan kerja lapangan di Harbour Bay Downtown memastikan setiap sistem yang saya bangun selaras dengan cara kerja teknisi, admin, dan pemilik bisnis.',
    edgeCta: 'Lihat Proyek Unggulan',
  },
};

function DomainIcon({ id }: { id: SkillDomainId }) {
  const cls = 'w-5 h-5 text-cyan-accent shrink-0';
  switch (id) {
    case 'frontend':
      return <Globe className={cls} />;
    case 'backend':
      return <Database className={cls} />;
    case 'engineering':
      return <Cog className={cls} />;
    case 'tooling':
      return <Terminal className={cls} />;
    case 'ai':
      return <Sparkles className={cls} />;
  }
}

export function SkillsMatrix() {
  const { lang, siteConfig, navigate } = useApp();
  const t = COPY[lang];
  const labels = NAV_LABELS[lang];
  const [filter, setFilter] = useState<'all' | SkillDomainId>('all');

  const visibleDomains = SKILL_DOMAINS.filter((d) => siteConfig.visibleSkillDomains[d.id]);
  const shownDomains =
    filter === 'all' ? visibleDomains : visibleDomains.filter((d) => d.id === filter);

  const filterButtons: { id: 'all' | SkillDomainId; label: string }[] = [
    { id: 'all', label: `${t.filterAll} (${visibleDomains.length})` },
    { id: 'frontend', label: t.filterFe },
    { id: 'backend', label: t.filterBe },
    { id: 'engineering', label: t.filterEng },
    { id: 'tooling', label: t.filterTools },
    { id: 'ai', label: t.filterAi },
  ];

  return (
    <main className="relative z-10">
      {/* HEADER & FILTER CONTROLS */}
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
            <span className="font-mono text-[12px] text-cyan-accent">CAPABILITY_MATRIX // 2026</span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold tracking-[-1px] text-light-on-surface dark:text-dark-on-surface text-balance">
            {t.pageTitle}
          </h1>

          <p className="font-body text-[16px] sm:text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {t.pageSubtitle}
          </p>

          <div
            className="flex flex-wrap items-center gap-2 pt-2"
            role="group"
            aria-label="Skill Domain Filter"
          >
            {filterButtons.map((btn) => {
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
      </section>

      {/* SKILLS MATRIX GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {shownDomains.map((domain) => {
            const copy = lang === 'en' ? domain.en : domain.idLang;
            const spanWide = domain.wide || shownDomains.length === 1;
            return (
              <article
                key={domain.id}
                className={`${spanWide ? 'lg:col-span-2' : ''} h-full flex flex-col justify-between gap-6 p-6 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border transition-colors duration-200 ${
                  domain.highlighted
                    ? 'border-cyan-accent/40 hover:border-cyan-accent'
                    : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-cyan-accent/60'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <DomainIcon id={domain.id} />
                      <h2 className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {copy.title}
                      </h2>
                    </div>
                    <span className="font-mono text-[12px] text-cyan-accent shrink-0">
                      {domain.code}
                    </span>
                  </div>

                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-3xl">
                    {copy.desc}
                  </p>

                  <div
                    className={`pt-1 ${
                      domain.wide ? 'grid grid-cols-1 md:grid-cols-3 gap-5' : 'flex flex-col gap-4'
                    }`}
                  >
                    {domain.bars.map((bar) => (
                      <div key={bar.label} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                            {bar.label}
                          </span>
                          <span className="font-mono text-[12px] text-cyan-accent tabular-nums shrink-0">
                            {bar.pct}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              bar.accent === 'cyan' ? 'bg-cyan-accent' : 'bg-electric-blue'
                            }`}
                            style={{ width: `${bar.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.appliedIn}
                  </span>
                  <span
                    className={`font-mono text-[12px] ${
                      domain.highlighted || domain.wide
                        ? 'text-cyan-accent'
                        : 'text-light-primary dark:text-dark-primary'
                    }`}
                  >
                    {copy.appliedIn}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CROSS-DISCIPLINARY ADVANTAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-light-outline-variant dark:border-dark-outline-variant pb-16">
        <div className="p-6 sm:p-8 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-[12px] text-cyan-accent">{t.edgeKicker}</span>
            <h2 className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.edgeTitle}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t.edgeDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('home', { hash: 'projects' })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold transition-transform duration-200 hover:scale-[1.02] cursor-pointer shrink-0"
          >
            <Box className="w-4 h-4" />
            <span>{t.edgeCta}</span>
          </button>
        </div>
      </section>
    </main>
  );
}
