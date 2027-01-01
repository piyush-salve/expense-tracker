import { useEffect, useRef } from 'react';
import { TOAST_DURATION_MS } from '../constants.js';
import { CloseIcon } from './Icons.jsx';

/**
 * Bottom toast with an optional action (Undo) that hides itself after `duration` ms.
 * The parent should pass a `key` so every new toast restarts the timer.
 */
export default function Toast({
  message,
  actionLabel,
  onAction,
  onClose,
  duration = TOAST_DURATION_MS,
}) {
  // Read the latest onClose from a ref so parent re-renders don't reset the timer.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const timerId = setTimeout(() => onCloseRef.current(), duration);
    return () => clearTimeout(timerId);
  }, [duration]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-toast-in overflow-hidden rounded-xl bg-slate-900 text-white shadow-lg dark:bg-slate-100 dark:text-slate-900"
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <p className="min-w-0 flex-1 truncate text-sm">{message}</p>
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            className="rounded-md px-2 py-1 text-sm font-semibold text-indigo-300 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-none dark:text-accent-600 dark:hover:bg-slate-900/10"
          >
            {actionLabel}
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="rounded-md p-1 opacity-70 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-none"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
      {/* Countdown bar mirroring the auto-hide timer. */}
      <div
        aria-hidden="true"
        className="h-1 origin-left animate-shrink bg-accent-500"
        style={{ animationDuration: `${duration}ms` }}
      />
    </div>
  );
}
