/*
 * Attend que toutes les images de la page (et les polices) soient prêtes.
 *
 * Chaque image est préchargée avec `new Image()` : cela marche aussi pour les
 * images en `loading="lazy"` (projets), qui sinon ne se chargeraient qu'au scroll
 * et bloqueraient l'attente pour toujours.
 */

/** Charge une image. Ne rejette jamais : une image cassée ne doit pas bloquer le site. */
function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

/**
 * @param {object}  [options]
 * @param {number}  [options.timeout=10000] délai max (ms) : passé ce délai, on affiche quand même la page
 * @returns {Promise<void>}
 */
export function waitForPageAssets({ timeout = 10000 } = {}) {
  const sources = [
    ...new Set(
      [...document.images].map((img) => img.currentSrc || img.src).filter(Boolean),
    ),
  ];

  const everything = Promise.all([
    ...sources.map(loadImage),
    document.fonts ? document.fonts.ready : null,
  ]);
  const limit = new Promise((resolve) => setTimeout(resolve, timeout));

  return Promise.race([everything, limit]).then(() => undefined);
}
