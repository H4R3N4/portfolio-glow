import Tag from '@/components/ui/Tag/Tag';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './TagList.module.css';

/** Liste d'étiquettes qui passe à la ligne automatiquement. */
export default function TagList({ items, className = '' }) {
  const { localize } = useLanguage();

  return (
    <ul className={`${styles.list} ${className}`.trim()}>
      {items.map((item) => {
        const label = localize(item);
        return (
          <li key={label}>
            <Tag>{label}</Tag>
          </li>
        );
      })}
    </ul>
  );
}
