import { useEffect, useRef, useState } from 'react';
import { MAILTO, PROFILE } from '@/data/profile';

const COPIED_MS = 1600;

/** Copies the email address and flags it as copied for 1.6s. Opens the mail app if the clipboard can't be used. */
export default function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      window.location.assign(MAILTO);
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MS);
  }

  return { copied, copy };
}
