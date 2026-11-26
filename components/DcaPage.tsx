import Link from "next/link";
import DcaCalculator from "./DcaCalculator";
import Faq from "./Faq";
import { COINS, type Coin } from "@/lib/coins";

export default function DcaPage({ coin }: { coin?: Coin }) {
  const name = coin?.name ?? "Crypto";
  const sym = coin?.symbol ?? "crypto";

  const faq = [
    {
      q: `What is DCA in ${coin ? coin.name : "crypto"}?`,
      a: `Dollar-cost averaging (DCA) means buying a fixed dollar amount of ${sym} on a regular schedule — for example $50 every week — no matter what the price is. You buy more when the price is low and less when it is high, which smooths out your average entry price.`,
    },
    {
      q: "How does this DCA calculator work?",
      a: `It replays your plan on real historical daily closing prices. On every scheduled date it buys ${sym} with your amount minus the fee, then values everything you accumulated at the price on the end date.`,
    },
    {
      q: "Is DCA better than investing a lump sum?",
      a: "It depends on the period. In a steadily rising market a lump sum at the start usually wins; in volatile or falling markets DCA often gives a better average price. The calculator shows both so you can compare.",
    },
    {
      q: "Where does the price data come from?",
      a: "Daily closing prices of the coin's USDT trading pair on Binance, updated every day. USDT tracks the US dollar closely, so results are shown in USD.",
    },
  ];

  return (
    <>
      <h1>{name} DCA Calculator</h1>
      <p className="lead">
        See what investing a fixed amount in {coin ? `${coin.name} (${coin.symbol})` : "crypto"} every week or month would be worth today — based on real historical prices.
      </p>

      <DcaCalculator initialCoin={coin?.slug ?? "bitcoin"} />

      <article>
        <h2>How to use the {coin ? coin.name : "crypto"} DCA calculator</h2>
        <p>
          Choose how much you want to invest per buy, how often (daily, weekly, every two weeks or monthly) and the period. The chart shows
          your portfolio value against the total amount you put in, so you can see exactly when the plan was in profit.
        </p>
        <p>
          Compare the result with the <strong>lump sum</strong> line — the same total invested in one go on the start date. It&apos;s a quick
          way to understand whether steady buying or timing the market would have worked better for {sym} in that period.
        </p>
      </article>

      <Faq items={faq} />

      <h2>DCA calculators by coin</h2>
      <div className="chips">
        {COINS.map((c) => (
          <Link key={c.slug} href={`/dca-calculator/${c.slug}`}>{c.name}</Link>
        ))}
      </div>
    </>
  );
}
