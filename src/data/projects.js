// TODO: remplacer par vos vrais projets.
// image : importer une capture d'écran (null = placeholder gris du design)
export const projects = Array.from({ length: 6 }, (_, index) => ({
  id: `project-${index + 1}`,
  title: 'MON PROJET',
  image: null,
  tags: ['React', 'Node JS', 'Postgres', 'Docker'],
  repoUrl: '#',
  liveUrl: '#',
}));
