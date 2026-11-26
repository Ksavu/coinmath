"use client";

import { useMemo, useState } from "react";
import { calcProfit, fmtNum, fmtUsd } from "@/lib/profit";

type Props = { symbol?: string; defaultPrice?: number };

export default function ProfitCalculator({ symbol = "coin", defaultPrice = 100 }: Props) {
  const [investment, setInvestment] = useState("1000");
  const [buyPrice, setBuyPrice] = useState(String(defaultPrice));
  const [sellPrice, setSellPrice] = useState(String(+(defaultPrice * 1.5).toPrecision(6)));
  const [buyFee, setBuyFee] = useState("0.1");
  const [sellFee, setSellFee] = useState("0.1");

  const r = useMemo(
    () =>
      calcProfit({
        investment: parseFloat(investment),
        buyPrice: parseFloat(buyPrice),
        sellPrice: parseFloat(sellPrice),
        buyFeePct: parseFloat(buyFee) || 0,
        sellFeePct: parseFloat(sellFee) || 0,
      }),
    [investment, buyPrice, sellPrice, buyFee, sellFee]
  );

  const field = (label: string, value: string, set: (v: string) => void, suffix: string) => (
    <label className="field">
      <span>{label}</span>
      <div className="input">
        <input inputMode="decimal" value={value} onChange={(e) => set(e.target.value.replace(",", "."))} />
        <em>{suffix}</em>
      </div>
    </label>
  );

  const up = r && r.profit >= 0;

  return (
    <div className="calc">
      <div className="grid">
        {field("Investment", investment, setInvestment, "USD")}
        {field(`Buy price (${symbol})`, buyPrice, setBuyPrice, "USD")}
        {field(`Sell price (${symbol})`, sellPrice, setSellPrice, "USD")}
        {field("Buy fee", buyFee, setBuyFee, "%")}
        {field("Sell fee", sellFee, setSellFee, "%")}
      </div>

      {r ? (
        <div className="result" aria-live="polite">
          <div className={`big ${up ? "up" : "down"}`}>
            {up ? "+" : ""}
            {fmtUsd(r.profit)}
            <small>
              {up ? "+" : ""}
              {r.roiPct.toFixed(2)}%
            </small>
          </div>
          <dl>
            <dt>{symbol} bought</dt><dd>{fmtNum(r.coins)}</dd>
            <dt>Total return</dt><dd>{fmtUsd(r.netReturn)}</dd>
            <dt>Fees paid</dt><dd>{fmtUsd(r.buyFee + r.sellFee)}</dd>
            <dt>Break-even price</dt><dd>{fmtUsd(r.breakEvenPrice)}</dd>
          </dl>
        </div>
      ) : (
        <p className="hint">Enter an investment and prices above zero.</p>
      )}
    </div>
  );
}
