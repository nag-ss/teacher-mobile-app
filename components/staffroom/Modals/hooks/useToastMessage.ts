import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_DURATION_MS = 3000;

export function useToastMessage(durationMs = DEFAULT_DURATION_MS) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timerRef.current == null) return;
    clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => clearTimer, []);

  const showToast = useCallback(
    (next: string) => {
      clearTimer();
      setMessage(next);
      timerRef.current = setTimeout(() => {
        setMessage(null);
        timerRef.current = null;
      }, durationMs);
    },
    [durationMs],
  );

  return { toastMessage: message, showToast };
}
