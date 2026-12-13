import { useState } from 'react';
import { EXPERIENCES } from '../data/experiences';
import { PROFILE } from '../data/profile';
import ExternalLink from './ExternalLink';
import SectionHeader from './SectionHeader';
import TechTag from './TechTag';
import classes from './Experience.module.css';

const MAX_MOBILE_STACK = 6;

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

function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <ol className={`${classes.accordion} only-mobile`}>
      {EXPERIENCES.map((job, index) => {
        const isOpen = openIndex === index;
        const buttonId = `experience-button-${index}`;
        const panelId = `experience-panel-${index}`;

        return (
          <li key={job.company}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className={classes.summary}>
                  <span className={classes.summaryCompany}>{job.company}</span>
                  <span className={classes.summaryRole}>{job.roleMobile ?? job.role} · {job.short}</span>
                </span>
                <span className={classes.sign} aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            <div id={panelId} className={classes.panel} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p>{job.descriptionMobile}</p>
              <p className={classes.stackLine}>{job.stack.slice(0, MAX_MOBILE_STACK).join(' · ')}</p>
            </div>
          </li>
        );
      })}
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
