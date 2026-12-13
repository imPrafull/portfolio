import { PROFILE } from '../data/profile';
import { SKILL_GROUPS } from '../data/skills';
import classes from './AboutToolbox.module.css';

export default function AboutToolbox() {
  return (
    <section id="about" className={classes.section}>
      <div className={classes.column}>
        <h2>About</h2>
        {PROFILE.about.map((paragraph) => (
          <p key={paragraph} className="only-desktop">{paragraph}</p>
        ))}
        <p className="only-mobile">{PROFILE.aboutMobile}</p>
      </div>
      <div className={classes.column}>
        <h2 className={classes.toolboxTitle}>Toolbox</h2>
        <dl>
          {SKILL_GROUPS.map(({ label, items }) => (
            <div key={label} className={classes.group}>
              <dt>{label}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
