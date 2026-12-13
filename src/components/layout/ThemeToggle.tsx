'use client';

import { useLayoutEffect } from 'react';
import { syncTheme, toggleTheme } from '@/lib/theme';
import classes from './ThemeToggle.module.css';

export default function ThemeToggle() {
  useLayoutEffect(syncTheme, []);

  return (
    <button type="button" className={classes.toggle} onClick={toggleTheme} aria-label="Toggle colour theme">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* CSS shows one of these based on data-theme, because the server doesn't know the theme. */}
        <path className={classes.moon} d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        <g className={classes.sun}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
