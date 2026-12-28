import { useState } from 'react';
import {
  LogOut,
  ExternalLink,
  Save,
  RotateCcw,
  FileText,
  ReceiptText,
  Printer,
  Plus,
  Trash2,
  Inbox,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  PROJECTS,
  SKILL_DOMAINS,
  NAV_LABELS,
  SiteConfig,
} from '../data/portfolioData';
import { BrandMark } from '../components/BrandMark';
import { LanguageToggle } from '../components/LanguageToggle';

type NavSectionTab = 'about' | 'experience' | 'projects' | 'skills' | 'contact';

interface ReportRow {
  id: string;
  module: string;
  deliverable: string;
  progress: string;
}

interface InvoiceLine {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
}

const COPY = {
  en: {
    tabSettings: '1. Website Settings',
    tabReport: '2. Work Report PDF',
    tabInvoice: '3. Precision Invoice PDF',
    btnLogout: 'Sign Out',
    dashKicker: '// SYSTEM_CONTROL_PANEL',
    dashTitle: 'Admin Command Center',
    viewLive: 'View Live Portfolio',
    kpiNav: 'NAVBAR PAGES',
    kpiProj: 'FEATURED PROJECTS',
    kpiRep: 'CLIENT INQUIRIES',
    kpiInv: 'INVOICE CURRENCY',
    s1Title: 'Website Settings by Navbar Section',
    s1Save: 'Save Website Config',
    s1Reset: 'Reset Defaults',
    s1SavedMsg: 'Configuration saved — all 5 navbar sections synchronized live.',
    s2Title: 'Website Project Work Report (Print-Ready A4)',
    repProjLbl: 'Project / Website Name',
    repClientLbl: 'Client / Organization',
    repDateLbl: 'Report Date',
    repRefLbl: 'Document Reference',
    repSummaryLbl: 'Technical Summary',
    repBtn: 'Print / Save A4 Report PDF',
    s3Title: 'Precision Invoice Generator (A4 PDF Layout)',
    invBtn: 'Print / Save Invoice PDF',
    inboxTitle: 'Received Contact Inquiries',
    inboxEmpty: 'No inquiries submitted yet.',
  },
  id: {
    tabSettings: '1. Pengaturan Website',
    tabReport: '2. Laporan Kerja PDF',
    tabInvoice: '3. Invoice Presisi PDF',
    btnLogout: 'Keluar',
    dashKicker: '// PANEL_KENDALI_SISTEM',
    dashTitle: 'Pusat Kendali Admin',
    viewLive: 'Lihat Portofolio',
    kpiNav: 'HALAMAN NAVBAR',
    kpiProj: 'PROYEK UNGGULAN',
    kpiRep: 'PESAN MASUK',
    kpiInv: 'MATA UANG INVOICE',
    s1Title: 'Pengaturan Website Sesuai Section Navbar',
    s1Save: 'Simpan Konfigurasi',
    s1Reset: 'Reset Default',
    s1SavedMsg: 'Konfigurasi tersimpan — seluruh 5 section navbar disinkronkan langsung.',
    s2Title: 'Laporan Pekerjaan Pembuatan Website (Siap Print A4)',
    repProjLbl: 'Nama Proyek / Website',
    repClientLbl: 'Klien / Instansi',
    repDateLbl: 'Tanggal Laporan',
    repRefLbl: 'Referensi Dokumen',
    repSummaryLbl: 'Ringkasan Teknis',
    repBtn: 'Cetak / Simpan Laporan PDF A4',
    s3Title: 'Generator Invoice Presisi (Format PDF A4)',
    invBtn: 'Cetak / Simpan Invoice PDF A4',
    inboxTitle: 'Pesan & Permintaan Kolaborasi Masuk',
    inboxEmpty: 'Belum ada pesan masuk.',
  },
};

function formatIDR(num: number): string {
  return 'Rp ' + Math.round(num || 0).toLocaleString('id-ID');
}

