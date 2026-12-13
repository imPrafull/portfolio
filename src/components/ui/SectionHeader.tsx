import type { ReactNode } from 'react';
import classes from './SectionHeader.module.css';

interface SectionHeaderProps {
  title: string;
  children?: ReactNode;
}

/** Section title with an optional link or hint on the right. */
export default function SectionHeader({ title, children }: SectionHeaderProps) {
  return (
    <div className={classes.header}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
