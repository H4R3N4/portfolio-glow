import TagList from '@/components/ui/TagList/TagList';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './ProjectCard.module.css';

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export default function ProjectCard({ title, image, description, tags, repoUrl, liveUrl }) {
  const { t, localize } = useLanguage();

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {image ? (
          <img className={styles.image} src={image} alt={t('projects.screenshot', { title })} loading="lazy" />
        ) : (
          <div className={styles.placeholder} aria-hidden="true" />
        )}

        <div className={styles.links}>
          {repoUrl && (
            <a
              href={repoUrl}
              className={styles.iconButton}
              target="_blank"
              rel="noreferrer"
              aria-label={t('projects.repo', { title })}
            >
              <GithubIcon />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              className={styles.iconButton}
              target="_blank"
              rel="noreferrer"
              aria-label={t('projects.live', { title })}
            >
              <ExternalIcon />
            </a>
          )}
        </div>
      </div>

      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{localize(description)}</p>}
      <TagList items={tags} className={styles.tags} />
    </article>
  );
}
