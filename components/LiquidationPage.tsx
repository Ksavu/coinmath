import Link from "next/link";
import LiquidationCalculator from "./LiquidationCalculator";
import Faq from "./Faq";
import { COINS, type Coin } from "@/lib/coins";

export default function LiquidationPage({ coin }: { coin?: Coin }) {
  const name = coin?.name ?? "Crypto";
  const sym = coin?.symbol ?? "coin";

  const faq = [
    {
      q: `How is the ${coin ? coin.symbol + " " : ""}liquidation price calculated?`,
      a: "For an isolated long: entry × (1 − 1/leverage + maintenance margin rate). For a short: entry × (1 + 1/leverage − maintenance margin rate). Higher leverage moves the liquidation price closer to your entry.",
    },
    {
      q: "What is maintenance margin?",
      a: "The minimum margin an exchange requires to keep a position open. When your losses eat into it, the position is liquidated. Many exchanges start around 0.4–0.5% for BTC and ETH and use higher rates for smaller coins and larger positions.",
    },
    {
      q: "How much should I risk per trade?",
      a: "Many traders risk 0.5–2% of their account on a single trade. The position size tab works backwards from that: it tells you how big a position to open so that hitting your stop loses only that amount.",
    },
    {
      q: "Why does leverage not change my position size?",
      a: "Your risk is set by position size and stop distance, not leverage. Leverage only changes how much margin you lock up — and how close the liquidation price is. Always keep liquidation beyond your stop loss.",
    },
  ];

  return (
    <>
      <h1>{name} Liquidation &amp; Position Size Calculator</h1>
      <p className="lead">
        Find the liquidation price for {coin ? `${coin.name} (${coin.symbol})` : "any crypto"} long or short positions, and how big a position to open for your risk.
      </p>

      <LiquidationCalculator symbol={sym} defaultPrice={coin?.samplePrice ?? 100} />

      <article>
        <h2>How to use it</h2>
        <p>
          <strong>Liquidation price:</strong> pick long or short, enter your entry price and leverage. You&apos;ll see the exact price where the
          position is liquidated and how far {sym} has to move to get there.
        </p>
        <p>
          <strong>Position size:</strong> enter your account balance, how much of it you&apos;re willing to lose, your entry and stop loss. The
          calculator gives the position size, margin needed and risk-to-reward — and warns you if liquidation would hit before your stop.
        </p>
      </article>

      <Faq items={faq} />

      <h2>Liquidation calculators by coin</h2>
      <div className="chips">
        {COINS.map((c) => (
          <Link key={c.slug} href={`/liquidation-calculator/${c.slug}`}>{c.name}</Link>
        ))}
      </div>
    </>
  );
}
