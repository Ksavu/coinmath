import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LiquidationPage from "@/components/LiquidationPage";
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
    title: `${coin.name} Liquidation Price Calculator — ${coin.symbol} Long & Short`,
    description: `Free ${coin.name} liquidation price and position size calculator for ${coin.symbol} long and short leverage trades.`,
    alternates: { canonical: `/liquidation-calculator/${coin.slug}` },
  };
}

export default async function Page({ params }: Params) {
  const coin = getCoin((await params).coin);
  if (!coin) notFound();
  return <LiquidationPage coin={coin} />;
}
