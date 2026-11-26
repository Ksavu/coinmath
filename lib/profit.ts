export type ProfitInput = {
  investment: number; // amount spent in USD (before buy fee)
  buyPrice: number;
  sellPrice: number;
  buyFeePct: number; // e.g. 0.1 for 0.1%
  sellFeePct: number;
};

export type ProfitResult = {
  coins: number;
  buyFee: number;
  grossSell: number;
  sellFee: number;
  netReturn: number;
  profit: number;
  roiPct: number;
  breakEvenPrice: number;
};

export function calcProfit(i: ProfitInput): ProfitResult | null {
  if (!(i.investment > 0) || !(i.buyPrice > 0) || !(i.sellPrice >= 0)) return null;
  const bf = Math.max(0, i.buyFeePct) / 100;
  const sf = Math.max(0, i.sellFeePct) / 100;
  if (sf >= 1 || bf >= 1) return null;

  const buyFee = i.investment * bf;
  const coins = (i.investment - buyFee) / i.buyPrice;
  const grossSell = coins * i.sellPrice;
  const sellFee = grossSell * sf;
  const netReturn = grossSell - sellFee;
  const profit = netReturn - i.investment;
  const roiPct = (profit / i.investment) * 100;
  // price at which netReturn == investment
  const breakEvenPrice = i.investment / (coins * (1 - sf));

  return { coins, buyFee, grossSell, sellFee, netReturn, profit, roiPct, breakEvenPrice };
}

export function fmtUsd(n: number): string {
  const abs = Math.abs(n);
  const digits = abs !== 0 && abs < 1 ? 8 : 2;
  return (n < 0 ? "-$" : "$") + abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: digits });
}

export function fmtNum(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: n < 1 ? 10 : 6 });
}
