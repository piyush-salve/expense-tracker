import { getCategoryMeta } from '../constants.js';
import { formatCurrency } from '../utils.js';
import { PencilIcon, TrashIcon } from './Icons.jsx';

export default function TransactionItem({ transaction, isRemoving, onEdit, onDelete }) {
  const { type, category, note, amount } = transaction;
  const { icon, color } = getCategoryMeta(category);
  const isIncome = type === 'income';
  const formattedAmount = formatCurrency(amount);
  const description = `${category} ${type} of ${formattedAmount}`;

  return (
    <li
      className={`flex animate-fade-up items-center gap-3 px-4 py-3 transition duration-200 sm:px-5 ${
        isRemoving ? 'pointer-events-none translate-x-4 animate-none opacity-0' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg"
        // "1f" appends ~12% alpha to the hex colour for a soft tinted background.
        style={{ backgroundColor: `${color}1f` }}
      >
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{category}</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
          {note || 'No note'}
        </p>
      </div>

      <p
        className={`shrink-0 text-sm font-semibold tabular-nums ${
          isIncome
            ? 'text-emerald-600 dark:text-emerald-400'
            : 'text-rose-600 dark:text-rose-400'
        }`}
      >
        {isIncome ? '+' : '−'}
        {formattedAmount}
      </p>

      <div className="flex shrink-0">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onEdit(transaction)}
          aria-label={`Edit ${description}`}
        >
          <PencilIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="icon-btn hover:!text-rose-600"
          onClick={() => onDelete(transaction)}
          aria-label={`Delete ${description}`}
        >
          <TrashIcon className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}
