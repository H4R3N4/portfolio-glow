import facebookIcon from '@/assets/icons/facebook.svg';
import whatsappIcon from '@/assets/icons/whatsapp.svg';
import linkedinIcon from '@/assets/icons/linkedin.svg';
import mailIcon from '@/assets/icons/mail.svg';

// TODO: renseigner les vraies URLs Facebook et LinkedIn
export const contacts = [
  {
    id: 'facebook',
    label: 'Andriamifidinaly Manjariharena',
    href: '#',
    icon: facebookIcon,
  },
  {
    id: 'whatsapp',
    label: '+261 38 74 572 36',
    href: 'https://wa.me/261387457236',
    icon: whatsappIcon,
  },
  {
    id: 'linkedin',
    label: 'Andriamifidinaly Manjariharena',
    href: '#',
    icon: linkedinIcon,
  },
  {
    id: 'email',
    label: 'harena.adr.peace@gmail.com',
    href: 'mailto:harena.adr.peace@gmail.com',
    icon: mailIcon,
  },
];

// Lien utilisé par le bouton "Contact me" et l'icône mail du Hero
export const primaryContactHref = '#contact';
