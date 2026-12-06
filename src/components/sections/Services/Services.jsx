import { reveal } from '@/utils/reveal';
import { services } from '@/data/services';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import ServiceCard from './ServiceCard/ServiceCard';
import styles from './Services.module.css';

/** Section "What I do". */
export default function Services() {
  const { t, localize } = useLanguage();

  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <SectionTitle id="services-title">{t('services.title')}</SectionTitle>

        <ul className={styles.grid}>
          {services.map((service, index) => (
            <li key={service.id} {...reveal(index % 3)}>
              <ServiceCard
                title={localize(service.title)}
                description={localize(service.description)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
