import { reveal } from '@/utils/reveal';
import { contacts } from '@/data/contact';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <p className={styles.callout} {...reveal()}>{t('footer.callout')}</p>

        <ul className={styles.list} {...reveal(1)}>
          {contacts.map((contact) => (
            <li key={contact.id}>
              <a
                href={contact.href}
                className={styles.item}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <img className={styles.icon} src={contact.icon} alt="" />
                <span>{contact.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className={styles.copyright}>© {new Date().getFullYear()} Nofidiana</p>
      </div>
    </footer>
  );
}
