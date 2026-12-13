import type { ComponentProps } from 'react';
import ExternalLink from './ExternalLink';
import classes from './Button.module.css';

interface BaseProps {
  variant?: 'primary' | 'ghost';
}

type LinkProps = BaseProps & ComponentProps<'a'> & { href: string; external?: boolean };
type NativeButtonProps = BaseProps & ComponentProps<'button'> & { href?: undefined };

/** Renders a link when given an href, otherwise a button. */
export default function Button({ variant = 'primary', className = '', ...props }: LinkProps | NativeButtonProps) {
  const classNames = `${classes.button} ${classes[variant]} ${className}`.trim();

  if (props.href === undefined) return <button type="button" className={classNames} {...props} />;

  const { external = false, ...linkProps } = props;
  const Link = external ? ExternalLink : 'a';
  return <Link className={classNames} {...linkProps} />;
}
