import type { Metadata } from "next";
import ProfitPage from "@/components/ProfitPage";

export const metadata: Metadata = {
  title: "Crypto Profit Calculator — ROI & Break-Even After Fees",
  description: "Free crypto profit calculator. See your profit or loss, ROI and break-even price with exchange fees included. Works for any coin.",
  alternates: { canonical: "/profit-calculator" },
};

export default function Page() {
  return <ProfitPage />;
}
