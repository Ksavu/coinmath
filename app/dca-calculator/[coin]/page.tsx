import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DcaPage from "@/components/DcaPage";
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
    title: `${coin.name} DCA Calculator — ${coin.symbol} Dollar-Cost Averaging`,
    description: `Free ${coin.name} DCA calculator. See what buying ${coin.symbol} every week or month would be worth today, with a chart and lump-sum comparison.`,
    alternates: { canonical: `/dca-calculator/${coin.slug}` },
  };
}

export default async function Page({ params }: Params) {
  const coin = getCoin((await params).coin);
  if (!coin) notFound();
  return <DcaPage coin={coin} />;
}
