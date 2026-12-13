import ExternalLink from './ExternalLink';
import classes from './Button.module.css';

/** Renders a link when given an href, otherwise a button. */
export default function Button({ variant = 'primary', external = false, className = '', ...props }) {
  const classNames = `${classes.button} ${classes[variant]} ${className}`.trim();

  if (!props.href) return <button type="button" className={classNames} {...props} />;

  const Link = external ? ExternalLink : 'a';
  return <Link className={classNames} {...props} />;
}
