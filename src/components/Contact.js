import useCopyEmail from '../hooks/useCopyEmail';
import { MAILTO, PROFILE, TEL } from '../data/profile';
import Button from './Button';
import ExternalLink from './ExternalLink';
import classes from './Contact.module.css';

export default function Contact() {
  const { copied, copy } = useCopyEmail();

  return (
    <section id="contact" className={classes.section}>
      <div className={classes.card}>
        <div className={classes.text}>
          <h2>{PROFILE.contactTitle}</h2>
          <p className="only-desktop">{PROFILE.contactLine}</p>
        </div>
        <div className={`${classes.actions} only-desktop`}>
          <Button variant="ghost" className={classes.copy} onClick={copy}>
            {PROFILE.email}
            <span className={classes.status}>{copied ? 'Copied' : 'Copy'}</span>
          </Button>
          <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
          <Button href={MAILTO}>Send email</Button>
        </div>
        <div className={`${classes.links} only-mobile`}>
          <a href={TEL}>{PROFILE.phone}</a>
          <ExternalLink href={PROFILE.github}>GitHub ↗</ExternalLink>
          <ExternalLink href={PROFILE.linkedin}>LinkedIn ↗</ExternalLink>
        </div>
      </div>
      <p className={`${classes.copyright} only-mobile`}>© {new Date().getFullYear()} {PROFILE.name}</p>
    </section>
  );
}
