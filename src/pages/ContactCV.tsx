import { useState, FormEvent } from 'react';
import { ArrowLeft, Mail, Code2, BadgeCheck, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NAV_LABELS } from '../data/portfolioData';

const COPY = {
  en: {
    pageTitle: 'Contact & Digital CV',
    pageSubtitle:
      'A structured executive profile for Risky Surya Saputra alongside direct communication channels and a collaboration inquiry form.',
    cvRole: 'Informatics Engineering Student • Web Developer • Engineering Staff',
    cvSumLbl: 'PROFILE SUMMARY',
    cvSumText:
      'Detail-oriented Web Developer and Engineering Staff at Harbour Bay Downtown, Batam. Experienced in building full-stack web platforms, custom CMS engines, automated school tuition systems, and facility engineering information systems.',
    cvExpLbl: 'EXPERIENCE',
    cvExp1T: 'Engineering Staff',
    cvExp2T: 'Independent Web Developer',
    cvEduLbl: 'EDUCATION & LANGUAGES',
    cvEdu1T: 'Informatics Engineering',
    cvEdu1D: 'Undergraduate Program • Ongoing',
    cvLangT: 'Languages',
    cvLangD: 'Indonesian (Native) • English (Professional)',
    cvSysLbl: 'SHIPPED SYSTEMS',
    channelsLbl: 'DIRECT CHANNELS',
    formKicker: 'COLLABORATION_FORM',
    formTitle: 'Start a Conversation',
    formName: 'Full Name',
    formEmail: 'Email Address',
    formTopic: 'Collaboration Focus',
    formMsg: 'Message',
    formSent: 'Inquiry received & saved — Risky will respond shortly.',
    formSubmit: 'Send Collaboration Inquiry',
  },
  id: {
    pageTitle: 'Kontak & CV Digital',
    pageSubtitle:
      'Ringkasan profil terstruktur Risky Surya Saputra beserta saluran komunikasi langsung dan formulir kolaborasi.',
    cvRole: 'Mahasiswa Teknik Informatika • Web Developer • Staf Engineering',
    cvSumLbl: 'RINGKASAN PROFIL',
    cvSumText:
      'Web Developer dan Staf Engineering di Harbour Bay Downtown, Batam yang teliti dan berorientasi solusi. Berpengalaman membangun platform web full-stack, CMS kustom, sistem SPP otomatis, serta sistem informasi engineering gedung.',
    cvExpLbl: 'PENGALAMAN',
    cvExp1T: 'Staf Engineering',
    cvExp2T: 'Web Developer Independen',
    cvEduLbl: 'PENDIDIKAN & BAHASA',
    cvEdu1T: 'Teknik Informatika',
    cvEdu1D: 'Program Sarjana • Berjalan',
    cvLangT: 'Bahasa',
    cvLangD: 'Bahasa Indonesia (Aktif) • Bahasa Inggris (Profesional)',
    cvSysLbl: 'SISTEM YANG DIRILIS',
    channelsLbl: 'SALURAN LANGSUNG',
    formKicker: 'FORMULIR_KOLABORASI',
    formTitle: 'Mulai Diskusi',
    formName: 'Nama Lengkap',
    formEmail: 'Alamat Email',
    formTopic: 'Fokus Kolaborasi',
    formMsg: 'Pesan',
    formSent: 'Pesan diterima & tersimpan — Risky akan segera merespons.',
    formSubmit: 'Kirim Permintaan Kolaborasi',
  },
};

const SHIPPED = [
  'Engineering Information System',
  'Sorai Business Management',
  'Busur Trisula CMS',
  'Dynamic SPP System',
  'Real-Time Prayer Schedule',
];

