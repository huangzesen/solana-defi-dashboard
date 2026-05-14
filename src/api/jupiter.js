const BASE = 'https://quote-api.jup.ag/v6';

// Jupiter token list — Solana top tokens
export const SOLANA_TOKENS = {
  SOL: 'So11111111111111111111111111111111111111112',
  USDC: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
  USDT: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
  BONK: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
  JUP: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
  RAY: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R',
  ORCA: 'orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE',
  MNDE: 'MNDEFzGvMt87ueuHvVU9VcTqsAP5b3fTGPsHuuPA5ey',
  JTO: 'jtojtomepa8beP8AuQc6eXt5FriJwfFMwQx2v2f9mCL',
};

// Popular pairs for price quotes
export const QUOTE_PAIRS = [
  { input: 'SOL', output: 'USDC', label: 'SOL/USDC' },
  { input: 'SOL', output: 'USDT', label: 'SOL/USDT' },
  { input: 'USDC', output: 'USDT', label: 'USDC/USDT' },
  { input: 'BONK', output: 'USDC', label: 'BONK/USDC' },
  { input: 'JUP', output: 'USDC', label: 'JUP/USDC' },
  { input: 'RAY', output: 'USDC', label: 'RAY/USDC' },
  { input: 'JTO', output: 'USDC', label: 'JTO/USDC' },
];

/**
 * Get a quote from Jupiter for a given token pair.
 * Uses 1 unit of input token for price discovery.
 */
export async function getQuote(inputMint, outputMint, amount = 1000000) {
  const params = new URLSearchParams({
    inputMint,
    outputMint,
    amount: amount.toString(),
    slippageBps: '50',
  });

  const res = await fetch(`${BASE}/quote?${params}`);
  if (!res.ok) throw new Error(`Quote failed: ${res.status}`);
  return res.json();
}

/**
 * Fetch token prices for a list of Solana token mints.
 * Uses Jupiter price API (v2) which is free.
 */
export async function fetchTokenPrices(mints) {
  const ids = mints.join(',');
  const res = await fetch(`https://api.jup.ag/price/v2?ids=${ids}`);
  if (!res.ok) throw new Error('Failed to fetch Jupiter prices');
  return res.json();
}

/**
 * Fetch popular Solana token prices.
 */
export async function fetchSolanaTokenPrices() {
  const mints = Object.values(SOLANA_TOKENS);
  const data = await fetchTokenPrices(mints);
  const result = {};
  for (const [symbol, mint] of Object.entries(SOLANA_TOKENS)) {
    const priceData = data.data?.[mint];
    result[symbol] = {
      price: priceData?.price || 0,
      mint,
    };
  }
  return result;
}
