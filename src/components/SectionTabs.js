import classes from './SectionTabs.module.css';

const TABS = [
  { id: 'experience', label: 'work' },
  { id: 'projects', label: 'projects' },
  { id: 'about', label: 'about' },
  { id: 'contact', label: 'contact' },
];

export default function SectionTabs({ activeSection }) {
  // The hero has no tab, so the first one is highlighted until the visitor scrolls past it.
  const activeId = activeSection === 'top' ? TABS[0].id : activeSection;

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
