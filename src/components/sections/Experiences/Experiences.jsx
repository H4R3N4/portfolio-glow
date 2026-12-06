import { experiences } from '@/data/experiences';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import ExperienceItem from './ExperienceItem/ExperienceItem';
import styles from './Experiences.module.css';

/** Frise chronologique des expériences. */
export default function Experiences() {
  const { t } = useLanguage();

  return (
    <section id="experiences" className={styles.section} aria-labelledby="experiences-title">
      <div className="container">
        <SectionTitle id="experiences-title">{t('experiences.title')}</SectionTitle>

        <ol className={styles.timeline}>
          {experiences.map((experience) => (
            <ExperienceItem key={experience.id} {...experience} />
          ))}
        </ol>
      </div>
    </section>
  );
}
