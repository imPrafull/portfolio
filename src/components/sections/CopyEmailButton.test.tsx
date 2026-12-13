import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { MAILTO, PROFILE } from '@/data/profile';
import CopyEmailButton from './CopyEmailButton';

const writeText = vi.fn();
const assign = vi.fn();

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  vi.stubGlobal('location', { assign });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

async function clickCopy() {
  render(<CopyEmailButton />);
  await act(async () => fireEvent.click(screen.getByRole('button')));
}

test('copies the email address and shows it for 1.6 seconds', async () => {
  writeText.mockResolvedValue(undefined);
  await clickCopy();

  expect(writeText).toHaveBeenCalledWith(PROFILE.email);
  expect(screen.getByRole('button')).toHaveTextContent('Copied');

  act(() => vi.advanceTimersByTime(1600));
  expect(screen.getByRole('button')).not.toHaveTextContent('Copied');
});

test('opens the mail app when the clipboard is blocked', async () => {
  writeText.mockRejectedValue(new Error('blocked'));
  await clickCopy();

  expect(assign).toHaveBeenCalledWith(MAILTO);
  expect(screen.getByRole('button')).not.toHaveTextContent('Copied');
});
