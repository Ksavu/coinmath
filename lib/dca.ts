export type Series = [number, number][]; // [unixSeconds, close]
export type Freq = "daily" | "weekly" | "biweekly" | "monthly";

export type DcaInput = {
  prices: Series;
  amount: number;
  freq: Freq;
  start: number; // unix seconds (UTC midnight)
  end: number;
  feePct: number;
};

export type DcaPoint = { t: number; invested: number; value: number };

export type DcaResult = {
  buys: number;
  invested: number;
  coins: number;
  value: number;
  profit: number;
  roiPct: number;
  avgPrice: number;
  lastPrice: number;
  lumpValue: number;
  lumpRoiPct: number;
  points: DcaPoint[];
};

const DAY = 86400;

function nextDate(t: number, freq: Freq, startDay: number): number {
  if (freq === "daily") return t + DAY;
  if (freq === "weekly") return t + 7 * DAY;
  if (freq === "biweekly") return t + 14 * DAY;
  const d = new Date(t * 1000);
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1;
  const dim = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(startDay, dim)) / 1000;
}

export function calcDca(i: DcaInput): DcaResult | null {
  const p = i.prices.filter(([t]) => t >= i.start && t <= i.end);
  if (p.length < 2 || !(i.amount > 0)) return null;
  const fee = Math.min(Math.max(i.feePct, 0), 99) / 100;
  const startDay = new Date(p[0][0] * 1000).getUTCDate();

  let due = p[0][0];
  let invested = 0, coins = 0, buys = 0;
  const points: DcaPoint[] = [];
  const step = Math.max(1, Math.floor(p.length / 300)); // keep chart light

  p.forEach(([t, price], idx) => {
    if (t >= due) {
      coins += (i.amount * (1 - fee)) / price;
      invested += i.amount;
      buys++;
      while (due <= t) due = nextDate(due, i.freq, startDay);
    }
    if (idx % step === 0 || idx === p.length - 1) points.push({ t, invested, value: coins * price });
  });

  const lastPrice = p[p.length - 1][1];
  const value = coins * lastPrice;
  const profit = value - invested;
  const lumpValue = ((invested * (1 - fee)) / p[0][1]) * lastPrice;

  return {
    buys, invested, coins, value, profit,
    roiPct: (profit / invested) * 100,
    avgPrice: invested / coins,
    lastPrice,
    lumpValue,
    lumpRoiPct: ((lumpValue - invested) / invested) * 100,
    points,
  };
}

export const toDateInput = (t: number) => new Date(t * 1000).toISOString().slice(0, 10);
export const fromDateInput = (s: string) => Date.parse(s + "T00:00:00Z") / 1000;
