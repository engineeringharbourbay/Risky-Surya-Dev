import { useState, FormEvent } from 'react';
import { ArrowLeft, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandMark } from '../components/BrandMark';
import { LanguageToggle } from '../components/LanguageToggle';

const COPY = {
  en: {
    backHome: 'Back to Portfolio',
    kicker: '// ADMIN_PORTAL',
    badge: 'PRIVATE',
    title: 'Dashboard Sign In',
    subtitle: 'Restricted access for portfolio content, project logs, and system updates.',
    labelEmail: 'Email or Username',
    labelPass: 'Password',
    btnSubmit: 'Sign In to Dashboard',
    statusOk: 'Session verified — redirecting to dashboard...',
    hint: 'Local workspace access — enter any email and password to unlock the command center.',
  },
  id: {
    backHome: 'Kembali ke Portofolio',
    kicker: '// PORTAL_ADMIN',
    badge: 'PRIVAT',
    title: 'Masuk ke Dashboard',
    subtitle:
      'Akses terbatas untuk mengelola konten portofolio, log proyek, dan pembaruan sistem.',
    labelEmail: 'Email atau Nama Pengguna',
    labelPass: 'Kata Sandi',
    btnSubmit: 'Masuk ke Dashboard',
    statusOk: 'Sesi terverifikasi — mengarahkan ke dashboard...',
    hint: 'Akses workspace lokal — masukkan email dan kata sandi apa saja untuk membuka pusat kendali.',
  },
};

export function DashboardLogin() {
  const { lang, navigate, login, siteConfig } = useApp();
  const t = COPY[lang];

  const [email, setEmail] = useState(siteConfig.contactEmail);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setVerified(true);
    setTimeout(() => {
      login(email.trim());
      navigate('admin');
    }, 380);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between relative z-10">
      {/* Minimal Auth Header */}
      <header className="w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <BrandMark onClick={() => navigate('home')} />

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container/80 border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.backHome}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Centered Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        <div className="w-full max-w-md flex flex-col gap-6 p-6 sm:p-8 rounded-xl bg-light-surface-container dark:bg-dark-surface-container/80 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant shadow-[0_0_50px_rgba(37,99,235,0.16)]">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[12px] text-cyan-accent">{t.kicker}</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-[11px]">
                <Lock className="w-3 h-3" />
                <span>{t.badge}</span>
              </span>
            </div>
            <h1 className="font-headline text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
              {t.title}
            </h1>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                {t.labelEmail}
              </span>
              <input
                type="text"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="risky.surya@harbourbay.dev"
                className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-pass"
                className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                {t.labelPass}
              </label>
              <div className="relative flex items-center">
                <input
                  id="login-pass"
                  type={showPass ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-4 pr-12 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[15px] focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-cyan-accent transition-colors cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 mt-1 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold transition-transform duration-200 hover:scale-[1.01] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.btnSubmit}</span>
            </button>

            <p className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-center leading-relaxed">
              {t.hint}
            </p>

            {verified && (
              <div className="p-2.5 rounded-md bg-light-secondary-container dark:bg-dark-secondary-container border border-cyan-accent/40 font-mono text-[12px] text-light-on-secondary-container dark:text-dark-on-secondary-container text-center">
                {t.statusOk}
              </div>
            )}
          </form>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 Risky Surya Saputra • Harbour Bay Downtown, Batam
          </p>
          <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            AUTH // v1.0
          </span>
        </div>
      </footer>
    </div>
  );
}
