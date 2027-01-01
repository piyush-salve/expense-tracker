import {
  CHART_MONTHS,
  MAX_AMOUNT,
  TRANSACTION_TYPES,
  getCategoryMeta,
} from './constants.js';

/* ---------- Currency ---------- */

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

const compactCurrencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  maximumFractionDigits: 1,
});

export const formatCurrency = (value) => currencyFormatter.format(value);

// Short form (₹1.2K) for tight spaces such as chart axes.
export const formatCompactCurrency = (value) =>
  compactCurrencyFormatter.format(value);

// Avoids floating-point noise such as 0.1 + 0.2 = 0.30000000000000004.
const roundToCents = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

/* ---------- Dates ---------- */
// Dates are stored as "yyyy-mm-dd" strings. They are built from local date
// parts, because toISOString() converts to UTC and can shift the day.

const pad = (number) => String(number).padStart(2, '0');

const toISODate = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const parseISODate = (iso) => {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export const getTodayISO = () => toISODate(new Date());

export const formatMonthLabel = (monthKey) =>
  parseISODate(`${monthKey}-01`).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

const formatShortDate = (iso) =>
  parseISODate(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: '2-digit',
  });

export function formatDateHeading(iso) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const label = parseISODate(iso).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  if (iso === getTodayISO()) return `Today · ${label}`;
  if (iso === toISODate(yesterday)) return `Yesterday · ${label}`;
  return label;
}

/* ---------- Validation ---------- */

// Guards against corrupted or hand-edited localStorage data.
export function isValidTransaction(item) {
  return (
    typeof item === 'object' &&
    item !== null &&
    typeof item.id === 'string' &&
    Number.isFinite(item.amount) &&
    item.amount > 0 &&
    TRANSACTION_TYPES.includes(item.type) &&
    typeof item.category === 'string' &&
    item.category !== '' &&
    /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
    typeof item.note === 'string'
  );
}

// Digits with an optional decimal part of at most 2 places (".5" and "5." are fine).
const AMOUNT_PATTERN = /^(\d+(\.\d{0,2})?|\.\d{1,2})$/;

// Returns an object of error messages keyed by field. Empty object = valid.
export function validateTransactionForm({ amount, category, date }) {
  const errors = {};
  const trimmedAmount = amount.trim();

  if (!trimmedAmount) {
    errors.amount = 'Enter an amount.';
  } else if (!AMOUNT_PATTERN.test(trimmedAmount)) {
    errors.amount = 'Use numbers only, with up to 2 decimal places.';
  } else if (Number(trimmedAmount) <= 0) {
    errors.amount = 'Amount must be greater than 0.';
  } else if (Number(trimmedAmount) > MAX_AMOUNT) {
    errors.amount = 'Amount is too large.';
  }

  if (!category) errors.category = 'Choose a category.';

  if (!date) {
    errors.date = 'Pick a date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = 'Enter a valid date.';
  }

  return errors;
}

/* ---------- Filtering and grouping ---------- */

export function filterTransactions(transactions, filters, search = '') {
  const { month, type, category } = filters;
  const query = search.trim().toLowerCase();

  return transactions.filter(
    (item) =>
      (month === 'all' || item.date.startsWith(month)) &&
      (type === 'all' || item.type === type) &&
      (category === 'all' || item.category === category) &&
      (!query ||
        item.note.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)),
  );
}

// Unique "yyyy-mm" values, newest first. The selected month is always kept so
// the dropdown never shows a blank value after its last transaction is deleted.
export function getMonthOptions(transactions, selectedMonth = 'all') {
  const keys = new Set(transactions.map((item) => item.date.slice(0, 7)));
  if (selectedMonth !== 'all') keys.add(selectedMonth);

  return [...keys]
    .sort()
    .reverse()
    .map((key) => ({ value: key, label: formatMonthLabel(key) }));
}

export function calculateTotals(transactions) {
  let income = 0;
  let expense = 0;

  for (const item of transactions) {
    if (item.type === 'income') income += item.amount;
    else expense += item.amount;
  }

  return {
    income: roundToCents(income),
    expense: roundToCents(expense),
    balance: roundToCents(income - expense),
  };
}

