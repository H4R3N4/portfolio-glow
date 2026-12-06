import { testimonial } from '@/data/profile';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './Testimonial.module.css';

/** Carte de recommandation en verre dépoli. */
export default function Testimonial(props) {
  const { localize } = useLanguage();

  return (
    <figure className={styles.card} {...props}>
      <span className={styles.quoteMark} aria-hidden="true">
        “
      </span>

      <div className={styles.body}>
        <blockquote className={styles.quote}>{localize(testimonial.quote)}</blockquote>

        <figcaption className={styles.author}>
          <img className={styles.avatar} src={testimonial.avatar} alt="" />
          <div>
            <p className={styles.name}>{testimonial.author}</p>
            <p className={styles.position}>{testimonial.role}</p>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}
