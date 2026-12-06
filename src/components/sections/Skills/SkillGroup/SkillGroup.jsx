import TagList from '@/components/ui/TagList/TagList';
import styles from './SkillGroup.module.css';

/** Une catégorie de compétences (titre + étiquettes). */
export default function SkillGroup({ title, items, ...props }) {
  return (
    <div className={styles.group} {...props}>
      <h3 className={styles.title}>{title}</h3>
      <TagList items={items} />
    </div>
  );
}
