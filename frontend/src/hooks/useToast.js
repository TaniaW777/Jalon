import { useState, useRef, useEffect, useCallback } from 'react';

export function useToast(durationMs = 2600) {
  const [toast, setToast] = useState('');
  const timerRef = useRef(null);

  const notify = useCallback(
    (msg) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setToast(msg);
      timerRef.current = setTimeout(() => {
        setToast('');
        timerRef.current = null;
      }, durationMs);
    },
    [durationMs]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { toast, notify };
}
