"use client";

import { useEffect, useMemo, useState } from "react";
import { calcDca, fromDateInput, toDateInput, type Freq, type Series } from "@/lib/dca";
import { fmtNum, fmtUsd } from "@/lib/profit";
import { COINS } from "@/lib/coins";
import DcaChart from "./DcaChart";

const FREQS: { v: Freq; label: string }[] = [
  { v: "daily", label: "Daily" },
  { v: "weekly", label: "Weekly" },
  { v: "biweekly", label: "Every 2 weeks" },
  { v: "monthly", label: "Monthly" },
];

export default function DcaCalculator({ initialCoin = "bitcoin" }: { initialCoin?: string }) {
  const [slug, setSlug] = useState(initialCoin);
  const [prices, setPrices] = useState<Series | null>(null);
  const [error, setError] = useState(false);
  const [amount, setAmount] = useState("50");
  const [freq, setFreq] = useState<Freq>("weekly");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [fee, setFee] = useState("0.1");

  useEffect(() => {
    let live = true;
    setPrices(null);
    setError(false);
    fetch(`/prices/${slug}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Series) => {
        if (!live) return;
        setPrices(d);
        const first = d[0][0], last = d[d.length - 1][0];
        const threeYears = last - 3 * 365 * 86400;
        setStart((s) => (s && fromDateInput(s) >= first ? s : toDateInput(Math.max(first, threeYears))));
        setEnd(toDateInput(last));
      })
      .catch(() => live && setError(true));
    return () => {
      live = false;
    };
  }, [slug]);

  const coin = COINS.find((c) => c.slug === slug)!;
  const r = useMemo(() => {
    if (!prices || !start || !end) return null;
    return calcDca({ prices, amount: parseFloat(amount), freq, start: fromDateInput(start), end: fromDateInput(end), feePct: parseFloat(fee) || 0 });
  }, [prices, amount, freq, start, end, fee]);

  const minDate = prices ? toDateInput(prices[0][0]) : undefined;
  const maxDate = prices ? toDateInput(prices[prices.length - 1][0]) : undefined;
  const up = r && r.profit >= 0;

  return (
    <div className="calc">
      <div className="grid">
        <label className="field">
          <span>Coin</span>
          <div className="input">
            <select value={slug} onChange={(e) => setSlug(e.target.value)}>
              {COINS.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name} ({c.symbol})</option>
              ))}
            </select>
          </div>
        </label>
        <label className="field">
          <span>Amount per buy</span>
          <div className="input">
            <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(",", "."))} />
            <em>USD</em>
          </div>
        </label>
        <label className="field">
          <span>How often</span>
          <div className="input">
            <select value={freq} onChange={(e) => setFreq(e.target.value as Freq)}>
              {FREQS.map((f) => <option key={f.v} value={f.v}>{f.label}</option>)}
            </select>
          </div>
        </label>
        <label className="field">
          <span>Start date</span>
          <div className="input">
            <input type="date" value={start} min={minDate} max={end || maxDate} onChange={(e) => setStart(e.target.value)} />
          </div>
        </label>
        <label className="field">
          <span>End date</span>
          <div className="input">
            <input type="date" value={end} min={start || minDate} max={maxDate} onChange={(e) => setEnd(e.target.value)} />
          </div>
        </label>
        <label className="field">
          <span>Fee per buy</span>
          <div className="input">
            <input inputMode="decimal" value={fee} onChange={(e) => setFee(e.target.value.replace(",", "."))} />
            <em>%</em>
          </div>
        </label>
      </div>

      {error ? (
        <p className="hint">Price history for {coin.name} isn&apos;t available yet. Please try again later.</p>
      ) : !prices ? (
        <p className="hint">Loading {coin.name} price history…</p>
      ) : r ? (
        <div className="result" aria-live="polite">
          <div className={`big ${up ? "up" : "down"}`}>
            {fmtUsd(r.value)}
            <small>{up ? "+" : ""}{r.roiPct.toFixed(1)}%</small>
          </div>
          <p className="sub">
            {r.buys} buys of {fmtUsd(parseFloat(amount))} = {fmtUsd(r.invested)} invested → {up ? "profit" : "loss"} of{" "}
            <b className={up ? "up" : "down"}>{fmtUsd(r.profit)}</b>
          </p>
          <DcaChart points={r.points} />
          <dl>
            <dt>{coin.symbol} accumulated</dt><dd>{fmtNum(r.coins)}</dd>
            <dt>Average buy price</dt><dd>{fmtUsd(r.avgPrice)}</dd>
            <dt>{coin.symbol} price at end date</dt><dd>{fmtUsd(r.lastPrice)}</dd>
            <dt>Same total as one lump sum on start date</dt>
            <dd className={r.lumpValue >= r.invested ? "up" : "down"}>{fmtUsd(r.lumpValue)} ({r.lumpRoiPct >= 0 ? "+" : ""}{r.lumpRoiPct.toFixed(1)}%)</dd>
          </dl>
          <p className="note">Uses daily closing prices (USDT pairs). Past performance does not predict future results.</p>
        </div>
      ) : (
        <p className="hint">Pick a start date before the end date and an amount above zero.</p>
      )}
    </div>
  );
}
