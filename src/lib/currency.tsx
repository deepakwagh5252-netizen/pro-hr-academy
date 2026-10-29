import React, { createContext, useContext, useState, useEffect } from 'react';

export type Currency = 'INR' | 'USD';

export const EXCHANGE_RATE = 83.5; // 1 USD = 83.5 INR

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function convert(amount: number, from: Currency, to: Currency): number {
  if (from === to) return amount;
  if (from === 'USD' && to === 'INR') {
    return amount * EXCHANGE_RATE;
  }
  if (from === 'INR' && to === 'USD') {
    return amount / EXCHANGE_RATE;
  }
  return amount;
}

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  toggleCurrency: () => void;
  formatCurrency: (amountInINR: number) => string;
  formatFromUSD: (amountInUSD: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'INR',
  setCurrency: () => {},
  toggleCurrency: () => {},
  formatCurrency: (amt) => formatINR(amt),
  formatFromUSD: (amt) => formatINR(amt * EXCHANGE_RATE),
});

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem('hrbp_currency') || localStorage.getItem('hrbp_preferred_currency');
      return saved === 'USD' ? 'USD' : 'INR';
    } catch {
      return 'INR';
    }
  });

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem('hrbp_currency', c);
      localStorage.setItem('hrbp_preferred_currency', c);
    } catch {}
  };

  const toggleCurrency = () => {
    setCurrency(currency === 'INR' ? 'USD' : 'INR');
  };

  const formatCurrency = (amountInINR: number): string => {
    if (currency === 'INR') {
      return formatINR(amountInINR);
    } else {
      const inUSD = amountInINR / EXCHANGE_RATE;
      return formatUSD(inUSD);
    }
  };

  const formatFromUSD = (amountInUSD: number): string => {
    if (currency === 'USD') {
      return formatUSD(amountInUSD);
    } else {
      const inINR = amountInUSD * EXCHANGE_RATE;
      return formatINR(inINR);
    }
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        toggleCurrency,
        formatCurrency,
        formatFromUSD,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
