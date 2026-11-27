"use client";

import { useEffect, useMemo, useState } from "react";
import { aprToApy, apyToApr, calcStaking, PERIODS, type Compound } from "@/lib/staking";
import { fmtNum, fmtUsd } from "@/lib/profit";
import Field from "./Field";

const COMPOUNDS: { v: Compound; label: string }[] = [
  { v: "daily", label: "Daily" },
  { v: "weekly", label: "Weekly" },
  { v: "monthly", label: "Monthly" },
  { v: "yearly", label: "Yearly" },
  { v: "none", label: "No compounding" },
];

type Props = { slug?: string; symbol?: string; defaultApr?: number; defaultPrice?: number };

export default function StakingCalculator({ slug, symbol = "tokens", defaultApr = 5, defaultPrice }: Props) {
  const [amount, setAmount] = useState("100");
  const [apr, setApr] = useState(String(defaultApr));
  const [compound, setCompound] = useState<Compound>("daily");
  const [years, setYears] = useState("3");
  const [price, setPrice] = useState(defaultPrice ? String(defaultPrice) : "");

  // prefill with latest daily close if available
  useEffect(() => {
    if (!slug) return;
    fetch(`/prices/${slug}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: [number, number][] | null) => d?.length && setPrice(String(d[d.length - 1][1])))
      .catch(() => {});
  }, [slug]);

  const r = useMemo(() => calcStaking(parseFloat(amount), parseFloat(apr), compound, parseFloat(years)), [amount, apr, compound, years]);
  const px = parseFloat(price);
  const usd = (n: number) => (px > 0 ? fmtUsd(n * px) : null);

  // converter
  const [cApr, setCApr] = useState("10");
  const [cApy, setCApy] = useState("10");
  const n = PERIODS[compound] || 365;

  return (
    <>
      <div className="calc">
        <div className="grid">
          <Field label={`Amount staked (${symbol})`} value={amount} set={setAmount} />
          <Field label="Staking APR" value={apr} set={setApr} suffix="%" />
          <label className="field">
            <span>Compounding</span>
            <div className="input">
              <select value={compound} onChange={(e) => setCompound(e.target.value as Compound)}>
                {COMPOUNDS.map((c) => <option key={c.v} value={c.v}>{c.label}</option>)}
              </select>
            </div>
          </label>
          <Field label="Staking period" value={years} set={setYears} suffix="years" />
          <Field label={`${symbol === "tokens" ? "Token" : symbol} price (optional)`} value={price} set={setPrice} suffix="USD" />
        </div>
        {r ? (
          <div className="result" aria-live="polite">
            <div className="big up">
              +{fmtNum(+r.rewards.toPrecision(6))} {symbol}
              <small>{r.apyPct.toFixed(2)}% APY</small>
            </div>
            <p className="sub">
              {fmtNum(parseFloat(amount))} {symbol} grows to <b>{fmtNum(+r.final.toPrecision(7))} {symbol}</b>
              {usd(r.final) && <> ≈ {usd(r.final)}</>} after {parseFloat(years)} {parseFloat(years) === 1 ? "year" : "years"}.
            </p>
            <table className="tbl">
              <thead><tr><th>Year</th><th>Balance</th><th>Rewards</th>{px > 0 && <th>Value</th>}</tr></thead>
              <tbody>
                {r.rows.slice(0, 30).map((row) => (
                  <tr key={row.year}>
                    <td>{+row.year.toFixed(2)}</td>
                    <td>{fmtNum(+row.balance.toPrecision(7))}</td>
                    <td className="up">+{fmtNum(+row.rewards.toPrecision(6))}</td>
                    {px > 0 && <td>{usd(row.balance)}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note">USD value assumes today&apos;s price stays the same. Real staking rates change over time and depend on validator commission — check your validator or exchange.</p>
          </div>
        ) : (
          <p className="hint">Enter an amount, an APR of 0% or more and a period above zero.</p>
        )}
      </div>

      <h2>APR ↔ APY converter</h2>
      <div className="calc">
        <div className="grid">
          <Field label="APR" value={cApr} set={setCApr} suffix="%" />
          <Field label="APY" value={cApy} set={setCApy} suffix="%" />
        </div>
        <dl>
          <dt>{cApr || 0}% APR compounded {compound === "none" ? "daily" : compound} =</dt>
          <dd className="up">{aprToApy(parseFloat(cApr) || 0, n).toFixed(3)}% APY</dd>
          <dt>{cApy || 0}% APY compounded {compound === "none" ? "daily" : compound} =</dt>
          <dd>{apyToApr(parseFloat(cApy) || 0, n).toFixed(3)}% APR</dd>
        </dl>
      </div>
    </>
  );
}
