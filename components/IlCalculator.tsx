"use client";

import { useMemo, useState } from "react";
import { calcIl } from "@/lib/il";
import { fmtUsd } from "@/lib/profit";
import Field from "./Field";

export default function IlCalculator() {
  const [deposit, setDeposit] = useState("1000");
  const [a, setA] = useState("50");
  const [b, setB] = useState("0");
  const [apr, setApr] = useState("20");
  const [days, setDays] = useState("90");

  const r = useMemo(
    () => calcIl(parseFloat(deposit), parseFloat(a) || 0, parseFloat(b) || 0, parseFloat(apr) || 0, parseFloat(days) || 0),
    [deposit, a, b, apr, days]
  );
  const better = r && r.vsHold >= 0;

  return (
    <div className="calc">
      <div className="grid">
        <Field label="Deposit value" value={deposit} set={setDeposit} suffix="USD" />
        <Field label="Token A price change" value={a} set={setA} suffix="%" />
        <Field label="Token B price change (0 = stablecoin)" value={b} set={setB} suffix="%" />
        <Field label="Pool fee APR (optional)" value={apr} set={setApr} suffix="%" />
        <Field label="Days in pool" value={days} set={setDays} suffix="days" />
      </div>
      {r ? (
        <div className="result" aria-live="polite">
          <div className={`big ${r.ilPct < -0.005 ? "down" : ""}`}>
            {r.ilPct.toFixed(2)}%<small>impermanent loss</small>
          </div>
          <p className="sub">
            With fees, providing liquidity ends up <b className={better ? "up" : "down"}>{fmtUsd(Math.abs(r.vsHold))} {better ? "better" : "worse"}</b> than just holding.
          </p>
          <dl>
            <dt>Value if you just held</dt><dd>{fmtUsd(r.holdValue)}</dd>
            <dt>LP value (before fees)</dt><dd>{fmtUsd(r.lpValue)}</dd>
            <dt>Fees earned</dt><dd className="up">{fmtUsd(r.fees)}</dd>
            <dt>LP value with fees</dt><dd>{fmtUsd(r.lpWithFees)}</dd>
            {r.breakEvenDays !== null && (
              <><dt>Days of fees to cover IL</dt><dd>{r.breakEvenDays < 1 ? "< 1" : Math.ceil(r.breakEvenDays)}</dd></>
            )}
          </dl>
          <p className="note">50/50 constant-product pool (Uniswap V2, PancakeSwap, Raydium standard pools). Concentrated-liquidity pools (Uniswap V3) can have larger losses. Fees use simple, non-compounded APR.</p>
        </div>
      ) : (
        <p className="hint">Enter a deposit above zero and price changes above −100%.</p>
      )}
    </div>
  );
}
