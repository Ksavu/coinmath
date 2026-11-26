import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProfitPage from "@/components/ProfitPage";
import { COINS, getCoin } from "@/lib/coins";

type Params = { params: Promise<{ coin: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COINS.map((c) => ({ coin: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const coin = getCoin((await params).coin);
  if (!coin) return {};
  return {
    title: `${coin.name} (${coin.symbol}) Profit Calculator — ROI After Fees`,
    description: `Free ${coin.name} profit calculator. Enter your ${coin.symbol} buy and sell price to see profit, ROI and break-even price with fees.`,
    alternates: { canonical: `/profit-calculator/${coin.slug}` },
  };
}

export default async function Page({ params }: Params) {
  const coin = getCoin((await params).coin);
  if (!coin) notFound();
  return <ProfitPage coin={coin} />;
}
