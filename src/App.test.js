import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

// jsdom doesn't apply media queries, so the desktop and mobile variants are both in the tree.

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

afterEach(() => {
  delete navigator.clipboard;
});

test('introduces Prafull in the main heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hello, I'm Prafull Sakpal.");
});

test('opens one experience at a time, starting with the first', () => {
  render(<App />);
  const first = screen.getByRole('button', { name: /I2E Consulting/ });
  const second = screen.getByRole('button', { name: /Bitkraft Technologies/ });
  expect(first).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(second);
  expect(first).toHaveAttribute('aria-expanded', 'false');
  expect(second).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(second);
  expect(second).toHaveAttribute('aria-expanded', 'false');
});

test('saves the theme only when the visitor toggles it', () => {
  const { unmount } = render(<App />);
  expect(document.documentElement.dataset.theme).toBe('light');
  expect(localStorage.getItem('theme')).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: 'Toggle colour theme' }));
  expect(document.documentElement.dataset.theme).toBe('dark');

  unmount();
  render(<App />);
  expect(document.documentElement.dataset.theme).toBe('dark');
});

test('copies the email address and announces it', async () => {
  let copiedText;
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: async (text) => { copiedText = text; } },
  });
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));

  await waitFor(() => expect(screen.getByRole('button', { name: 'Copied to clipboard' })).toBeInTheDocument());
  expect(copiedText).toBe('prafullsakpal158@gmail.com');
});