export function AdminCommandDashboard() {
  const {
    lang,
    navigate,
    logout,
    siteConfig,
    updateSiteConfig,
    resetSiteConfig,
    inquiries,
    deleteInquiry,
  } = useApp();

  const t = COPY[lang];
  const labels = NAV_LABELS[lang];

  // Editable draft config synced with global store on Save
  const [draft, setDraft] = useState<SiteConfig>(siteConfig);
  const [activeNavSec, setActiveNavSec] = useState<NavSectionTab>('about');
  const [savedBanner, setSavedBanner] = useState(false);

  // Active top command section anchor highlight
  const [activeTopTab, setActiveTopTab] = useState<'settings' | 'report' | 'invoice'>('settings');

  // Work Report PDF builder state
  const [repRef, setRepRef] = useState('BAST-WEB-2026');
  const [repProj, setRepProj] = useState('Engineering Information System — Harbour Bay');
  const [repClient, setRepClient] = useState('PT Citra Buana Prakarsa');
  const [repDate, setRepDate] = useState('28 Dec 2026');
  const [repSummary, setRepSummary] = useState(
    'Completed full-stack web architecture, responsive UI system, MySQL relational schema, role-based technician logbook, and production deployment.'
  );
  const [repRows, setRepRows] = useState<ReportRow[]>([
    {
      id: 'r1',
      module: '01. UI/UX & Architecture',
      deliverable: 'Wireframe, Design System & ERD',
      progress: '100%',
    },
    {
      id: 'r2',
      module: '02. Frontend & Responsive',
      deliverable: 'Tailwind UI, Interactive Forms & Dashboard',
      progress: '100%',
    },
    {
      id: 'r3',
      module: '03. Backend & Database',
      deliverable: 'REST API, Auth RBAC & MySQL Schema',
      progress: '100%',
    },
    {
      id: 'r4',
      module: '04. QA & Deployment',
      deliverable: 'UAT Testing, Production Launch & Docs',
      progress: '100%',
    },
  ]);
  const [repNotice, setRepNotice] = useState('');

  // Invoice PDF builder state
  const [invNum, setInvNum] = useState('INV-2026-042');
  const [invDue, setInvDue] = useState('04 Jan 2027');
  const [invClient, setInvClient] = useState('PT Citra Buana Prakarsa — Batam');
  const [invBank, setInvBank] = useState('BCA • 8210-4491-02 • a.n. Risky Surya Saputra');
  const [invTaxEnabled, setInvTaxEnabled] = useState(true);
  const [invLines, setInvLines] = useState<InvoiceLine[]>([
    {
      id: 'l1',
      description: 'Full-Stack Web Architecture & UI System',
      qty: 1,
      unitPrice: 6500000,
    },
    {
      id: 'l2',
      description: 'REST API Integration, QA & Production Deploy',
      qty: 1,
      unitPrice: 2500000,
    },
  ]);
  const [invNotice, setInvNotice] = useState('');

  const subtotal = invLines.reduce((sum, l) => sum + (Number(l.qty) || 0) * (Number(l.unitPrice) || 0), 0);
  const taxAmount = invTaxEnabled ? Math.round(subtotal * 0.11) : 0;
  const totalDue = subtotal + taxAmount;

  const publishedProjectsCount = Object.values(draft.visibleProjects).filter(Boolean).length;

  const jumpSection = (sec: 'settings' | 'report' | 'invoice') => {
    setActiveTopTab(sec);
    const el = document.getElementById(`sec-${sec}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveSettings = () => {
    updateSiteConfig(draft);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 4000);
  };

  const handleResetSettings = () => {
    resetSiteConfig();
    setDraft((prev) => ({
      ...prev,
      heroHeadline: 'Building Ideas Into Digital Solutions.',
      heroLocationBadge: 'Harbour Bay Downtown • Batam',
      aboutSummary:
        'I am Risky Surya Saputra—an Informatics Engineering student, Web Developer, and Engineering Staff at Harbour Bay Downtown, Batam. I design and build resilient web systems that connect software architecture with real-world building operations.',
      primaryRoleTitle: 'Engineering Staff — Harbour Bay Downtown',
      secondaryRoleTitle: 'Independent Web Developer (2022 — 2026)',
      contactEmail: 'risky.surya@harbourbay.dev',
      availabilityStatus: 'Open for Web & System Projects',
      visibleProjects: { eis: true, sorai: true, busur: true, spp: true, prayer: true },
      visibleSkillDomains: {
        frontend: true,
        backend: true,
        engineering: true,
        tooling: true,
        ai: true,
      },
    }));
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const triggerPrint = (mode: 'report' | 'invoice') => {
    const cls = mode === 'report' ? 'printing-report' : 'printing-invoice';
    document.body.classList.add(cls);
    if (mode === 'report') {
      setRepNotice('A4 Report sheet prepared for print / PDF export.');
    } else {
      setInvNotice('Precision A4 Invoice sheet prepared for print / PDF export.');
    }
    setTimeout(() => {
      window.print();
      setTimeout(() => {
        document.body.classList.remove(cls);
      }, 300);
    }, 100);
  };

  const addInvoiceLine = () => {
    setInvLines((prev) => [
      ...prev,
      { id: `l-${Date.now()}`, description: 'Additional Development Scope', qty: 1, unitPrice: 1000000 },
    ]);
  };

  const addReportRow = () => {
    setRepRows((prev) => [
      ...prev,
      {
        id: `r-${Date.now()}`,
        module: `0${prev.length + 1}. Maintenance & Handover`,
        deliverable: 'Training, Monitoring & Support',
        progress: '100%',
      },
    ]);
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      {/* Admin Command Header */}
      <header className="sticky top-0 z-40 w-full bg-light-surface/85 dark:bg-dark-surface/85 backdrop-blur-xl border-b border-light-outline-variant dark:border-dark-outline-variant no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
          <BrandMark subtitle="ADMIN // COMMAND_CENTER" onClick={() => navigate('home')} />

          <nav className="hidden lg:flex items-center gap-2 shrink-0" aria-label="Admin Sections">
            {(
              [
                { id: 'settings', label: t.tabSettings },
                { id: 'report', label: t.tabReport },
                { id: 'invoice', label: t.tabInvoice },
              ] as const
            ).map((tab) => {
              const active = activeTopTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => jumpSection(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-electric-blue text-on-electric-blue'
                      : 'bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('login');
              }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 hover:border-cyan-accent transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.btnLogout}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 flex flex-col gap-12">
        {/* OVERVIEW KPI STRIP */}
        <section className="flex flex-col gap-6 no-print">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[12px] text-cyan-accent">{t.dashKicker}</span>
              <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold tracking-[-1px] text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.dashTitle}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-medium text-cyan-accent hover:border-cyan-accent transition-colors self-start md:self-auto cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.viewLive}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <div className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
              <span className="font-mono text-[11px] sm:text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.kpiNav}
              </span>
              <span className="font-headline text-[20px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                5 Active
              </span>
            </div>
            <div className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
              <span className="font-mono text-[11px] sm:text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.kpiProj}
              </span>
              <span className="font-headline text-[20px] sm:text-[24px] font-semibold text-cyan-accent tabular-nums">
                {publishedProjectsCount} Published
              </span>
            </div>
            <div className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
              <span className="font-mono text-[11px] sm:text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.kpiRep}
              </span>
              <span className="font-headline text-[20px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {inquiries.length} Saved
              </span>
            </div>
            <div className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
              <span className="font-mono text-[11px] sm:text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.kpiInv}
              </span>
              <span className="font-headline text-[20px] sm:text-[24px] font-semibold text-success tabular-nums">
                IDR / PPN 11%
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 1: WEBSITE SETTINGS BY NAVBAR SECTION             */}
        {/* ========================================================= */}
        <section
          id="sec-settings"
          className="pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-6 no-print"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[12px] text-cyan-accent">
                SECTION 01 // NAVBAR_CMS_CONFIG
              </span>
              <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.s1Title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleResetSettings}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.s1Reset}</span>
              </button>
              <button
                type="button"
                onClick={handleSaveSettings}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{t.s1Save}</span>
              </button>
            </div>
          </div>

          {savedBanner && (
            <div className="p-3.5 rounded-lg bg-light-secondary-container dark:bg-dark-secondary-container border border-cyan-accent/40 font-mono text-[12px] text-light-on-secondary-container dark:text-dark-on-secondary-container">
              {t.s1SavedMsg}
            </div>
          )}

          {/* 5 Navbar Section Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Navbar Section Settings">
            {(
              [
                { id: 'about', label: '1. About & Hero' },
                { id: 'experience', label: '2. Experience' },
                { id: 'projects', label: '3. Projects' },
                { id: 'skills', label: '4. Skills' },
                { id: 'contact', label: `5. Contact & CV (${inquiries.length})` },
              ] as const
            ).map((tab) => {
              const active = activeNavSec === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveNavSec(tab.id)}
                  className={`px-4 py-1.5 rounded-full font-label text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-electric-blue text-on-electric-blue'
                      : 'bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeNavSec === 'about' && (
            <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  Hero Headline
                </span>
                <input
                  type="text"
                  value={draft.heroHeadline}
                  onChange={(e) => setDraft({ ...draft, heroHeadline: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  Location Badge
                </span>
                <input
                  type="text"
                  value={draft.heroLocationBadge}
                  onChange={(e) => setDraft({ ...draft, heroLocationBadge: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent"
                />
              </label>
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  About Bio Summary
                </span>
                <textarea
                  rows={2}
                  value={draft.aboutSummary}
                  onChange={(e) => setDraft({ ...draft, aboutSummary: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent"
                />
              </label>
            </div>
          )}

          {activeNavSec === 'experience' && (
            <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  Primary Role Title
                </span>
                <input
                  type="text"
                  value={draft.primaryRoleTitle}
                  onChange={(e) => setDraft({ ...draft, primaryRoleTitle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  Secondary Role Title
                </span>
                <input
                  type="text"
                  value={draft.secondaryRoleTitle}
                  onChange={(e) => setDraft({ ...draft, secondaryRoleTitle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent"
                />
              </label>
            </div>
          )}

          {activeNavSec === 'projects' && (
            <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 md:grid-cols-2 gap-3">
              {PROJECTS.map((proj, idx) => (
                <label
                  key={proj.id}
                  className={`flex items-center justify-between p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant cursor-pointer ${
                    idx === PROJECTS.length - 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <span className="font-label text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {idx + 1}. {proj.en.title}
                  </span>
                  <input
                    type="checkbox"
                    checked={draft.visibleProjects[proj.id]}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        visibleProjects: {
                          ...draft.visibleProjects,
                          [proj.id]: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 rounded accent-electric-blue"
                  />
                </label>
              ))}
            </div>
          )}

          {activeNavSec === 'skills' && (
            <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SKILL_DOMAINS.map((domain) => (
                <label
                  key={domain.id}
                  className="flex items-center justify-between p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant cursor-pointer"
                >
                  <span className="font-label text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {domain.en.shortTitle}
                  </span>
                  <input
                    type="checkbox"
                    checked={draft.visibleSkillDomains[domain.id]}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        visibleSkillDomains: {
                          ...draft.visibleSkillDomains,
                          [domain.id]: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 rounded accent-electric-blue"
                  />
                </label>
              ))}
            </div>
          )}

          {activeNavSec === 'contact' && (
            <div className="flex flex-col gap-5">
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    Contact Email
                  </span>
                  <input
                    type="email"
                    value={draft.contactEmail}
                    onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    Availability Status
                  </span>
                  <select
                    value={draft.availabilityStatus}
                    onChange={(e) => setDraft({ ...draft, availabilityStatus: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent"
                  >
                    <option value="Open for Web & System Projects">
                      Open for Web &amp; System Projects
                    </option>
                    <option value="Limited Availability">Limited Availability</option>
                    <option value="Booked Until Next Quarter">Booked Until Next Quarter</option>
                  </select>
                </label>
              </div>

              {/* Saved Contact Inquiries Inbox */}
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Inbox className="w-4 h-4 text-cyan-accent" />
                  <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t.inboxTitle} ({inquiries.length})
                  </h3>
                </div>
                {inquiries.length === 0 ? (
                  <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.inboxEmpty}
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                      >
                        <div className="flex flex-col gap-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[12px]">
                            <span className="font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
                              {inq.name}
                            </span>
                            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              · {inq.email}
                            </span>
                            <span className="font-mono text-[11px] text-cyan-accent">
                              · {inq.topic}
                            </span>
                          </div>
                          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {inq.message}
                          </p>
                          <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            {inq.createdAt}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteInquiry(inq.id)}
                          aria-label="Delete inquiry"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-red-400 hover:bg-dark-surface-container transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* ========================================================= */}
        {/* SECTION 2: WORK REPORT PDF GENERATOR (PRINT FORMAT)       */}
        {/* ========================================================= */}
        <section
          id="sec-report"
          className="pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-6 print-hide-when-invoice"
        >
          <div className="flex flex-col gap-1 no-print">
            <span className="font-mono text-[12px] text-cyan-accent">
              SECTION 02 // WORK_REPORT_PDF_BUILDER
            </span>
            <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.s2Title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Report Input Controls */}
            <div className="lg:col-span-5 p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4 no-print">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {t.repProjLbl}
                </span>
                <input
                  type="text"
                  value={repProj}
                  onChange={(e) => setRepProj(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:outline-none focus:border-cyan-accent"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {t.repClientLbl}
                  </span>
                  <input
                    type="text"
                    value={repClient}
                    onChange={(e) => setRepClient(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[13px] focus:outline-none focus:border-cyan-accent"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {t.repDateLbl}
                  </span>
                  <input
                    type="text"
                    value={repDate}
                    onChange={(e) => setRepDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-mono text-[12px] tabular-nums focus:outline-none focus:border-cyan-accent"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {t.repRefLbl}
                </span>
                <input
                  type="text"
                  value={repRef}
                  onChange={(e) => setRepRef(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-mono text-[12px] focus:outline-none focus:border-cyan-accent"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {t.repSummaryLbl}
                </span>
                <textarea
                  rows={3}
                  value={repSummary}
                  onChange={(e) => setRepSummary(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[13px] focus:outline-none focus:border-cyan-accent"
                />
              </label>

              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    Work Modules
                  </span>
                  <button
                    type="button"
                    onClick={addReportRow}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-accent hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Row
                  </button>
                </div>
                {repRows.map((row) => (
                  <div key={row.id} className="grid grid-cols-12 gap-1.5 items-center">
                    <input
                      type="text"
                      value={row.module}
                      onChange={(e) =>
                        setRepRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, module: e.target.value } : r))
                        )
                      }
                      className="col-span-5 px-2.5 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-[12px] text-light-on-surface dark:text-dark-on-surface"
                    />
                    <input
                      type="text"
                      value={row.deliverable}
                      onChange={(e) =>
                        setRepRows((prev) =>
                          prev.map((r) =>
                            r.id === row.id ? { ...r, deliverable: e.target.value } : r
                          )
                        )
                      }
                      className="col-span-4 px-2.5 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-[12px] text-light-on-surface dark:text-dark-on-surface"
                    />
                    <input
                      type="text"
                      value={row.progress}
                      onChange={(e) =>
                        setRepRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, progress: e.target.value } : r))
                        )
                      }
                      className="col-span-2 px-2 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-center text-light-on-surface dark:text-dark-on-surface"
                    />
                    <button
                      type="button"
                      onClick={() => setRepRows((prev) => prev.filter((r) => r.id !== row.id))}
                      aria-label="Remove module row"
                      className="col-span-1 flex items-center justify-center text-light-on-surface-variant hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => triggerPrint('report')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold cursor-pointer hover:scale-[1.01] transition-transform"
              >
                <Printer className="w-4 h-4" />
                <span>{t.repBtn}</span>
              </button>
              {repNotice && (
                <p className="font-mono text-[12px] text-cyan-accent text-center">{repNotice}</p>
              )}
            </div>

            {/* Live A4 Print-Ready Work Report Sheet */}
            <div className="print-target-report lg:col-span-7 p-6 sm:p-8 rounded-lg bg-white text-slate-900 border border-slate-300 shadow-[0_20px_60px_rgba(0,0,0,0.45)] flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-300">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] sm:text-[12px] text-electric-blue">
                    TECHNICAL WORK REPORT // {repRef || 'BAST-WEB-2026'}
                  </span>
                  <h3 className="font-headline text-[20px] sm:text-[24px] font-semibold text-slate-900">
                    {repProj || '-'}
                  </h3>
                </div>
                <div className="text-right flex flex-col gap-0.5 shrink-0">
                  <span className="font-headline text-[14px] font-semibold text-slate-900">
                    Risky Surya Saputra
                  </span>
                  <span className="font-mono text-[12px] text-slate-600 tabular-nums">
                    {repDate || '-'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 rounded-md bg-slate-100 border border-slate-200">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-slate-500">CLIENT / ENTITY</span>
                  <span className="font-label text-[14px] font-semibold text-slate-900">
                    {repClient || '-'}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-slate-500">
                    STATUS &amp; COMPLETION
                  </span>
                  <span className="font-label text-[14px] font-semibold text-electric-blue tabular-nums">
                    100% Completed &amp; Verified
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300">
                      <th className="py-2 font-mono text-[11px] text-slate-500">WORK MODULE</th>
                      <th className="py-2 font-mono text-[11px] text-slate-500">DELIVERABLE</th>
                      <th className="py-2 font-mono text-[11px] text-slate-500 text-right">
                        PROGRESS
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {repRows.map((row) => (
                      <tr key={row.id}>
                        <td className="py-2.5 font-label text-[13px] font-semibold text-slate-900 pr-2">
                          {row.module}
                        </td>
                        <td className="py-2.5 font-body text-[13px] text-slate-600 pr-2">
                          {row.deliverable}
                        </td>
                        <td className="py-2.5 font-mono text-[12px] text-slate-900 text-right tabular-nums">
                          {row.progress}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-slate-500">TECHNICAL SUMMARY</span>
                <p className="font-body text-[13px] leading-[20px] text-slate-800 text-pretty">
                  {repSummary || '-'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-300">
                <div className="flex flex-col gap-8">
                  <span className="font-mono text-[11px] text-slate-500">
                    PREPARED BY (DEVELOPER)
                  </span>
                  <span className="font-headline text-[14px] font-semibold text-slate-900 pt-2 border-t border-slate-300 inline-block">
                    Risky Surya Saputra
                  </span>
                </div>
                <div className="flex flex-col gap-8">
                  <span className="font-mono text-[11px] text-slate-500">
                    APPROVED BY (CLIENT)
                  </span>
                  <span className="font-headline text-[14px] font-semibold text-slate-900 pt-2 border-t border-slate-300 inline-block">
                    Authorized Representative
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 3: PRECISION INVOICE PDF GENERATOR                */}
        {/* ========================================================= */}
        <section
          id="sec-invoice"
          className="pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-6 pb-8 print-hide-when-report"
        >
          <div className="flex flex-col gap-1 no-print">
            <span className="font-mono text-[12px] text-cyan-accent">
              SECTION 03 // PRECISION_INVOICE_PDF_BUILDER
            </span>
            <h2 className="font-headline text-[26px] sm:text-[36px] leading-[32px] sm:leading-[42px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.s3Title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Invoice Input Controls */}
            <div className="lg:col-span-5 p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4 no-print">
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    Invoice No.
                  </span>
                  <input
                    type="text"
                    value={invNum}
                    onChange={(e) => setInvNum(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-mono text-[12px] tabular-nums focus:outline-none focus:border-cyan-accent"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    Due Date
                  </span>
                  <input
                    type="text"
                    value={invDue}
                    onChange={(e) => setInvDue(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-mono text-[12px] tabular-nums focus:outline-none focus:border-cyan-accent"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  Bill To (Client)
                </span>
                <input
                  type="text"
                  value={invClient}
                  onChange={(e) => setInvClient(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:outline-none focus:border-cyan-accent"
                />
              </label>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    Line Items (IDR)
                  </span>
                  <button
                    type="button"
                    onClick={addInvoiceLine}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-accent hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Item
                  </button>
                </div>
                {invLines.map((line) => (
                  <div key={line.id} className="grid grid-cols-12 gap-1.5 items-center">
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) =>
                        setInvLines((prev) =>
                          prev.map((l) =>
                            l.id === line.id ? { ...l, description: e.target.value } : l
                          )
                        )
                      }
                      className="col-span-6 px-2.5 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-[12px] text-light-on-surface dark:text-dark-on-surface"
                    />
                    <input
                      type="number"
                      min={1}
                      value={line.qty}
                      onChange={(e) =>
                        setInvLines((prev) =>
                          prev.map((l) =>
                            l.id === line.id ? { ...l, qty: Math.max(1, Number(e.target.value) || 1) } : l
                          )
                        )
                      }
                      className="col-span-2 px-2 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-center text-light-on-surface dark:text-dark-on-surface"
                    />
                    <input
                      type="number"
                      min={0}
                      step={50000}
                      value={line.unitPrice}
                      onChange={(e) =>
                        setInvLines((prev) =>
                          prev.map((l) =>
                            l.id === line.id ? { ...l, unitPrice: Math.max(0, Number(e.target.value) || 0) } : l
                          )
                        )
                      }
                      className="col-span-3 px-2 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-right text-light-on-surface dark:text-dark-on-surface"
                    />
                    <button
                      type="button"
                      onClick={() => setInvLines((prev) => prev.filter((l) => l.id !== line.id))}
                      aria-label="Remove invoice item"
                      className="col-span-1 flex items-center justify-center text-light-on-surface-variant hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  Bank Transfer Details
                </span>
                <input
                  type="text"
                  value={invBank}
                  onChange={(e) => setInvBank(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[13px] focus:outline-none focus:border-cyan-accent"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant cursor-pointer">
                <span className="font-label text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  Include Tax (PPN 11%)
                </span>
                <input
                  type="checkbox"
                  checked={invTaxEnabled}
                  onChange={(e) => setInvTaxEnabled(e.target.checked)}
                  className="w-4 h-4 rounded accent-electric-blue"
                />
              </label>

              <button
                type="button"
                onClick={() => triggerPrint('invoice')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold cursor-pointer hover:scale-[1.01] transition-transform"
              >
                <ReceiptText className="w-4 h-4" />
                <span>{t.invBtn}</span>
              </button>
              {invNotice && (
                <p className="font-mono text-[12px] text-cyan-accent text-center">{invNotice}</p>
              )}
            </div>

            {/* Live A4 Print-Ready Precision Invoice Sheet */}
            <div className="print-target-invoice lg:col-span-7 p-6 sm:p-8 rounded-lg bg-white text-slate-900 border border-slate-300 shadow-[0_20px_60px_rgba(0,0,0,0.45)] flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-electric-blue">
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-[24px] font-bold text-electric-blue">
                    INVOICE
                  </span>
                  <span className="font-mono text-[12px] text-slate-600 tabular-nums">
                    {invNum || '-'}
                  </span>
                </div>
                <div className="text-right flex flex-col gap-0.5">
                  <span className="font-headline text-[14px] font-semibold text-slate-900">
                    Risky Surya Saputra
                  </span>
                  <span className="font-body text-[12px] text-slate-600">
                    Harbour Bay Downtown, Batam
                  </span>
                  <span className="font-mono text-[11px] text-slate-600">
                    {siteConfig.contactEmail}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-slate-500">BILL TO</span>
                  <span className="font-label text-[14px] font-semibold text-slate-900">
                    {invClient || '-'}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 text-right">
                  <span className="font-mono text-[11px] text-slate-500">DUE DATE</span>
                  <span className="font-mono text-[12px] text-slate-900 tabular-nums">
                    {invDue || '-'}
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300">
                      <th className="py-2 font-mono text-[11px] text-slate-500">DESCRIPTION</th>
                      <th className="py-2 font-mono text-[11px] text-slate-500 text-right">QTY</th>
                      <th className="py-2 font-mono text-[11px] text-slate-500 text-right">
                        AMOUNT (IDR)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {invLines.map((line) => (
                      <tr key={line.id}>
                        <td className="py-2.5 font-label text-[13px] font-semibold text-slate-900 pr-2">
                          {line.description}
                        </td>
                        <td className="py-2.5 font-mono text-[12px] text-slate-600 text-right tabular-nums pr-2">
                          {line.qty}
                        </td>
                        <td className="py-2.5 font-mono text-[12px] text-slate-900 text-right tabular-nums">
                          {formatIDR((Number(line.qty) || 0) * (Number(line.unitPrice) || 0))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col gap-1.5 items-end pt-3 border-t border-slate-300">
                <div className="w-full max-w-xs flex items-center justify-between">
                  <span className="font-mono text-[12px] text-slate-500">SUBTOTAL</span>
                  <span className="font-mono text-[12px] text-slate-900 tabular-nums">
                    {formatIDR(subtotal)}
                  </span>
                </div>
                <div className="w-full max-w-xs flex items-center justify-between">
                  <span className="font-mono text-[12px] text-slate-500">TAX (PPN 11%)</span>
                  <span className="font-mono text-[12px] text-slate-900 tabular-nums">
                    {formatIDR(taxAmount)}
                  </span>
                </div>
                <div className="w-full max-w-xs flex items-center justify-between pt-2 border-t border-slate-300">
                  <span className="font-headline text-[14px] font-semibold text-slate-900">
                    TOTAL DUE
                  </span>
                  <span className="font-headline text-[18px] font-semibold text-electric-blue tabular-nums">
                    {formatIDR(totalDue)}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-md bg-slate-100 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-slate-500">PAYMENT TRANSFER</span>
                  <span className="font-label text-[13px] font-semibold text-slate-900">
                    {invBank}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-electric-blue shrink-0">
                  VERIFIED BILLING
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 Risky Surya Saputra • Admin Command Center
          </p>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-cyan-accent transition-colors cursor-pointer"
          >
            {labels.footerHome}
          </button>
        </div>
      </footer>
    </div>
  );
}
