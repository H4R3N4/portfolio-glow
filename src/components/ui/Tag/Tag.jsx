import styles from './Tag.module.css';

/** Étiquette en pilule (technologie, compétence...). */
export default function Tag({ children }) {
  return <span className={styles.tag}>{children}</span>;
}
