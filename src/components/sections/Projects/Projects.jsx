import { projects } from '@/data/projects';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import ProjectCard from './ProjectCard/ProjectCard';
import styles from './Projects.module.css';

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className="container">
        <SectionTitle id="projects-title">{t('projects.title')}</SectionTitle>

        <ul className={styles.grid}>
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard {...project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
