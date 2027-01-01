export const STORAGE_KEYS = {
  transactions: 'expense-tracker:transactions',
  theme: 'expense-tracker:theme',
};

export const TRANSACTION_TYPES = ['income', 'expense'];

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Gift', 'Other'],
  expense: [
    'Food',
    'Rent',
    'Transport',
    'Shopping',
    'Bills',
    'Health',
    'Entertainment',
    'Other',
  ],
};

// "Other" exists in both lists, so de-duplicate for the category filter.
export const ALL_CATEGORIES = [
  ...new Set([...CATEGORIES.income, ...CATEGORIES.expense]),
];

// Icon (emoji) and colour used in the list and in the doughnut chart.
const CATEGORY_META = {
  Salary: { icon: '💼', color: '#16a34a' },
  Freelance: { icon: '💻', color: '#0ea5e9' },
  Gift: { icon: '🎁', color: '#ec4899' },
  Food: { icon: '🍔', color: '#f97316' },
  Rent: { icon: '🏠', color: '#8b5cf6' },
  Transport: { icon: '🚌', color: '#06b6d4' },
  Shopping: { icon: '🛍️', color: '#e11d48' },
  Bills: { icon: '🧾', color: '#eab308' },
  Health: { icon: '💊', color: '#14b8a6' },
  Entertainment: { icon: '🎬', color: '#a855f7' },
  Other: { icon: '📦', color: '#64748b' },
};

export const getCategoryMeta = (category) =>
  CATEGORY_META[category] ?? CATEGORY_META.Other;

export const SEARCH_DEBOUNCE_MS = 300;
export const TOAST_DURATION_MS = 4000;
export const REMOVE_ANIMATION_MS = 200;
export const CHART_MONTHS = 6;
export const MAX_AMOUNT = 999999999.99;
