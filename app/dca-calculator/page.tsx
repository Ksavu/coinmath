import type { Metadata } from "next";
import DcaPage from "@/components/DcaPage";

export const metadata: Metadata = {
  title: "Crypto DCA Calculator — Dollar-Cost Averaging Backtest",
  description: "Free crypto DCA calculator. See what buying Bitcoin, Ethereum, Solana and more every week or month would be worth today, using real historical prices.",
  alternates: { canonical: "/dca-calculator" },
};

export default function Page() {
  return <DcaPage />;
}
