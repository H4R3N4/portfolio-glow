import { testimonial } from '@/data/profile';
import styles from './Testimonial.module.css';

/** Carte de recommandation en verre dépoli. */
export default function Testimonial() {
  return (
    <figure className={styles.card}>
      <span className={styles.quoteMark} aria-hidden="true">
        “
      </span>

      <div className={styles.body}>
        <blockquote className={styles.quote}>{testimonial.quote}</blockquote>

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
