import { reveal } from '@/utils/reveal';
import TagList from '@/components/ui/TagList/TagList';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './ExperienceItem.module.css';

export default function ExperienceItem({ period, role, company, description, logo, tags }) {
  const { localize } = useLanguage();
  const companyName = localize(company);

  return (
    <li className={styles.item} {...reveal()}>
      <div className={styles.marker}>
        {logo && <img src={logo} alt={companyName} />}
      </div>

      <div className={styles.content}>
        <p className={styles.period}>{localize(period)}</p>
        <h3 className={styles.title}>
          {localize(role)} - {companyName}
        </h3>
        {description && <p className={styles.description}>{localize(description)}</p>}
        <TagList items={tags} className={styles.tags} />
      </div>
    </li>
  );
}
