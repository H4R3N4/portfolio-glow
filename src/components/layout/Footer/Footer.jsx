import { contacts } from '@/data/contact';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <p className={styles.callout}>I want to work with you, just contact me!</p>

        <ul className={styles.list}>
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
      </div>
    </footer>
  );
}
