import codeEatSleep from '@/assets/images/code-eat-sleep.png';
import htmlIcon from '@/assets/icons/html.svg';
import cssIcon from '@/assets/icons/css.svg';
import nodeIcon from '@/assets/icons/nodejs.svg';
import figmaIcon from '@/assets/icons/figma.svg';
import styles from './HeroVisual.module.css';

const floatingIcons = [
  { id: 'html', src: htmlIcon, label: 'HTML' },
  { id: 'css', src: cssIcon, label: 'CSS' },
  { id: 'node', src: nodeIcon, label: 'Node.js' },
  { id: 'figma', src: figmaIcon, label: 'Figma' },
];

/** Illustration du Hero entourée d'icônes de technologies flottantes. */
export default function HeroVisual() {
  return (
    <div className={styles.visual}>
      <div className={styles.ringOuter} aria-hidden="true" />
      <div className={styles.ring} aria-hidden="true" />
      <img className={styles.illustration} src={codeEatSleep} alt="Code, Eat, Sleep, Repeat" />

      {floatingIcons.map((icon) => (
        <img
          key={icon.id}
          className={`${styles.icon} ${styles[icon.id]}`}
          src={icon.src}
          alt={icon.label}
        />
      ))}
    </div>
  );
}
