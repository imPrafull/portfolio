import { PROFILE } from '../data/profile';
import { MORE_PROJECTS, PROJECTS } from '../data/projects';
import ExternalLink from './ExternalLink';
import ResponsiveText from './ResponsiveText';
import SectionHeader from './SectionHeader';
import TechTag from './TechTag';
import classes from './Projects.module.css';

function FeaturedProject({ project }) {
  return (
    <article className={classes.card}>
      <div className={classes.image}>
        <img src={project.img} alt={project.alt} loading="lazy" />
      </div>
      <div className={classes.body}>
        <div className={`${classes.meta} only-desktop`}>
          <ul className={classes.tags}>
            {project.stack.map((name) => (
              <li key={name}><TechTag name={name} showColor /></li>
            ))}
          </ul>
          <span className={classes.live}>LIVE</span>
        </div>
        <p className={`${classes.stackLine} only-mobile`}>{project.stack.join(' · ')}</p>
        <h3>{project.name}</h3>
        <p className={classes.description}>
          <ResponsiveText desktop={project.description} mobile={project.short} />
        </p>
        <div className={classes.links}>
          <ExternalLink href={project.demoLink}>Live demo ↗</ExternalLink>
          <ExternalLink href={project.githubLink}>Source ↗</ExternalLink>
        </div>
      </div>
    </article>
  );
}

function Experiment({ project }) {
  return (
    <ExternalLink href={project.demoLink} className={classes.experiment}>
      <img src={project.img} alt="" loading="lazy" />
      <span className={classes.experimentText}>
        <span className={classes.experimentName}>{project.name}</span>
        <span className={`${classes.experimentDescription} only-desktop`}>{project.description}</span>
      </span>
      <span className={classes.arrow}>↗</span>
    </ExternalLink>
  );
}

export default function Projects() {
  return (
    <section id="projects" className={classes.section}>
      <div className={classes.header}>
        <SectionHeader title="Things I've built">
          <ExternalLink href={PROFILE.github} className="only-desktop">All on GitHub →</ExternalLink>
          <span className={`${classes.hint} only-mobile`}>swipe →</span>
        </SectionHeader>
      </div>
      <div className={classes.featured}>
        {PROJECTS.map((project) => (
          <FeaturedProject key={project.name} project={project} />
        ))}
      </div>
      <div className={classes.more}>
        <h3>{'// smaller experiments'}</h3>
        <ul>
          {MORE_PROJECTS.map((project) => (
            <li key={project.name}><Experiment project={project} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
