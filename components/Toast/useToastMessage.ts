import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_DURATION_MS = 3000;

export function useToastMessage(durationMs = DEFAULT_DURATION_MS) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const defaultDurationRef = useRef(durationMs);
  defaultDurationRef.current = durationMs;

  const clearTimer = () => {
    if (timerRef.current == null) return;
    clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => clearTimer, []);

  const showToast = useCallback((next: string, forMs?: number) => {
    clearTimer();
    setMessage(next);
    timerRef.current = setTimeout(() => {
      setMessage(null);
      timerRef.current = null;
    }, forMs ?? defaultDurationRef.current);
  }, []);

  return { toastMessage: message, showToast };
}
