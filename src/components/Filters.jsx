import { ALL_CATEGORIES, CATEGORIES } from '../constants.js';
import { SearchIcon } from './Icons.jsx';

export default function Filters({
  filters,
  monthOptions,
  search,
  hasActiveFilters,
  onFilterChange,
  onSearchChange,
  onReset,
}) {
  const categories = filters.type === 'all' ? ALL_CATEGORIES : CATEGORIES[filters.type];

  return (
    <section
      aria-label="Filters and search"
      className="card animate-fade-up space-y-4 p-4 sm:p-5"
      style={{ animationDelay: '200ms' }}
    >
      <div>
        <label htmlFor="filter-search" className="sr-only">
          Search by note or category
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="filter-search"
            type="search"
            placeholder="Search by note or category"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="field-input pl-9"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="filter-month" className="field-label">
            Month
          </label>
          <select
            id="filter-month"
            value={filters.month}
            onChange={(event) => onFilterChange('month', event.target.value)}
            className="field-input"
          >
            <option value="all">All months</option>
            {monthOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-type" className="field-label">
            Type
          </label>
          <select
            id="filter-type"
            value={filters.type}
            onChange={(event) => onFilterChange('type', event.target.value)}
            className="field-input"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-category" className="field-label">
            Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(event) => onFilterChange('category', event.target.value)}
            className="field-input"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onReset}
          className="text-sm font-medium text-accent-600 hover:underline focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:outline-none dark:text-accent-500"
        >
          Clear all filters
        </button>
      )}
    </section>
  );
}
