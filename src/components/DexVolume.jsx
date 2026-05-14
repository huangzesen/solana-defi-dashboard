import React, { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import { formatNumber } from '../api/defillama';
import { SectionHeader, LoadingCard } from './Layout';

const COLORS = ['#9945FF', '#14F195', '#6366F1', '#F59E0B', '#EF4444', '#06B6D4', '#EC4899', '#8B5CF6', '#10B981', '#F97316'];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: p.color || '#fff' }}>
          {p.name}: {formatNumber(p.value)}
        </p>
      ))}
    </div>
  );
}

export default function DexVolume({ dexData }) {
  const totalVolume = dexData?.total24h || 0;
  const totalVolume7d = dexData?.total7d || 0;
  const change1d = dexData?.change_1d || 0;

  const dexBreakdown = useMemo(() => {
    if (!dexData?.protocols) return [];
    return dexData.protocols
      .filter(p => p.total24h > 0)
      .sort((a, b) => b.total24h - a.total24h)
      .slice(0, 10)
      .map((p, i) => ({
        name: p.name || p.displayName || 'Unknown',
        volume24h: p.total24h || 0,
        volume7d: p.total7d || 0,
        change_1d: p.change_1d || 0,
        color: COLORS[i % COLORS.length],
      }));
  }, [dexData]);

  const dailyData = useMemo(() => {
    if (!dexData?.totalDataChart) return [];
    return dexData.totalDataChart.slice(-30).map(([date, vol]) => ({
      date,
      volume: vol,
    }));
  }, [dexData]);

  const pieData = useMemo(() => {
    return dexBreakdown.map(d => ({
      name: d.name,
      value: d.volume24h,
    }));
  }, [dexBreakdown]);

  if (!dexData) return <LoadingCard height="h-72" />;

  return (
    <section>
      <SectionHeader
        title="DEX Volume"
        subtitle="Solana decentralized exchange trading activity"
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">24h Volume</p>
          <p className="text-2xl font-bold text-white">{formatNumber(totalVolume)}</p>
          <p className={`text-sm mt-1 font-mono ${change1d >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {change1d >= 0 ? '+' : ''}{change1d?.toFixed(2)}%
          </p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">7d Volume</p>
          <p className="text-2xl font-bold text-white">{formatNumber(totalVolume7d)}</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Top DEX</p>
          <p className="text-2xl font-bold gradient-text">{dexBreakdown[0]?.name || '—'}</p>
          <p className="text-sm text-gray-500 mt-1">{dexBreakdown[0] ? formatNumber(dexBreakdown[0].volume24h) : ''} (24h)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Volume Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-sm font-medium text-gray-400 mb-4">Daily Volume — Last 30 Days</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D2640" vertical={false} />
                <XAxis
                  dataKey="date"
                  tickFormatter={(d) => {
                    const date = new Date(d * 1000);
                    return `${date.getMonth() + 1}/${date.getDate()}`;
                  }}
                  stroke="#4A4560"
                  tick={{ fontSize: 10, fill: '#6B6580' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tickFormatter={(v) => formatNumber(v, 0)}
                  stroke="#4A4560"
                  tick={{ fontSize: 10, fill: '#6B6580', fontFamily: 'JetBrains Mono, monospace' }}
                  tickLine={false}
                  axisLine={false}
                  width={60}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="volume"
                  fill="#9945FF"
                  radius={[4, 4, 0, 0]}
                  name="Volume"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Share Pie */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-medium text-gray-400 mb-4">Market Share</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatNumber(value)}
                  contentStyle={{
                    background: 'rgba(26, 22, 37, 0.95)',
                    border: '1px solid #2D2640',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#fff' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {dexBreakdown.slice(0, 5).map((dex, i) => (
              <div key={dex.name} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                <span className="text-gray-400 flex-1 truncate">{dex.name}</span>
                <span className="text-gray-300 font-mono">{formatNumber(dex.volume24h, 0)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DEX Rankings Table */}
      <div className="glass-card overflow-hidden mt-4">
        <div className="px-4 py-3 border-b border-solana-border">
          <h3 className="text-sm font-medium text-gray-400">DEX Rankings by Volume</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-solana-border">
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase">#</th>
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase">DEX</th>
                <th className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase">24h Volume</th>
                <th className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase hidden sm:table-cell">7d Volume</th>
                <th className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase">24h Change</th>
              </tr>
            </thead>
            <tbody>
              {dexBreakdown.map((dex, i) => (
                <tr key={dex.name} className="table-row border-b border-solana-border/30">
                  <td className="px-4 py-3 text-xs text-gray-600 font-mono">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                      <span className="text-sm font-medium text-white">{dex.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-white">{formatNumber(dex.volume24h)}</td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-gray-400 hidden sm:table-cell">{formatNumber(dex.volume7d)}</td>
                  <td className={`px-4 py-3 text-right text-sm font-mono ${dex.change_1d >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {dex.change_1d >= 0 ? '+' : ''}{dex.change_1d?.toFixed(2)}%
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
