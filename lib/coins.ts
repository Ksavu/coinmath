export type Coin = { slug: string; name: string; symbol: string; samplePrice: number; binance: string };

// Top coins for per-coin SEO pages. samplePrice is only a placeholder default
// (user always edits). Later the daily GitHub Action can overwrite these.
export const COINS: Coin[] = [
  { slug: "bitcoin", name: "Bitcoin", symbol: "BTC", samplePrice: 90000, binance: "BTCUSDT" },
  { slug: "ethereum", name: "Ethereum", symbol: "ETH", samplePrice: 3000, binance: "ETHUSDT" },
  { slug: "solana", name: "Solana", symbol: "SOL", samplePrice: 150, binance: "SOLUSDT" },
  { slug: "bnb", name: "BNB", symbol: "BNB", samplePrice: 600, binance: "BNBUSDT" },
  { slug: "xrp", name: "XRP", symbol: "XRP", samplePrice: 2, binance: "XRPUSDT" },
  { slug: "dogecoin", name: "Dogecoin", symbol: "DOGE", samplePrice: 0.2, binance: "DOGEUSDT" },
  { slug: "cardano", name: "Cardano", symbol: "ADA", samplePrice: 0.6, binance: "ADAUSDT" },
  { slug: "tron", name: "TRON", symbol: "TRX", samplePrice: 0.25, binance: "TRXUSDT" },
  { slug: "avalanche", name: "Avalanche", symbol: "AVAX", samplePrice: 25, binance: "AVAXUSDT" },
  { slug: "chainlink", name: "Chainlink", symbol: "LINK", samplePrice: 15, binance: "LINKUSDT" },
  { slug: "polkadot", name: "Polkadot", symbol: "DOT", samplePrice: 5, binance: "DOTUSDT" },
  { slug: "litecoin", name: "Litecoin", symbol: "LTC", samplePrice: 90, binance: "LTCUSDT" },
  { slug: "shiba-inu", name: "Shiba Inu", symbol: "SHIB", samplePrice: 0.00001, binance: "SHIBUSDT" },
  { slug: "sui", name: "Sui", symbol: "SUI", samplePrice: 3, binance: "SUIUSDT" },
  { slug: "pepe", name: "Pepe", symbol: "PEPE", samplePrice: 0.00001, binance: "PEPEUSDT" },
];

export const getCoin = (slug: string) => COINS.find((c) => c.slug === slug);

export const SITE_URL = "https://coinmath.me";
