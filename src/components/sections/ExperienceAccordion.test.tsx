import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import ExperienceAccordion from './ExperienceAccordion';

test('opens one experience at a time, starting with the first', async () => {
  const user = userEvent.setup();
  render(<ExperienceAccordion />);
  const first = screen.getByRole('button', { name: /I2E Consulting/ });
  const second = screen.getByRole('button', { name: /Bitkraft Technologies/ });
  expect(first).toHaveAttribute('aria-expanded', 'true');

  await user.click(second);
  expect(first).toHaveAttribute('aria-expanded', 'false');
  expect(second).toHaveAttribute('aria-expanded', 'true');

  await user.click(second);
  expect(second).toHaveAttribute('aria-expanded', 'false');
});
