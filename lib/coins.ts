export type Coin = { slug: string; name: string; symbol: string; samplePrice: number };

// Top coins for per-coin SEO pages. samplePrice is only a placeholder default
// (user always edits). Later the daily GitHub Action can overwrite these.
export const COINS: Coin[] = [
  { slug: "bitcoin", name: "Bitcoin", symbol: "BTC", samplePrice: 90000 },
  { slug: "ethereum", name: "Ethereum", symbol: "ETH", samplePrice: 3000 },
  { slug: "solana", name: "Solana", symbol: "SOL", samplePrice: 150 },
  { slug: "bnb", name: "BNB", symbol: "BNB", samplePrice: 600 },
  { slug: "xrp", name: "XRP", symbol: "XRP", samplePrice: 2 },
  { slug: "dogecoin", name: "Dogecoin", symbol: "DOGE", samplePrice: 0.2 },
  { slug: "cardano", name: "Cardano", symbol: "ADA", samplePrice: 0.6 },
  { slug: "tron", name: "TRON", symbol: "TRX", samplePrice: 0.25 },
  { slug: "avalanche", name: "Avalanche", symbol: "AVAX", samplePrice: 25 },
  { slug: "chainlink", name: "Chainlink", symbol: "LINK", samplePrice: 15 },
  { slug: "polkadot", name: "Polkadot", symbol: "DOT", samplePrice: 5 },
  { slug: "litecoin", name: "Litecoin", symbol: "LTC", samplePrice: 90 },
  { slug: "shiba-inu", name: "Shiba Inu", symbol: "SHIB", samplePrice: 0.00001 },
  { slug: "sui", name: "Sui", symbol: "SUI", samplePrice: 3 },
  { slug: "pepe", name: "Pepe", symbol: "PEPE", samplePrice: 0.00001 },
];

export const getCoin = (slug: string) => COINS.find((c) => c.slug === slug);

export const SITE_URL = "https://coinmath.me";
