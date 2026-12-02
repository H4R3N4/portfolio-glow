import { skillGroups } from '@/data/skills';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import SkillGroup from './SkillGroup/SkillGroup';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className="container">
        <SectionTitle id="skills-title">Skills</SectionTitle>

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <SkillGroup key={group.id} title={group.title} items={group.items} />
          ))}
        </div>
      </div>
    </section>
  );
}
