export type Side = "long" | "short";

// Isolated-margin linear (USDT-margined) perpetual approximation, fees ignored.
// Long:  liq = entry * (1 - 1/L + mmr)
// Short: liq = entry * (1 + 1/L - mmr)
export function liquidationPrice(side: Side, entry: number, leverage: number, mmrPct: number): number | null {
  if (!(entry > 0) || !(leverage >= 1)) return null;
  const mmr = Math.max(0, mmrPct) / 100;
  const liq = side === "long" ? entry * (1 - 1 / leverage + mmr) : entry * (1 + 1 / leverage - mmr);
  return liq > 0 ? liq : 0;
}

export type LiqResult = {
  liq: number;
  movePct: number; // adverse move from entry that triggers liquidation
  margin: number | null;
  qty: number | null;
};

export function calcLiquidation(side: Side, entry: number, leverage: number, mmrPct: number, positionUsd?: number): LiqResult | null {
  const liq = liquidationPrice(side, entry, leverage, mmrPct);
  if (liq === null) return null;
  const movePct = (Math.abs(entry - liq) / entry) * 100;
  const hasSize = positionUsd !== undefined && positionUsd > 0;
  return {
    liq,
    movePct,
    margin: hasSize ? positionUsd! / leverage : null,
    qty: hasSize ? positionUsd! / entry : null,
  };
}

export type SizeResult = {
  side: Side;
  riskUsd: number;
  qty: number;
  positionUsd: number;
  margin: number;
  stopPct: number;
  liq: number | null;
  liqBeforeStop: boolean;
  marginTooBig: boolean;
  target?: { price: number; profit: number; rr: number };
};

export function calcPositionSize(
  balance: number,
  riskPct: number,
  entry: number,
  stop: number,
  leverage: number,
  mmrPct: number,
  takeProfit?: number
): SizeResult | null {
  if (!(balance > 0) || !(riskPct > 0) || !(entry > 0) || !(stop > 0) || stop === entry || !(leverage >= 1)) return null;
  const side: Side = stop < entry ? "long" : "short";
  const riskUsd = (balance * riskPct) / 100;
  const perUnit = Math.abs(entry - stop);
  const qty = riskUsd / perUnit;
  const positionUsd = qty * entry;
  const margin = positionUsd / leverage;
  const liq = liquidationPrice(side, entry, leverage, mmrPct);
  const liqBeforeStop = liq !== null && (side === "long" ? liq >= stop : liq <= stop);

  let target: SizeResult["target"];
  if (takeProfit && takeProfit > 0 && (side === "long" ? takeProfit > entry : takeProfit < entry)) {
    const profit = qty * Math.abs(takeProfit - entry);
    target = { price: takeProfit, profit, rr: profit / riskUsd };
  }

  return {
    side, riskUsd, qty, positionUsd, margin,
    stopPct: (perUnit / entry) * 100,
    liq, liqBeforeStop,
    marginTooBig: margin > balance,
    target,
  };
}
