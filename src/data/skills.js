// Un élément peut être un simple texte (identique dans les deux langues)
// ou { en, fr } quand il se traduit.
export const skillGroups = [
  {
    id: 'methodologies',
    title: { en: 'Methodologies', fr: 'Méthodologies' },
    items: [
      { en: 'Agile Methodology', fr: 'Méthode Agile' },
      { en: 'OOP', fr: 'POO' },
      'Scrum','Merise'
    ],
  },
  {
    id: 'languages',
    title: { en: 'Languages', fr: 'Langages' },
    items: ['Javascript', 'Typescript', 'SQL', 'Python', 'HTML', 'CSS', 'SASS'],
  },
  {
    id: 'databases',
    title: { en: 'Databases management', fr: 'Gestion de bases de données' },
    items: ['Postgres', 'MySQL', 'SQLite', 'MongoDB', 'Redis'],
  },
  {
    id: 'stacks',
    title: { en: 'Stacks & libraries', fr: 'Frameworks & bibliothèques' },
    items: ['React', 'Next', 'Node JS', 'Tailwind CSS', 'Nest', 'Express', 'Redux', 'Jest', 'React Testing Library'],
  },
  {
    id: 'tools',
    title: { en: 'Tools', fr: 'Outils' },
    items: ['Git', 'Gitlab', 'Docker', 'Figma', 'n8n', 'Trello', 'Jira', 'Notion'],
  },
];
