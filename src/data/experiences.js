import tetikaLogo from '@/assets/logos/tetika.png';
import medikioskLogo from '@/assets/logos/medikiosk.png';
import coliwaizLogo from '@/assets/logos/coliwaiz.png';
import ufLogo from '@/assets/logos/universite-fianarantsoa.png';

const placeholder =
  'Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs.';

// TODO: mettre les vraies dates, descriptions et technologies
export const experiences = [
  {
    id: 'tetika',
    period: 'September 2026 - January 2027',
    role: 'Developer Intern',
    company: 'MANAO TETIKA CONSEIL',
    description: placeholder,
    logo: tetikaLogo,
    tags: ['React', 'Node JS', 'Typescript', 'Postgres', 'Docker'],
  },
  {
    id: 'medikiosk',
    period: 'September 2026 - January 2027',
    role: 'Fullstack Developer',
    company: 'MEDIKIOSK FRANCE',
    description: placeholder,
    logo: medikioskLogo,
    tags: ['Next', 'Nest', 'Typescript', 'MySQL'],
  },
  {
    id: 'coliwaiz',
    period: 'September 2026 - January 2027',
    role: 'Developer Intern',
    company: 'COLIWAIZ MADAGASCAR',
    description: placeholder,
    logo: coliwaizLogo,
    tags: ['React', 'Javascript', 'MongoDB'],
  },
  {
    id: 'bacc-office',
    period: 'September 2026 - January 2027',
    role: 'Developer Intern',
    company: 'BACCALAUREATE OFFICE',
    description: placeholder,
    logo: ufLogo,
    tags: ['Python', 'SQL', 'Git'],
  },
];