// Returns [{ date, items, net }], newest date first. Items on the same day keep
// their original order (the sort is stable), so the latest added stays on top.
export function groupByDate(transactions) {
  const groups = new Map();

  for (const item of transactions) {
    if (!groups.has(item.date)) groups.set(item.date, []);
    groups.get(item.date).push(item);
  }

  return [...groups.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, items]) => ({
      date,
      items,
      net: calculateTotals(items).balance,
    }));
}

/* ---------- Charts ---------- */

function buildCategoryData(transactions) {
  const totals = new Map();

  for (const item of transactions) {
    if (item.type !== 'expense') continue;
    totals.set(item.category, (totals.get(item.category) ?? 0) + item.amount);
  }

  const sorted = [...totals.entries()].sort(([, a], [, b]) => b - a);

  return {
    hasData: sorted.length > 0,
    labels: sorted.map(([category]) => category),
    values: sorted.map(([, total]) => roundToCents(total)),
    colors: sorted.map(([category]) => getCategoryMeta(category).color),
  };
}

function buildMonthlyData(transactions) {
  const now = new Date();
  const months = Array.from(
    { length: CHART_MONTHS },
    (_, index) =>
      new Date(now.getFullYear(), now.getMonth() - (CHART_MONTHS - 1 - index), 1),
  );
  const keys = months.map((date) => toISODate(date).slice(0, 7));

  // One bucket per month, so a single pass over the data is enough.
  const buckets = Object.fromEntries(
    keys.map((key) => [key, { income: 0, expense: 0 }]),
  );
  for (const item of transactions) {
    const bucket = buckets[item.date.slice(0, 7)];
    if (bucket) bucket[item.type] += item.amount;
  }

  const income = keys.map((key) => roundToCents(buckets[key].income));
  const expense = keys.map((key) => roundToCents(buckets[key].expense));

  return {
    hasData: [...income, ...expense].some((value) => value > 0),
    labels: months.map((date) =>
      date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
    ),
    income,
    expense,
  };
}

function buildBalanceData(transactions) {
  // Net change per day, then a running total across the sorted days.
  const dailyNet = new Map();
  for (const item of transactions) {
    const signed = item.type === 'income' ? item.amount : -item.amount;
    dailyNet.set(item.date, (dailyNet.get(item.date) ?? 0) + signed);
  }

  const dates = [...dailyNet.keys()].sort();
  let running = 0;
  const values = dates.map((date) => {
    running += dailyNet.get(date);
    return roundToCents(running);
  });

  return {
    hasData: dates.length > 0,
    labels: dates.map(formatShortDate),
    values,
  };
}

// `transactions` feeds the doughnut and line charts. The monthly bar chart
// always shows the last 6 months, so it takes its own source (the same data
// without the month filter applied).
export function buildChartData(transactions, monthlySource = transactions) {
  return {
    category: buildCategoryData(transactions),
    monthly: buildMonthlyData(monthlySource),
    balance: buildBalanceData(transactions),
  };
}

/* ---------- CSV export ---------- */

const CSV_HEADERS = ['Date', 'Type', 'Category', 'Amount', 'Note'];

function escapeCSVCell(value) {
  let text = String(value);
  // A leading = + - @ can run as a formula in Excel/Sheets, so neutralise it.
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  // Cells containing commas, quotes or newlines are wrapped in quotes,
  // and quotes inside are doubled (RFC 4180).
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function buildCSV(transactions) {
  const rows = transactions.map((item) =>
    [item.date, item.type, item.category, item.amount.toFixed(2), item.note]
      .map(escapeCSVCell)
      .join(','),
  );
  return [CSV_HEADERS.join(','), ...rows].join('\r\n');
}

export function exportToCSV(transactions) {
  // The BOM makes Excel read the file as UTF-8.
  const blob = new Blob([`\uFEFF${buildCSV(transactions)}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);

  // Clicking a temporary <a download> link starts the browser download.
  const link = document.createElement('a');
  link.href = url;
  link.download = `transactions-${getTodayISO()}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
