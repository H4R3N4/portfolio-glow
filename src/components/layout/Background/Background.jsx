import glassImage from '@/assets/images/glass-premium.png';
import styles from './Background.module.css';

/** Décor de fond : halo vert flouté + plaques de verre en haut à droite. */
export default function Background() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.glow} />
      <img className={styles.glass} src={glassImage} alt="" />
    </div>
  );
}
