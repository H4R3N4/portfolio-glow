import codeEatSleep from '@/assets/images/code-eat-sleep.png';
import htmlIcon from '@/assets/icons/html.svg';
import cssIcon from '@/assets/icons/css.svg';
import nodeIcon from '@/assets/icons/nodejs.svg';
import figmaIcon from '@/assets/icons/figma.svg';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './HeroVisual.module.css';

/*
 * Trois cercles concentriques (petit, moyen, grand).
 * Chaque logo est posé SUR un cercle : `ring` choisit le cercle,
 * `angle` sa position (0° = droite, 90° = bas, 180° = gauche, 270° = haut).
 * Tous les logos ont la même taille (--icon-size dans le CSS).
 */
const orbitIcons = [
  { id: 'html', src: htmlIcon, label: 'HTML', ring: 'large', angle: 215 },
  { id: 'css', src: cssIcon, label: 'CSS', ring: 'large', angle: 172 },
  { id: 'figma', src: figmaIcon, label: 'Figma', ring: 'large', angle: 350 },
  { id: 'node', src: nodeIcon, label: 'Node.js', ring: 'large', angle: 138 },
];

/** Illustration du Hero : photo + cercles concentriques + logos en orbite. */
export default function HeroVisual(props) {
  const { t } = useLanguage();

  return (
    <div className={styles.visual} {...props}>
      <div className={styles.orbits} aria-hidden="true">
        <div className={`${styles.ring} ${styles.large}`} />
        <div className={`${styles.ring} ${styles.medium}`} />
        <div className={`${styles.ring} ${styles.small}`} />
      </div>

      <img className={styles.illustration} src={codeEatSleep} alt={t('hero.photoAlt')} />

      {orbitIcons.map((icon, index) => (
        <span
          key={icon.id}
          className={`${styles.orbitItem} ${styles[`on-${icon.ring}`]}`}
          style={{ '--angle': `${icon.angle}deg` }}
        >
          <img
            className={styles.icon}
            src={icon.src}
            alt={icon.label}
            style={{ animationDelay: `${index * -1.2}s` }}
          />
        </span>
      ))}
    </div>
  );
}
