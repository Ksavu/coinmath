export type Compound = "none" | "daily" | "weekly" | "monthly" | "yearly";
export const PERIODS: Record<Compound, number> = { none: 0, daily: 365, weekly: 52, monthly: 12, yearly: 1 };

export const aprToApy = (aprPct: number, n: number) => (n > 0 ? (Math.pow(1 + aprPct / 100 / n, n) - 1) * 100 : aprPct);
export const apyToApr = (apyPct: number, n: number) => (n > 0 ? n * (Math.pow(1 + apyPct / 100, 1 / n) - 1) * 100 : apyPct);

export type StakeRow = { year: number; balance: number; rewards: number };
export type StakeResult = { final: number; rewards: number; apyPct: number; rows: StakeRow[] };

export function calcStaking(amount: number, aprPct: number, compound: Compound, years: number): StakeResult | null {
  if (!(amount > 0) || !(aprPct >= 0) || !(years > 0)) return null;
  const n = PERIODS[compound];
  const r = aprPct / 100;
  const at = (t: number) => (n > 0 ? amount * Math.pow(1 + r / n, n * t) : amount * (1 + r * t));
  const rows: StakeRow[] = [];
  const whole = Math.floor(years);
  for (let y = 1; y <= whole; y++) rows.push({ year: y, balance: at(y), rewards: at(y) - amount });
  if (years !== whole) rows.push({ year: years, balance: at(years), rewards: at(years) - amount });
  const final = at(years);
  return { final, rewards: final - amount, apyPct: aprToApy(aprPct, n), rows };
}
