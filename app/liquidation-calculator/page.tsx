import type { Metadata } from "next";
import LiquidationPage from "@/components/LiquidationPage";

export const metadata: Metadata = {
  title: "Crypto Liquidation Price & Position Size Calculator",
  description: "Free crypto liquidation price calculator for long and short leverage positions, plus a position size calculator based on your risk and stop loss.",
  alternates: { canonical: "/liquidation-calculator" },
};

export default function Page() {
  return <LiquidationPage />;
}
