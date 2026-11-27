// 50/50 constant-product pool (Uniswap V2 style).
export type IlResult = {
  ilPct: number; // negative number, e.g. -5.72
  holdValue: number;
  lpValue: number; // before fees
  fees: number;
  lpWithFees: number;
  vsHold: number; // lpWithFees - holdValue
  breakEvenDays: number | null; // days of fees needed to offset IL
};

export function ilFactor(changeA: number, changeB: number): number {
  const a = 1 + changeA / 100, b = 1 + changeB / 100;
  const r = a / b;
  return (2 * Math.sqrt(r)) / (1 + r) - 1;
}

export function calcIl(deposit: number, changeAPct: number, changeBPct: number, feeAprPct: number, days: number): IlResult | null {
  if (!(deposit > 0) || changeAPct <= -100 || changeBPct <= -100) return null;
  const a = 1 + changeAPct / 100, b = 1 + changeBPct / 100;
  const holdValue = (deposit / 2) * a + (deposit / 2) * b;
  const lpValue = deposit * Math.sqrt(a * b);
  const ilPct = ((lpValue - holdValue) / holdValue) * 100;
  const apr = Math.max(0, feeAprPct || 0) / 100;
  const d = Math.max(0, days || 0);
  const fees = deposit * apr * (d / 365);
  const lpWithFees = lpValue + fees;
  const loss = holdValue - lpValue;
  const breakEvenDays = apr > 0 ? (loss / (deposit * apr)) * 365 : null;
  return { ilPct, holdValue, lpValue, fees, lpWithFees, vsHold: lpWithFees - holdValue, breakEvenDays };
}
