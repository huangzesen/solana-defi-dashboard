import React, { useMemo } from 'react';
import { formatNumber } from '../api/defillama';
import { SectionHeader, LoadingCard } from './Layout';

export default function LiquidityPools({ stablecoins, yields }) {
  // Top liquidity pools by TVL from yields data
  const topPools = useMemo(() => {
    if (!yields) return [];
    return yields
      .filter(y => y.tvlUsd > 1_000_000)
      .sort((a, b) => b.tvlUsd - a.tvlUsd)
      .slice(0, 20);
  }, [yields]);

  // Stablecoin stats
  const stablecoinStats = useMemo(() => {
    if (!stablecoins) return [];
    return stablecoins
      .sort((a, b) => b.circulating - a.circulating)
      .slice(0, 10);
  }, [stablecoins]);

  const totalStablecoinSupply = useMemo(() => {
    if (!stablecoins) return 0;
    return stablecoins.reduce((sum, s) => sum + s.circulating, 0);
  }, [stablecoins]);

  const totalPoolTvl = useMemo(() => {
    return topPools.reduce((sum, p) => sum + p.tvlUsd, 0);
  }, [topPools]);

  if (!yields && !stablecoins) return <LoadingCard height="h-72" />;

  return (
    <section>
      <SectionHeader
        title="Liquidity Pools"
        subtitle="Top pools and stablecoin supply on Solana"
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Total Stablecoin Supply</p>
          <p className="text-2xl font-bold text-white">{formatNumber(totalStablecoinSupply)}</p>
          <p className="text-sm text-gray-500 mt-1">{stablecoinStats.length} stablecoins on Solana</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Top Pool TVL</p>
          <p className="text-2xl font-bold gradient-text">{formatNumber(totalPoolTvl)}</p>
          <p className="text-sm text-gray-500 mt-1">across top 20 pools</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Pools */}
        <div className="glass-card overflow-hidden">
          <div className="px-4 py-3 border-b border-solana-border">
            <h3 className="text-sm font-medium text-gray-400">Top Pools by TVL</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-solana-border">
                  <th className="px-4 py-2.5 text-left text-xs font-mono text-gray-500">#</th>
                  <th className="px-4 py-2.5 text-left text-xs font-mono text-gray-500">Pool</th>
                  <th className="px-4 py-2.5 text-left text-xs font-mono text-gray-500">Project</th>
                  <th className="px-4 py-2.5 text-right text-xs font-mono text-gray-500">TVL</th>
                  <th className="px-4 py-2.5 text-right text-xs font-mono text-gray-500">APY</th>
                </tr>
              </thead>
              <tbody>
                {topPools.map((pool, i) => (
                  <tr key={pool.pool} className="table-row border-b border-solana-border/30">
                    <td className="px-4 py-2.5 text-xs text-gray-600 font-mono">{i + 1}</td>
                    <td className="px-4 py-2.5">
                      <span className="text-sm text-white">{pool.symbol}</span>
                    </td>
                    <td className="px-4 py-2.5 text-sm text-gray-400">{pool.project}</td>
                    <td className="px-4 py-2.5 text-right text-sm font-mono text-white">{formatNumber(pool.tvlUsd)}</td>
                    <td className="px-4 py-2.5 text-right text-sm font-mono text-solana-green">{pool.apy?.toFixed(2)}%</td>
                  </tr>
                ))}
                {topPools.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500 text-sm">No pool data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stablecoins */}
        <div className="glass-card overflow-hidden">
          <div className="px-4 py-3 border-b border-solana-border">
            <h3 className="text-sm font-medium text-gray-400">Stablecoins on Solana</h3>
          </div>
          <div className="p-4 space-y-3">
            {stablecoinStats.map((coin, i) => {
              const pct = totalStablecoinSupply > 0 ? (coin.circulating / totalStablecoinSupply) * 100 : 0;
              return (
                <div key={coin.symbol + i} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">{coin.symbol}</span>
                      <span className="text-xs text-gray-500">{coin.name}</span>
                    </div>
                    <span className="text-sm font-mono text-gray-300">{formatNumber(coin.circulating)}</span>
                  </div>
                  <div className="w-full h-1.5 bg-solana-dark rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-solana-purple/80 to-solana-green/80 transition-all duration-1000"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {stablecoinStats.length === 0 && (
              <p className="text-center text-gray-500 text-sm py-4">No stablecoin data available</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
