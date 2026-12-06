import { navLinks } from '@/data/navigation';
import { profile } from '@/data/profile';
import useActiveSection from '@/hooks/useActiveSection';
import { useLanguage } from '@/i18n/LanguageContext';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher/LanguageSwitcher';
import styles from './Header.module.css';

const sectionIds = navLinks.map((link) => link.id);

export default function Header() {
  const activeId = useActiveSection(sectionIds);
  const { t } = useLanguage();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo}>
          {profile.logo}
        </a>

        <nav className={styles.nav} aria-label={t('nav.label')}>
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`${styles.navLink} ${activeId === link.id ? styles.active : ''}`}
                  aria-current={activeId === link.id ? 'page' : undefined}
                >
                  {t(link.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
