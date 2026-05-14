import React from 'react';
import { SectionHeader, LoadingCard } from './Layout';

export default function TokenPrices({ prices }) {
  if (!prices) return <LoadingCard height="h-32" />;

  const tokens = Object.entries(prices);

  return (
    <section>
      <SectionHeader
        title="Solana Token Prices"
        subtitle="Real-time prices via Jupiter"
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {tokens.map(([symbol, data]) => (
          <div key={symbol} className="glass-card p-4 text-center hover:bg-solana-hover transition-all duration-200 hover:scale-[1.03]">
            <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-solana-purple/20 to-solana-green/20 border border-solana-border flex items-center justify-center">
              <span className="text-sm font-bold text-white">{symbol.slice(0, 2)}</span>
            </div>
            <p className="text-xs text-gray-500 font-medium mb-1">{symbol}</p>
            <p className="text-sm font-bold text-white font-mono">
              {data.price > 0
                ? data.price >= 1
                  ? `$${data.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                  : `$${data.price.toFixed(6)}`
                : '—'
              }
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
