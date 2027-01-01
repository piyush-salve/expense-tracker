import { MoonIcon, PlusIcon, SunIcon } from './Icons.jsx';

export default function Header({ theme, onToggleTheme, onAdd }) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-600 text-lg font-bold text-white"
          >
            ₹
          </span>
          <h1 className="text-lg font-bold tracking-tight sm:text-xl">
            Expense Tracker
          </h1>
        </div>

        <nav aria-label="Primary actions" className="flex items-center gap-2">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button type="button" className="btn btn-primary" onClick={onAdd}>
            <PlusIcon className="h-4 w-4" />
            <span>
              Add<span className="hidden sm:inline"> transaction</span>
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
