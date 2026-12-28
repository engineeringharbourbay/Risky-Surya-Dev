import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import {
  Language,
  SiteConfig,
  DEFAULT_SITE_CONFIG,
  ContactInquiry,
  INITIAL_INQUIRIES,
  ProjectId,
} from '../data/portfolioData';

export type AppRoute = 'home' | 'experience' | 'projects' | 'skills' | 'contact' | 'login' | 'admin';

interface RouteState {
  route: AppRoute;
  projectId: ProjectId;
  scrollTarget?: string;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  route: AppRoute;
  selectedProjectId: ProjectId;
  setSelectedProjectId: (id: ProjectId) => void;
  navigate: (route: AppRoute, options?: { projectId?: ProjectId; hash?: string }) => void;
  siteConfig: SiteConfig;
  updateSiteConfig: (next: SiteConfig) => void;
  resetSiteConfig: () => void;
  inquiries: ContactInquiry[];
  addInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;
  deleteInquiry: (id: string) => void;
  isAuthenticated: boolean;
  adminEmail: string;
  login: (email: string) => void;
  logout: () => void;
}

const STORAGE_KEYS = {
  lang: 'rss_portfolio_lang_v1',
  config: 'rss_portfolio_config_v1',
  inquiries: 'rss_portfolio_inquiries_v1',
  auth: 'rss_portfolio_auth_v1',
};

const VALID_PROJECTS: ProjectId[] = ['eis', 'sorai', 'busur', 'spp', 'prayer'];

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/' || raw === '') {
    return { route: 'home', projectId: 'eis' };
  }

  const [pathPart, queryPart] = raw.split('?');
  const cleanPath = pathPart.replace(/^\/+|\/+$/g, '').toLowerCase();
  const params = new URLSearchParams(queryPart || '');
  const paramId = params.get('id') as ProjectId | null;
  const projectId: ProjectId = paramId && VALID_PROJECTS.includes(paramId) ? paramId : 'eis';

  switch (cleanPath) {
    case 'experience':
      return { route: 'experience', projectId };
    case 'projects':
      return { route: 'projects', projectId };
    case 'skills':
      return { route: 'skills', projectId };
    case 'contact':
      return { route: 'contact', projectId };
    case 'login':
      return { route: 'login', projectId };
    case 'admin':
      return { route: 'admin', projectId };
    default:
      return { route: 'home', projectId, scrollTarget: cleanPath || undefined };
  }
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const stored = loadJSON<string | null>(STORAGE_KEYS.lang, null);
    return stored === 'id' ? 'id' : 'en';
  });

  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    const stored = loadJSON<Partial<SiteConfig>>(STORAGE_KEYS.config, {});
    return {
      ...DEFAULT_SITE_CONFIG,
      ...stored,
      visibleProjects: {
        ...DEFAULT_SITE_CONFIG.visibleProjects,
        ...(stored.visibleProjects || {}),
      },
      visibleSkillDomains: {
        ...DEFAULT_SITE_CONFIG.visibleSkillDomains,
        ...(stored.visibleSkillDomains || {}),
      },
    };
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() =>
    loadJSON<ContactInquiry[]>(STORAGE_KEYS.inquiries, INITIAL_INQUIRIES)
  );

  const [auth, setAuth] = useState<{ authenticated: boolean; email: string }>(() =>
    loadJSON(STORAGE_KEYS.auth, { authenticated: false, email: '' })
  );

  const [routeState, setRouteState] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash();
      setRouteState(next);
      if (next.scrollTarget) {
        requestAnimationFrame(() => {
          const el = document.getElementById(next.scrollTarget!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const setSelectedProjectId = useCallback((id: ProjectId) => {
    setRouteState((prev) => ({ ...prev, projectId: id }));
  }, []);

  const navigate = useCallback(
    (route: AppRoute, options?: { projectId?: ProjectId; hash?: string }) => {
      const targetProject = options?.projectId || routeState.projectId;
      let targetHash = '#/';
      if (route === 'home') {
        targetHash = options?.hash ? `#${options.hash}` : '#/';
      } else if (route === 'projects' && options?.projectId) {
        targetHash = `#/projects?id=${options.projectId}`;
      } else {
        targetHash = `#/${route}`;
      }

      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }

      setRouteState({ route, projectId: targetProject, scrollTarget: options?.hash });

      if (options?.hash) {
        setTimeout(() => {
          const el = document.getElementById(options.hash!);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [routeState.projectId]
  );

  const updateSiteConfig = useCallback((next: SiteConfig) => {
    setSiteConfig(next);
    try {
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const resetSiteConfig = useCallback(() => {
    setSiteConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(DEFAULT_SITE_CONFIG));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const addInquiry = useCallback((entry: Omit<ContactInquiry, 'id' | 'createdAt'>) => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const createdAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
      now.getHours()
    )}:${pad(now.getMinutes())}`;
    const newItem: ContactInquiry = {
      ...entry,
      id: `inq-${Date.now()}`,
      createdAt,
    };
    setInquiries((prev) => {
      const updated = [newItem, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  }, []);

  const deleteInquiry = useCallback((id: string) => {
    setInquiries((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  }, []);

  const login = useCallback((email: string) => {
    const nextAuth = { authenticated: true, email: email.trim() };
    setAuth(nextAuth);
    try {
      localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(nextAuth));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const logout = useCallback(() => {
    const nextAuth = { authenticated: false, email: '' };
    setAuth(nextAuth);
    try {
      localStorage.removeItem(STORAGE_KEYS.auth);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        route: routeState.route,
        selectedProjectId: routeState.projectId,
        setSelectedProjectId,
        navigate,
        siteConfig,
        updateSiteConfig,
        resetSiteConfig,
        inquiries,
        addInquiry,
        deleteInquiry,
        isAuthenticated: auth.authenticated,
        adminEmail: auth.email,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
