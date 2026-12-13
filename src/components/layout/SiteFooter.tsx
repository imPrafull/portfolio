import { PROFILE, TEL } from '@/data/profile';
import ExternalLink from '@/components/ui/ExternalLink';
import classes from './SiteFooter.module.css';

/** Desktop and tablet only: on mobile, the contact section closes the page. */
export default function SiteFooter() {
  return (
    <footer className={`${classes.footer} only-desktop`}>
      <div className={classes.row}>
        <span>© {new Date().getFullYear()} {PROFILE.name} - built by me.</span>
        <div className={classes.links}>
          <ExternalLink href={PROFILE.github}>GitHub</ExternalLink>
          <ExternalLink href={PROFILE.linkedin}>LinkedIn</ExternalLink>
          <a href={TEL}>{PROFILE.phone}</a>
          <a href="#top">Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
