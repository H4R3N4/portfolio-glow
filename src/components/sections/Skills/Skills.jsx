import { reveal } from '@/utils/reveal';
import { skillGroups } from '@/data/skills';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import SkillGroup from './SkillGroup/SkillGroup';
import styles from './Skills.module.css';

export default function Skills() {
  const { t, localize } = useLanguage();

  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className="container">
        <SectionTitle id="skills-title">{t('skills.title')}</SectionTitle>

        <div className={styles.grid}>
          {skillGroups.map((group, index) => (
            <SkillGroup
              key={group.id}
              title={localize(group.title)}
              items={group.items}
              {...reveal(index % 2)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
