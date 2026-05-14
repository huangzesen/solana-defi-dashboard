import React from 'react';

export function Header({ lastUpdated }) {
  return (
    <header className="border-b border-solana-border/50 bg-solana-dark/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-solana-purple to-solana-green flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" fill="currentColor"/>
                </svg>
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-solana-green rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text">Solana DeFi</h1>
              <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {lastUpdated && (
              <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-solana-green animate-pulse" />
                <span className="font-mono">Updated {lastUpdated.toLocaleTimeString()}</span>
              </div>
            )}
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-solana-card border border-solana-border">
              <svg className="w-3.5 h-3.5 text-solana-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="text-xs font-mono text-gray-400">60s</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-solana-border/50 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Powered by</span>
            <a href="https://defillama.com" target="_blank" rel="noopener" className="text-solana-purple hover:text-solana-green transition-colors font-medium">DeFiLlama</a>
            <span>&</span>
            <a href="https://jup.ag" target="_blank" rel="noopener" className="text-solana-purple hover:text-solana-green transition-colors font-medium">Jupiter</a>
          </div>
          <div className="text-xs text-gray-600 font-mono">
            Data refreshes every 60s · Built on Solana
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeader({ title, subtitle, icon, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-solana-purple/10 border border-solana-purple/20 flex items-center justify-center text-solana-purple">
            {icon}
          </div>
        )}
        <div>
          <h2 className="text-xl font-bold text-white">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

export function LoadingCard({ height = 'h-64' }) {
  return (
    <div className={`glass-card ${height} flex items-center justify-center`}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-solana-purple/30 border-t-solana-purple rounded-full animate-spin" />
        <span className="text-sm text-gray-500 font-mono">Loading...</span>
      </div>
    </div>
  );
}

export function ErrorCard({ message, onRetry }) {
  return (
    <div className="glass-card p-8 flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
        <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      </div>
      <p className="text-sm text-red-400 text-center">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="px-4 py-2 text-sm bg-solana-card border border-solana-border rounded-lg hover:bg-solana-hover transition-colors">
          Retry
        </button>
      )}
    </div>
  );
}
