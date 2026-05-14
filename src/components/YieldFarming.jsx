import React, { useState, useMemo } from 'react';
import { formatNumber, formatApy } from '../api/defillama';
import { SectionHeader, LoadingCard } from './Layout';

export default function YieldFarming({ yields }) {
  const [filter, setFilter] = useState('top'); // top, stable, high
  const [expandedRow, setExpandedRow] = useState(null);

  const filtered = useMemo(() => {
    if (!yields) return [];
    let list = [...yields];

    switch (filter) {
      case 'stable':
        list = list.filter(y => y.stablecoin);
        break;
      case 'high':
        list = list.filter(y => y.apy > 10 && y.apy < 500);
        break;
      case 'top':
      default:
        list = list.filter(y => y.tvlUsd > 1_000_000);
        break;
    }

    return list.slice(0, 30);
  }, [yields, filter]);

  const topOpportunities = useMemo(() => {
    if (!yields) return [];
    // Best risk-adjusted: high APY + high TVL
    return yields
      .filter(y => y.tvlUsd > 500_000 && y.apy > 0 && y.apy < 200)
      .sort((a, b) => (b.apy * Math.log10(b.tvlUsd)) - (a.apy * Math.log10(a.tvlUsd)))
      .slice(0, 3);
  }, [yields]);

  if (!yields) return <LoadingCard height="h-72" />;

  return (
    <section>
      <SectionHeader
        title="Yield Farming Opportunities"
        subtitle="Top yield opportunities on Solana"
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />

      {/* Featured Opportunities */}
      {topOpportunities.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {topOpportunities.map((pool, i) => (
            <div key={pool.pool} className="stat-card gradient-border">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                  i === 0 ? 'bg-amber-500/20 text-amber-400' :
                  i === 1 ? 'bg-gray-400/20 text-gray-300' :
                  'bg-orange-600/20 text-orange-400'
                }`}>
                  {i === 0 ? '🏆' : i === 1 ? '🥈' : '🥉'}
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono">{pool.project}</p>
                  <p className="text-sm font-semibold text-white">{pool.symbol}</p>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-gray-500">APY</p>
                  <p className="text-2xl font-bold text-solana-green">{formatApy(pool.apy)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">TVL</p>
                  <p className="text-sm font-mono text-gray-300">{formatNumber(pool.tvlUsd)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {[
          { key: 'top', label: 'Top Pools' },
          { key: 'stable', label: 'Stablecoins' },
          { key: 'high', label: 'High Yield' },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              filter === f.key
                ? 'bg-solana-purple/20 text-solana-purple border border-solana-purple/30'
                : 'bg-solana-card border border-solana-border text-gray-400 hover:text-white hover:bg-solana-hover'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Pools Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-solana-border">
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase tracking-wider">Pool</th>
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase tracking-wider">Project</th>
                <th className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider">TVL</th>
                <th className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider">APY</th>
                <th className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider hidden sm:table-cell">Base</th>
                <th className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider hidden md:table-cell">Reward</th>
                <th className="px-4 py-3 text-center text-xs font-mono text-gray-500 uppercase tracking-wider hidden lg:table-cell">Risk</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((pool, i) => (
                <tr
                  key={pool.pool}
                  className="table-row border-b border-solana-border/30 cursor-pointer"
                  onClick={() => setExpandedRow(expandedRow === pool.pool ? null : pool.pool)}
                >
                  <td className="px-4 py-3 text-xs text-gray-600 font-mono">{i + 1}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-white">{pool.symbol}</p>
                    {pool.poolMeta && <p className="text-xs text-gray-500">{pool.poolMeta}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-300">{pool.project}</span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-white">
                    {formatNumber(pool.tvlUsd)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={`text-sm font-mono font-semibold ${
                      pool.apy > 50 ? 'text-amber-400' :
                      pool.apy > 10 ? 'text-solana-green' :
                      'text-gray-300'
                    }`}>
                      {formatApy(pool.apy)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-gray-400 hidden sm:table-cell">
                    {formatApy(pool.apyBase)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-gray-400 hidden md:table-cell">
                    {formatApy(pool.apyReward)}
                  </td>
                  <td className="px-4 py-3 text-center hidden lg:table-cell">
                    {pool.stablecoin ? (
                      <span className="badge-green">Stable</span>
                    ) : pool.ilRisk === 'yes' ? (
                      <span className="badge-red">IL Risk</span>
                    ) : (
                      <span className="badge-amber">Volatile</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
