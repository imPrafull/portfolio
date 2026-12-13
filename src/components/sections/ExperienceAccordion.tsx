'use client';

import { useState } from 'react';
import { EXPERIENCES } from '@/data/experiences';
import classes from './ExperienceAccordion.module.css';

const MAX_MOBILE_STACK = 6;

export default function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
