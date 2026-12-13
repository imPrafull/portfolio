import useIstClock from '../hooks/useIstClock';
import useTheme from '../hooks/useTheme';
import classes from './SiteHeader.module.css';

const LINKS = [
  { id: 'top', label: 'home' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'about', label: 'about' },
  { id: 'contact', label: 'contact' },
];

export default function SiteHeader({ activeSection }) {
  const time = useIstClock();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={classes.header}>
      <div className={classes.row}>
        <a href="#top" className={classes.logo}>prafull.dev</a>
        <div className={classes.tools}>
          <span className={classes.clock}>
            <span className={classes.dot} aria-hidden="true" />
            <span>
              <span className={classes.city}>Mumbai · </span>
              <time>{time}</time> IST
            </span>
          </span>
          <span className={classes.divider} aria-hidden="true" />
          <nav className={classes.nav} aria-label="Primary">
            {LINKS.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <button type="button" className={classes.toggle} onClick={toggleTheme} aria-label="Toggle colour theme">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {theme === 'dark' ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
