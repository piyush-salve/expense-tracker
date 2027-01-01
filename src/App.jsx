import { useState } from 'react';
import ChartsPanel from './components/ChartsPanel.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Filters from './components/Filters.jsx';
import Header from './components/Header.jsx';
import Modal from './components/Modal.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import Toast from './components/Toast.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionList from './components/TransactionList.jsx';
import { REMOVE_ANIMATION_MS } from './constants.js';
import useTheme from './hooks/useTheme.js';
import useTransactions from './hooks/useTransactions.js';
import { exportToCSV, formatCurrency } from './utils.js';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    transactions,
    visibleTransactions,
    monthlyChartSource,
    totals,
    monthOptions,
    filters,
    search,
    hasActiveFilters,
    lastDeleted,
    setSearch,
    updateFilter,
    resetFilters,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    undoDelete,
    dismissUndo,
  } = useTransactions();

  // UI-only state: which dialog is open and which row is animating out.
  const [formState, setFormState] = useState(null); // { transaction } | null
  const [pendingDelete, setPendingDelete] = useState(null);
  const [removingId, setRemovingId] = useState(null);

  const openAddForm = () => setFormState({ transaction: null });
  const openEditForm = (transaction) => setFormState({ transaction });
  const closeForm = () => setFormState(null);

  const handleSubmit = (values) => {
    if (formState.transaction) {
      updateTransaction(formState.transaction.id, values);
    } else {
      addTransaction(values);
    }
    closeForm();
  };

  const handleConfirmDelete = () => {
    const transaction = pendingDelete;
    setPendingDelete(null);
    setRemovingId(transaction.id);
    // Let the exit animation play before the row is actually removed.
    setTimeout(() => {
      deleteTransaction(transaction);
      setRemovingId(null);
    }, REMOVE_ANIMATION_MS);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header theme={theme} onToggleTheme={toggleTheme} onAdd={openAddForm} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SummaryCards totals={totals} />

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-3">
            <Filters
              filters={filters}
              monthOptions={monthOptions}
              search={search}
              hasActiveFilters={hasActiveFilters}
              onFilterChange={updateFilter}
              onSearchChange={setSearch}
              onReset={resetFilters}
            />
            <TransactionList
              transactions={visibleTransactions}
              totalCount={transactions.length}
              removingId={removingId}
              onEdit={openEditForm}
              onDelete={setPendingDelete}
              onAdd={openAddForm}
              onClearFilters={resetFilters}
              onExport={() => exportToCSV(visibleTransactions)}
            />
          </div>

          <div className="lg:col-span-2">
            <ChartsPanel
              transactions={visibleTransactions}
              monthlySource={monthlyChartSource}
              isDark={theme === 'dark'}
            />
          </div>
        </div>
      </main>

      <footer className="px-4 pt-2 pb-10 text-center text-xs text-slate-500 dark:text-slate-500">
        Your data never leaves this browser. It is saved in localStorage.
      </footer>

      {formState && (
        <Modal
          title={formState.transaction ? 'Edit transaction' : 'Add transaction'}
          onClose={closeForm}
        >
          <TransactionForm
            transaction={formState.transaction}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete transaction?"
          message={`${pendingDelete.category} · ${formatCurrency(pendingDelete.amount)} on ${pendingDelete.date}. You can undo this right after.`}
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}

      {lastDeleted && (
        <Toast
          key={lastDeleted.id}
          message={`Deleted ${lastDeleted.category} · ${formatCurrency(lastDeleted.amount)}`}
          actionLabel="Undo"
          onAction={undoDelete}
          onClose={dismissUndo}
        />
      )}
    </div>
  );
}
