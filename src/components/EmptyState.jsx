export default function EmptyState({ icon, title, description, action, compact = false }) {
  return (
    <div
      className={`flex h-full flex-col items-center justify-center text-center ${
        compact ? 'px-4 py-6' : 'px-6 py-14'
      }`}
    >
      <span
        aria-hidden="true"
        className={`mb-3 flex items-center justify-center rounded-full bg-accent-50 dark:bg-slate-800 ${
          compact ? 'h-12 w-12 text-2xl' : 'h-16 w-16 text-3xl'
        }`}
      >
        {icon}
      </span>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>
      {action && (
        <button type="button" className="btn btn-primary mt-4" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
