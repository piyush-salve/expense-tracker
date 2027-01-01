import { useMemo } from 'react';
import { formatCurrency, formatDateHeading, groupByDate } from '../utils.js';
import EmptyState from './EmptyState.jsx';
import { DownloadIcon } from './Icons.jsx';
import TransactionItem from './TransactionItem.jsx';

export default function TransactionList({
  transactions,
  totalCount,
  removingId,
  onEdit,
  onDelete,
  onAdd,
  onClearFilters,
  onExport,
}) {
  const groups = useMemo(() => groupByDate(transactions), [transactions]);

  const renderBody = () => {
    if (totalCount === 0) {
      return (
        <EmptyState
          icon="🧾"
          title="No transactions yet"
          description="Add your first income or expense to start tracking your money."
          action={{ label: 'Add transaction', onClick: onAdd }}
        />
      );
    }

    if (transactions.length === 0) {
      return (
        <EmptyState
          icon="🔍"
          title="No matching transactions"
          description="Nothing matches your search or filters. Try changing or clearing them."
          action={{ label: 'Clear filters', onClick: onClearFilters }}
        />
      );
    }

    return groups.map((group) => (
      <div key={group.date}>
        <div className="flex items-center justify-between gap-3 bg-slate-50 px-4 py-2 sm:px-5 dark:bg-slate-800/50">
          <h3 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            {formatDateHeading(group.date)}
          </h3>
          <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            {group.net > 0 ? '+' : ''}
            {formatCurrency(group.net)}
          </span>
        </div>
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {group.items.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              isRemoving={transaction.id === removingId}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      </div>
    ));
  };

  return (
    <section
      aria-labelledby="transactions-heading"
      className="card animate-fade-up overflow-hidden"
      style={{ animationDelay: '260ms' }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-slate-800">
        <div>
          <h2 id="transactions-heading" className="text-base font-semibold">
            Transactions
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Showing {transactions.length} of {totalCount}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExport}
          disabled={transactions.length === 0}
        >
          <DownloadIcon className="h-4 w-4" />
          <span>
            Export<span className="hidden sm:inline"> CSV</span>
          </span>
        </button>
      </div>
      {renderBody()}
    </section>
  );
}
