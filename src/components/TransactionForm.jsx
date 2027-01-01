import { useRef, useState } from 'react';
import { CATEGORIES, TRANSACTION_TYPES } from '../constants.js';
import { getTodayISO, validateTransactionForm } from '../utils.js';

const FIELD_ORDER = ['amount', 'category', 'date'];

const buildInitialValues = (transaction) =>
  transaction
    ? {
        type: transaction.type,
        amount: String(transaction.amount),
        category: transaction.category,
        date: transaction.date,
        note: transaction.note,
      }
    : { type: 'expense', amount: '', category: '', date: getTodayISO(), note: '' };

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
      {message}
    </p>
  );
}

/** Used for both adding (no `transaction`) and editing (`transaction` provided). */
export default function TransactionForm({ transaction, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => buildInitialValues(transaction));
  const [errors, setErrors] = useState({});

  // A ref updates synchronously, so a fast double-click can't slip a second
  // submit through before React re-renders (state would still be stale).
  const submitLock = useRef(false);

  const isEditing = Boolean(transaction);
  const categories = CATEGORIES[values.type];

  const handleChange = (field, value) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
      // Income and expense have different category lists.
      ...(field === 'type' ? { category: '' } : {}),
    }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitLock.current) return;

    const nextErrors = validateTransactionForm(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(`tx-${firstInvalid}`)?.focus();
      return;
    }

    submitLock.current = true;
    onSubmit({
      type: values.type,
      amount: Number(Number(values.amount).toFixed(2)),
      category: values.category,
      date: values.date,
      note: values.note.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <fieldset>
        <legend className="field-label">Type</legend>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {TRANSACTION_TYPES.map((type) => (
            <label
              key={type}
              className="cursor-pointer rounded-md px-3 py-1.5 text-center text-sm font-medium text-slate-600 capitalize transition has-[:checked]:bg-white has-[:checked]:text-accent-700 has-[:checked]:shadow-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-500 dark:text-slate-300 dark:has-[:checked]:bg-slate-700 dark:has-[:checked]:text-white"
            >
              <input
                type="radio"
                name="type"
                value={type}
                checked={values.type === type}
                onChange={() => handleChange('type', type)}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="tx-amount" className="field-label">
          Amount
        </label>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-slate-500"
          >
            ₹
          </span>
          <input
            id="tx-amount"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0.00"
            value={values.amount}
            onChange={(event) => handleChange('amount', event.target.value)}
            aria-invalid={Boolean(errors.amount)}
            aria-describedby={errors.amount ? 'tx-amount-error' : undefined}
            className="field-input pl-7"
            data-autofocus
          />
        </div>
        <FieldError id="tx-amount-error" message={errors.amount} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="tx-category" className="field-label">
            Category
          </label>
          <select
            id="tx-category"
            value={values.category}
            onChange={(event) => handleChange('category', event.target.value)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'tx-category-error' : undefined}
            className="field-input"
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <FieldError id="tx-category-error" message={errors.category} />
        </div>

        <div>
          <label htmlFor="tx-date" className="field-label">
            Date
          </label>
          <input
            id="tx-date"
            type="date"
            value={values.date}
            onChange={(event) => handleChange('date', event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'tx-date-error' : undefined}
            className="field-input"
          />
          <FieldError id="tx-date-error" message={errors.date} />
        </div>
      </div>

      <div>
        <label htmlFor="tx-note" className="field-label">
          Note <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="tx-note"
          type="text"
          maxLength={100}
          placeholder="e.g. Lunch with team"
          value={values.note}
          onChange={(event) => handleChange('note', event.target.value)}
          className="field-input"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Save changes' : 'Add transaction'}
        </button>
      </div>
    </form>
  );
}
