'use client';

import useCopyEmail from '@/hooks/useCopyEmail';
import { MAILTO } from '@/data/profile';
import classes from './MobileActionBar.module.css';

export default function MobileActionBar() {
  const { copied, copy } = useCopyEmail();

  return (
    <div className={`${classes.bar} only-mobile`}>
      <button type="button" className={classes.copy} onClick={copy}>
        {copied ? 'Copied to clipboard' : 'Copy email'}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
      <a href={MAILTO} className={classes.email}>Email me</a>
    </div>
  );
}
