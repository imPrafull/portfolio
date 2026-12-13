import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
});

export default function useIstClock() {
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setTime(formatter.format(new Date())), 30000);
    return () => clearInterval(timer);
  }, []);

  return time;
}
