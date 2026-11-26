"use client";

import { useMemo, useState } from "react";
import { calcLiquidation, calcPositionSize, type Side } from "@/lib/leverage";
import { fmtNum, fmtUsd } from "@/lib/profit";

type Props = { symbol?: string; defaultPrice?: number };

const num = (s: string) => parseFloat(s.replace(",", "."));

function Field({ label, value, set, suffix }: { label: string; value: string; set: (v: string) => void; suffix?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="input">
        <input inputMode="decimal" value={value} onChange={(e) => set(e.target.value.replace(",", "."))} />
        {suffix && <em>{suffix}</em>}
      </div>
    </label>
  );
}

export default function LiquidationCalculator({ symbol = "coin", defaultPrice = 100 }: Props) {
  const [tab, setTab] = useState<"liq" | "size">("liq");
  const p = (m: number) => String(+(defaultPrice * m).toPrecision(6));

  // liquidation
  const [side, setSide] = useState<Side>("long");
  const [entry, setEntry] = useState(p(1));
  const [lev, setLev] = useState("10");
  const [mmr, setMmr] = useState("0.5");
  const [size, setSize] = useState("1000");

  // position size
  const [bal, setBal] = useState("1000");
  const [risk, setRisk] = useState("1");
  const [sEntry, setSEntry] = useState(p(1));
  const [stop, setStop] = useState(p(0.97));
  const [tp, setTp] = useState(p(1.06));
  const [sLev, setSLev] = useState("5");

  const liq = useMemo(() => calcLiquidation(side, num(entry), num(lev), num(mmr) || 0, num(size)), [side, entry, lev, mmr, size]);
  const ps = useMemo(
    () => calcPositionSize(num(bal), num(risk), num(sEntry), num(stop), num(sLev), num(mmr) || 0, num(tp)),
    [bal, risk, sEntry, stop, sLev, mmr, tp]
  );

  return (
    <div className="calc">
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "liq"} className={tab === "liq" ? "on" : ""} onClick={() => setTab("liq")}>Liquidation price</button>
        <button role="tab" aria-selected={tab === "size"} className={tab === "size" ? "on" : ""} onClick={() => setTab("size")}>Position size</button>
      </div>

      {tab === "liq" ? (
        <>
          <div className="seg">
            <button className={side === "long" ? "on long" : ""} onClick={() => setSide("long")}>Long</button>
            <button className={side === "short" ? "on short" : ""} onClick={() => setSide("short")}>Short</button>
          </div>
          <div className="grid">
            <Field label={`Entry price (${symbol})`} value={entry} set={setEntry} suffix="USD" />
            <Field label="Leverage" value={lev} set={setLev} suffix="x" />
            <Field label="Position size (optional)" value={size} set={setSize} suffix="USD" />
            <Field label="Maintenance margin" value={mmr} set={setMmr} suffix="%" />
          </div>
          {liq ? (
            <div className="result" aria-live="polite">
              <div className="big down">
                {fmtUsd(liq.liq)}
                <small>{side === "long" ? "−" : "+"}{liq.movePct.toFixed(2)}%</small>
              </div>
              <p className="sub">
                Your {side} gets liquidated if {symbol} {side === "long" ? "falls" : "rises"} {liq.movePct.toFixed(2)}% from entry.
              </p>
              {liq.margin !== null && (
                <dl>
                  <dt>Margin required</dt><dd>{fmtUsd(liq.margin)}</dd>
                  <dt>Position quantity</dt><dd>{fmtNum(liq.qty!)} {symbol}</dd>
                </dl>
              )}
            </div>
          ) : (
            <p className="hint">Enter an entry price and leverage of 1x or more.</p>
          )}
        </>
      ) : (
        <>
          <div className="grid">
            <Field label="Account balance" value={bal} set={setBal} suffix="USD" />
            <Field label="Risk per trade" value={risk} set={setRisk} suffix="%" />
            <Field label={`Entry price (${symbol})`} value={sEntry} set={setSEntry} suffix="USD" />
            <Field label="Stop loss" value={stop} set={setStop} suffix="USD" />
            <Field label="Take profit (optional)" value={tp} set={setTp} suffix="USD" />
            <Field label="Leverage" value={sLev} set={setSLev} suffix="x" />
          </div>
          {ps ? (
            <div className="result" aria-live="polite">
              <div className="big">
                {fmtUsd(ps.positionUsd)}
                <small className={ps.side === "long" ? "up" : "down"}>{ps.side.toUpperCase()}</small>
              </div>
              <p className="sub">
                Position size that loses exactly {fmtUsd(ps.riskUsd)} ({num(risk)}% of balance) if your stop is hit.
              </p>
              <dl>
                <dt>Quantity</dt><dd>{fmtNum(ps.qty)} {symbol}</dd>
                <dt>Margin needed at {num(sLev)}x</dt><dd className={ps.marginTooBig ? "down" : ""}>{fmtUsd(ps.margin)}</dd>
                <dt>Stop distance</dt><dd>{ps.stopPct.toFixed(2)}%</dd>
                {ps.liq !== null && (<><dt>Liquidation price</dt><dd>{fmtUsd(ps.liq)}</dd></>)}
                {ps.target && (
                  <>
                    <dt>Profit at take profit</dt><dd className="up">{fmtUsd(ps.target.profit)}</dd>
                    <dt>Risk : reward</dt><dd>1 : {ps.target.rr.toFixed(2)}</dd>
                  </>
                )}
              </dl>
              {ps.liqBeforeStop && <p className="warn">⚠ Liquidation comes before your stop loss. Lower the leverage or move the stop closer.</p>}
              {ps.marginTooBig && <p className="warn">⚠ Margin needed is more than your balance. Use higher leverage or a smaller position.</p>}
            </div>
          ) : (
            <p className="hint">Enter balance, risk %, entry and a stop loss different from entry.</p>
          )}
        </>
      )}
      <p className="note">Isolated margin, USDT-margined perpetuals, fees and funding ignored. Exchanges use tiered maintenance margin — check yours for the exact value.</p>
    </div>
  );
}
