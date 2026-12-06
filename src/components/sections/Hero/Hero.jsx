import { reveal } from '@/utils/reveal';
import { profile } from '@/data/profile';
import { primaryContactHref } from '@/data/contact';
import { useLanguage } from '@/i18n/LanguageContext';
import Button from '@/components/ui/Button/Button';
import mailCircle from '@/assets/icons/mail-circle.svg';
import Testimonial from './Testimonial/Testimonial';
import HeroVisual from './HeroVisual/HeroVisual';
import styles from './Hero.module.css';

export default function Hero() {
  const { t, localize } = useLanguage();

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className={styles.text}>
            <h1 className={styles.title} {...reveal(0)}>
              {t('hero.greeting')} <span className={styles.accent}>{profile.nickname}</span>.
            </h1>
            <p className={styles.intro} {...reveal(1)}>{localize(profile.intro)}</p>
          </div>

          <div className={styles.actions} {...reveal(2)}>
            <Button href={primaryContactHref}>{t('hero.contact')}</Button>
            <a
              href={primaryContactHref}
              className={styles.mailLink}
              aria-label={t('hero.contactAria')}
            >
              <img src={mailCircle} alt="" />
            </a>
          </div>

          <hr className={styles.divider} {...reveal(3)} />

          <Testimonial {...reveal(4)} />
        </div>

        <HeroVisual {...reveal(1)} />
      </div>
    </section>
  );
}
