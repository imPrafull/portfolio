import Image from 'next/image';
import { PROFILE } from '@/data/profile';
import { MORE_PROJECTS, PROJECTS, type ExperimentProject, type FeaturedProject } from '@/data/projects';
import ExternalLink from '@/components/ui/ExternalLink';
import ResponsiveText from '@/components/ui/ResponsiveText';
import SectionHeader from '@/components/ui/SectionHeader';
import TechTag from '@/components/ui/TechTag';
import classes from './Projects.module.css';

function FeaturedCard({ project }: { project: FeaturedProject }) {
  return (
    <article className={classes.card}>
      <div className={classes.image}>
        <Image src={project.img} alt={project.alt} sizes="(max-width: 640px) 300px, 240px" />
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

function ExperimentLink({ project }: { project: ExperimentProject }) {
  return (
    <ExternalLink href={project.demoLink} className={classes.experiment}>
      <Image src={project.img} alt="" sizes="(max-width: 640px) 50vw, 56px" />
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
          <FeaturedCard key={project.name} project={project} />
        ))}
      </div>
      <div className={classes.more}>
        <h3>{'// smaller experiments'}</h3>
        <ul>
          {MORE_PROJECTS.map((project) => (
            <li key={project.name}><ExperimentLink project={project} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
