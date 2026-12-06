import { useEffect, useState } from 'react';

/** true dès que l'écran de chargement (index.html) commence à disparaître. */
export function useLoaderDone() {
  const [done, setDone] = useState(() => Boolean(window.__loaderDone));

  useEffect(() => {
    if (done) return undefined;
    const onDone = () => setDone(true);
    window.addEventListener('loader:done', onDone, { once: true });
    if (window.__loaderDone) setDone(true);
    return () => window.removeEventListener('loader:done', onDone);
  }, [done]);

  return done;
}
