import type { Metadata } from "next";
import IlCalculator from "@/components/IlCalculator";
import Faq from "@/components/Faq";
import { ilFactor } from "@/lib/il";

export const metadata: Metadata = {
  title: "Impermanent Loss Calculator — LP vs HODL With Fees",
  description: "Free impermanent loss calculator for Uniswap, PancakeSwap and Raydium pools. See your loss vs holding, fees earned and how long fees take to cover it.",
  alternates: { canonical: "/impermanent-loss-calculator" },
};

const MOVES = [-90, -75, -50, -25, 25, 50, 100, 200, 300, 500];

const faq = [
  {
    q: "What is impermanent loss?",
    a: "When you provide liquidity to a pool and the prices of the two tokens move apart, the pool rebalances and you end up with less value than if you had simply held both tokens. That difference is impermanent loss.",
  },
  {
    q: "Why is it called impermanent?",
    a: "If prices return to where they were when you deposited, the loss disappears. It only becomes permanent when you withdraw while prices are still apart.",
  },
  {
    q: "How is impermanent loss calculated?",
    a: "For a 50/50 pool, with r = new price ratio ÷ starting price ratio: IL = 2 × √r ÷ (1 + r) − 1. A 2× price move in one token gives about −5.7%, a 5× move about −25.5%.",
  },
  {
    q: "Can trading fees make up for impermanent loss?",
    a: "Yes. Pools pay liquidity providers a share of trading fees. The calculator shows how many days of fees at your APR are needed to cover the loss, and whether you end up ahead of holding.",
  },
];

export default function Page() {
  return (
    <>
      <h1>Impermanent Loss Calculator</h1>
      <p className="lead">See how much you lose versus simply holding when you provide liquidity — and whether pool fees make up for it.</p>

      <IlCalculator />

      <h2>Impermanent loss table</h2>
      <p>Loss versus holding when one token moves and the other (e.g. a stablecoin) stays flat:</p>
      <table className="tbl">
        <thead>
          <tr><th>Price change</th><th>Impermanent loss</th></tr>
        </thead>
        <tbody>
          {MOVES.map((m) => (
            <tr key={m}>
              <td>{m > 0 ? "+" : ""}{m}%</td>
              <td className="down">{(ilFactor(m, 0) * 100).toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <article>
        <h2>How to use the calculator</h2>
        <p>
          Enter how much you deposited and how much each token&apos;s price has changed since. If you&apos;re in a pool with a stablecoin like USDC
          or USDT, leave token B at 0%. Add the pool&apos;s fee APR and how long you&apos;ve been in it to see your real result after fees.
        </p>
      </article>

      <Faq items={faq} />
    </>
  );
}
