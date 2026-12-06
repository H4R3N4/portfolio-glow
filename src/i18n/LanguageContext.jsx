import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './translations';

export const LANGUAGES = ['en', 'fr'];
const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'lang';

/** Langue de départ : celle choisie lors d'une visite précédente, sinon celle du navigateur. */
function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    // localStorage indisponible (navigation privée stricte…) : on ignore
  }
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : DEFAULT_LANG;
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  // Mémorise le choix et met à jour <html lang="..."> (accessibilité, SEO)
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  /** Texte fixe de l'interface : t('nav.home'), t('projects.repo', { title }). */
  const t = useCallback(
    (key, params) => {
      const text = translations[lang][key] ?? translations[DEFAULT_LANG][key] ?? key;
      if (!params) return text;
      return text.replace(/\{(\w+)\}/g, (match, name) => params[name] ?? match);
    },
    [lang],
  );

  /** Texte de contenu : localize({ en: '...', fr: '...' }) ; un simple texte est renvoyé tel quel. */
  const localize = useCallback(
    (value) => {
      if (value == null || typeof value !== 'object') return value;
      return value[lang] ?? value[DEFAULT_LANG];
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, localize }), [lang, t, localize]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage doit être utilisé dans <LanguageProvider>');
  return context;
}
