import styles from './Button.module.css';

/** Bouton pilule vert ("Contact me"). Rendu en <a> si href est fourni. */
export default function Button({ href, children, className = '', ...props }) {
  const classes = `${styles.button} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
