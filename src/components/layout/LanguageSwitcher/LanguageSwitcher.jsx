import { useEffect, useRef, useState } from 'react';
import flagUk from '@/assets/images/flag-uk.png';
import flagFr from '@/assets/images/flag-fr.png';
import chevronDown from '@/assets/icons/chevron-down.svg';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './LanguageSwitcher.module.css';

// Chaque langue garde son nom dans sa propre langue
const languages = [
  { code: 'en', label: 'English', flag: flagUk },
  { code: 'fr', label: 'Français', flag: flagFr },
];

/** Sélecteur de langue (pilule en verre dépoli) : change la langue de tout le site. */
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  const current = languages.find((language) => language.code === lang) ?? languages[0];
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  // Ferme le menu au clic extérieur ou avec Échap
  useEffect(() => {
    if (!open) return undefined;

    const handleClick = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const select = (language) => {
    setLang(language.code);
    setOpen(false);
  };

  return (
    <div className={styles.switcher} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('language.label')} : ${current.label}`}
        onClick={() => setOpen((value) => !value)}
      >
        <img className={styles.flag} src={current.flag} alt="" />
        <span>{current.label}</span>
        <img
          className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
          src={chevronDown}
          alt=""
        />
      </button>

      {open && (
        <ul className={styles.menu} role="listbox" aria-label={t('language.label')}>
          {languages.map((language) => (
            <li key={language.code}>
              <button
                type="button"
                role="option"
                aria-selected={language.code === current.code}
                className={styles.option}
                onClick={() => select(language)}
              >
                <img className={styles.flag} src={language.flag} alt="" />
                {language.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
