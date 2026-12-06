import { useCallback, useState } from 'react';
import { profile } from '@/data/profile';
import { primaryContactHref } from '@/data/contact';
import { useLanguage } from '@/i18n/LanguageContext';
import { useLoaderDone } from '@/hooks/useLoaderDone';
import Button from '@/components/ui/Button/Button';
import mailCircle from '@/assets/icons/mail-circle.svg';
import Testimonial from './Testimonial/Testimonial';
import HeroVisual from './HeroVisual/HeroVisual';
import TypedText from './TypedText/TypedText';
import styles from './Hero.module.css';

/*
 * Ordre d'apparition après l'écran de chargement :
 *   1. la salutation, tapée caractère par caractère
 *   2. puis, l'un après l'autre (du bas vers le haut) : la description,
 *      les boutons, le trait, le témoignage et enfin l'image.
 * Les délais (en secondes, comptés à partir de la fin de la frappe) :
 */
const DELAYS = {
  intro: 0.3,
  actions: 1.1,
  divider: 1.6,
  testimonial: 2.1,
  image: 2.8,
};

/** Props d'apparition (style [data-reveal] de global.css), pilotées par le Hero. */
function appear(visible, delay) {
  return {
    'data-reveal': '',
    'data-manual': '',
    'data-shown': visible ? '' : undefined,
    style: { '--reveal-delay': `${delay}s` },
  };
}

export default function Hero() {
  const { t, localize } = useLanguage();
  const loaderDone = useLoaderDone();
  const [greetingTyped, setGreetingTyped] = useState(false);

  const onGreetingTyped = useCallback(() => setGreetingTyped(true), []);

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className={styles.text}>
            <TypedText
              as="h1"
              className={styles.title}
              segments={[
                { text: `${t('hero.greeting')} ` },
                { text: profile.nickname, className: styles.accent },
                { text: '.' },
              ]}
              start={loaderDone}
              onDone={onGreetingTyped}
              keystrokeMs={90}
            />
            <p className={styles.intro} {...appear(greetingTyped, DELAYS.intro)}>
              {localize(profile.intro)}
            </p>
          </div>

          <div className={styles.actions} {...appear(greetingTyped, DELAYS.actions)}>
            <Button href={primaryContactHref}>{t('hero.contact')}</Button>
            <a
              href={primaryContactHref}
              className={styles.mailLink}
              aria-label={t('hero.contactAria')}
            >
              <img src={mailCircle} alt="" />
            </a>
          </div>

          <hr className={styles.divider} {...appear(greetingTyped, DELAYS.divider)} />

          <Testimonial {...appear(greetingTyped, DELAYS.testimonial)} />
        </div>

        <HeroVisual {...appear(greetingTyped, DELAYS.image)} />
      </div>
    </section>
  );
}
