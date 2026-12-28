import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp, AppRoute } from '../context/AppContext';
import { NAV_LABELS } from '../data/portfolioData';
import { BrandMark } from './BrandMark';
import { LanguageToggle } from './LanguageToggle';

const NAV_ITEMS: { route: AppRoute; key: 'about' | 'experience' | 'projects' | 'skills' | 'contact' }[] = [
  { route: 'home', key: 'about' },
  { route: 'experience', key: 'experience' },
  { route: 'projects', key: 'projects' },
  { route: 'skills', key: 'skills' },
  { route: 'contact', key: 'contact' },
];

export function Navbar() {
  const { lang, route, navigate } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const labels = NAV_LABELS[lang];

  const handleNav = (target: AppRoute) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-light-surface/85 dark:bg-dark-surface/85 backdrop-blur-xl border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
        <BrandMark onClick={() => handleNav('home')} />

        <nav className="hidden lg:flex items-center gap-6 shrink-0" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'text-cyan-accent'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-cyan-accent'
                }`}
              >
                {labels[item.key]}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigate('contact', { hash: 'inquiry-form' });
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent cursor-pointer"
          >
            {labels.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-cyan-accent transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu matching Risky_Surya_Saputra___Mobile.html */}
      {mobileOpen && (
        <nav
          className="lg:hidden px-4 sm:px-6 pb-4 pt-2 flex flex-col gap-1 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface/95 dark:bg-dark-surface/95"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`w-full text-left py-2.5 px-3 rounded-md font-label text-[14px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-dark-secondary-container/60 text-cyan-accent'
                    : 'text-light-on-surface dark:text-dark-on-surface hover:bg-dark-surface-container'
                }`}
              >
                {labels[item.key]}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigate('contact', { hash: 'inquiry-form' });
            }}
            className="mt-2 sm:hidden w-full inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-electric-blue text-on-electric-blue font-label text-[14px] font-semibold"
          >
            {labels.cta}
          </button>
        </nav>
      )}
    </header>
  );
}
