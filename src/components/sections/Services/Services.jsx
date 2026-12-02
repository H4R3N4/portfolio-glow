import { services } from '@/data/services';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import ServiceCard from './ServiceCard/ServiceCard';
import styles from './Services.module.css';

/** Section "What I do". */
export default function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <SectionTitle id="services-title">What I do</SectionTitle>

        <ul className={styles.grid}>
          {services.map((service) => (
            <li key={service.id}>
              <ServiceCard title={service.title} description={service.description} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
