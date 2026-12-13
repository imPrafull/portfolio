import { useCallback, useEffect, useRef, useState } from 'react';

const COPIED_MS = 1600;

/** Copies text and flags it as copied for 1.6s. Calls onUnavailable if the clipboard can't be used. */
export default function useCopy(text, onUnavailable) {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      onUnavailable();
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MS);
  }, [text, onUnavailable]);

  return { copied, copy };
}
