import { projects } from '@/data/projects';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import ProjectCard from './ProjectCard/ProjectCard';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className="container">
        <SectionTitle id="projects-title">Projects</SectionTitle>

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
