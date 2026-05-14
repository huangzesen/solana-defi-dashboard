import React, { useCallback } from 'react';
import { useApi } from './hooks/useApi';
import {
  fetchSolanaTvl,
  fetchAllChainsTvl,
  fetchProtocols,
  fetchYields,
  fetchDexVolumeOverview,
  fetchStablecoinsOnSolana,
} from './api/defillama';
import { fetchSolanaTokenPrices } from './api/jupiter';

import { Header, Footer } from './components/Layout';
import TvlOverview from './components/TvlOverview';
import ProtocolRankings from './components/ProtocolRankings';
import YieldFarming from './components/YieldFarming';
import DexVolume from './components/DexVolume';
import LiquidityPools from './components/LiquidityPools';
import TokenPrices from './components/TokenPrices';

export default function App() {
  // API hooks — each auto-refreshes every 60s
  const tvl = useApi(useCallback(() => fetchSolanaTvl(), []));
  const chains = useApi(useCallback(() => fetchAllChainsTvl(), []));
  const protocols = useApi(useCallback(() => fetchProtocols(), []));
  const yields = useApi(useCallback(() => fetchYields(), []));
  const dexVolume = useApi(useCallback(() => fetchDexVolumeOverview(), []));
  const stablecoins = useApi(useCallback(() => fetchStablecoinsOnSolana(), []));
  const prices = useApi(useCallback(() => fetchSolanaTokenPrices(), []));

  // Find the most recent lastUpdated timestamp
  const allUpdates = [tvl, chains, protocols, yields, dexVolume, stablecoins, prices]
    .map(h => h.lastUpdated)
    .filter(Boolean);
  const lastUpdated = allUpdates.length > 0
    ? new Date(Math.max(...allUpdates.map(d => d.getTime())))
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-solana-dark">
      <Header lastUpdated={lastUpdated} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-solana-purple/10 via-solana-card to-solana-green/10 border border-solana-border p-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-solana-purple/5 via-transparent to-solana-green/5" />
          <div className="relative">
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
              <span className="gradient-text">Solana DeFi</span>
              <span className="text-white"> Dashboard</span>
            </h1>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl">
              Real-time analytics for the Solana DeFi ecosystem. Track TVL, protocol rankings,
              yield farming opportunities, DEX volume, and liquidity pools — all in one place.
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <span className="badge-green">🟢 Live Data</span>
              <span className="badge-purple">⛓ Solana Native</span>
              <span className="badge-amber">🔄 Auto-refresh 60s</span>
            </div>
          </div>
        </div>

        {/* Token Prices Strip */}
        <TokenPrices prices={prices.data} />

        {/* TVL Overview */}
        <TvlOverview tvlData={tvl.data} chainsData={chains.data} />

        {/* DEX Volume */}
        <DexVolume dexData={dexVolume.data} />

        {/* Protocol Rankings */}
        <ProtocolRankings protocols={protocols.data} />

        {/* Yield Farming */}
        <YieldFarming yields={yields.data} />

        {/* Liquidity Pools & Stablecoins */}
        <LiquidityPools stablecoins={stablecoins.data} yields={yields.data} />
      </main>

      <Footer />
    </div>
  );
}
