'use client';

import useActiveSection, { type SectionId } from '@/hooks/useActiveSection';
import classes from './PrimaryNav.module.css';

const LINKS: { id: SectionId; label: string }[] = [
  { id: 'top', label: 'home' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'about', label: 'about' },
  { id: 'contact', label: 'contact' },
];

export default function PrimaryNav() {
  const activeSection = useActiveSection();

  return (
    <nav className={classes.nav} aria-label="Primary">
      {LINKS.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
