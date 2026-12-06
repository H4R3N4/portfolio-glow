import giveawayImage from '@/assets/projects/giveaway.jpeg';
import sakafogasyImage from '@/assets/projects/sakafogasy.jpeg';
import baccImage from '@/assets/projects/bacc.png';
import ordnpmImage from '@/assets/projects/ordnpm.png';
import niakamaImage from '@/assets/projects/niakama.png';
import coliwaizImage from '@/assets/projects/coliwaiz.png';
import medikioskImage from '@/assets/projects/medikiosk.png';
import portfolioImage from '@/assets/projects/portfolio.png';

/*
 * Projets réalisés, dans leur ordre d'affichage sur le site.
 * - repoUrl : lien GitHub (null = pas de bouton code source)
 * - liveUrl : lien de démonstration (null = pas de bouton "voir le site")
 * - description : versions en/fr, prêtes pour la traduction du site
 */
export const projects = [
  {
    id: 'giveaway',
    title: 'Giveaway Giveaway',
    image: giveawayImage,
    tags: ['Next.js'],
    repoUrl: null,
    liveUrl: 'https://draw-giveaway.vercel.app/',
    description: {
      en: 'Giveaway management and prize draw platform with animation and prize management.',
      fr: 'Plateforme de gestion de giveaway et de tirage au sort avec animation et gestion des prix.',
    },
  },
  {
    id: 'sakafo-gasy',
    title: 'Sakafo Gasy',
    image: sakafogasyImage,
    tags: ['React JS'],
    repoUrl: null,
    liveUrl: 'https://sakafogasy.vercel.app/',
    description: {
      en: 'Web blog for traditional Malagasy culinary recipes and cooking inspiration.',
      fr: 'Blog web pour les recettes culinaires, spécialement pour la cuisine traditionnelle malgache.',
    },
  },
  {
    id: 'e-legalisation',
    title: 'E-legalisation',
    image: baccImage,
    tags: ['React Js', 'Laravel', 'MySQL'],
    repoUrl: 'https://github.com/H4R3N4/StageL2Frontend',
    liveUrl: null,
    description: {
      en: 'Application to track the legalization steps of administrative documents with a complete workflow.',
      fr: 'Application de suivi des étapes de légalisation des actes administratifs avec workflow complet.',
    },
  },
  {
    id: 'task-manager-app',
    title: 'Task Manager App',
    image: ordnpmImage,
    tags: ['Vue.js', 'Firebase', 'Tailwind'],
    // TODO: le lien GitHub d'origine était "https://github.com" (page d'accueil, pas un dépôt)
    repoUrl: null,
    liveUrl: 'https://ordnpm.netlify.app/',
    description: {
      en: 'Collaborative task management application with drag-and-drop and real-time updates.',
      fr: 'Application de gestion de tâches collaboratives avec drag-and-drop et temps réel.',
    },
  },
  {
    id: 'niakama-corp',
    title: 'Niakama Corp',
    image: niakamaImage,
    tags: ['React.js'],
    repoUrl: null,
    liveUrl: 'https://niakama.netlify.app',
    description: {
      en: 'Professional portfolio for a sigma company.',
      fr: "Portfolio profesionnelle d'une entreprise sigma",
    },
  },
  {
    id: 'coliwaiz-support',
    title: 'Coliwaiz Support',
    image: coliwaizImage,
    tags: ['Laravel', 'React Ts', 'Rabbit Mq'],
    repoUrl: null,
    liveUrl: 'https://coliwaiz.com',
    description: {
      en: 'Customer support service and internal messaging for a freight platform with real-time notifications.',
      fr: 'Service de support client et messagerie interne pour plateforme de fret avec notifications temps réel.',
    },
  },
  {
    id: 'medikiosk',
    title: 'Medikiosk',
    image: medikioskImage,
    tags: ['Laravel Nova', 'Next.js', 'Docker'],
    repoUrl: null,
    liveUrl: 'https://app.mymedikiosk.com',
    description: {
      en: 'Online pharmaceutical kiosk management application with a full management interface and dashboard.',
      fr: 'Application de gestion de kiosques pharmaceutique en ligne avec interface complète de gestion et Tableau de bord.',
    },
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    image: portfolioImage,
    tags: ['Next.js'],
    repoUrl: null,
    // TODO: le lien de démo d'origine était "#" ; à renseigner une fois le site en ligne
    liveUrl: null,
    description: {
      en: 'My professional portfolio.',
      fr: 'Mon portfolio professionnelle',
    },
  },
];
