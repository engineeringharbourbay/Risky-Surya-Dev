import { Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NAV_LABELS } from '../data/portfolioData';

export function Footer() {
  const { lang, route, navigate, isAuthenticated } = useApp();
  const labels = NAV_LABELS[lang];
  const isHome = route === 'home';

  return (
    <footer className="relative z-10 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-center sm:text-left">
          © 2026 Risky Surya Saputra • Harbour Bay Downtown, Batam
        </p>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(isAuthenticated ? 'admin' : 'login')}
            aria-label="Dashboard Login"
            title="Admin Portal"
            className="inline-flex items-center justify-center w-7 h-7 rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-30 hover:opacity-100 hover:text-cyan-accent transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent cursor-pointer"
          >
            <Terminal className="w-4 h-4" />
          </button>

          {isHome ? (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-cyan-accent transition-colors cursor-pointer"
            >
              TOP ↑
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-cyan-accent transition-colors cursor-pointer"
            >
              {labels.footerHome}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
