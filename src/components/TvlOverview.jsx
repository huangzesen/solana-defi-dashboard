import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { formatNumber, formatPercent } from '../api/defillama';
import { SectionHeader, LoadingCard, ErrorCard } from './Layout';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="text-xs text-gray-400 mb-1">{new Date(label * 1000).toLocaleDateString()}</p>
      <p className="text-sm font-semibold text-white">{formatNumber(payload[0].value)}</p>
    </div>
  );
}

export default function TvlOverview({ tvlData, chainsData }) {
  const solanaChain = useMemo(() => {
    if (!chainsData) return null;
    return chainsData.find(c => c.name === 'Solana');
  }, [chainsData]);

  const allChains = useMemo(() => {
    if (!chainsData) return [];
    return [...chainsData].sort((a, b) => b.tvl - a.tvl).slice(0, 10);
  }, [chainsData]);

  const totalAllTvl = useMemo(() => {
    if (!chainsData) return 0;
    return chainsData.reduce((sum, c) => sum + c.tvl, 0);
  }, [chainsData]);

  const chartData = useMemo(() => {
    if (!tvlData) return [];
    // Take last 90 days for the chart
    return tvlData.slice(-90);
  }, [tvlData]);

  const tvlChange = useMemo(() => {
    if (!tvlData || tvlData.length < 2) return null;
    const current = tvlData[tvlData.length - 1].tvl;
    const prev = tvlData[tvlData.length - 2].tvl;
    return ((current - prev) / prev) * 100;
  }, [tvlData]);

  const currentTvl = solanaChain?.tvl || tvlData?.[tvlData.length - 1]?.tvl || 0;
  const solanaRank = allChains.findIndex(c => c.name === 'Solana') + 1;
  const solanaDominance = totalAllTvl > 0 ? ((currentTvl / totalAllTvl) * 100) : 0;

  if (!tvlData && !chainsData) return <LoadingCard height="h-96" />;
  if (!tvlData) return <ErrorCard message="Failed to load TVL data" />;

  return (
    <section>
      <SectionHeader
        title="Total Value Locked"
        subtitle="Solana ecosystem TVL overview"
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        }
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Solana TVL</p>
          <p className="text-2xl font-bold text-white">{formatNumber(currentTvl)}</p>
          {tvlChange !== null && (
            <p className={`text-sm mt-1 font-mono ${tvlChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {formatPercent(tvlChange)} (24h)
            </p>
          )}
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Global Rank</p>
          <p className="text-2xl font-bold text-white">#{solanaRank || '—'}</p>
          <p className="text-sm text-gray-500 mt-1">among all chains</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Dominance</p>
          <p className="text-2xl font-bold gradient-text">{solanaDominance.toFixed(1)}%</p>
          <p className="text-sm text-gray-500 mt-1">of total DeFi TVL</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Total DeFi TVL</p>
          <p className="text-2xl font-bold text-white">{formatNumber(totalAllTvl)}</p>
          <p className="text-sm text-gray-500 mt-1">across all chains</p>
        </div>
      </div>

      {/* Chart */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-medium text-gray-400 mb-4">Solana TVL — Last 90 Days</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="tvlGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9945FF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#9945FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D2640" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={(d) => new Date(d * 1000).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                stroke="#4A4560"
                tick={{ fontSize: 11, fill: '#6B6580' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tickFormatter={(v) => formatNumber(v, 1)}
                stroke="#4A4560"
                tick={{ fontSize: 11, fill: '#6B6580', fontFamily: 'JetBrains Mono, monospace' }}
                tickLine={false}
                axisLine={false}
                width={70}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="tvl"
                stroke="#9945FF"
                strokeWidth={2}
                fill="url(#tvlGradient)"
                dot={false}
                activeDot={{ r: 5, stroke: '#9945FF', strokeWidth: 2, fill: '#1A1625' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Chains Comparison */}
      {allChains.length > 0 && (
        <div className="glass-card p-6 mt-4">
          <h3 className="text-sm font-medium text-gray-400 mb-4">Top Chains by TVL</h3>
          <div className="space-y-3">
            {allChains.map((chain, i) => {
              const pct = (chain.tvl / allChains[0].tvl) * 100;
              const isSolana = chain.name === 'Solana';
              return (
                <div key={chain.name} className="flex items-center gap-3">
                  <span className={`text-xs w-5 text-right font-mono ${isSolana ? 'text-solana-purple' : 'text-gray-500'}`}>
                    {i + 1}
                  </span>
                  <span className={`text-sm w-28 truncate ${isSolana ? 'text-white font-semibold' : 'text-gray-400'}`}>
                    {chain.name}
                  </span>
                  <div className="flex-1 h-2 bg-solana-dark rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${isSolana
                        ? 'bg-gradient-to-r from-solana-purple to-solana-green'
                        : 'bg-gray-600'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className={`text-sm font-mono w-24 text-right ${isSolana ? 'text-solana-green' : 'text-gray-500'}`}>
                    {formatNumber(chain.tvl, 1)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
