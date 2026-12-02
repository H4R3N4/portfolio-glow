import TagList from '@/components/ui/TagList/TagList';
import styles from './ExperienceItem.module.css';

export default function ExperienceItem({ period, role, company, description, logo, tags }) {
  return (
    <li className={styles.item}>
      <div className={styles.marker}>
        {logo && <img src={logo} alt={company} />}
      </div>

      <div className={styles.content}>
        <p className={styles.period}>{period}</p>
        <h3 className={styles.title}>
          {role} - {company}
        </h3>
        <p className={styles.description}>{description}</p>
        <TagList items={tags} className={styles.tags} />
      </div>
    </li>
  );
}
