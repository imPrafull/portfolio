import { MAILTO, PROFILE, TEL } from '@/data/profile';
import Button from '@/components/ui/Button';
import ExternalLink from '@/components/ui/ExternalLink';
import CopyEmailButton from './CopyEmailButton';
import classes from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={classes.section}>
      <div className={classes.card}>
        <div className={classes.text}>
          <h2>{PROFILE.contactTitle}</h2>
          <p className="only-desktop">{PROFILE.contactLine}</p>
        </div>
        <div className={`${classes.actions} only-desktop`}>
          <CopyEmailButton />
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
