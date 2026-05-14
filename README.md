# Solana DeFi Dashboard

> A professional, real-time analytics dashboard for the Solana DeFi ecosystem. Built as a portfolio piece showcasing modern frontend development with live blockchain data.

![Solana DeFi Dashboard](https://img.shields.io/badge/Solana-DeFi%20Dashboard-purple?style=for-the-badge&logo=solana&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=for-the-badge&logo=tailwindcss)

## Features

### 📊 Dashboard Sections

| Section | Description | Data Source |
|---------|-------------|-------------|
| **TVL Overview** | Solana Total Value Locked with 90-day chart, global chain ranking, and dominance metrics | DeFiLlama |
| **Token Prices** | Real-time prices for SOL, USDC, USDT, BONK, JUP, RAY, ORCA, JTO | Jupiter Price API |
| **DEX Volume** | 24h/7d trading volume, daily volume chart, market share pie chart, DEX rankings | DeFiLlama |
| **Protocol Rankings** | Searchable, sortable table of all Solana protocols with TVL and change metrics | DeFiLlama |
| **Yield Farming** | Top yield opportunities, stablecoin yields, high-yield pools with risk indicators | DeFiLlama |
| **Liquidity Pools** | Top pools by TVL, stablecoin supply breakdown on Solana | DeFiLlama + Jupiter |

### 🎨 Design

- **Dark theme** with Solana's purple/green brand colors
- **Glassmorphism** card design with subtle gradients
- **Fully responsive** — works on mobile, tablet, and desktop
- **Professional typography** using Inter + JetBrains Mono
- **Smooth animations** and hover effects
- **Custom charts** built with Recharts

### ⚡ Technical

- **Auto-refresh** — All data refreshes every 60 seconds
- **Zero API keys** — Uses only free, public APIs (DeFiLlama + Jupiter)
- **Zero backend** — Pure client-side SPA, deployable anywhere
- **Fast** — Vite build system, code-split, optimized assets
- **Accessible** — Semantic HTML, proper contrast ratios

## Tech Stack

- **Build**: [Vite 6](https://vitejs.dev/)
- **UI**: [React 18](https://react.dev/) + [TailwindCSS 3](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **APIs**: [DeFiLlama](https://defillama.com/) + [Jupiter](https://jup.ag/)
- **Deployment**: GitHub Pages (via GitHub Actions)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/solana-defi-dashboard.git
cd solana-defi-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The dashboard will open at `http://localhost:5173/solana-defi-dashboard/`.

### Build for Production

```bash
npm run build
```

The `dist/` folder contains the static build ready for deployment.

### Deploy to GitHub Pages

```bash
# Manual deploy via gh-pages CLI
npm run deploy
```

Or push to `main` — the GitHub Actions workflow will automatically build and deploy.

## Project Structure

```
solana-defi-dashboard/
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages auto-deploy
├── public/
│   └── favicon.svg         # Custom SVG favicon
├── src/
│   ├── api/
│   │   ├── defillama.js    # DeFiLlama API client
│   │   └── jupiter.js      # Jupiter API client
│   ├── components/
│   │   ├── Layout.jsx       # Header, Footer, SectionHeader, LoadingCard
│   │   ├── TvlOverview.jsx  # TVL chart + stats
│   │   ├── ProtocolRankings.jsx  # Protocol table with filters
│   │   ├── YieldFarming.jsx # Yield opportunities table
│   │   ├── DexVolume.jsx    # DEX volume charts + rankings
│   │   ├── LiquidityPools.jsx # Pools + stablecoin supply
│   │   └── TokenPrices.jsx  # Jupiter price strip
│   ├── hooks/
│   │   └── useApi.js        # Custom data fetching hook with auto-refresh
│   ├── App.jsx              # Main application
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles + Tailwind
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind customization
├── postcss.config.js        # PostCSS config
└── package.json
```

## API Endpoints Used

| API | Endpoint | Purpose |
|-----|----------|---------|
| DeFiLlama | `/v2/historicalChainTvl/Solana` | Historical TVL data |
| DeFiLlama | `/v2/chains` | All chains TVL comparison |
| DeFiLlama | `/protocols` | Protocol listings |
| DeFiLlama | `/pools` | Yield/pool data |
| DeFiLlama | `/overview/dexs/solana` | DEX volume data |
| DeFiLlama | `/stablecoins` | Stablecoin supply |
| Jupiter | `/price/v2` | Token prices |

## Customization

### Changing the Refresh Interval

Edit `src/hooks/useApi.js`:

```js
const REFRESH_INTERVAL = 60_000; // Change to desired interval in ms
```

### Adding More Tokens

Edit `src/api/jupiter.js` — add token mint addresses to `SOLANA_TOKENS`:

```js
export const SOLANA_TOKENS = {
  // ...existing tokens
  NEW_TOKEN: 'mint_address_here',
};
```

### Adjusting for a Different Chain

The architecture supports multi-chain extension. Fork the DeFiLlama API calls with different chain names and duplicate the dashboard sections.

## License

MIT — feel free to use this as a template for your own projects.

## Acknowledgments

- [DeFiLlama](https://defillama.com/) for comprehensive DeFi data APIs
- [Jupiter](https://jup.ag/) for Solana token price data
- [Solana](https://solana.com/) for the ecosystem
- Built with ❤️ for the Solana DeFi community
