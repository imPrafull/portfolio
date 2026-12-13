'use client';

import useActiveSection, { type SectionId } from '@/hooks/useActiveSection';
import classes from './SectionTabs.module.css';

const TABS: { id: SectionId; label: string }[] = [
  { id: 'experience', label: 'work' },
  { id: 'projects', label: 'projects' },
  { id: 'about', label: 'about' },
  { id: 'contact', label: 'contact' },
];

export default function SectionTabs() {
  const activeSection = useActiveSection();
  // The hero has no tab, so the first one is highlighted until the visitor scrolls past it.
  const activeId = activeSection === 'top' ? 'experience' : activeSection;

  return (
    <nav className={`${classes.tabs} only-mobile`} aria-label="Sections">
      <ul>
        {TABS.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={activeId === id ? 'location' : undefined}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
