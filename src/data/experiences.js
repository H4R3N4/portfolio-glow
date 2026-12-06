import tetikaLogo from '@/assets/logos/tetika.png';
import medikioskLogo from '@/assets/logos/medikiosk.png';
import coliwaizLogo from '@/assets/logos/coliwaiz.png';
import ufLogo from '@/assets/logos/universite-fianarantsoa.png';

/*
 * Expériences, de la plus récente à la plus ancienne.
 * period, role, description (et company si besoin) : versions en/fr.
 */
export const experiences = [
  {
    id: 'tetika',
    period: { en: 'August 2026 - January 2027', fr: 'Début août 2026 - janvier 2027' },
    role: { en: 'Full Stack Intern', fr: 'Stagiaire Full Stack' },
    company: 'MANAO TETIKA CONSEIL',
    description: {
      en: 'During my Full Stack internship, I designed, built and maintained a real-time collaborative spreadsheet integrated into the Manao platform, and took part in its DevOps setup.',
      fr: "Lors de mon stage Full Stack, j'ai conçu, réalisé et maintenu un tableur collaboratif en temps réel intégré à la plateforme Manao, et participé à sa mise en place DevOps.",
    },
    logo: tetikaLogo,
    tags: ['Manao', 'Fullstack', 'DevOps'],
  },
  {
    id: 'medikiosk',
    period: { en: 'March 2025 - January 2026', fr: 'Début mars 2025 - janvier 2026' },
    role: { en: 'Full Stack Developer', fr: 'Développeur Full Stack' },
    company: 'MEDIKIOSK FRANCE',
    description: {
      en: 'I took over the Medikiosk online kiosk management application, then redesigned, developed and deployed it.',
      fr: "J'ai repris l'application de gestion de kiosques en ligne Medikiosk, puis je l'ai refondue, développée et déployée.",
    },
    logo: medikioskLogo,
    tags: ['Laravel Nova', 'Next JS', 'Docker'],
  },
  {
    id: 'coliwaiz',
    period: { en: 'July - October 2025', fr: 'Juillet - octobre 2025' },
    role: { en: 'Developer Intern', fr: 'Stagiaire Développeur' },
    company: 'COLIWAIZ MADAGASCAR',
    description: {
      en: 'I designed and set up the customer support service and internal messaging of a freight exchange platform, and implemented its webhooks and email notifications.',
      fr: "J'ai conçu et mis en place le service de support client et la messagerie interne d'une bourse de fret, et implémenté ses webhooks et ses notifications par e-mail.",
    },
    logo: coliwaizLogo,
    tags: ['Laravel', 'API', 'Webhooks'],
  },
  {
    id: 'bacc-office',
    period: { en: 'June - September 2024', fr: 'Juin - septembre 2024' },
    role: { en: 'Developer Intern', fr: 'Stagiaire Développeur' },
    company: { en: 'BACCALAUREATE OFFICE', fr: 'OFFICE DU BACCALAURÉAT' },
    description: {
      en: 'I designed and built an application that tracks each step of the legalization of administrative documents.',
      fr: "J'ai conçu et réalisé une application qui suit chaque étape de la légalisation des actes administratifs.",
    },
    logo: ufLogo,
    tags: ['Web App'],
  },
];
