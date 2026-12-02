import { profile } from '@/data/profile';
import { primaryContactHref } from '@/data/contact';
import Button from '@/components/ui/Button/Button';
import mailCircle from '@/assets/icons/mail-circle.svg';
import Testimonial from './Testimonial/Testimonial';
import HeroVisual from './HeroVisual/HeroVisual';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className={styles.text}>
            <p className={styles.greeting}>
              hey! I’m <span className={styles.accent}>{profile.nickname}</span>.
            </p>
            <h1 className={styles.role}>{profile.role}</h1>
            <p className={styles.intro}>{profile.intro}</p>
          </div>

          <div className={styles.actions}>
            <Button href={primaryContactHref}>Contact me</Button>
            <a href={primaryContactHref} className={styles.mailLink} aria-label="Contact by message">
              <img src={mailCircle} alt="" />
            </a>
          </div>

          <hr className={styles.divider} />

          <Testimonial />
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
