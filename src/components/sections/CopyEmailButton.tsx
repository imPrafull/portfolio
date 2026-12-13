'use client';

import Button from '@/components/ui/Button';
import { PROFILE } from '@/data/profile';
import useCopyEmail from '@/hooks/useCopyEmail';
import classes from './CopyEmailButton.module.css';

export default function CopyEmailButton() {
  const { copied, copy } = useCopyEmail();

  return (
    <>
      <Button variant="ghost" className={classes.copy} onClick={copy}>
        {PROFILE.email}
        <span className={classes.status}>{copied ? 'Copied' : 'Copy'}</span>
      </Button>
      <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </>
  );
}
