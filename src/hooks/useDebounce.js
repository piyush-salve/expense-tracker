import { useEffect, useState } from 'react';

/** Returns `value` only after it has stopped changing for `delay` ms. */
export default function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => setDebounced(value), delay);
    // Each new keystroke cancels the previous timer, so only the last one fires.
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debounced;
}
