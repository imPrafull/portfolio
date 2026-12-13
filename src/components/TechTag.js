import classes from './TechTag.module.css';

const TECH_COLORS = {
  Angular: '#C3002F',
  Ionic: '#3880FF',
  React: '#0A7EA4',
  'Node.js': '#3C873A',
  MongoDB: '#13AA52',
  Svelte: '#FF3E00',
  'HTML/CSS': '#E34F26',
};

export default function TechTag({ name, showColor = false }) {
  return (
    <span className={classes.tag}>
      {showColor && (
        <span className={classes.color} style={{ background: TECH_COLORS[name] }} aria-hidden="true" />
      )}
      {name}
    </span>
  );
}
