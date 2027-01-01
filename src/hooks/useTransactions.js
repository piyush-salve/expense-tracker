import { useMemo, useState } from 'react';
import { SEARCH_DEBOUNCE_MS, STORAGE_KEYS } from '../constants.js';
import {
  calculateTotals,
  filterTransactions,
  getMonthOptions,
  isValidTransaction,
} from '../utils.js';
import useDebounce from './useDebounce.js';
import useLocalStorage from './useLocalStorage.js';

const INITIAL_FILTERS = { month: 'all', type: 'all', category: 'all' };

// Keep valid items and discard anything malformed.
const sanitizeTransactions = (stored) =>
  Array.isArray(stored) ? stored.filter(isValidTransaction) : [];

/**
 * All transaction state and business logic lives here,
 * so components only receive data and callbacks.
 */
export default function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage(
    STORAGE_KEYS.transactions,
    [],
    sanitizeTransactions,
  );
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [search, setSearch] = useState('');
  const [lastDeleted, setLastDeleted] = useState(null);

  // The input updates instantly; filtering waits until typing pauses.
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);

  const visibleTransactions = useMemo(
    () => filterTransactions(transactions, filters, debouncedSearch),
    [transactions, filters, debouncedSearch],
  );

  // Same filters minus the month, for the "last 6 months" bar chart.
  const monthlyChartSource = useMemo(
    () =>
      filterTransactions(
        transactions,
        { ...filters, month: 'all' },
        debouncedSearch,
      ),
    [transactions, filters, debouncedSearch],
  );

  const totals = useMemo(
    () => calculateTotals(visibleTransactions),
    [visibleTransactions],
  );

  const monthOptions = useMemo(
    () => getMonthOptions(transactions, filters.month),
    [transactions, filters.month],
  );

  const hasActiveFilters =
    search.trim() !== '' ||
    Object.keys(INITIAL_FILTERS).some((key) => filters[key] !== INITIAL_FILTERS[key]);

  const addTransaction = (values) => {
    const transaction = { id: crypto.randomUUID(), ...values };
    setTransactions((previous) => [transaction, ...previous]);
  };

  const updateTransaction = (id, values) => {
    setTransactions((previous) =>
      previous.map((item) => (item.id === id ? { ...item, ...values } : item)),
    );
  };

  const deleteTransaction = (transaction) => {
    setTransactions((previous) =>
      previous.filter((item) => item.id !== transaction.id),
    );
    setLastDeleted(transaction);
  };

  const undoDelete = () => {
    if (!lastDeleted) return;
    setTransactions((previous) => [lastDeleted, ...previous]);
    setLastDeleted(null);
  };

  const dismissUndo = () => setLastDeleted(null);

  const updateFilter = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
      // Category lists differ per type, so a type change resets the category.
      ...(key === 'type' ? { category: 'all' } : {}),
    }));
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSearch('');
  };

  return {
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
  };
}
