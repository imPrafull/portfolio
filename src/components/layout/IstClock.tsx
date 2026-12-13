'use client';

import { useSyncExternalStore } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
});

const getTime = () => formatter.format(new Date());

// The page is prerendered, so its HTML can't know the time. Same width, so nothing shifts.
const getServerTime = () => '--:--';

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 30000);
  return () => clearInterval(timer);
}

export default function IstClock() {
  return <time>{useSyncExternalStore(subscribe, getTime, getServerTime)}</time>;
}
