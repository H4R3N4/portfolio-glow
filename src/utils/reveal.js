/*
 * Animation d'apparition « du bas vers le haut ».
 *
 * Usage : <div {...reveal(2)}>  → l'élément apparaît avec 2 × 0,2 s de retard
 * (pratique pour faire apparaître les éléments les uns après les autres).
 *
 * Le style est dans src/styles/global.css ([data-reveal]) ;
 * le déclenchement au scroll dans src/hooks/useScrollReveal.js.
 */
export function reveal(order = 0, step = 0.2) {
  return {
    'data-reveal': '',
    style: { '--reveal-delay': `${order * step}s` },
  };
}
