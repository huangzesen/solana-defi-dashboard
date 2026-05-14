import React, { useState, useMemo } from 'react';
import { formatNumber, formatPercent } from '../api/defillama';
import { SectionHeader, LoadingCard, ErrorCard } from './Layout';

const CATEGORIES = ['All', 'Dexes', 'Lending', 'Liquid Staking', 'Bridge', 'Yield', 'Derivatives'];

export default function ProtocolRankings({ protocols }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('tvl');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(0);
  const PER_PAGE = 20;

  const filtered = useMemo(() => {
    if (!protocols) return [];
    let list = [...protocols];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.symbol?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
      );
    }

    if (category !== 'All') {
      list = list.filter(p => p.category === category);
    }

    list.sort((a, b) => {
      const av = a[sortBy] ?? 0;
      const bv = b[sortBy] ?? 0;
      return sortDir === 'desc' ? bv - av : av - bv;
    });

    return list;
  }, [protocols, search, category, sortBy, sortDir]);

  const paged = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const toggleSort = (col) => {
    if (sortBy === col) {
      setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(col);
      setSortDir('desc');
    }
    setPage(0);
  };

  const SortIcon = ({ col }) => {
    if (sortBy !== col) return <span className="text-gray-600 ml-1">↕</span>;
    return <span className="text-solana-purple ml-1">{sortDir === 'desc' ? '↓' : '↑'}</span>;
  };

  if (!protocols) return <LoadingCard height="h-96" />;

  return (
    <section>
      <SectionHeader
        title="Protocol Rankings"
        subtitle={`${protocols.length} Solana protocols tracked`}
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search protocols..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            className="w-full pl-10 pr-4 py-2.5 bg-solana-card border border-solana-border rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-solana-purple/50 transition-colors"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); setPage(0); }}
              className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-solana-purple/20 text-solana-purple border border-solana-purple/30'
                  : 'bg-solana-card border border-solana-border text-gray-400 hover:text-white hover:bg-solana-hover'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-solana-border">
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase tracking-wider w-8">#</th>
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase tracking-wider">Protocol</th>
                <th className="px-4 py-3 text-left text-xs font-mono text-gray-500 uppercase tracking-wider">Category</th>
                <th
                  className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300"
                  onClick={() => toggleSort('tvl')}
                >
                  TVL <SortIcon col="tvl" />
                </th>
                <th
                  className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300"
                  onClick={() => toggleSort('change_1d')}
                >
                  24h <SortIcon col="change_1d" />
                </th>
                <th
                  className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300 hidden sm:table-cell"
                  onClick={() => toggleSort('change_7d')}
                >
                  7d <SortIcon col="change_7d" />
                </th>
                <th
                  className="px-4 py-3 text-right text-xs font-mono text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300 hidden md:table-cell"
                  onClick={() => toggleSort('change_1m')}
                >
                  30d <SortIcon col="change_1m" />
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map((p, i) => (
                <tr key={p.slug} className="table-row border-b border-solana-border/30">
                  <td className="px-4 py-3 text-xs text-gray-600 font-mono">{page * PER_PAGE + i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {p.logo && (
                        <img src={p.logo} alt="" className="w-6 h-6 rounded-full bg-solana-dark" loading="lazy" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-white">{p.name}</p>
                        {p.symbol && <p className="text-xs text-gray-500 font-mono">{p.symbol}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-purple">{p.category}</span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-white">{formatNumber(p.tvl)}</td>
                  <td className={`px-4 py-3 text-right text-sm font-mono ${(p.change_1d ?? 0) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatPercent(p.change_1d)}
                  </td>
                  <td className={`px-4 py-3 text-right text-sm font-mono hidden sm:table-cell ${(p.change_7d ?? 0) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatPercent(p.change_7d)}
                  </td>
                  <td className={`px-4 py-3 text-right text-sm font-mono hidden md:table-cell ${(p.change_1m ?? 0) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatPercent(p.change_1m)}
                  </td>
                </tr>
              ))}
              {paged.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                    No protocols found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-solana-border">
            <p className="text-xs text-gray-500">
              Showing {page * PER_PAGE + 1}–{Math.min((page + 1) * PER_PAGE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-3 py-1.5 text-xs bg-solana-card border border-solana-border rounded-lg disabled:opacity-30 hover:bg-solana-hover transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="px-3 py-1.5 text-xs bg-solana-card border border-solana-border rounded-lg disabled:opacity-30 hover:bg-solana-hover transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
