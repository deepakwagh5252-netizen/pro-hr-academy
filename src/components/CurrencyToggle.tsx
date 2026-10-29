import React from 'react';
import { useCurrency, CurrencyProvider } from '../lib/currency';

export { CurrencyProvider, useCurrency };

export const CurrencyToggle: React.FC = () => {
  const { currency, toggleCurrency } = useCurrency();

  return (
    <button
      type="button"
      onClick={toggleCurrency}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs transition-colors shrink-0"
      title={`Switch currency (Current: ${currency})`}
      aria-label="Toggle currency"
    >
      <span className={currency === 'INR' ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-400'}>
        ₹ INR
      </span>
      <span className="text-slate-300 dark:text-slate-600">|</span>
      <span className={currency === 'USD' ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-400'}>
        $ USD
      </span>
    </button>
  );
};
