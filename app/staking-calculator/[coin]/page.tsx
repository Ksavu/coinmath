import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StakingPage from "@/components/StakingPage";
import { STAKE_COINS } from "@/lib/coins";

type Params = { params: Promise<{ coin: string }> };

export const dynamicParams = false;

const find = (slug: string) => STAKE_COINS.find((c) => c.slug === slug);

export function generateStaticParams() {
  return STAKE_COINS.map((c) => ({ coin: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const coin = find((await params).coin);
  if (!coin) return {};
  return {
    title: `${coin.name} Staking Calculator — ${coin.symbol} Rewards & APY`,
    description: `Free ${coin.name} staking calculator. See how many ${coin.symbol} you earn from staking over time, with compounding and USD value.`,
    alternates: { canonical: `/staking-calculator/${coin.slug}` },
  };
}

export default async function Page({ params }: Params) {
  const coin = find((await params).coin);
  if (!coin) notFound();
  return <StakingPage coin={coin} />;
}
