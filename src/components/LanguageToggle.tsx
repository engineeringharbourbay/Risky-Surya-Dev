import { useApp } from '../context/AppContext';

export function LanguageToggle() {
  const { lang, setLang } = useApp();

  return (
    <div
      className="inline-flex items-center p-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
      role="group"
      aria-label="Language Switcher"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-3 py-1 rounded-full font-mono text-[12px] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
          lang === 'en'
            ? 'bg-electric-blue text-on-electric-blue'
            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className={`px-3 py-1 rounded-full font-mono text-[12px] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
          lang === 'id'
            ? 'bg-electric-blue text-on-electric-blue'
            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
        }`}
      >
        ID
      </button>
    </div>
  );
}
