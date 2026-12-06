// Un élément peut être un simple texte (identique dans les deux langues)
// ou { en, fr } quand il se traduit.
export const skillGroups = [
  {
    id: 'methodologies',
    title: { en: 'Methodologies', fr: 'Méthodologies' },
    items: [
      { en: 'Agile Methodology', fr: 'Méthode Agile' },
      { en: 'OOP', fr: 'POO' },
      'Scrum',
    ],
  },
  {
    id: 'languages',
    title: { en: 'Languages', fr: 'Langages' },
    items: ['Javascript', 'Typescript', 'SQL', 'Python'],
  },
  {
    id: 'databases',
    title: { en: 'Databases management', fr: 'Gestion de bases de données' },
    items: ['Postgres', 'MySQL', 'SQLite', 'MongoDB'],
  },
  {
    id: 'stacks',
    title: { en: 'Stacks & libraries', fr: 'Frameworks & bibliothèques' },
    items: ['React', 'Next', 'Node JS', 'Tailwind CSS', 'Nest'],
  },
  {
    id: 'tools',
    title: { en: 'Tools', fr: 'Outils' },
    items: ['Git', 'Gitlab', 'Docker', 'Figma', 'n8n'],
  },
];
