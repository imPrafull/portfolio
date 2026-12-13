import Image from 'next/image';
import { PROFILE } from '@/data/profile';
import profileImg from '@/assets/profile-pic.jpg';
import Button from '@/components/ui/Button';
import GlanceList from './GlanceList';
import ResponsiveText from '@/components/ui/ResponsiveText';
import classes from './Hero.module.css';

const CITY = PROFILE.location.split(',')[0];

export default function Hero() {
  return (
    <section id="top" className={classes.hero}>
      <div className={classes.identity}>
        <Image src={profileImg} alt={`Portrait of ${PROFILE.name}`} sizes="52px" loading="eager" />
        <p>
          {PROFILE.title}
          <br />
          {PROFILE.experience} · <ResponsiveText desktop={PROFILE.location} mobile={CITY} />
        </p>
      </div>
      <h1>
        Hello, I&apos;m <br className="only-mobile" />
        <span className={classes.name}>{PROFILE.name}</span>.
      </h1>
      <div className={classes.columns}>
        <p className={classes.intro}>
          <ResponsiveText desktop={PROFILE.intro} mobile={PROFILE.introMobile} />
        </p>
        <div className={classes.actions}>
          <Button href={PROFILE.resume} external>
            <ResponsiveText desktop="View résumé" mobile="Résumé →" />
            <svg
              className="only-desktop"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Button>
          <Button href="#contact" variant="ghost">Get in touch</Button>
        </div>
        <GlanceList className={classes.glance} />
      </div>
    </section>
  );
}
