import Tag from '@/components/ui/Tag/Tag';
import styles from './TagList.module.css';

/** Liste d'étiquettes qui passe à la ligne automatiquement. */
export default function TagList({ items, className = '' }) {
  return (
    <ul className={`${styles.list} ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
