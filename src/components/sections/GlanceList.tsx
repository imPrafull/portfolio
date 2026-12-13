import { PROFILE } from '@/data/profile';
import ResponsiveText from '@/components/ui/ResponsiveText';
import classes from './GlanceList.module.css';

export default function GlanceList({ className = '' }: { className?: string }) {
  return (
    <dl className={`${classes.list} ${className}`.trim()}>
      {PROFILE.glance.map((item) => (
        <div key={item.k} className={classes.item}>
          <dt>{item.k}</dt>
          <dd className={classes.value}>
            <ResponsiveText desktop={item.v} mobile={item.vMobile} />
          </dd>
          <dd className={classes.sub}>
            <ResponsiveText desktop={item.sub} mobile={item.subMobile} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
