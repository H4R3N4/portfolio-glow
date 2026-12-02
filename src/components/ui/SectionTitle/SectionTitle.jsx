import styles from './SectionTitle.module.css';

/** Titre centré d'une section ("What I do", "Skills"...). */
export default function SectionTitle({ children, id }) {
  return (
    <h2 id={id} className={styles.title}>
      {children}
    </h2>
  );
}