export function ContactCV() {
  const { lang, siteConfig, navigate, addInquiry } = useApp();
  const t = COPY[lang];
  const labels = NAV_LABELS[lang];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Web Application / CMS');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    addInquiry({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      source: 'contact-cv',
    });
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <main className="relative z-10">
      {/* PAGE HEADER */}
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
            <span className="font-mono text-[12px] text-cyan-accent">
              DOSSIER // CONTACT &amp; CV
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold tracking-[-1px] text-light-on-surface dark:text-dark-on-surface text-balance">
            {t.pageTitle}
          </h1>

          <p className="font-body text-[16px] sm:text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {t.pageSubtitle}
          </p>
        </div>
      </section>

      {/* DIGITAL CV DOSSIER & CONTACT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Digital CV Sheet */}
          <div className="lg:col-span-7 flex flex-col gap-6 p-6 sm:p-8 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/80 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] text-cyan-accent">
                  CURRICULUM_VITAE // 2026
                </span>
                <h2 className="font-headline text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Risky Surya Saputra
                </h2>
                <p className="font-body text-[15px] text-light-primary dark:text-dark-primary">
                  {t.cvRole}
                </p>
              </div>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-[12px] self-start shrink-0">
                Batam, Indonesia
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <h3 className="font-mono text-[12px] text-cyan-accent">{t.cvSumLbl}</h3>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.cvSumText}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              <div className="flex flex-col gap-3">
                <h3 className="font-mono text-[12px] text-cyan-accent">{t.cvExpLbl}</h3>
                <div className="flex flex-col gap-0.5">
                  <p className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t.cvExp1T}
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Harbour Bay Downtown, Batam • Present
                  </p>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t.cvExp2T}
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Full-Stack Systems • 2022 — 2026
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-mono text-[12px] text-cyan-accent">{t.cvEduLbl}</h3>
                <div className="flex flex-col gap-0.5">
                  <p className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t.cvEdu1T}
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.cvEdu1D}
                  </p>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t.cvLangT}
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.cvLangD}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-mono text-[12px] text-cyan-accent">{t.cvSysLbl}</h3>
                <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {siteConfig.availabilityStatus}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SHIPPED.map((nameItem) => (
                  <span
                    key={nameItem}
                    className="font-mono text-[12px] px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                  >
                    {nameItem}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Direct Channels & Inquiry Form */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2.5 p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-mono text-[12px] text-cyan-accent">{t.channelsLbl}</span>

              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="flex items-center justify-between p-3.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-cyan-accent transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-accent shrink-0" />
                  <span className="font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface truncate">
                    {siteConfig.contactEmail}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              </a>

              <a
                href="#inquiry-form"
                className="flex items-center justify-between p-3.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-cyan-accent transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Code2 className="w-4 h-4 text-cyan-accent shrink-0" />
                  <span className="font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface truncate">
                    {siteConfig.githubHandle}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              </a>

              <a
                href="#inquiry-form"
                className="flex items-center justify-between p-3.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-cyan-accent transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BadgeCheck className="w-4 h-4 text-cyan-accent shrink-0" />
                  <span className="font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface truncate">
                    {siteConfig.linkedinHandle}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              </a>
            </div>

            <form
              id="inquiry-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/75 backdrop-blur-md border border-cyan-accent/40"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] text-cyan-accent">{t.formKicker}</span>
                <h2 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {t.formTitle}
                </h2>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {t.formName}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or organization"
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
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {t.formTopic}
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
                >
                  <option value="Web Application / CMS">Web Application / CMS</option>
                  <option value="Engineering Information System">
                    Engineering Information System
                  </option>
                  <option value="Business / Tuition System">Business / Tuition System</option>
                  <option value="Engineering or Developer Role">
                    Engineering or Developer Role
                  </option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {t.formMsg}
                </span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your timeline, goals, or requirements..."
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
                />
              </label>

              {submitted && (
                <span className="font-mono text-[12px] text-cyan-accent">{t.formSent}</span>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-6 py-3 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold transition-transform duration-200 hover:scale-[1.01] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent cursor-pointer"
              >
                {t.formSubmit}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
