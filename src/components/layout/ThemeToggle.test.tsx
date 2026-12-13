import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import ThemeToggle from './ThemeToggle';

const root = document.documentElement;
let osIsDark: boolean;
let notifyOsChange: () => void;

beforeEach(() => {
  osIsDark = false;
  localStorage.clear();
  delete root.dataset.theme;
  vi.stubGlobal('matchMedia', () => ({
    get matches() {
      return osIsDark;
    },
    addEventListener: (_: string, listener: () => void) => {
      notifyOsChange = listener;
    },
    removeEventListener() {},
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function changeOsTheme(dark: boolean) {
  osIsDark = dark;
  act(() => notifyOsChange());
}

test('follows the OS until the visitor picks a theme', async () => {
  render(<ThemeToggle />);
  expect(root.dataset.theme).toBe('light');

  changeOsTheme(true);
  expect(root.dataset.theme).toBe('dark');
  expect(localStorage.getItem('theme')).toBeNull();

  await userEvent.click(screen.getByRole('button', { name: 'Toggle colour theme' }));
  expect(root.dataset.theme).toBe('light');

  changeOsTheme(true);
  expect(root.dataset.theme).toBe('light');
});

test('restores the saved theme', () => {
  localStorage.setItem('theme', 'dark');
  render(<ThemeToggle />);
  expect(root.dataset.theme).toBe('dark');
});
