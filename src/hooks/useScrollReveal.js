import { useEffect } from 'react';

/*
 * Fait apparaître les éléments [data-reveal] quand ils entrent à l'écran.
 * On attend la fin de l'écran de chargement (événement "loader:done" envoyé
 * par index.html) : ainsi le Hero s'anime juste quand le loader s'efface.
 * Chaque élément n'est animé qu'une seule fois.
 */
export function useScrollReveal() {
  useEffect(() => {
    let observer;

    const start = () => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.dataset.shown = '';
            observer.unobserve(entry.target);
          }
        },
        // se déclenche dès que l'élément entre à l'écran. Pas de marge négative :
        // sur grand écran, le bas du footer n'y entrerait jamais.
        { rootMargin: '0px' },
      );
      const limit = window.innerHeight;
      // [data-manual] : éléments pilotés par leur composant (ex. le Hero)
      document.querySelectorAll('[data-reveal]:not([data-manual])').forEach((el) => {
        // déjà à l'écran (le Hero) : on l'affiche tout de suite
        if (el.getBoundingClientRect().top < limit) el.dataset.shown = '';
        else observer.observe(el);
      });
    };

    if (window.__loaderDone) start();
    else window.addEventListener('loader:done', start, { once: true });

    return () => {
      window.removeEventListener('loader:done', start);
      observer?.disconnect();
    };
  }, []);
}
