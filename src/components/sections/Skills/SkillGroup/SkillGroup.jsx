import TagList from '@/components/ui/TagList/TagList';
import styles from './SkillGroup.module.css';

/** Une catégorie de compétences (titre + étiquettes). */
export default function SkillGroup({ title, items }) {
  return (
    <div className={styles.group}>
      <h3 className={styles.title}>{title}</h3>
      <TagList items={items} />
    </div>
  );
}
