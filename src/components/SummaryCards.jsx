import { formatCurrency } from '../utils.js';
import { ArrowDownIcon, ArrowUpIcon, WalletIcon } from './Icons.jsx';

const getBalanceColor = (balance) => {
  if (balance > 0) return 'text-emerald-600 dark:text-emerald-400';
  if (balance < 0) return 'text-rose-600 dark:text-rose-400';
  return 'text-slate-900 dark:text-slate-100';
};

function SummaryCard({ label, value, valueClass, icon, iconClass, delay, className = '' }) {
  return (
    <article
      className={`card animate-fade-up p-4 sm:p-5 ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {label}
        </h3>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconClass}`}
        >
          {icon}
        </span>
      </div>
      <p
        className={`mt-2 text-xl font-bold tracking-tight break-words tabular-nums sm:text-2xl ${valueClass}`}
      >
        {value}
      </p>
    </article>
  );
}

export default function SummaryCards({ totals }) {
  const { income, expense, balance } = totals;

  return (
    <section aria-label="Summary" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      <SummaryCard
        label="Total Income"
        value={formatCurrency(income)}
        valueClass="text-slate-900 dark:text-slate-100"
        icon={<ArrowUpIcon />}
        iconClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
        delay={0}
      />
      <SummaryCard
        label="Total Expense"
        value={formatCurrency(expense)}
        valueClass="text-slate-900 dark:text-slate-100"
        icon={<ArrowDownIcon />}
        iconClass="bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400"
        delay={70}
      />
      <SummaryCard
        label="Net Balance"
        value={formatCurrency(balance)}
        valueClass={getBalanceColor(balance)}
        icon={<WalletIcon />}
        iconClass="bg-accent-100 text-accent-600 dark:bg-accent-500/15 dark:text-accent-500"
        delay={140}
        className="col-span-2 sm:col-span-1"
      />
    </section>
  );
}
