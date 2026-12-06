import { useEffect, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import styles from './TypedText.module.css';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Texte tapé caractère par caractère, depuis le début.
 * Le texte est découpé en morceaux pour pouvoir en styliser certains
 * (ex. "Nofy" en vert) : segments = [{ text, className? }, ...]
 *
 * - as         : balise à utiliser (h1, p...)
 * - start      : lance la frappe
 * - onDone     : appelé une fois tout le texte tapé
 * - keystrokeMs: délai entre deux caractères
 *
 * La place du texte complet est réservée dès le départ (copie invisible),
 * donc rien ne bouge autour pendant la frappe.
 */
export default function TypedText({
  as: Tag = 'p',
  segments,
  start,
  onDone,
  keystrokeMs = 60,
  className,
}) {
  // index du morceau en cours de frappe (segments.length = terminé)
  const [current, setCurrent] = useState(0);
  const done = current >= segments.length;

  // Mouvements réduits : pas de frappe, le texte s'affiche directement
  useEffect(() => {
    if (start && !done && prefersReducedMotion()) setCurrent(segments.length);
  }, [start, done, segments.length]);

  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);

  const renderSegment = (segment, i) => {
    let content = null;
    if (i < current || done) content = segment.text;
    else if (i === current && start) {
      content = (
        <TypeAnimation
          key={segment.text} /* changement de langue pendant la frappe : on recommence ce morceau */
          sequence={[segment.text, () => setCurrent((c) => Math.max(c, i + 1))]}
          speed={{ type: 'keyStrokeDelayInMs', value: keystrokeMs }}
          wrapper="span"
          cursor
        />
      );
    }
    return (
      <span key={i} className={segment.className}>
        {content}
      </span>
    );
  };

  return (
    <Tag className={`${styles.root} ${className ?? ''}`}>
      {/* lu par les lecteurs d'écran, en une fois */}
      <span className={styles.srOnly}>{segments.map((s) => s.text).join('')}</span>

      <span className={styles.ghost} aria-hidden="true">
        {segments.map((s, i) => (
          <span key={i} className={s.className}>
            {s.text}
          </span>
        ))}
      </span>

      <span className={styles.typed} aria-hidden="true">
        {segments.map(renderSegment)}
      </span>
    </Tag>
  );
}
