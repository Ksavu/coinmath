import Link from "next/link";
import ProfitCalculator from "./ProfitCalculator";
import Faq from "./Faq";
import { COINS, type Coin } from "@/lib/coins";

export default function ProfitPage({ coin }: { coin?: Coin }) {
  const name = coin?.name ?? "Crypto";
  const sym = coin?.symbol ?? "coin";

  const faq = [
    {
      q: `How do I calculate ${coin ? coin.name + " " : "crypto "}profit?`,
      a: `Subtract the buy fee from your investment, divide by the buy price to get the amount of ${sym} you hold, multiply by the sell price, then subtract the sell fee. Profit is that final amount minus what you invested.`,
    },
    {
      q: "What is the break-even price?",
      a: "The sell price at which you get back exactly what you invested after paying both the buy and sell fees. Selling above it is profit; below it is a loss.",
    },
    {
      q: "Which fee should I enter?",
      a: "Use your exchange's trading fee. Many centralized exchanges charge around 0.1% per trade; DEX swaps often cost 0.3% plus network gas and slippage.",
    },
    {
      q: "Does this include taxes?",
      a: "No. The result is before tax. Crypto tax rules differ by country — check with a local tax advisor.",
    },
  ];

  return (
    <>
      <h1>{name} Profit Calculator</h1>
      <p className="lead">
        Calculate your {coin ? coin.name + " (" + coin.symbol + ")" : "crypto"} profit or loss, ROI and break-even price — fees included.
      </p>

      <ProfitCalculator symbol={sym} defaultPrice={coin?.samplePrice ?? 100} />

      <article>
        <h2>How the {name.toLowerCase() === "crypto" ? "crypto" : name} profit calculator works</h2>
        <p>
          Enter how much you invested, the price you bought at and the price you sold (or plan to sell) at. The calculator removes the buy fee,
          works out how much {sym} you received, then applies the sell fee to show your real net profit — not just the price difference.
        </p>
        <p>
          The <strong>ROI</strong> shows your profit as a percentage of the original investment. The <strong>break-even price</strong> tells you
          the minimum sell price needed to cover fees, which is always a little above your buy price.
        </p>
      </article>

      <Faq items={faq} />

      <h2>Profit calculators by coin</h2>
      <div className="chips">
        {COINS.map((c) => (
          <Link key={c.slug} href={`/profit-calculator/${c.slug}`}>
            {c.name}
          </Link>
        ))}
      </div>
    </>
  );
}
