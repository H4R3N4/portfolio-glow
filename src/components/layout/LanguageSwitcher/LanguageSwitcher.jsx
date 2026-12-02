import { useEffect, useRef, useState } from 'react';
import flagUk from '@/assets/images/flag-uk.png';
import flagFr from '@/assets/images/flag-fr.png';
import chevronDown from '@/assets/icons/chevron-down.svg';
import styles from './LanguageSwitcher.module.css';

const languages = [
  { code: 'en', label: 'English', flag: flagUk },
  { code: 'fr', label: 'Français', flag: flagFr },
];

/**
 * Sélecteur de langue (pilule en verre dépoli).
 * Il ne gère pour l'instant que l'affichage : la traduction du contenu
 * reste à brancher (ex. react-i18next) via `onChange`.
 */
export default function LanguageSwitcher({ onChange }) {
  const [current, setCurrent] = useState(languages[0]);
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
    setCurrent(language);
    setOpen(false);
    onChange?.(language.code);
  };

  return (
    <div className={styles.switcher} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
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
        <ul className={styles.menu} role="listbox" aria-label="Langue">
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
