import { PROFILE } from '@/data/profile';
import IstClock from './IstClock';
import PrimaryNav from './PrimaryNav';
import ThemeToggle from './ThemeToggle';
import classes from './SiteHeader.module.css';

export default function SiteHeader() {
  return (
    <header className={classes.header}>
      <div className={classes.row}>
        <a href="#top" className={classes.logo}>{PROFILE.name.toLowerCase()}</a>
        <div className={classes.tools}>
          <span className={classes.clock}>
            <span className={classes.dot} aria-hidden="true" />
            <span>
              <span className={classes.city}>Mumbai · </span>
              <IstClock /> IST
            </span>
          </span>
          <span className={classes.divider} aria-hidden="true" />
          <PrimaryNav />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
