import Link from "next/link";
import StakingCalculator from "./StakingCalculator";
import Faq from "./Faq";
import { STAKE_COINS, type Coin } from "@/lib/coins";

export default function StakingPage({ coin }: { coin?: Coin }) {
  const name = coin?.name ?? "Crypto";
  const sym = coin?.symbol ?? "tokens";

  const faq = [
    {
      q: "What is the difference between APR and APY?",
      a: "APR is the simple yearly rate without compounding. APY includes the effect of re-staking your rewards. 10% APR compounded daily is about 10.52% APY.",
    },
    {
      q: `How are ${coin ? coin.name + " " : ""}staking rewards calculated?`,
      a: `Rewards = amount × (1 + APR ÷ n)^(n × years) − amount, where n is how many times per year rewards are compounded. With no compounding it is simply amount × APR × years.`,
    },
    {
      q: coin ? `What is the ${coin.name} staking APR?` : "What staking APR should I use?",
      a: coin
        ? `The default ${coin.stakeApr}% is only an example. ${coin.name} staking rates change with network conditions and differ between validators, exchanges and liquid-staking tokens — enter the rate your provider shows.`
        : "Use the rate shown by your validator, exchange or liquid-staking protocol. Rates change over time, and validators charge a commission that reduces your net APR.",
    },
    {
      q: "Does the calculator include price changes?",
      a: "No. Rewards are shown in tokens. The USD value uses today's price, so if the price falls your dollar value can drop even while your token balance grows.",
    },
  ];

  return (
    <>
      <h1>{name} Staking Calculator</h1>
      <p className="lead">
        Calculate {coin ? `${coin.name} (${coin.symbol})` : "crypto"} staking rewards over time with compounding, and convert APR to APY.
      </p>

      <StakingCalculator key={coin?.slug ?? "all"} slug={coin?.slug} symbol={sym} defaultApr={coin?.stakeApr ?? 5} defaultPrice={coin?.samplePrice} />

      <article>
        <h2>How to use it</h2>
        <p>
          Enter how many {sym} you stake, the APR your validator or exchange offers, how often rewards are re-staked and for how long. The table
          shows your balance and rewards year by year{coin ? `, plus the USD value at the latest ${coin.symbol} price` : ""}.
        </p>
      </article>

      <Faq items={faq} />

      <h2>Staking calculators by coin</h2>
      <div className="chips">
        {STAKE_COINS.map((c) => (
          <Link key={c.slug} href={`/staking-calculator/${c.slug}`}>{c.name}</Link>
        ))}
      </div>
    </>
  );
}
