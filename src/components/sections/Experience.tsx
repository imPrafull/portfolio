import { EXPERIENCES } from '@/data/experiences';
import { PROFILE } from '@/data/profile';
import ExternalLink from '@/components/ui/ExternalLink';
import SectionHeader from '@/components/ui/SectionHeader';
import TechTag from '@/components/ui/TechTag';
import ExperienceAccordion from './ExperienceAccordion';
import classes from './Experience.module.css';

function ExperienceRows() {
  return (
    <ol className="only-desktop">
      {EXPERIENCES.map((job) => (
        <li key={job.company} className={classes.row}>
          <p className={classes.time}>{job.time}</p>
          <div className={classes.details}>
            <div className={classes.title}>
              <h3>{job.role}</h3>
              <span className={classes.company}>@ {job.company}</span>
            </div>
            <p className={classes.description}>{job.description}</p>
            <ul className={classes.stack}>
              {job.stack.map((name) => (
                <li key={name}><TechTag name={name} /></li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <section id="experience" className={classes.section}>
      <SectionHeader title="Experience">
        <ExternalLink href={PROFILE.resume} className="only-desktop">Full résumé (PDF) ↓</ExternalLink>
      </SectionHeader>
      <ExperienceRows />
      <ExperienceAccordion />
    </section>
  );
}
