import classes from './SectionHeader.module.css';

/** Section title with an optional link or hint on the right. */
export default function SectionHeader({ title, children }) {
  return (
    <div className={classes.header}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
