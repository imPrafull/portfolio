import { act, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import IstClock from './IstClock';

beforeEach(() => {
  vi.useFakeTimers({ now: new Date('2026-01-01T10:00:00Z') });
});

afterEach(() => {
  vi.useRealTimers();
});

test('shows the time in Mumbai and keeps it current', () => {
  render(<IstClock />);
  expect(screen.getByText('15:30')).toBeInTheDocument();

  act(() => vi.advanceTimersByTime(60000));
  expect(screen.getByText('15:31')).toBeInTheDocument();
});

test('prerenders a placeholder instead of the build time', () => {
  expect(renderToString(<IstClock />)).toBe('<time>--:--</time>');
});
