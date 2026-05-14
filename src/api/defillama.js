const BASE = 'https://api.llama.fi';

// ── TVL ──────────────────────────────────────────────────────────────────────

export async function fetchSolanaTvl() {
  const res = await fetch(`${BASE}/v2/historicalChainTvl/Solana`);
  if (!res.ok) throw new Error('Failed to fetch Solana TVL');
  return res.json(); // [{date, tvl}]
}

export async function fetchAllChainsTvl() {
  const res = await fetch(`${BASE}/v2/chains`);
  if (!res.ok) throw new Error('Failed to fetch chains TVL');
  return res.json();
}

// ── Protocols ────────────────────────────────────────────────────────────────

export async function fetchProtocols() {
  const res = await fetch(`${BASE}/protocols`);
  if (!res.ok) throw new Error('Failed to fetch protocols');
  const data = await res.json();
  // Filter to Solana-only protocols and sort by TVL descending
  return data
    .filter(p => p.chains?.includes('Solana') && p.chainTvls?.Solana > 0)
    .map(p => ({
      name: p.name,
      slug: p.slug,
      symbol: p.symbol,
      tvl: p.chainTvls?.Solana || 0,
      change_1d: p.change_1d,
      change_7d: p.change_7d,
      change_1m: p.change_1m,
      category: p.category,
      chains: p.chains,
      url: p.url,
      logo: p.logo,
      description: p.description,
    }))
    .sort((a, b) => b.tvl - a.tvl);
}

// ── Yields ───────────────────────────────────────────────────────────────────

export async function fetchYields() {
  const res = await fetch(`${BASE}/pools`);
  if (!res.ok) throw new Error('Failed to fetch yields');
  const data = await res.json();
  // Filter to Solana pools
  return data.data
    .filter(p => p.chain === 'Solana' && p.tvlUsd > 100_000)
    .map(p => ({
      pool: p.pool,
      chain: p.chain,
      project: p.project,
      symbol: p.symbol,
      tvlUsd: p.tvlUsd,
      apy: p.apy,
      apyBase: p.apyBase,
      apyReward: p.apyReward,
      rewardTokens: p.rewardTokens,
      poolMeta: p.poolMeta,
      stablecoin: p.stablecoin,
      ilRisk: p.ilRisk,
      exposure: p.exposure,
      predictions: p.predictions,
    }))
    .sort((a, b) => b.apy - a.apy);
}

// ── DEX Volume ───────────────────────────────────────────────────────────────

export async function fetchDexVolumeOverview() {
  const res = await fetch(`${BASE}/overview/dexs/solana`);
  if (!res.ok) throw new Error('Failed to fetch DEX volume');
  return res.json();
}

// ── Fees / Revenue ───────────────────────────────────────────────────────────

export async function fetchFeesOverview() {
  const res = await fetch(`${BASE}/overview/fees/solana`);
  if (!res.ok) throw new Error('Failed to fetch fees');
  return res.json();
}

// ── Liquidity (Stablecoins) ──────────────────────────────────────────────────

export async function fetchStablecoinsOnSolana() {
  const res = await fetch(`${BASE}/stablecoins?includeSolana=true`);
  if (!res.ok) throw new Error('Failed to fetch stablecoins');
  const data = await res.json();
  // Filter for Solana-pegged stablecoins
  const solPegged = data.peggedAssets?.filter(a =>
    a.chainCirculating?.Solana?.current?.peggedUSD > 0
  ) || [];
  return solPegged.map(a => ({
    name: a.name,
    symbol: a.symbol,
    pegType: a.pegType,
    priceSource: a.priceSource,
    circulating: a.chainCirculating?.Solana?.current?.peggedUSD || 0,
    bridged: a.chainCirculating?.Solana?.current?.bridgedUSD || 0,
  }));
}

// ── Helpers ──────────────────────────────────────────────────────────────────

export function formatNumber(num, decimals = 2) {
  if (num === null || num === undefined || isNaN(num)) return '—';
  const abs = Math.abs(num);
  if (abs >= 1e12) return `$${(num / 1e12).toFixed(decimals)}T`;
  if (abs >= 1e9) return `$${(num / 1e9).toFixed(decimals)}B`;
  if (abs >= 1e6) return `$${(num / 1e6).toFixed(decimals)}M`;
  if (abs >= 1e3) return `$${(num / 1e3).toFixed(decimals)}K`;
  return `$${num.toFixed(decimals)}`;
}

export function formatPercent(num) {
  if (num === null || num === undefined || isNaN(num)) return '—';
  const sign = num >= 0 ? '+' : '';
  return `${sign}${num.toFixed(2)}%`;
}

export function formatApy(num) {
  if (num === null || num === undefined || isNaN(num)) return '—';
  return `${num.toFixed(2)}%`;
}
